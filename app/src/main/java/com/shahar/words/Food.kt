package com.shahar.words

import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.LocalDateTime
import java.time.ZoneId

/*
 * Hunger and the grocery store (🛒 מכולת in the town).
 *
 * Every friend gets hungry a while after its last meal and asks (in English, written and read out
 * loud) for two foods. The kid walks with one of the friends to the grocery store in the town and
 * buys the food with points. A friend left hungry first complains, then won't do what the kid asks,
 * and in the end walks to the store and buys its food by itself, which costs double.
 *
 * Only "awake" hours count (7:00 to 21:00, when the friends are not asleep), so nobody gets hungry
 * at night. Saved in the kid's game ("food" in prefs), so it is synced like everything else.
 */

/**
 * A food in the grocery store. [price] is in shekels (1 ₪ = 1 ⭐) for one [unit] ("kilo of rice") or,
 * when [unit] is empty, for one piece ("banana"). [plural] is for more than one piece.
 */
data class Food(
    val id: String, val emoji: String, val en: String, val plural: String, val he: String,
    val price: Int, val staple: Boolean, val unit: String = "", val unitHe: String = "",
) {
    /** "1 kilo of rice", "5 bananas", "1 banana". */
    fun say(q: Int): String = when {
        unit.isNotEmpty() -> "$q ${if (q == 1) unit else unit.replace(" of", "s of")} $en"
        q == 1 -> "1 $en"
        else -> "$q $plural"
    }

    /** On the shelf: "4 ₪ each" / "15 ₪ a kilo". */
    val priceText: String get() = if (unit.isEmpty()) "$price ₪ each" else "$price ₪ / ${unit.removeSuffix(" of")}"
}

val FOODS = listOf(
    Food("pasta", "🍝", "pasta", "pasta", "פסטה", 16, true, "bag of", "שקית"),
    Food("rice", "🍚", "rice", "rice", "אורז", 15, true, "kilo of", "ק\"ג"),
    Food("bread", "🍞", "bread", "bread", "לחם", 14, true, "loaf of", "כיכר"),
    Food("cheese", "🧀", "cheese", "cheese", "גבינה", 22, true, "pack of", "חבילה"),
    Food("eggs", "🥚", "eggs", "eggs", "ביצים", 20, true, "box of", "תבנית"),
    Food("milk", "🥛", "milk", "milk", "חלב", 12, true, "bottle of", "בקבוק"),
    Food("apple", "🍎", "apple", "apples", "תפוח", 5, false),
    Food("banana", "🍌", "banana", "bananas", "בננה", 4, false),
    Food("orange", "🍊", "orange", "oranges", "תפוז", 5, false),
    Food("pear", "🍐", "pear", "pears", "אגס", 6, false),
    Food("peach", "🍑", "peach", "peaches", "אפרסק", 7, false),
    Food("mango", "🥭", "mango", "mangoes", "מנגו", 9, false),
    Food("kiwi", "🥝", "kiwi", "kiwis", "קיווי", 4, false),
    Food("lemon", "🍋", "lemon", "lemons", "לימון", 3, false),
    Food("avocado", "🥑", "avocado", "avocados", "אבוקדו", 8, false),
    Food("carrot", "🥕", "carrot", "carrots", "גזר", 3, false),
    Food("tomato", "🍅", "tomato", "tomatoes", "עגבנייה", 4, false),
    Food("cucumber", "🥒", "cucumber", "cucumbers", "מלפפון", 3, false),
    Food("potato", "🥔", "potato", "potatoes", "תפוח אדמה", 4, false),
    Food("pepper", "🫑", "pepper", "peppers", "פלפל", 6, false),
    Food("onion", "🧅", "onion", "onions", "בצל", 3, false),
)

fun foodOf(id: String): Food? = FOODS.firstOrNull { it.id == id }

/**
 * One friend's meals: when it last ate (ms), how long it has been hungry with the kid around (s),
 * what it wants ([want], how many of each in [qty]), and whether it was bought (paid at the register).
 */
