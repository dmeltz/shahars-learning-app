package com.shahar.words

import android.annotation.SuppressLint
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.ViewGroup
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import kotlinx.coroutines.delay
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import kotlin.random.Random

/*
 * The street: both kids' houses side by side, and empty lots for what comes later.
 *
 * Stage 1 (now): your house + the other kid's house. Tap a house to walk to it: your own opens your
 * house as before; the other one opens a look-only visit. The other house is read from the sync file
 * in my-practice-data (sync/<kid>.json) each time the street opens. No live updates.
 * Later: the "soon" lots become shops (by category) and "work" buildings (one per subject) where
 * practice earns points. Each is just another lot in [streetLots]; the 3D street (web/house/src/street.js)
 * puts homes on one side of the road and everything else on the other.
 */

private const val PAGE_BASE = "file:///android_asset/house/index.html"
private const val STREET_PAGE = "$PAGE_BASE?mode=street"

fun otherKid(p: String): String = if (p == TOMER) SHAHAR else TOMER
fun kidName(p: String): String = if (p == TOMER) "תומר" else "שחר"
private fun roofOf(p: String): String = if (p == TOMER) "#4A90D9" else "#F27BA8"

/** A building that is not built yet. kind "soon" for now; later "shop" / "work". */
data class FutureLot(val id: String, val title: String, val line: String, val color: String)

val FUTURE_LOTS = listOf(
    FutureLot("shop_furniture", "🛋️ חנות רהיטים", "כאן תהיה חנות רהיטים! בינתיים קונים בחנות שבתפריט 🛍️", "#FFB86B"),
    FutureLot("shop_toys", "🧸 חנות צעצועים", "כאן תהיה חנות צעצועים! 🧸", "#FF8FB1"),
    FutureLot("work_english", "🔤 בית ספר לאנגלית", "כאן יהיה מקום לתרגל אנגלית ולהרוויח נקודות ⭐", "#8EC5FF"),
    FutureLot("work_math", "➗ בית ספר לחשבון", "כאן יהיה מקום לתרגל חשבון ולהרוויח נקודות ⭐", "#9BE29B"),
)

/** Someone's house as saved in their game (read only): template, wall colors, furniture, friends. */
class HouseView(
    val profile: String,
    val layout: String,
    val walls: List<String>,
    val items: Map<String, Placement>,
    val buddies: List<String>,
    val starter: String,
    val room: Int,
) {
    val name: String get() = kidName(profile)
    fun owned(): List<Buddy> = ALL_BUDDIES.filter { buddies.contains(it.id) }

    companion object {
        /** Reads a kid's saved game in the sync format ({key: [type, value]}). Null when there is no house yet. */
        fun parse(profile: String, d: JSONObject): HouseView? {
            fun str(k: String): String? = d.optJSONArray(k)?.takeIf { it.optString(0) == "s" }?.optString(1)
            if (!d.has("items") && !d.has("points") && !d.has("layout")) return null
            return try {
                val defaultWalls = listOf("cream", "cream", "cream", "sky", "cream")
                val walls = defaultWalls.mapIndexed { i, def -> str(if (i == 0) "wall" else "wall$i") ?: def }
                val items = mutableMapOf<String, Placement>()
                val its = JSONObject(str("items") ?: "{}")
                its.keys().forEach { k ->
                    val o = its.getJSONObject(k)
                    items[k] = Placement(
                        o.getDouble("x").toFloat(), o.getDouble("y").toFloat(), o.getBoolean("r"), o.optInt("m", 0),
                        o.optDouble("gx", Double.NaN).toFloat(), o.optDouble("gz", Double.NaN).toFloat(), o.optInt("rot", 0),
                    )
                }
                val gift = d.optJSONArray("gift")?.optBoolean(1) ?: false
                if (!gift) for (id in GIFT_ITEMS) {
                    val item = shopItemOf(id) ?: continue
                    if (!items.containsKey(id)) items[id] = Placement(0.4f, 0.6f, true, item.room)
                }
                val starter = str("starter") ?: if (profile == TOMER) "" else "boni"
                val bl = JSONArray(str("buddies") ?: if (starter.isEmpty()) "[]" else "[\"$starter\"]")
                val buddies = (0 until bl.length()).map { bl.getString(it) }.toMutableList()
                if (starter.isNotEmpty() && !buddies.contains(starter)) buddies.add(0, starter)
                HouseView(
                    profile, str("layout") ?: "classic", walls, items, buddies, starter,
                    (d.optJSONArray("room")?.optInt(1) ?: 0).coerceIn(0, ROOMS.size - 1),
                )
            } catch (e: Exception) {
                Log.w("Street", "bad house for $profile: ${e.message}")
                null
            }
        }
    }
}

