package com.shahar.words

import java.time.LocalDate

/*
 * Content for Shahar's English retest (מועד ב') on 7.1.2027 (moved from 4.1), built like the first test
 * ("English Diagnostic Test 5th Grade"): listening to an announcement, vocabulary (complete
 * sentences from a word bank, sort words into columns, choose the picture), reading texts
 * (True/False, choose, complete, answer), question words, and writing with There is / There are.
 *
 * All texts here are our own (not copied from the test). The vocabulary comes from her
 * 87-word list (WORDS), which is what the test asks about, but in sentences.
 *
 * Levels are kept per item in Store.levels under "rt:<part>:<id>": append new items at the
 * end of a list (ids are indexes).
 */

/** Thursday 7.1.2027 (moved from 4.1, Daniel 1.1). */
val SHAHAR_RETEST: Long = LocalDate.of(2027, 1, 7).toEpochDay()

/** The parts of the test (and of a practice round). */
enum class RtPart(val key: String, val title: String, val emoji: String) {
    LISTEN("ls", "שמיעה", "👂"),
    BANK("bk", "השלמת משפטים ממחסן מילים", "✏️"),
    SORT("so", "מיון מילים לעמודות", "🗂️"),
    PIC("pc", "משפט ותמונה", "🖼️"),
    QWORD("qw", "מילות שאלה", "❓"),
    READ("rd", "הבנת הנקרא", "📖"),
    WRITE("wr", "כתיבה: There is / There are", "✍️"),
}

/** A question about a text. MC/TF: options[0] is the right one (shuffled on screen). */
enum class RqKind { MC, TF, FILL, OPEN }

data class RtQ(
    val kind: RqKind,
    val q: String,
    val options: List<String> = emptyList(),
    /** FILL: the right words (any of them). OPEN: answers count if they hold any of these (lower case). */
    val accept: List<String> = emptyList(),
    /** The part of the text that has the answer (shown in color after answering). */
    val evidence: String = "",
    /** A full answer to show (OPEN). */
    val model: String = "",
)

/** A text to listen to or to read, with its questions. */
data class RtText(val title: String, val text: String, val qs: List<RtQ>)

private fun mc(q: String, evidence: String, right: String, vararg wrong: String) = RtQ(RqKind.MC, q, listOf(right) + wrong, evidence = evidence)
private fun tf(statement: String, isTrue: Boolean, evidence: String) =
    RtQ(RqKind.TF, statement, if (isTrue) listOf("True", "False") else listOf("False", "True"), evidence = evidence)
private fun fill(sentence: String, evidence: String, vararg accept: String) = RtQ(RqKind.FILL, sentence, accept = accept.toList(), evidence = evidence)
private fun ask(q: String, evidence: String, model: String, vararg keys: String) = RtQ(RqKind.OPEN, q, accept = keys.toList(), evidence = evidence, model = model)

// ---------- Part 1: Listening (the app reads the announcement out loud) ----------

