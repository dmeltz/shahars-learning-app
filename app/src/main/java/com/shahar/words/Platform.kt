package com.shahar.words

import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.speech.tts.TextToSpeech
import android.widget.RemoteViews
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.Worker
import androidx.work.WorkerParameters
import java.time.Duration
import java.time.LocalDateTime
import java.util.Locale
import java.util.concurrent.TimeUnit

/** Reads English words out loud. */
object Speaker {
    private var tts: TextToSpeech? = null
    private var ready = false
    private val main = android.os.Handler(android.os.Looper.getMainLooper())
    private var n = 0

    /** True while something is being read out (the dictation waits for it before "next"). */
    var speaking by androidx.compose.runtime.mutableStateOf(false)
        private set

    private fun finished(id: String?) {
        main.post { if (id == "u$n") speaking = false }
    }

    fun init(ctx: Context) {
        if (tts != null) return
        tts = TextToSpeech(ctx.applicationContext) { status ->
            if (status == TextToSpeech.SUCCESS) {
                tts?.setLanguage(Locale.US)
                tts?.setSpeechRate(NORMAL_RATE)
                tts?.setOnUtteranceProgressListener(object : android.speech.tts.UtteranceProgressListener() {
                    override fun onStart(id: String?) {}
                    override fun onDone(id: String?) = finished(id)
                    @Deprecated("old API") override fun onError(id: String?) = finished(id)
                    override fun onError(id: String?, code: Int) = finished(id)
                    override fun onStop(id: String?, interrupted: Boolean) = finished(id)
                })
                ready = true
            }
        }
    }

    /** Normal speed (single words always use it). */
    const val NORMAL_RATE = 0.85f

    fun speak(text: String) {
        if (!ready) return
        n++
        val id = "u$n"
        speaking = true
        // Sentences and texts are read slower for Shahar, faster as she succeeds (Daniel; rtSpeechRate in Retest.kt).
        val rate = if (text.trim().contains(' ')) rtSpeechRate() else NORMAL_RATE
        tts?.setSpeechRate(rate)
        // Some engines barely change with the rate, so a slow sentence is also read in short pieces with a
        // little pause between them (Daniel didn't hear a difference): longer pauses the slower it is.
        val gap = ((1f - rate / NORMAL_RATE) * 2 * 350).toLong()
        val pieces = if (gap >= 60) slowPieces(text) else listOf(text)
        if (pieces.size <= 1) tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, id)
        else pieces.forEachIndexed { i, piece ->
            val last = i == pieces.size - 1
            tts?.speak(piece, if (i == 0) TextToSpeech.QUEUE_FLUSH else TextToSpeech.QUEUE_ADD, null, if (last) id else "$id-$i")
            if (!last) tts?.playSilentUtterance(gap, TextToSpeech.QUEUE_ADD, "$id-s$i")
        }
        // Never stuck: give "next" back after a while even if the engine never reports the end (longer for long, slow texts).
        main.postDelayed({ if (id == "u$n") speaking = false }, maxOf(8000L, (text.length * 110 / rate).toLong()))
    }

    /** A sentence in pieces of about 2 words (a sentence end or a comma always ends a piece). */
    private fun slowPieces(text: String): List<String> {
        val out = mutableListOf<String>()
        var cur = mutableListOf<String>()
        text.split(Regex("\\s+")).filter { it.isNotEmpty() }.forEach { w ->
            cur.add(w)
            if (cur.size >= 2 || w.last() in ".,!?:;") { out.add(cur.joinToString(" ")); cur = mutableListOf() }
        }
        if (cur.isNotEmpty()) out.add(cur.joinToString(" "))
        return out
    }

    fun shutdown() {
        tts?.shutdown()
        tts = null
        ready = false
    }
}

fun practiceIntent(ctx: Context): PendingIntent {
    val intent = Intent(ctx, MainActivity::class.java)
        .putExtra(MainActivity.EXTRA_PRACTICE, true)
        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
    return PendingIntent.getActivity(
        ctx, 1, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
    )
}

/** Daily reminder to practise. */
object Reminder {
    private const val CHANNEL = "practice"

    fun schedule(ctx: Context) {
        Store.init(ctx)
        val now = LocalDateTime.now()
        var next = now.toLocalDate().atTime(Store.reminderHour, Store.reminderMinute)
        if (!next.isAfter(now)) next = next.plusDays(1)
        val delay = Duration.between(now, next).toMinutes()
        val req = PeriodicWorkRequestBuilder<ReminderWorker>(1, TimeUnit.DAYS)
            .setInitialDelay(delay, TimeUnit.MINUTES)
            .build()
        WorkManager.getInstance(ctx).enqueueUniquePeriodicWork(
            "daily-reminder", ExistingPeriodicWorkPolicy.CANCEL_AND_REENQUEUE, req
        )
    }

