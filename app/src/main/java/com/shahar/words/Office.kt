package com.shahar.words

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import org.json.JSONArray
import org.json.JSONObject

/*
 * Work: practice happens at the office building in the town.
 *
 * The kid walks their friend to work. In the lobby the boss (Galit, the manager) gives a job for
 * today (science, English, ...), the friend goes to its own office and sits down at the computer,
 * and the computer window shows what there is to practice. Points earned at work are not paid at
 * once: they are the salary. On the way out the boss asks how much the kid has earned, as a math
 * exercise made from what they did at work (right answers × points + bonuses). A big exercise is
 * split into small, easy steps. Solve it and the money (points) is yours.
 *
 * Saved in the kid's game ("work" in prefs), so it is synced like everything else.
 */

/** A job the boss can give, and the practice screen it opens. */
enum class WorkTask(val emoji: String, val title: String, val screen: Screen) {
    SCIENCE("🔬", "מדעים: הכנה למבחן", Screen.Science),
    DICTATION("📝", "הכתבה באנגלית (18.12)", Screen.Dictation),
    ENGLISH("🔤", "אנגלית", Screen.Practice),
    PHONICS("🔡", "צלילים וקריאה", Screen.Phonics),
    PREP("🧠", "הכנה למבחן המחוננים", Screen.Prep),
}

/** One small step of the pay-day exercise. */
data class PayStep(val q: String, val a: Int, val hint: String)

object Office {
    const val BOSS = "w:manager_g"
    private const val BOSS_NAME = "גלית המנהלת"

    /** Today's job from the boss (null = not given yet today). */
    var task by mutableStateOf<WorkTask?>(null)
    private var taskDay = -1L
    /** Today's science topic from the boss: the one she knows least when the job was given. */
    var sciTopic by mutableStateOf<SciTopic?>(null)
    /** The science screen opens straight into this area (the boss's topic), once. */
    var sciStart: String? = null
    /** Tomer's focus in today's job: a sounds stage id or a prep area name, the one he knows least when the job was given. */
    var focus by mutableStateOf<String?>(null)
    /** The sounds / prep screen opens straight into this (the boss's focus), once. */
    private var start: String? = null
    fun takeStart(): String? = start.also { start = null }
    /** Jobs done today (practice opened for them at the office computer). */
    private val doneToday = mutableStateListOf<String>()

    /** The practice screen was opened from the office computer: points go to the salary, and it exits back to the office. */
    var atWork by mutableStateOf(false)
    /** Back from practice: the friend is still sitting at its desk when the town is drawn again. */
    var backAtDesk by mutableStateOf(false)
    /** The computer window is open (for this friend). */
    var computerFor by mutableStateOf<String?>(null)
    /** Pay day with the boss is open (for this friend). */
    var paydayFor by mutableStateOf<String?>(null)
    /** The house screen switches to this practice screen. */
    var go by mutableStateOf<Screen?>(null)
    /** The house screen sends the first friend to work as soon as it opens (from the home screen's "go to work"). */
    var walkOnOpen by mutableStateOf(false)

    /** The salary: points per right answer -> how many right answers, and the end-of-round bonuses. */
    val answers = mutableStateMapOf<Int, Int>()
    val bonuses = mutableStateListOf<Int>()
    val owed: Int get() = answers.entries.sumOf { it.key * it.value } + bonuses.sum()

    // ---------- Saving (inside the kid's game) ----------
    fun toJson(): String {
        val a = JSONObject()
        answers.forEach { (k, v) -> a.put(k.toString(), v) }
        return JSONObject()
            .put("answers", a)
            .put("bonuses", JSONArray(bonuses.toList()))
            .put("task", task?.name ?: "")
            .put("taskDay", taskDay)
            .put("sciTopic", sciTopic?.name ?: "")
            .put("focus", focus ?: "")
            .put("done", JSONArray(doneToday.toList()))
            .toString()
    }

