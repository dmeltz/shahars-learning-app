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
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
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
import kotlinx.coroutines.delay

/**
 * The house screen's side of hunger: who is hungry right now (sent to the 3D page), what they say,
 * and the grocery store that opens when the kid walks a friend to it.
 */
object Grocery {
    /** Hunger level of each of the kid's friends, for the 3D page (0 fine ... 3 shopping alone). */
    val levels = mutableStateMapOf<String, Int>()
    /** The friend the kid walked to the store: the shop is open while this is set. */
    var openFor by mutableStateOf<String?>(null)
    /** A line for the house screen's status row. */
    var note by mutableStateOf<String?>(null)
        private set
    private var noteAt = 0L
    private fun tell(text: String?) { note = text; noteAt = System.currentTimeMillis() }
    /** Friends on their way to buy alone, and since when (ms), in case the walk never gets there. */
    private val alone = mutableMapOf<String, Long>()
    /** Friends whose food was bought on this visit to the store (they eat it at home). */
    private val basket = mutableSetOf<String>()
    /** Food on its way to the table, and since when (ms), in case it never gets eaten on screen. */
    private val delivering = mutableMapOf<String, Long>()
    private var lastTalk = 0L

    private fun buddy(id: String): Buddy? = ownedBuddies().firstOrNull { it.id == id }

    /** English, out loud (without the emojis) and in the friend's bubble. */
    fun speak(b: Buddy, line: String) {
        HouseCam.sayEn(b.id, b.he, line)
        Speaker.speak(line.replace(Regex("[^\\p{ASCII}]"), "").trim())
        lastTalk = System.currentTimeMillis()
    }

    fun talk(b: Buddy) {
        val lv = levels[b.id] ?: 0
        speak(b, if (lv >= 2) Hunger.angryLine(b) else Hunger.askLine(b))
    }

    fun refuse(id: String) {
        val b = buddy(id) ?: return
        speak(b, if (id in alone) Hunger.goingAloneLine() else Hunger.noLine())
    }

    private fun refresh() {
        val now = System.currentTimeMillis()
        ownedBuddies().forEach { b -> Hunger.level(b.id, now).let { if (levels[b.id] != it) levels[b.id] = it } }
        val mine = ownedBuddies().map { it.id }.toSet()
        levels.keys.filter { it !in mine }.forEach { levels.remove(it) }
    }

    /** The house screen opened: catch up on meals bought while the kid was away. */
    fun start() {
        openFor = null
        alone.clear()
        basket.clear()
        delivering.clear()
        tell(Hunger.catchUp())
        refresh()
        lastTalk = 0L
    }

    /** Called every second while the house screen is open. */
    fun second(elapsed: Int) {
        // While shopping, nobody gets angrier.
        val changed = if (openFor == null) Hunger.tick(1) else emptyList()
        refresh()
        // Saved whenever someone gets angrier, and now and then while someone is hungry (not every second: each save is uploaded).
        if (changed.isNotEmpty() || (elapsed % 120 == 0 && levels.values.any { it > 0 })) Hunger.flush()
        val now = System.currentTimeMillis()
        if (note != null && now - noteAt > 12_000) note = null
        for ((b, lv) in changed) {
            when (lv) {
                2 -> speak(b, Hunger.angryLine(b))
                3 -> goAlone(b)
            }
        }
        // A friend that should be walking to the store alone (also after the screen was opened again).
        ownedBuddies().filter { (levels[it.id] ?: 0) >= 3 && it.id !in alone && openFor != it.id }.forEach { goAlone(it) }
        // A walk that never got there (no way to the store): buy anyway.
        alone.entries.filter { now - it.value > 75_000 }.map { it.key }.forEach { arrived(it, true) }
        // Food that never got to the table on screen: eaten anyway.
        delivering.entries.filter { now - it.value > 150_000 }.map { it.key }.forEach { ate(it) }
        // Now and then a hungry friend reminds you (the very hungry ones more often).
        if (openFor == null) {
            val hungry = ownedBuddies().filter { (levels[it.id] ?: 0) in 1..2 }
            val angry = hungry.any { (levels[it.id] ?: 0) == 2 }
            val gap = if (lastTalk == 0L) 2_000L else if (angry) 20_000L else 30_000L
            if (hungry.isNotEmpty() && now - lastTalk > gap) talk(hungry.random())
        }
    }