data class Meal(val fed: Long, val seen: Int, val want: List<String>, val qty: List<Int>, val got: List<String> = emptyList()) {
    val missing: List<String> get() = want.filter { it !in got }
    /** All the food is bought: on its way home to the dining table, not eaten yet. */
    val bought: Boolean get() = want.isNotEmpty() && missing.isEmpty()
    fun qtyOf(id: String): Int = qty.getOrNull(want.indexOf(id)) ?: 1
    /** What the register asks: "5 × 4 + 1 × 15" (a single one of something is just its price). */
    val sum: String get() = want.joinToString(" + ") { id -> val q = qtyOf(id); val p = foodOf(id)?.price ?: 0; if (q == 1) "$p" else "$q × $p" }
    val total: Int get() = want.sumOf { qtyOf(it) * (foodOf(it)?.price ?: 0) }
    /** The order for the 3D page's table: one emoji per food. */
    fun toJson(): JSONObject = JSONObject().put("fed", fed).put("seen", seen).put("want", JSONArray(want)).put("qty", JSONArray(qty)).put("got", JSONArray(got))

    companion object {
        fun parse(o: JSONObject): Meal {
            fun list(k: String): List<String> = o.optJSONArray(k)?.let { a -> (0 until a.length()).map { a.getString(it) } } ?: emptyList()
            val want = list("want")
            val qty = o.optJSONArray("qty")?.let { a -> (0 until a.length()).map { a.getInt(it) } }.orEmpty()
            val fed = o.optLong("fed", System.currentTimeMillis())
            // A list from an older test build (no amounts, or foods no longer in the store): ask again.
            if (want.isEmpty() || qty.size != want.size || want.any { foodOf(it) == null }) return fresh(fed).copy(seen = o.optInt("seen", 0))
            return Meal(fed, o.optInt("seen", 0), want, qty, list("got"))
        }

        /** Something filling (1 kilo of rice, 1 bag of pasta...) and a few of one fruit or vegetable. */
        fun fresh(now: Long = System.currentTimeMillis()): Meal {
            val staple = FOODS.filter { it.staple }.random()
            val fruit = FOODS.filter { !it.staple }.random()
            return Meal(now, 0, listOf(staple.id, fruit.id), listOf(1, (3..7).random()))
        }
    }
}

/** "1 kilo of rice and 5 bananas" */
fun foodList(m: Meal, ids: List<String> = m.want): String {
    val words = ids.mapNotNull { id -> foodOf(id)?.say(m.qtyOf(id)) }
    return when (words.size) {
        0 -> "food"
        1 -> words[0]
        else -> words.dropLast(1).joinToString(", ") + " and " + words.last()
    }
}

fun foodEmojis(ids: List<String>): String = ids.mapNotNull { foodOf(it)?.emoji }.joinToString("")

object Hunger {
    /** Awake hours from a meal until the friend is hungry again (about two meals a day). */
    const val FULL_HOURS = 6L
    /** Awake hours a friend stays hungry while the kid is away, before it buys food alone. */
    const val ALONE_HOURS = 3L
    /** Seconds (with the kid in the house or town) from asking to complaining and not listening. */
    const val ANGRY_SECONDS = 90
    /** ...and to walking to the store alone. */
    const val SELF_SECONDS = 240
    /** Buying alone costs double. */
    const val SELF_FACTOR = 2

    private const val HOUR = 3_600_000L
    private const val WAKE = 7
    private const val SLEEP = 21

    /** Milliseconds of awake time (7:00-21:00 local) between two moments. */
    fun awakeMs(from: Long, to: Long): Long {
        if (to <= from) return 0
        val zone = ZoneId.systemDefault()
        var total = 0L
        var day = Instant.ofEpochMilli(from).atZone(zone).toLocalDate()
        val last = Instant.ofEpochMilli(to).atZone(zone).toLocalDate()
        while (!day.isAfter(last)) {
            val a = LocalDateTime.of(day, java.time.LocalTime.of(WAKE, 0)).atZone(zone).toInstant().toEpochMilli()
            val b = LocalDateTime.of(day, java.time.LocalTime.of(SLEEP, 0)).atZone(zone).toInstant().toEpochMilli()
            val s = maxOf(a, from)
            val e = minOf(b, to)
            if (e > s) total += e - s
            day = day.plusDays(1)
        }
        return total
    }

