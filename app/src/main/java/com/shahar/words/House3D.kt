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
fun House3D(modifier: Modifier, buddyRooms: Map<String, Int>, visit: Visit? = null) {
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
                        layoutId = visit?.house?.layout ?: Store.layout,
                        visit = visit,
                        onReady = { ready = true },
                        onError = { error = it },
                        say = { id, line ->
                            view.evaluateJavascript("window.house && house.say(${JSONObject.quote(id)}, ${JSONObject.quote(line)})", null)
                        },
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
        snapshotFlow { if (visit != null) visitJson(visit, buddyRooms, asleep) else houseJson(buddyRooms, asleep) }.collect { json ->
            w.evaluateJavascript("window.house && house.setState(${JSONObject.quote(json)})", null)
        }
    }
}

private fun hex(c: Color): String = String.format("#%06X", c.toArgb() and 0xFFFFFF)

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
    o.put("items", itemsJson(Store.items.toMap()))
    val buddies = JSONArray()
    ownedBuddies().forEach { b ->
        val main = b.id == Store.starter
        buddies.put(JSONObject().put("id", b.id).put("main", main).put("room", if (main) Store.room else buddyRooms[b.id] ?: Store.room))
    }
    o.put("buddies", buddies)
    return o.toString()
}

fun wallHex(id: String): String = hex((WALLS.firstOrNull { it.id == id } ?: WALLS[0]).color)

/** The other kid's house, for a visit: their rooms, furniture and friends. All friends wander (none follows the visitor). */
private fun visitJson(v: Visit, buddyRooms: Map<String, Int>, asleep: Boolean): String {
    val h = v.house
    val o = JSONObject()
    o.put("room", v.room)
    o.put("walls", JSONArray(h.walls.map { wallHex(it) }))
    o.put("asleep", asleep)
    o.put("sleepLine", Store.g("זזז... כולם ישנים אצל ${h.name}. לחצי על מישהו כדי להעיר", "זזז... כולם ישנים אצל ${h.name}. לחץ על מישהו כדי להעיר"))
    o.put("items", itemsJson(h.items))
    val buddies = JSONArray()
    h.owned().forEach { b -> buddies.put(JSONObject().put("id", b.id).put("main", false).put("room", buddyRooms[b.id] ?: v.room)) }
    o.put("buddies", buddies)
    return o.toString()
}

private fun itemsJson(all: Map<String, Placement>): JSONArray {
    val items = JSONArray()
    all.forEach { (key, p) ->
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
    return items
}

/** What the house page can call. A plain public class, so the WebView can always reach its methods. */
class HouseBridge(
    private val main: Handler,
    private val layoutId: String,
    /** Set while visiting the other kid: nothing in their house can be changed from here. */
    private val visit: Visit? = null,
    private val onReady: () -> Unit,
    private val onError: (String) -> Unit,
    private val say: (String, String) -> Unit,
) {
    /** Which house template to draw. Asked by the page before it draws anything. */
    @JavascriptInterface
    fun layout(): String = layoutId

    @JavascriptInterface
    fun visiting(): Boolean = visit != null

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
        if (visit != null) return
        main.post { Store.move3d(id, gx.toFloat(), gz.toFloat(), rot, room) }
    }

    @JavascriptInterface
    fun onStore(id: String) {
        if (visit != null) return
        main.post { Store.place(id, false) }
    }

    @JavascriptInterface
    fun onFocus(room: Int) {
        main.post { if (visit != null) visit.room = room.coerceIn(0, ROOMS.size - 1) else Store.goToRoom(room) }
    }

    @JavascriptInterface
    fun onTapBuddy(id: String) {
        main.post {
            val b = ALL_BUDDIES.firstOrNull { it.id == id } ?: return@post
            say(id, "${b.he}: " + (visit?.let { visitLines(it.house) } ?: boniLines()).random())
        }
    }
}
