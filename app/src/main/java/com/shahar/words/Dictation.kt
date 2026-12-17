package com.shahar.words

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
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
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.LocalDate
import kotlin.random.Random

/*
 * Shahar's English dictation (הכתבה), Friday 18.12.2026, from the teacher's note:
 * spell each word, write its Hebrew meaning, and write 3 English sentences with words from the list.
 *
 * Every word has three skills, each with its own level ("dic:sp:", "dic:he:", "dic:sn:" + word in levels):
 * spelling, meaning, and using it in a sentence. Until the dictation the boss decides: every round
 * goes to her weakest word-skills, and ends with a sentence of her own, like in the dictation.
 */

/** Friday 18.12.2026. */
val SHAHAR_DICTATION: Long = LocalDate.of(2026, 12, 18).toEpochDay()

/** A dictation word: the teacher's Hebrew, other Hebrew answers that are right too, and example sentences (English, Hebrew). */
data class DicWord(val en: String, val he: String, val alsoHe: List<String>, val sentences: List<Pair<String, String>>)

val DIC_WORDS = listOf(
    // Only the simplest sentences (Daniel): short statements, no questions.
    DicWord("practice", "להתאמן", listOf("לתרגל", "אימון", "תרגול", "מתאמן", "מתאמנת", "מתרגל", "מתרגלת", "התאמנות"), listOf(
        "I practice English every day." to "אני מתאמנת באנגלית כל יום.",
        "We practice football." to "אנחנו מתאמנים בכדורגל.",
        "She likes to practice." to "היא אוהבת להתאמן.",
    )),
    DicWord("problem", "בעיה", listOf("בעייה", "הבעיה"), listOf(
        "I have a problem." to "יש לי בעיה.",
        "This is a big problem." to "זאת בעיה גדולה.",
        "We have no problem." to "אין לנו בעיה.",
    )),
    DicWord("country", "מדינה", listOf("ארץ", "המדינה"), listOf(
        "Israel is a small country." to "ישראל היא מדינה קטנה.",
        "I love my country." to "אני אוהבת את המדינה שלי.",
        "This country is very big." to "המדינה הזאת מאוד גדולה.",
    )),
    DicWord("prepare", "להתכונן", listOf("להכין", "מתכונן", "מתכוננת", "התכוננות", "הכנה"), listOf(
        "I prepare for the test." to "אני מתכוננת למבחן.",
        "We prepare for the trip." to "אנחנו מתכוננים לטיול.",
        "I prepare my bag." to "אני מכינה את התיק שלי.",
    )),
    DicWord("interesting", "מעניין", listOf("מעניינת", "מעניינים", "מעניינות"), listOf(
        "The book is interesting." to "הספר מעניין.",
        "This movie is very interesting." to "הסרט הזה מאוד מעניין.",
        "Science is interesting." to "מדעים זה מעניין.",
    )),
    DicWord("tomorrow", "מחר", listOf(), listOf(
        "I have a test tomorrow." to "יש לי מבחן מחר.",
        "Tomorrow is Friday." to "מחר יום שישי.",
        "We go to the park tomorrow." to "אנחנו הולכים לפארק מחר.",
    )),
    DicWord("adult", "מבוגר", listOf("מבוגרת", "מבוגרים", "אדם מבוגר", "בוגר"), listOf(
        "My dad is an adult." to "אבא שלי מבוגר.",
        "My mom is an adult." to "אמא שלי מבוגרת.",
        "The teacher is an adult." to "המורה מבוגרת.",
    )),
    DicWord("right", "נכון", listOf("נכונה", "צודק", "צודקת", "ימין", "ימינה"), listOf(
        "Your answer is right." to "התשובה שלך נכונה.",
        "You are right." to "את צודקת.",
        "This is the right answer." to "זאת התשובה הנכונה.",
    )),
    DicWord("neighbor", "שכן", listOf("שכנה", "שכנים", "השכן"), listOf(
        "My neighbor has a dog." to "לשכן שלי יש כלב.",
        "My neighbor is nice." to "השכנה שלי נחמדה.",
        "I play with my neighbor." to "אני משחקת עם השכנה שלי.",
    )),
    DicWord("prize", "פרס", listOf("הפרס", "פרסים"), listOf(
        "I won a prize." to "זכיתי בפרס.",
        "She got a prize." to "היא קיבלה פרס.",
        "The prize is a bike." to "הפרס הוא אופניים.",
    )),
)

/** The three things the dictation asks about each word. */
enum class DicSkill(val key: String, val title: String) {
    SPELL("sp", "איות"), MEANING("he", "פירוש"), SENTENCE("sn", "משפט"),
}

enum class DicType { COPY, LETTERS, LISTEN, FROM_HE, MEANING_PICK, LISTEN_MEANING, MEANING_TYPE, ORDER, FILL, PART, TRANSLATE, BANK, OWN }

data class DicQ(val w: DicWord, val skill: DicSkill, val type: DicType, val sentence: Int = 0, val options: List<DicWord> = emptyList(), val gap: Int = 1)

fun dicKey(w: DicWord, s: DicSkill) = "dic:${s.key}:${w.en}"
fun dicLevel(w: DicWord, s: DicSkill) = Store.levels[dicKey(w, s)] ?: 0
/** Known: 3 right in a row (a sentence goes up in steps: 1 missing word, 2, 3, then the whole sentence). */
fun dicKnown(w: DicWord, s: DicSkill) = dicLevel(w, s) >= 3
fun dicReady(w: DicWord) = DicSkill.entries.all { dicKnown(w, it) }
fun dicReadyCount() = DIC_WORDS.count { dicReady(it) }

/** How well she knows a word-skill, 0 (new) .. 1 (known). */
private fun dicScore(w: DicWord, s: DicSkill) = minOf(dicLevel(w, s).toDouble() / 3, 1.0)

