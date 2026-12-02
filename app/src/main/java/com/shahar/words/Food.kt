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

/** [say] is how a friend says it in a sentence ("an apple"). */
data class Food(val id: String, val emoji: String, val en: String, val he: String, val price: Int, val say: String, val staple: Boolean)

val FOODS = listOf(
    Food("pasta", "🍝", "pasta", "פסטה", 30, "pasta", true),
    Food("rice", "🍚", "rice", "אורז", 30, "rice", true),
    Food("bread", "🍞", "bread", "לחם", 26, "bread", true),
    Food("cheese", "🧀", "cheese", "גבינה", 32, "cheese", true),
    Food("eggs", "🥚", "eggs", "ביצים", 28, "eggs", true),
    Food("milk", "🥛", "milk", "חלב", 26, "milk", true),
    Food("apple", "🍎", "apple", "תפוח", 20, "an apple", false),
    Food("banana", "🍌", "banana", "בננה", 20, "a banana", false),
    Food("orange", "🍊", "orange", "תפוז", 20, "an orange", false),
    Food("grapes", "🍇", "grapes", "ענבים", 24, "grapes", false),
    Food("strawberry", "🍓", "strawberries", "תותים", 24, "strawberries", false),
    Food("watermelon", "🍉", "watermelon", "אבטיח", 26, "a watermelon", false),
    Food("pear", "🍐", "pear", "אגס", 20, "a pear", false),
    Food("carrot", "🥕", "carrot", "גזר", 18, "a carrot", false),
    Food("tomato", "🍅", "tomato", "עגבנייה", 18, "a tomato", false),
    Food("cucumber", "🥒", "cucumber", "מלפפון", 18, "a cucumber", false),
    Food("corn", "🌽", "corn", "תירס", 20, "corn", false),
    Food("broccoli", "🥦", "broccoli", "ברוקולי", 22, "broccoli", false),
    Food("potato", "🥔", "potato", "תפוח אדמה", 18, "a potato", false),
    Food("pepper", "🫑", "pepper", "פלפל", 18, "a pepper", false),
)

fun foodOf(id: String): Food? = FOODS.firstOrNull { it.id == id }

/** One friend's meals: when it last ate (ms), how long it has been hungry with the kid around (s), what it wants, and what was bought already. */
data class Meal(val fed: Long, val seen: Int, val want: List<String>, val got: List<String> = emptyList()) {
    val missing: List<String> get() = want.filter { it !in got }
    /** All the food is bought: on its way home to the dining table, not eaten yet. */
    val bought: Boolean get() = want.isNotEmpty() && missing.isEmpty()
    fun toJson(): JSONObject = JSONObject().put("fed", fed).put("seen", seen).put("want", JSONArray(want)).put("got", JSONArray(got))

    companion object {
        fun parse(o: JSONObject): Meal {
            fun list(k: String): List<String> = o.optJSONArray(k)?.let { a -> (0 until a.length()).map { a.getString(it) } } ?: emptyList()
            return Meal(o.optLong("fed", System.currentTimeMillis()), o.optInt("seen", 0), list("want").ifEmpty { newWant() }, list("got"))
        }

        /** Something filling (pasta, rice, bread...) and a fruit or a vegetable. */
        fun newWant(): List<String> = listOf(FOODS.filter { it.staple }.random().id, FOODS.filter { !it.staple }.random().id)

        fun fresh(now: Long = System.currentTimeMillis()) = Meal(now, 0, newWant())
    }
}

