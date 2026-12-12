package com.shahar.words

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import kotlin.random.Random

/** Shahar's science test prep (grade 5): rocks and soils, natural resources. */

val SCIENCE_GRADIENT = listOf(Color(0xFF2EC27E), Color(0xFF3FA9F5))

fun sciLevel(q: SciQ) = Store.levels[q.key] ?: 0

/** A question she answered right twice in a row (and not wrong since) counts as known. */
fun sciKnown(list: List<SciQ> = SCI_ALL) = list.count { sciLevel(it) >= 2 }

/** The questions she knows least come first; a little chance mixes them so rounds differ. */
fun pickSci(pool: List<SciQ>, n: Int): List<SciQ> =
    pool.sortedBy { sciLevel(it) * 2 + Random.nextDouble() * 3 }.take(n).shuffled()

fun sciChoice(q: SciQ): ChoiceQ {
    val (opts, idx) = if (q.trueFalse) {
        val o = listOf(YES, NO)
        o to o.indexOf(q.right)
    } else shuffleChoice(q.right, q.wrong)
    val title = q.q.substringBefore("\n")
    val body = if (q.q.contains("\n")) q.q.substringAfter("\n") else ""
    return ChoiceQ(q.key, title, body, opts, idx, q.why, pts = Store.pts(20))
}

/** Textbook pictures by question key. */
val SCI_IMG: Map<String, Int> by lazy { SCI_ALL.filter { it.img != 0 }.associate { it.key to it.img } }

/** A textbook picture; tap it to open it full screen, where she can zoom with two fingers (or double-tap). */
@Composable
fun SciPicture(img: Int) {
    var open by remember(img) { mutableStateOf(false) }
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Color.White)
            .clickable { open = true }.padding(8.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Image(
            painterResource(img), contentDescription = null,
            modifier = Modifier.fillMaxWidth().heightIn(max = 220.dp).clip(RoundedCornerShape(12.dp)),
            contentScale = ContentScale.Fit,
        )
        Text("🔍 " + Store.g("לחצי להגדלה", "לחץ להגדלה"), fontSize = 13.sp, color = Purple)
    }
    if (open) SciPictureZoom(img) { open = false }
}

@Composable
fun SciPictureZoom(img: Int, onClose: () -> Unit) {
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        var scale by remember { mutableFloatStateOf(1f) }
        var offset by remember { mutableStateOf(Offset.Zero) }
        Box(
            Modifier.fillMaxSize().background(Color(0xF0101018))
                .pointerInput(Unit) {
                    detectTapGestures(onDoubleTap = { scale = if (scale > 1.2f) 1f else 2.5f; offset = Offset.Zero })
                }
                .pointerInput(Unit) {
                    detectTransformGestures { _, pan, zoom, _ ->
                        scale = (scale * zoom).coerceIn(1f, 6f)
                        offset = if (scale == 1f) Offset.Zero else offset + pan
                    }
                },
            contentAlignment = Alignment.Center,
        ) {
            Image(
                painterResource(img), contentDescription = null,
                modifier = Modifier.fillMaxWidth().padding(8.dp)
                    .graphicsLayer(scaleX = scale, scaleY = scale, translationX = offset.x, translationY = offset.y),
                contentScale = ContentScale.Fit,
            )
            Text(
                "✕", fontSize = 30.sp, color = Color.White, fontWeight = FontWeight.Bold,
                modifier = Modifier.align(Alignment.TopEnd).padding(16.dp).clip(RoundedCornerShape(24.dp))
                    .background(Color(0x66FFFFFF)).clickable { onClose() }.padding(horizontal = 16.dp, vertical = 6.dp),
            )
            Text(
                "שתי אצבעות = זום · לחיצה כפולה = הגדלה", fontSize = 14.sp, color = Color(0xCCFFFFFF),
                modifier = Modifier.align(Alignment.BottomCenter).padding(20.dp),
            )
        }
    }
}

/** Never answered (no level saved yet). */
fun sciNew(q: SciQ) = q.key !in Store.levels

/**
 * The mixed round steers her to what she has not learned yet: about 8 of 10 questions are ones she
 * has never answered or does not know yet (new ones first), spread over the topics, and the rest
 * are a quick review of what she knows. When she knows almost everything it is just the weakest.
 */
