package com.shahar.words

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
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
import kotlin.math.roundToInt
import org.json.JSONArray
import org.json.JSONObject

/** A shop in the town for things for the house. [cashier] is the model of the person at the register. */
data class TownShop(val key: String, val title: String, val en: String, val color: String, val cashier: String, val items: List<String>)

/** The four shops (every shop item is sold in one of them; anything not listed goes to the decor shop). */
val TOWN_SHOPS: List<TownShop> = run {
    val furniture = listOf("bed", "nightstand", "table", "chair", "sofa", "sofa_corner", "loveseat", "armchair", "beanbag", "coffee", "bathtub", "sink", "toilet", "soap", "toothbrush", "lotion", "sponge")
    val toys = listOf("teddy", "books", "guitar", "game", "unicorn", "puzzle", "ball", "goal", "hoop", "duck", "tv", "piano", "candy", "cupcake", "cake", "pizza", "watermelon")
    val garden = listOf("tree", "flower", "tulips", "mushroom", "butterfly", "bee", "bunny", "fountain", "cat", "dog")
    val listed = (furniture + toys + garden).toSet()
    val decor = SHOP.map { it.id }.filter { it !in listed }
    listOf(
        TownShop("furniture", "🛋️ רהיטים", "Furniture store", "#FFB86B", "manager_b", furniture),
        TownShop("decor", "🖼️ עיצוב לבית", "Home decor", "#C8B6FF", "dancer_b", decor),
        TownShop("toys", "🧸 צעצועים ופינוקים", "Toy store", "#FF8FB1", "wizard_b", toys),
        TownShop("garden", "🌻 גינה וחיות", "Garden & pets", "#9BE38F", "ginga_g", garden),
        // The house shop: its "things" are the house templates (and decor also sells wall paint).
        TownShop("homes", "🏡 חנות בתים", "House shop", "#8EC5FF", "teacher_g", emptyList()),
    )
}

/**
 * Something sold in a town shop: a thing for the house ("sofa"), wall paint ("paint:pink") or a
 * house ("layout:villa"). [terms] is how its price is worked out at the register: (how many, price).
 */
data class Ware(
    val id: String, val emoji: String, val en: String, val he: String, val price: Int,
    val terms: List<Pair<Int, Int>>, val once: Boolean = false, val how: String = "",
)

private val LAYOUT_EN = mapOf("classic" to "classic house", "long" to "long house", "corner" to "corner house", "courtyard" to "courtyard house", "villa" to "villa")
private val PAINT_EN = mapOf("pink" to "pink paint", "sky" to "light blue paint", "mint" to "mint paint", "lavender" to "purple paint", "cream" to "cream paint")

fun wareOf(id: String): Ware? = when {
    id.startsWith("layout:") -> Store.layouts().firstOrNull { it.id == id.removePrefix("layout:") }?.let { l ->
        // A house costs its rooms and its garden: 4 rooms × (round price) + the garden.
        val room = ((l.price * 0.6 / 4) / 50).roundToInt() * 50
        val garden = l.price - 4 * room
        Ware(id, "🏠", LAYOUT_EN[l.id] ?: l.id, l.he, l.price, if (l.price > 0) listOf(4 to room, 1 to garden) else listOf(1 to 0), once = true,
            how = if (l.price > 0) "4 rooms × $room ₪ + garden $garden ₪" else "")
    }
    id.startsWith("paint:") -> WALLS.firstOrNull { it.id == id.removePrefix("paint:") }?.let { w ->
        Ware(id, "🎨", PAINT_EN[w.id] ?: "${w.id} paint", "צבע ${w.he}", w.price, listOf(1 to w.price), once = true)
    }
    else -> SHOP.firstOrNull { it.id == id }?.let { Ware(it.id, it.emoji, it.en, it.he, it.price, listOf(1 to it.price)) }
}

