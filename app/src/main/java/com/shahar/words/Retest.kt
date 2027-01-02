package com.shahar.words

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDirection
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Popup
import kotlinx.coroutines.delay
import kotlin.random.Random

/*
 * Shahar's English retest (7.1.2027): practice in the shape of the first test (content in RetestData.kt).
 *
 * A round goes through the test's parts in order: listening, vocabulary, question words, reading,
 * writing. Inside each part the weakest items come up most, and the part she knows least gets one
 * more question. Until the test the boss gives only this.
 *
 * Words go step by step (Daniel): first the word alone (pick its Hebrew), then in a short sentence
 * (3 words to choose from), and only then in test sentences with the whole word bank.
 */

/**
 * Reading-aloud speed of sentences and texts (Daniel): starts at half the normal speed and goes up a step
 * for every 4 right listening answers (a wrong one takes one back), up to normal. Shahar only.
 */
const val RT_SPEED_KEY = "rt:speed"
const val RT_SPEED_STEPS = 6
/** The speed Shahar chose with the - / + buttons: step + 1 (0 = she never chose, the automatic speed is used). */
const val RT_SPEED_OWN_KEY = "rt:speedOwn"
/** Her buttons go a little above normal too. */
const val RT_SPEED_MAX_STEP = 8
fun rtSpeechStep(): Int {
    val own = rtLevel(RT_SPEED_OWN_KEY)
    return if (own > 0) minOf(own - 1, RT_SPEED_MAX_STEP) else minOf(rtLevel(RT_SPEED_KEY) / 4, RT_SPEED_STEPS)
}
fun rtSpeechRate(): Float {
    if (Store.isTomer) return Speaker.NORMAL_RATE
    return Speaker.NORMAL_RATE * (0.5f + 0.5f * rtSpeechStep() / RT_SPEED_STEPS)
}
/** Reading-aloud speed in percent of normal (for the screen and the stats). */
fun rtSpeechPercent(): Int = (rtSpeechRate() / Speaker.NORMAL_RATE * 100).toInt()

/** Redraws the speed buttons when she changes the speed. */
object RtSpeed { var version by mutableIntStateOf(0) }

/** Her own choice (Daniel): - slower, + faster. Logged, so we see the speed she picks and the speed she answers right at. */
fun rtSetSpeed(delta: Int) {
    val step = (rtSpeechStep() + delta).coerceIn(0, RT_SPEED_MAX_STEP)
    Store.levels[RT_SPEED_OWN_KEY] = step + 1
    Store.save()
    RtSpeed.version++
    Stats.speedChosen(rtSpeechPercent(), if (delta > 0) "faster" else "slower")
}

@Composable
fun RtSpeedControl() {
    @Suppress("UNUSED_VARIABLE") val v = RtSpeed.version
    val step = rtSpeechStep()
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFFF3ECFF)).padding(horizontal = 8.dp, vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween,
    ) {
        Text("🐢 −", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = if (step > 0) Purple else Color.LightGray,
            modifier = Modifier.clip(RoundedCornerShape(12.dp)).clickable(enabled = step > 0) { rtSetSpeed(-1) }.padding(horizontal = 12.dp, vertical = 6.dp))
        Text("מהירות הקראה: ${rtSpeechPercent()}%", fontSize = 16.sp, color = Ink, fontWeight = FontWeight.Bold)
        Text("+ 🐇", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = if (step < RT_SPEED_MAX_STEP) Purple else Color.LightGray,
            modifier = Modifier.clip(RoundedCornerShape(12.dp)).clickable(enabled = step < RT_SPEED_MAX_STEP) { rtSetSpeed(1) }.padding(horizontal = 12.dp, vertical = 6.dp))
    }
}

/** Until the retest (test day included) the boss gives only retest practice. */
val retestBoss: Boolean get() = Store.retestSoon

enum class RtKind { LISTEN, READ, MEANING, SHORT, BANK, CAT_MEAN, SORT, VERB_ADJ, PIC, QW_MEAN, QW, WRITE }

/** One question of a round. LISTEN/READ: a = text, b = question. BANK: a = bank, b = sentence. Others: a = index. */
data class RtItem(val kind: RtKind, val key: String, val a: Int = 0, val b: Int = 0, val word: String = "") {
    val part: RtPart get() = when (kind) {
        RtKind.LISTEN -> RtPart.LISTEN
        RtKind.READ -> RtPart.READ
        RtKind.MEANING, RtKind.SHORT, RtKind.BANK -> RtPart.BANK
        RtKind.CAT_MEAN, RtKind.SORT, RtKind.VERB_ADJ -> RtPart.SORT
        RtKind.PIC -> RtPart.PIC
        RtKind.QW_MEAN, RtKind.QW -> RtPart.QWORD
        RtKind.WRITE -> RtPart.WRITE
    }
}

fun rtLevel(key: String) = Store.levels[key] ?: 0

/** Word steps: 0-1 the word alone, 2-3 a short sentence, 4+ test sentences. Known at 5. */
const val RT_WORD_KNOWN = 5
fun rtWordKey(w: String) = "rt:w:$w"

private fun rtListenKey(t: Int, q: Int) = "rt:ls:$t.$q"
private fun rtReadKey(t: Int, q: Int) = "rt:rd:$t.$q"
private fun rtSortKey(i: Int) = "rt:so:${RT_SORT[i].first}"
private fun rtCatKey(c: RtCat) = "rt:cat:${c.en}"
private fun rtPicKey(i: Int) = "rt:pc:$i"
private fun rtQmKey(i: Int) = "rt:qm:$i"
private fun rtQwKey(i: Int) = "rt:qw:$i"
private fun rtWrKey(i: Int) = "rt:wr:$i"

/** 0 (new) .. 1 (known). */
private fun rtScore(key: String, full: Int = 2) = minOf(rtLevel(key).toDouble() / full, 1.0)

/** How ready she is in each part, 0..1. */
fun rtPartScore(p: RtPart): Double {
    val scores: List<Double> = when (p) {
        RtPart.LISTEN -> RT_LISTEN.flatMapIndexed { t, x -> x.qs.indices.map { rtScore(rtListenKey(t, it), 4) } }
        RtPart.READ -> RT_READ.flatMapIndexed { t, x -> x.qs.indices.map { rtScore(rtReadKey(t, it), 4) } }
        RtPart.BANK -> WORDS.map { rtScore(rtWordKey(it.en), RT_WORD_KNOWN) }
        RtPart.SORT -> RT_SORT.indices.map { rtScore(rtSortKey(it)) } + RtCat.entries.map { rtScore(rtCatKey(it)) }
        RtPart.PIC -> RT_PICS.indices.map { rtScore(rtPicKey(it), 1) }
        RtPart.QWORD -> RT_QWORDS.indices.map { rtScore(rtQmKey(it)) } + RT_QW.indices.map { rtScore(rtQwKey(it)) }
        RtPart.WRITE -> RT_WRITE.indices.map { rtScore(rtWrKey(it), 3) }
    }
    return if (scores.isEmpty()) 1.0 else scores.average()
}

fun rtWeakestPart(): RtPart = RtPart.entries.filter { it != RtPart.PIC }.minBy { rtPartScore(it) }

/** Ready for the test, in percent (all parts together). */
fun rtReadyPercent(): Int = (RtPart.entries.map { rtPartScore(it) }.average() * 100).toInt()

/** Picks n, the weak ones much more often (never the same one twice). */
private fun <T> pickWeak(pool: List<T>, n: Int, score: (T) -> Double): List<T> {
    val left = pool.toMutableList()
    val out = mutableListOf<T>()
    repeat(minOf(n, pool.size)) {
        val weights = left.map { val m = 1.15 - score(it); m * m * m }
        var r = Random.nextDouble() * weights.sum()
        var i = 0
        while (i < left.size - 1 && r >= weights[i]) { r -= weights[i]; i++ }
        out.add(left.removeAt(i))
    }
    return out
}

/** A text (the one she knows least) and its n weakest questions, in the text's order. */
private fun isWho(q: RtQ) = q.q.startsWith("Who ")

