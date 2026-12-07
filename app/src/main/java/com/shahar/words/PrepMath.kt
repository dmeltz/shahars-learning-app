package com.shahar.words

import kotlin.math.abs
import kotlin.random.Random

/**
 * One multiple-choice question in the test-prep track.
 * [key] is where the app keeps how well he knows it. [mark] is a word to highlight in [body].
 */
data class ChoiceQ(
    val key: String,
    val title: String,
    val body: String,
    val options: List<String>,
    val answer: Int,
    val explain: String,
    val pts: Int = 10,
    val ltr: Boolean = false,
    val mark: String = "",
    val passage: Passage? = null,
)

private fun rnd(from: Int, to: Int) = Random.nextInt(from, to + 1)

/** Four number answers: the right one and close mistakes (off by one, off by ten, ...). */
private fun numChoice(ans: Int, vararg near: Int): Pair<List<String>, Int> {
    val set = linkedSetOf(ans)
    near.filter { it >= 0 && it != ans }.shuffled().forEach { if (set.size < 4) set.add(it) }
    for (d in listOf(1, -1, 10, -10, 2, -2, 5, 11, -9).shuffled()) {
        if (set.size >= 4) break
        if (ans + d >= 0) set.add(ans + d)
    }
    var k = 3
    while (set.size < 4) set.add(ans + k++)
    val opts = set.toList().shuffled()
    return opts.map { it.toString() } to opts.indexOf(ans)
}

/** Shuffles the right answer in with the wrong ones. */
fun shuffleChoice(right: String, wrong: List<String>, maxWrong: Int = 3): Pair<List<String>, Int> {
    val opts = (wrong.distinct().filter { it != right }.take(maxWrong) + right).shuffled()
    return opts to opts.indexOf(right)
}

private fun mathQ(kind: String, title: String, body: String, ans: Int, explain: String, vararg near: Int): ChoiceQ {
    val (opts, idx) = numChoice(ans, *near)
    return ChoiceQ("math:$kind", title, body, opts, idx, explain, ltr = true)
}

/** Explains adding the way the test's answers do: first to the round ten, then the rest. */
private fun addExplain(a: Int, b: Int): String {
    val s = a + b
    if (b < 10) {
        val up = (10 - a % 10) % 10
        return if (up in 1 until b) "קודם משלימים לעשרת:\n$a + $up = ${a + up}\nואז מוסיפים את השאר:\n${a + up} + ${b - up} = $s"
        else "$a + $b = $s"
    }
    val tens = a / 10 * 10 + b / 10 * 10
    return "עשרות:\n${a / 10 * 10} + ${b / 10 * 10} = $tens\nאחדות:\n${a % 10} + ${b % 10} = ${a % 10 + b % 10}\nביחד:\n$tens + ${a % 10 + b % 10} = $s"
}

private fun subExplain(a: Int, b: Int): String {
    val d = a - b
    if (b < 10) {
        val down = a % 10
        return if (down in 1 until b) "קודם יורדים לעשרת:\n$a − $down = ${a - down}\nואז מורידים את השאר:\n${a - down} − ${b - down} = $d"
        else "$a − $b = $d"
    }
    val t = b / 10 * 10
    return "קודם מורידים עשרות:\n$a − $t = ${a - t}\nואז אחדות:\n${a - t} − ${b % 10} = $d"
}

private fun mulExplain(a: Int, b: Int): String {
    // Count in jumps of the easy number (10, 5 or 2) when there is one: 5 × 8 -> 5, 10, 15 ... 40.
    val step = listOf(10, 5, 2).firstOrNull { it == a || it == b }
    if (step != null && a * b / step <= 10) {
        val times = a * b / step
        return "קופצים $times פעמים ב-$step:\n" + (1..times).joinToString(", ") { "${it * step}" } + "\nאז $a × $b = ${a * b}"
    }
    return if (a <= 5) "זה $a פעמים $b:\n" + List(a) { "$b" }.joinToString(" + ") + " = ${a * b}"
    else "$a × $b = ${a * b}\nאפשר גם הפוך:\n$b × $a = ${a * b}"
}

private fun addQ(): ChoiceQ {
    return if (Random.nextBoolean()) {
        val a = rnd(12, 89)
        val b = rnd(3, 9).coerceAtMost(99 - a)
        mathQ("add", "כמה זה?", "$a + $b = ?", a + b, addExplain(a, b), a + b - 10, a + b + 10)
    } else {
        val a = rnd(11, 68)
        val b = rnd(11, 99 - a)
        mathQ("add", "כמה זה?", "$a + $b = ?", a + b, addExplain(a, b), a + b - 10, a + b + 10)
    }
}