/** Already ours (a house we bought, a free house, a paint we have): not sold again. */
fun owned(w: Ware): Boolean = when {
    w.id.startsWith("layout:") -> Store.layouts().firstOrNull { it.id == w.id.removePrefix("layout:") }?.let { Store.ownsLayout(it) } ?: false
    w.id.startsWith("paint:") -> Store.walls.contains(w.id.removePrefix("paint:"))
    else -> false
}

/** What each shop sells, by id. */
fun waresOf(s: TownShop): List<String> = when (s.key) {
    "homes" -> Store.layouts().map { "layout:${it.id}" }
    "decor" -> s.items + WALLS.filter { it.price > 0 }.map { "paint:${it.id}" }
    else -> s.items
}

/** The shops for the 3D town (sent with the world). */
fun shopsJson(): JSONArray {
    val out = JSONArray()
    TOWN_SHOPS.forEach { s ->
        val items = JSONArray()
        waresOf(s).mapNotNull { wareOf(it) }.forEach { w ->
            val o = JSONObject().put("id", w.id).put("emoji", w.emoji).put("en", w.en).put("he", w.he).put("price", w.price)
            if (w.once && owned(w)) o.put("tag", "✓ ours")
            if (w.id.startsWith("layout:")) o.put("layout", w.id.removePrefix("layout:"))
            if (w.id.startsWith("paint:")) WALLS.firstOrNull { it.id == w.id.removePrefix("paint:") }?.let { o.put("paint", hex(it.color)) }
            items.put(o)
        }
        out.put(JSONObject().put("key", s.key).put("title", s.title).put("sub", s.en).put("color", s.color).put("cashier", s.cashier).put("items", items))
    }
    return out
}

/**
 * Shopping for things in the town's shops: your friend walks in and takes a cart, you tap things on
 * their stands and they go into the cart (only what you have the points for), and at the register the
 * cashier asks how much it all costs. Paid: the things wait for you at home.
 */
object Shops {
    /** The friend shopping now, and in which shop. */
    var openFor by mutableStateOf<String?>(null)
    var shop by mutableStateOf<String?>(null)
    /** What is in the cart (item ids, in the order they were taken). */
    val cart = mutableStateListOf<String>()
    /** The friend standing at the register: the cashier's window is open. */
    var payFor by mutableStateOf<String?>(null)
    const val MAX = 8

    private fun buddy(id: String): Buddy? = ownedBuddies().firstOrNull { it.id == id }
    private fun ascii(s: String) = s.replace(Regex("[^\\p{ASCII}]"), "").trim()
    fun shopOf(key: String?): TownShop? = TOWN_SHOPS.firstOrNull { it.key == key }
    fun items(): List<Ware> = cart.mapNotNull { wareOf(it) }
    /** A house we already have, tapped in the house shop: asks whether to move there. */
    var moveTo by mutableStateOf<String?>(null)
    fun total(): Int = items().sumOf { it.price }

    /** A line for the status row under the house while shopping. */
    val hint: String?
        get() = if (openFor == null) null else Store.g(
            "🛍️ הקישי על חפץ כדי לשים אותו בעגלה, ועל הקופאי כדי לשלם",
            "🛍️ הקש על חפץ כדי לשים אותו בעגלה, ועל הקופאי כדי לשלם",
        )

    fun cashier(line: String, cheer: Boolean = false) {
        val key = shop ?: return
        HouseCam.goodsCashier(key, line, cheer)
        Speaker.speak(ascii(line))
    }

    private fun friendSays(b: Buddy, line: String) {
        HouseCam.sayEn(b.id, b.he, line)
        Speaker.speak(ascii(line))
    }

    private fun sendCart() {
        val id = openFor ?: return
        val list = JSONArray()
        cart.groupingBy { it }.eachCount().forEach { (item, n) ->
            wareOf(item)?.let { list.put(JSONObject().put("e", it.emoji).put("n", n)) }
        }
        HouseCam.cart(id, list.toString())
    }

    private fun reset() {
        val id = openFor
        openFor = null
        shop = null
        payFor = null
        cart.clear()
        id?.let { HouseCam.cart(it, "[]") }
    }