fun pickMix(n: Int = 10): List<SciQ> {
    val notKnown = SCI_ALL.filter { sciLevel(it) < 2 }
    val want = minOf(notKnown.size, n - 2)
    // New questions first, then the ones she got wrong; a little chance so rounds differ.
    val ranked = notKnown.sortedBy { (if (sciNew(it)) 0.0 else 2.0) + sciLevel(it) + Random.nextDouble() * 1.5 }
    // Take them round-robin by topic, so one weak topic does not fill the whole round.
    val byTopic = ranked.groupBy { it.topic }.values.map { it.toMutableList() }.shuffled()
    val fresh = mutableListOf<SciQ>()
    while (fresh.size < want) byTopic.forEach { l -> if (fresh.size < want && l.isNotEmpty()) fresh.add(l.removeAt(0)) }
    val review = pickSci(SCI_ALL.filter { it !in fresh }, n - fresh.size)
    return (fresh + review).shuffled()
}

/**
 * How well she knows a topic, 0..1: every question counts, a known one (right twice in a row) fully,
 * one she got right once half, a new one or one she got wrong not at all.
 */
fun sciMastery(t: SciTopic): Double {
    val l = sciQuestions(t)
    return l.sumOf { minOf(sciLevel(it), 2) / 2.0 } / l.size
}

/** The topic she knows least right now (then the one she answered least): the boss's science job. */
fun weakestSciTopic(): SciTopic = SciTopic.entries.minBy { t ->
    val l = sciQuestions(t)
    sciMastery(t) + l.count { !sciNew(it) }.toDouble() / l.size / 100
}

/** Until the test the boss decides what she practices: no topic menu, every round goes to her weakest point. */
val sciBossMode: Boolean get() = Store.scienceSoon

/** When every topic is this well known, the boss gives a mixed round of whatever is still weakest. */
const val SCI_MIX_AT = 0.85

/** The boss's plan for the next round, re-checked before every round: her weakest topic, or null = mixed review. */
fun sciBossPlan(): SciTopic? = weakestSciTopic().takeIf { sciMastery(it) < SCI_MIX_AT }

/**
 * A round on her weakest points in one topic: about 8 of 10 are questions she does not know yet
 * (the ones she got wrong first, then new ones, e.g. the new picture questions), the rest are the
 * known ones she knows least, so they do not fade before the test.
 */
fun pickSciWeak(topic: SciTopic, n: Int = 10): List<SciQ> {
    val pool = sciQuestions(topic)
    val ranked = pool.filter { sciLevel(it) < 2 }
        .sortedBy { sciLevel(it) * 2 + (if (sciNew(it)) 0.5 else 0.0) + Random.nextDouble() * 1.2 }
    val weak = ranked.take(minOf(ranked.size, n - 2))
    val review = pool.filter { it !in weak }.sortedBy { sciLevel(it) + Random.nextDouble() * 1.5 }.take(n - weak.size)
    return (weak + review).shuffled()
}

fun buildSciRound(topic: SciTopic?): List<ChoiceQ> =
    (if (topic == null) pickMix() else if (sciBossMode) pickSciWeak(topic) else pickSci(sciQuestions(topic), 10))
        .map { sciChoice(it) }

@Composable
fun ScienceScreen(onExit: () -> Unit, onHouse: () -> Unit) {
    if (sciBossMode) { ScienceBoss(onExit, onHouse); return }
    // From the office computer, the boss's job opens straight into today's topic.
    var area by rememberSaveable { mutableStateOf(Office.sciStart.also { Office.sciStart = null }) }
    BackHandler(enabled = area != null) { area = null }
    when (val a = area) {
        null -> ScienceMenu(onExit, onPick = { area = it })
        "NOTES" -> ScienceNotes { area = null }
        "MIX" -> ScienceRound(null, onExit = { area = null }, onHouse = onHouse)
        else -> ScienceRound(SciTopic.valueOf(a), onExit = { area = null }, onHouse = onHouse)
    }
}

/**
 * Until the test: the boss is in charge. No topic menu; before every round he checks what she knows
 * and sends her to her weakest topic (or a mixed review once every topic is strong). Leaving the
 * round goes back to the office. The study notes stay readable from the end of a round.
 */