/** Her weakest words right now (for the boss). */
fun dicWeakest(n: Int = 3): List<DicWord> =
    DIC_WORDS.sortedBy { w -> DicSkill.entries.sumOf { dicScore(w, it) } }.take(n)

/** Until the dictation (test day included) the boss gives only dictation practice. */
val dictationBoss: Boolean get() = Store.dictationSoon

private fun typeFor(w: DicWord, s: DicSkill): DicType {
    val l = dicLevel(w, s)
    return when (s) {
        DicSkill.SPELL -> when {
            l == 0 -> DicType.COPY
            l == 1 -> listOf(DicType.LETTERS, DicType.FROM_HE).random()
            l == 2 -> listOf(DicType.LISTEN, DicType.FROM_HE).random()
            // Known: mostly the real thing, hear it and write it.
            else -> listOf(DicType.LISTEN, DicType.LISTEN, DicType.FROM_HE).random()
        }
        // First with the text; once she gets it right, by ear only (LISTEN_MEANING, no text) (Daniel).
        DicSkill.MEANING -> if (l < 2) DicType.MEANING_PICK
            else listOf(DicType.MEANING_TYPE, DicType.MEANING_TYPE, DicType.LISTEN_MEANING).random()
        // Sentences in steps (Daniel): one missing word, then two, then three, and only then the whole sentence.
        DicSkill.SENTENCE -> when (l) {
            0 -> DicType.FILL
            1, 2 -> listOf(DicType.PART, DicType.PART, DicType.TRANSLATE).random()
            else -> listOf(DicType.ORDER, DicType.ORDER, DicType.FILL, DicType.TRANSLATE).random()
        }
    }
}

/**
 * A round: 10 word-skills picked by weakness (what she does not know comes up much more, and
 * never the same word twice in a row), then one sentence of her own with her weakest sentence word.
 */
/** The opening exercise (word bank) is done for a word once she got it right there ("dic:bk:" in levels). */
fun dicBankDone(w: DicWord) = (Store.levels["dic:bk:${w.en}"] ?: 0) >= 1

/**
 * A round opens (Daniel) with the word-bank exercise for every word she has not got right there yet:
 * an English sentence (with its Hebrew) missing one dictation word, all 10 words shown, she types the right one.
 * Once all 10 are done there, rounds are the usual weakest-first mix.
 */
fun buildDicRoundWithBank(): List<DicQ> {
    // Mixed with other basic questions (Daniel): at most 6 bank questions a round, the rest are the
    // usual weakest-first picks (at her level that is copying, letters, meaning with text), taking turns.
    val bank = DIC_WORDS.filter { !dicBankDone(it) }.shuffled().take(6)
        .map { DicQ(it, DicSkill.SENTENCE, DicType.BANK, Random.nextInt(it.sentences.size)) }
    val other = buildDicRound(10 - bank.size)
    val own = other.filter { it.type == DicType.OWN }
    val rest = other.filter { it.type != DicType.OWN }
    val mixed = mutableListOf<DicQ>()
    for (i in 0 until maxOf(bank.size, rest.size)) {
        bank.getOrNull(i)?.let { mixed.add(it) }
        rest.getOrNull(i)?.let { mixed.add(it) }
    }
    return mixed + own
}

fun buildDicRound(n: Int = 10): List<DicQ> {
    val pairs = DIC_WORDS.flatMap { w -> DicSkill.entries.map { w to it } }.toMutableList()
    val picked = mutableListOf<Pair<DicWord, DicSkill>>()
    repeat(n) {
        val last = picked.lastOrNull()?.first
        val pool = pairs.filter { it.first != last }.ifEmpty { pairs }
        val weights = pool.map { (w, s) -> val m = 1.15 - dicScore(w, s); m * m * m }
        var r = Random.nextDouble() * weights.sum()
        var i = 0
        while (i < pool.size - 1 && r >= weights[i]) { r -= weights[i]; i++ }
        picked.add(pool[i])
        pairs.remove(pool[i])
    }
    val qs = picked.map { (w, s) ->
        val t = typeFor(w, s)
        val opts = if (t == DicType.MEANING_PICK || t == DicType.LISTEN_MEANING) (DIC_WORDS.filter { it != w }.shuffled().take(3) + w).shuffled() else emptyList()
        DicQ(w, s, t, Random.nextInt(w.sentences.size), opts, gap = if (t == DicType.PART) dicLevel(w, s) + 1 else 1)
    }
    // A sentence of her own only once she can build whole sentences with some word.
    val own = DIC_WORDS.filter { dicLevel(it, DicSkill.SENTENCE) >= 3 }
        .minByOrNull { dicLevel(it, DicSkill.SENTENCE) + Random.nextDouble() * 1.5 } ?: return qs
    return qs + DicQ(own, DicSkill.SENTENCE, DicType.OWN)
}

/** One answer: the level of that word-skill, and the points (to the salary at work). */
private fun dicRecord(q: DicQ, ok: Boolean, pts: Int, levelUp: Boolean = true) {
    val k = if (q.type == DicType.BANK) "dic:bk:${q.w.en}" else dicKey(q.w, q.skill)
    val l = Store.levels[k] ?: 0
    Store.levels[k] = if (!ok) maxOf(l - 2, 0) else if (levelUp) minOf(l + 1, 5) else l
    if (!Office.earn(pts)) Store.points = maxOf(0, Store.points + pts)
    Store.save()
    Stats.answered(k, ok, pts)
}

/** Hebrew answers: no niqqud, spaces or punctuation, final letters the same as regular ones. */
fun normHe(s: String): String = s.trim()
    .replace(Regex("[\\u0591-\\u05C7]"), "")
    .replace(Regex("[^\\u05D0-\\u05EA]"), "")
    .replace('ך', 'כ').replace('ם', 'מ').replace('ן', 'נ').replace('ף', 'פ').replace('ץ', 'צ')