private fun subQ(): ChoiceQ {
    return if (Random.nextBoolean()) {
        val a = rnd(21, 99)
        val b = rnd(3, 9)
        mathQ("sub", "כמה זה?", "$a − $b = ?", a - b, subExplain(a, b), a - b + 10, a - b - 10)
    } else {
        val a = rnd(35, 99)
        val b = rnd(11, a - 5)
        mathQ("sub", "כמה זה?", "$a − $b = ?", a - b, subExplain(a, b), a - b + 10, a - b - 10)
    }
}

private fun mulQ(): ChoiceQ {
    val easy = Store.levels["math:mul"] ?: 0
    val a = if (easy < 3) listOf(2, 3, 4, 5, 10).random() else rnd(2, 10)
    val b = rnd(1, 10)
    val (x, y) = if (Random.nextBoolean()) a to b else b to a
    return mathQ("mul", "כמה זה?", "$x × $y = ?", x * y, mulExplain(x, y), x * (y + 1), x * (y - 1), x + y)
}

/** "Smiley" exercises from the test: a blank instead of one of the numbers. */
private fun missingQ(): ChoiceQ {
    val t = "איזה מספר חסר במקום ה-❓"
    return when (rnd(0, 3)) {
        0 -> {
            val a = rnd(12, 70); val m = rnd(3, 29); val c = a + m
            mathQ("miss", t, "$a + ❓ = $c", m, "כמה צריך להוסיף ל-$a כדי להגיע ל-$c?\n$c − $a = $m\nבודקים:\n$a + $m = $c", m + 10, m - 10, c)
        }
        1 -> {
            val b = rnd(3, 25); val c = rnd(10, 60); val a = b + c
            mathQ("miss", t, "❓ − $b = $c", a, "המספר החסר גדול מ-$c ב-$b:\n$c + $b = $a\nבודקים:\n$a − $b = $c", c - b, a + 10, a - 10)
        }
        2 -> {
            val a = listOf(2, 3, 4, 5, 10).random(); val m = rnd(2, 10)
            mathQ("miss", t, "$a × ❓ = ${a * m}", m, "$a כפול כמה זה ${a * m}?\n$a × $m = ${a * m}", m + 1, m - 1, a * m - a)
        }
        else -> {
            val c = rnd(20, 90); val m = rnd(4, c - 5); val a = c - m
            mathQ("miss", t, "$c − ❓ = $a", m, "כמה מורידים מ-$c כדי להגיע ל-$a?\n$c − $m = $a", m + 10, m - 10, c + a)
        }
    }
}

/** Four different digits (0-9): the right one and close ones. */
private fun digitChoice(d: Int): Pair<List<String>, Int> {
    val set = linkedSetOf(d)
    for (x in listOf(d + 1, d - 1, d + 2, d - 2, d + 3, d - 3)) if (set.size < 4 && x in 0..9) set.add(x)
    val opts = set.toList().shuffled()
    return opts.map { "△ = $it" } to opts.indexOf(d)
}

/**
 * Missing-digit puzzles from the Ministry's sample test ("1△ + 1△ = 28"):
 * every △ in the exercise is the same digit.
 */
private fun digitQ(): ChoiceQ {
    val title = "בְּכָל הַמְּקוֹמוֹת שֶׁל △ יֵשׁ אוֹתָהּ סִפְרָה. אֵיזוֹ סִפְרָה?"
    return if (Random.nextBoolean()) {
        val t1 = rnd(1, 3); val t2 = rnd(1, 3); val d = rnd(1, 9)
        val a = 10 * t1 + d; val b = 10 * t2 + d; val s = a + b
        val (opts, idx) = digitChoice(d)
        ChoiceQ("math:digit", title, "$t1△ + $t2△ = $s", opts, idx,
            "מנסים את הספרה $d:\n$a + $b = $s\nנכון! טיפ: האחדות של שני המספרים זהות, אז האחדות של התוצאה ($s) עוזרות למצוא את △.", ltr = true)
    } else {
        val d = rnd(1, 7); val s = 12 * d
        val (opts, idx) = digitChoice(d)
        ChoiceQ("math:digit", "△△ הוא מספר דו־סִפְרָתִי שֶׁבּוֹ אוֹתָהּ סִפְרָה פַּעֲמַיִם (כְּמוֹ 33). אֵיזוֹ סִפְרָה הִיא △?", "△△ + △ = $s", opts, idx,
            "מנסים את הספרה $d:\n$d$d + $d = $s\nנכון! △△ הוא מספר עם אותה ספרה פעמיים, כמו 33 או 55.", ltr = true)
    }
}