@Composable
fun ScienceBoss(onExit: () -> Unit, onHouse: () -> Unit) {
    Office.sciStart = null
    var n by rememberSaveable { mutableIntStateOf(0) }
    var notes by rememberSaveable { mutableStateOf(false) }
    if (notes) {
        BackHandler { notes = false; n++ }
        ScienceNotes { notes = false; n++ }
        return
    }
    key(n) {
        val plan = remember { sciBossPlan() }
        // The boss's job follows the plan, so what he says in the office matches.
        LaunchedEffect(Unit) {
            if (Office.task == WorkTask.SCIENCE && plan != null && Office.sciTopic != plan) { Office.sciTopic = plan; Store.save() }
        }
        ScienceRound(plan, onExit = onExit, onHouse = onHouse, onAgain = { n++ }, onNotes = { notes = true })
    }
}

/** The boss's line at the top of a round: what he found and why she is here. */
@Composable
fun SciBossLine(plan: SciTopic?) {
    val status = SciTopic.entries.joinToString(" · ") { t -> val l = sciQuestions(t); "${t.emoji} ${sciKnown(l)}/${l.size}" }
    val text = if (plan != null)
        "📋 הבוס בדק מה ${Store.g("את יודעת", "אתה יודע")}: הכי חלש עכשיו ${plan.emoji} ${plan.title}, אז כל הסיבוב עליו 💪"
    else "📋 הבוס בדק: כל הנושאים כבר חזקים! סיבוב חזרה על מה שעוד הכי חלש 🎯"
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFFEFE8FF)).padding(10.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        Text(text, fontSize = 15.sp, color = Purple, fontWeight = FontWeight.Bold)
        Text(status, fontSize = 13.sp, color = Ink)
    }
}

@Composable
fun ScienceMenu(onExit: () -> Unit, onPick: (String) -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        TopBar("🔬 מדעים", onExit)
        Box(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(24.dp))
                .background(Brush.horizontalGradient(SCIENCE_GRADIENT)).padding(18.dp),
            contentAlignment = Alignment.Center,
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text("🔬 המבחן במדעים · 14.12", fontSize = 20.sp, color = Color.White)
                Text(Store.scienceText(), fontSize = 28.sp, fontWeight = FontWeight.Bold, color = Color.White, textAlign = TextAlign.Center)
            }
        }
        BoniSays(Store.g("סלעים, קרקעות ומשאבי טבע. כל יום סיבוב אחד ואת מוכנה! 💪", "סלעים, קרקעות ומשאבי טבע. כל יום סיבוב אחד ואתה מוכן! 💪"),
            BoniMood.HAPPY, size = 64.dp, fontSize = 17)
        Column(Modifier.fillMaxWidth()) {
            val known = sciKnown()
            Text(Store.g("את כבר יודעת", "אתה כבר יודע") + " $known מתוך ${SCI_ALL.size} שאלות", fontSize = 15.sp, color = Ink)
            Spacer(Modifier.height(4.dp))
            LinearProgressIndicator(
                progress = { known.toFloat() / SCI_ALL.size },
                modifier = Modifier.fillMaxWidth().height(10.dp).clip(RoundedCornerShape(5.dp)),
                color = Green, trackColor = Color.White,
            )
        }
        val colors = listOf(Orange, Green, Blue, Pink)
        val boss = Office.sciTopic.takeIf { Office.task == WorkTask.SCIENCE }
        SciTopic.entries.forEachIndexed { i, t ->
            val list = sciQuestions(t)
            val mark = if (t == boss) "📋 " else ""
            BigButton("$mark${t.emoji} ${t.title}  (${sciKnown(list)}/${list.size})", colors[i]) { onPick(t.name) }
        }
        if (boss != null) Text("📋 = המשימה מהבוס להיום", fontSize = 14.sp, color = Purple)
        BigButton("🎲 תרגול משולב (בעיקר מה שעוד לא למדת)", Purple) { onPick("MIX") }
        BigButton("📒 סיכום החומר", Color(0xFF9A8FB0)) { onPick("NOTES") }
    }
}