private fun textItems(texts: List<RtText>, kind: RtKind, n: Int, keyOf: (Int, Int) -> String, whoFirst: Boolean = false): List<RtItem> {
    // Listening: "Who" questions are her weakest (7/14 by 23.12), so most rounds take one she does not know yet.
    val weakWho = if (!whoFirst) emptyList() else texts.indices.flatMap { t ->
        texts[t].qs.indices.filter { isWho(texts[t].qs[it]) && rtScore(keyOf(t, it)) < 1.0 }.map { t to it }
    }
    val allowed = rtTextChoices(texts, kind, keyOf)
    val who = weakWho.filter { it.first in allowed }
    if (who.isNotEmpty() && n > 0 && Random.nextDouble() < 0.75) {
        val (t, wq) = who.random()
        rtTextShown(kind, t)
        val rest = pickWeak(texts[t].qs.indices.filter { it != wq }, n - 1) { rtScore(keyOf(t, it)) }
        return (rest + wq).sorted().map { RtItem(kind, keyOf(t, it), t, it) }
    }
    val t = allowed.minBy { t -> texts[t].qs.indices.map { rtScore(keyOf(t, it)) }.average() + Random.nextDouble() * 0.3 }
    rtTextShown(kind, t)
    val qs = pickWeak(texts[t].qs.indices.toList(), n) { rtScore(keyOf(t, it)) }.sorted()
    return qs.map { RtItem(kind, keyOf(t, it), t, it) }
}

/*
 * Texts take turns (Daniel 26.12: she knew the first five texts by heart, in Hebrew too).
 * The text she has seen least comes next; a text rests for 3 rounds after it came; a text
 * she has learned (every question at level 4) comes back only now and then.
 */
private const val RT_ROUND_KEY = "rt:round"
/** The first five texts of each kind came in many rounds before counting started. */
private const val RT_OLD_TEXTS = 5
private fun rtTextTag(kind: RtKind) = if (kind == RtKind.LISTEN) "ls" else "rd"
private fun rtTextSeenKey(kind: RtKind, t: Int) = "rt:${rtTextTag(kind)}seen:$t"
private fun rtTextLastKey(kind: RtKind, t: Int) = "rt:${rtTextTag(kind)}last:$t"
fun rtTextSeen(kind: RtKind, t: Int): Int = Store.levels[rtTextSeenKey(kind, t)] ?: if (t < RT_OLD_TEXTS) 8 else 0

private fun rtTextChoices(texts: List<RtText>, kind: RtKind, keyOf: (Int, Int) -> String): List<Int> {
    val round = rtLevel(RT_ROUND_KEY)
    val rested = texts.indices.filter { val last = rtLevel(rtTextLastKey(kind, it)); last == 0 || round - last > 3 }
        .ifEmpty { texts.indices.toList() }
    val learning = rested.filter { t -> texts[t].qs.indices.any { rtLevel(keyOf(t, it)) < 4 } }
    val pool = if (learning.isEmpty() || Random.nextDouble() < 0.15) rested else learning
    val least = pool.minOf { rtTextSeen(kind, it) }
    return pool.filter { rtTextSeen(kind, it) == least }
}

private fun rtTextShown(kind: RtKind, t: Int) {
    Store.levels[rtTextSeenKey(kind, t)] = rtTextSeen(kind, t) + 1
    Store.levels[rtTextLastKey(kind, t)] = rtLevel(RT_ROUND_KEY)
}

/** The bank sentence for a word (a random one if there are a few). */
private fun bankFor(word: String): Pair<Int, Int>? =
    RT_BANKS.flatMapIndexed { b, bank -> bank.sentences.indices.filter { bank.sentences[it].second == word }.map { b to it } }.randomOrNull()

/**
 * Words: a few at a time (Daniel: step by step). The words she has started come first; new ones
 * join only while fewer than 8 are in progress; a known word comes back now and then.
 */
/** How many of the 87 words she works on at once (Daniel 21.12: more new words, 15 -> 25). */
const val RT_WORKING_SET = 25

/** New (never seen) words in every round, while there are any left. */
const val RT_NEW_PER_ROUND = 2

private fun wordItems(n: Int): List<RtItem> {
    val all = WORDS.map { it.en }
    // A known word she keeps tapping for its Hebrew is not really known yet: it comes back.
    val started = all.filter { rtLevel(rtWordKey(it)) in 1 until RT_WORD_KNOWN || rtLevel(rtWordKey(it)) >= RT_WORD_KNOWN && rtTaps(it) >= 2 }
    val fresh = all.filter { rtLevel(rtWordKey(it)) == 0 && !Store.levels.containsKey(rtWordKey(it)) }.shuffled()
    val again = all.filter { rtLevel(rtWordKey(it)) == 0 && Store.levels.containsKey(rtWordKey(it)) }
    val known = all.filter { rtLevel(rtWordKey(it)) >= RT_WORD_KNOWN && it !in started }
    val working = (started + again + fresh.take(maxOf(0, RT_WORKING_SET - started.size - again.size))).ifEmpty { known }
    // Words she tapped for their Hebrew count as weaker, so they come up more.
    val picked = pickWeak(working, n) { rtScore(rtWordKey(it), RT_WORD_KNOWN) - minOf(rtTaps(it), 4) * 0.1 }.toMutableList()
    // Every round brings at least 2 words she has never seen, while there are any (Daniel 21.12).
    val newOnes = fresh.filter { it !in picked }.take(maxOf(0, RT_NEW_PER_ROUND - picked.count { it in fresh }))
    newOnes.forEachIndexed { k, w -> if (picked.size > k) picked[picked.size - 1 - k] = w }
    if (known.isNotEmpty() && Random.nextDouble() < 0.3 && picked.size > RT_NEW_PER_ROUND + 1) picked[0] = known.random()
    return picked.map { w ->
        val l = rtLevel(rtWordKey(w))
        val bank = if (l >= 4) bankFor(w) else null
        when {
            l < 2 -> RtItem(RtKind.MEANING, rtWordKey(w), word = w)
            bank == null -> RtItem(RtKind.SHORT, rtWordKey(w), word = w)
            else -> RtItem(RtKind.BANK, rtWordKey(w), bank.first, bank.second, word = w)
        }
    }
}

/** A round, in the order of the test. */
fun buildRtRound(): List<RtItem> {
    val weak = rtWeakestPart()
    fun n(p: RtPart, base: Int) = base + if (p == weak) 1 else 0
    Store.levels[RT_ROUND_KEY] = rtLevel(RT_ROUND_KEY) + 1
    val out = mutableListOf<RtItem>()
    out += textItems(RT_LISTEN, RtKind.LISTEN, n(RtPart.LISTEN, 2), ::rtListenKey, whoFirst = true)
    out += wordItems(n(RtPart.BANK, 8))
    // Column names first: until she knows what places/verbs/adjectives/food mean, each round teaches one or two.
    val cats = RtCat.entries.filter { rtLevel(rtCatKey(it)) < 2 }
    val catQs = pickWeak(cats, minOf(cats.size, 2)) { rtScore(rtCatKey(it)) }
    out += catQs.map { RtItem(RtKind.CAT_MEAN, rtCatKey(it), it.ordinal) }
    out += pickWeak(RT_SORT.indices.toList(), maxOf(1, n(RtPart.SORT, 2) - catQs.size / 2)) { rtSortWeak(it) }.map { RtItem(RtKind.SORT, rtSortKey(it), it) }
    // Verbs or adjectives? (Daniel 23.12: she mixes them up.) Two short ones a round until she knows them all.
    val va = RT_SORT.indices.filter { RT_SORT[it].second == RtCat.VERB || RT_SORT[it].second == RtCat.ADJ }
    if (va.any { rtScore(rtSortKey(it)) < 1.0 }) {
        val taken = out.filter { it.kind == RtKind.SORT }.map { it.a }.toSet()
        out += pickWeak(va.filter { it !in taken }, 2) { rtSortWeak(it) }.map { RtItem(RtKind.VERB_ADJ, rtSortKey(it), it) }
    }
    if (rtPartScore(RtPart.PIC) < 1.0 || Random.nextDouble() < 0.3)
        out += pickWeak(RT_PICS.indices.toList(), 1) { rtScore(rtPicKey(it), 1) }.map { RtItem(RtKind.PIC, rtPicKey(it), it) }
    // Question words: first what they mean, then which answer fits a question.
    val qMeanDone = RT_QWORDS.indices.all { rtLevel(rtQmKey(it)) >= 2 }
    repeat(n(RtPart.QWORD, 1)) { k ->
        out += if (!qMeanDone && k == 0) pickWeak(RT_QWORDS.indices.toList(), 1) { rtScore(rtQmKey(it)) }.map { RtItem(RtKind.QW_MEAN, rtQmKey(it), it) }
        else pickWeak(RT_QW.indices.toList(), 1) { rtScore(rtQwKey(it)) }.map { RtItem(RtKind.QW, rtQwKey(it), it) }
    }
    out += textItems(RT_READ, RtKind.READ, n(RtPart.READ, 3), ::rtReadKey)
    out += pickWeak(RT_WRITE.indices.toList(), n(RtPart.WRITE, 1)) { rtScore(rtWrKey(it), 3) }.map { RtItem(RtKind.WRITE, rtWrKey(it), it) }
    return out
}

