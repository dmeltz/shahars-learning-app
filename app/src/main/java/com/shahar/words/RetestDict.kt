package com.shahar.words

/*
 * Tap a word, see it in Hebrew (Daniel): a small dictionary for every word in the retest practice
 * (her list words come from WORDS). Each tap is logged, to see which words and which parts she
 * doesn't understand, and the list words she taps come up more in practice.
 */

val RT_DICT: Map<String, String> = mapOf(
    "a" to "(מילית: אחד, איזשהו)", "an" to "(מילית: אחד, איזשהו)", "the" to "ה- (הידיעה)",
    "adjectives" to "תארים", "adjective" to "תואר", "adults" to "מבוגרים", "after" to "אחרי", "afternoon" to "אחר הצהריים",
    "all" to "כל, כולם", "always" to "תמיד", "am" to "(אני) ...", "and" to "ו-, וגם", "announcement" to "הודעה",
    "any" to "כל, איזשהו", "apple" to "תפוח", "are" to "(הם / אתם) ...", "around" to "מסביב", "at" to "ב-, ליד",
    "away" to "רחוק, משם", "bag" to "תיק", "ball" to "כדור", "banana" to "בננה", "band" to "להקה",
    "be" to "להיות", "beach" to "חוף ים", "beautiful" to "יפה", "because" to "כי, בגלל ש", "bench" to "ספסל",
    "best" to "הכי טוב", "big" to "גדול", "bike" to "אופניים", "birthday" to "יום הולדת", "black" to "שחור",
    "blue" to "כחול", "boat" to "סירה", "book" to "ספר", "bottle" to "בקבוק", "bought" to "קניתי, קנה",
    "boy" to "ילד, בן", "bring" to "להביא", "broke" to "שברתי, שבר", "brother" to "אח", "brown" to "חום",
    "brush" to "לצחצח, מברשת", "bus" to "אוטובוס", "but" to "אבל", "butterfly" to "פרפר", "butterflies" to "פרפרים",
    "buy" to "לקנות", "by" to "ב-, על ידי", "bye" to "ביי, להתראות", "cake" to "עוגה", "came" to "באנו, באו",
    "can" to "יכול", "can't" to "לא יכול", "canceled" to "מבוטל", "car" to "מכונית", "cat" to "חתול",
    "chair" to "כיסא", "chairs" to "כיסאות", "cheese" to "גבינה", "children" to "ילדים", "city" to "עיר", "class" to "כיתה",
    "clean" to "נקי, לנקות", "coat" to "מעיל", "come" to "לבוא", "concert" to "הופעה, קונצרט", "cute" to "חמוד",
    "dad" to "אבא", "day" to "יום", "did" to "עשה (עבר)", "dining" to "אוכל (dining room = פינת אוכל)", "dinner" to "ארוחת ערב",
    "dirty" to "מלוכלך", "does" to "עושה", "don't" to "לא (אל)", "dog" to "כלב", "door" to "דלת", "draw" to "לצייר",
    "drawing" to "ציור, מצייר", "dress" to "שמלה", "drink" to "לשתות", "drive" to "לנהוג", "duck" to "ברווז",
    "eat" to "לאכול", "eating" to "אוכל, אוכלת", "egg" to "ביצה", "eight" to "שמונה", "eighth" to "שמיני",
    "eleven" to "אחת עשרה (11)", "eleventh" to "האחד עשר", "ends" to "נגמר", "english" to "אנגלית", "evening" to "ערב",
    "false" to "לא נכון", "true" to "נכון", "family" to "משפחה", "fast" to "מהיר", "fat" to "שמן", "favorite" to "אהוב, הכי אהוב",
    "feel" to "להרגיש", "field" to "מגרש, שדה", "fifth" to "חמישי", "first" to "ראשון", "five" to "חמש", "floor" to "רצפה, קומה",
    "food" to "אוכל", "football" to "כדורגל", "four" to "ארבע", "fourth" to "רביעי", "friday" to "יום שישי",
    "fridays" to "בימי שישי", "friend" to "חבר, חברה", "from" to "מ-", "front" to "קדימה (in front of = מול)",
    "fruit" to "פירות", "funny" to "מצחיק", "game" to "משחק", "garden" to "גינה", "gate" to "שער", "gave" to "נתן, נתנה",
    "get" to "לקבל", "girl" to "ילדה, בת", "go" to "ללכת, לנסוע", "goes" to "הולך, נוסע", "good" to "טוב", "got" to "קיבלתי, קיבל",
    "grade" to "כיתה (שכבה), ציון", "grandma" to "סבתא", "grandpa" to "סבא", "gray" to "אפור", "grey" to "אפור",
    "great" to "נהדר", "green" to "ירוק", "gym" to "אולם ספורט", "half" to "חצי", "hand" to "יד", "happens" to "קורה",
    "happy" to "שמח", "has" to "יש לו / לה", "hat" to "כובע", "have" to "יש לי, לקבל", "he" to "הוא", "hello" to "שלום",
    "help" to "לעזור", "here" to "כאן", "hi" to "היי, שלום", "his" to "שלו", "holiday" to "חופש, חג", "home" to "בית",
    "hot" to "חם", "hour" to "שעה", "house" to "בית", "how" to "איך", "hundred" to "מאה", "i" to "אני",
    "i'm" to "אני", "if" to "אם", "in" to "ב-, בתוך", "india" to "הודו", "inside" to "בפנים", "into" to "לתוך",
    "is" to "(הוא / היא) ...", "it" to "זה", "it's" to "זה", "italy" to "איטליה", "kicked" to "בעט", "kids" to "ילדים",
    "kitchen" to "מטבח", "kite" to "עפיפון", "know" to "לדעת", "last" to "אחרון", "learn" to "ללמוד",
    "leave" to "לצאת, לעזוב", "leaves" to "יוצא", "let's" to "בואו", "letter" to "מכתב", "little" to "קטן",
    "live" to "לגור", "lives" to "גר, גרה", "long" to "ארוך", "lot" to "הרבה (a lot of)", "lots" to "הרבה",
    "loud" to "חזק (קול)", "louder" to "יותר חזק", "love" to "לאהוב, אהבה", "lovely" to "מקסים", "lunch" to "ארוחת צהריים",
    "make" to "להכין, לעשות", "many" to "הרבה", "math" to "חשבון", "me" to "אותי, לי", "meet" to "להיפגש",
    "message" to "הודעה", "mine" to "שלי", "minutes" to "דקות", "mom" to "אמא", "monday" to "יום שני",
    "money" to "כסף", "morning" to "בוקר", "movie" to "סרט", "museum" to "מוזיאון", "music" to "מוזיקה", "my" to "שלי",
    "name" to "שם", "near" to "ליד, קרוב", "need" to "צריך", "new" to "חדש", "next" to "הבא, ליד", "nice" to "נחמד",
    "nine" to "תשע", "ninth" to "תשיעי", "not" to "לא", "o'clock" to "בשעה (עגולה)", "of" to "של", "off" to "(take off = להוריד)",
    "old" to "ישן, זקן", "on" to "על, ב-", "one" to "אחד", "only" to "רק", "or" to "או", "orange" to "כתום, תפוז",
    "our" to "שלנו", "pages" to "עמודים", "parents" to "הורים", "part" to "חלק", "party" to "מסיבה", "past" to "אחרי (half past = וחצי)",
    "pasta" to "פסטה", "pen" to "עט", "pencil" to "עיפרון", "people" to "אנשים", "pink" to "ורוד", "pizza" to "פיצה",
    "places" to "מקומות", "players" to "שחקנים, נגנים", "playing" to "משחקים", "please" to "בבקשה", "purple" to "סגול",
    "put" to "לשים", "raining" to "יורד גשם", "rains" to "יורד גשם", "rainy" to "גשום", "read" to "לקרוא", "red" to "אדום",
    "rice" to "אורז", "right" to "ימין, נכון", "room" to "חדר", "sad" to "עצוב", "sandwich" to "כריך", "sang" to "שר, שרה",
    "saturday" to "שבת", "school" to "בית ספר", "scored" to "הבקיע", "sea" to "ים", "second" to "שני", "see" to "לראות",
    "seven" to "שבע", "seventh" to "שביעי", "she" to "היא", "shekels" to "שקלים", "shoes" to "נעליים", "short" to "קצר",
    "should" to "צריך, כדאי", "sister" to "אחות", "sit" to "לשבת", "six" to "שש", "sixth" to "שישי", "sleep" to "לישון",
    "sleeping" to "ישן", "slow" to "איטי", "small" to "קטן", "so" to "אז, כל כך", "some" to "קצת, כמה", "sorry" to "סליחה",
    "sports" to "ספורט", "start" to "להתחיל", "starts" to "מתחיל", "stay" to "להישאר", "stickers" to "מדבקות",
    "story" to "סיפור", "street" to "רחוב", "students" to "תלמידים", "studies" to "לומד", "sugar" to "סוכר",
    "sunday" to "יום ראשון", "sunny" to "שמשי", "swim" to "לשחות", "take" to "לקחת", "talk" to "לדבר", "tall" to "גבוה",
    "tea" to "תה", "teacher" to "מורה", "team" to "קבוצה", "teeth" to "שיניים", "ten" to "עשר", "tennis" to "טניס",
    "tenth" to "עשירי", "test" to "מבחן", "thank" to "תודה (thank you)", "them" to "אותם, להם", "there" to "שם (there is = יש)",
    "they" to "הם", "things" to "דברים", "third" to "שלישי", "this" to "זה, הזה", "three" to "שלוש", "thursday" to "יום חמישי",
    "time" to "זמן, שעה", "times" to "כפול, פעמים", "tired" to "עייף", "to" to "ל-, אל", "today" to "היום",
    "together" to "ביחד", "tomorrow" to "מחר", "too" to "גם, מדי", "toys" to "צעצועים", "tree" to "עץ", "tuesday" to "יום שלישי",
    "tv" to "טלוויזיה", "twelve" to "שתים עשרה (12)", "two" to "שתיים", "us" to "אותנו, לנו", "vegetables" to "ירקות",
    "verbs" to "פעלים", "verb" to "פועל", "very" to "מאוד", "visit" to "לבקר", "visitors" to "אורחים, מבקרים",
    "walk" to "ללכת, הליכה", "want" to "לרצות", "wants" to "רוצה", "warm" to "חמים", "was" to "היה, הייתה", "wash" to "לשטוף",
    "watch" to "לצפות, שעון", "water" to "מים", "we" to "אנחנו", "wear" to "ללבוש", "wednesday" to "יום רביעי",
    "week" to "שבוע", "went" to "הלכנו, הלך", "what" to "מה", "when" to "מתי, כאש", "where" to "איפה", "which" to "איזה",
    "white" to "לבן", "who" to "מי", "why" to "למה", "will" to "(עתיד) י-, ת-", "with" to "עם", "world" to "עולם",
    "wrote" to "כתבתי, כתב", "years" to "שנים", "yellow" to "צהוב", "you" to "אתה, את", "young" to "צעיר", "your" to "שלך",
    "yours" to "שלך", "circle" to "להקיף בעיגול", "correct" to "נכון", "answer" to "תשובה, לענות", "complete" to "להשלים",
    "sentence" to "משפט", "sentences" to "משפטים", "word" to "מילה", "words" to "מילים", "column" to "עמודה", "choose" to "לבחור",
    "picture" to "תמונה", "text" to "טקסט", "questions" to "שאלות", "question" to "שאלה", "write" to "לכתוב",
    "describing" to "שמתאר", "use" to "להשתמש", "fits" to "מתאים", "listen" to "להקשיב", "blank" to "מקום ריק",
    // Words of the texts added 26.12.
    "animal" to "חיה",
    "another" to "אחר, עוד אחד",
    "art" to "אומנות",
    "ask" to "לשאול",
    "back" to "בחזרה, אחורה",
    "bad" to "רע",
    "behind" to "מאחורי",
    "bird" to "ציפור",
    "boring" to "משעמם",
    "camera" to "מצלמה",
    "close" to "לסגור, קרוב",
    "clothes" to "בגדים",
    "color" to "צבע",
    "contest" to "תחרות",
    "cooking" to "בישול",
    "dear" to "יקר (בפתיחת מכתב)",
    "didn't" to "לא (בעבר)",
    "done" to "עשוי, גמור (Well done = כל הכבוד)",
    "elephant" to "פיל",
    "glove" to "כפפה",
    "hobbies" to "תחביבים",
    "homework" to "שיעורי בית",
    "hope" to "לקוות, תקווה",
    "japan" to "יפן",
    "jump" to "לקפוץ",
    "late" to "מאוחר, מאחר",
    "left" to "יצאנו, עזבנו; שמאל",
    "library" to "ספרייה",
    "living" to "מגורים (living room = סלון)",
    "monkey" to "קוף",
    "more" to "יותר, עוד",
    "moved" to "עברנו (דירה)",
    "never" to "אף פעם",
    "noon" to "צהריים",
    "open" to "פתוח, לפתוח",
    "paint" to "לצייר בצבע, צבע",
    "pay" to "לשלם",
    "photo" to "תמונה, צילום",
    "place" to "מקום",
    "plant" to "לשתול, צמח",
    "played" to "שיחקנו, שיחק",
    "pool" to "בריכה",
    "prize" to "פרס",
    "quiet" to "שקט",
    "quietly" to "בשקט",
    "reading" to "קורא, קריאה",
    "run" to "לרוץ",
    "sale" to "מכירה",
    "saw" to "ראיתי, ראה",
    "science" to "מדעים",
    "sent" to "שלח",
    "show" to "להראות",
    "sick" to "חולה",
    "slept" to "ישן (בעבר)",
    "soup" to "מרק",
    "sport" to "ספורט",
    "stayed" to "נשארתי, נשאר",
    "straight" to "ישר",
    "summer" to "קיץ",
    "swimming" to "שחייה",
    "table" to "שולחן",
    "taking" to "לוקח, מצלם",
    "tell" to "לספר, להגיד",
    "than" to "מאשר (more than = יותר מ)",
    "think" to "לחשוב",
    "train" to "רכבת",
    "twentieth" to "העשרים (בתאריך)",
    "under" to "מתחת, פחות מ",
    "up" to "למעלה",
    "weather" to "מזג אוויר",
    "welcome" to "ברוכים הבאים",
    "well" to "טוב (Well done = כל הכבוד)",
    "win" to "לנצח, לזכות",
    "windy" to "סוער, עם רוח",
    "winter" to "חורף",
    "won" to "ניצחו, זכו",
    "zoo" to "גן חיות",
)