fun dicHeRight(w: DicWord, typed: String): Boolean {
    val t = normHe(typed)
    return t.isNotEmpty() && (listOf(w.he) + w.alsoHe).any { normHe(it) == t }
}

/** The sentence's words as tiles (the end mark stays on the last word). */
private fun tilesOf(s: String) = s.split(" ")

/** The list word in a sentence (the word itself or a form of it: prepares, countries, adults...). */
private fun dicFormIn(w: DicWord, sentence: String): String? {
    val stem = w.en.trimEnd('e', 'y')
    return sentence.split(Regex("[^A-Za-z]+")).firstOrNull { it.lowercase().startsWith(stem) && it.length <= w.en.length + 3 }
}

// ---------- Screen ----------

@Composable
fun DictationScreen(onExit: () -> Unit, onHouse: () -> Unit) {
    var list by rememberSaveable { mutableStateOf(false) }
    var n by rememberSaveable { mutableIntStateOf(0) }
    if (list) {
        BackHandler { list = false }
        DictationList { list = false }
        return
    }
    key(n) { DictationRound(onExit, onHouse, onAgain = { DicSession.clear(); n++ }, onList = { list = true }) }
}

/**
 * The round in progress, kept outside the screen: it goes on where she was after the word list,
 * after turning the tablet, or after going back to the office, instead of starting over
 * (on 14.12 she never finished a round because of that). A new one only after a round is done, or on a new day.
 */
object DicSession {
    var round: List<DicQ>? = null
    var day = -1L
    var index by mutableIntStateOf(0)
    var correct by mutableIntStateOf(0)
    var earned by mutableIntStateOf(0)
    var bonus by mutableIntStateOf(0)

    fun current(): List<DicQ> {
        val r = round
        if (r != null && index < r.size && day == Store.today() && Store.profile == SHAHAR) return r
        clear()
        return buildDicRoundWithBank().also { round = it; day = Store.today() }
    }

    fun clear() { round = null; index = 0; correct = 0; earned = 0; bonus = 0 }
}

@Composable
fun DictationHeader() {
    val weak = remember { dicWeakest() }
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFFEFE8FF)).padding(10.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp),
    ) {
        Text("📝 ${Store.dictationText()}", fontSize = 16.sp, color = Ink, fontWeight = FontWeight.Bold)
        Text(
            "📋 הבוס בדק: הכי חלשות עכשיו ${weak.joinToString(", ") { it.en }}, אז הן יופיעו הרבה בסיבוב 💪",
            fontSize = 14.sp, color = Purple, fontWeight = FontWeight.Bold,
        )
        Text("מוכנה להכתבה: ${dicReadyCount()} מתוך ${DIC_WORDS.size} מילים (איות + פירוש + משפט)", fontSize = 13.sp, color = Ink)
    }
}

@Composable
fun DictationRound(onExit: () -> Unit, onHouse: () -> Unit, onAgain: () -> Unit, onList: () -> Unit) {
    val round = remember { DicSession.current() }
    val ss = DicSession
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp)) {
        TopBar("📝 הכתבה באנגלית", onExit)
        if (ss.index < round.size) {
            if (ss.index == 0) { DictationHeader(); Spacer(Modifier.height(8.dp)) }
            LinearProgressIndicator(
                progress = { ss.index.toFloat() / round.size },
                modifier = Modifier.fillMaxWidth().height(10.dp).clip(RoundedCornerShape(5.dp)),
                color = Pink, trackColor = Color.White,
            )
            Text(
                "שאלה ${ss.index + 1} מתוך ${round.size}   ·   הרווחת ⭐ ${ss.earned}",
                fontSize = 15.sp, color = Ink, modifier = Modifier.padding(vertical = 8.dp),
            )
            val q = round[ss.index]
            Stats.shown("dictation", "${ss.index}: ${q.type} ${q.w.en}")
            key(ss.index) {
                val buddy = remember { randomBuddy() }
                CompositionLocalProvider(LocalBuddy provides buddy) {
                    DicQuestion(q) { ok, pts, up ->
                        dicRecord(q, ok, pts, up)
                        if (ok) ss.correct++
                        ss.earned += pts
                        if (ss.index + 1 == round.size) ss.bonus = Store.finishSession()
                        ss.index++
                    }
                }
            }
        } else {
            Summary(ss.correct, round.size, ss.earned, ss.bonus, again = onAgain, onHouse = onHouse, onExit = onExit)
            Spacer(Modifier.height(10.dp))
            BigButton("📒 רשימת המילים והמשפטים", Color(0xFF9A8FB0), onClick = onList)
        }
    }
}

@Composable
fun DicQuestion(q: DicQ, onDone: (ok: Boolean, pts: Int, levelUp: Boolean) -> Unit) {
    when (q.type) {
        DicType.COPY, DicType.LISTEN, DicType.FROM_HE -> DicSpell(q, onDone)
        DicType.LETTERS -> DicLetters(q, onDone)
        DicType.MEANING_PICK, DicType.LISTEN_MEANING -> DicMeaningPick(q, onDone)
        DicType.MEANING_TYPE -> DicMeaningType(q, onDone)
        DicType.ORDER -> DicOrder(q, onDone)
        // Every fill-in-the-missing-word question shows the word bank (Daniel).
        DicType.FILL, DicType.BANK -> DicBank(q, onDone)
        DicType.PART -> DicPart(q, onDone)
        DicType.TRANSLATE -> DicTranslate(q, onDone)
        DicType.OWN -> DicOwn(q, onDone)
    }
}