    /** From the 3D town: "in", "take:<item>", "pay" (at the register), "out", "unpaid" (tried to leave). */
    fun event(id: String, key: String, what: String) {
        val b = buddy(id) ?: return
        when {
            what == "in" -> {
                if (openFor != null && openFor != id) return
                cart.clear()
                payFor = null
                openFor = id
                shop = key
                sendCart()
                val name = shopOf(key)?.en?.lowercase() ?: "store"
                cashier("Hello! Welcome to the $name! What would you like to buy? 🛒")
            }
            what.startsWith("take:") -> {
                if (openFor == null) { openFor = id; shop = key }
                if (openFor != id || shop != key) return
                val item = wareOf(what.removePrefix("take:")) ?: return
                when {
                    item.once && owned(item) && item.id.startsWith("layout:") -> {
                        friendSays(b, "This house is ours! Do you want to move here? 🏠")
                        if (Store.layout != item.id.removePrefix("layout:")) moveTo = item.id.removePrefix("layout:")
                    }
                    item.once && owned(item) -> friendSays(b, "We already have this! ${item.emoji}")
                    item.once && item.id in cart -> friendSays(b, "It's already in our cart! ${item.emoji}")
                    item.id.startsWith("layout:") && cart.any { it.startsWith("layout:") } ->
                        friendSays(b, "We can buy only one house! Let's pay for the house in the cart first. 🏠")
                    cart.size >= MAX -> friendSays(b, "The cart is full! Let's pay at the register. 🧾")
                    total() + item.price > Store.points ->
                        friendSays(b, "We don't have enough points for the ${item.en}. It costs ${item.price} shekels. 😕")
                    else -> {
                        cart.add(item.id)
                        sendCart()
                        val n = cart.count { it == item.id }
                        friendSays(b, (if (n > 1) "Another ${item.en}! " else "I want the ${item.en}! ") + "It costs ${item.price} shekels. ${item.emoji}" +
                            if (item.how.isNotEmpty()) " (${item.how})" else "")
                    }
                }
            }
            what == "pay" -> {
                if (openFor != id) return
                if (cart.isEmpty()) cashier("Your cart is empty! Take something you like first. 🛒")
                else { payFor = id; cashier("Hello! Let's see... How much do we pay? 🧾") }
            }
            what == "unpaid" -> cashier("Wait! You didn't pay! Please come to the register first. 🧾")
            what == "out" -> if (openFor == id) reset()
        }
    }

    /** Tapping your shopper in the shop: what is in the cart. */
    fun remind(b: Buddy): Boolean {
        if (b.id != openFor || payFor != null) return false
        val line = if (cart.isEmpty()) "Let's choose something nice! 🛒"
        else "In our cart: ${items().joinToString(", ") { it.en }}. Let's pay at the register! 🧾"
        friendSays(b, line)
        return true
    }

    /** Take one thing out of the cart (at the register). */
    fun remove(item: String) {
        cart.remove(item)
        sendCart()
        if (cart.isEmpty()) payFor = null
    }

    /** The sum is solved: pay and take the things home. False if there are not enough points. */
    fun pay(): Boolean {
        val bought = items()
        val total = bought.sumOf { it.price }
        if (bought.isEmpty() || Store.points < total) return false
        val names = bought.distinctBy { it.id }.joinToString(" and ") { it.en }
        val house = bought.firstOrNull { it.id.startsWith("layout:") }
        cashier(
            if (house != null) "Congratulations! Welcome to your new ${house.en}! 🏠🎉"
            else "Thank you! Your new $names ${if (bought.size == 1) "is" else "are"} waiting for you at home! 🏠",
            true,
        )
        cart.clear()
        sendCart()
        // Things and paint first; the house last (moving reloads the town).
        bought.filter { !it.id.startsWith("layout:") }.forEach { w ->
            if (w.id.startsWith("paint:")) WALLS.firstOrNull { it.id == w.id.removePrefix("paint:") }?.let { Store.buyWall(it) }
            else SHOP.firstOrNull { it.id == w.id }?.let { Store.buy(it) }
        }
        house?.let { h -> Store.layouts().firstOrNull { it.id == h.id.removePrefix("layout:") }?.let { Store.buyLayout(it) } }
        return true
    }