    fun show(ctx: Context) {
        if (Build.VERSION.SDK_INT >= 33 &&
            ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) !=
            PackageManager.PERMISSION_GRANTED
        ) return
        val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
        nm.createNotificationChannel(
            NotificationChannel(CHANNEL, "תזכורת לתרגול", NotificationManager.IMPORTANCE_DEFAULT)
        )
        val n = NotificationCompat.Builder(ctx, CHANNEL)
            .setSmallIcon(R.drawable.ic_star)
            .setContentTitle(Store.daysText())
            .setContentText(
                if (Store.prepFirst) "בוא נתאמן למבחן ונאסוף נקודות ⭐"
                else if (Store.scienceLeads) "בואי לתרגל מדעים ולאסוף נקודות 🔬⭐"
                else if (Store.dictationLeads) "בואי להתאמן להכתבה ולאסוף נקודות 📝⭐"
                else if (Store.retestLeads) "בואי להתאמן למבחן החוזר ולאסוף נקודות 📘⭐"
                else Store.g("בואי לתרגל כמה מילים ולאסוף נקודות ⭐", "בוא לתרגל כמה מילים ולאסוף נקודות ⭐")
            )
            .setContentIntent(practiceIntent(ctx))
            .setAutoCancel(true)
            .build()
        nm.notify(1, n)
    }
}

class ReminderWorker(ctx: Context, params: WorkerParameters) : Worker(ctx, params) {
    override fun doWork(): Result {
        Store.init(applicationContext)
        WordsWidget.updateAll(applicationContext)
        if (!Store.practicedToday() && (!Store.hasExam || Store.daysUntilExam() >= 0 || Store.scienceSoon || Store.dictationSoon || Store.retestSoon)) {
            Reminder.show(applicationContext)
        }
        return Result.success()
    }
}

/** Home-screen widget: days left, points, and a tap to practise. */
class WordsWidget : AppWidgetProvider() {
    override fun onUpdate(context: Context, appWidgetManager: AppWidgetManager, appWidgetIds: IntArray) {
        val views = views(context)
        appWidgetIds.forEach { appWidgetManager.updateAppWidget(it, views) }
    }

    companion object {
        fun views(ctx: Context): RemoteViews {
            Store.init(ctx)
            val v = RemoteViews(ctx.packageName, R.layout.widget)
            val sci = Store.scienceLeads
            val dic = Store.dictationLeads
            val rt = Store.retestLeads
            val d = if (sci) Store.scienceDays() else if (dic) Store.dictationDays() else if (rt) Store.retestDays() else Store.daysUntilExam()
            val (num, label) = when {
                dic && d == 0L -> "🍀" to "ההכתבה היום!"
                dic && d == 1L -> "1" to "יום להכתבה"
                dic -> "$d" to "ימים להכתבה"
                rt && d == 0L -> "🍀" to "המבחן החוזר היום!"
                rt && d == 1L -> "1" to "יום למבחן החוזר"
                rt -> "$d" to "ימים למבחן החוזר"
                sci && d == 0L -> "🍀" to "המבחן במדעים היום!"
                sci && d == 1L -> "1" to "יום למבחן במדעים"
                sci -> "$d" to "ימים למבחן במדעים"
                !Store.hasExam -> "${Store.knownCount()}" to Store.g("מילים שאני יודעת", "מילים שאני יודע")
                d < 0 -> "🎉" to "המבחן עבר!"
                d == 0L -> "🍀" to "המבחן היום!"
                d == 1L -> "1" to "יום למבחן"
                else -> "$d" to "ימים למבחן"
            }
            v.setTextViewText(R.id.w_num, num)
            v.setTextViewText(R.id.w_label, label)
            val done = if (Store.practicedToday()) " ✓" else ""
            v.setTextViewText(R.id.w_points, "⭐ ${Store.points}$done")
            val owned = ownedBuddies().ifEmpty { listOf(buddyList()[0]) }
            val slot = (System.currentTimeMillis() / (30 * 60 * 1000L)).toInt()
            val buddy = owned[slot % owned.size]
            v.setImageViewResource(
                R.id.w_boni,
                if (Store.practicedToday()) buddy.cheer else buddy.happy,
            )
            v.setOnClickPendingIntent(R.id.w_root, practiceIntent(ctx))
            return v
        }

        fun updateAll(ctx: Context) {
            val m = AppWidgetManager.getInstance(ctx) ?: return
            val ids = m.getAppWidgetIds(ComponentName(ctx, WordsWidget::class.java))
            if (ids.isNotEmpty()) m.updateAppWidget(ids, views(ctx))
        }
    }
}
