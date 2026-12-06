package com.shahar.words

import android.util.Log
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter

/*
 * The street: one world to walk around in. Your house, the other kid's house next to it, and the
 * street in front of them, with a gate from each garden. In your own house you move things; in the
 * other house you can only walk, sit, kick the ball and talk to the friends who live there.
 *
 * The other house is read from its sync file in my-practice-data (sync/<kid>.json) each time the
 * house screen opens. No live updates.
 * Later: the empty lots across the road ([FUTURE_LOTS]) become shops (by category) and "work"
 * buildings (one per subject) where practice earns points.
 */

fun otherKid(p: String): String = if (p == TOMER) SHAHAR else TOMER
fun kidName(p: String): String = if (p == TOMER) "תומר" else "שחר"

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

/** What the other kid's friends say to a visitor. */
fun visitLines(h: HouseView): List<String> = listOf(
    "היי ${Store.name}! ${Store.g("ברוכה הבאה", "ברוך הבא")} 👋",
    "כיף שבאת לבקר! 🎉",
    "רוצה לראות את כל הבית של ${h.name}? 🏠",
    "${h.name} ${if (h.profile == TOMER) "קנה" else "קנתה"} את כל זה בנקודות מתרגול ⭐",
    "אנחנו גרים כאן אצל ${h.name} 💜",
)

/** What people in the town say when you tap them. */
fun townLines(): List<String> = listOf(
    "שלום ${Store.name}! איזה יום יפה 🌞",
    "ראית את האגם בגינה הציבורית? 🦆",
    "בקרוב יפתחו כאן חנויות חדשות 🛍️",
    "בבניין המשרדים עובדים ומקבלים משכורת 💼",
    "זהירות בכביש! מסתכלים לשני הצדדים 🚗",
    "good morning! 👋",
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

/** Who lives on the street, for the 3D page (Android.world()). House 0 is always the kid's own. */
fun worldJson(): String {
    val me = Store.profile ?: SHAHAR
    val houses = JSONArray().put(JSONObject().put("layout", Store.layout).put("name", "הבית של ${kidName(me)}"))
    Neighbors.house?.let { houses.put(JSONObject().put("layout", it.layout).put("name", "הבית של ${it.name}")) }
    val lots = JSONArray()
    FUTURE_LOTS.forEach { lots.put(JSONObject().put("title", it.title).put("sub", "בקרוב 🚧").put("color", it.color)) }
    // The foods on the grocery store's shelves: picture, English name, price tag.
    val foods = JSONArray()
    FOODS.forEach { f -> foods.put(JSONObject().put("id", f.id).put("emoji", f.emoji).put("en", f.en).put("price", f.price).put("tag", f.priceText)) }
    return JSONObject().put("houses", houses).put("lots", lots).put("office", "💼 המשרד של ${kidName(me)}").put("foods", foods).put("shops", shopsJson()).toString()
}
