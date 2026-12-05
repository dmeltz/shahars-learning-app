package com.shahar.words

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
    /** Who is carrying the food bag home right now (null when nobody). */
    var carrier: String? = null
        private set
    private var lastTalk = 0L
    /** Now (ms), updated every second while the house is open, so the hunger meters move. */
    var clock by mutableStateOf(System.currentTimeMillis())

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
        carrier = null
        tell(Hunger.catchUp())
        refresh()
        lastTalk = 0L
    }

    /** Called every second while the house screen is open. */
    fun second(elapsed: Int) {
        clock = System.currentTimeMillis()
        // Play time: the shared hunger clock moves (not while shopping, and not while the food is on its way).
        val changed = if (openFor == null) Hunger.tick(1) else null
        refresh()
        // Saved when the hunger changes and every 2 minutes (not every second: each save is uploaded).
        if (changed != null || elapsed % 120 == 0) Hunger.flush()
        val now = System.currentTimeMillis()
        if (note != null && now - noteAt > 12_000) note = null
        val friends = ownedBuddies()
        when (changed) {
            1 -> friends.randomOrNull()?.let { speak(it, Hunger.askLine(it)) }
            2 -> friends.randomOrNull()?.let { speak(it, Hunger.angryLine(it)) }
        }
        // Waited too long: one friend (your first) walks to the store alone and buys for everyone.
        if (Hunger.level() >= 3 && alone.isEmpty() && openFor == null) (friends.firstOrNull { it.id == Store.starter } ?: friends.firstOrNull())?.let { goAlone(it) }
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
            val (m, cost) = Hunger.buyAlone(id)
            refresh()
            speak(b, Hunger.boughtAloneLine(m, cost))
            tell(boughtAloneNews(b, m.want, cost))
            bringHome(b.id, ownedBuddies().map { it.id })
        } else if (id !in alone) {
            openFor = id
        }
    }

    // ---------- In the store: a cart for one friend's order, then the register (a sum to solve) ----------

    /** Whose order is in the cart now. */
    var cartFor by mutableStateOf<String?>(null)
    /** How many of each food are in the cart. */
    val cart = mutableStateMapOf<String, Int>()
    /** Wrong answers at the register for this order (after 3, the way to work it out is shown). */
    var misses by mutableStateOf(0)

    /**
     * The friend whose order the cart is for: the one the kid chose, else a hungry one (the shopper
     * first), else the shopper itself (food for later: eating it starts its hunger clock again).
     */
    fun customer(): Buddy? {
        val all = Hunger.shoppers()
        return all.firstOrNull { it.id == openFor } ?: all.firstOrNull()
    }

    fun choose(id: String) {
        if (cartFor == id) return
        cartFor = id
        cart.clear()
        misses = 0
    }

    /** All the food of the order is in the cart, exactly: off to the register. */
    fun cartReady(): Boolean {
        val b = customer() ?: return false
        val m = Hunger.meal(b.id)
        return m.want.all { (cart[it] ?: 0) == m.qtyOf(it) } && cart.keys.all { it in m.want }
    }

    /** The kid tapped a food on the shelf. Returns what the friend says (also read out loud). */
    fun add(f: Food): String {
        val b = customer()
        if (b == null) {
            val line = Hunger.notWantedLine(f, null)
            Speaker.speak("${f.en}. $line")
            return line
        }
        if (cartFor != b.id) choose(b.id)
        val m = Hunger.meal(b.id)
        if (f.id !in m.want) {
            val line = Hunger.notWantedLine(f, m)
            Speaker.speak(ascii("${f.en}. $line"))
            return line
        }
        val need = m.qtyOf(f.id)
        val have = (cart[f.id] ?: 0) + 1
        if (have <= need) cart[f.id] = have
        val line = Hunger.cartLine(f, have, need)
        // Counting out loud: "1 banana", "2 bananas"...
        Speaker.speak(ascii(if (have <= need) f.say(have) else line))
        if (cartReady()) Speaker.speak(Hunger.payQuestion())
        return line
    }

    fun emptyCart() {
        cart.clear()
    }

    /** The answer at the register. Returns what is said, or "NOPOINTS". */
    fun pay(answer: Int): String {
        val b = customer() ?: return ""
        val m = Hunger.meal(b.id)
        if (answer != m.total) {
            misses++
            val line = Hunger.tryAgainLine()
            Speaker.speak(ascii(line))
            return line
        }
        if (!Hunger.pay(b.id)) return "NOPOINTS"
        basket += ownedBuddies().map { it.id }
        cart.clear()
        misses = 0
        cartFor = null
        refresh()
        val line = Hunger.paidLine(m.total)
        Speaker.speak(ascii(line))
        HouseCam.sayEn(b.id, b.he, line)
        return line
    }

    private fun ascii(s: String) = s.replace(Regex("[^\\p{ASCII}]"), "").trim()

    /** The kid left the store: the shopper takes the bag home, and everyone whose food is in it eats at the table. */
    fun close() {
        val shopper = openFor
        openFor = null
        cart.clear()
        cartFor = null
        misses = 0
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
        carrier = shopper
        HouseCam.bringHome(shopper, list.toString())
    }

    /** A friend finished eating at the table (from the 3D page). */
    fun ate(id: String) {
        val mine = delivering.remove(id) != null
        if (delivering.isEmpty()) carrier = null
        val first = Hunger.eaten(id)
        refresh()
        if (first || mine) buddy(id)?.let { speak(it, Hunger.fullLine()) }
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

/** The grocery store: what the hungry friends want, the shelves (English, tap to put one in the cart), and the register. */
@Composable
fun GroceryDialog(shopperId: String, onClose: () -> Unit) {
    val shopper = ownedBuddies().firstOrNull { it.id == shopperId }
    var line by remember { mutableStateOf<String?>(null) }
    var hebrew by remember { mutableStateOf(false) }
    var typed by remember { mutableStateOf("") }
    val hungry = Hunger.shoppers()
    val customer = Grocery.customer()
    val meal = customer?.let { Hunger.meal(it.id) }
    LaunchedEffect(shopperId) {
        val first = when {
            hungry.isEmpty() -> "Hello! Nobody is hungry now. Come back later!"
            Hunger.hungry().isEmpty() -> "Welcome! Nobody is hungry yet, but we can buy food for later."
            else -> "Welcome to the grocery store! Let's fill the cart."
        }
        line = first
        Speaker.speak(first)
    }
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.fillMaxWidth(0.95f).fillMaxHeight(0.92f).clip(RoundedCornerShape(24.dp)).background(Color(0xFFF3FFF0))
                .border(3.dp, Green, RoundedCornerShape(24.dp)).padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("🛒 Grocery store", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = Ink, modifier = Modifier.weight(1f))
                Text("⭐ ${Store.points}", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Orange)
            }
            if (hungry.isEmpty()) {
                Text("😊 Nobody is hungry now.", fontSize = 17.sp, color = Purple, fontWeight = FontWeight.Bold)
            }
            // The order for the whole house (everyone eats together). Tap to hear it again.
            if (meal != null) {
                val ask = "We want ${foodList(meal)}."
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFFFFF4C2))
                        .border(2.dp, Orange, RoundedCornerShape(16.dp))
                        .clickable { Speaker.speak(ask) }.padding(6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    Row(horizontalArrangement = Arrangement.spacedBy((-12).dp)) {
                        hungry.take(4).forEach { b ->
                            Image(painterResource(b.happy), contentDescription = b.he, modifier = Modifier.size(36.dp).clip(CircleShape).background(Color.White))
                        }
                    }
                    Column(Modifier.weight(1f)) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            HungerBar(customer?.id ?: "", Modifier.size(width = 56.dp, height = 8.dp))
                            if (Hunger.level() == 0) Text("not hungry yet", fontSize = 12.sp, color = Green)
                        }
                        Text("🔊 $ask", fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Ink)
                    }
                    Text(
                        meal.want.joinToString("  ") { (foodOf(it)?.emoji ?: "") + " ${Grocery.cart[it] ?: 0}/${meal.qtyOf(it)}" },
                        fontSize = 15.sp, color = Ink,
                    )
                }
            }
            line?.let {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    if (shopper != null) Image(painterResource(shopper.cheer), contentDescription = shopper.he, modifier = Modifier.size(34.dp))
                    Text(it, fontSize = 16.sp, color = Ink, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                }
            }
            if (meal != null && Grocery.cartReady()) {
                // The register: work out how much to pay.
                Column(
                    Modifier.fillMaxWidth().weight(1f).clip(RoundedCornerShape(18.dp)).background(Color.White).padding(10.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(6.dp),
                ) {
                    Text("🧾 How much do we pay?", fontSize = 19.sp, fontWeight = FontWeight.Bold, color = Ink)
                    meal.want.forEach { id ->
                        val f = foodOf(id) ?: return@forEach
                        Text("${f.emoji} ${f.say(meal.qtyOf(id))}  ·  ${f.priceText}", fontSize = 15.sp, color = Ink)
                    }
                    CompositionLocalProviderLtr {
                        Text("${meal.sum} = ${typed.ifEmpty { "?" }}", fontSize = 26.sp, fontWeight = FontWeight.Bold, color = Purple)
                    }
                    if (Grocery.misses >= 3) {
                        val steps = meal.want.filter { meal.qtyOf(it) > 1 }.joinToString(",  ") { id ->
                            val q = meal.qtyOf(id); val p = foodOf(id)?.price ?: 0; "$q × $p = ${q * p}"
                        }
                        Text("💡 $steps", fontSize = 15.sp, color = Orange, fontWeight = FontWeight.Bold)
                    }
                    Keypad(
                        onDigit = { if (typed.length < 4) typed += it },
                        onBack = { typed = typed.dropLast(1) },
                        onOk = {
                            val n = typed.toIntOrNull()
                            if (n != null) {
                                val r = Grocery.pay(n)
                                line = if (r == "NOPOINTS") "אין מספיק נקודות 😕 צריך לתרגל עוד קצת" else r
                                typed = ""
                            }
                        },
                        modifier = Modifier.weight(1f),
                    )
                    Text(
                        "↩️ חזרה למדפים", fontSize = 14.sp, color = Purple,
                        modifier = Modifier.clickable { Grocery.emptyCart(); typed = "" }.padding(4.dp),
                    )
                }
            } else {
                LazyVerticalGrid(
                    columns = GridCells.Fixed(3),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.weight(1f),
                ) {
                    items(FOODS) { f ->
                        val n = Grocery.cart[f.id] ?: 0
                        Column(
                            Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(if (n > 0) Color(0xFFFFF4C2) else Color.White)
                                .border(2.dp, if (n > 0) Orange else Green.copy(alpha = 0.35f), RoundedCornerShape(16.dp))
                                .clickable { line = Grocery.add(f) }
                                .padding(6.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                        ) {
                            Text(f.emoji + if (n > 0) " ×$n" else "", fontSize = 30.sp)
                            Text(f.en, fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Ink, textAlign = TextAlign.Center)
                            if (hebrew) Text(f.he, fontSize = 13.sp, color = Purple)
                            Text(f.priceText, fontSize = 12.sp, color = Orange, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center)
                        }
                    }
                    item(span = { GridItemSpan(maxLineSpan) }) {
                        Row(horizontalArrangement = Arrangement.SpaceEvenly, modifier = Modifier.fillMaxWidth()) {
                            Text(
                                if (hebrew) "להסתיר עברית" else "💡 עזרה בעברית",
                                fontSize = 15.sp, color = Purple, modifier = Modifier.clickable { hebrew = !hebrew }.padding(8.dp),
                            )
                            if (Grocery.cart.isNotEmpty()) Text(
                                "🗑️ לרוקן את העגלה", fontSize = 15.sp, color = Purple,
                                modifier = Modifier.clickable { Grocery.emptyCart() }.padding(8.dp),
                            )
                        }
                    }
                }
            }
            BigButton("יציאה מהמכולת 👋", Green, onClick = onClose)
        }
    }
}

