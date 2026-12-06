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
    )
}

/** The shops for the 3D town (sent with the world). */
fun shopsJson(): JSONArray {
    val out = JSONArray()
    TOWN_SHOPS.forEach { s ->
        val items = JSONArray()
        s.items.mapNotNull { id -> SHOP.firstOrNull { it.id == id } }.forEach { i ->
            items.put(JSONObject().put("id", i.id).put("emoji", i.emoji).put("en", i.en).put("he", i.he).put("price", i.price))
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
    fun items(): List<ShopItem> = cart.mapNotNull { id -> SHOP.firstOrNull { it.id == id } }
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
            SHOP.firstOrNull { it.id == item }?.let { list.put(JSONObject().put("e", it.emoji).put("n", n)) }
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
                val item = SHOP.firstOrNull { it.id == what.removePrefix("take:") } ?: return
                when {
                    cart.size >= MAX -> friendSays(b, "The cart is full! Let's pay at the register. 🧾")
                    total() + item.price > Store.points ->
                        friendSays(b, "We don't have enough points for the ${item.en}. It costs ${item.price} shekels. 😕")
                    else -> {
                        cart.add(item.id)
                        sendCart()
                        val n = cart.count { it == item.id }
                        friendSays(b, (if (n > 1) "Another ${item.en}! " else "I want the ${item.en}! ") + "It costs ${item.price} shekels. ${item.emoji}")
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
        if (!Store.buyAll(bought)) return false
        val names = bought.distinct().joinToString(" and ") { it.en }
        cashier("Thank you! Your new $names ${if (bought.size == 1) "is" else "are"} waiting for you at home! 🏠", true)
        cart.clear()
        sendCart()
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
    val steps = remember(Shops.cart.toList()) { payStepsOf(groups.map { (i, n) -> n to i.price }).ifEmpty { listOf(PayStep("${things.firstOrNull()?.price ?: 0}", total, "זה המחיר")) } }
    var at by remember { mutableIntStateOf(0) }
    var typed by remember { mutableStateOf("") }
    var misses by remember { mutableIntStateOf(0) }
    var line by remember { mutableStateOf<String?>(null) }
    var paid by remember { mutableStateOf(false) }
    var broke by remember { mutableStateOf(false) }
    var paidTotal by remember { mutableIntStateOf(0) }
    val cashier = ALL_BUDDIES.firstOrNull { it.id == shop?.cashier }
    if (things.isEmpty() && !paid) { LaunchedEffect(Unit) { onClose() }; return }
    val done = at >= steps.size
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.fillMaxWidth(0.95f).fillMaxHeight(0.92f).clip(RoundedCornerShape(24.dp)).background(Color(0xFFFFF7FB))
                .border(3.dp, Purple, RoundedCornerShape(24.dp)).padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (cashier != null) Image(painterResource(if (paid) cashier.cheer else cashier.happy), contentDescription = "Cashier", modifier = Modifier.size(54.dp))
                Column(Modifier.weight(1f)) {
                    Text("🧾 ${shop?.title ?: ""}", fontSize = 14.sp, color = Purple, fontWeight = FontWeight.Bold)
                    Text(if (paid) "Thank you! See you again! 😊" else "How much do we pay?", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Ink)
                }
                Text("⭐ ${Store.points}", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Orange)
            }
            if (!paid) Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(Color.White).padding(8.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(2.dp),
            ) {
                groups.forEach { (item, n) ->
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("${item.emoji} ${if (n > 1) "$n × " else ""}${item.en} · ${item.price} ₪", fontSize = 15.sp, color = Ink, modifier = Modifier.weight(1f))
                        // Before solving, a thing can still go back to its stand.
                        if (at == 0 && typed.isEmpty()) Text(
                            "✖ להחזיר", fontSize = 13.sp, color = Purple,
                            modifier = Modifier.clip(RoundedCornerShape(10.dp)).background(Color(0xFFF3F0FF))
                                .clickable { Shops.remove(item.id); misses = 0; line = null }.padding(horizontal = 6.dp, vertical = 3.dp),
                        )
                    }
                }
                val expr = groups.joinToString(" + ") { (i, n) -> if (n > 1) "$n × ${i.price}" else "${i.price}" }
                CompositionLocalProviderLtr {
                    Text("$expr = ${if (done) "$total" else "?"}", fontSize = 21.sp, fontWeight = FontWeight.Bold, color = Purple)
                }
            }
            if (steps.size > 1 && !done) Text("זה תרגיל גדול, אז פותרים אותו בשלבים קטנים 👇", fontSize = 14.sp, color = Ink)
            Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                if (!paid) steps.take(at).forEach { st ->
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
                            line = if (at < steps.size) "Right! ✓ עכשיו השלב הבא" else null
                            if (at >= steps.size) { if (Shops.pay()) { paidTotal = total; paid = true } else broke = true }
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
                    Text("אין מספיק נקודות 😕 ${Store.g("החזירי", "החזר")} משהו או ${Store.g("עבדי", "עבוד")} עוד קצת", fontSize = 18.sp, color = Orange, fontWeight = FontWeight.Bold, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                } else {
                    Text("💸 −$paidTotal ₪", fontSize = 30.sp, fontWeight = FontWeight.Bold, color = Green, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                    Text("החפצים החדשים מחכים לך בבית 🏠", fontSize = 18.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                    Text("נשאר לך ⭐ ${Store.points}", fontSize = 16.sp, color = Ink, modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
                }
                Spacer(Modifier.weight(1f))
                BigButton(if (broke) "סגירה" else "תודה! 👋", Purple, onClick = onClose)
            }
        }
    }
}