@Composable
fun ScienceRound(
    topic: SciTopic?,
    onExit: () -> Unit,
    onHouse: () -> Unit,
    onAgain: (() -> Unit)? = null,
    onNotes: (() -> Unit)? = null,
) {
    var round by remember { mutableStateOf(buildSciRound(topic)) }
    var index by remember { mutableIntStateOf(0) }
    var correct by remember { mutableIntStateOf(0) }
    var earned by remember { mutableIntStateOf(0) }
    var bonus by remember { mutableIntStateOf(0) }
    val area = "science-" + (topic?.name?.lowercase() ?: "mix")

    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp)) {
        TopBar(if (topic == null) "🎲 מדעים משולב" else "${topic.emoji} ${topic.title}", onExit)
        if (onAgain != null && index < round.size) { SciBossLine(topic); Spacer(Modifier.height(8.dp)) }
        if (index < round.size) {
            LinearProgressIndicator(
                progress = { index.toFloat() / round.size },
                modifier = Modifier.fillMaxWidth().height(10.dp).clip(RoundedCornerShape(5.dp)),
                color = Green, trackColor = Color.White,
            )
            Text(
                "שאלה ${index + 1} מתוך ${round.size}   ·   הרווחת ⭐ $earned",
                fontSize = 15.sp, color = Ink, modifier = Modifier.padding(vertical = 8.dp),
            )
            val q = round[index]
            Stats.shown(area, "$index: ${q.title} ${q.body}")
            key(index, round) {
                val buddy = remember { randomBuddy() }
                CompositionLocalProvider(LocalBuddy provides buddy) {
                    SciChoiceView(q) { ok, pts ->
                        Store.recordPrep(q.key, ok, pts)
                        if (ok) correct++
                        earned += pts
                        if (index + 1 == round.size) bonus = Store.finishSession()
                        index++
                    }
                }
            }
        } else {
            Summary(correct, round.size, earned, bonus,
                again = onAgain ?: {
                    round = buildSciRound(topic)
                    index = 0
                    correct = 0
                    earned = 0
                    bonus = 0
                },
                onHouse = onHouse,
                onExit = onExit,
            )
            onNotes?.let { Spacer(Modifier.height(10.dp)); BigButton("📒 סיכום החומר", Color(0xFF9A8FB0), onClick = it) }
        }
    }
}

/** A science question: pick, check, then the explanation (always, so she learns the why). */
@Composable
fun SciChoiceView(q: ChoiceQ, onDone: (Boolean, Int) -> Unit) {
    var chosen by remember(q) { mutableIntStateOf(-1) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt(q.title)
        SCI_IMG[q.key]?.let { SciPicture(it) }
        if (q.body.isNotEmpty()) BodyCard(q)
        OptionGrid(q.options, q.answer, chosen, false) { chosen = it; Stats.picked(q.options[it]) }
        if (chosen >= 0) {
            val ok = chosen == q.answer
            val miss = Store.miss(10)
            val praise = remember { listOf("מעולה!", "כל הכבוד!", Store.g("אלופה!", "אלוף!"), "יש!", "מדהים!", "בדיוק!").random() }
            BoniSays(
                if (ok) "$praise +${q.pts} ⭐" else "לא נורא! (−$miss ⭐) הנה ההסבר:",
                if (ok) BoniMood.CHEER else BoniMood.HAPPY,
                if (ok) Color(0xFF1F8A57) else Color(0xFFB85C00),
                size = 60.dp, fontSize = 18,
            )
            if (!ok) Text("התשובה הנכונה: ${q.options[q.answer]}", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1F8A57))
            ExplainBox(q.explain)
            BigButton("הבא", Purple) { onDone(ok, if (ok) q.pts else -miss) }
        }
    }
}

@Composable
fun ScienceNotes(onBack: () -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        TopBar("📒 סיכום החומר", onBack)
        SciTopic.entries.forEach { t ->
            Text("${t.emoji} ${t.title}", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Purple)
            SCI_NOTE_PICS[t]?.let { SciPicture(it) }
            Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Color.White).padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                SCI_NOTES[t].orEmpty().forEach { line ->
                    Text("• " + isolateMath(line), fontSize = 17.sp, color = Ink, lineHeight = 26.sp)
                }
            }
        }
    }
}