/** One answer: the item's level and the points (to the salary at work). */
/** Mistakes on a sort word (kept), so words she got wrong come back more often. */
private fun rtSortMissKey(i: Int) = "rt:som:${RT_SORT[i].first}"
private fun rtSortWeak(i: Int) = rtScore(rtSortKey(i)) - minOf(rtLevel(rtSortMissKey(i)), 4) * 0.15

private fun rtRecord(item: RtItem, ok: Boolean, pts: Int, levelUp: Boolean = true) {
    val l = rtLevel(item.key)
    // For the stats: a question she never answered before, and a text she sees for the first time (real reading, not memory).
    val firstQ = !Store.levels.containsKey(item.key)
    val newText = if (item.kind == RtKind.LISTEN || item.kind == RtKind.READ) rtTextSeen(item.kind, item.a) <= 1 else null
    if (item.kind == RtKind.SORT || item.kind == RtKind.VERB_ADJ) {
        val mk = rtSortMissKey(item.a)
        Store.levels[mk] = if (ok) maxOf(rtLevel(mk) - 1, 0) else rtLevel(mk) + 2
    }
    // Words drop a whole step on a mistake (back to the easier exercise), the rest one level.
    val drop = if (item.part == RtPart.BANK) 2 else 1
    Store.levels[item.key] = if (!ok) maxOf(l - drop, 0) else if (levelUp) minOf(l + 1, 6) else l
    // Reading-aloud speed follows how she does in listening.
    if (item.kind == RtKind.LISTEN) Store.levels[RT_SPEED_KEY] = (rtLevel(RT_SPEED_KEY) + if (ok) 1 else -1).coerceIn(0, RT_SPEED_STEPS * 4)
    // A word answered right: her taps on it count half as much from now on.
    if (ok && item.word.isNotEmpty() && rtTaps(item.word) > 0) Store.levels["rt:tap:${item.word}"] = rtTaps(item.word) / 2
    if (!Office.earn(pts)) Store.points = maxOf(0, Store.points + pts)
    Store.save()
    Stats.answered(item.key, ok, pts, firstQ, newText)
}

/** The round in progress: goes on where she was (after turning the phone or leaving), new one each day or after it ends. */
object RtSession {
    var round: List<RtItem>? = null
    var day = -1L
    var index by mutableIntStateOf(0)
    var correct by mutableIntStateOf(0)
    var earned by mutableIntStateOf(0)
    var bonus by mutableIntStateOf(0)

    fun current(): List<RtItem> {
        val r = round
        if (r != null && index < r.size && day == Store.today() && Store.profile == SHAHAR) return r
        clear()
        return buildRtRound().also { round = it; day = Store.today() }
    }

    fun clear() { round = null; index = 0; correct = 0; earned = 0; bonus = 0 }
}

// ---------- Screen ----------

@Composable
fun RetestScreen(onExit: () -> Unit, onHouse: () -> Unit) {
    var tips by rememberSaveable { mutableStateOf(false) }
    var n by rememberSaveable { mutableIntStateOf(0) }
    if (tips) {
        BackHandler { tips = false }
        RetestTips { tips = false }
        return
    }
    key(n) { RetestRound(onExit, onHouse, onAgain = { RtSession.clear(); n++ }, onTips = { tips = true }) }
}

@Composable
fun RetestHeader(onTips: () -> Unit) {
    val weak = remember { rtWeakestPart() }
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFFE6F4FF)).padding(10.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        Text("📘 ${Store.retestText()}", fontSize = 16.sp, color = Ink, fontWeight = FontWeight.Bold)
        Text("📋 הבוס בדק: הכי חלש עכשיו ${weak.emoji} ${weak.title}, אז יהיה ממנו יותר בסיבוב 💪", fontSize = 14.sp, color = Purple, fontWeight = FontWeight.Bold)
        Text("מוכנה למבחן: ${rtReadyPercent()}%", fontSize = 13.sp, color = Ink)
        RtSpeedControl()
        Text(
            "💡 איך פותרים כל חלק במבחן", fontSize = 15.sp, color = Blue, fontWeight = FontWeight.Bold,
            modifier = Modifier.clickable(onClick = onTips).padding(vertical = 4.dp),
        )
    }
}

@Composable
fun RetestRound(onExit: () -> Unit, onHouse: () -> Unit, onAgain: () -> Unit, onTips: () -> Unit) {
    val round = remember { RtSession.current() }
    val ss = RtSession
    // Leaving in the middle of a round asks first (Daniel): she tended to leave right after a mistake.
    var asking by remember { mutableStateOf(false) }
    val midRound = ss.index in 1 until round.size
    BackHandler(enabled = midRound) { asking = true }
    if (asking) {
        val left = round.size - ss.index
        androidx.compose.material3.AlertDialog(
            onDismissRequest = { asking = false; Stats.exitAsked(true, left) },
            title = { Text("רגע, לצאת באמצע? 🙂", fontWeight = FontWeight.Bold, fontSize = 22.sp) },
            text = {
                Text(
                    (if (left == 1) "נשארה רק עוד שאלה אחת בסבב!" else "נשארו עוד $left שאלות בסבב.") +
                        "\nטעויות זה חלק מהלמידה, ואפשר להמשיך 💪\nאם תצאי, בפעם הבאה ממשיכים מאותה שאלה.",
                    fontSize = 18.sp,
                )
            },
            confirmButton = {
                androidx.compose.material3.Button(onClick = { asking = false; Stats.exitAsked(true, left) }) {
                    Text("להמשיך לתרגל 💪", fontSize = 18.sp)
                }
            },
            dismissButton = {
                androidx.compose.material3.TextButton(onClick = { asking = false; Stats.exitAsked(false, left); onExit() }) {
                    Text("לצאת", fontSize = 16.sp)
                }
            },
        )
    }
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp)) {
        TopBar("📘 מבחן חוזר באנגלית") { if (midRound) asking = true else onExit() }
        if (ss.index < round.size) {
            if (ss.index == 0) { RetestHeader(onTips); Spacer(Modifier.height(8.dp)) }
            LinearProgressIndicator(
                progress = { ss.index.toFloat() / round.size },
                modifier = Modifier.fillMaxWidth().height(10.dp).clip(RoundedCornerShape(5.dp)),
                color = Pink, trackColor = Color.White,
            )
            val item = round[ss.index]
            Text(
                "שאלה ${ss.index + 1} מתוך ${round.size}  ·  ${item.part.emoji} ${item.part.title}  ·  ⭐\u00A0${ss.earned}",
                fontSize = 15.sp, color = Ink, modifier = Modifier.padding(vertical = 8.dp),
            )
            Stats.shown("retest", "${ss.index}: ${item.kind} ${item.key}")
            key(ss.index) {
                val buddy = remember { randomBuddy() }
                CompositionLocalProvider(LocalBuddy provides buddy) {
                    RtQuestion(item) { ok, pts, up ->
                        RtTap.nextQuestion()
                        rtRecord(item, ok, pts, up)
                        if (ok) ss.correct++
                        ss.earned += maxOf(pts, 0)
                        if (ss.index + 1 == round.size) ss.bonus = Store.finishSession()
                        ss.index++
                    }
                }
            }
        } else {
            Summary(ss.correct, round.size, ss.earned, ss.bonus, again = onAgain, onHouse = onHouse, onExit = onExit)
            Spacer(Modifier.height(10.dp))
            BigButton("💡 איך פותרים כל חלק במבחן", Color(0xFF7FA8C9), onClick = onTips)
        }
    }
}

@Composable
fun RtQuestion(item: RtItem, onDone: (ok: Boolean, pts: Int, levelUp: Boolean) -> Unit) {
    when (item.kind) {
        RtKind.LISTEN -> RtTextQuestion(RT_LISTEN[item.a], item.b, listen = true, level = rtLevel(item.key), onDone = onDone)
        RtKind.READ -> RtTextQuestion(RT_READ[item.a], item.b, listen = false, level = rtLevel(item.key), onDone = onDone)
        RtKind.MEANING -> RtMeaning(item.word, onDone)
        RtKind.SHORT -> RtShort(item.word, onDone)
        RtKind.BANK -> RtBankQ(RT_BANKS[item.a], item.b, onDone)
        RtKind.CAT_MEAN -> RtCatMeaning(RtCat.entries[item.a], onDone)
        RtKind.SORT -> RtSort(item.a, onDone)
        RtKind.VERB_ADJ -> RtVerbAdj(item.a, onDone)
        RtKind.PIC -> RtPic(item.a, onDone)
        RtKind.QW_MEAN -> RtQwMeaning(item.a, onDone)
        RtKind.QW -> RtQw(item.a, onDone)
        RtKind.WRITE -> RtWriteQ(item.a, onDone)
    }
}

