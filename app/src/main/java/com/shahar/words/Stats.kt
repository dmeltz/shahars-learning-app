package com.shahar.words

import android.content.Context
import android.os.Build
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

/**
 * Performance data: every answer in every practice round, so the practice can be analysed and tuned later.
 *
 * One round = one JSON-lines file: a "round" line, one "answer" line per question, an "end" line.
 * While a round runs it is written to stats-open/; when it ends (finished, left, or app closed) it moves
 * to stats-out/ and is uploaded together with the problem reports to stats/<profile>/ in my-practice-data.
 */
object Stats {
    private lateinit var app: Context
    private val stamp = DateTimeFormatter.ofPattern("yyyy-MM-dd_HHmmss")

    private var area = ""
    private var desc = ""
    private var shownAt = 0L
    private var firstPickAt = 0L
    private val picks = mutableListOf<String>()
    /** Words she tapped for their Hebrew on this question. */
    private val taps = mutableListOf<String>()

    private fun openFile() = File(app.filesDir, "stats-open/current.jsonl")
    private fun outDir() = File(app.filesDir, "stats-out").apply { mkdirs() }

    fun init(ctx: Context) {
        app = ctx.applicationContext
        // A round left open when the app was killed: close it so it gets sent.
        close(finished = false)
    }

    /** Called (on every recomposition) by a round screen with the question it shows. Only a new question resets the clock. */
    fun shown(area: String, question: String) {
        Report.question = question
        if (question == desc) return
        this.area = area
        desc = question
        shownAt = System.currentTimeMillis()
        firstPickAt = 0L
        picks.clear()
        taps.clear()
    }

    /** The round file, with its first line written if it is new. */
    private fun roundFile(): File {
        val f = openFile()
        if (!f.exists()) {
            f.parentFile?.mkdirs()
            f.writeText(JSONObject()
                .put("type", "round")
                .put("profile", Store.profile ?: "")
                .put("area", area)
                .put("start", LocalDateTime.now().format(stamp))
                .put("build", Updater.currentBuild(app))
                .put("device", "${Build.MANUFACTURER} ${Build.MODEL}")
                .toString() + "\n")
        }
        return f
    }