/** Names in the texts. */
val RT_NAMES = setOf("ben", "dan", "dana", "emma", "lily", "marco", "max", "maya", "noa", "priya", "shira", "tom", "rex", "kira", "alex", "yoni", "lia", "gal", "omer", "ella", "kenji", "sara", "mia", "ron", "lucky")

/** Basic words she knows: no translation bubble for them (Daniel 26.12: she tapped "the" 132 times). */
val RT_BASIC = setOf(
    "a", "an", "the", "is", "are", "am", "i", "you", "he", "she", "it", "we", "they", "me", "my", "your", "his", "our",
    "in", "on", "at", "to", "of", "and", "or", "but", "with", "this", "that", "yes", "no", "not",
)

/** The word as she tapped it, cleaned for looking up. */
fun rtClean(raw: String): String = raw.lowercase().replace('’', '\'').trim { !it.isLetter() && it != '\'' }.trim('\'')

/** Hebrew for a tapped word (her list first, then this dictionary, then without -s / -es / 's). */
fun rtTranslate(raw: String): String? {
    val w = rtClean(raw)
    if (w.isEmpty()) return null
    fun one(x: String): String? = WORDS.firstOrNull { it.en.lowercase() == x }?.he ?: RT_DICT[x] ?: RT_HE[x]
        ?: if (x in RT_NAMES) "שם של אדם (${x.replaceFirstChar { it.uppercase() }})" else null
    one(w)?.let { return it }
    val base = listOf("'s", "s", "es").firstNotNullOfOrNull { suf -> if (w.endsWith(suf) && w.length > suf.length + 1) one(w.dropLast(suf.length)) else null }
    if (base != null) return base
    if (w.endsWith("ies")) one(w.dropLast(3) + "y")?.let { return it }
    return null
}

/** Her list word behind a tapped word (for practice), if it is one. */
fun rtListWord(raw: String): String? {
    val w = rtClean(raw)
    return WORDS.firstOrNull { it.en.lowercase() == w || it.en.lowercase() + "s" == w }?.en
}

/** How many times she tapped each list word for its Hebrew (practice gives these more). Kept in levels as "rt:tap:<word>". */
fun rtTaps(word: String) = Store.levels["rt:tap:$word"] ?: 0

/** A tap: count it for her list word, and log it (word, Hebrew, where) for the weak-spots summary. */
fun rtTapped(raw: String, he: String?, where: String) {
    val w = rtClean(raw)
    rtListWord(raw)?.let { lw -> Store.levels["rt:tap:$lw"] = rtTaps(lw) + 1; Store.save() }
    Stats.tapped(w, he ?: "", where)
}