val RT_LISTEN = listOf(
    RtText(
        "School trip",
        "Hello students! The school trip is on Tuesday. The bus leaves at eight o'clock. We meet next to the school gate. " +
            "Please bring a hat and a sandwich. If it is very hot, we will stay inside the museum. The trip is only for the fifth grade students.",
        listOf(
            mc("When is the trip?", "on Tuesday", "📅 Tuesday", "📅 Monday", "📅 Thursday"),
            mc("What time does the bus leave?", "eight o'clock", "🕗 8:00", "🕙 10:00", "🕒 3:00"),
            mc("Where do the students meet?", "school gate", "🚪 the school gate", "🏫 the classroom", "🛝 the park"),
            mc("What should the students bring?", "a hat and a sandwich", "🧢🥪 a hat and a sandwich", "📚 books", "⚽ a ball"),
            mc("What happens if it is very hot?", "stay inside the museum", "They stay inside the museum.", "The trip is canceled.", "They go home."),
            mc("Who is the trip for?", "only for the fifth grade", "Only the fifth grade students.", "All the students.", "The teachers."),
        ),
    ),
    RtText(
        "Birthday party",
        "Hi everyone! There is a birthday party for Noa on Friday. The party starts at four o'clock. It is in the park near Noa's house. " +
            "Please bring a present and a bottle of water. If it rains, the party will be in Noa's flat. Everyone in the class can come!",
        listOf(
            mc("When is the party?", "on Friday", "📅 Friday", "📅 Sunday", "📅 Wednesday"),
            mc("What time does the party start?", "four o'clock", "🕓 4:00", "🕑 2:00", "🕕 6:00"),
            mc("Where is the party?", "in the park", "🌳 in the park", "🏫 at school", "🛒 at the market"),
            mc("What should the children bring?", "a present and a bottle of water", "🎁💧 a present and water", "🎸 a guitar", "🍰 a cake"),
            mc("What happens if it rains?", "in Noa's flat", "The party will be in Noa's flat.", "The party is canceled.", "The party will be next week."),
            mc("Who can come to the party?", "Everyone in the class", "Everyone in the class.", "Only the girls.", "Only Noa's family."),
        ),
    ),
    RtText(
        "School concert",
        "Good morning! The school concert is on Wednesday. It starts at six o'clock in the evening. We meet in the music room. " +
            "Students who play the piano or the guitar, please bring your music book. After the concert there is cake and candy for everyone. Parents can come too!",
        listOf(
            mc("When is the concert?", "on Wednesday", "📅 Wednesday", "📅 Tuesday", "📅 Saturday"),
            mc("What time does it start?", "six o'clock", "🕕 6:00", "🕘 9:00", "🕐 1:00"),
            mc("Where do they meet?", "music room", "🎵 the music room", "🏀 the gym", "🚪 the school gate"),
            mc("What should the piano and guitar players bring?", "music book", "📒 a music book", "💧 water", "🧢 a hat"),
            mc("What is there after the concert?", "cake and candy", "Cake and candy.", "A test.", "A trip."),
            mc("Who can come to the concert?", "Parents can come too", "Parents can come too.", "Only the teachers.", "Only the sixth grade."),
        ),
    ),
    RtText(
        "Sports Day",
        "Listen, students! Sports Day is on Thursday. It starts at nine o'clock. We meet on the football field. " +
            "Bring a bottle of water because it will be a hot day. If it rains, Sports Day will be next week. All the students in the school can take part.",
        listOf(
            mc("When is Sports Day?", "on Thursday", "📅 Thursday", "📅 Monday", "📅 Friday"),
            mc("What time does it start?", "nine o'clock", "🕘 9:00", "🕛 12:00", "🕗 8:00"),
            mc("Where do the students meet?", "football field", "⚽ the football field", "🏫 the classroom", "🚪 the school gate"),
            mc("Why should students bring water?", "because it will be a hot day", "Because it will be a hot day.", "Because they will have a test.", "Because there will be a long walk."),
            mc("What happens if it rains?", "next week", "Sports Day will be next week.", "It will be inside the gym.", "Sports Day is canceled."),
            mc("Who is the announcement for?", "All the students", "All the students.", "Only the sixth grade.", "The teachers."),
        ),
    ),
    RtText(
        "Trip to the market",
        "Hello class! On Monday we go to the market in the village. We meet at the bus at half past eight. " +
            "Bring money, because we will buy fruit and flour. Then we will make a cake together in the classroom. If it is cold, please wear a coat.",
        listOf(
            mc("When do they go to the market?", "On Monday", "📅 Monday", "📅 Sunday", "📅 Friday"),
            mc("What time do they meet?", "half past eight", "🕣 8:30", "🕦 11:30", "🕝 2:30"),
            mc("Where do they meet?", "at the bus", "🚌 at the bus", "🏠 at home", "🎵 in the music room"),
            mc("Why should they bring money?", "we will buy fruit and flour", "To buy fruit and flour.", "To buy a present.", "To buy candy."),
            mc("What will they make in the classroom?", "make a cake", "🎂 a cake", "🍕 a pizza", "🥪 sandwiches"),
            mc("What should they do if it is cold?", "wear a coat", "Wear a coat.", "Stay at home.", "Bring water."),
        ),
    ),
    // ---- New announcements (26.12), appended: keys are by index. ----
    RtText(
        "Library Day",
        "Hello students! Library Day is on Sunday. It starts at ten o'clock. We meet in the school library. " +
            "Please bring one old book for the book sale. If you are late, go straight to the dining room. Library Day is for the fourth and fifth grade students.",
        listOf(
            mc("When is Library Day?", "on Sunday", "📅 Sunday", "📅 Tuesday", "📅 Friday"),
            mc("What time does it start?", "ten o'clock", "🕙 10:00", "🕗 8:00", "🕓 4:00"),
            mc("Where do the students meet?", "in the school library", "📚 the library", "⚽ the football field", "🚌 at the bus"),
            mc("What should the students bring?", "one old book", "📕 an old book", "🍎 an apple", "🎸 a guitar"),
            mc("What happens if you are late?", "go straight to the dining room", "Go to the dining room.", "Go home.", "Wait at the gate."),
            mc("Who is Library Day for?", "for the fourth and fifth grade", "The fourth and fifth grade students.", "All the parents.", "Only the teachers."),
        ),
    ),
    RtText(
        "Beach clean-up",
        "Good morning everyone! On Saturday we will clean the beach. We meet next to the big tree at seven o'clock in the morning. " +
            "Please bring a hat and gloves. If the weather is bad, we will meet next Saturday. Everyone in the village can help, children and adults!",
        listOf(
            mc("When do they clean the beach?", "On Saturday", "📅 Saturday", "📅 Monday", "📅 Wednesday"),
            mc("What time do they meet?", "seven o'clock", "🕖 7:00", "🕚 11:00", "🕔 5:00"),
            mc("Where do they meet?", "next to the big tree", "🌳 next to the big tree", "🛒 at the market", "🏫 at school"),
            mc("What should they bring?", "a hat and gloves", "🧢🧤 a hat and gloves", "🍕 pizza", "📒 a book"),
            mc("What happens if the weather is bad?", "we will meet next Saturday", "They will meet next Saturday.", "They will go to the zoo.", "They stay inside."),
            mc("Who can help?", "Everyone in the village", "Everyone in the village.", "Only the children.", "Only the teachers."),
        ),
    ),
    RtText(
        "Art class",
        "Hi class! Tomorrow we have art class in the garden. Please come at eleven o'clock. " +
            "Bring old clothes and a pencil, because we will paint flowers. If it is very windy, we will paint in the classroom. " +
            "All the students in our class can show their pictures to the parents on Friday.",
        listOf(
            mc("When is art class?", "Tomorrow we have art class", "📅 tomorrow", "📅 next week", "📅 today"),
            mc("What time should they come?", "eleven o'clock", "🕚 11:00", "🕑 2:00", "🕘 9:00"),
            mc("Where is art class?", "in the garden", "🌷 in the garden", "🏊 at the pool", "🛒 at the market"),
            mc("What should they bring?", "old clothes and a pencil", "👕✏️ old clothes and a pencil", "🧢 a hat", "💧 water"),
            mc("Why should they bring old clothes?", "because we will paint flowers", "Because they will paint flowers.", "Because it is cold.", "Because they will swim."),
            mc("Who can show their pictures to the parents?", "All the students in our class", "All the students in the class.", "Only the teacher.", "Only the girls."),
        ),
    ),
)

// ---------- Part 3: Reading ----------