    /**
     * She tapped a word to see it in Hebrew (Daniel): a "tap" line with the word, its Hebrew, where it was
     * (text / question / option / sentence...) and the question on screen, to find what she doesn't understand.
     */
    fun tapped(word: String, he: String, where: String) {
        taps += word
        if (!::app.isInitialized || Store.parentDevice) return
        try {
            roundFile().appendText(JSONObject()
                .put("type", "tap")
                .put("time", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_TIME).take(8))
                .put("area", area)
                .put("question", desc)
                .put("word", word)
                .put("he", he)
                .put("where", where)
                .toString() + "\n")
        } catch (e: Exception) {
            // Never let data collection break practice.
        }
    }

    /** She tried to leave a round in the middle and was asked: stayed or left (and how many questions were left). */
    fun exitAsked(stayed: Boolean, left: Int) {
        if (!::app.isInitialized || Store.parentDevice) return
        try {
            roundFile().appendText(JSONObject()
                .put("type", "exit")
                .put("time", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_TIME).take(8))
                .put("area", area)
                .put("question", desc)
                .put("stayed", stayed)
                .put("left", left)
                .toString() + "\n")
        } catch (e: Exception) {
            // Never let data collection break practice.
        }
    }

    /** Shahar changed the reading-aloud speed with - / + (percent of normal after the change). */
    fun speedChosen(percent: Int, dir: String) {
        if (!::app.isInitialized || Store.parentDevice) return
        try {
            roundFile().appendText(JSONObject()
                .put("type", "speed")
                .put("time", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_TIME).take(8))
                .put("area", area)
                .put("question", desc)
                .put("speed", percent)
                .put("dir", dir)
                .toString() + "\n")
        } catch (e: Exception) {
            // Never let data collection break practice.
        }
    }

    /** An option the kid tapped (or the word they typed). */
    fun picked(answer: String) {
        if (firstPickAt == 0L) firstPickAt = System.currentTimeMillis()
        picks += answer
    }

    /** Called by Store when an answer is scored. */
    fun answered(key: String, ok: Boolean, pts: Int, firstQ: Boolean? = null, newText: Boolean? = null) {
        // Parent device = test mode: parents' tries must not enter the kids' stats.
        if (!::app.isInitialized || Store.parentDevice) return
        try {
            val f = roundFile()
            val now = System.currentTimeMillis()
            val toAnswer = (if (firstPickAt > 0) firstPickAt else now) - shownAt
            f.appendText(JSONObject()
                .put("type", "answer")
                .put("time", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_TIME).take(8))
                .put("area", area)
                .put("key", key)
                .put("question", desc)
                .put("ok", ok)
                .put("points", pts)
                .put("seconds", if (shownAt > 0) toAnswer / 1000.0 else JSONObject.NULL)
                .put("picked", JSONArray(picks))
                .put("tapped", JSONArray(taps))
                .apply {
                    if (firstQ != null) put("firstQ", firstQ)
                    if (newText != null) put("newText", newText)
                    // Listening / reading: the speed it was read at, and whether it was her own choice.
                    if (key.startsWith("rt:ls:") || key.startsWith("rt:rd:"))
                        put("speed", rtSpeechPercent()).put("speedOwn", rtLevel(RT_SPEED_OWN_KEY) > 0)
                }
                .toString() + "\n")
        } catch (e: Exception) {
            // Never let data collection break practice.
        }
    }

    /** Ends the current round file, if any, and queues it for upload. */
    fun close(finished: Boolean) {
        if (!::app.isInitialized) return
        try {
            val f = openFile()
            if (!f.exists()) return
            val lines = f.readLines().filter { it.isNotBlank() }.map { JSONObject(it) }
            val header = lines.first()
            val answers = lines.filter { it.optString("type") == "answer" }
            f.appendText(JSONObject()
                .put("type", "end")
                .put("finished", finished)
                .put("answers", answers.size)
                .put("correct", answers.count { it.optBoolean("ok") })
                .put("end", LocalDateTime.now().format(stamp))
                .toString() + "\n")
            val name = "${header.optString("profile", "unknown")}__${header.optString("start")}_${header.optString("area")}.jsonl"
            f.renameTo(File(outDir(), name))
        } catch (e: Exception) {
            openFile().delete()
        }
        desc = ""
    }

    // ----- Screen time: how long each kid spends learning vs. in the house and the shop -----
    // While the app is open the time so far is sent every LIVE_MINUTES (Daniel: to follow her play as it happens),
    // and the rest when it goes to the background. Each such part of a visit is one file per kid,
    // stats/<profile>/<YYYY-MM>/<start>_time.jsonl:
    //   {"type":"visit", profile, start, build, device, continues}   continues = same visit as the file before it
    //   {"type":"time", screen, kind, start, seconds}   one per stay on a screen (kind = learn/house/shop/other)
    //   {"type":"practice", area, start, answers, correct}   only if a round is still running: how it goes so far
    //       (its answers come in the round's own file when it ends; don't count them twice)
    //   {"type":"end", learn, house, shop, other}       total seconds per kind, of this part only

    /** How often the time is sent while the app stays open. */
    const val LIVE_MINUTES = 5L

    private var segScreen = ""
    private var segProfile = ""
    private var segStart = 0L
    private val segs = mutableListOf<Pair<String, JSONObject>>()
    /** Part of this visit was already queued by [liveScreen]. */
    private var continues = false

    fun kindOf(screen: String) = when (screen) {
        "Practice", "Phonics", "Prep", "Science", "Dictation", "Retest" -> "learn"
        "House" -> "house"
        "Shop" -> "shop"
        else -> "other"
    }

    /** The app now shows [name]. Called by the app when the screen changes. */
    fun screen(name: String) {
        endSegment()
        segScreen = name
        segProfile = Store.profile ?: ""
        segStart = System.currentTimeMillis()
    }

    private fun endSegment() {
        if (segStart == 0L || segScreen.isEmpty() || segProfile.isEmpty()) { segStart = 0L; return }
        val secs = (System.currentTimeMillis() - segStart) / 1000
        if (secs >= 1) {
            val at = java.time.Instant.ofEpochMilli(segStart).atZone(java.time.ZoneId.systemDefault()).toLocalDateTime()
            segs += segProfile to JSONObject()
                .put("type", "time")
                .put("screen", segScreen)
                .put("kind", kindOf(segScreen))
                .put("start", at.format(stamp))
                .put("seconds", secs)
        }
        segStart = 0L
    }

    /** The app is still open: queue the time so far for upload and keep counting from now. */
    fun liveScreen() {
        queueTime()
        continues = true
        resumeScreen()
    }

    /** The app went to the background: end the current stay and queue the visit for upload. */
    fun pauseScreen() {
        queueTime()
        continues = false
    }

    /** The round running right now, in short, or null. */
    private fun roundSoFar(profile: String): JSONObject? {
        val f = openFile()
        if (!f.exists()) return null
        val lines = f.readLines().filter { it.isNotBlank() }.map { JSONObject(it) }
        val header = lines.first()
        if (header.optString("profile") != profile) return null
        val answers = lines.filter { it.optString("type") == "answer" }
        return JSONObject().put("type", "practice").put("area", header.optString("area")).put("start", header.optString("start"))
            .put("answers", answers.size).put("correct", answers.count { it.optBoolean("ok") })
    }

    private fun queueTime() {
        if (!::app.isInitialized) return
        try {
            endSegment()
            if (Store.parentDevice) { segs.clear(); return }
            for ((profile, list) in segs.groupBy({ it.first }, { it.second })) {
                val start = list.first().optString("start")
                val sums = linkedMapOf("learn" to 0L, "house" to 0L, "shop" to 0L, "other" to 0L)
                list.forEach { sums[it.optString("kind")] = (sums[it.optString("kind")] ?: 0L) + it.optLong("seconds") }
                val text = buildString {
                    append(JSONObject().put("type", "visit").put("profile", profile).put("start", start)
                        .put("build", Updater.currentBuild(app)).put("device", "${Build.MANUFACTURER} ${Build.MODEL}")
                        .put("continues", continues).toString() + "\n")
                    list.forEach { append(it.toString() + "\n") }
                    roundSoFar(profile)?.let { append(it.toString() + "\n") }
                    append(JSONObject().put("type", "end").apply { sums.forEach { (k, v) -> put(k, v) } }.toString() + "\n")
                }
                // Written under another name first: an upload may be running and must not take half a file.
                val tmp = File(outDir(), "${profile}__${start}_time.tmp")
                tmp.writeText(text)
                tmp.renameTo(File(outDir(), "${profile}__${start}_time.jsonl"))
            }
        } catch (e: Exception) {
            // Never let data collection break the app.
        }
        segs.clear()
    }

    /** The app is back in front: the screen it shows starts a new stay. */
    fun resumeScreen() {
        if (segScreen.isNotEmpty()) {
            segProfile = Store.profile ?: ""
            segStart = System.currentTimeMillis()
        }
    }

    fun outbox(ctx: Context): List<File> =
        File(ctx.filesDir, "stats-out").listFiles { f -> f.name.endsWith(".jsonl") }?.sortedBy { it.name } ?: emptyList()

    fun waiting(ctx: Context) = outbox(ctx).size

    /** shahar__2026-11-21_101500_practice.jsonl -> stats/shahar/2026-11/2026-11-21_101500_practice.jsonl */
    fun remotePath(f: File): String {
        val profile = f.name.substringBefore("__")
        val rest = f.name.substringAfter("__")
        return "stats/$profile/${rest.take(7)}/$rest"
    }
}