    fun load(s: String?) {
        answers.clear(); bonuses.clear(); doneToday.clear()
        task = null; taskDay = -1L; sciTopic = null; focus = null
        if (s.isNullOrEmpty()) return
        try {
            val o = JSONObject(s)
            o.optJSONObject("answers")?.let { a -> a.keys().forEach { k -> k.toIntOrNull()?.let { answers[it] = a.getInt(k) } } }
            o.optJSONArray("bonuses")?.let { b -> for (i in 0 until b.length()) bonuses.add(b.getInt(i)) }
            taskDay = o.optLong("taskDay", -1L)
            if (taskDay == Store.today()) {
                task = WorkTask.entries.firstOrNull { it.name == o.optString("task") }
                sciTopic = SciTopic.entries.firstOrNull { it.name == o.optString("sciTopic") }
                focus = o.optString("focus").ifEmpty { null }
                o.optJSONArray("done")?.let { d -> for (i in 0 until d.length()) doneToday.add(d.getString(i)) }
            }
        } catch (e: Exception) { /* an old or broken entry: start fresh */ }
    }

    // ---------- Earning ----------
    /** A right answer at work goes to the salary. Returns false when not at work (paid at once, as before). */
    fun earn(pts: Int): Boolean {
        if (!atWork || pts <= 0) return false
        answers[pts] = (answers[pts] ?: 0) + 1
        return true
    }

    /** The end-of-round bonus at work goes to the salary too. */
    fun bonus(pts: Int): Boolean {
        if (!atWork || pts <= 0) return false
        bonuses.add(pts)
        return true
    }

    // ---------- Jobs ----------
    /** What the boss may ask this kid to work on, most urgent first. */
    fun jobs(): List<WorkTask> = buildList {
        if (Store.prepFirst) { add(WorkTask.PREP); return@buildList }
        // Until the science test (14.12, test day included) the boss gives only science; English comes back after it.
        if (Store.scienceSoon) { add(WorkTask.SCIENCE); return@buildList }
        // Until Shahar's English dictation (18.12, test day included) the boss gives only dictation practice.
        if (Store.dictationSoon) { add(WorkTask.DICTATION); return@buildList }
        // Tomer: the one he knows least comes first.
        if (Store.isTomer) addAll(listOf(WorkTask.ENGLISH, WorkTask.PHONICS, WorkTask.PREP).sortedBy { jobScore(it) })
        else add(WorkTask.ENGLISH)
    }

    /** What the office computer shows: the boss's jobs, today's task first. */
    fun options(): List<WorkTask> {
        // The computer offers exactly what the boss may ask, nothing else.
        val all = jobs()
        val t = task?.takeIf { it in all } ?: return all
        return listOf(t) + all.filter { it != t }
    }

    private fun assign(): WorkTask {
        val today = Store.today()
        if (taskDay != today) { taskDay = today; task = null; sciTopic = null; focus = null; doneToday.clear() }
        val js = jobs()
        task?.takeIf { it.name !in doneToday && it in js }?.let {
            if (it == WorkTask.SCIENCE && sciTopic == null) { sciTopic = weakestSciTopic(); Store.save() }
            if (focus == null && jobFocus(it) != null) { focus = jobFocus(it); Store.save() }
            return it
        }
        val next = js.firstOrNull { it.name !in doneToday }
            ?: js[(js.indexOf(task ?: js.last()) + 1) % js.size]
        task = next
        if (next == WorkTask.SCIENCE) sciTopic = weakestSciTopic()
        focus = jobFocus(next)
        Store.save()
        return next
    }