/** Left-to-right, for a sum like "5 × 4 + 15 = ?" on a Hebrew screen. */
@Composable
private fun CompositionLocalProviderLtr(content: @Composable () -> Unit) {
    androidx.compose.runtime.CompositionLocalProvider(
        androidx.compose.ui.platform.LocalLayoutDirection provides androidx.compose.ui.unit.LayoutDirection.Ltr,
        content = content,
    )
}

/** Digits for the register. */
@Composable
private fun Keypad(onDigit: (String) -> Unit, onBack: () -> Unit, onOk: () -> Unit, modifier: Modifier = Modifier) {
    CompositionLocalProviderLtr {
        Column(modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            listOf(listOf("1", "2", "3"), listOf("4", "5", "6"), listOf("7", "8", "9"), listOf("⌫", "0", "✓")).forEach { row ->
                Row(Modifier.fillMaxWidth().weight(1f), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    row.forEach { k ->
                        Box(
                            Modifier.weight(1f).fillMaxHeight().clip(RoundedCornerShape(12.dp))
                                .background(if (k == "✓") Green else if (k == "⌫") Color(0xFFEDE7F6) else Color(0xFFF3F0FF))
                                .clickable { when (k) { "⌫" -> onBack(); "✓" -> onOk(); else -> onDigit(k) } },
                            contentAlignment = Alignment.Center,
                        ) { Text(k, fontSize = 22.sp, fontWeight = FontWeight.Bold, color = if (k == "✓") Color.White else Ink) }
                    }
                }
            }
        }
    }
}

/** How full a friend is: green (just ate), orange, red (hungry). */
@Composable
fun HungerBar(id: String, modifier: Modifier) {
    val f = Hunger.fullness(id, Grocery.clock)
    val color = when {
        f > 0.5f -> Green
        f > 0.2f -> Orange
        else -> Color(0xFFE53935)
    }
    Box(modifier.clip(RoundedCornerShape(50)).background(Color(0xFFE6E0F0))) {
        Box(Modifier.fillMaxHeight().fillMaxWidth(maxOf(0.06f, f)).clip(RoundedCornerShape(50)).background(color))
    }
}