/** Inequalities like "30 + 11 > 30 + __". */
private fun compareQ(): ChoiceQ {
    val base = listOf(10, 20, 30, 40, 50).random()
    val b = rnd(5, 30)
    val bigger = Random.nextBoolean()
    val sign = if (bigger) "<" else ">"
    // "<" means the right side must be bigger; ">" means it must be smaller.
    val right = if (bigger) b + rnd(1, 3) else b - rnd(1, 3)
    val wrong = if (bigger) listOf(b, b - 1, b - 2) else listOf(b, b + 1, b + 2)
    val opts = (wrong + right).shuffled()
    // The sign's open mouth always faces the bigger side. (No sign glyphs in the Hebrew text: RTL would mirror them.)
    val explain = if (bigger) "$base + $b = ${base + b}\nהפה הפתוח של הסימן פונה ימינה, אז הצד הימני צריך להיות גדול יותר.\n$base + $right = ${base + right}\nרק ${base + right} גדול מ-${base + b}."
    else "$base + $b = ${base + b}\nהפה הפתוח של הסימן פונה שמאלה, אז הצד הימני צריך להיות קטן יותר.\n$base + $right = ${base + right}\nרק ${base + right} קטן מ-${base + b}."
    return ChoiceQ("math:cmp", "איזה מספר מתאים כדי שהתרגיל יהיה נכון?", "$base + $b $sign $base + ❓", opts.map { "$it" }, opts.indexOf(right), explain, ltr = true)
}

/** Shape puzzles from the test: each shape stands for a number. */
private fun shapesQ(): ChoiceQ {
    val s = rnd(2, 9)
    val t = rnd(3, 15)
    // Two more kinds from the 2025 Ministry test: a third shape added on, and a pair that repeats.
    when (rnd(0, 3)) {
        2 -> {
            val f = rnd(2, 6); val star = rnd(3, 9)
            return mathQ("shape", "כל צורה היא מספר. איזה מספר הוא ⭐?", "🌼 + 🌼 = ${2 * f}\n🌼 + 🌼 + ⭐ = ${2 * f + star}", star,
                "בשורה השנייה יש את אותם 🌼 + 🌼 כמו בראשונה, וזה ${2 * f}. אז:\n${2 * f} + ⭐ = ${2 * f + star}\n⭐ = ${2 * f + star} − ${2 * f} = $star", 2 * f, f, 2 * f + star)
        }
        3 -> {
            val hc = rnd(10, 20); val sun = rnd(2, 5)
            return mathQ("shape", "כל צורה היא מספר. איזה מספר הוא ☀️?", "🏠 + 🚗 = $hc\n☀️ + ☀️ + ☀️ + ☀️ + 🏠 + 🚗 = ${hc + 4 * sun}", sun,
                "🏠 + 🚗 ביחד הם $hc, אז:\n4 שמשות = ${hc + 4 * sun} − $hc = ${4 * sun}\nשמש אחת:\n${4 * sun} : 4 = $sun", 4 * sun, sun + 2, hc)
        }
    }
    return if (Random.nextBoolean()) {
        mathQ("shape", "כל צורה היא מספר. איזה מספר הוא 🔺?", "🟦 + 🟦 = ${2 * s}\n🟦 + 🔺 = ${s + t}", t,
            "שני ריבועים זהים נותנים ${2 * s}, אז:\n🟦 = $s\nואז:\n$s + 🔺 = ${s + t}\n🔺 = $t", s, s + t, 2 * s)
    } else {
        mathQ("shape", "כל צורה היא מספר. איזה מספר הוא 🔺?", "🟦 + 🟦 + 🟦 = ${3 * s}\n🔺 − 🟦 = $t", s + t,
            "שלושה ריבועים זהים נותנים ${3 * s}, אז:\n🟦 = $s\nואז:\n🔺 − $s = $t\n🔺 = $t + $s = ${s + t}", t, t - s, 3 * s)
    }
}

/** The kinds of exercise (level key "math:<kind>"), and how often each comes up when he knows them all equally. */
val MATH_KINDS = listOf("add", "sub", "mul", "miss", "cmp", "shape", "digit")
private val MATH_BASE = mapOf("add" to 2.0, "sub" to 2.0, "mul" to 2.0, "miss" to 2.0, "cmp" to 1.0, "shape" to 1.0, "digit" to 1.0)

/**
 * Kinds he gets wrong come up much more often (weight like the words: (6 − level)²), kinds he has
 * mastered only now and then. No kind fills more than about a third of the round.
 */
fun mathKinds(n: Int): List<String> {
    val cap = maxOf(2, n * 3 / 10)
    val count = mutableMapOf<String, Int>()
    return List(n) {
        val pool = MATH_KINDS.filter { (count[it] ?: 0) < cap }
        val weights = pool.map { k -> val l = 6 - (Store.levels["math:$k"] ?: 0); l * l * MATH_BASE.getValue(k) }
        var r = Random.nextDouble() * weights.sum()
        var i = 0
        while (i < pool.size - 1 && r >= weights[i]) { r -= weights[i]; i++ }
        pool[i].also { count[it] = (count[it] ?: 0) + 1 }
    }.shuffled()
}