@Composable
private fun EnField(text: String, enabled: Boolean, onChange: (String) -> Unit, onDone: () -> Unit) {
    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        OutlinedTextField(
            value = text,
            onValueChange = { if (enabled) onChange(it) },
            singleLine = true,
            textStyle = TextStyle(fontSize = 26.sp, color = Ink, fontFamily = FontFamily.Monospace),
            keyboardOptions = KeyboardOptions(
                // Password type: the keyboard shows no word suggestions (Daniel), the text stays visible.
                capitalization = KeyboardCapitalization.None, keyboardType = KeyboardType.Password, autoCorrectEnabled = false, imeAction = ImeAction.Done,
            ),
            keyboardActions = KeyboardActions(onDone = { onDone() }),
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

@Composable
private fun DicResult(ok: Boolean, pts: Int, w: DicWord, extra: String = "") {
    val praise = remember { listOf("מעולה!", "כל הכבוד!", "אלופה!", "יש!", "מדהים!", "בדיוק!").random() }
    BoniSays(
        if (ok) "$praise +$pts ⭐$extra" else "לא נורא! ${w.en} = ${w.he}. בפעם הבאה זה יצליח!",
        if (ok) BoniMood.CHEER else BoniMood.HAPPY,
        if (ok) Color(0xFF1F8A57) else Color(0xFFB85C00),
        size = 60.dp, fontSize = 18,
    )
}

/** The word letter by letter, so she sees where her spelling went wrong. */
@Composable
private fun SpellingShown(w: DicWord) {
    Text(
        w.en.uppercase().toList().joinToString(" - "),
        fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Purple, fontFamily = FontFamily.Monospace,
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White)
            .clickable { Speaker.speak(w.en) }.padding(12.dp),
        textAlign = TextAlign.Center,
    )
}

/** Spelling: copy it (new word), hear it and write it (the dictation), or write it from the Hebrew. */
@Composable
fun DicSpell(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val w = q.w
    var text by remember { mutableStateOf("") }
    var result by remember { mutableStateOf<Boolean?>(null) }
    var hint by remember { mutableStateOf(false) }
    val pts = when { q.type == DicType.COPY -> 2; hint -> 3; else -> 5 }
    LaunchedEffect(Unit) { if (q.type != DicType.FROM_HE) Speaker.speak(w.en) }
    val check = {
        if (text.isNotBlank() && result == null) {
            Stats.picked(text)
            result = normalize(text) == w.en
            Speaker.speak(w.en)
        }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        when (q.type) {
            DicType.COPY -> {
                Prompt("מילה מההכתבה! תסתכלי, תקשיבי, ותעתיקי אותה:")
                WordCard(w.en, english = true)
                Text("${w.en} = ${w.he}", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            }
            DicType.LISTEN -> {
                Prompt("הכתבה! תקשיבי וכתבי את המילה באנגלית:")
                Text(
                    "🔊 לשמוע שוב", fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Color.White, textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(Purple)
                        .clickable { Speaker.speak(w.en) }.padding(vertical = 18.dp),
                )
                // Like the teacher: the word in a sentence. First with the text (word blanked), once spelling is known by ear only.
                val sen = w.sentences[q.sentence].first
                if (dicLevel(w, DicSkill.SPELL) < 3) Text(
                    "🔊 במשפט: " + sen.replace(dicFormIn(w, sen) ?: w.en, "___"),
                    fontSize = 16.sp, color = Blue,
                    modifier = Modifier.fillMaxWidth().clickable { Speaker.speak(sen) }.padding(4.dp),
                    textAlign = TextAlign.Center,
                ) else Text(
                    "🔊 לשמוע אותה במשפט", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Blue,
                    modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White)
                        .clickable { Speaker.speak(w.sentences[q.sentence].first) }.padding(10.dp),
                    textAlign = TextAlign.Center,
                )
            }
            else -> {
                Prompt("כתבי את המילה באנגלית:")
                WordCard(w.he)
            }
        }
        if (hint && result == null) {
            Text(
                "רמז: מתחילה ב-\"${w.en.first()}\" ויש בה ${w.en.length} אותיות" + if (q.type == DicType.LISTEN) " (${w.he})" else "",
                fontSize = 17.sp, color = Purple, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center,
            )
        }
        EnField(text, result == null, { text = it }, check)
        val r = result
        if (r == null) {
            BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) { check() }
            if (!hint && q.type != DicType.COPY) TextButton(onClick = { hint = true }, modifier = Modifier.fillMaxWidth()) {
                Text("💡 צריכה רמז?", fontSize = 18.sp)
            }
        } else {
            DicResult(r, pts, w)
            if (!r) Text("כתבת: $text", fontSize = 16.sp, color = Ink, fontFamily = FontFamily.Monospace, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            SpellingShown(w)
            // With the hint it is right, but not yet known: the level stays.
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(r, if (r) pts else 0, !hint) }
        }
    }
}

