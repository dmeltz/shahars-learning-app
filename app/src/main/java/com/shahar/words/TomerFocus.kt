package com.shahar.words

/*
 * Steering Tomer to what he doesn't know yet (Daniel, 7.12): the boss gives the weakest job and opens
 * it straight on the weakest sounds stage / prep area, math rounds bring more of the kinds he gets
 * wrong, and the mixed prep round gives more room to the weakest area.
 * Every score is 0..1: the share he knows (level 3 and up counts as known, lower levels count part way).
 */

/** How well one level key is known: level 0 -> 0, level 3 or more -> 1. */
private fun mastery(key: String): Double = minOf(Store.levels[key] ?: 0, 3) / 3.0

private fun share(known: Int, total: Int): Double = if (total == 0) 1.0 else known.toDouble() / total

/** The sounds stage to work on: the first one (in order) he doesn't know well yet, or else the weakest. */
fun focusStage(): PStage {
    val stages = phonicsStages()
    return stages.firstOrNull { share(stageKnown(it), it.items.size) < 0.8 }
        ?: stages.minBy { share(stageKnown(it), it.items.size) }
}

fun prepAreaScore(a: PrepArea): Double = when (a) {
    PrepArea.VOCAB -> share(heKnown(), HE_WORDS.size)
    PrepArea.MATH -> MATH_KINDS.map { mastery("math:$it") }.average()
    PrepArea.STORY -> WP_IDS.map { mastery("wp:$it") }.average()
    PrepArea.READING -> PASSAGES.map { mastery(readingKey(it)) }.average()
    PrepArea.MIX -> 1.0
}

/** The prep area he knows least (the mixed round is never the boss's pick). */
fun weakestPrepArea(): PrepArea =
    listOf(PrepArea.VOCAB, PrepArea.MATH, PrepArea.STORY, PrepArea.READING).minBy { prepAreaScore(it) }

/** How well he knows a whole job: the boss gives the lowest first. */
fun jobScore(t: WorkTask): Double = when (t) {
    WorkTask.ENGLISH -> share(Store.knownCount(), Store.words.size)
    WorkTask.PHONICS -> focusStage().let { share(stageKnown(it), it.items.size) }
    WorkTask.PREP -> prepAreaScore(weakestPrepArea())
    WorkTask.SCIENCE, WorkTask.DICTATION, WorkTask.RETEST -> 0.0
}

/** Where the boss's job opens: a sounds stage id or a prep area name (null for the others). */
fun jobFocus(t: WorkTask): String? = when (t) {
    WorkTask.PHONICS -> focusStage().id
    WorkTask.PREP -> weakestPrepArea().name
    else -> null
}

/** How the boss names the focus, e.g. "בשלב 3. קוראים מילים". */
fun focusTitle(t: WorkTask, focus: String?): String? = when {
    focus == null -> null
    t == WorkTask.PHONICS -> phonicsStages().firstOrNull { it.id == focus }?.title
    t == WorkTask.PREP -> PrepArea.entries.firstOrNull { it.name == focus }?.let { "${it.emoji} ${it.title}" }
    else -> null
}
