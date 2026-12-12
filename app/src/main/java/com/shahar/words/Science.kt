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

/** The topic she knows least (share of known questions, then fewest answered): the boss's science job. */
fun weakestSciTopic(): SciTopic = SciTopic.entries.minBy { t ->
    val l = sciQuestions(t)
    sciKnown(l).toDouble() / l.size + l.count { !sciNew(it) }.toDouble() / l.size / 100
}

fun buildSciRound(topic: SciTopic?): List<ChoiceQ> =
    (if (topic == null) pickMix() else pickSci(sciQuestions(topic), 10)).map { sciChoice(it) }

@Composable
fun ScienceScreen(onExit: () -> Unit, onHouse: () -> Unit) {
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
fun ScienceRound(topic: SciTopic?, onExit: () -> Unit, onHouse: () -> Unit) {
    var round by remember { mutableStateOf(buildSciRound(topic)) }
    var index by remember { mutableIntStateOf(0) }
    var correct by remember { mutableIntStateOf(0) }
    var earned by remember { mutableIntStateOf(0) }
    var bonus by remember { mutableIntStateOf(0) }
    val area = "science-" + (topic?.name?.lowercase() ?: "mix")

    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp)) {
        TopBar(if (topic == null) "🎲 מדעים משולב" else "${topic.emoji} ${topic.title}", onExit)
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
                again = {
                    round = buildSciRound(topic)
                    index = 0
                    correct = 0
                    earned = 0
                    bonus = 0
                },
                onHouse = onHouse,
                onExit = onExit,
            )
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
