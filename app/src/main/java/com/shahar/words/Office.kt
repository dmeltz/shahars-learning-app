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
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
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
 * and the computer window shows what there is to practice. Points (⭐) earned at work are not paid
 * at once: they are the salary. On the way out the boss asks how many points the kid has earned, as
 * a math exercise made from what they did at work (right answers × points + bonuses), and turns
 * them into shekels (₪, Store.RATE for each point), the money the kid buys with. The salary is
 * split into separate small exercises, each paid as soon as it is solved; one with steps can also
 * be answered straight away with its result.
 *
 * Saved in the kid's game ("work" in prefs), so it is synced like everything else.
 */

/** A job the boss can give, and the practice screen it opens. */
enum class WorkTask(val emoji: String, val title: String, val screen: Screen) {
    SCIENCE("🔬", "מדעים: הכנה למבחן", Screen.Science),
    DICTATION("📝", "הכתבה באנגלית (18.12)", Screen.Dictation),
    RETEST("📘", "מבחן חוזר באנגלית (4.1)", Screen.Retest),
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
        // Until Shahar's English retest (4.1.2027, test day included) the boss gives only retest practice (Daniel).
        if (Store.retestSoon) { add(WorkTask.RETEST); return@buildList }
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
            WorkTask.RETEST -> {
                val weak = rtWeakestPart()
                "בוקר טוב ${Store.name}! ב-4.1 יש לך מבחן חוזר באנגלית 📘 היום נתאמן על כל חלקי המבחן, ויותר על ${weak.emoji} ${weak.title}. $go למשרד שלך ו$sit מול המחשב"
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
        HouseCam.boss("רגע ${Store.name}! זה יום משכורת 💰 ${Store.g("בואי", "בוא")} נחשב כמה נקודות הרווחת, ואני אהפוך אותן לשקלים", "wait", id)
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

    /** One exercise of the salary is solved: its points, turned into shekels, go into the kid's money at once. */
    fun payPart(p: PayPart) {
        for ((v, c) in p.uses) {
            val left = (answers[v] ?: 0) - c
            if (left > 0) answers[v] = left else answers.remove(v)
        }
        for (b in p.bonus) bonuses.remove(b)
        Store.points += p.money
        Store.save()
    }

    /** All of the salary is paid. */
    fun paidAll(n: Int) {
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
        "$BOSS_NAME: ביציאה אני הופכת את הנקודות שלך לשקלים 💰",
        "$BOSS_NAME: עבודה טובה מביאה משכורת טובה ⭐",
    ) else listOf(
        "אני באמצע עבודה חשובה 💻",
        "גם אני מתאמנ/ת כאן כל יום ⭐",
        "בהצלחה בעבודה, ${Store.name}! 💪",
        "הבוס גלית נחמדה, אבל רצינית 😄",
        "עוד קצת ויש הפסקת קפה ☕",
    )

    // ---------- Pay day: the exercises ----------
    /**
     * The salary as separate small exercises, each paid as soon as it is solved: every few right
     * answers of the same points are one multiplication (Tomer: up to 5, Shahar: up to 10), and the
     * end-of-round bonuses are added two at a time (a single one goes with the smallest exercise).
     * An exercise with more than one step can still be answered at once with its result.
     */
    fun parts(): List<PayPart> {
        val most = if (Store.isTomer) 5 else 10
        val out = mutableListOf<PayPart>()
        for ((v, n) in answers.entries.sortedByDescending { it.key }.map { it.key to it.value }) {
            var left = n
            while (left > 0) {
                val c = minOf(most, left)
                out.add(PayPart(listOf(c to v), emptyList()))
                left -= c
            }
        }
        val bs = bonuses.toList()
        bs.chunked(2).forEach { pair ->
            if (pair.size == 2) out.add(PayPart(pair.map { 1 to it }, pair))
            else {
                val b = pair[0]
                val i = out.indices.filter { out[it].bonus.isEmpty() }.minByOrNull { out[it].total }
                if (i == null) out.add(PayPart(listOf(1 to b), listOf(b)))
                else out[i] = PayPart(out[i].terms + (1 to b), listOf(b))
            }
        }
        return out
    }
}

/**
 * One separate exercise of the salary. [terms]: (how many, points); [bonus]: the bonuses in it.
 * Its steps are small and easy; typing the whole result at once is fine too.
 */
class PayPart(val terms: List<Pair<Int, Int>>, val bonus: List<Int>) {
    /** Points (⭐) of this exercise. */
    val total = terms.sumOf { (n, v) -> n * v }
    /** What it pays, in shekels. */
    val money = total * Store.RATE
    /** The right answers it pays for: (points, how many). */
    val uses: List<Pair<Int, Int>> = terms.dropLast(bonus.size).map { (n, v) -> v to n }
    val expr = terms.joinToString(" + ") { (n, v) -> if (n > 1 || bonus.isEmpty() && terms.size == 1) "$n × $v" else "$v" }
    val steps: List<PayStep> = payStepsOf(terms).ifEmpty {
        val (n, v) = terms.first()
        listOf(PayStep(expr, total, if (n == 1 && bonus.isEmpty()) "פעם אחת $v זה $v" else "זה הבונוס"))
    } + if (Store.RATE > 1) listOf(PayStep("$total × ${Store.RATE}", money, "כל נקודה ⭐ שווה ${Store.RATE} ₪")) else emptyList()
    /** The last step before turning points into shekels (with RATE 1 there is no such step). */
    val pointsSteps = steps.size - if (Store.RATE > 1) 1 else 0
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
                if (Office.owed > 0) Text("💼 נקודות שנצברו: ⭐ ${Office.owed} (הבוס הופך אותן לשקלים ביציאה)", fontSize = 15.sp, color = Orange, fontWeight = FontWeight.Bold)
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

/**
 * Pay day with the boss: the salary as separate small exercises. Each exercise solved pays its
 * money at once; an exercise with steps can be answered straight away with its result.
 */
@Composable
fun PaydayDialog(onClose: () -> Unit) {
    val parts = remember { Office.parts() }
    var part by remember { mutableIntStateOf(0) }
    // Kept when the screen turns (the exercises already paid are gone from the salary, so the list starts again at the next one).
    var at by rememberSaveable { mutableIntStateOf(0) }
    var typed by rememberSaveable { mutableStateOf("") }
    var misses by remember { mutableIntStateOf(0) }
    var line by remember { mutableStateOf<String?>(null) }
    var got by rememberSaveable { mutableIntStateOf(0) }
    var gotPts by rememberSaveable { mutableIntStateOf(0) }
    val paid = part >= parts.size
    val boss = ALL_BUDDIES.firstOrNull { it.id == "manager_g" }
    if (parts.isEmpty()) { LaunchedEffect(Unit) { onClose() }; return }
    fun solved() {
        val p = parts[part]
        Office.payPart(p)
        got += p.money
        gotPts += p.total
        part++
        at = 0
        misses = 0
        line = if (part < parts.size) "נכון! ⭐ ${p.total} = ${p.money} ₪ 💰 עכשיו התרגיל הבא" else null
        if (part >= parts.size) Office.paidAll(got)
    }
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        MathFrame(
            Modifier.fillMaxWidth(0.95f).fillMaxHeight(0.92f).clip(RoundedCornerShape(24.dp)).background(Color(0xFFFFFBEA))
                .border(3.dp, Orange, RoundedCornerShape(24.dp)).padding(12.dp),
            showPad = !paid,
            pad = { m ->
                val p = parts[part]
                val s = p.steps[at]
                Keypad(
                    onDigit = { if (typed.length < 5) typed += it },
                    onBack = { typed = typed.dropLast(1) },
                    onOk = {
                        val n = typed.toIntOrNull() ?: return@Keypad
                        typed = ""
                        if (n == s.a) {
                            at++
                            misses = 0
                            if (at >= p.steps.size) solved() else line = "נכון! ✓ עכשיו השלב הבא"
                        } else if (n == p.money) {
                            // Straight to the result, without the small steps.
                            solved()
                            if (line != null) line = "ישר לתוצאה! 🚀 " + line
                        } else if (n == p.total && at < p.pointsSteps) {
                            // Straight to the points; turning them into shekels is still to do.
                            at = p.pointsSteps
                            misses = 0
                            line = "ישר לתוצאה! 🚀 עכשיו ${Store.g("הפכי", "הפוך")} את הנקודות לשקלים"
                        } else {
                            misses++
                            line = "לא בדיוק 🙂 ${Store.g("נסי", "נסה")} שוב"
                        }
                    },
                    modifier = m,
                )
            },
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (boss != null) Image(painterResource(if (paid) boss.cheer else boss.happy), contentDescription = boss.he, modifier = Modifier.size(48.dp))
                Text(
                    if (paid) "כל הכבוד! הנה המשכורת שלך 💰" else "יום משכורת! כמה נקודות ⭐ הרווחת? הן הופכות לשקלים ₪",
                    fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Ink, modifier = Modifier.weight(1f),
                )
                Text("💰 $got ₪", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Green)
            }
            // All the exercises: the ones paid, the one now, the ones still waiting (scrolls when there are many).
            Column(
                Modifier.fillMaxWidth().heightIn(max = 120.dp).clip(RoundedCornerShape(14.dp)).background(Color.White)
                    .verticalScroll(rememberScrollState()).padding(8.dp),
                verticalArrangement = Arrangement.spacedBy(2.dp),
            ) {
                parts.forEachIndexed { i, p ->
                    CompositionLocalProviderLtr {
                        Text(
                            when {
                                i < part -> "✓ ${p.expr} = ⭐${p.total} = ${p.money} ₪"
                                i == part -> "👉 ${p.expr} = ?"
                                else -> "• ${p.expr}"
                            } + if (p.bonus.isNotEmpty()) "  🎁" else "",
                            fontSize = 15.sp, fontWeight = if (i == part) FontWeight.Bold else FontWeight.Normal,
                            color = if (i < part) Green else if (i == part) Purple else Ink,
                        )
                    }
                }
            }
            if (!paid) {
                val p = parts[part]
                val s = p.steps[at]
                Text(
                    "תרגיל ${part + 1} מתוך ${parts.size}" + if (p.bonus.isNotEmpty()) " · 🎁 עם בונוס על סיבוב שלם" else "",
                    fontSize = 14.sp, color = Ink, fontWeight = FontWeight.Bold,
                )
                if (p.steps.size > 1) {
                    CompositionLocalProviderLtr { Text("${p.expr} = ?", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Purple) }
                    p.steps.take(at).forEach { d ->
                        CompositionLocalProviderLtr { Text("✓ ${d.q} = ${d.a}", fontSize = 15.sp, color = Green, fontWeight = FontWeight.Bold) }
                    }
                    Text("שלב ${at + 1} מתוך ${p.steps.size} · אפשר גם לכתוב ישר את התוצאה", fontSize = 13.sp, color = Ink)
                }
                CompositionLocalProviderLtr { Text("${s.q} = ${typed.ifEmpty { "?" }}", fontSize = 28.sp, fontWeight = FontWeight.Bold, color = Ink, textAlign = TextAlign.Center, modifier = Modifier.fillMaxWidth()) }
                line?.let { Text(it, fontSize = 15.sp, color = Orange, fontWeight = FontWeight.Bold) }
                if (misses >= 2) Text("💡 ${s.hint}", fontSize = 15.sp, color = Blue, fontWeight = FontWeight.Bold)
                if (misses >= 4) Text("התשובה היא ${s.a}. ${Store.g("הקלידי", "הקלד")} אותה ✍️", fontSize = 15.sp, color = Blue)
                LeaveLink("↩️ לצאת ולהמשיך אחר כך" + if (got > 0) " (מה שקיבלת נשאר שלך)" else "", onClose)
            } else {
                Text("⭐ $gotPts = 💰 $got ₪", fontSize = 30.sp, fontWeight = FontWeight.Bold, color = Green, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                Text("עכשיו יש לך ${Store.points} ₪", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                androidx.compose.foundation.layout.Spacer(Modifier.weight(1f))
                BigButton("תודה! 👋", Orange, onClick = onClose)
            }
        }
    }
}