    private fun jobLine(t: WorkTask): String {
        val go = Store.g("לכי", "לך")
        val sit = Store.g("שבי", "שב")
        return when (t) {
            WorkTask.SCIENCE -> {
                val topic = sciTopic?.let { " בנושא ${it.emoji} ${it.title}, כי עוד לא תרגלת אותו מספיק" } ?: ""
                "בוקר טוב ${Store.name}! היום ${Store.g("את מתכוננת", "אתה מתכונן")} למבחן במדעים$topic 🔬 $go למשרד שלך ו$sit מול המחשב"
            }
            WorkTask.DICTATION -> {
                val weak = dicWeakest().joinToString(", ") { it.en }
                "בוקר טוב ${Store.name}! ביום שישי יש לך הכתבה באנגלית 📝 היום נתאמן על איות, פירוש ומשפטים, בעיקר על $weak. $go למשרד שלך ו$sit מול המחשב"
            }
            WorkTask.ENGLISH -> "בוקר טוב ${Store.name}! היום עובדים על אנגלית 🔤 $go למשרד שלך ו$sit מול המחשב"
            WorkTask.PHONICS -> {
                val f = focusTitle(t, focus)?.let { " בשלב $it, כי הוא עוד לא קל לך" } ?: ""
                "בוקר טוב ${Store.name}! היום מתאמנים בצלילים וקריאה$f 🔡 $go למשרד שלך ו$sit מול המחשב"
            }
            WorkTask.PREP -> {
                val f = focusTitle(t, focus)?.let { ": $it, כי צריך לתרגל את זה עוד" } ?: ""
                "בוקר טוב ${Store.name}! היום עובדים על ההכנה$f 🧠 $go למשרד שלך ו$sit מול המחשב"
            }
        }
    }

    /** From the 3D page: what a friend of the kid did at the office. */
    fun event(id: String, what: String) {
        when (what) {
            // Came in: pay first if something is owed from last time, else a job for today.
            "boss" -> if (owed > 0) startPayday(id) else HouseCam.boss(jobLine(assign()), "desk", id)
            // On the way out: pay day (or just goodbye).
            "boss-out" -> if (owed > 0) startPayday(id)
                else HouseCam.boss("להתראות ${Store.name}! נתראה בעבודה 👋", "", id)
            "desk" -> { if (task == null) assign(); computerFor = id }
            "left" -> { backAtDesk = false; if (computerFor == id) computerFor = null }
        }
    }

    private fun startPayday(id: String) {
        HouseCam.boss("רגע ${Store.name}! זה יום משכורת 💰 כמה שקלים מגיעים לך?", "wait", id)
        paydayFor = id
    }

    /** The kid picked something on the office computer. */
    fun open(t: WorkTask) {
        if (task == t && t.name !in doneToday) doneToday.add(t.name)
        sciStart = if (t == WorkTask.SCIENCE && task == t) sciTopic?.name else null
        start = if (task == t) focus else null
        computerFor = null
        atWork = true
        Store.save()
        go = t.screen
    }

    /** Pay day is done: the salary goes into the kid's points. */
    fun pay() {
        val n = owed
        Store.points += n
        answers.clear()
        bonuses.clear()
        Store.save()
        HouseCam.bossCheer("כל הכבוד! הנה $n ₪ 💰🎉")
    }

    fun closePayday() {
        val id = paydayFor ?: return
        paydayFor = null
        HouseCam.resume(id)
    }

    /** What the boss and the people at work say when tapped. */
    fun lines(id: String): List<String> = if (id == BOSS) listOf(
        "$BOSS_NAME: שלום ${Store.name}! ${Store.g("מוכנה", "מוכן")} לעבוד? 💼",
        "$BOSS_NAME: המשכורת משולמת ביציאה, אצלי 💰",
        "$BOSS_NAME: עבודה טובה מביאה משכורת טובה ⭐",
    ) else listOf(
        "אני באמצע עבודה חשובה 💻",
        "גם אני מתאמנ/ת כאן כל יום ⭐",
        "בהצלחה בעבודה, ${Store.name}! 💪",
        "הבוס גלית נחמדה, אבל רצינית 😄",
        "עוד קצת ויש הפסקת קפה ☕",
    )

    // ---------- Pay day: the exercise ----------
    /** The whole exercise in one line: "12 × 5 + 4 × 3 + 25". */
    fun expression(): String {
        val parts = answers.entries.sortedByDescending { it.key }.map { (v, n) -> if (n == 1) "$v" else "$n × $v" } + bonuses.map { "$it" }
        return parts.joinToString(" + ")
    }

    /** The payslip, line by line (for the dialog). */
    fun payslip(): List<String> =
        answers.entries.sortedByDescending { it.key }.map { (v, n) -> "✅ $n ${if (n == 1) "תשובה נכונה" else "תשובות נכונות"} × $v ₪" } +
            bonuses.map { "🎁 בונוס על סיבוב שלם: $it ₪" }

