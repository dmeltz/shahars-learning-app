package com.shahar.words

import android.annotation.SuppressLint
import android.os.Handler
import android.os.Looper
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.util.Log
import android.view.ViewGroup
import android.webkit.ConsoleMessage
import android.webkit.WebChromeClient
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.ui.Alignment
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.viewinterop.AndroidView
import org.json.JSONArray
import org.json.JSONObject
import java.time.LocalTime

private const val HOUSE_PAGE = "file:///android_asset/house/index.html"

/**
 * The 3D block house. It is drawn by a small web page bundled inside the app (assets/house),
 * which only ever talks to this screen. All the data (points, items, friends) stays in [Store].
 */
@SuppressLint("SetJavaScriptEnabled")
@Composable
fun House3D(modifier: Modifier, buddyRooms: Map<String, Int>, onBuddyRoom: (String, Int) -> Unit = { _, _ -> }) {
    var ready by remember { mutableStateOf(false) }
    var web by remember { mutableStateOf<WebView?>(null) }
    var error by remember { mutableStateOf<String?>(null) }
    val asleep = remember { LocalTime.now().hour.let { it >= 21 || it < 7 } }

    Box(modifier) {
    AndroidView(
        modifier = Modifier.fillMaxSize(),
        factory = { ctx ->
            WebView(ctx).apply {
                // Without this the WebView measures itself to its page height, which is 0 here,
                // and the house window stays empty.
                layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
                settings.javaScriptEnabled = true
                settings.allowFileAccess = true
                settings.allowContentAccess = false
                settings.domStorageEnabled = true
                // The piano plays its tunes with Web Audio (started by the kid's tap anyway).
                settings.mediaPlaybackRequiresUserGesture = false
                setBackgroundColor(android.graphics.Color.rgb(191, 230, 255))
                isVerticalScrollBarEnabled = false
                isHorizontalScrollBarEnabled = false
                // Only the house page itself is ever shown here.
                webViewClient = object : WebViewClient() {
                    override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                        !request.url.toString().startsWith(HOUSE_PAGE)
                }
                webChromeClient = object : WebChromeClient() {
                    override fun onConsoleMessage(m: ConsoleMessage): Boolean {
                        Log.i("House3D", "${m.messageLevel()} ${m.message()} (${m.lineNumber()})")
                        return true
                    }
                }
                val main = Handler(Looper.getMainLooper())
                val view = this
                addJavascriptInterface(
                    HouseBridge(
                        main = main,
                        layoutId = Store.layout,
                        onReady = { ready = true },
                        onError = { error = it },
                        say = { id, line ->
                            view.evaluateJavascript("window.house && house.say(${JSONObject.quote(id)}, ${JSONObject.quote(line)})", null)
                        },
                        world = worldJson(),
                        onBuddyRoom = onBuddyRoom,
                    ),
                    "Android",
                )
                loadUrl(HOUSE_PAGE)
                web = this
            }
        },
        onRelease = { it.destroy() },
    )
    // If the page could not start, say so (with the reason) instead of showing an empty window.
    LaunchedEffect(Unit) {
        delay(8000)
        if (!ready && error == null) error = "timeout"
    }
    error?.let {
        Text(
            "הבית לא נטען 😕\n$it",
            fontSize = 15.sp, color = Ink, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center,
            modifier = Modifier.align(Alignment.Center).background(Color.White).padding(12.dp),
        )
    }
    }

    // Every time something in the house changes, send the new picture of it to the page.
    LaunchedEffect(ready, web) {
        val w = web ?: return@LaunchedEffect
        if (!ready) return@LaunchedEffect
        snapshotFlow { houseJson(buddyRooms, asleep) }.collect { json ->
            w.evaluateJavascript("window.house && house.setState(${JSONObject.quote(json)})", null)
        }
    }
    // The room / street / other-house buttons under the house turn the camera.
    LaunchedEffect(ready, web) {
        val w = web ?: return@LaunchedEffect
        if (!ready) return@LaunchedEffect
        // Every call goes through (a list, not just the latest, so two calls in a row both reach the page).
        for (call in HouseCam.calls) w.evaluateJavascript("window.house && house.$call", null)
    }
}