    fun meal(id: String): Meal = Store.food[id] ?: Meal.fresh()

    /** Awake ms this friend has been hungry (below zero: not hungry yet). */
    fun hungryMs(id: String, now: Long = System.currentTimeMillis()): Long = awakeMs(meal(id).fed, now) - FULL_HOURS * HOUR

    /** 0 fine, 1 hungry (asks), 2 very hungry (complains, won't listen), 3 off to buy food alone. */
    fun level(id: String, now: Long = System.currentTimeMillis()): Int {
        if (Store.hungerOff || !Store.food.containsKey(id) || meal(id).bought || hungryMs(id, now) < 0) return 0
        val seen = meal(id).seen
        return when {
            seen >= SELF_SECONDS -> 3
            seen >= ANGRY_SECONDS -> 2
            else -> 1
        }
    }

    /** Every friend has a meal record; a new friend has just eaten. Returns true if something was added. */
    fun ensure(): Boolean {
        var added = false
        val now = System.currentTimeMillis()
        ownedBuddies().forEach { b ->
            if (!Store.food.containsKey(b.id)) { Store.food[b.id] = Meal.fresh(now); added = true }
        }
        return added
    }

    fun hungry(): List<Buddy> = ownedBuddies().filter { level(it.id) > 0 }

    /** Friends the kid can buy food for: everyone whose next meal is not bought yet (hungry ones first). */
    fun shoppers(): List<Buddy> =
        if (Store.hungerOff) emptyList()
        else ownedBuddies().filter { Store.food.containsKey(it.id) && !meal(it.id).bought }.sortedByDescending { level(it.id) }

    /** The hunger meter: 1 just ate (or the food is on its way to the table) ... 0 hungry. */
    fun fullness(id: String, now: Long = System.currentTimeMillis()): Float {
        val m = Store.food[id] ?: return 1f
        if (m.bought) return 1f
        return (1f - awakeMs(m.fed, now).toFloat() / (FULL_HOURS * HOUR)).coerceIn(0f, 1f)
    }

    /** Paid at the register for [id]'s whole order. False when there are not enough points. */
    fun pay(id: String): Boolean {
        val m = meal(id)
        if (m.bought || Store.points < m.total) return false
        Store.points -= m.total
        Store.food[id] = m.copy(got = m.want) // bought: eaten at home (eaten())
        Store.save()
        return true
    }

    /** A friend buys its food alone: double price (points never go below zero). Returns its order and the cost. */
    fun buyAlone(id: String, eatNow: Boolean = false): Pair<Meal, Int> {
        val m = meal(id)
        val cost = m.total * SELF_FACTOR
        Store.points = maxOf(0, Store.points - cost)
        Store.food[id] = if (eatNow) Meal.fresh() else m.copy(got = m.want)
        Store.save()
        return m to cost
    }

    /**
     * Opening the house: friends that were hungry for a long time while the kid was away already went
     * shopping alone. Returns a line for the screen, or null.
     */
    fun catchUp(): String? {
        if (Store.hungerOff) return null
        val added = ensure()
        val now = System.currentTimeMillis()
        val lines = mutableListOf<String>()
        ownedBuddies().forEach { b ->
            if (meal(b.id).bought) {
                // Bought last time but the kid left before it got to the table: eaten meanwhile.
                Store.food[b.id] = Meal.fresh(now)
                Store.save()
            } else if (hungryMs(b.id, now) >= ALONE_HOURS * HOUR) {
                val (m, cost) = buyAlone(b.id, eatNow = true)
                lines += boughtAloneNews(b, m.want, cost)
            }
        }
        if (added && lines.isEmpty()) Store.save()
        return lines.takeIf { it.isNotEmpty() }?.joinToString(" · ")
    }

    /** Adds the seconds the kid spent with hungry friends. Returns the friends that just reached a new level. */
    fun tick(seconds: Int): List<Pair<Buddy, Int>> {
        val now = System.currentTimeMillis()
        val changed = mutableListOf<Pair<Buddy, Int>>()
        ownedBuddies().forEach { b ->
            val before = level(b.id, now)
            if (before == 0) return@forEach
            val m = meal(b.id)
            Store.food[b.id] = m.copy(seen = m.seen + seconds)
            val after = level(b.id, now)
            if (after != before) changed += b to after
        }
        return changed
    }