val RT_READ = listOf(
    RtText(
        "A letter from Noa",
        "Hi Tom,\nHow are you? I am on a trip with my family in a small village. The village is very pretty. There are a lot of flowers and old buildings.\n" +
            "Today we went to the market. I bought candy for my little brother. He loves sweet things!\n" +
            "Tomorrow we go to the beach. My dad wants to swim, but the water is very cold.\n" +
            "What do you do on the holiday?\nBye,\nNoa",
        listOf(
            tf("Noa is in a big city.", false, "a small village"),
            tf("There are a lot of flowers in the village.", true, "a lot of flowers"),
            tf("Noa bought candy for her sister.", false, "candy for my little brother"),
            tf("The water at the beach is hot.", false, "the water is very cold"),
            fill("Noa is on a trip in a small ___.", "a small village", "village"),
            fill("Tomorrow Noa goes to the ___.", "Tomorrow we go to the beach", "beach"),
            ask("Who loves sweet things?", "He loves sweet things", "Noa's little brother.", "brother"),
            ask("Where did Noa go today?", "Today we went to the market", "To the market.", "market"),
        ),
    ),
    RtText(
        "A letter from Lily",
        "Hi Ben,\nThank you for the birthday card. It is very special!\n" +
            "Today I am at my grandma's house. She lives far from my home, so we came by bus.\n" +
            "Grandma has a garden with a lot of flowers. Her dog Max likes to play with a ball in the garden. He is so funny!\n" +
            "In the evening we make a cake with flour and sugar. Cake is my favorite food.\nWhat is your favorite food?\nBye,\nLily",
        listOf(
            tf("Lily is at home today.", false, "Today I am at my grandma's house"),
            tf("Grandma lives far from Lily.", true, "She lives far from my home"),
            tf("Max likes to play with a ball.", true, "likes to play with a ball"),
            tf("Lily wants to sit in front of the TV.", false, "In the evening we make a cake"),
            fill("Lily is at her grandma's ___ today.", "my grandma's house", "house"),
            fill("Lily's favorite food is ___.", "Cake is my favorite food", "cake"),
            fill("Max likes playing with a ___.", "play with a ball", "ball"),
            ask("How did Lily come to grandma?", "so we came by bus", "By bus.", "bus"),
            ask("What does Lily make in the evening?", "In the evening we make a cake", "A cake.", "cake"),
        ),
    ),
    RtText(
        "Visitors around the world",
        "We love visitors in Italy. Every Sunday our family comes to our flat for lunch. We eat pasta and pizza together. " +
            "After lunch the children play outside and the adults talk. When you visit a family in Italy, bring flowers or a sweet cake.\nMarco, Italy\n" +
            "In India, visitors take off their shoes at the door. We sit on the floor and eat with our right hand. " +
            "We give our visitors sweet tea. We always want our visitors to feel happy.\nPriya, India",
        listOf(
            mc("When does Marco's family come for lunch?", "Every Sunday", "every Sunday", "every Friday", "any time they want", "in the evening"),
            mc("What do Marco and Priya do with their visitors?", "eat", "eat with them", "clean the house", "play the piano", "go to the market"),
            mc("In India, visitors take off their shoes ___.", "at the door", "at the door", "in the kitchen", "in the garden", "on the sofa"),
            tf("In Italy, the children play outside after lunch.", true, "the children play outside"),
            tf("In India, people sit on chairs.", false, "We sit on the floor"),
            ask("What can you bring to a family in Italy?", "bring flowers or a sweet cake", "Flowers or a sweet cake.", "flower", "cake"),
            ask("What do visitors drink in India?", "sweet tea", "Sweet tea.", "tea"),
            ask("Where do people in India sit?", "We sit on the floor", "On the floor.", "floor"),
        ),
    ),
    RtText(
        "My name is Dan",
        "My name is Dan and I am eleven years old. I live in a flat in a tall building. My flat is on the tenth floor.\n" +
            "My school is not far, so I walk there every day. After school I play the guitar. I also like football. " +
            "My goal is to play in a big team.\nOn Fridays I help my mom. We make bread with flour and water.",
        listOf(
            tf("Dan lives in a house with a garden.", false, "I live in a flat"),
            tf("Dan's school is far from his home.", false, "My school is not far"),
            tf("Dan walks to school.", true, "I walk there every day"),
            mc("What does Dan do after school?", "After school I play the guitar", "He plays the guitar.", "He plays the piano.", "He goes to the market.", "He studies English."),
            fill("Dan is ___ years old.", "eleven years old", "eleven", "11"),
            fill("Dan's flat is on the ___ floor.", "on the tenth floor", "tenth", "10th"),
            ask("What is Dan's goal?", "My goal is to play in a big team", "To play in a big team.", "team"),
            ask("What do Dan and his mom make on Fridays?", "We make bread", "Bread.", "bread"),
        ),
    ),
    RtText(
        "A message from Maya",
        "Hi Shira,\nI am so happy! Today is a special day. It is my birthday and I am twelve.\n" +
            "In the morning my mom gave me a present: a new piano book. My brother sang a song for me.\n" +
            "In the afternoon my friends come to our house. We will play outside and eat pizza. Pizza is my favorite food.\n" +
            "Can you come too? The party starts at five o'clock.\nLove,\nMaya",
        listOf(
            tf("Today is Maya's birthday.", true, "It is my birthday"),
            tf("Maya is eleven years old.", false, "I am twelve"),
            tf("Maya's sister sang a song.", false, "My brother sang a song"),
            mc("What did Maya get from her mom?", "a new piano book", "a piano book", "a guitar", "a cake", "a dog"),
            fill("The party starts at ___ o'clock.", "five o'clock", "five", "5"),
            fill("Maya's favorite food is ___.", "Pizza is my favorite food", "pizza"),
            ask("What will the friends do at the party?", "We will play outside and eat pizza", "They will play outside and eat pizza.", "play", "pizza"),
        ),
    ),
    // ---- New texts (Daniel 26.12: she knew the first five by heart). Append only: keys are by index. ----
    RtText(
        "A letter from Yoni",
        "Hi Dana,\nHow are you? We moved to a new flat last month. It is in a big building in the city. My room is small, but it is very pretty.\n" +
            "There is a new sofa in the living room and a big bathroom with a blue toilet.\n" +
            "My new school is far from the flat, so I go by bus. My teacher is very nice. She teaches English and music.\n" +
            "Come and visit soon!\nBye,\nYoni",
        listOf(
            tf("Yoni moved to a new flat.", true, "We moved to a new flat"),
            tf("Yoni's room is very big.", false, "My room is small"),
            tf("Yoni walks to his new school.", false, "so I go by bus"),
            mc("What is in the living room?", "There is a new sofa", "a new sofa", "a piano", "a guitar", "a dog"),
            fill("Yoni moved to the new flat last ___.", "last month", "month"),
            fill("Yoni's teacher teaches English and ___.", "She teaches English and music", "music"),
            ask("Where is the new flat?", "It is in a big building in the city", "In a big building in the city.", "building", "city"),
            ask("How does Yoni go to school?", "so I go by bus", "By bus.", "bus"),
        ),
    ),
    RtText(
        "Our class trip",
        "Our Class Trip\nOn the first of April our class went on a trip to a village near the sea. We left school at seven o'clock in the morning.\n" +
            "In the village there is a big market. The people there sell fruit, bread and sweet candy. We bought apples and bananas.\n" +
            "After lunch we played football on the beach. Tom kicked the ball very far! At four o'clock we went back to school. Everyone was tired but happy.",
        listOf(
            tf("The class went on a trip in April.", true, "On the first of April"),
            tf("The class left school at nine o'clock.", false, "We left school at seven o'clock"),
            mc("What do people sell at the market?", "sell fruit, bread and sweet candy", "fruit, bread and candy", "shoes and hats", "books and cards", "pizza and pasta"),
            mc("What did the children do after lunch?", "we played football on the beach", "They played football.", "They went to a museum.", "They sang songs.", "They slept."),
            fill("Tom kicked the ball very ___.", "Tom kicked the ball very far", "far"),
            fill("The village is near the ___.", "a village near the sea", "sea"),
            ask("What did the children buy?", "We bought apples and bananas", "Apples and bananas.", "apple", "banana"),
            ask("When did they go back to school?", "At four o'clock we went back to school", "At four o'clock.", "four", "4"),
        ),
    ),
    RtText(
        "Hobbies around the world",
        "What is your hobby?\nMy name is Kenji and I live in Japan. My hobby is music. I play the piano every day after school. " +
            "On Saturday I study with a piano teacher. My goal is to play in a big concert.\nKenji, Japan\n" +
            "I am Sara and I live in Israel. My hobby is sport. I like football and swimming. In the summer I swim in the sea every morning. " +
            "In the winter I play football with other girls from my class.\nSara, Israel",
        listOf(
            mc("Where does Kenji live?", "I live in Japan", "in Japan", "in Israel", "in Italy", "in India"),
            mc("What is Sara's hobby?", "My hobby is sport", "sport", "music", "books", "cooking"),
            mc("When does Kenji play the piano?", "every day after school", "every day after school", "only on Saturday", "in the morning", "never"),
            tf("Kenji's goal is to play in a big concert.", true, "My goal is to play in a big concert"),
            tf("Sara swims in the sea in the winter.", false, "In the summer I swim in the sea"),
            ask("Who does Sara play football with?", "with other girls from my class", "With other girls from her class.", "girl"),
            ask("What does Kenji do on Saturday?", "On Saturday I study with a piano teacher", "He studies with a piano teacher.", "piano", "teacher", "stud"),
            ask("Where does Sara swim?", "I swim in the sea", "In the sea.", "sea"),
        ),
    ),
    RtText(
        "A letter from Grandpa",
        "Dear Lia,\nThank you for your card and for the pretty flowers. I put them on the table in the dining room.\n" +
            "Today is a cold day, so I am inside. I am reading a book about trains. Then I will make soup for dinner.\n" +
            "Next month you are fourteen! What present do you want? A guitar or a new bike?\nI hope to see you soon.\nLove,\nGrandpa",
        listOf(
            tf("Lia sent Grandpa a card.", true, "Thank you for your card"),
            tf("Today is a hot day.", false, "Today is a cold day"),
            tf("Grandpa is outside today.", false, "so I am inside"),
            mc("Where are the flowers?", "on the table in the dining room", "in the dining room", "in the bathroom", "in the garden", "on the sofa"),
            mc("What is Grandpa's book about?", "a book about trains", "trains", "flowers", "football", "food"),
            fill("Next month Lia will be ___ years old.", "Next month you are fourteen", "fourteen", "14"),
            fill("Grandpa will make ___ for dinner.", "Then I will make soup for dinner", "soup"),
            ask("What presents does Grandpa ask about?", "A guitar or a new bike?", "A guitar or a new bike.", "guitar", "bike"),
        ),
    ),
    RtText(
        "The school library",
        "Welcome to the School Library!\nThe library is on the second floor, next to the music room. It is open every day from eight o'clock to three o'clock. " +
            "On Friday it closes at twelve o'clock.\nStudents can take two books for two weeks. Please do not eat or drink in the library. " +
            "You can read, study or do your homework there.\nEvery month there is a special story day for the first grade.",
        listOf(
            mc("Where is the library?", "next to the music room", "next to the music room", "next to the gym", "in the garden", "near the gate"),
            mc("When does the library close on Friday?", "On Friday it closes at twelve o'clock", "at twelve o'clock", "at three o'clock", "at eight o'clock", "at five o'clock"),
            tf("Students can eat in the library.", false, "Please do not eat or drink in the library"),
            tf("Students can take two books.", true, "Students can take two books"),
            fill("Students can take books for two ___.", "for two weeks", "weeks", "week"),
            fill("You can read, study or do your ___ there.", "do your homework there", "homework"),
            ask("Who is the special story day for?", "a special story day for the first grade", "For the first grade.", "first"),
            ask("When is the library open?", "from eight o'clock to three o'clock", "Every day from eight o'clock to three o'clock.", "eight", "8"),
        ),
    ),
    RtText(
        "A message from Omer",
        "Hi Gal,\nI am sorry I didn't come to school today. I was sick and I stayed at home.\n" +
            "Can you tell me about the English test? Is it on Monday or on Tuesday? What subject is the science homework about?\n" +
            "Tomorrow I am ready to come back. Let's play football at the end of the day, like every Thursday.\nSee you soon,\nOmer",
        listOf(
            tf("Omer was at school today.", false, "I didn't come to school today"),
            tf("Omer was sick.", true, "I was sick"),
            mc("Where was Omer today?", "I stayed at home", "at home", "at school", "at the park", "at his grandma's house"),
            mc("What does Omer want to know?", "Can you tell me about the English test?", "about the English test", "about the party", "about the trip", "about the market"),
            fill("Omer wants to play ___ tomorrow.", "Let's play football", "football"),
            fill("They play football every ___.", "like every Thursday", "Thursday"),
            ask("Why did Omer stay at home?", "I was sick and I stayed at home", "Because he was sick.", "sick"),
            ask("When do they play football?", "at the end of the day", "At the end of the day.", "end"),
        ),
    ),
    RtText(
        "The City Zoo",
        "The City Zoo\nThe City Zoo is a great place for a family trip. There are more than a hundred animals!\n" +
            "The elephants are very big and they like water. The monkeys are funny. They jump and throw bananas. In the bird house there are birds of many colors.\n" +
            "The zoo is open from nine o'clock in the morning. Children under six do not pay. Please do not give food to the animals.",
        listOf(
            tf("There are more than a hundred animals in the zoo.", true, "There are more than a hundred animals"),
            tf("The elephants are small.", false, "The elephants are very big"),
            mc("What do the monkeys throw?", "They jump and throw bananas", "bananas", "balls", "flowers", "water"),
            mc("When does the zoo open?", "open from nine o'clock in the morning", "at nine o'clock", "at seven o'clock", "at noon", "in the evening"),
            fill("The elephants like ___.", "they like water", "water"),
            fill("The monkeys are ___.", "The monkeys are funny", "funny"),
            ask("Who does not pay?", "Children under six do not pay", "Children under six.", "children", "six"),
            ask("What can't you give to the animals?", "do not give food to the animals", "Food.", "food"),
        ),
    ),
    RtText(
        "A letter from Emma",
        "Hi Ella,\nI have a new hobby! I take photos of birds and flowers. My dad gave me a camera for my birthday.\n" +
            "Every Saturday we go to the park near our village. I wait for the birds very quietly. Last week I saw a big white bird next to the water.\n" +
            "My sister thinks it is boring, but I love it. What is your hobby?\nWrite soon,\nEmma",
        listOf(
            tf("Emma's new hobby is taking photos.", true, "I take photos of birds and flowers"),
            tf("Emma's mom gave her a camera.", false, "My dad gave me a camera"),
            tf("Emma's sister loves the hobby too.", false, "My sister thinks it is boring"),
            mc("When does Emma go to the park?", "Every Saturday", "every Saturday", "every day", "every Monday", "in the evening"),
            mc("What did Emma see last week?", "I saw a big white bird", "a big white bird", "a small dog", "a red flower", "a black cat"),
            fill("Emma got a camera for her ___.", "a camera for my birthday", "birthday"),
            fill("The park is near Emma's ___.", "the park near our village", "village"),
            ask("How does Emma wait for the birds?", "I wait for the birds very quietly", "Very quietly.", "quiet"),
        ),
    ),
    RtText(
        "School news",
        "School News: October\nThis month the fifth grade students will plant a garden behind the school. Every class will get a small part of the garden.\n" +
            "On the twentieth of October there is a book sale in the dining room. Students can sell old books and buy other books. The money is for the school trip.\n" +
            "In September the students of our school won a prize in a music contest. Well done!",
        listOf(
            mc("Who will plant the garden?", "the fifth grade students will plant a garden", "the fifth grade students", "the teachers", "the parents", "the first grade"),
            mc("Where is the book sale?", "a book sale in the dining room", "in the dining room", "in the library", "in the garden", "in the classroom"),
            tf("The garden is in front of the school.", false, "a garden behind the school"),
            tf("The money from the sale is for the school trip.", true, "The money is for the school trip"),
            fill("Every class will get a small part of the ___.", "Every class will get a small part of the garden", "garden"),
            fill("Students can sell old ___.", "Students can sell old books", "books", "book"),
            ask("When did the students win a prize?", "In September the students", "In September.", "september"),
            ask("What did the students win?", "won a prize in a music contest", "A prize in a music contest.", "prize"),
        ),
    ),
    RtText(
        "My best friend",
        "My name is Mia. I am ten years old and I live in Israel. My best friend is Ron. He lives in the same building, in the flat next to my flat.\n" +
            "We go to the same class. Our favorite subject is English. After school we do our homework together and then we play outside.\n" +
            "Ron has a dog. Its name is Lucky. Lucky is seventeen months old and he likes to run in the garden.",
        listOf(
            tf("Mia and Ron live in the same building.", true, "He lives in the same building"),
            tf("Ron is in another class.", false, "We go to the same class"),
            tf("Mia is eleven years old.", false, "I am ten years old"),
            mc("What is their favorite subject?", "Our favorite subject is English", "English", "math", "science", "music"),
            mc("What do they do after school?", "we do our homework together", "homework, then they play outside", "they go to the market", "they watch TV", "they go to the beach"),
            fill("Ron's dog is ___ months old.", "Lucky is seventeen months old", "seventeen", "17"),
            fill("Lucky likes to run in the ___.", "he likes to run in the garden", "garden"),
            ask("Where does Mia live?", "I live in Israel", "In Israel.", "israel"),
        ),
    ),
)