fun mathRound(n: Int = 10): List<ChoiceQ> {
    val kinds = mathKinds(n)
    return List(n) { i ->
        when (kinds[i]) {
            "add" -> addQ()
            "sub" -> subQ()
            "mul" -> mulQ()
            "miss" -> missingQ()
            "cmp" -> compareQ()
            "digit" -> digitQ()
            else -> shapesQ()
        }
    }
}

// ---------------- Word problems ----------------

val OPS = listOf("חיבור ➕", "חיסור ➖", "כפל ✖️", "שתי פעולות (שני שלבים)")
const val ADD = 0
const val SUB = 1
const val MUL = 2
const val TWO = 3

/** A word problem solved in two steps: which exercise fits, then the answer. */
data class WordProblem(
    val id: String,
    val story: String,
    val op: Int,
    val exercise: String,
    val wrongExercises: List<String>,
    val answer: Int,
    val unit: String,
    val why: String,
)

private val BOYS = listOf("יוֹאָב", "עוֹמֶר", "אִיתַי", "נוֹעַם", "אוּרִי", "גִּיל", "רוֹן", "דָּנִיֵּאל", "תּוֹמֶר", "אָדָם")
private val GIRLS = listOf("נוֹעָה", "מַאיָה", "תָּמָר", "יָעֵל", "שִׁירָה", "דָּנָה", "לִיָּה", "רוֹנִי")

private fun two(list: List<String>): Pair<String, String> = list.shuffled().let { it[0] to it[1] }