/** A visit in progress: whose house, and which room we look at (the visitor's own, never saved). */
class Visit(val house: HouseView) {
    var room by mutableIntStateOf(house.room)
}

/** What the other kid's friends say to a visitor. */
fun visitLines(h: HouseView): List<String> = listOf(
    "היי ${Store.name}! ${Store.g("ברוכה הבאה", "ברוך הבא")} 👋",
    "כיף שבאת לבקר! 🎉",
    "רוצה לראות את כל הבית של ${h.name}? 🏠",
    "${h.name} ${if (h.profile == TOMER) "קנה" else "קנתה"} את כל זה בנקודות מתרגול ⭐",
    "אנחנו גרים כאן אצל ${h.name} 💜",
)

/** The other kid's house, downloaded when the street opens. */
object Neighbors {
    var house by mutableStateOf<HouseView?>(null)
    var loading by mutableStateOf(false)
    var note by mutableStateOf("")
    private var loadedFor: String? = null

    suspend fun load(who: String) {
        if (loadedFor != who) { house = null; loadedFor = who }
        loading = true
        note = "טוען את הבית של ${kidName(who)}... ⏳"
        val p = Sync.peek(who)
        val v = p.data?.let { HouseView.parse(who, it) }
        val name = kidName(who)
        when {
            v != null && p.fromCloud -> {
                house = v
                val at = Instant.ofEpochMilli(p.rev).atZone(ZoneId.systemDefault()).format(DateTimeFormatter.ofPattern("dd.MM HH:mm"))
                note = "הבית של $name עודכן ✓ (נשמר $at)"
            }
            v != null -> {
                house = v
                note = "לא הצלחתי לטעון מהענן (${p.error}). מראה את הבית של $name כפי שהוא במכשיר הזה."
            }
            house != null -> note = "לא הצלחתי לטעון את הבית של $name (${p.error}). מראה את מה שנטען קודם."
            else -> note = if (p.error == null || p.error == "אין עדיין בית בענן")
                "$name עוד לא ${if (who == TOMER) "בנה" else "בנתה"} בית 🏗️"
                else "לא הצלחתי לטעון את הבית של $name (${p.error})"
        }
        loading = false
    }
}

private fun homeLot(p: String, mine: Boolean): JSONObject {
    val o = JSONObject().put("id", p).put("kind", "home").put("title", "הבית של ${kidName(p)}").put("roof", roofOf(p))
    if (mine) {
        o.put("mine", true).put("layout", Store.layout).put("walls", JSONArray(Store.roomWalls.map { wallHex(it) }))
        return o
    }
    val h = Neighbors.house
    if (h == null) {
        o.put("empty", true).put("sub", if (Neighbors.loading) "טוען... ⏳" else "עוד אין בית 🏗️")
        if (Neighbors.loading) o.put("loading", true)
        return o
    }
    o.put("layout", h.layout).put("walls", JSONArray(h.walls.map { wallHex(it) }))
    if (h.starter.isNotEmpty()) o.put("resident", h.starter).put("hello", "בואו לבקר אצל ${h.name}! 👋")
    return o
}