// ---------- Shared pieces ----------

/** The instruction like on the test page: English, and the Hebrew under it. */
@Composable
private fun TestHeading(@Suppress("UNUSED_PARAMETER") en: String, he: String) {
    // Only the Hebrew, big and clear (Daniel: she can't really read the English instruction yet).
    Text(
        he, fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Purple,
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Color(0xFFF1ECFF)).padding(horizontal = 12.dp, vertical = 10.dp),
    )
}

@Composable
private fun RtResult(ok: Boolean, pts: Int, wrongText: String) {
    val praise = remember { listOf("מעולה!", "כל הכבוד!", "אלופה!", "יש!", "מדהים!", "בדיוק!").random() }
    BoniSays(
        if (ok) "$praise +$pts ⭐" else "לא נורא! $wrongText",
        if (ok) BoniMood.CHEER else BoniMood.HAPPY,
        if (ok) Color(0xFF1F8A57) else Color(0xFFB85C00),
        size = 60.dp, fontSize = 18,
    )
}

@Composable
private fun NextButton(holdSeconds: Int = 0, onClick: () -> Unit) {
    // holdSeconds: "Next" waits so she reads the Hebrew sentence first (Daniel 2.1: 3 seconds).
    var left by remember { mutableIntStateOf(holdSeconds) }
    LaunchedEffect(Unit) { while (left > 0) { kotlinx.coroutines.delay(1000); left-- } }
    val label = when { Speaker.speaking -> "🔊 ..."; left > 0 -> "הבא ($left)"; else -> "הבא" }
    BigButton(label, Purple, enabled = !Speaker.speaking && left == 0, onClick = onClick)
}

@Composable
private fun EnglishLine(text: String, size: Int = 22, color: Color = Ink, speak: Boolean = true, where: String = "sentence") {
    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        Row(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White).padding(12.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (speak) Text(
                "🔊", fontSize = size.sp,
                modifier = Modifier.clickable { Speaker.speak(text.replace("___", "blank").replace(Regex("\\(.*\\)"), "")) }.padding(end = 8.dp),
            )
            TapText(text, where, "line:$text", size, color, bold = true, modifier = Modifier.weight(1f))
        }
    }
}

@Composable
private fun RtField(text: String, enabled: Boolean, onChange: (String) -> Unit, onDone: () -> Unit, oneLine: Boolean = true) {
    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        OutlinedTextField(
            value = text,
            onValueChange = { if (enabled) onChange(it) },
            singleLine = oneLine,
            minLines = if (oneLine) 1 else 2,
            textStyle = TextStyle(fontSize = 22.sp, color = Ink),
            // No suggestions from the keyboard: she writes it herself.
            keyboardOptions = KeyboardOptions(
                capitalization = KeyboardCapitalization.None, keyboardType = KeyboardType.Password, autoCorrectEnabled = false,
                imeAction = ImeAction.Done,
            ),
            keyboardActions = KeyboardActions(onDone = { onDone() }),
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

/** What she hears: level 0 = only the sentence with the answer, 1-2 = it and the ones around it (3), 3+ = all of it. */
fun listenClip(text: String, evidence: String, level: Int): String {
    val ss = sentencesOf(text)
    val at = ss.indexOfFirst { it.contains(evidence, ignoreCase = true) }
    if (at < 0 || level >= 3) return text
    if (level == 0) return ss[at]
    val from = (at - 1).coerceIn(0, maxOf(0, ss.size - 3))
    return ss.subList(from, minOf(ss.size, from + 3)).joinToString(" ")
}

/** Sentences of a text, one per line (the lines of a letter stay as they are). */
private fun sentencesOf(text: String): List<String> =
    text.split("\n").flatMap { it.split(Regex("(?<=[.!?])\\s+")) }.map { it.trim() }.filter { it.isNotEmpty() }

/** The text: the sentence with the answer in color (after answering), or tap-to-choose a sentence. */
@Composable
private fun PassageCard(text: String, highlight: String?, chosen: String? = null, onTap: ((String) -> Unit)? = null) {
    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        Column(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White)
                .border(2.dp, Blue.copy(alpha = 0.4f), RoundedCornerShape(16.dp)).padding(10.dp),
            verticalArrangement = Arrangement.spacedBy(3.dp),
        ) {
            sentencesOf(text).forEach { s ->
                val hit = highlight != null && highlight.isNotEmpty() && s.contains(highlight, ignoreCase = true)
                val bg = when {
                    hit -> Color(0xFFFFF0A8)
                    chosen == s -> Color(0xFFE9E1FF)
                    else -> Color.Transparent
                }
                // Tap a word: its Hebrew (Daniel). Choosing a sentence (open questions): tap it, or a word in it.
                TapText(
                    s, "text", "text:$s", 18, Ink, bold = hit, onWord = onTap?.let { f -> { f(s) } },
                    modifier = Modifier.clip(RoundedCornerShape(8.dp)).background(bg)
                        .clickable(enabled = onTap != null) { onTap?.invoke(s) }.padding(horizontal = 4.dp, vertical = 2.dp),
                )
            }
        }
    }
}

// ---------- Listening and reading ----------

/** How much of the text she reads now, and a button to hear it (slowly). */
@Composable
private fun ReadLabel(t: RtText) {
    val n = sentencesOf(t.text).size
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        Text(if (n == 1) "📖 משפט אחד מהטקסט" else if (n <= 3) "📖 $n משפטים מהטקסט" else "📖 הטקסט המלא, כמו במבחן",
            fontSize = 15.sp, color = Purple, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
        Text("🔊 להקריא", fontSize = 16.sp, color = Blue, fontWeight = FontWeight.Bold,
            modifier = Modifier.clip(RoundedCornerShape(12.dp)).clickable { Speaker.speak(t.text) }.padding(6.dp))
    }
    RtSpeedControl()
}

/** What is wrong with a typed answer that is not real English (gibberish, Hebrew), or "" if it is fine. */
fun rtNotWords(typed: String, passage: String): String {
    if (typed.any { it in 'א'..'ת' }) return "כותבים באנגלית! מעתיקים את המילים מהטקסט ✍️"
    val inText = passage.lowercase().split(Regex("[^a-z0-9']+")).toSet()
    val bad = typed.split(Regex("\\s+")).filter { it.isNotBlank() }.filter { w ->
        val l = w.lowercase().trim('.', ',', '!', '?')
        l.isNotEmpty() && l !in inText && !dicRealWord(w, false)
    }
    return if (bad.isEmpty()) "" else "${bad.joinToString(", ")}: זו לא מילה באנגלית. מחפשים את התשובה בטקסט ומעתיקים אותה ✍️"
}

@Composable
fun RtTextQuestion(t0: RtText, qi: Int, listen: Boolean, level: Int = 0, onDone: (Boolean, Int, Boolean) -> Unit) {
    val q = t0.qs[qi]
    // Reading grows step by step too (Daniel): first the sentence with the answer, then about 3 sentences, then the whole text.
    val t = remember { if (listen) t0 else t0.copy(text = listenClip(t0.text, q.evidence, level)) }
    when (q.kind) {
        RqKind.MC, RqKind.TF -> RtTextChoice(t, q, listen, level, onDone)
        RqKind.FILL -> RtTextFill(t, q, onDone)
        RqKind.OPEN -> RtTextOpen(t, q, onDone)
    }
}

@Composable
private fun ListenButton(text: String) {
    Text(
        "🔊 להקשיב להודעה", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Color.White, textAlign = TextAlign.Center,
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(Purple)
            .clickable { Speaker.speak(text) }.padding(vertical = 16.dp),
    )
}