    fun closeRegister() { payFor = null }

    /** The house screen opened or closed. */
    fun stop() {
        openFor = null
        shop = null
        payFor = null
        cart.clear()
    }
}

/** At a shop's register: what is in the cart (take things out before you start), then the sum in small steps. */
@Composable
fun GoodsRegisterDialog(onClose: () -> Unit) {
    val shop = Shops.shopOf(Shops.shop)
    val things = Shops.items()
    val groups = things.groupBy { it.id }.values.map { it.first() to it.size }
    val total = things.sumOf { it.price }
    val terms = groups.flatMap { (w, n) -> if (n == 1) w.terms else listOf(n to w.price) }
    val steps = remember(Shops.cart.toList()) { payStepsOf(terms).ifEmpty { listOf(PayStep("${things.firstOrNull()?.price ?: 0}", total, "זה המחיר")) } }
    var at by rememberSaveable { mutableIntStateOf(0) }
    var typed by rememberSaveable { mutableStateOf("") }
    var misses by remember { mutableIntStateOf(0) }
    var line by remember { mutableStateOf<String?>(null) }
    var paid by remember { mutableStateOf(false) }
    var broke by remember { mutableStateOf(false) }
    var paidTotal by remember { mutableIntStateOf(0) }
    val cashier = ALL_BUDDIES.firstOrNull { it.id == shop?.cashier }
    if (things.isEmpty() && !paid) { LaunchedEffect(Unit) { onClose() }; return }
    val done = at >= steps.size
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        MathFrame(
            Modifier.fillMaxWidth(0.95f).fillMaxHeight(0.92f).clip(RoundedCornerShape(24.dp)).background(Color(0xFFFFF7FB))
                .border(3.dp, Purple, RoundedCornerShape(24.dp)).padding(12.dp),
            showPad = !done,
            pad = { m ->
                val st = steps[at]
                Keypad(
                    onDigit = { if (typed.length < 5) typed += it },
                    onBack = { typed = typed.dropLast(1) },
                    onOk = {
                        val n = typed.toIntOrNull() ?: return@Keypad
                        typed = ""
                        // The final result straight away is right too (no need for the small steps).
                        if (n == st.a || n == total) {
                            at = if (n == st.a) at + 1 else steps.size
                            misses = 0
                            line = if (at < steps.size) "Right! ✓ עכשיו השלב הבא" else null
                            if (at >= steps.size) { if (Shops.pay()) { paidTotal = total; paid = true } else broke = true }
                        } else {
                            misses++
                            val again = Hunger.tryAgainLine()
                            line = again
                            Speaker.speak(again.replace(Regex("[^\\p{ASCII}]"), "").trim())
                        }
                    },
                    modifier = m,
                )
            },
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (cashier != null) Image(painterResource(if (paid) cashier.cheer else cashier.happy), contentDescription = "Cashier", modifier = Modifier.size(54.dp))
                Column(Modifier.weight(1f)) {
                    Text("🧾 ${shop?.title ?: ""}", fontSize = 14.sp, color = Purple, fontWeight = FontWeight.Bold)
                    Text(if (paid) "Thank you! See you again! 😊" else "How much do we pay?", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Ink)
                }
                Text("💰 ${Store.points} ₪", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Orange)
            }
            if (!paid) Column(
                Modifier.fillMaxWidth().heightIn(max = 170.dp).clip(RoundedCornerShape(14.dp)).background(Color.White).padding(8.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(2.dp),
            ) {
                groups.forEach { (item, n) ->
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("${item.emoji} ${if (n > 1) "$n × " else ""}${item.en} · ${item.price} ₪" + if (item.how.isNotEmpty()) "\n   ${item.how}" else "", fontSize = 15.sp, color = Ink, modifier = Modifier.weight(1f))
                        // Before solving, a thing can still go back to its stand.
                        if (at == 0 && typed.isEmpty()) Text(
                            "✖ להחזיר", fontSize = 13.sp, color = Purple,
                            modifier = Modifier.clip(RoundedCornerShape(10.dp)).background(Color(0xFFF3F0FF))
                                .clickable { Shops.remove(item.id); misses = 0; line = null }.padding(horizontal = 6.dp, vertical = 3.dp),
                        )
                    }
                }
                val expr = terms.joinToString(" + ") { (n, p) -> if (n > 1) "$n × $p" else "$p" }
                CompositionLocalProviderLtr {
                    Text("$expr = ${if (done) "$total" else "?"}", fontSize = 21.sp, fontWeight = FontWeight.Bold, color = Purple)
                }
            }
            if (steps.size > 1 && !done) Text("זה תרגיל גדול, אז פותרים אותו בשלבים קטנים 👇", fontSize = 14.sp, color = Ink)
            Column(Modifier.fillMaxWidth().heightIn(max = 110.dp).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                if (!paid) steps.take(at).forEach { st ->
                    CompositionLocalProviderLtr { Text("✓ ${st.q} = ${st.a}", fontSize = 16.sp, color = Green, fontWeight = FontWeight.Bold) }
                }
            }
            if (!done) {
                val st = steps[at]
                if (steps.size > 1) Text("שלב ${at + 1} מתוך ${steps.size} · אפשר גם לכתוב ישר את התוצאה הסופית", fontSize = 13.sp, color = Ink)
                CompositionLocalProviderLtr {
                    Text("${st.q} = ${typed.ifEmpty { "?" }}", fontSize = 28.sp, fontWeight = FontWeight.Bold, color = Ink, textAlign = TextAlign.Center, modifier = Modifier.fillMaxWidth())
                }
                line?.let { Text(it, fontSize = 15.sp, color = Orange, fontWeight = FontWeight.Bold) }
                if (misses >= 2) Text("💡 ${st.hint}", fontSize = 15.sp, color = Blue, fontWeight = FontWeight.Bold)
                if (misses >= 4) Text("התשובה היא ${st.a}. ${Store.g("הקלידי", "הקלד")} אותה ✍️", fontSize = 15.sp, color = Blue)
                LeaveLink("↩️ לצאת ולשלם אחר כך", onClose)
            } else {
                if (broke) {
                    Text("אין מספיק שקלים 😕 ${Store.g("החזירי", "החזר")} משהו או ${Store.g("עבדי", "עבוד")} עוד קצת", fontSize = 18.sp, color = Orange, fontWeight = FontWeight.Bold, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                } else {
                    Text("💸 −$paidTotal ₪", fontSize = 30.sp, fontWeight = FontWeight.Bold, color = Green, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                    Text(if (Shops.shop == "homes") "ברוכים הבאים לבית החדש! 🏠🎉" else "החפצים החדשים מחכים לך בבית 🏠", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                    Text("נשאר לך ${Store.points} ₪", fontSize = 16.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                }
                Spacer(Modifier.weight(1f))
                BigButton(if (broke) "סגירה" else "תודה! 👋", Purple, onClick = onClose)
            }
        }
    }
}

/** A house we already have, tapped in the house shop: move there? */
@Composable
fun MoveHouseDialog(id: String, onClose: () -> Unit) {
    val l = Store.layouts().firstOrNull { it.id == id } ?: run { LaunchedEffect(Unit) { onClose() }; return }
    androidx.compose.material3.AlertDialog(
        onDismissRequest = onClose,
        title = { Text("לעבור ל${l.he}? 🚚", fontWeight = FontWeight.Bold) },
        text = { Text("החפצים והחברים עוברים איתך", fontSize = 17.sp, color = Ink) },
        confirmButton = {
            androidx.compose.material3.TextButton(onClick = { onClose(); Store.moveToLayout(l.id) }) { Text("כן, לעבור ✓", fontSize = 18.sp, fontWeight = FontWeight.Bold) }
        },
        dismissButton = { androidx.compose.material3.TextButton(onClick = onClose) { Text("לא עכשיו", fontSize = 18.sp) } },
    )
}
