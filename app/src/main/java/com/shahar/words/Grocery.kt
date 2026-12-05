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
        payFor = null
        said = null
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
        // Counting out loud: "1 banana", "2 bananas"... and when everything is in: off to the register.
        val ready = cartReady()
        Speaker.speak(ascii((if (have <= need) f.say(have) else line) + if (ready) ". $REGISTER" else ""))
        return if (ready) "$line $REGISTER" else line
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
        payFor = null
        said = null
        shopper?.let { HouseCam.cart(it, "[]") }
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

    // ---------- The store you walk into: a cart, food from the shelves, the cashier at the register ----------

    /** The friend standing at the register: the cashier's window (the sum to solve) is open. */
    var payFor by mutableStateOf<String?>(null)
    /** The last thing said in the store, for the shopping list. */
    var said by mutableStateOf<String?>(null)
    const val REGISTER = "Let's go to the register! 🧾"

    /** The cashier says something (in her bubble, and out loud). */
    fun cashier(line: String, cheer: Boolean = false) {
        HouseCam.cashier(line, cheer)
        Speaker.speak(ascii(line))
        said = "🧑‍💼 $line"
    }

    fun refreshCart() = sendCart()

    /** The cashier's window closed: paid, so the shopper takes the bag home; not paid, it waits there. */
    fun closeRegister() {
        payFor = null
        if (basket.isNotEmpty()) close()
    }

    /** What is in the cart, for the 3D cart. */
    private fun sendCart() {
        val id = openFor ?: return
        val list = org.json.JSONArray()
        cart.forEach { (f, n) -> foodOf(f)?.let { list.put(org.json.JSONObject().put("e", it.emoji).put("n", n)) } }
        HouseCam.cart(id, list.toString())
    }

    /** What is still missing from the cart: "2 bananas and 1 bag of pasta". */
    fun missing(): String {
        val b = customer() ?: return ""
        val m = Hunger.meal(b.id)
        val left = m.want.filter { (cart[it] ?: 0) < m.qtyOf(it) }
        return left.mapNotNull { id -> foodOf(id)?.say(m.qtyOf(id) - (cart[id] ?: 0)) }.joinToString(" and ")
    }

    /**
     * From the 3D store: "in" (a friend walked in and took a cart), "take:<food>" (it took one from
     * the shelf), "pay" (it stands at the register), "out" (it walked out).
     */
    fun event(id: String, what: String) {
        val b = buddy(id) ?: return
        val busy = id in alone || id == carrier
        when {
            what == "in" -> {
                if (busy || (openFor != null && openFor != id)) return
                openFor = id
                cart.clear()
                cartFor = null
                misses = 0
                customer()?.let { choose(it.id) }
                sendCart()
                cashier(
                    when {
                        Hunger.shoppers().isEmpty() -> "Hello! Nobody is hungry now. You can look around!"
                        Hunger.hungry().isEmpty() -> "Hello! Welcome! Nobody is hungry yet, but you can buy food for later."
                        else -> "Hello! Welcome to the grocery store! Take a cart and fill it!"
                    },
                )
            }
            what.startsWith("take:") -> {
                if (busy) return
                if (openFor == null) openFor = id
                if (openFor != id) return
                val f = foodOf(what.removePrefix("take:")) ?: return
                val line = add(f)
                said = line
                HouseCam.sayEn(b.id, b.he, line)
                sendCart()
                if (cartReady()) HouseCam.goPay(id)
            }
            what == "pay" -> {
                if (openFor != id) return
                when {
                    cartReady() -> { payFor = id; cashier("Hello! Let's see... How much do we pay? 🧾") }
                    cart.isEmpty() -> cashier("Your cart is empty! Take food from the shelves first. 🛒")
                    else -> cashier("Your cart is not ready yet. You need ${missing()}.")
                }
            }
            what == "out" -> if (openFor == id) close()
        }
    }

    /** The kid pressed "out" on the shopping list: the friend walks out (and the store closes). */
    fun leave() {
        val id = openFor ?: return
        close()
        HouseCam.goOut(id)
    }

    /**
     * The register's sum as small steps: first every "how many × price", then adding up one by one.
     * For Tomer (2nd grade) adding a number that is not round goes in two steps (tens, then ones).
     */
    fun paySteps(m: Meal): List<PayStep> {
        val young = Store.isTomer
        val out = mutableListOf<PayStep>()
        val terms = m.want.map { id ->
            val q = m.qtyOf(id)
            val p = foodOf(id)?.price ?: 0
            if (q > 1) out.add(PayStep("$q × $p", q * p, if (q <= 5) "$p + ".repeat(q - 1) + "$p" else "$q פעמים $p"))
            q * p
        }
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
        if (out.isEmpty()) out.add(PayStep(m.sum, m.total, "זה המחיר של הכול"))
        return out
    }

    fun stop() {
        Hunger.flush()
        openFor = null
        payFor = null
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

/**
 * The shopping list, over the 3D store while your friend shops: what the house wants (tap a food to
 * walk to its shelf), how much of it is in the cart, and buttons for the register and the way out.
 */
@Composable
fun GroceryPanel(shopperId: String, modifier: Modifier = Modifier) {
    val shopper = ownedBuddies().firstOrNull { it.id == shopperId }
    var hebrew by remember { mutableStateOf(false) }
    val customer = Grocery.customer()
    val meal = customer?.let { Hunger.meal(it.id) }
    Column(
        modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Color(0xF2F3FFF0))
            .border(2.dp, Green, RoundedCornerShape(18.dp)).padding(8.dp),
        verticalArrangement = Arrangement.spacedBy(5.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            if (shopper != null) Image(painterResource(shopper.happy), contentDescription = shopper.he, modifier = Modifier.size(30.dp))
            Text("🛒 Shopping list", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Ink, modifier = Modifier.weight(1f))
            if (customer != null) HungerBar(customer.id, Modifier.size(width = 46.dp, height = 7.dp))
            Text("⭐ ${Store.points}", fontSize = 15.sp, fontWeight = FontWeight.Bold, color = Orange)
        }
        if (meal == null) {
            Text("😊 Nobody is hungry now.", fontSize = 15.sp, color = Purple, fontWeight = FontWeight.Bold)
        } else {
            val ask = "We want ${foodList(meal)}."
            Text(
                "🔊 $ask", fontSize = 14.sp, fontWeight = FontWeight.Bold, color = Ink,
                modifier = Modifier.clickable { Speaker.speak(ask) },
            )
            // Each food on the list: tap it and your friend walks to its shelf.
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                meal.want.forEach { id ->
                    val f = foodOf(id) ?: return@forEach
                    val have = Grocery.cart[id] ?: 0
                    val need = meal.qtyOf(id)
                    val done = have >= need
                    Column(
                        Modifier.weight(1f).clip(RoundedCornerShape(12.dp))
                            .background(if (done) Color(0xFFDDF5D5) else Color.White)
                            .border(2.dp, if (done) Green else Orange, RoundedCornerShape(12.dp))
                            .clickable { HouseCam.goShelf(shopperId, id) }.padding(4.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                    ) {
                        Text("${f.emoji} ${f.en}", fontSize = 14.sp, fontWeight = FontWeight.Bold, color = Ink, maxLines = 1)
                        if (hebrew) Text(f.he, fontSize = 12.sp, color = Purple)
                        Text((if (done) "✓ " else "") + "$have / $need", fontSize = 14.sp, color = if (done) Green else Orange, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
        Grocery.said?.let { Text(it, fontSize = 13.sp, color = Purple, fontWeight = FontWeight.Bold, maxLines = 2) }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
            val ready = Grocery.cartReady()
            Text(
                "🧾 לקופה", fontSize = 14.sp, fontWeight = FontWeight.Bold, color = Color.White, textAlign = TextAlign.Center,
                modifier = Modifier.weight(1f).clip(RoundedCornerShape(12.dp)).background(if (ready) Green else Green.copy(alpha = 0.45f))
                    .clickable { HouseCam.goPay(shopperId) }.padding(vertical = 7.dp),
            )
            if (Grocery.cart.isNotEmpty()) Text(
                "🗑️ לרוקן", fontSize = 14.sp, color = Purple, textAlign = TextAlign.Center,
                modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(Color.White)
                    .clickable { Grocery.emptyCart(); Grocery.refreshCart() }.padding(horizontal = 8.dp, vertical = 7.dp),
            )
            Text(
                if (hebrew) "עברית ✓" else "💡 עברית", fontSize = 14.sp, color = Purple, textAlign = TextAlign.Center,
                modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(Color.White)
                    .clickable { hebrew = !hebrew }.padding(horizontal = 8.dp, vertical = 7.dp),
            )
            Text(
                "👋 יציאה", fontSize = 14.sp, color = Purple, textAlign = TextAlign.Center,
                modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(Color.White)
                    .clickable { Grocery.leave() }.padding(horizontal = 8.dp, vertical = 7.dp),
            )
        }
        Text(
            Store.g("הקישי על אוכל במדף (או ברשימה) כדי לשים אותו בעגלה", "הקש על אוכל במדף (או ברשימה) כדי לשים אותו בעגלה"),
            fontSize = 12.sp, color = Ink,
        )
    }
}

/** At the register: the cashier asks how much it all costs; the sum is solved in small steps. */
@Composable
fun RegisterDialog(onClose: () -> Unit) {
    val customer = remember { Grocery.customer() }
    val meal = remember { customer?.let { Hunger.meal(it.id) } }
    if (meal == null) { LaunchedEffect(Unit) { onClose() }; return }
    val steps = remember { Grocery.paySteps(meal) }
    val total = meal.total
    var at by remember { mutableStateOf(0) }
    var typed by remember { mutableStateOf("") }
    var misses by remember { mutableStateOf(0) }
    var line by remember { mutableStateOf<String?>(null) }
    var paid by remember { mutableStateOf(false) }
    var broke by remember { mutableStateOf(false) }
    val cashier = ALL_BUDDIES.firstOrNull { it.id == "sali_g" }
    val done = at >= steps.size
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.fillMaxWidth(0.95f).fillMaxHeight(0.92f).clip(RoundedCornerShape(24.dp)).background(Color(0xFFF3FFF0))
                .border(3.dp, Green, RoundedCornerShape(24.dp)).padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (cashier != null) Image(painterResource(if (paid) cashier.cheer else cashier.happy), contentDescription = "Cashier", modifier = Modifier.size(54.dp))
                Column(Modifier.weight(1f)) {
                    Text("🧾 Cashier", fontSize = 14.sp, color = Purple, fontWeight = FontWeight.Bold)
                    Text(
                        if (paid) "Thank you! Enjoy your meal! 😋" else "How much do we pay?",
                        fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Ink,
                    )
                }
                Text("⭐ ${Store.points}", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Orange)
            }
            Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Color.White).padding(8.dp),
                verticalArrangement = Arrangement.spacedBy(2.dp),
            ) {
                meal.want.forEach { id ->
                    val f = foodOf(id) ?: return@forEach
                    Text("${f.emoji} ${f.say(meal.qtyOf(id))}  ·  ${f.priceText}", fontSize = 15.sp, color = Ink)
                }
                CompositionLocalProviderLtr {
                    Text("${meal.sum} = ${if (done) "$total" else "?"}", fontSize = 21.sp, fontWeight = FontWeight.Bold, color = Purple)
                }
            }
            if (steps.size > 1 && !done) Text("זה תרגיל גדול, אז פותרים אותו בשלבים קטנים 👇", fontSize = 14.sp, color = Ink)
            Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                steps.take(at).forEach { st ->
                    CompositionLocalProviderLtr { Text("✓ ${st.q} = ${st.a}", fontSize = 16.sp, color = Green, fontWeight = FontWeight.Bold) }
                }
            }
            if (!done) {
                val st = steps[at]
                if (steps.size > 1) Text("שלב ${at + 1} מתוך ${steps.size}", fontSize = 13.sp, color = Ink)
                CompositionLocalProviderLtr {
                    Text("${st.q} = ${typed.ifEmpty { "?" }}", fontSize = 28.sp, fontWeight = FontWeight.Bold, color = Ink, textAlign = TextAlign.Center, modifier = Modifier.fillMaxWidth())
                }
                line?.let { Text(it, fontSize = 15.sp, color = Orange, fontWeight = FontWeight.Bold) }
                if (misses >= 2) Text("💡 ${st.hint}", fontSize = 15.sp, color = Blue, fontWeight = FontWeight.Bold)
                if (misses >= 4) Text("התשובה היא ${st.a}. ${Store.g("הקלידי", "הקלד")} אותה ✍️", fontSize = 15.sp, color = Blue)
                Keypad(
                    onDigit = { if (typed.length < 5) typed += it },
                    onBack = { typed = typed.dropLast(1) },
                    onOk = {
                        val n = typed.toIntOrNull() ?: return@Keypad
                        typed = ""
                        if (n == st.a) {
                            at++
                            misses = 0
                            line = if (at < steps.size) "Right! ✓ ${Store.g("עכשיו השלב הבא", "עכשיו השלב הבא")}" else null
                            if (at >= steps.size) {
                                val r = Grocery.pay(total)
                                if (r == "NOPOINTS") broke = true
                                else { paid = true; Grocery.cashier("Yes! $total shekels. Thank you! Enjoy your meal! 😋", true) }
                            }
                        } else {
                            misses++
                            val again = Hunger.tryAgainLine()
                            line = again
                            Speaker.speak(again.replace(Regex("[^\\p{ASCII}]"), "").trim())
                        }
                    },
                    modifier = Modifier.weight(1f),
                )
            } else {
                if (broke) {
                    Text("אין מספיק נקודות 😕 צריך לעבוד עוד קצת", fontSize = 18.sp, color = Orange, fontWeight = FontWeight.Bold, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                } else {
                    Text("💸 −$total ₪", fontSize = 30.sp, fontWeight = FontWeight.Bold, color = Green, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                    Text("נשאר לך ⭐ ${Store.points}", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                }
                androidx.compose.foundation.layout.Spacer(Modifier.weight(1f))
                BigButton(if (broke) "סגירה" else "הביתה לאכול 🏠", Green, onClick = onClose)
            }
        }
    }
}

/** Left-to-right, for a sum like "5 × 4 + 15 = ?" on a Hebrew screen. */
@Composable
fun CompositionLocalProviderLtr(content: @Composable () -> Unit) {
    androidx.compose.runtime.CompositionLocalProvider(
        androidx.compose.ui.platform.LocalLayoutDirection provides androidx.compose.ui.unit.LayoutDirection.Ltr,
        content = content,
    )
}

/** Digits for the register. */
@Composable
fun Keypad(onDigit: (String) -> Unit, onBack: () -> Unit, onOk: () -> Unit, modifier: Modifier = Modifier) {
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