/** Spelling without a keyboard: tap the letters in the right order. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun DicLetters(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val w = q.w
    val letters = remember { w.en.toList().withIndex().toList().let { l -> var s = l.shuffled(); while (s.map { it.value } == l.map { it.value } && l.size > 1) s = l.shuffled(); s } }
    val used = remember { mutableStateListOf<Int>() }
    var result by remember { mutableStateOf<Boolean?>(null) }
    LaunchedEffect(Unit) { Speaker.speak(w.en) }
    val built = used.joinToString("") { i -> letters.first { it.index == i }.value.toString() }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("סדרי את האותיות למילה \"${w.he}\":")
        Text(
            built.ifEmpty { "?" }, fontSize = 32.sp, fontWeight = FontWeight.Bold, color = Ink, fontFamily = FontFamily.Monospace,
            modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White).padding(12.dp),
            textAlign = TextAlign.Center,
        )
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                letters.forEach { (i, c) ->
                    val taken = i in used
                    Text(
                        c.toString(), fontSize = 26.sp, fontWeight = FontWeight.Bold, fontFamily = FontFamily.Monospace,
                        color = if (taken) Color.LightGray else Ink,
                        modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(if (taken) Color(0xFFF0F0F0) else MarkBg)
                            .border(2.dp, Purple.copy(alpha = if (taken) 0.1f else 0.5f), RoundedCornerShape(12.dp))
                            .clickable(enabled = !taken && result == null) { used.add(i) }
                            .padding(horizontal = 16.dp, vertical = 10.dp),
                    )
                }
            }
        }
        val r = result
        if (r == null) {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                BigButton("⌫ מחיקה", Orange, Modifier.weight(1f), enabled = used.isNotEmpty()) { used.removeAt(used.size - 1) }
                BigButton("בדיקה ✓", Green, Modifier.weight(1f), enabled = used.size == letters.size) {
                    Stats.picked(built)
                    result = built == w.en
                    Speaker.speak(w.en)
                }
            }
        } else {
            DicResult(r, 3, w)
            SpellingShown(w)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(r, if (r) 3 else 0, true) }
        }
    }
}

/** Translate a sentence: read (and hear) it in English, pick the Hebrew. The wrong ones are mostly the word's other sentences, so she must read all of it. */
@Composable
fun DicTranslate(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (en, he) = q.w.sentences[q.sentence]
    val options = remember {
        val same = q.w.sentences.map { it.second }.filter { it != he }
        val other = DIC_WORDS.filter { it != q.w }.random().sentences.random().second
        (same + other + he).shuffled()
    }
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(en) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("מה התרגום של המשפט לעברית?")
        SentenceCard(en)
        val answer = options.indexOf(he)
        OptionGrid(options, answer, chosen, false) { chosen = it; Stats.picked(options[it]) }
        if (chosen >= 0) {
            val ok = chosen == answer
            val miss = Store.miss(10)
            DicResult(ok, 3, q.w)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

/** Meaning: the English word, pick its Hebrew. */
@Composable
fun DicMeaningPick(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    var chosen by remember { mutableIntStateOf(-1) }
    LaunchedEffect(Unit) { Speaker.speak(q.w.en) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        val byEar = q.type == DicType.LISTEN_MEANING
        if (byEar) {
            Prompt("רק לשמוע! איזו מילה שמעת? בחרי את הפירוש:")
            Text(
                "🔊 לשמוע שוב", fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Color.White, textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(Purple)
                    .clickable { Speaker.speak(q.w.en) }.padding(vertical = 18.dp),
            )
        } else {
            Prompt("מה הפירוש בעברית?")
            WordCard(q.w.en, english = true)
        }
        val answer = q.options.indexOf(q.w)
        OptionGrid(q.options.map { it.he }, answer, chosen, false) { chosen = it; Stats.picked(q.options[it].he) }
        if (chosen >= 0) {
            val ok = chosen == answer
            val miss = Store.miss(10)
            DicResult(ok, 3, q.w)
            // After answering by ear, she sees the word she heard.
            if (byEar) WordCard(q.w.en, english = true)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(ok, if (ok) 3 else -miss, true) }
        }
    }
}

/** Meaning, like in the dictation: write the Hebrew. */
@Composable
fun DicMeaningType(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val w = q.w
    var text by remember { mutableStateOf("") }
    var result by remember { mutableStateOf<Boolean?>(null) }
    LaunchedEffect(Unit) { Speaker.speak(w.en) }
    val check = {
        if (text.isNotBlank() && result == null) {
            Stats.picked(text)
            result = dicHeRight(w, text)
        }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("כתבי את הפירוש בעברית (כמו בהכתבה):")
        WordCard(w.en, english = true)
        OutlinedTextField(
            value = text,
            onValueChange = { if (result == null) text = it },
            singleLine = true,
            textStyle = TextStyle(fontSize = 26.sp, color = Ink, textAlign = TextAlign.Right),
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Text, autoCorrectEnabled = false, imeAction = ImeAction.Done),
            keyboardActions = KeyboardActions(onDone = { check() }),
            modifier = Modifier.fillMaxWidth(),
        )
        val r = result
        if (r == null) BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) { check() }
        else {
            DicResult(r, 5, w)
            if (!r) Text("כתבת: $text", fontSize = 16.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            else if (normHe(text) != normHe(w.he)) Text("גם נכון! בדף של המורה כתוב: ${w.he}", fontSize = 16.sp, color = Purple, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(r, if (r) 5 else 0, true) }
        }
    }
}