/** Everything on the street, in the order it stands (Shahar's house first on both devices). */
private fun streetJson(): String {
    val me = Store.profile ?: SHAHAR
    val lots = JSONArray()
    for (p in listOf(SHAHAR, TOMER)) lots.put(homeLot(p, p == me))
    FUTURE_LOTS.forEach {
        lots.put(JSONObject().put("id", it.id).put("kind", "soon").put("title", it.title).put("sub", "בקרוב 🚧").put("soon", it.line).put("color", it.color))
    }
    val o = JSONObject().put("lots", lots)
    if (Store.starter.isNotEmpty()) o.put("walker", Store.starter)
    return o.toString()
}

@Composable
fun StreetScreen(onBack: () -> Unit, onHome: () -> Unit, onVisit: () -> Unit) {
    val me = Store.profile ?: SHAHAR
    val other = otherKid(me)
    val otherName = kidName(other)
    LaunchedEffect(other) { Neighbors.load(other) }
    Column(
        Modifier.fillMaxSize().padding(horizontal = 12.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        TopBar("הרחוב שלי", onBack)
        Street3D(
            Modifier.fillMaxWidth().weight(1f).clip(RoundedCornerShape(24.dp)).border(3.dp, Purple, RoundedCornerShape(24.dp)),
            onLot = { id ->
                if (id == me) onHome() else if (id == other && Neighbors.house != null) onVisit()
            },
        )
        Text(
            Neighbors.note.ifEmpty {
                Store.g("הקישי על בית כדי ללכת אליו. החליקי הצידה כדי לטייל ברחוב.", "הקש על בית כדי ללכת אליו. החלק הצידה כדי לטייל ברחוב.")
            },
            fontSize = 14.sp, fontWeight = FontWeight.Bold, maxLines = 2, overflow = TextOverflow.Ellipsis,
            color = if (Neighbors.note.contains("✓")) Green else if (Neighbors.loading) Purple else Ink,
        )
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            BigButton("הבית שלי 🏠", Purple, Modifier.weight(1f), onClick = onHome)
            BigButton("לבקר את $otherName 👋", Blue, Modifier.weight(1f), enabled = Neighbors.house != null, onClick = onVisit)
        }
    }
}

/** The 3D street, drawn by the same bundled page as the house, in street mode. */
@SuppressLint("SetJavaScriptEnabled")
@Composable
fun Street3D(modifier: Modifier, onLot: (String) -> Unit) {
    var ready by remember { mutableStateOf(false) }
    var web by remember { mutableStateOf<WebView?>(null) }
    var error by remember { mutableStateOf<String?>(null) }
    val lot by rememberUpdatedState(onLot)
    Box(modifier) {
        AndroidView(
            modifier = Modifier.fillMaxSize(),
            factory = { ctx ->
                WebView(ctx).apply {
                    layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
                    settings.javaScriptEnabled = true
                    settings.allowFileAccess = true
                    settings.allowContentAccess = false
                    settings.domStorageEnabled = true
                    setBackgroundColor(android.graphics.Color.rgb(191, 230, 255))
                    isVerticalScrollBarEnabled = false
                    isHorizontalScrollBarEnabled = false
                    webViewClient = object : WebViewClient() {
                        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                            !request.url.toString().startsWith(PAGE_BASE)
                    }
                    webChromeClient = object : WebChromeClient() {
                        override fun onConsoleMessage(m: ConsoleMessage): Boolean {
                            Log.i("Street3D", "${m.messageLevel()} ${m.message()} (${m.lineNumber()})")
                            return true
                        }
                    }
                    addJavascriptInterface(
                        StreetBridge(
                            main = Handler(Looper.getMainLooper()),
                            onReady = { ready = true },
                            onError = { error = it },
                            onLot = { lot(it) },
                        ),
                        "Android",
                    )
                    loadUrl(STREET_PAGE)
                    web = this
                }
            },
            onRelease = { it.destroy() },
        )
        LaunchedEffect(Unit) {
            delay(8000)
            if (!ready && error == null) error = "timeout"
        }
        error?.let {
            Text(
                "הרחוב לא נטען 😕\n$it",
                fontSize = 15.sp, color = Ink, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center,
                modifier = Modifier.align(Alignment.Center).background(Color.White).padding(12.dp),
            )
        }
    }
    LaunchedEffect(ready, web) {
        val w = web ?: return@LaunchedEffect
        if (!ready) return@LaunchedEffect
        snapshotFlow { streetJson() }.collect { json ->
            w.evaluateJavascript("window.street && street.setState(${JSONObject.quote(json)})", null)
        }
    }
}