private val TEMPLATES: List<() -> WordProblem> = listOf(
    {
        val a = rnd(10, 18); val b = rnd(10, 18).let { if (it == a) it + 1 else it }
        WordProblem("class", "בַּכִּתָּה שֶׁל ${BOYS.random()} יֵשׁ $a בָּנִים וְ-$b בָּנוֹת. כַּמָּה יְלָדִים יֵשׁ בַּכִּתָּה?", ADD,
            "$a + $b", listOf("${maxOf(a, b)} − ${minOf(a, b)}", "$a + $a", "$b × 2"), a + b, "ילדים",
            "בנים ובנות ביחד הם כל הילדים, ולכן מחברים:\n$a + $b = ${a + b}")
    },
    {
        val (x, y) = two(BOYS); val a = rnd(30, 80); val b = rnd(5, 25)
        WordProblem("stickers", "לְ$x הָיוּ $a מַדְבֵּקוֹת. הוּא נָתַן לְ$y $b מַדְבֵּקוֹת. כַּמָּה מַדְבֵּקוֹת נִשְׁאֲרוּ לְ$x?", SUB,
            "$a − $b", listOf("$a + $b", "$b − 5", "$b − $a"), a - b, "מדבקות",
            "$x נתן מדבקות, אז נשארו לו פחות. מחסרים:\n$a − $b = ${a - b}")
    },
    {
        val (x, y) = two(BOYS); val a = rnd(30, 60); val b = a - rnd(5, 20)
        WordProblem("compare", "לְ$x יֵשׁ $a גֻּלּוֹת, וּלְ$y יֵשׁ $b גֻּלּוֹת. בְּכַמָּה גֻּלּוֹת יֵשׁ לְ$x יוֹתֵר מֵאֲשֶׁר לְ$y?", SUB,
            "$a − $b", listOf("$a + $b", "$b + 10", "$b − $a"), a - b, "גולות",
            "\"בכמה יותר\" זו שאלה של הפרש, ולכן מחסרים:\n$a − $b = ${a - b}\nשימו לב: המילה \"יותר\" לא תמיד אומרת לחבר!")
    },
    {
        val a = listOf(3, 4, 5, 10).random(); val k = rnd(2, 6).let { if (it == a) it + 1 else it }
        WordProblem("boxes", "בְּכָל קֻפְסָה יֵשׁ $a עֶפְרוֹנוֹת. לְ${BOYS.random()} יֵשׁ $k קֻפְסָאוֹת. כַּמָּה עֶפְרוֹנוֹת יֵשׁ לוֹ בְּסַךְ הַכֹּל?", MUL,
            "$k × $a", listOf("$k + $a", "${maxOf(a, k)} − ${minOf(a, k)}", "$a + 10"), a * k, "עפרונות",
            "יש $k קבוצות שוות של $a, ולכן כופלים:\n$k × $a = ${a * k}")
    },
    {
        val w = listOf(100, 200, 300).random(); val c = listOf(4, 5, 6, 8, 10).random(); val k = listOf(2, 3).random()
        WordProblem("cookies", "בַּחֲבִילָה שֶׁשּׁוֹקֶלֶת $w גְּרָם יֵשׁ $c עוּגִיּוֹת. כַּמָּה עוּגִיּוֹת יֵשׁ בַּחֲבִילָה שֶׁשּׁוֹקֶלֶת ${w * k} גְּרָם?", MUL,
            "$c × $k", listOf("$c + $k", "$c + $w", "${w * k} − $c"), c * k, "עוגיות",
            "${w * k} גרם זה פי $k מ-$w גרם, ולכן יש פי $k עוגיות:\n$c × $k = ${c * k}")
    },
    {
        val (first, second) = listOf("כִּכַּר לֶחֶם" to "יוֹגוּרְטִים", "מַחְבֶּרֶת" to "עֶפְרוֹנוֹת", "שַׂקִּית בַּמְבָּה" to "בַּקְבּוּקֵי מַיִם").random()
        val a = rnd(3, 9); val k = rnd(2, 3); val b = rnd(2, 5)
        val cost = a + k * b
        val pay = if (cost <= 20) 20 else 50
        WordProblem("change", "${BOYS.random()} קָנָה $first בְּ-$a ₪ וְ-$k $second בִּמְחִיר $b ₪ כָּל אֶחָד. הוּא שִׁלֵּם בִּשְׁטָר שֶׁל $pay ₪. כַּמָּה עוֹדֶף הוּא קִבֵּל?", TWO,
            "$pay − ($a + $k × $b)", listOf("$pay − ($a + $b)", "$a + $k × $b", "$pay − $a − $k"), pay - cost, "₪",
            "שלב 1: כמה עלה הכול?\n$k × $b = ${k * b}\n${k * b} + $a = $cost\nשלב 2: כמה עודף?\n$pay − $cost = ${pay - cost}")
    },
    {
        val (x, y) = two(BOYS); val b = rnd(5, 20); val c = b + rnd(10, 50)
        WordProblem("start", "לְ$x הָיוּ כַּמָּה קְלָפִים. $y נָתַן לוֹ עוֹד $b קְלָפִים, וְעַכְשָׁיו יֵשׁ לְ$x $c קְלָפִים. כַּמָּה קְלָפִים הָיוּ לְ$x בַּהַתְחָלָה?", SUB,
            "$c − $b", listOf("$c + $b", "$b + 10", "$b − $c"), c - b, "קלפים",
            "עכשיו יש $c, וזה כולל את ה-$b שקיבל. כדי לדעת כמה היו קודם, מורידים אותם:\n$c − $b = ${c - b}\nשימו לב: \"קיבל\" אבל מחסרים!")
    },
    {
        val (many, one, legs) = listOf(Triple("תַּרְנְגוֹלוֹת", "תַּרְנְגוֹלֶת", 2), Triple("פָּרוֹת", "פָּרָה", 4), Triple("בַּרְוָזִים", "בַּרְוָז", 2)).random()
        val k = rnd(3, 9).let { if (it == legs) it + 1 else it }
        WordProblem("legs", "בַּחַוָּה יֵשׁ $k $many. לְכָל $one יֵשׁ $legs רַגְלַיִם. כַּמָּה רַגְלַיִם יֵשׁ לְכָל הַ$many בְּיַחַד?", MUL,
            "$k × $legs", listOf("$k + $legs", "$k × $k", "$k + $k + $k"), k * legs, "רגליים",
            "יש $k $many ולכל אחת $legs רגליים, אז כופלים:\n$k × $legs = ${k * legs}")
    },
    {
        val a = rnd(20, 40); val b = rnd(3, 12); val c = rnd(2, 10)
        WordProblem("bus", "בָּאוֹטוֹבּוּס הָיוּ $a נוֹסְעִים. בַּתַּחֲנָה יָרְדוּ $b נוֹסְעִים וְעָלוּ $c נוֹסְעִים. כַּמָּה נוֹסְעִים יֵשׁ עַכְשָׁיו בָּאוֹטוֹבּוּס?", TWO,
            "$a − $b + $c", listOf("$a + $b + $c", "$a + $b − $c", "$a − $b − $c"), a - b + c, "נוסעים",
            "שלב 1: ירדו נוסעים, אז מחסרים:\n$a − $b = ${a - b}\nשלב 2: עלו נוסעים, אז מחברים:\n${a - b} + $c = ${a - b + c}")
    },
    {
        val x = BOYS.random(); val g = GIRLS.random(); val age = rnd(6, 9); val d = rnd(2, 6)
        WordProblem("age", "$x בֶּן $age. אֲחוֹתוֹ $g גְּדוֹלָה מִמֶּנּוּ בְּ-$d שָׁנִים. בַּת כַּמָּה $g?", ADD,
            "$age + $d", listOf("$age − $d", "$age × $d", "$age + 1"), age + d, "שנים",
            "$g גדולה יותר, אז מוסיפים:\n$age + $d = ${age + d}")
    },
    {
        val g = GIRLS.random(); val a = rnd(40, 100); val b = rnd(10, a - 10)
        WordProblem("pages", "בַּסֵּפֶר יֵשׁ $a עַמּוּדִים. $g כְּבָר קָרְאָה $b עַמּוּדִים. כַּמָּה עַמּוּדִים נִשְׁאַר לָהּ לִקְרוֹא?", SUB,
            "$a − $b", listOf("$a + $b", "$b + 10", "$b − $a"), a - b, "עמודים",
            "מכל העמודים מורידים את מה שכבר קראה:\n$a − $b = ${a - b}")
    },
    {
        val a = rnd(2, 5)
        WordProblem("week", "${BOYS.random()} קוֹרֵא $a עַמּוּדִים בְּכָל יוֹם. כַּמָּה עַמּוּדִים הוּא יִקְרָא בְּשָׁבוּעַ שָׁלֵם?", MUL,
            "$a × 7", listOf("$a + 7", "$a × 5", "7 − $a"), a * 7, "עמודים",
            "בשבוע יש 7 ימים, ובכל יום $a עמודים:\n$a × 7 = ${a * 7}\nצריך לזכור לבד כמה ימים יש בשבוע!")
    },
    {
        val g = GIRLS.random(); val k = rnd(2, 8)
        WordProblem("coins", "לְ$g יֵשׁ $k מַטְבְּעוֹת שֶׁל 5 ₪ וְעוֹד מַטְבֵּעַ אֶחָד שֶׁל 2 ₪. כַּמָּה כֶּסֶף יֵשׁ לְ$g?", TWO,
            "$k × 5 + 2", listOf("$k + 5 + 2", "$k × 2 + 5", "$k × 5"), k * 5 + 2, "₪",
            "שלב 1: כמה שווים המטבעות של 5?\n$k × 5 = ${k * 5}\nשלב 2: מוסיפים את המטבע של 2:\n${k * 5} + 2 = ${k * 5 + 2}")
    },
    {
        val b = rnd(2, 6); val c = rnd(2, 5)
        WordProblem("wheels", "בַּחֲנָיָה עוֹמְדִים $b אוֹפַנַּיִם וְ-$c מְכוֹנִיּוֹת. לְכָל אוֹפַנַּיִם יֵשׁ 2 גַּלְגַּלִּים, וּלְכָל מְכוֹנִית יֵשׁ 4 גַּלְגַּלִּים. כַּמָּה גַּלְגַּלִּים יֵשׁ בַּחֲנָיָה?", TWO,
            "$b × 2 + $c × 4", listOf("$b + $c", "($b + $c) × 4", "$b × 4 + $c × 2"), b * 2 + c * 4, "גלגלים",
            "שלב 1: גלגלי האופניים וגלגלי המכוניות:\n$b × 2 = ${b * 2}\n$c × 4 = ${c * 4}\nשלב 2: ביחד:\n${b * 2} + ${c * 4} = ${b * 2 + c * 4}")
    },
    {
        val (x, y) = two(GIRLS); val a = rnd(15, 40); val d = rnd(5, 20)
        WordProblem("more", "לְ$x יֵשׁ $a חֲרוּזִים. לְ$y יֵשׁ $d חֲרוּזִים יוֹתֵר מִמֶּנָּה. כַּמָּה חֲרוּזִים יֵשׁ לְ$y?", ADD,
            "$a + $d", listOf("$a − $d", "$a × 2", "$d + 10"), a + d, "חרוזים",
            "ל$y יש יותר, אז מוסיפים:\n$a + $d = ${a + d}")
    },
    {
        val (x, y) = two(BOYS); val a = rnd(30, 90); val d = rnd(5, 25)
        WordProblem("less", "לְ$x יֵשׁ $a ₪. לְ$y יֵשׁ $d ₪ פָּחוֹת מִמֶּנּוּ. כַּמָּה כֶּסֶף יֵשׁ לְ$y?", SUB,
            "$a − $d", listOf("$a + $d", "$d − 5", "$d − $a"), a - d, "₪",
            "ל$y יש פחות, אז מורידים:\n$a − $d = ${a - d}")
    },
    {
        val k = listOf(2, 3, 4, 5, 10).random(); val r = rnd(3, 9).let { if (it == k) it + 1 else it }
        WordProblem("rows", "בָּאוּלָם יֵשׁ $r שׁוּרוֹת שֶׁל כִּסְאוֹת, וּבְכָל שׁוּרָה יֵשׁ $k כִּסְאוֹת. כַּמָּה כִּסְאוֹת יֵשׁ בָּאוּלָם?", MUL,
            "$r × $k", listOf("$r + $k", "$r + $r", "${maxOf(r, k)} − ${minOf(r, k)}"), r * k, "כיסאות",
            "יש $r שורות שוות של $k כיסאות:\n$r × $k = ${r * k}")
    },
    // ----- Added 2026-11-23 from the newer sample tests: price lists, half shekels, sharing, time -----
    {
        val g = GIRLS.random(); val rose = rnd(3, 6); val sun = rnd(2, 5).let { if (it == rose) it + 1 else it }; val k = rnd(2, 4)
        WordProblem("pricelist", "מְחִירוֹן בַּחֲנוּת הַפְּרָחִים:\nוֶרֶד: $rose ₪\nחַמָּנִית: $sun ₪\n$g קָנְתָה $k וְרָדִים וְחַמָּנִית אַחַת. כַּמָּה הִיא שִׁלְּמָה?", TWO,
            "$k × $rose + $sun", listOf("$k + $rose + $sun", "($rose + $sun) × $k", "$k × $sun + $rose"), k * rose + sun, "₪",
            "שלב 1: כמה עולים הוורדים?\n$k × $rose = ${k * rose}\nשלב 2: מוסיפים את החמנית:\n${k * rose} + $sun = ${k * rose + sun}")
    },
    {
        val n = rnd(3, 9)
        WordProblem("half", "מַסְטִיק עוֹלֶה חֲצִי שֶׁקֶל. כַּמָּה מַסְטִיקִים אֶפְשָׁר לִקְנוֹת בְּ-$n ₪?", MUL,
            "$n × 2", listOf("$n + 2", "$n − 2", "$n : 2"), n * 2, "מסטיקים",
            "בכל שקל יש 2 חצאי שקל, אז בכל שקל קונים 2 מסטיקים:\n$n × 2 = ${n * 2}")
    },
    {
        val g = GIRLS.random(); val k = rnd(2, 5); val each = rnd(2, 6)
        WordProblem("share", "לְ$g יֵשׁ ${k * each} סֻכָּרִיּוֹת. הִיא חִלְּקָה אוֹתָן שָׁוֶה בְּשָׁוֶה בֵּין $k חֲבֵרוֹת. כַּמָּה סֻכָּרִיּוֹת קִבְּלָה כָּל חֲבֵרָה?", MUL,
            "${k * each} : $k", listOf("${k * each} − $k", "${k * each} + $k", "${k * each} × $k"), each, "סוכריות",
            "\"שווה בשווה\" זה חילוק. שואלים: $k כפול כמה זה ${k * each}?\n$k × $each = ${k * each}\nולכן:\n${k * each} : $k = $each")
    },
    {
        val start = rnd(1, 5); val h = rnd(2, 4)
        WordProblem("clock", "הַטִּיּוּל הִתְחִיל בְּשָׁעָה $start וְנִמְשַׁךְ $h שָׁעוֹת. בְּאֵיזוֹ שָׁעָה הוּא נִגְמַר?", ADD,
            "$start + $h", listOf("$start − $h", "$h − $start", "$start × $h"), start + h, "(השעה)",
            "הזמן מתקדם, אז מוסיפים את השעות:\n$start + $h = ${start + h}")
    },
    {
        val x = BOYS.random(); val a = rnd(10, 25); val b = rnd(10, 25)
        WordProblem("minutes", "$x הִתְאַמֵּן $a דַּקּוֹת בַּבֹּקֶר וְ-$b דַּקּוֹת בָּעֶרֶב. כַּמָּה דַּקּוֹת חָסְרוֹת לוֹ כְּדֵי לְהַגִּיעַ לְשָׁעָה שְׁלֵמָה שֶׁל אִמּוּן?", TWO,
            "60 − ($a + $b)", listOf("$a + $b", "60 − $a", "60 + $a + $b"), 60 - a - b, "דקות",
            "שעה = 60 דקות.\nשלב 1: כמה כבר התאמן?\n$a + $b = ${a + b}\nשלב 2: כמה חסר?\n60 − ${a + b} = ${60 - a - b}")
    },
    {
        val glove = rnd(8, 20); val d = rnd(3, 9)
        WordProblem("hat", "זוּג כְּפָפוֹת עוֹלֶה $glove ₪. כּוֹבַע עוֹלֶה $d ₪ יוֹתֵר מֵהַכְּפָפוֹת. כַּמָּה עוֹלִים הַכְּפָפוֹת וְהַכּוֹבַע יַחַד?", TWO,
            "$glove + ($glove + $d)", listOf("$glove + $d", "$glove − $d", "$glove × $d"), glove * 2 + d, "₪",
            "שלב 1: כמה עולה הכובע?\n$glove + $d = ${glove + d}\nשלב 2: ביחד עם הכפפות:\n$glove + ${glove + d} = ${glove * 2 + d}")
    },
    {
        val n = rnd(6, 14)
        WordProblem("pairs", "בַּטִּיּוּל הַיְּלָדִים הָלְכוּ בְּזוּגוֹת. הָיוּ $n זוּגוֹת, וְעוֹד יֶלֶד אֶחָד הָלַךְ לְיַד הַמּוֹרָה. כַּמָּה יְלָדִים הָיוּ בַּטִּיּוּל?", TWO,
            "$n × 2 + 1", listOf("$n + 1", "$n + 2", "$n × 2"), n * 2 + 1, "ילדים",
            "בכל זוג יש 2 ילדים:\n$n × 2 = ${n * 2}\nועוד הילד שהלך ליד המורה:\n${n * 2} + 1 = ${n * 2 + 1}")
    },
    {
        val x = BOYS.random(); val a = rnd(20, 40); val b = rnd(3, 9); val c = rnd(3, 9)
        WordProblem("basket", "בַּסַּל הָיוּ $a תַּפּוּחִים. אִמָּא לָקְחָה $b תַּפּוּחִים לָעוּגָה, וְ$x לָקַח עוֹד $c. כַּמָּה תַּפּוּחִים נִשְׁאֲרוּ בַּסַּל?", TWO,
            "$a − $b − $c", listOf("$a − $b + $c", "$a + $b + $c", "$b + $c"), a - b - c, "תפוחים",
            "שני אנשים לקחו, אז מורידים פעמיים:\n$a − $b = ${a - b}\n${a - b} − $c = ${a - b - c}")
    },
    // ----- From the 2025 Ministry test (grade 2) -----
    {
        val sh = rnd(3, 8); val ch = rnd(2, minOf(8, 2 * sh - 1)) // fewer chicken legs than sheep legs
        WordProblem("legsdiff", "לְתַרְנְגֹלֶת יֵשׁ 2 רַגְלַיִם, וּלְכֶבֶשׂ יֵשׁ 4 רַגְלַיִם. בַּחַוָּה יֵשׁ $ch תַּרְנְגוֹלוֹת וְ-$sh כְּבָשִׂים. בְּכַמָּה גָּדוֹל מִסְפַּר הָרַגְלַיִם שֶׁל הַכְּבָשִׂים מִמִּסְפַּר הָרַגְלַיִם שֶׁל הַתַּרְנְגוֹלוֹת?", TWO,
            "$sh × 4 − $ch × 2", listOf("$sh − $ch", "$sh × 4 + $ch × 2", "($sh + $ch) × 2"), sh * 4 - ch * 2, "רגליים",
            "שלב 1: כמה רגליים לכל קבוצה?\n$sh × 4 = ${sh * 4}\n$ch × 2 = ${ch * 2}\nשלב 2: \"בכמה גדול\" זה הפרש:\n${sh * 4} − ${ch * 2} = ${sh * 4 - ch * 2}")
    },
    {
        val (x, y) = two(GIRLS); val start = rnd(20, 30); val give = rnd(2, 4); val rounds = 3
        WordProblem("rounds", "$x וְ$y מְשַׂחֲקוֹת בְּמִשְׂחַק קְלָפִים. בַּהַתְחָלָה הָיוּ לְכָל אַחַת $start קְלָפִים. הַמִּשְׂחָק נִמְשַׁךְ $rounds סְבָבִים, וּבְכָל סִבּוּב $x הִפְסִידָה וְנָתְנָה לְ$y $give קְלָפִים. כַּמָּה קְלָפִים יֵשׁ לְ$y אַחֲרֵי $rounds הַסְּבָבִים?", TWO,
            "$start + $rounds × $give", listOf("$start + $give", "$start − $rounds × $give", "$rounds × $give"), start + rounds * give, "קלפים",
            "שלב 1: כמה קלפים קיבלה $y בכל הסבבים?\n$rounds × $give = ${rounds * give}\nשלב 2: מוסיפים למה שהיה לה:\n$start + ${rounds * give} = ${start + rounds * give}")
    },
    {
        val box = listOf(6, 10, 12).random(); val left = rnd(1, 5); val total = 2 * box + left
        WordProblem("eggs", "לְ${BOYS.random()} יֵשׁ $total בֵּיצִים, וְהוּא מְסַדֵּר אוֹתָן בְּ-2 תְּבָנִיּוֹת. בְּכָל תַּבְנִית יֵשׁ מָקוֹם לְ-$box בֵּיצִים. כַּמָּה בֵּיצִים נִשְׁאֲרוּ בְּלִי מָקוֹם?", TWO,
            "$total − 2 × $box", listOf("$total − $box", "$total : 2", "$total + 2 × $box"), left, "ביצים",
            "שלב 1: כמה ביצים נכנסות בשתי התבניות?\n2 × $box = ${2 * box}\nשלב 2: כמה נשארו בחוץ?\n$total − ${2 * box} = $left")
    },
)

/** The ids of all word-problem kinds (level key "wp:<id>"). */
val WP_IDS: List<String> by lazy { TEMPLATES.map { it().id } }

fun wordProblems(n: Int = 5): List<WordProblem> {
    // Ones he got wrong or hasn't seen come first.
    val made = TEMPLATES.map { it() }
    return made.sortedBy { (Store.levels["wp:${it.id}"] ?: 0) + Random.nextDouble() * 2 }.take(n)
}

/** Near-miss answers for the last step of a word problem. */
fun wpAnswerChoice(p: WordProblem): Pair<List<String>, Int> =
    numChoice(p.answer, p.answer + 10, abs(p.answer - 10), p.answer + 1, p.answer - 1)