/** A sentence: tap the words in the right order. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun DicOrder(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (en, he) = q.w.sentences[q.sentence]
    val tiles = remember { tilesOf(en).withIndex().toList().let { l -> var s = l.shuffled(); while (s == l && l.size > 1) s = l.shuffled(); s } }
    val used = remember { mutableStateListOf<Int>() }
    var result by remember { mutableStateOf<Boolean?>(null) }
    val built = used.joinToString(" ") { i -> tiles.first { it.index == i }.value }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("בני את המשפט באנגלית עם המילה ${q.w.en}:")
        Text("💬 $he", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            Text(
                built.ifEmpty { "..." }, fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Ink,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White).padding(12.dp),
            )
            FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                tiles.forEach { (i, t) ->
                    val taken = i in used
                    Text(
                        t, fontSize = 20.sp, fontWeight = FontWeight.Bold,
                        color = if (taken) Color.LightGray else Ink,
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
                    result = built == en
                    Speaker.speak(en)
                }
            }
        } else {
            DicResult(r, 4, q.w)
            if (!r) SentenceCard(en)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(r, if (r) 4 else 0, true) }
        }
    }
}

@Composable
private fun SentenceCard(en: String) {
    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        Text(
            "🔊 $en", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Color(0xFF1F8A57),
            modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White)
                .clickable { Speaker.speak(en) }.padding(12.dp),
        )
    }
}

/** A sentence with a few words missing (the list word and the ones next to it): tap them into place. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun DicPart(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (en, he) = q.w.sentences[q.sentence]
    val all = remember { tilesOf(en) }
    val form = dicFormIn(q.w, en) ?: q.w.en
    val at = remember { all.indexOfFirst { it.contains(form) }.coerceAtLeast(0) }
    val k = minOf(q.gap, all.size - 1)
    val start = remember { (at - Random.nextInt(k)).coerceIn(0, all.size - k) }
    val missing = all.subList(start, start + k)
    val tiles = remember {
        val others = DIC_WORDS.filter { it != q.w }.flatMap { o -> o.sentences.flatMap { tilesOf(it.first) } }
            .map { it.trimEnd('.', '!', '?') }.filter { o -> missing.none { it.trimEnd('.', '!', '?').equals(o, true) } }.distinct().shuffled().take(2)
        (missing.withIndex().toList() + others.mapIndexed { i, o -> IndexedValue(100 + i, o) }).shuffled()
    }
    val used = remember { mutableStateListOf<Int>() }
    var result by remember { mutableStateOf<Boolean?>(null) }
    val filled = used.map { i -> tiles.first { it.index == i }.value }
    val shown = (all.take(start) + List(k) { j -> filled.getOrNull(j) ?: "____" } + all.drop(start + k)).joinToString(" ")
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt(if (k == 2) "חסרות 2 מילים במשפט. לחצי עליהן לפי הסדר:" else "חסרות $k מילים במשפט. לחצי עליהן לפי הסדר:")
        Text("💬 $he", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            Text(
                shown, fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Ink,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White).padding(12.dp),
            )
            FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                tiles.forEach { (i, t) ->
                    val taken = i in used
                    Text(
                        t, fontSize = 20.sp, fontWeight = FontWeight.Bold,
                        color = if (taken) Color.LightGray else Ink,
                        modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(if (taken) Color(0xFFF0F0F0) else MarkBg)
                            .border(2.dp, Purple.copy(alpha = if (taken) 0.1f else 0.5f), RoundedCornerShape(12.dp))
                            .clickable(enabled = !taken && result == null && used.size < k) { used.add(i) }
                            .padding(horizontal = 12.dp, vertical = 8.dp),
                    )
                }
            }
        }
        val r = result
        if (r == null) {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                BigButton("⌫ מחיקה", Orange, Modifier.weight(1f), enabled = used.isNotEmpty()) { used.removeAt(used.size - 1) }
                BigButton("בדיקה ✓", Green, Modifier.weight(1f), enabled = used.size == k) {
                    Stats.picked(shown)
                    result = filled == missing
                    Speaker.speak(en)
                }
            }
        } else {
            DicResult(r, 4, q.w)
            if (!r) SentenceCard(en)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(r, if (r) 4 else 0, true) }
        }
    }
}

/** The opening exercise: a sentence missing one dictation word, its Hebrew, and all 10 words in a bank (to look at): she types the right one. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun DicBank(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val w = q.w
    val (en, he) = w.sentences[q.sentence]
    val form = dicFormIn(w, en) ?: w.en
    var text by remember { mutableStateOf("") }
    var result by remember { mutableStateOf<Boolean?>(null) }
    val check = {
        if (text.isNotBlank() && result == null) {
            Stats.picked(text)
            result = normalize(text) == form.lowercase()
            Speaker.speak(en)
        }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("השלימי את המילה החסרה:")
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            Text(
                en.replace(form, "_______"), fontSize = 24.sp, fontWeight = FontWeight.Bold, color = Ink,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White).padding(12.dp),
            )
        }
        Text("💬 $he", fontSize = 19.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
        Text("מחסן מילים (לחיצה משמיעה את המילה):", fontSize = 15.sp, color = Purple, fontWeight = FontWeight.Bold)
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            FlowRow(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                DIC_WORDS.forEach { b ->
                    // Tap to hear it (Daniel); she still types the word herself, as in the dictation.
                    Text(
                        "🔊 " + b.en, fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Ink,
                        modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(MarkBg)
                            .border(2.dp, Purple.copy(alpha = 0.4f), RoundedCornerShape(12.dp))
                            .clickable { Speaker.speak(b.en) }
                            .padding(horizontal = 12.dp, vertical = 6.dp),
                    )
                }
            }
        }
        EnField(text, result == null, { text = it }, check)
        val r = result
        if (r == null) BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) { check() }
        else {
            DicResult(r, 5, w)
            if (!r) {
                Text("כתבת: $text", fontSize = 16.sp, color = Ink, fontFamily = FontFamily.Monospace, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                SpellingShown(w)
            }
            SentenceCard(en)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(r, if (r) 5 else 0, true) }
        }
    }
}

/** A sentence with the list word missing: write it (spelling in a sentence). */
@Composable
fun DicFill(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val (en, he) = q.w.sentences[q.sentence]
    val form = dicFormIn(q.w, en) ?: q.w.en
    var text by remember { mutableStateOf("") }
    var result by remember { mutableStateOf<Boolean?>(null) }
    val check = {
        if (text.isNotBlank() && result == null) {
            Stats.picked(text)
            result = normalize(text) == form.lowercase()
            Speaker.speak(en)
        }
    }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("איזו מילה מהרשימה חסרה? כתבי אותה:")
        Text("💬 $he", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            Text(
                en.replace(form, "_____"), fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Ink,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White).padding(12.dp),
            )
        }
        EnField(text, result == null, { text = it }, check)
        val r = result
        if (r == null) BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) { check() }
        else {
            DicResult(r, 5, q.w)
            if (!r) Text("כתבת: $text", fontSize = 16.sp, color = Ink, fontFamily = FontFamily.Monospace, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
            SentenceCard(en)
            BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(r, if (r) 5 else 0, true) }
        }
    }
}