fun hex(c: Color): String = String.format("#%06X", c.toArgb() and 0xFFFFFF)

private fun houseJson(buddyRooms: Map<String, Int>, asleep: Boolean): String {
    val o = JSONObject()
    o.put("room", Store.room)
    val walls = JSONArray()
    for (i in ROOMS.indices) {
        val w = WALLS.firstOrNull { it.id == Store.roomWalls[i] } ?: WALLS[0]
        walls.put(hex(w.color))
    }
    o.put("walls", walls)
    o.put("asleep", asleep)
    o.put("sleepLine", Store.g("זזז... כולם ישנים. לחצי על מישהו כדי להעיר", "זזז... כולם ישנים. לחץ על מישהו כדי להעיר"))
    val items = JSONArray()
    Store.items.toMap().forEach { (key, p) ->
        val item = shopItemOf(key) ?: return@forEach
        val it = JSONObject()
            .put("id", key)
            .put("model", item.id)
            .put("room", p.room)
            .put("x", p.x.toDouble())
            .put("y", p.y.toDouble())
            .put("rot", p.rot)
            .put("inRoom", p.inRoom)
        if (!p.gx.isNaN() && !p.gz.isNaN()) it.put("gx", p.gx.toDouble()).put("gz", p.gz.toDouble())
        items.put(it)
    }
    val buddies = JSONArray()
    ownedBuddies().forEach { b ->
        val main = b.id == Store.starter
        buddies.put(
            JSONObject().put("id", b.id).put("main", main).put("room", if (main) Store.room else buddyRooms[b.id] ?: Store.room)
                .put("hunger", Grocery.levels[b.id] ?: 0)
                // Back from practice at the office: the first friend is still at its desk.
                .put("desk", main && Office.backAtDesk),
        )
    }
    // The neighbour's house: their walls, things and friends (h = 1). The page puts them in their house
    // on the street; nothing of theirs can be moved from here.
    Neighbors.house?.let { n ->
        n.walls.forEach { walls.put(wallHex(it)) }
        n.items.forEach { (key, p) ->
            if (!p.inRoom) return@forEach
            val item = shopItemOf(key) ?: return@forEach
            val it = JSONObject().put("id", "o:$key").put("model", item.id).put("h", 1).put("room", p.room)
                .put("x", p.x.toDouble()).put("y", p.y.toDouble()).put("rot", p.rot).put("inRoom", true)
            if (!p.gx.isNaN() && !p.gz.isNaN()) it.put("gx", p.gx.toDouble()).put("gz", p.gz.toDouble())
            items.put(it)
        }
        n.owned().forEach { b ->
            val id = "o:${b.id}"
            buddies.put(JSONObject().put("id", id).put("model", b.id).put("h", 1).put("main", false).put("room", buddyRooms[id] ?: 2))
        }
    }
    o.put("items", items)
    o.put("buddies", buddies)
    return o.toString()
}