/** What the street page can call. */
class StreetBridge(
    private val main: Handler,
    private val onReady: () -> Unit,
    private val onError: (String) -> Unit,
    private val onLot: (String) -> Unit,
) {
    @JavascriptInterface
    fun onReady() { main.post { onReady.invoke() } }

    @JavascriptInterface
    fun onError(msg: String) { main.post { onError.invoke(msg) } }

    /** The kid's friend walked up to a building's door. */
    @JavascriptInterface
    fun onLot(id: String) { main.post { onLot.invoke(id) } }
}

/** Visiting the other kid: look and walk around their house, change nothing. Their friends wander from room to room. */
@Composable
fun VisitScreen(onBack: () -> Unit) {
    val h = Neighbors.house
    if (h == null) {
        LaunchedEffect(Unit) { onBack() }
        return
    }
    val visit = remember(h) { Visit(h) }
    val friends = remember(h) { h.owned() }
    val buddyRooms = remember(h) {
        mutableStateMapOf<String, Int>().apply {
            // The first friend waits in the room you come into, to say hello. The others are anywhere.
            friends.forEach { put(it.id, if (it.id == h.starter) visit.room else Random.nextInt(ROOMS.size)) }
        }
    }
    LaunchedEffect(h) {
        while (true) {
            delay(Random.nextLong(8000, 14000))
            val b = friends.randomOrNull() ?: continue
            val from = buddyRooms[b.id] ?: 0
            buddyRooms[b.id] = (from + 1 + Random.nextInt(ROOMS.size - 1)) % ROOMS.size
        }
    }
    Column(
        Modifier.fillMaxSize().padding(horizontal = 12.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        TopBar("ביקור אצל ${h.name}", onBack)
        Row(
            Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            ROOMS.forEachIndexed { i, name ->
                val on = visit.room == i
                Text(
                    name,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    color = if (on) Color.White else Blue,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.clip(RoundedCornerShape(16.dp))
                        .background(if (on) Blue else Color.White)
                        .clickable { visit.room = i }
                        .padding(horizontal = 14.dp, vertical = 10.dp),
                )
            }
        }
        key(h) {
            House3D(
                Modifier.fillMaxWidth().weight(1f).clip(RoundedCornerShape(24.dp)).border(3.dp, Blue, RoundedCornerShape(24.dp)),
                buddyRooms,
                visit = visit,
            )
        }
        val here = friends.filter { buddyRooms[it.id] == visit.room }
        Text(
            if (friends.isEmpty()) "👀 אפשר להסתכל ולהסתובב בבית של ${h.name}, אבל לא להזיז דברים."
            else "👀 אפשר להסתכל, לא להזיז. " + (if (here.isNotEmpty()) "כאן: " + here.joinToString(" · ") { it.he } else "אין כאן אף אחד כרגע, נסו חדר אחר"),
            fontSize = 14.sp, color = Ink, fontWeight = FontWeight.Bold, maxLines = 2, overflow = TextOverflow.Ellipsis,
        )
        BigButton("חזרה לרחוב 🏘️", Purple, onClick = onBack)
    }
}