/** Words she may use in her own sentence: everyday words, the dictation words and their sentences, her English list. */
val DIC_VOCAB: Set<String> by lazy {
    val base = """a an the and or but so because if when then than to of in on at by for with from about into over under up down out off near after before i me my mine you your yours he him his she her hers it its we us our they them their this that these those there here what who where why how which is am are was were be been being do does did done have has had will would can could should must may might shall not no yes very too also just only all some any many much more most few lot lots every each other another one two three four five six seven eight nine ten first second last next go goes went going come comes came coming get gets got make makes made take takes took give gives gave see sees saw look looks looked like likes liked love loves loved want wants wanted need needs needed play plays played playing eat eats ate drink drinks drank read reads write writes wrote run runs ran walk walks walked help helps helped know knows knew think thinks thought say says said tell tells told ask asks asked work works worked live lives lived win wins won learn learns learned study studies studied try tries tried find finds found keep keeps kept put puts start starts started stop stops stopped open close buy buys bought bring brings brought sit sits sat stand stands stood sleep sleeps slept swim swims swam sing sings sang dance dances danced draw draws drew visit visits visited travel travels traveled travelled meet meets met talk talks talked listen listens listened watch watches watched call calls called feel feels felt hope hopes hoped wait waits waited finish finishes finished build builds built cook cooks cooked clean cleans cleaned answer answers answered good bad big small little great new old young happy sad nice fun funny best better beautiful pretty hard easy long short hot cold fast slow tall strong kind smart cool good bad sweet friendly special difficult important favorite favourite own same different many next real true wrong correct ready late early boy girl man woman men women child children kid kids baby friend friends family mom mother dad father brother sister grandma grandpa parent parents teacher teachers student students class school home house room bedroom kitchen garden park street city town world place shop store market day days week weeks month year years today yesterday tonight morning evening night time hour minute weekend holiday birthday party sunday monday tuesday wednesday thursday friday saturday january february march april may june july august september october november december dog dogs cat cats bird birds fish horse animal animals ball game games toy toys book books pen pencil bag bike car bus train plane food water milk bread cake pizza apple apples banana candy ice cream sandwich sandwiches dinner lunch breakfast test tests exam homework lesson english math science hebrew music art sport sports football basketball soccer tennis piano guitar question questions word words story stories movie movies film picture drawing song songs letter idea way thing things everything something nothing people person team job money gift present trip sea beach sun rain snow tree trees flower flowers israel america england land well now again always never sometimes often really today together alone soon there please thank thanks sorry hello hi bye okay ok dont doesnt didnt cant wont isnt arent im youre hes shes its were theyre ive lets """.split(Regex("\\s+")).filter { it.isNotEmpty() }
    val fromLists = (DIC_WORDS.flatMap { w -> w.sentences.map { it.first } + w.en } + WORDS.map { it.en })
        .flatMap { it.lowercase().split(Regex("[^a-z']+")) }
    (base + fromLists).map { it.replace("'", "") }.filter { it.isNotEmpty() }.toSet()
}

/** A word she wrote is a real word: known, or a known word + s / es / ed / ing, or a name (capital letter, not first). */
fun dicRealWord(raw: String, first: Boolean): Boolean {
    val w = raw.trim('.', '!', '?', ',', '"').replace("'", "").replace("’", "")
    if (w.isEmpty()) return true
    if (!w.all { it in 'a'..'z' || it in 'A'..'Z' }) return false
    val l = w.lowercase()
    if (l in DIC_VOCAB) return true
    if (listOf("s", "es", "ed", "d", "ing", "er", "ers").any { l.endsWith(it) && l.dropLast(it.length) in DIC_VOCAB }) return true
    // A name in the middle of the sentence (Andy, Dana...): capital letter and a vowel.
    return !first && w[0].isUpperCase() && w.length >= 2 && w.drop(1).all { it.isLowerCase() } && l.any { it in "aeiouy" }
}

private val DIC_VERBS = """am is are was were be have has had do does did will would can could should must want need like love go come get make take give see look play eat drink read write run walk help know think say tell ask work live win won learn study try find keep put start stop open close buy bring sit stand sleep swim sing dance draw visit travel meet talk listen watch call feel hope wait finish build cook clean answer practice prepare got made took gave saw went came ate drank wrote ran knew thought said told found kept bought brought sat stood slept swam sang drew met felt built""".split(" ").toSet()
private val DIC_SUBJ = setOf("i", "you", "he", "she", "it", "we", "they", "my", "your", "his", "her", "our", "their", "the", "a", "an", "this", "that", "these", "those", "mom", "dad", "there", "today", "tomorrow", "yesterday", "every", "some", "many", "all")
private val DIC_DET = setOf("a", "an", "the", "my", "your", "his", "her", "our", "their", "this", "that", "these", "those")
private val DIC_ENDLESS = DIC_DET + setOf("and", "or", "but", "to", "of", "in", "on", "at", "with", "for", "from", "is", "are", "am", "very")
private val DIC_BE = mapOf("i" to setOf("am", "was"), "he" to setOf("is", "was"), "she" to setOf("is", "was"), "it" to setOf("is", "was"),
    "we" to setOf("are", "were"), "you" to setOf("are", "were"), "they" to setOf("are", "were"))

/** Is this word a verb (a verb we know, with s / es / ed / d / ing)? */
fun dicIsVerb(w: String): Boolean = w in DIC_VERBS ||
    listOf("s", "es", "ed", "d", "ing").any { w.endsWith(it) && w.dropLast(it.length) in DIC_VERBS }

/**
 * A light check that the words make a sentence (Daniel): who + does + what. It starts like a sentence
 * (I / my mom / the book / tomorrow...), has a verb near the start, I am / he is / they are agree,
 * a/the/my is followed by a thing, nothing repeats, and it doesn't end in the middle.
 */