/** What the house page can call. A plain public class, so the WebView can always reach its methods. */
class HouseBridge(
    private val main: Handler,
    private val layoutId: String,
    private val onReady: () -> Unit,
    private val onError: (String) -> Unit,
    private val say: (String, String) -> Unit,
    /** Who lives on the street (worked out when the page was made). */
    private val world: String = "",
    /** A friend stands in another room than the app thought (the kid walked it there); -1 = out of the house. */
    private val onBuddyRoom: (String, Int) -> Unit = { _, _ -> },
) {
    @JavascriptInterface
    fun onBuddyRoom(id: String, room: Int) {
        main.post { onBuddyRoom.invoke(id, room) }
    }

    @JavascriptInterface
    fun world(): String = world

    /** Which house template to draw. Asked by the page before it draws anything. */
    @JavascriptInterface
    fun layout(): String = layoutId

    @JavascriptInterface
    fun onReady() {
        main.post { onReady.invoke() }
    }

    @JavascriptInterface
    fun onError(msg: String) {
        main.post { onError.invoke(msg) }
    }

    @JavascriptInterface
    fun onMoved(id: String, gx: Double, gz: Double, rot: Int, room: Int) {
        main.post { Store.move3d(id, gx.toFloat(), gz.toFloat(), rot, room) }
    }

    @JavascriptInterface
    fun onStore(id: String) {
        main.post { Store.place(id, false) }
    }

    @JavascriptInterface
    fun onFocus(room: Int) {
        if (room !in ROOMS.indices) return
        main.post { Store.goToRoom(room) }
    }

    /** A friend got to the grocery store: with the kid (the shop opens), or alone (it buys its own food). */
    @JavascriptInterface
    fun onAtShop(id: String, self: Boolean) {
        main.post { Grocery.arrived(id, self) }
    }

    /** Inside the grocery store: "in", "take:<food>", "pay" (at the register), "out". */
    @JavascriptInterface
    fun onShop(id: String, what: String) {
        main.post { Grocery.event(id, what) }
    }

    /** In a town shop for things: "in", "take:<item>", "pay", "out", "unpaid". */
    @JavascriptInterface
    fun onGoods(id: String, shop: String, what: String) {
        main.post { Shops.event(id, shop, what) }
    }

    /** A friend ate the food at the dining table. */
    @JavascriptInterface
    fun onAte(id: String) {
        main.post { Grocery.ate(id) }
    }

    /** At the office: "boss" / "boss-out" (met the boss coming in / going out), "desk" (sat down at its computer), "left" (got up). */
    @JavascriptInterface
    fun onWork(id: String, what: String) {
        main.post { Office.event(id, what) }
    }

    /** A very hungry friend was asked to do something: it says no. */
    @JavascriptInterface
    fun onHungryNo(id: String) {
        main.post { Grocery.refuse(id) }
    }

    @JavascriptInterface
    fun onTapBuddy(id: String) {
        main.post {
            // The cashier and the other shopper in the grocery store.
            if (id.startsWith("g:")) {
                if (id == "g:cashier") Grocery.cashier(listOf("Hello! Fill your cart and come to me to pay! 🛒", "Fruit, vegetables, bread, milk... we have it all!", "Look at the prices on the shelves! 🏷️").random())
                else say(id, listOf("I'm buying apples! 🍎", "Hello! I love this store! 🛒", "The bananas are very good today! 🍌").random())
                return@post
            }
            // The cashiers of the shops for things (tapping one while shopping walks you to the register).
            if (id.startsWith("s:")) {
                if (Shops.openFor == null) say(id, listOf("Hello! Come in and look around! 🛍️", "Everything here is for your house! 🏠", "Look at the prices! 🏷️").random())
                return@post
            }
            // The boss and the people working at the office.
            if (id.startsWith("w:")) {
                val who = if (id == Office.BOSS) "" else ALL_BUDDIES.firstOrNull { it.id == id.removePrefix("w:") }?.let { "${it.he}: " } ?: ""
                say(id, who + Office.lines(id).random())
                return@post
            }
            val guest = id.startsWith("o:")
            val b = ALL_BUDDIES.firstOrNull { it.id == id.removePrefix("o:").removePrefix("t:") } ?: return@post
            // A hungry friend of yours talks about food (in English).
            // The friend carrying the food home only wants to get there and eat.
            // Your shopper in the store: what is still missing.
            if (!guest && (Grocery.remind(b) || Shops.remind(b))) return@post
            if (!guest && id == Grocery.carrier) { Grocery.speak(b, Hunger.carryLine()); return@post }
            if (!guest && !id.startsWith("t:") && (Grocery.levels[id] ?: 0) > 0) { Grocery.talk(b); return@post }
            val lines = if (id.startsWith("t:")) townLines()
                else Neighbors.house?.takeIf { guest }?.let { visitLines(it) } ?: boniLines()
            say(id, "${b.he}: " + lines.random())
        }
    }
}