    /**
     * The exercise as small steps (each easy on its own; the last one's answer is the salary).
     * Multiplications with many answers are split into tens and ones; for Tomer (2nd grade) an
     * addition that is not of round numbers is split into adding the tens, then the ones.
     */
    fun steps(): List<PayStep> {
        val young = Store.isTomer
        val out = mutableListOf<PayStep>()
        val terms = mutableListOf<Int>()
        for ((v, n) in answers.entries.sortedByDescending { it.key }) {
            if (n == 1) { terms.add(v); continue }
            val big = if (young) n * v > 100 && n > 10 else n > 10 && v >= 10
            if (big) {
                val tens = n / 10 * 10
                val ones = n % 10
                out.add(PayStep("$tens × $v", tens * v, "$tens פעמים $v: ${n / 10} × $v ואז מוסיפים 0"))
                if (ones > 0) {
                    out.add(PayStep("$ones × $v", ones * v, "$v + ".repeat(ones - 1) + "$v"))
                    out.add(PayStep("${tens * v} + ${ones * v}", n * v, "${tens * v} ועוד ${ones * v}"))
                }
            } else out.add(PayStep("$n × $v", n * v, if (n <= 5) "$v + ".repeat(n - 1) + "$v" else "$n פעמים $v"))
            terms.add(n * v)
        }
        terms.addAll(bonuses)
        var sum = terms.firstOrNull() ?: 0
        for (t in terms.drop(1)) {
            if (young && t >= 10 && t % 10 != 0 && sum % 10 != 0) {
                val tens = t / 10 * 10
                out.add(PayStep("$sum + $tens", sum + tens, "מוסיפים $tens: ${tens / 10} עשרות"))
                sum += tens
                out.add(PayStep("$sum + ${t % 10}", sum + t % 10, "סופרים עוד ${t % 10}"))
                sum += t % 10
            } else {
                out.add(PayStep("$sum + $t", sum + t, "קודם העשרות, אחר כך האחדות"))
                sum += t
            }
        }
        // Just one number: still a question (how much is it?).
        if (out.isEmpty()) out.add(PayStep(expression(), owed, "זה כל מה שהרווחת"))
        return out
    }
}

/** The office computer: today's job from the boss first, then everything else to practice. */
@Composable
fun ComputerDialog(onClose: () -> Unit) {
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.fillMaxWidth(0.92f).clip(RoundedCornerShape(24.dp)).background(Color(0xFF26262E)).padding(10.dp),
        ) {
            Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFFEAF7FF))
                    .verticalScroll(rememberScrollState()).padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Text("💻 המחשב של ${Store.name}", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Ink)
                if (Office.owed > 0) Text("💼 משכורת שנצברה: ${Office.owed} ₪ (הבוס משלם ביציאה)", fontSize = 15.sp, color = Orange, fontWeight = FontWeight.Bold)
                val opts = Office.options()
                val job = Office.task
                opts.forEachIndexed { i, t ->
                    if (i == 0 && t == job) {
                        Text("📋 המשימה מהבוס להיום:", fontSize = 16.sp, color = Purple, fontWeight = FontWeight.Bold)
                    } else if (i == 1 || (i == 0 && t != job)) {
                        Text("עוד אפשרויות:", fontSize = 15.sp, color = Ink)
                    }
                    val topic = (Office.sciTopic?.takeIf { t == WorkTask.SCIENCE && t == job }?.let { "${it.emoji} ${it.title}" }
                        ?: focusTitle(t, Office.focus).takeIf { t == job })?.let { ": $it" } ?: ""
                    BigButton("${t.emoji} ${t.title}$topic", if (t == job) Pink else listOf(Blue, Green, Orange, Purple)[i % 4]) { Office.open(t) }
                }
                Text(
                    "↩️ לקום מהמחשב", fontSize = 15.sp, color = Purple,
                    modifier = Modifier.clip(RoundedCornerShape(12.dp)).clickable(onClick = onClose).padding(8.dp),
                )
            }
        }
    }
}