    /** The friend ate its food at the table: full again. */
    fun eaten(id: String): Boolean {
        if (!meal(id).bought) return false
        Store.food[id] = Meal.fresh()
        Store.save()
        return true
    }

    /** Parent's test button: every friend is hungry right now (just hungry, not yet going alone). */
    fun makeAllHungry() {
        val now = System.currentTimeMillis()
        ownedBuddies().forEach { b ->
            // Go back in time until there were enough awake hours since the "last meal".
            var fed = now
            while (awakeMs(fed, now) < FULL_HOURS * HOUR + 60_000 && now - fed < 7 * 24 * HOUR) fed -= 15 * 60_000
            Store.food[b.id] = Meal.fresh(fed)
        }
        Store.save()
    }

    /** Saves the seconds counted on screen (not every second, so the game is not uploaded all the time). */
    fun flush() { Store.save() }

    // ---------- What hungry friends say (English: written and read out loud) ----------

    fun askLine(b: Buddy): String {
        val m = meal(b.id)
        val list = foodList(m)
        val e = foodEmojis(m.want)
        return listOf(
            "I'm hungry! I want $list. $e",
            "My tummy is empty! Can we go to the grocery store? 🛒",
            "Let's go shopping! I want $list. $e",
            "I'm hungry! Please buy me $list. $e",
        ).random()
    }

    fun angryLine(b: Buddy): String {
        val m = meal(b.id)
        val list = foodList(m)
        return listOf(
            "I am SO hungry! 😠 I want $list!",
            "No playing now. I'm too hungry! 😤",
            "Take me to the grocery store, please! 🛒",
            "I'm hungry and I'm angry! I want $list! ${foodEmojis(m.want)}",
        ).random()
    }

    fun noLine(): String = listOf(
        "No! I'm hungry! Take me to the grocery store! 😤",
        "No, I don't want to. I'm too hungry! 😠",
        "First food, then play! 🛒",
    ).random()

    fun fullLine(): String = listOf("Yummy! I'm full now. Thank you! 😊", "That was yummy! 😋", "Mmm, delicious! I'm not hungry now! 😊").random()

    fun goHomeLine(): String = "Let's go home and eat! 🏠"

    fun goingAloneLine(): String = "OK, I'm going to the store by myself! 😤🛒"

    fun boughtAloneLine(m: Meal, cost: Int): String =
        "I bought ${foodList(m)} by myself. It cost $cost points! Now I'm going home to eat. ${foodEmojis(m.want)}"

    /** A food went into the cart: "5 bananas!" (when it is all there) or how many so far. */
    fun cartLine(f: Food, have: Int, need: Int): String = when {
        have == need -> "${f.say(need)}. Yes! ✓"
        have < need -> "${f.say(have)}... I want ${f.say(need)}."
        else -> "That's too many! I want ${f.say(need)}."
    }

    fun notWantedLine(f: Food, m: Meal?): String =
        if (m == null) "No, thank you. I'm not hungry now." else "No, thank you. I don't want ${f.plural}. I want ${foodList(m)}."

    fun payQuestion(): String = "How much do we pay?"

    fun paidLine(total: Int): String = listOf("Yes! $total shekels. Thank you! 🏠", "Right! $total shekels. Let's go home and eat! 🏠").random()

    fun tryAgainLine(): String = listOf("Hmm, not quite. Try again! 🤔", "Oops! Let's count again. 🤔").random()
}

/** Girl friends (for the Hebrew news line). */
private fun isGirl(b: Buddy): Boolean = b.id.endsWith("_g") || b.id in setOf("boni", "mika", "pitzi", "blocky", "lola", "roni")

/** "מיקה הלכה לבד למכולת וקנתה 🍝🍎 (-22 ⭐)" */
fun boughtAloneNews(b: Buddy, items: List<String>, cost: Int): String =
    if (isGirl(b)) "${b.he} הלכה לבד למכולת וקנתה ${foodEmojis(items)} (‎-$cost ⭐)"
    else "${b.he} הלך לבד למכולת וקנה ${foodEmojis(items)} (‎-$cost ⭐)"