/** "pasta and an apple" */
fun foodList(ids: List<String>): String {
    val words = ids.mapNotNull { foodOf(it)?.say }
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

    fun price(ids: List<String>): Int = ids.sumOf { foodOf(it)?.price ?: 0 }

    /** The kid bought one food at the store. Returns the friend that wanted it (and whether it now has all its food), or null. */
    fun buy(foodId: String, firstFor: String?): Pair<Buddy, Boolean>? {
        val food = foodOf(foodId) ?: return null
        val wanting = hungry().filter { foodId in meal(it.id).missing }
        val b = wanting.firstOrNull { it.id == firstFor } ?: wanting.firstOrNull() ?: return null
        if (Store.points < food.price) return null
        val m = meal(b.id)
        val got = m.got + foodId
        val done = m.want.all { it in got }
        Store.points -= food.price
        Store.food[b.id] = m.copy(got = got) // all bought: eaten at home (eaten())
        Store.save()
        return b to done
    }

    /** A friend buys its food alone: double price (points never go below zero). Returns what it bought and the cost. */
    fun buyAlone(id: String, eatNow: Boolean = false): Pair<List<String>, Int> {
        val m = meal(id)
        val items = m.missing
        val cost = price(items) * SELF_FACTOR
        Store.points = maxOf(0, Store.points - cost)
        Store.food[id] = if (eatNow) Meal.fresh() else m.copy(got = m.want)
        Store.save()
        return items to cost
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
                val (items, cost) = buyAlone(b.id, eatNow = true)
                lines += boughtAloneNews(b, items, cost)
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
            Store.food[b.id] = Meal(fed, 0, Meal.newWant())
        }
        Store.save()
    }

    /** Saves the seconds counted on screen (not every second, so the game is not uploaded all the time). */
    fun flush() { Store.save() }

    // ---------- What hungry friends say (English: written and read out loud) ----------

    fun askLine(b: Buddy): String {
        val w = meal(b.id).missing
        val list = foodList(w)
        return listOf(
            "I'm hungry! I want $list. ${foodEmojis(w)}",
            "My tummy is empty! Can we go to the grocery store? 🛒",
            "Let's go shopping! I want $list. ${foodEmojis(w)}",
            "I'm hungry! Please buy me $list. ${foodEmojis(w)}",
        ).random()
    }

    fun angryLine(b: Buddy): String {
        val w = meal(b.id).missing
        val list = foodList(w)
        return listOf(
            "I am SO hungry! 😠 I want $list!",
            "No playing now. I'm too hungry! 😤",
            "Take me to the grocery store, please! 🛒",
            "I'm hungry and I'm angry! I want $list! ${foodEmojis(w)}",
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

    fun boughtAloneLine(items: List<String>, cost: Int): String =
        "I bought ${foodList(items)} by myself. It cost $cost points! Now I'm going home to eat. ${foodEmojis(items)}"

    fun thanksLine(foodId: String, done: Boolean): String {
        val f = foodOf(foodId)?.en ?: "it"
        return if (done) listOf("Thank you! Let's go home and eat! 🏠", "Yes, $f! Thank you! Now let's go home! 🏠").random()
        else listOf("Thank you! I love $f!", "Yes! $f! Thank you!").random()
    }

    fun notWantedLine(foodId: String, b: Buddy?): String {
        val f = foodOf(foodId) ?: return ""
        val want = b?.let { meal(it.id).missing }.orEmpty()
        val name = if (f.say.startsWith("a")) f.say else f.en
        return if (want.isEmpty()) "No, thank you. I'm not hungry now."
        else "No, thank you. That is $name. I want ${foodList(want)}."
    }
}

/** Girl friends (for the Hebrew news line). */
private fun isGirl(b: Buddy): Boolean = b.id.endsWith("_g") || b.id in setOf("boni", "mika", "pitzi", "blocky", "lola", "roni")

/** "מיקה הלכה לבד למכולת וקנתה 🍝🍎 (-22 ⭐)" */
fun boughtAloneNews(b: Buddy, items: List<String>, cost: Int): String =
    if (isGirl(b)) "${b.he} הלכה לבד למכולת וקנתה ${foodEmojis(items)} (‎-$cost ⭐)"
    else "${b.he} הלך לבד למכולת וקנה ${foodEmojis(items)} (‎-$cost ⭐)"