/** Pay day with the boss: work out the salary (in small steps when it is big), then get it. */
@Composable
fun PaydayDialog(onClose: () -> Unit) {
    val steps = remember { Office.steps() }
    val total = remember { Office.owed }
    val expr = remember { Office.expression() }
    val slip = remember { Office.payslip() }
    var at by remember { mutableIntStateOf(0) }
    var typed by remember { mutableStateOf("") }
    var misses by remember { mutableIntStateOf(0) }
    var line by remember { mutableStateOf<String?>(null) }
    var paid by remember { mutableStateOf(false) }
    val boss = ALL_BUDDIES.firstOrNull { it.id == "manager_g" }
    val done = at >= steps.size
    Dialog(onDismissRequest = { if (paid) onClose() }, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.fillMaxWidth(0.95f).fillMaxHeight(0.92f).clip(RoundedCornerShape(24.dp)).background(Color(0xFFFFFBEA))
                .border(3.dp, Orange, RoundedCornerShape(24.dp)).padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (boss != null) Image(painterResource(if (paid) boss.cheer else boss.happy), contentDescription = boss.he, modifier = Modifier.size(54.dp))
                Text(
                    if (paid) "כל הכבוד! הנה המשכורת שלך 💰" else "יום משכורת! כמה שקלים מגיעים לך?",
                    fontSize = 19.sp, fontWeight = FontWeight.Bold, color = Ink, modifier = Modifier.weight(1f),
                )
            }
            Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Color.White).padding(8.dp),
                verticalArrangement = Arrangement.spacedBy(2.dp),
            ) {
                Text("🧾 מה עשית היום בעבודה:", fontSize = 15.sp, fontWeight = FontWeight.Bold, color = Purple)
                slip.forEach { Text(it, fontSize = 15.sp, color = Ink) }
                CompositionLocalProviderLtr { Text("$expr = ${if (done) "$total" else "?"}", fontSize = 21.sp, fontWeight = FontWeight.Bold, color = Purple) }
            }
            if (steps.size > 1 && !paid) {
                Text("זה תרגיל גדול, אז פותרים אותו בשלבים קטנים 👇", fontSize = 14.sp, color = Ink)
            }
            // The steps already solved.
            Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                steps.take(at).forEach { s ->
                    CompositionLocalProviderLtr { Text("✓ ${s.q} = ${s.a}", fontSize = 16.sp, color = Green, fontWeight = FontWeight.Bold) }
                }
            }
            if (!done) {
                val s = steps[at]
                if (steps.size > 1) Text("שלב ${at + 1} מתוך ${steps.size}", fontSize = 13.sp, color = Ink)
                CompositionLocalProviderLtr { Text("${s.q} = ${typed.ifEmpty { "?" }}", fontSize = 28.sp, fontWeight = FontWeight.Bold, color = Ink, textAlign = TextAlign.Center) }
                line?.let { Text(it, fontSize = 15.sp, color = Orange, fontWeight = FontWeight.Bold) }
                if (misses >= 2) Text("💡 ${s.hint}", fontSize = 15.sp, color = Blue, fontWeight = FontWeight.Bold)
                if (misses >= 4) Text("התשובה היא ${s.a}. ${Store.g("הקלידי", "הקלד")} אותה ✍️", fontSize = 15.sp, color = Blue)
                Keypad(
                    onDigit = { if (typed.length < 5) typed += it },
                    onBack = { typed = typed.dropLast(1) },
                    onOk = {
                        val n = typed.toIntOrNull() ?: return@Keypad
                        typed = ""
                        if (n == s.a) {
                            at++
                            misses = 0
                            line = if (at < steps.size) "נכון! ✓ עכשיו השלב הבא" else null
                            if (at >= steps.size) { Office.pay(); paid = true }
                        } else {
                            misses++
                            line = "לא בדיוק 🙂 ${Store.g("נסי", "נסה")} שוב"
                        }
                    },
                    modifier = Modifier.weight(1f),
                )
            } else {
                Text("💰 +$total ₪ = +$total ⭐", fontSize = 30.sp, fontWeight = FontWeight.Bold, color = Green, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                Text("עכשיו יש לך ⭐ ${Store.points}", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                androidx.compose.foundation.layout.Spacer(Modifier.weight(1f))
                BigButton("תודה! 👋", Orange, onClick = onClose)
            }
        }
    }
}