/** Choose (or True / False). Listening: hear it (no text) and choose; after answering the text is shown. */
@Composable
private fun RtTextChoice(t: RtText, q: RtQ, listen: Boolean, level: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    // Listening grows step by step (Daniel): one sentence, then about 3, then the whole announcement.
    val clip = remember { if (listen) listenClip(t.text, q.evidence, level) else t.text }
    val options = remember { if (q.kind == RqKind.TF) listOf("True", "False") else q.options.shuffled() }
    val answer = options.indexOf(q.options[0])
    var chosen by remember { mutableIntStateOf(-1) }
    // Reading: the text is read out first, and the answer can be checked only after it (no guessing in 2 seconds).
    var heard by remember { mutableStateOf(listen) }
    LaunchedEffect(Unit) {
        Speaker.speak(clip)
        if (!listen) { delay(400); while (Speaker.speaking) delay(200); heard = true }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        when {
            listen -> TestHeading("Listen and circle the correct answer.", "האזיני להודעה ובחרי את התשובה הנכונה")
            q.kind == RqKind.TF -> TestHeading("Write True or False.", "קראי את הטקסט: נכון (True) או לא נכון (False)?")
            else -> TestHeading("Read the text and circle the correct answer.", "קראי את הטקסט ובחרי את התשובה הנכונה")
        }
        if (listen) {
            val n = sentencesOf(clip).size
            Text(
                if (clip == t.text) "🔊 ההודעה המלאה, כמו במבחן" else if (n == 1) "🔊 משפט אחד מההודעה" else "🔊 $n משפטים מההודעה",
                fontSize = 15.sp, color = Purple, fontWeight = FontWeight.Bold,
            )
            if (chosen < 0) { ListenButton(clip); RtSpeedControl() } else PassageCard(clip, q.evidence)
        } else {
            ReadLabel(t)
            PassageCard(t.text, if (chosen >= 0) q.evidence else null)
        }
        EnglishLine(q.q, 21, Blue, where = "question")
        RtOptions(options, answer, chosen, enabled = heard) { chosen = it; Stats.picked(options[it]) }
        if (chosen >= 0) {
            val ok = chosen == answer
            val miss = Store.miss(10)
            RtResult(ok, 3, "התשובה מסומנת בצהוב בטקסט 👆")
            if (listen && !ok) {
                // After a mistake: hear again only the sentence with the answer.
                val answerLine = remember { sentencesOf(clip).firstOrNull { it.contains(q.evidence, ignoreCase = true) } ?: q.evidence }
                LaunchedEffect(Unit) { delay(500); Speaker.speak(answerLine) }
                Text(
                    "🔊 לשמוע שוב את המשפט עם התשובה", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Color.White, textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(Blue)
                        .clickable { Speaker.speak(answerLine) }.padding(vertical = 12.dp),
                )
            }
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

/** Complete the sentence with a word from the text. */
@Composable
private fun RtTextFill(t: RtText, q: RtQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    var text by remember { mutableStateOf("") }
    var result by remember { mutableStateOf<Boolean?>(null) }
    var warn by remember { mutableStateOf("") }
    val check = {
        if (text.isNotBlank() && result == null) {
            Stats.picked(text)
            warn = rtNotWords(text, t.text)
            if (warn.isEmpty()) {
                val typed = normalize(text).trim('.', ' ')
                result = q.accept.any { it.lowercase() == typed }
            }
        }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Complete the sentences.", "השלימי את המשפט. התשובה כתובה בטקסט: מחפשים אותה ומעתיקים")
        ReadLabel(t)
        PassageCard(t.text, if (result != null) q.evidence else null)
        EnglishLine(q.q, 21, Blue, where = "question")
        RtField(text, result == null, { text = it; warn = "" }, check)
        if (warn.isNotEmpty()) Text(warn, fontSize = 16.sp, color = Color(0xFFB85C00), fontWeight = FontWeight.Bold)
        val r = result
        if (r == null) BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) { check() }
        else {
            RtResult(r, 5, "התשובה: ${q.accept[0]}. היא מסומנת בצהוב בטקסט 👆")
            EnglishLine(q.q.replace("___", q.accept[0]), 19, Color(0xFF1F8A57))
            NextButton { onDone(r, if (r) 5 else 0, true) }
        }
    }
}

/** An open question, in two steps: find the sentence with the answer, then write the answer in English. */
@Composable
private fun RtTextOpen(t: RtText, q: RtQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    var chosen by remember { mutableStateOf<String?>(null) }
    var found by remember { mutableStateOf<Boolean?>(null) }
    var text by remember { mutableStateOf("") }
    var result by remember { mutableStateOf<Boolean?>(null) }
    var warn by remember { mutableStateOf("") }
    val check = {
        if (text.isNotBlank() && result == null) {
            Stats.picked(text)
            // Gibberish (nn, gg...) or Hebrew is not an answer: she tries again (Daniel).
            warn = rtNotWords(text, t.text)
            if (warn.isEmpty()) {
                val typed = text.lowercase()
                result = q.accept.any { typed.contains(it) }
            }
        }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Answer the questions.", "עני על השאלה באנגלית. קודם מוצאים בטקסט את המשפט עם התשובה")
        ReadLabel(t)
        EnglishLine(q.q, 21, Blue, where = "question")
        if (found == null) {
            Prompt("שלב 1: לחצי על המשפט בטקסט שיש בו את התשובה 👇")
            PassageCard(t.text, null, chosen) { s -> chosen = s }
            BigButton("זה המשפט ✓", Green, enabled = chosen != null) {
                Stats.picked("line: $chosen")
                found = chosen?.contains(q.evidence, ignoreCase = true) == true
            }
        } else {
            PassageCard(t.text, q.evidence)
            if (found == true) Text("✅ מצאת את המשפט הנכון!", fontSize = 17.sp, color = Color(0xFF1F8A57), fontWeight = FontWeight.Bold)
            else Text("המשפט עם התשובה מסומן בצהוב 👆", fontSize = 17.sp, color = Color(0xFFB85C00), fontWeight = FontWeight.Bold)
            Prompt("שלב 2: כתבי את התשובה באנגלית (אפשר להעתיק מהמשפט):")
            RtField(text, result == null, { text = it; warn = "" }, check, oneLine = false)
            if (warn.isNotEmpty()) Text(warn, fontSize = 16.sp, color = Color(0xFFB85C00), fontWeight = FontWeight.Bold)
            val r = result
            if (r == null) BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) { check() }
            else {
                RtResult(r, 6, "כותבים באנגלית, מהטקסט.")
                Text("תשובה טובה:", fontSize = 16.sp, color = Purple)
                EnglishLine(q.model, 20, Color(0xFF1F8A57))
                // A right answer without finding the sentence first is right, but the level stays.
                NextButton { onDone(r, if (r) (if (found == true) 6 else 4) else 0, found == true) }
            }
        }
    }
}

// ---------- Words, step by step ----------

/** Step 1: the word alone, pick its Hebrew. */
@Composable
fun RtMeaning(word: String, onDone: (Boolean, Int, Boolean) -> Unit) {
    val he = rtHe(word)
    val options = remember { (WORDS.filter { it.en != word && it.he != he }.shuffled().take(3).map { it.he } + he).shuffled() }
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(word) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("מילה מהרשימה! מה הפירוש שלה?")
        WordCard(word, english = true)
        OptionGrid(options, options.indexOf(he), chosen, false) { chosen = it; Stats.picked(options[it]) }
        if (chosen >= 0) {
            val ok = options[chosen] == he
            val miss = Store.miss(10)
            RtResult(ok, 3, "$word = $he")
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

/** Step 2: the word in a short sentence, 3 words to choose from. */
private val RT_MONTHS = setOf("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
private val RT_DAYS = setOf("Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday")
private val RT_NUMBERS = ("one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen " +
    "twenty thirty forty fifty sixty seventy eighty ninety hundred").split(" ").toSet() + "a hundred"

/** Two words of the same kind (two months, two days, two numbers): both may fit the same sentence. */
fun rtSameKind(a: String, b: String): Boolean =
    (a in RT_MONTHS && b in RT_MONTHS) || (a in RT_DAYS && b in RT_DAYS) || (a in RT_NUMBERS && b in RT_NUMBERS)

@Composable
fun RtShort(word: String, onDone: (Boolean, Int, Boolean) -> Unit) {
    val sentence = RT_SHORT[word] ?: "___"
    val options = remember {
        // Not another word of the same kind: in "My birthday is in ___." every month fits (Shahar's reports 21.12).
        val others = WORDS.map { it.en }.filter { it != word && RT_SHORT[it] != null && it.lowercase() != word.lowercase() && !rtSameKind(it, word) }.shuffled().take(2)
        (others + word).shuffled()
    }
    var chosen by remember { mutableIntStateOf(-1) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Complete the sentence.", "איזו מילה מתאימה למשפט?")
        EnglishLine(sentence, 24)
        // The answers are the words being tested: tapping one reads it out but does not translate it.
        RtOptions(options, options.indexOf(word), chosen, translate = false) {
            chosen = it
            Stats.picked(options[it])
            Speaker.speak(sentence.replace("___", word).replace(Regex("\\(.*\\)"), ""))
        }
        if (chosen >= 0) {
            val ok = options[chosen] == word
            val miss = Store.miss(10)
            RtResult(ok, 4, "$word = ${rtHe(word)}")
            EnglishLine(sentence.replace("___", word), 20, Color(0xFF1F8A57))
            RtSentHe(sentence.replace("___", word))
            Text("${word} = ${rtHe(word)}", fontSize = 17.sp, color = Purple, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            NextButton(rtSentHold(sentence.replace("___", word))) { onDone(ok, if (ok) 4 else -miss, true) }
        }
    }
}

fun rtSentHold(sentence: String): Int = if (rtSentHe(sentence) != null) 3 else 0

/** The whole sentence in Hebrew, only after she answered (Shahar asked, report 2.1; before would give the answer away). */
@Composable
fun RtSentHe(sentence: String) {
    rtSentHe(sentence)?.let { Text("בעברית: $it", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center) }
}

/** Step 3, like the test: a sentence and the whole word bank. Tap a word, then check. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun RtBankQ(bank: RtBank, si: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (sentence, word) = bank.sentences[si]
    val words = remember { bank.words.shuffled() }
    var selected by remember { mutableStateOf<String?>(null) }
    var result by remember { mutableStateOf<Boolean?>(null) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Complete the sentences.", "השלימי את המשפט עם המילה המתאימה מהמחסן")
        EnglishLine(sentence.replace("___", selected?.let { "[$it]" } ?: "_______"), 22, speak = false)
        Text("💡 קראי את כל המשפט. מה הוא אומר? איזו מילה נותנת לו משמעות?", fontSize = 14.sp, color = Purple)
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                words.forEach { b ->
                    val on = selected == b
                    val bg = when {
                        result != null && b == word -> Green
                        result == false && on -> Red
                        on -> MarkBg
                        else -> Color.White
                    }
                    Box(
                        Modifier.clip(RoundedCornerShape(12.dp)).background(bg)
                            .border(if (on) 3.dp else 2.dp, Purple.copy(alpha = if (on) 1f else 0.4f), RoundedCornerShape(12.dp))
                            .clickable(enabled = result == null) { selected = b; Speaker.speak(b) }
                            .padding(horizontal = 12.dp, vertical = 6.dp),
                    ) {
                        // The bank words are what is tested: no Hebrew bubble until she has answered (Daniel 26.12).
                        TapText(b, "bank", "bank:$b", 19, if (bg == Green || bg == Red) Color.White else Ink, bold = true, fill = false, translate = result != null,
                            onWord = { if (result == null) selected = b })
                    }
                }
            }
        }
        val r = result
        if (r == null) BigButton(if (selected == null) "בוחרים מילה ואז בודקים" else "בדיקה ✓", Green, enabled = selected != null) {
            Stats.picked(selected ?: "")
            result = selected == word
            Speaker.speak(sentence.replace("___", word).replace(Regex("\\(.*\\)"), ""))
        } else {
            RtResult(r, 5, "המילה המתאימה: $word (${rtHe(word)})")
            EnglishLine(sentence.replace("___", word), 20, Color(0xFF1F8A57))
            RtSentHe(sentence.replace("___", word))
            if (!r) selected?.let { Text("$it = ${rtHe(it)}, וזה לא מתאים כאן", fontSize = 16.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center) }
            NextButton(rtSentHold(sentence.replace("___", word))) { onDone(r, if (r) 5 else 0, true) }
        }
    }
}

// ---------- Sort into columns ----------

@Composable
fun RtSort(i: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (word, cat) = RT_SORT[i]
    val cats = RtCat.entries
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(word) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Write the words in the correct column.", "לאיזו עמודה המילה שייכת?")
        WordCard(word, english = true)
        // Only the English column names, like in the test; tapping one shows its Hebrew in the bubble (Daniel).
        RtOptions(cats.map { it.en }, cats.indexOf(cat), chosen) { chosen = it; Stats.picked(cats[it].en) }
        if (chosen >= 0) {
            val ok = cats[chosen] == cat
            val miss = Store.miss(10)
            RtResult(ok, 3, "המילה $word היא ${cat.one} (${cat.en})")
            // How to tell: the word in a sentence of its column (sounds right), and, after a mistake,
            // in a sentence of the column she picked (sounds wrong). Hebrew and English on their own lines.
            Text("$word = ${rtHe(word)}. זה ${cat.what}, ולכן זה ${cat.one}. בודקים במשפט:", fontSize = 16.sp, color = Purple, modifier = Modifier.fillMaxWidth())
            EnglishLine(rtCatExample(cat, word) + " ✓", 20, Color(0xFF1F8A57))
            if (!ok) {
                val bad = cats[chosen]
                Text("${bad.one} (${bad.en}) זה ${bad.what}. במשפט של ${bad.one} זה לא נשמע נכון:", fontSize = 15.sp, color = Ink, modifier = Modifier.fillMaxWidth())
                EnglishLine(bad.frame.replace("___", word) + " ✗", 20, Color(0xFFD64545))
            }
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

/** Verb or adjective? Only the two columns, with a simple hint. */
@Composable
fun RtVerbAdj(i: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (word, cat) = RT_SORT[i]
    val cats = listOf(RtCat.VERB, RtCat.ADJ)
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(word) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Verb or adjective?", "פועל או תואר?")
        WordCard(word, english = true)
        Column(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFFFFF6DA)).padding(10.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp),
        ) {
            Text("🏃 אפשר לעשות את זה? ⬅ verbs", fontSize = 18.sp, color = Ink, fontWeight = FontWeight.Bold)
            Text("🎨 זה מתאר איך משהו? ⬅ adjectives", fontSize = 18.sp, color = Ink, fontWeight = FontWeight.Bold)
        }
        RtOptions(cats.map { it.en }, cats.indexOf(cat), chosen) { chosen = it; Stats.picked(cats[it].en) }
        if (chosen >= 0) {
            val ok = cats[chosen] == cat
            val miss = Store.miss(10)
            RtResult(ok, 3, "המילה $word היא ${cat.one} (${cat.en})")
            Text("$word = ${rtHe(word)}. ${if (cat == RtCat.VERB) "אפשר לעשות את זה" else "זה מתאר איך משהו"}, ולכן זה ${cat.one}:", fontSize = 16.sp, color = Purple, modifier = Modifier.fillMaxWidth())
            EnglishLine(rtCatExample(cat, word) + " ✓", 20, Color(0xFF1F8A57))
            if (!ok) {
                val bad = cats[chosen]
                Text("במשפט של ${bad.one} זה לא נשמע נכון:", fontSize = 15.sp, color = Ink, modifier = Modifier.fillMaxWidth())
                EnglishLine(bad.frame.replace("___", word) + " ✗", 20, Color(0xFFD64545))
            }
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

// ---------- Choose the picture ----------

@Composable
fun RtPic(i: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (sentence, right, wrong) = RT_PICS[i]
    val options = remember { listOf(right, wrong).shuffled() }
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(sentence) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Choose the correct picture.", "בחרי את התמונה שמתאימה למשפט")
        EnglishLine(sentence, 22)
        OptionGrid(options, options.indexOf(right), chosen, true) { chosen = it; Stats.picked(options[it]) }
        if (chosen >= 0) {
            val ok = options[chosen] == right
            val miss = Store.miss(10)
            RtResult(ok, 3, "קוראים כל מילה במשפט ובודקים בתמונה")
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

// ---------- Question words ----------

@Composable
fun RtQwMeaning(i: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (en, he) = RT_QWORDS[i]
    val options = remember { (RT_QWORDS.filter { it.first != en }.shuffled().take(3).map { it.second } + he).shuffled() }
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(en) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("מילת שאלה! היא אומרת מה רוצים לדעת. מה הפירוש?")
        WordCard(en, english = true)
        OptionGrid(options, options.indexOf(he), chosen, false) { chosen = it; Stats.picked(options[it]) }
        if (chosen >= 0) {
            val ok = options[chosen] == he
            val miss = Store.miss(10)
            RtResult(ok, 3, "$en = $he")
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

/** A column name of the sort (places / verbs / adjectives / food): what does it mean? */
@Composable
fun RtCatMeaning(cat: RtCat, onDone: (Boolean, Int, Boolean) -> Unit) {
    val options = remember { RtCat.entries.shuffled().map { "${it.he}: ${it.what}" } }
    val right = "${cat.he}: ${cat.what}"
    val examples = remember { RT_SORT.filter { it.second == cat }.shuffled().take(3).map { it.first } }
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(cat.en) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("במבחן ממיינים מילים לעמודות. מה אומר שם העמודה?")
        WordCard(cat.en, english = true)
        OptionGrid(options, options.indexOf(right), chosen, false) { chosen = it; Stats.picked(options[it]) }
        if (chosen >= 0) {
            val ok = options[chosen] == right
            val miss = Store.miss(10)
            RtResult(ok, 3, "${cat.en} = ${cat.he}")
            Text("${cat.en} = ${cat.he}", fontSize = 20.sp, color = Purple, fontWeight = FontWeight.Bold, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            Text("למשל:", fontSize = 17.sp, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            examples.forEach { w ->
                EnglishLine(rtCatExample(cat, w), 19, Blue, where = "sentence")
            }
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

/** Which answer fits the question? (the question word tells what kind of answer). */
@Composable
fun RtQw(i: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (question, kind, right) = RT_QW[i]
    // Not "when" against "what time": "At eight o'clock." answers "When is the party?" too.
    val options = remember { (RtAns.entries.filter { it != kind && setOf(it, kind) != setOf(RtAns.WHEN, RtAns.TIME) }.shuffled().take(2).map { it.answers.random() } + right).shuffled() }
    var chosen by remember { mutableIntStateOf(-1) }
    val qWord = RT_QWORDS.filter { question.startsWith(it.first + " ") }.maxByOrNull { it.first.length }
    LaunchedEffect(Unit) { Speaker.speak(question) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Which answer fits the question?", "איזו תשובה מתאימה לשאלה? מילת השאלה אומרת מה מחפשים")
        EnglishLine(question, 22, Blue, where = "question")
        RtOptions(options, options.indexOf(right), chosen) { chosen = it; Stats.picked(options[it]) }
        if (chosen >= 0) {
            val ok = options[chosen] == right
            val miss = Store.miss(10)
            RtResult(ok, 3, qWord?.let { "${it.first} = ${it.second}, אז מחפשים תשובה כזאת" } ?: "")
            qWord?.let { Text("${it.first} = ${it.second}", fontSize = 18.sp, color = Purple, fontWeight = FontWeight.Bold, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center) }
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

// ---------- Writing: There is / There are + adjective ----------

/** What a sentence about the picture still needs (empty = good). */
fun rtWriteIssues(w: RtWrite, s: String): List<String> {
    val ws = s.lowercase().replace("there's", "there is").split(Regex("[^a-z0-9]+")).filter { it.isNotEmpty() }
    return buildList {
        if (s.any { it in 'א'..'ת' }) { add("כותבים רק באנגלית"); return@buildList }
        if (ws.size < 4) add("משפט צריך לפחות 4 מילים, למשל: ${w.sentence}")
        val isOne = ws.size >= 2 && ws[0] == "there" && ws[1] == "is"
        val isMany = ws.size >= 2 && ws[0] == "there" && ws[1] == "are"
        if (!isOne && !isMany) { add("מתחילים ב-There is (דבר אחד) או There are (כמה דברים)"); return@buildList }
        val after = ws.getOrNull(2) ?: ""
        if (isOne && after !in setOf("a", "an", "one")) add("אחרי There is בא דבר אחד: a / an (למשל There is a big tree.)")
        if (isMany && (after !in RT_MANY || after == "a" && ws.getOrNull(3) != "lot")) add("אחרי There are באים כמה דברים: two / three / a lot of (למשל There are two small cats.)")
        val nounAt = ws.indexOfFirst { it == w.noun || it == w.plural }
        if (nounAt < 0) add("כתבי על מה שיש בתמונה: ${w.noun} (אחד) / ${w.plural} (הרבה)")
        else {
            if (isOne && ws[nounAt] == w.plural && w.plural != w.noun) add("There is = אחד, אז כותבים ${w.noun} ולא ${w.plural}")
            if (isMany && ws[nounAt] == w.noun && w.plural != w.noun) add("There are = כמה, אז כותבים ${w.plural} (ברבים)")
        }
        val adjAt = ws.indexOfFirst { it in RT_ADJ }
        if (adjAt < 0) add("חסר תואר (מילה שמתארת): big, small, pretty, happy, red...")
        else if (nounAt in 0 until adjAt) add("באנגלית התואר בא לפני השם: a big tree (ולא a tree big)")
        val known = DIC_VOCAB + RT_ADJ + RT_WRITE.flatMap { listOf(it.noun, it.plural) } + RT_MANY
        val bad = s.split(Regex("\\s+")).filter { it.isNotBlank() }.filterIndexed { i, x ->
            val l = x.lowercase().trim('.', '!', ',', '?')
            l !in known && !dicRealWord(x, i == 0)
        }
        if (bad.isNotEmpty()) add("לא מכירה את המילים: ${bad.joinToString(", ")}. כותבים מילים אמיתיות, בכתיב נכון")
    }
}

/**
 * Writing in steps: level 0 = is or are? level 1 = build the sentence from tiles,
 * level 2+ = write a sentence of her own about the picture (like the test).
 */
@Composable
fun RtWriteQ(i: Int, onDone: (Boolean, Int, Boolean) -> Unit) {
    val w = RT_WRITE[i]
    when (rtLevel(rtWrKey(i))) {
        0 -> RtIsAre(w, onDone)
        1 -> RtWriteOrder(w, onDone)
        else -> RtWriteOwn(w, onDone)
    }
}

@Composable
private fun PictureBox(emoji: String) {
    Text(
        emoji, fontSize = 64.sp, textAlign = TextAlign.Center,
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(Color(0xFFEFF8E8)).padding(14.dp),
    )
}

@Composable
private fun RtIsAre(w: RtWrite, onDone: (Boolean, Int, Boolean) -> Unit) {
    val right = if (w.sentence.startsWith("There is")) "is" else "are"
    val options = remember { listOf("is", "are") }
    var chosen by remember { mutableIntStateOf(-1) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("There is or There are?", "דבר אחד = There is. כמה דברים = There are")
        PictureBox(w.emoji)
        EnglishLine(w.sentence.replaceFirst(" $right ", " ___ "), 22, speak = false)
        OptionGrid(options, options.indexOf(right), chosen, true) { chosen = it; Stats.picked(options[it]); Speaker.speak(w.sentence) }
        if (chosen >= 0) {
            val ok = options[chosen] == right
            val miss = Store.miss(10)
            RtResult(ok, 3, if (right == "is") "יש כאן דבר אחד, אז There is" else "יש כאן כמה, אז There are")
            EnglishLine(w.sentence, 20, Color(0xFF1F8A57))
            NextButton { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun RtWriteOrder(w: RtWrite, onDone: (Boolean, Int, Boolean) -> Unit) {
    val tiles = remember { w.sentence.split(" ").withIndex().toList().let { l -> var s = l.shuffled(); while (s == l && l.size > 1) s = l.shuffled(); s } }
    val used = remember { mutableStateListOf<Int>() }
    var result by remember { mutableStateOf<Boolean?>(null) }
    val built = used.joinToString(" ") { i -> tiles.first { it.index == i }.value }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Write a sentence about the picture.", "בני משפט על התמונה: There is / There are + תואר + שם")
        PictureBox(w.emoji)
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            Text(
                built.ifEmpty { "..." }, fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Ink,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White).padding(12.dp),
            )
            FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                tiles.forEach { (i, t) ->
                    val taken = i in used
                    Text(
                        t, fontSize = 20.sp, fontWeight = FontWeight.Bold, color = if (taken) Color.LightGray else Ink,
                        modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(if (taken) Color(0xFFF0F0F0) else MarkBg)
                            .border(2.dp, Purple.copy(alpha = if (taken) 0.1f else 0.5f), RoundedCornerShape(12.dp))
                            .clickable(enabled = !taken && result == null) { used.add(i) }
                            .padding(horizontal = 12.dp, vertical = 8.dp),
                    )
                }
            }
        }
        val r = result
        if (r == null) {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                BigButton("⌫ מחיקה", Orange, Modifier.weight(1f), enabled = used.isNotEmpty()) { used.removeAt(used.size - 1) }
                BigButton("בדיקה ✓", Green, Modifier.weight(1f), enabled = used.size == tiles.size) {
                    Stats.picked(built)
                    result = built == w.sentence
                    Speaker.speak(w.sentence)
                }
            }
        } else {
            RtResult(r, 4, "הסדר: There is/are, כמה, תואר, שם")
            EnglishLine(w.sentence, 20, Color(0xFF1F8A57))
            NextButton { onDone(r, if (r) 4 else 0, true) }
        }
    }
}

@Composable
private fun RtWriteOwn(w: RtWrite, onDone: (Boolean, Int, Boolean) -> Unit) {
    var text by remember { mutableStateOf("") }
    var issues by remember { mutableStateOf<List<String>?>(null) }
    var tries by remember { mutableIntStateOf(0) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TestHeading("Write a sentence describing the picture. Use There is / There are and an adjective.", "כתבי משפט על התמונה עם There is / There are ותואר ✍️")
        PictureBox(w.emoji)
        RtField(text, issues?.isEmpty() != true, { text = it; issues = null }, {}, oneLine = false)
        val iss = issues
        when {
            iss == null -> BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) {
                Stats.picked(text)
                issues = rtWriteIssues(w, text)
                tries++
            }
            iss.isNotEmpty() -> {
                BoniSays("כמעט! עוד קצת:", BoniMood.HAPPY, Color(0xFFB85C00), size = 56.dp, fontSize = 17)
                iss.forEach { Text("• $it", fontSize = 17.sp, color = Ink) }
                if (tries >= 2) {
                    Text("דוגמה:", fontSize = 16.sp, color = Purple)
                    EnglishLine(w.sentence, 20, Color(0xFF1F8A57))
                    TextButton(onClick = { onDone(false, 0, true) }, modifier = Modifier.fillMaxWidth()) { Text("לדלג ➜", fontSize = 17.sp) }
                }
            }
            else -> {
                RtResult(true, 6, "")
                EnglishLine(text.trim(), 20, Color(0xFF1F8A57))
                // Right on the first try moves up; after fixing it, right but the level stays.
                NextButton { onDone(true, if (tries == 1) 6 else 3, tries == 1) }
            }
        }
    }
}

// ---------- Tips ----------

@Composable
fun RetestTips(onBack: () -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        TopBar("💡 איך פותרים את המבחן", onBack)
        Text("📘 ${Store.retestText()}", fontSize = 17.sp, color = Ink, fontWeight = FontWeight.Bold)
        RtTip(
            "👂 שמיעה",
            "קודם קוראים את השאלות, ורק אז מקשיבים. ככה יודעים מה לחפש.",
            "When = מתי (יום), What time = באיזו שעה, Where = איפה, What = מה, Why = למה, Who = מי.",
        )
        RtTip(
            "✏️ השלמת משפטים ממחסן מילים",
            "1. קוראים את כל המשפט ומבינים מה הוא אומר.",
            "2. כותבים ליד כל מילה במחסן מה הפירוש שלה.",
            "3. מכניסים מילה ובודקים שהמשפט נשמע הגיוני. מילה שהשתמשו בה, מוחקים מהמחסן.",
        )
        RtTip(
            "🗂️ מיון מילים",
            *RtCat.entries.flatMap { listOf(it.how, it.frame) }.toTypedArray(),
            "תואר לא חייב לבוא עם המילה very. למשל:",
            "The cake is sweet. We live in a big house.",
            "בוחרים רק 8 מילים, את אלה שבטוחים בהן.",
        )
        RtTip(
            "📖 הבנת הנקרא",
            "התשובה תמיד כתובה בטקסט! מוצאים בשאלה מילה חשובה ומחפשים אותה בטקסט.",
            "בהשלמת משפט ובשאלה פתוחה מעתיקים את המילים מהטקסט, באנגלית (לא בעברית).",
            "True = נכון, False = לא נכון. בודקים כל מילה: hot או cold? in front of או behind?",
        )
        RtTip(
            "✍️ כתיבה",
            "דבר אחד: There is a big tree.",
            "כמה דברים: There are two small cats.",
            "הסדר: There is/are + כמה (a / two) + תואר (big, happy, red) + שם (tree, cats).",
        )
    }
}

@Composable
private fun RtTip(title: String, vararg lines: String) {
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Color.White).padding(12.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        Text(title, fontSize = 19.sp, fontWeight = FontWeight.Bold, color = Purple)
        // An English-only line (an example sentence with ___) reads left to right, with the blank at its end.
        lines.forEach { line ->
            val english = line.none { it in 'א'..'ת' }
            Text(line, fontSize = 16.sp, color = Ink, style = LocalTextStyle.current.copy(textDirection = if (english) TextDirection.Ltr else TextDirection.Content))
        }
    }
}

// ---------- Tap a word for its Hebrew ----------

/** The word whose Hebrew bubble is open ("" = none). */
object RtTap {
    var open by mutableStateOf("")
    /** What the open bubble says. */
    var msg by mutableStateOf("")
    /** Words already translated in this question: each word once per question (Daniel 26.12). */
    val used = mutableSetOf<String>()
    fun nextQuestion() { open = ""; used.clear() }
}

/**
 * English text where every word can be tapped (Daniel): a bubble shows it in Hebrew, it is read out,
 * and the tap is logged (rtTapped) with where it was. [onWord] runs too (e.g. marks the option it is in).
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun TapText(
    text: String, where: String, id: String, fontSize: Int = 20, color: Color = Ink, bold: Boolean = false,
    onWord: (() -> Unit)? = null, fill: Boolean = true, modifier: Modifier = Modifier, translate: Boolean = true,
) {
    val lift = with(LocalDensity.current) { 52.dp.roundToPx() }
    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        FlowRow(if (fill) modifier.fillMaxWidth() else modifier, horizontalArrangement = Arrangement.spacedBy(5.dp)) {
            text.split(" ").filter { it.isNotEmpty() }.forEachIndexed { i, w ->
                val wid = "$id#$i"
                val open = RtTap.open == wid
                val word = w.any { it.isLetter() }
                Box {
                    Text(
                        w, fontSize = fontSize.sp, color = color, fontWeight = if (bold) FontWeight.Bold else FontWeight.Normal,
                        modifier = Modifier.clip(RoundedCornerShape(6.dp)).background(if (open) Color(0xFFFFF0A8) else Color.Transparent)
                            .clickable(enabled = word) {
                                onWord?.invoke()
                                Speaker.speak(rtClean(w))
                                // Less needless translating (Daniel 26.12): not the answers of word questions,
                                // not basic words, and each word only once in a question.
                                if (!translate) return@clickable
                                val c = rtClean(w)
                                RtTap.msg = when {
                                    c in RT_BASIC -> "מילה בסיסית, את כבר יודעת אותה 💪"
                                    c in RtTap.used -> "כבר תרגמת אותה בשאלה הזאת 🙂"
                                    else -> rtTranslate(w) ?: "אין לי תרגום למילה הזאת"
                                }
                                RtTap.open = wid
                                when {
                                    c in RT_BASIC -> Stats.tapped(c, "", "$where-basic")
                                    c in RtTap.used -> Stats.tapped(c, "", "$where-again")
                                    else -> { RtTap.used += c; rtTapped(w, rtTranslate(w), where) }
                                }
                            },
                    )
                    if (open) {
                        Popup(
                            alignment = Alignment.TopCenter, offset = IntOffset(0, -lift),
                            onDismissRequest = { if (RtTap.open == wid) RtTap.open = "" },
                        ) {
                            Text(
                                RtTap.msg,
                                fontSize = 19.sp, fontWeight = FontWeight.Bold, color = Color.White,
                                modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(Color(0xFF5B3FD0))
                                    .padding(horizontal = 14.dp, vertical = 8.dp),
                            )
                        }
                        LaunchedEffect(wid) { delay(3000); if (RtTap.open == wid) RtTap.open = "" }
                    }
                }
            }
        }
    }
}

/** English answers, one per line: tap to mark (also by tapping a word, which shows its Hebrew), then check. */
@Composable
private fun RtOptions(options: List<String>, answer: Int, chosen: Int, enabled: Boolean = true, translate: Boolean = true, onPick: (Int) -> Unit) {
    var selected by remember(options) { mutableIntStateOf(-1) }
    options.forEachIndexed { i, o ->
        val marked = chosen < 0 && i == selected
        val bg = when {
            chosen < 0 -> if (marked) MarkBg else Color.White
            i == answer -> Green
            i == chosen -> Red
            else -> Color.White
        }
        Box(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(bg)
                .border(if (marked) 4.dp else 2.dp, if (marked) Purple else Purple.copy(alpha = 0.3f), RoundedCornerShape(18.dp))
                .clickable(enabled = chosen < 0) { selected = i }
                .padding(vertical = 14.dp, horizontal = 14.dp),
        ) {
            TapText(o, "option", "opt$i:$o", 20, if (bg == Green || bg == Red) Color.White else Ink, bold = true,
                onWord = { if (chosen < 0) selected = i }, translate = translate || chosen >= 0)
        }
    }
    if (chosen < 0) BigButton(
        if (!enabled) "🔊 קודם מקשיבים לטקסט..." else if (selected < 0) "בוחרים תשובה ואז בודקים" else "בדיקה ✓",
        Green, enabled = enabled && selected >= 0,
    ) { onPick(selected) }
}