    private fun goAlone(b: Buddy) {
        alone[b.id] = System.currentTimeMillis()
        speak(b, Hunger.goingAloneLine())
        HouseCam.goShop(b.id, true)
    }

    /** A friend reached the store (from the 3D page). */
    fun arrived(id: String, self: Boolean) {
        val b = buddy(id) ?: return
        if (self) {
            alone.remove(id)
            if (Hunger.level(id) == 0) return
            val (items, cost) = Hunger.buyAlone(id)
            refresh()
            speak(b, Hunger.boughtAloneLine(items, cost))
            tell(boughtAloneNews(b, items, cost))
            bringHome(b.id, listOf(b.id))
        } else if (id !in alone) {
            openFor = id
        }
    }

    /** The kid tapped a food in the store. */
    fun pick(food: Food): String {
        val shopper = openFor?.let { buddy(it) }
        val wanted = Hunger.hungry().any { food.id in Hunger.meal(it.id).missing }
        if (!wanted) {
            return Hunger.notWantedLine(food.id, Hunger.hungry().firstOrNull { it.id == openFor } ?: Hunger.hungry().firstOrNull())
        }
        if (Store.points < food.price) return "NOPOINTS"
        val (b, done) = Hunger.buy(food.id, openFor) ?: return ""
        if (done) basket += b.id
        refresh()
        val line = Hunger.thanksLine(food.id, done)
        Speaker.speak("${food.en}. ${line.replace(Regex("[^\\p{ASCII}]"), "").trim()}")
        HouseCam.sayEn(b.id, b.he, line)
        if (done && shopper != null && b.id != shopper.id) HouseCam.sayEn(shopper.id, shopper.he, "${b.he} is happy now! 😊")
        return line
    }

    /** The kid left the store: the shopper takes the bag home, and everyone whose food is in it eats at the table. */
    fun close() {
        val shopper = openFor
        openFor = null
        val eaters = basket.toList()
        basket.clear()
        if (eaters.isEmpty() || shopper == null) return
        buddy(shopper)?.let { speak(it, Hunger.goHomeLine()) }
        bringHome(shopper, eaters)
    }

    private fun bringHome(shopper: String, eaters: List<String>) {
        val list = org.json.JSONArray()
        val now = System.currentTimeMillis()
        eaters.forEach { id ->
            val food = org.json.JSONArray()
            Hunger.meal(id).want.forEach { f -> foodOf(f)?.let { food.put(it.emoji) } }
            list.put(org.json.JSONObject().put("id", id).put("food", food))
            delivering[id] = now
        }
        HouseCam.bringHome(shopper, list.toString())
    }

    /** A friend finished eating at the table (from the 3D page). */
    fun ate(id: String) {
        delivering.remove(id)
        if (!Hunger.eaten(id)) return
        refresh()
        buddy(id)?.let { speak(it, Hunger.fullLine()) }
    }

    fun stop() {
        Hunger.flush()
        openFor = null
        alone.clear()
    }
}

/** Runs hunger while the house screen is open. */
@Composable
fun HungerClock() {
    DisposableEffect(Store.profile) {
        Grocery.start()
        onDispose {
            Grocery.stop()
            while (HouseCam.calls.tryReceive().isSuccess) { /* nothing left for a page that is gone */ }
        }
    }
    LaunchedEffect(Store.profile) {
        var n = 0
        while (true) {
            delay(1000)
            n++
            Grocery.second(n)
        }
    }
}