fun dicSyntaxIssues(s: String): List<String> {
    val ws = s.lowercase().split(Regex("[^a-z']+")).filter { it.isNotEmpty() }.map { it.replace("'", "") }
    if (ws.size < 3) return emptyList()
    return buildList {
        // A one-word subject is fine too when a verb follows it (Israel is..., Dana likes..., Science is...).
        if (ws[0] !in DIC_SUBJ && !dicIsVerb(ws[1])) add("משפט מתחיל במי עושה, למשל I / My mom / The book")
        val v = ws.indexOfFirst { dicIsVerb(it) }
        if (v < 0 || v > 3) add("חסר פועל בהתחלה (מה עושים? למשל like, have, is, play)")
        DIC_BE[ws[0]]?.let { ok -> ws[1].takeIf { it in setOf("am", "is", "are", "was", "were") && it !in ok }?.let {
            add("${ws[0]} $it לא נכון. אומרים: ${ws[0].replaceFirstChar { c -> c.uppercase() }} ${ok.first()}") } }
        for (i in 0 until ws.size - 1) {
            if (ws[i] == ws[i + 1]) { add("המילה ${ws[i]} כתובה פעמיים ברצף"); break }
            if (ws[i] in DIC_DET && (ws[i + 1] in DIC_DET || ws[i + 1] in DIC_BE.keys || ws[i + 1] in setOf("am", "is", "are", "was", "were"))) {
                add("אחרי ${ws[i]} צריך לבוא משהו (מישהו או חפץ), למשל ${ws[i]} book"); break
            }
        }
        if (ws.last() in DIC_ENDLESS) add("המשפט נגמר באמצע (אחרי ${ws.last()} צריך להמשיך)")
    }
}

/** What a sentence of her own still needs (empty = all good). The app can't check grammar, only the form. */
fun ownSentenceIssues(w: DicWord, s: String): List<String> {
    val t = s.trim()
    val words = t.split(Regex("\\s+")).filter { it.any(Char::isLetter) }
    return buildList {
        if (dicFormIn(w, t) == null) add("המשפט צריך את המילה ${w.en} (בכתיב נכון)")
        if (words.size < 4) add("משפט צריך לפחות 4 מילים")
        if (t.firstOrNull()?.isUpperCase() != true) add("משפט מתחיל באות גדולה (${t.firstOrNull()?.uppercaseChar() ?: "A"})")
        if (t.lastOrNull()?.let { it in ".!?" } != true) add("בסוף המשפט שמים נקודה .")
        if (t.any { it in 'א'..'ת' }) add("כותבים רק באנגלית")
        // No gibberish (Daniel): every word must be a real English word.
        val bad = words.filterIndexed { i, x -> !dicRealWord(x, i == 0) }
        if (bad.isEmpty() && !t.any { it in 'א'..'ת' }) addAll(dicSyntaxIssues(t))
        if (bad.isNotEmpty() && !t.any { it in 'א'..'ת' }) add("לא מכירה את המילים: ${bad.joinToString(", ")}. כותבים רק מילים אמיתיות באנגלית, בכתיב נכון")
    }
}

/** Like in the dictation: write a sentence of her own with the word. */
@Composable
fun DicOwn(q: DicQ, onDone: (Boolean, Int, Boolean) -> Unit) {
    val w = q.w
    var text by remember { mutableStateOf("") }
    var issues by remember { mutableStateOf<List<String>?>(null) }
    var tries by remember { mutableIntStateOf(0) }
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Prompt("כמו בהכתבה: כתבי משפט משלך באנגלית עם המילה ${w.en} (${w.he}) ✍️")
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            OutlinedTextField(
                value = text,
                onValueChange = { if (issues?.isEmpty() != true) { text = it; issues = null } },
                textStyle = TextStyle(fontSize = 22.sp, color = Ink),
                keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.None, keyboardType = KeyboardType.Password, autoCorrectEnabled = false),
                modifier = Modifier.fillMaxWidth(),
                minLines = 2,
            )
        }
        val iss = issues
        when {
            iss == null -> BigButton("בדיקה ✓", Purple, enabled = text.isNotBlank()) {
                Stats.picked(text)
                issues = ownSentenceIssues(w, text)
                tries++
            }
            iss.isNotEmpty() -> {
                BoniSays("כמעט! עוד קצת:", BoniMood.HAPPY, Color(0xFFB85C00), size = 56.dp, fontSize = 17)
                iss.forEach { Text("• $it", fontSize = 17.sp, color = Ink) }
                if (tries >= 2) {
                    Text("דוגמה:", fontSize = 16.sp, color = Purple)
                    SentenceCard(w.sentences[0].first)
                    TextButton(onClick = { onDone(false, 0, true) }, modifier = Modifier.fillMaxWidth()) { Text("לדלג ➜", fontSize = 17.sp) }
                }
            }
            else -> {
                DicResult(true, 6, w)
                SentenceCard(text.trim())
                Text("בהכתבה המורה בודקת גם שהמשפט נכון. עוד דוגמאות:", fontSize = 15.sp, color = Purple)
                w.sentences.take(2).forEach { SentenceCard(it.first) }
                BigButton(if (Speaker.speaking) "🔊 ..." else "הבא", Purple, enabled = !Speaker.speaking) { onDone(true, 6, true) }
            }
        }
    }
}

/** The list: every word, its meaning and sentences, and how ready she is on each. */
@Composable
fun DictationList(onBack: () -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        TopBar("📒 מילים להכתבה", onBack)
        Text("📝 הכתבה ביום שישי 18.12: איות, פירוש בעברית, ו-3 משפטים עם מילים מהרשימה", fontSize = 16.sp, color = Ink)
        DIC_WORDS.forEachIndexed { i, w ->
            Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Color.White).padding(12.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp),
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text("${i + 1}. ${w.he}", fontSize = 20.sp, color = Ink, modifier = Modifier.weight(1f))
                    Text(
                        "🔊 ${w.en}", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Purple,
                        modifier = Modifier.clickable { Speaker.speak(w.en) }.padding(4.dp),
                    )
                }
                Text(
                    DicSkill.entries.joinToString("  ") { s -> (if (dicKnown(w, s)) "✅ " else "⬜ ") + s.title },
                    fontSize = 14.sp, color = Ink,
                )
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                    w.sentences.forEach { (en, _) ->
                        Text("• $en", fontSize = 16.sp, color = Ink, modifier = Modifier.clickable { Speaker.speak(en) })
                    }
                }
            }
        }
    }
}