// ---------- Part 2: Complete the sentences (word bank) ----------

/** A word bank of list words, and sentences: (sentence with ___, the missing word). */
data class RtBank(val words: List<String>, val sentences: List<Pair<String, String>>)

val RT_BANKS = listOf(
    RtBank(
        listOf("give", "study", "goal", "hear", "sweet", "far", "same", "outside", "flour", "ready"),
        listOf(
            "Please talk louder. I can't ___ you." to "hear",
            "Tom and I are in the ___ class. We sit together." to "same",
            "Are you ___ for the trip? The bus is here!" to "ready",
            "This candy is very ___." to "sweet",
            "My grandma lives ___ away, so we go by car." to "far",
            "Can you ___ me a pen, please?" to "give",
            "It's a sunny day. Let's play ___." to "outside",
            "I need to ___ for the math test." to "study",
            "To make a cake you need eggs and ___." to "flour",
            "He kicked the ball into the ___!" to "goal",
            "The TV is too loud. I can't ___ my mom." to "hear",
            "We have the ___ bag. Mine is red and yours is red too." to "same",
        ),
    ),
    RtBank(
        listOf("village", "market", "pretty", "special", "throw", "candy", "flat", "guitar", "building", "wait"),
        listOf(
            "We buy fruit and vegetables at the ___." to "market",
            "Don't ___ the ball in the house!" to "throw",
            "She plays the ___ in the school band." to "guitar",
            "My family lives in a small ___ on the third floor." to "flat",
            "Our school is a big ___ with four floors." to "building",
            "Today is my birthday. It is a ___ day!" to "special",
            "Your new dress is very ___." to "pretty",
            "Please ___ for me at the door." to "wait",
            "My grandpa lives in a small ___ with a lot of trees." to "village",
            "Children love to eat ___." to "candy",
        ),
    ),
    RtBank(
        listOf("present", "trip", "piano", "kick", "soon", "teach", "sell", "every", "song", "hobby"),
        listOf(
            "I gave my friend a ___ for her birthday." to "present",
            "We go on a school ___ to the beach." to "trip",
            "My ___ is drawing. I draw every day." to "hobby",
            "I play the ___ in the music room." to "piano",
            "___ the ball to me!" to "kick",
            "The teachers ___ us English." to "teach",
            "They ___ fruit at the market." to "sell",
            "I brush my teeth ___ day." to "every",
            "We sing a ___ in class." to "song",
            "Bye! See you ___!" to "soon",
        ),
    ),
    RtBank(
        listOf("classroom", "bathroom", "dining room", "toilet", "sofa", "subject", "student", "year", "month", "date"),
        listOf(
            "We eat dinner in the ___." to "dining room",
            "My favorite ___ at school is English." to "subject",
            "There are thirty children in our ___." to "classroom",
            "I sit on the ___ and watch TV." to "sofa",
            "December is the last ___ of the year." to "month",
            "Wash your hands in the ___." to "bathroom",
            "I am a ___ in the fifth grade." to "student",
            "What is the ___ today? It's the fourth of January." to "date",
            "There are twelve months in a ___." to "year",
            "Where is the ___? I need to go!" to "toilet",
        ),
    ),
    RtBank(
        listOf("a lot of", "about", "age", "also", "card", "do", "end", "everyone", "flower", "for"),
        listOf(
            "There are ___ people at the beach today." to "a lot of",
            "This book is ___ dogs." to "about",
            "What is your ___? I am eleven." to "age",
            "I like football. I ___ like tennis." to "also",
            "I wrote a birthday ___ for my mom." to "card",
            "What do you ___ after school?" to "do",
            "The ___ of the movie was very sad." to "end",
            "___ in my class likes the new teacher." to "everyone",
            "This ___ is red and pretty." to "flower",
            "This present is ___ you!" to "for",
        ),
    ),
    RtBank(
        listOf("her", "their", "I'm sorry", "Israel", "like", "other", "play", "then", "thing", "a hundred"),
        listOf(
            "Dana has a dog. ___ dog is big." to "her",
            "The children love ___ teacher." to "their",
            "___. I broke your pencil." to "I'm sorry",
            "I live in ___." to "Israel",
            "I ___ pizza. It's my favorite food." to "like",
            "This pen is red. The ___ pen is blue." to "other",
            "Let's ___ football in the park." to "play",
            "First we eat, and ___ we go to the park." to "then",
            "What is this ___? I don't know." to "thing",
            "Ten times ten is ___." to "a hundred",
        ),
    ),
    RtBank(
        listOf("thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "thirty", "forty"),
        listOf(
            "My big brother is ___ years old. (13)" to "thirteen",
            "There are ___ girls in my class. (14)" to "fourteen",
            "The bus comes in ___ minutes. (15)" to "fifteen",
            "My sister is ___. (16)" to "sixteen",
            "I have ___ pencils in my bag. (17)" to "seventeen",
            "You can drive a car at ___. (18)" to "eighteen",
            "There are ___ students on the trip. (19)" to "nineteen",
            "Ten and ten is ___. (20)" to "twenty",
            "There are ___ days in November. (30)" to "thirty",
            "My dad is ___ years old. (40)" to "forty",
        ),
    ),
    RtBank(
        listOf("fifty", "sixty", "seventy", "eighty", "ninety", "a hundred", "twenty", "thirty", "forty", "fifteen"),
        listOf(
            "There are ___ minutes in an hour. (60)" to "sixty",
            "My grandma is ___ years old. (70)" to "seventy",
            "The book has ___ pages. (50)" to "fifty",
            "My grandpa is ___. (80)" to "eighty",
            "I got ___ on the test! (90)" to "ninety",
            "I got ___ on the test! Very good! (100)" to "a hundred",
            "There are ___ students in the class. (30)" to "thirty",
            "Five and fifteen is ___. (20)" to "twenty",
        ),
    ),
    RtBank(
        listOf("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"),
        listOf(
            "The first month of the year is ___." to "January",
            "The second month of the year is ___." to "February",
            "The third month of the year is ___." to "March",
            "The fourth month of the year is ___." to "April",
            "The fifth month of the year is ___." to "May",
            "The sixth month of the year is ___." to "June",
            "The seventh month of the year is ___." to "July",
            "The eighth month of the year is ___." to "August",
            "School starts in ___. It is the ninth month." to "September",
            "The tenth month of the year is ___." to "October",
            "The eleventh month of the year is ___." to "November",
            "The last month of the year is ___." to "December",
        ),
    ),
)

// ---------- Part 2: Sort the words (places / verbs / adjectives / food) ----------

/**
 * The columns, like in the test: English name, Hebrew name (plural, and one of them), what it is,
 * and an English sentence to try the word in. Hebrew and English are kept apart so that each shows
 * in its own direction (mixed in one line, the "___" jumped to the wrong side: Shahar's reports).
 */
enum class RtCat(val en: String, val he: String, val one: String, val what: String, val frame: String) {
    PLACE("places", "מקומות", "מקום", "מקום שאפשר ללכת אליו", "I am at the ___"),
    VERB("verbs", "פעלים", "פועל", "משהו שעושים", "I can ___"),
    ADJ("adjectives", "תארים", "תואר", "מילה שמתארת איך משהו", "It is ___"),
    FOOD("food", "אוכל", "אוכל", "משהו שאוכלים", "I eat ___"),
    ;
    /** The Hebrew part of the tip: what it is. */
    val how: String get() = "$one = $what. בודקים במשפט:"
}

/**
 * The adjectives in real, different sentences (not always "It is very ___", Daniel 21.12: an
 * adjective does not need "very", and one pattern teaches the wrong thing).
 */
val RT_ADJ_EX: Map<String, String> = mapOf(
    "pretty" to "She has a pretty dress.", "special" to "Today is a special day.", "sweet" to "The cake is sweet.",
    "ready" to "I am ready for school.", "big" to "We live in a big house.", "small" to "The cat is small.",
    "cold" to "The water is cold.", "hot" to "It is hot today.", "happy" to "I am happy.",
    "funny" to "This is a funny movie.", "beautiful" to "What a beautiful flower!", "tall" to "My dad is tall.",
)

/** The word in a sentence of [cat]: a real sentence for an adjective of that column, else the column's pattern. */
fun rtCatExample(cat: RtCat, word: String): String =
    (if (cat == RtCat.ADJ) RT_ADJ_EX[word] else null) ?: cat.frame.replace("___", word)

/** Words to sort: the test's kind of words, mostly from her list. */
val RT_SORT: List<Pair<String, RtCat>> = listOf(
    "village" to RtCat.PLACE, "market" to RtCat.PLACE, "building" to RtCat.PLACE, "flat" to RtCat.PLACE,
    "classroom" to RtCat.PLACE, "bathroom" to RtCat.PLACE, "park" to RtCat.PLACE, "school" to RtCat.PLACE,
    "beach" to RtCat.PLACE, "garden" to RtCat.PLACE, "city" to RtCat.PLACE, "dining room" to RtCat.PLACE,
    "throw" to RtCat.VERB, "sing" to RtCat.VERB, "do" to RtCat.VERB, "give" to RtCat.VERB, "study" to RtCat.VERB,
    "hear" to RtCat.VERB, "kick" to RtCat.VERB, "sell" to RtCat.VERB, "teach" to RtCat.VERB, "wait" to RtCat.VERB,
    "play" to RtCat.VERB, "swim" to RtCat.VERB, "read" to RtCat.VERB, "buy" to RtCat.VERB,
    "pretty" to RtCat.ADJ, "special" to RtCat.ADJ, "sweet" to RtCat.ADJ, "ready" to RtCat.ADJ, "big" to RtCat.ADJ,
    "small" to RtCat.ADJ, "cold" to RtCat.ADJ, "hot" to RtCat.ADJ, "happy" to RtCat.ADJ, "funny" to RtCat.ADJ,
    "beautiful" to RtCat.ADJ, "tall" to RtCat.ADJ,
    "candy" to RtCat.FOOD, "flour" to RtCat.FOOD, "bread" to RtCat.FOOD, "apple" to RtCat.FOOD, "banana" to RtCat.FOOD,
    "cake" to RtCat.FOOD, "pizza" to RtCat.FOOD, "sandwich" to RtCat.FOOD, "milk" to RtCat.FOOD, "cheese" to RtCat.FOOD,
    "egg" to RtCat.FOOD, "rice" to RtCat.FOOD,
)

/** Hebrew for the sort words that are not in her list. */
val RT_HE = mapOf(
    "park" to "פארק", "school" to "בית ספר", "beach" to "חוף ים", "garden" to "גינה", "city" to "עיר",
    "sing" to "לשיר", "swim" to "לשחות", "read" to "לקרוא", "buy" to "לקנות", "big" to "גדול", "small" to "קטן",
    "cold" to "קר", "hot" to "חם", "happy" to "שמח", "funny" to "מצחיק", "beautiful" to "יפה", "tall" to "גבוה",
    "bread" to "לחם", "apple" to "תפוח", "banana" to "בננה", "cake" to "עוגה", "pizza" to "פיצה", "sandwich" to "כריך",
    "milk" to "חלב", "cheese" to "גבינה", "egg" to "ביצה", "rice" to "אורז",
)

/** Hebrew of a word (her list first). */
fun rtHe(en: String): String = WORDS.firstOrNull { it.en.equals(en, true) }?.he ?: RT_HE[en.lowercase()] ?: ""

// ---------- Part 2: Choose the correct picture ----------

/** A sentence and two pictures (emoji): the first is the right one (shuffled on screen). */
val RT_PICS: List<Triple<String, String, String>> = listOf(
    Triple("I have one big candy.", "🍬", "🍬🍬🍬🍬"),
    Triple("There are three apples.", "🍎🍎🍎", "🍎"),
    Triple("The boy is happy.", "😀", "😢"),
    Triple("It is a rainy day.", "🌧️", "☀️"),
    Triple("There are a lot of flowers in the garden.", "🌷🌸🌼🌻🌺", "🌷"),
    Triple("She plays the guitar.", "🎸", "🎹"),
    Triple("They live in a small village.", "🏡🌳🐄", "🏙️"),
    Triple("The children are playing outside.", "⚽🌳☀️", "📺🛋️"),
    Triple("It's eight o'clock.", "🕗", "🕑"),
    Triple("We are at the beach.", "🏖️", "🏔️"),
    Triple("My flat is in a tall building.", "🏢", "🏠"),
    Triple("The cat is sleeping.", "🐈💤", "🐈⚽"),
    Triple("I'm eating a sweet cake.", "🍰", "🥗"),
    Triple("There are two cars on the street.", "🚗🚗", "🚌"),
)

// ---------- Question words ----------

/** Question words and their Hebrew. */
val RT_QWORDS = listOf(
    "When" to "מתי", "Where" to "איפה", "Who" to "מי", "Why" to "למה", "What" to "מה",
    "What time" to "באיזו שעה", "How many" to "כמה", "Which" to "איזה",
)

/** What kind of answer a question wants. */
enum class RtAns(val answers: List<String>) {
    WHEN(listOf("On Friday.", "On Sunday.", "Tomorrow.", "In July.", "Every Monday.")),
    WHERE(listOf("At the school gate.", "In the park.", "In a small village.", "At the market.", "In the classroom.")),
    WHO(listOf("My teacher.", "Noa and Dan.", "All the students.", "My grandma.", "The children.")),
    WHY(listOf("Because it is hot.", "Because I am tired.", "Because she likes cake.", "Because it is raining.")),
    TIME(listOf("At eight o'clock.", "At four o'clock.", "At half past nine.")),
    MANY(listOf("Three.", "Twenty students.", "A lot.", "Two dogs.")),
}

/**
 * A question, the kind of answer it wants, and its own answer that makes sense for it (a random
 * answer of the right kind could be silly: "Where does Emma live? In the classroom." Shahar 21.12).
 */
data class RtQwQ(val question: String, val kind: RtAns, val answer: String)

val RT_QW: List<RtQwQ> = listOf(
    RtQwQ("When is the party?", RtAns.WHEN, "On Friday."),
    RtQwQ("Where do the students meet?", RtAns.WHERE, "At the school gate."),
    RtQwQ("Who is the letter for?", RtAns.WHO, "My grandma."),
    RtQwQ("Why do the students bring water?", RtAns.WHY, "Because it is hot."),
    RtQwQ("What time does the trip start?", RtAns.TIME, "At eight o'clock."),
    RtQwQ("How many boats are there?", RtAns.MANY, "Three."),
    RtQwQ("When can friends visit?", RtAns.WHEN, "Every Sunday."),
    RtQwQ("Where does Emma live?", RtAns.WHERE, "In a small village."),
    RtQwQ("Who sang a song?", RtAns.WHO, "The children."),
    RtQwQ("Why is Lily happy?", RtAns.WHY, "Because it is her birthday."),
    RtQwQ("What time does the bus leave?", RtAns.TIME, "At half past nine."),
    RtQwQ("How many students are in the class?", RtAns.MANY, "Twenty students."),
    RtQwQ("Where do visitors put their shoes?", RtAns.WHERE, "At the door."),
    RtQwQ("When is Sports Day?", RtAns.WHEN, "On Thursday."),
    RtQwQ("Who can come to the concert?", RtAns.WHO, "All the students."),
    RtQwQ("Why do they stay inside?", RtAns.WHY, "Because it is raining."),
)

// ---------- Part 4: Writing (There is / There are + adjective) ----------

/** A picture (emoji), a model sentence, and the thing in it (singular, plural). */
data class RtWrite(val emoji: String, val sentence: String, val noun: String, val plural: String)

val RT_WRITE = listOf(
    RtWrite("🌳", "There is a big tree.", "tree", "trees"),
    RtWrite("🦆🦆", "There are two small ducks.", "duck", "ducks"),
    RtWrite("⚽", "There is a small ball.", "ball", "balls"),
    RtWrite("🐈🐈", "There are two funny cats.", "cat", "cats"),
    RtWrite("🪁", "There is a pretty kite.", "kite", "kites"),
    RtWrite("🚲", "There is a red bike.", "bike", "bikes"),
    RtWrite("🌸🌸🌸", "There are three pretty flowers.", "flower", "flowers"),
    RtWrite("👧", "There is a happy girl.", "girl", "girls"),
    RtWrite("🏠", "There is a small house.", "house", "houses"),
    RtWrite("🏢", "There is a tall building.", "building", "buildings"),
    RtWrite("🍎🍎🍎🍎", "There are four red apples.", "apple", "apples"),
    RtWrite("🐶", "There is a funny dog.", "dog", "dogs"),
    RtWrite("👦👦", "There are two happy boys.", "boy", "boys"),
    RtWrite("⛵⛵⛵", "There are three white boats.", "boat", "boats"),
    RtWrite("🦋🦋", "There are two beautiful butterflies.", "butterfly", "butterflies"),
    RtWrite("🪑", "There is an old bench.", "bench", "benches"),
)

/** Adjectives she can use when writing. */
val RT_ADJ = setOf(
    "big", "small", "little", "tall", "short", "long", "pretty", "beautiful", "happy", "sad", "funny", "nice", "old", "new", "young",
    "red", "blue", "green", "yellow", "white", "black", "brown", "pink", "orange", "purple", "gray", "grey",
    "hot", "cold", "sweet", "special", "clean", "dirty", "fast", "slow", "good", "great", "cute", "lovely", "fat", "thin",
)

/** "a / an / one" goes after There is; a number or many after There are. */
val RT_MANY = setOf("two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "many", "some", "lots", "a", "2", "3", "4", "5", "6", "7", "8", "9", "10")

// ---------- Words step by step (Daniel): the word alone, then a short sentence, then test sentences ----------

/** A short, easy sentence for every list word (___ = the word). */
val RT_SHORT: Map<String, String> = mapOf(
    "a hundred" to "I have ___ shekels. (100)",
    "a lot of" to "I have ___ toys.",
    "about" to "The book is ___ cats.",
    "age" to "What is your ___?",
    "also" to "I ___ like cake.",
    "April" to "My birthday is in ___.",
    "August" to "It is hot in ___.",
    "bathroom" to "I wash in the ___.",
    "building" to "This ___ is tall.",
    "candy" to "I love ___.",
    "card" to "I got a birthday ___.",
    "classroom" to "We learn in the ___.",
    "date" to "What is the ___ today?",
    "December" to "It is cold in ___.",
    "dining room" to "We eat in the ___.",
    "do" to "What do you ___?",
    "eighteen" to "I have ___ pens. (18)",
    "eighty" to "Grandpa is ___. (80)",
    "end" to "This is the ___ of the story.",
    "every" to "I read ___ day.",
    "everyone" to "Hello ___!",
    "far" to "The sea is ___.",
    "February" to "___ is a short month.",
    "fifteen" to "I have ___ books. (15)",
    "fifty" to "I have ___ shekels. (50)",
    "flat" to "I live in a ___.",
    "flour" to "Bread has ___ in it.",
    "flower" to "The ___ is red.",
    "for" to "This is ___ you.",
    "forty" to "Mom is ___. (40)",
    "fourteen" to "She is ___. (14)",
    "give" to "___ me the ball.",
    "goal" to "He scored a ___!",
    "guitar" to "I play the ___.",
    "hear" to "I can ___ music.",
    "her" to "This is ___ bag.",
    "hobby" to "My ___ is music.",
    "I'm sorry" to "___. It was me.",
    "Israel" to "I live in ___.",
    "January" to "___ is the first month.",
    "July" to "We swim in ___.",
    "June" to "School ends in ___.",
    "kick" to "___ the ball!",
    "like" to "I ___ dogs.",
    "March" to "My birthday is in ___.",
    "market" to "We go to the ___.",
    "May" to "It is warm in ___.",
    "month" to "A ___ has 30 days.",
    "nineteen" to "I have ___ cards. (19)",
    "ninety" to "Grandma is ___. (90)",
    "November" to "It rains in ___.",
    "October" to "The holiday is in ___.",
    "other" to "Give me the ___ pen.",
    "outside" to "We play ___.",
    "piano" to "I play the ___.",
    "play" to "Let's ___ a game.",
    "present" to "This ___ is for you.",
    "pretty" to "She is very ___.",
    "ready" to "I am ___ to go.",
    "same" to "We have the ___ shoes.",
    "sell" to "They ___ bread.",
    "September" to "School starts in ___.",
    "seventeen" to "He is ___. (17)",
    "seventy" to "Grandpa is ___. (70)",
    "sixteen" to "She is ___. (16)",
    "sixty" to "I have ___ stickers. (60)",
    "sofa" to "Sit on the ___.",
    "song" to "I like this ___.",
    "soon" to "See you ___!",
    "special" to "It is a ___ day.",
    "student" to "I am a ___.",
    "study" to "I ___ English.",
    "subject" to "Math is my best ___.",
    "sweet" to "The cake is ___.",
    "teach" to "Teachers ___ us.",
    "their" to "This is ___ house.",
    "then" to "I eat, ___ I sleep.",
    "thing" to "What is this ___?",
    "thirteen" to "I am ___. (13)",
    "thirty" to "There are ___ kids. (30)",
    "throw" to "___ the ball to me.",
    "toilet" to "Where is the ___?",
    "trip" to "We go on a ___.",
    "twenty" to "I have ___ shekels. (20)",
    "village" to "I live in a small ___.",
    "wait" to "___ for me, please!",
    "year" to "Happy new ___!",
)