fun wallHex(id: String): String = hex((WALLS.firstOrNull { it.id == id } ?: WALLS[0]).color)

/** Requests from the buttons under the house to the 3D page (camera, picking a friend, going to a house). */
object HouseCam {
    val calls = kotlinx.coroutines.channels.Channel<String>(kotlinx.coroutines.channels.Channel.UNLIMITED)
    private fun send(call: String) { calls.trySend(call) }
    /** "street", "h0" (own house), "h1" (the neighbour's), "r2" (a room). */
    fun look(where: String) = send("look(${JSONObject.quote(where)})")
    /** Choose one of your friends and fly to it. */
    fun pick(id: String) = send("pick(${JSONObject.quote(id)})")
    /** The friend you control walks to house h and goes in. */
    fun goTo(h: Int) = send("goTo($h)")
    /** Walk to the grocery store: [id] alone (self), or the friend you control with you (id null). */
    fun goShop(id: String?, self: Boolean) = send("goShop(${if (id == null) "null" else JSONObject.quote(id)}, $self)")
    /** [shopper] carries the food home; the friends in [eaters] (a JSON list) eat it at the table. */
    fun bringHome(shopper: String, eaters: String) = send("bringHome(${JSONObject.quote(shopper)}, $eaters)")
    /** The friend you control (or [id]) walks to work at the office building. */
    fun goWork(id: String? = null) = send("goWork(${if (id == null) "null" else JSONObject.quote(id)})")
    /** The boss says [text] to friend [id]; then "desk" (it goes to sit at its computer), "wait" (it waits: pay day) or "". */
    fun boss(text: String, then: String, id: String) =
        send("bossSays(${JSONObject.quote(text)}, ${JSONObject.quote(then)}, ${JSONObject.quote(id)})")
    fun bossCheer(text: String) = send("bossCheer(${JSONObject.quote(text)})")
    /** After pay day the friend goes on to where it was walking. */
    fun resume(id: String) = send("resume(${JSONObject.quote(id)})")
    /** In the grocery store: what is in [id]'s cart (a JSON list of {e, n}). */
    fun cart(id: String, list: String) = send("cart(${JSONObject.quote(id)}, ${JSONObject.quote(list)})")
    /** The shopper walks to the shelf of [food], to the register, or out of the store. */
    fun goShelf(id: String, food: String) = send("goShelf(${JSONObject.quote(id)}, ${JSONObject.quote(food)})")
    fun goPay(id: String) = send("goPay(${JSONObject.quote(id)})")
    fun goOut(id: String) = send("goOut(${JSONObject.quote(id)})")
    /** The cashier says [text] (English). */
    fun cashier(text: String, cheer: Boolean = false) = send("cashier(${JSONObject.quote(text)}, $cheer)")
    /** Walk into a town shop for things (furniture, decor, toys, garden). */
    fun goStore(key: String) = send("goStore(${JSONObject.quote(key)})")
    fun goodsPay(id: String, key: String) = send("goodsPay(${JSONObject.quote(id)}, ${JSONObject.quote(key)})")
    fun goodsCashier(key: String, text: String, cheer: Boolean = false) =
        send("goodsCashier(${JSONObject.quote(key)}, ${JSONObject.quote(text)}, $cheer)")
    /** A friend says an English line (its name above it). */
    fun sayEn(id: String, name: String, text: String) =
        send("sayEn(${JSONObject.quote(id)}, ${JSONObject.quote(name)}, ${JSONObject.quote(text)})")
}
