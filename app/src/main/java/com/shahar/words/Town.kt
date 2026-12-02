package com.shahar.words

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.DialogProperties
import kotlinx.coroutines.delay

/** 4:05 */
fun clock(sec: Int): String = "%d:%02d".format(maxOf(0, sec) / 60, maxOf(0, sec) % 60)

/** Minutes, rounded down ("12 דק'"). */
fun minutesText(sec: Int): String = if (sec < 60) "פחות מדקה" else "${sec / 60} דק'"

/**
 * The house, street, town and shop: a clock on top counts down the kid's town time while the app
 * is on screen. When it runs out, a message sends the kid back to practice (each round = 5 more minutes).
 */
@Composable
fun TownFrame(onPractice: () -> Unit, onHome: () -> Unit, content: @Composable () -> Unit) {
    LaunchedEffect(Store.profile) {
        while (true) {
            delay(1000)
            if (Store.foreground && Store.townOpen) Store.tickTown()
        }
    }
    DisposableEffect(Store.profile) { onDispose { Store.flushTown() } }
    Column(Modifier.fillMaxSize()) {
        TownClock()
        Box(Modifier.weight(1f)) { content() }
    }
    if (!Store.townOpen) TimeUpDialog(onPractice, onHome)
}

@Composable
fun TownClock() {
    val left = Store.townSec
    val low = Store.townLimit && left <= 60
    val text = if (Store.townLimit) "⏱️ נשאר בעיירה: ${clock(left)}" else "⏱️ זמן בעיירה ללא הגבלה"
    Row(
        Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)
            .clip(RoundedCornerShape(14.dp))
            .background(if (low) Red else Color(0xFF3FA9F5))
            .padding(horizontal = 14.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
    ) {
        Text(text, fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Color.White)
        Text("היום: ${minutesText(Store.townUsedSec)}", fontSize = 14.sp, color = Color.White)
    }
}

@Composable
fun TimeUpDialog(onPractice: () -> Unit, onHome: () -> Unit) {
    AlertDialog(
        onDismissRequest = onHome,
        properties = DialogProperties(dismissOnClickOutside = false),
        title = { Text("⏰ הזמן בעיירה נגמר!", fontWeight = FontWeight.Bold) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                Boni(BoniMood.HAPPY, 90.dp, buddy = remember { randomBuddy() })
                Text(
                    "כל סדרת תרגילים שמסיימים נותנת עוד 5 דקות בעיירה ובחנויות. " +
                        Store.g("בואי", "בוא") + " נעשה סדרה! 💪",
                    fontSize = 17.sp, textAlign = TextAlign.Center,
                )
            }
        },
        confirmButton = {
            Button(
                onClick = onPractice,
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.buttonColors(containerColor = Pink),
            ) { Text("לתרגול 🎯", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Color.White) }
        },
        dismissButton = {
            Button(
                onClick = onHome,
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.buttonColors(containerColor = Blue),
            ) { Text("לתפריט הראשי", fontSize = 16.sp, color = Color.White) }
        },
    )
}

/** Home screen line under the house and shop buttons. */
@Composable
fun TownTimeLine() {
    val text = when {
        !Store.townLimit -> "⏱️ זמן בעיירה: ללא הגבלה"
        Store.townSec > 0 -> "⏱️ נשאר לך ${clock(Store.townSec)} דקות בעיירה ובחנויות"
        else -> "⏱️ נגמר הזמן בעיירה. סדרת תרגילים = עוד 5 דקות!"
    }
    Text(
        text, fontSize = 16.sp, fontWeight = FontWeight.Bold, color = if (Store.townOpen) Ink else Red,
        textAlign = TextAlign.Center, modifier = Modifier.fillMaxWidth(),
    )
}

/** Parent area: the town clock of the kid on screen. */
@Composable
fun TownSettings() {
    Text("זמן בעיירה של ${Store.name} ⏱️", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Ink)
    Text(
        "כל סדרת תרגילים שמסיימים = 5 דקות בעיירה (הבית, הרחוב והחנות). " +
            "השעון רץ רק כשהאפליקציה פתוחה שם, והזמן שלא נוצל נשמר להמשך.",
        fontSize = 15.sp, color = Ink,
    )
    Text(
        (if (Store.townLimit) "נשאר עכשיו: ${clock(Store.townSec)}" else "ללא הגבלה") +
            "   ·   היום בעיירה: ${minutesText(Store.townUsedSec)}",
        fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Ink,
    )
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        Text("הגבלת זמן בעיירה", fontSize = 17.sp, color = Ink, modifier = Modifier.weight(1f))
        Switch(checked = Store.townLimit, onCheckedChange = { Store.changeTownLimit(it) })
    }
    if (Store.townLimit) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        listOf(5, 15, 30).forEach { m ->
            Button(
                onClick = { Store.addTownMinutes(m) },
                modifier = Modifier.weight(1f),
                shape = RoundedCornerShape(14.dp),
                colors = ButtonDefaults.buttonColors(containerColor = Green),
            ) { Text("+$m דק'", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Color.White) }
        }
    }
}