/** The grocery store: what the hungry friends want, and the shelves (English names, tap to hear). */
@Composable
fun GroceryDialog(shopperId: String, onClose: () -> Unit) {
    val shopper = ownedBuddies().firstOrNull { it.id == shopperId }
    var line by remember { mutableStateOf<String?>(null) }
    var hebrew by remember { mutableStateOf(false) }
    val hungry = Hunger.hungry()
    LaunchedEffect(shopperId) {
        val first = if (hungry.isEmpty()) "Hello! Nobody is hungry now. Come back later!"
        else "Welcome to the grocery store! What do we need?"
        line = first
        Speaker.speak(first)
    }
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.fillMaxWidth(0.94f).fillMaxHeight(0.9f).clip(RoundedCornerShape(24.dp)).background(Color(0xFFF3FFF0))
                .border(3.dp, Green, RoundedCornerShape(24.dp)).padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("🛒 Grocery store", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Ink, modifier = Modifier.weight(1f))
                Text("⭐ ${Store.points}", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Orange)
            }
            // What everyone wants (the one who came first). Tap a line to hear it again.
            val order = hungry.sortedBy { if (it.id == shopperId) 0 else 1 }
            if (order.isEmpty()) {
                Text("😊 Nobody is hungry now.", fontSize = 17.sp, color = Purple, fontWeight = FontWeight.Bold)
            }
            order.forEach { b ->
                val m = Hunger.meal(b.id)
                val ask = "I want ${foodList(m.missing)}."
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White)
                        .clickable { Speaker.speak(ask) }.padding(6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    Image(painterResource(b.happy), contentDescription = b.he, modifier = Modifier.size(40.dp).clip(CircleShape))
                    Column(Modifier.weight(1f)) {
                        Text(b.he, fontSize = 13.sp, color = Purple)
                        Text("🔊 $ask", fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Ink)
                    }
                    Text(m.want.joinToString(" ") { (foodOf(it)?.emoji ?: "") + if (it in m.got) "✓" else "" }, fontSize = 18.sp)
                }
            }
            line?.let {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    if (shopper != null) Image(painterResource(shopper.cheer), contentDescription = shopper.he, modifier = Modifier.size(34.dp))
                    Text(it, fontSize = 16.sp, color = Ink, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                }
            }
            LazyVerticalGrid(
                columns = GridCells.Fixed(3),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.weight(1f),
            ) {
                items(FOODS) { f ->
                    Column(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color.White)
                            .border(2.dp, Green.copy(alpha = 0.35f), RoundedCornerShape(16.dp))
                            .clickable {
                                val r = Grocery.pick(f)
                                line = when (r) {
                                    "NOPOINTS" -> "אין מספיק נקודות 😕 צריך לתרגל עוד קצת"
                                    "" -> line
                                    else -> r
                                }
                                if (r.startsWith("No, thank you")) Speaker.speak("${f.en}. ${r.replace(Regex("[^\\p{ASCII}]"), "")}")
                                else if (r == "NOPOINTS") Speaker.speak(f.en)
                            }
                            .padding(6.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                    ) {
                        Text(f.emoji, fontSize = 34.sp)
                        Text(f.en, fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Ink, textAlign = TextAlign.Center)
                        if (hebrew) Text(f.he, fontSize = 13.sp, color = Purple)
                        Text("⭐ ${f.price}", fontSize = 13.sp, color = Orange, fontWeight = FontWeight.Bold)
                    }
                }
                item(span = { GridItemSpan(maxLineSpan) }) {
                    Text(
                        if (hebrew) "להסתיר עברית" else "💡 עזרה בעברית",
                        fontSize = 15.sp, color = Purple, textAlign = TextAlign.Center,
                        modifier = Modifier.fillMaxWidth().clickable { hebrew = !hebrew }.padding(8.dp),
                    )
                }
            }
            BigButton(Store.g("יציאה מהמכולת 👋", "יציאה מהמכולת 👋"), Green, onClick = onClose)
        }
    }
}
