# Polymathers

A free learning workspace where people build lasting, connected knowledge across subjects from real books. It can optionally feed a Mind stat in Awaken, the owner's fitness-quest app.

## Content

**Subject**:
A field of knowledge, such as Mathematics or Psychology, that owns concepts and pathways.
_Avoid_: Topic, course, category

**Concept**:
One idea a learner can understand, remember and be tested on. A concept can require other concepts first.
_Avoid_: Skill, topic, knowledge point

**Pathway**:
An ordered set of lessons in one subject, with stated objectives.
_Avoid_: Course, track, curriculum

**Lesson**:
One reading, taken from a section of a book or written for Polymathers, together with its practice and its recall.
_Avoid_: Module, chapter, unit

**Source**:
The text lessons use, with its license and attribution: a book, or Polymathers' own writing.
_Avoid_: Reference, material, resource

**Exercise**:
A question about one concept, graded by a fixed rule with an answer written in advance: one right option, number or arrangement. The one exception is a written answer in behavioral interview practice, which AI grades against a rubric.
_Avoid_: Question, problem, quiz item

**Task**:
A hands-on exercise: fill in the gaps, find and fix the mistake, put in order, sort, or link. Tasks inside a lesson are practice and count as recall at most.
_Avoid_: Game, widget, activity

**Link**:
A task where the learner draws lines between the things that belong together. It is right with every right line and no extra one. A line has no direction.
_Avoid_: Matching, connect, edge

**Loose order**:
A put-in-order task with more than one right order. It lists which piece must come before which, and every order that keeps to that is right.
_Avoid_: Partial order, topological sort

**Steps question**:
An exercise answered in up to four parts, one after the other, such as find the wrong line, fix it, say why. Each part is checked before the next one shows. All parts right counts as right; anything less counts as a miss.
_Avoid_: Multi-part question, wizard

**Board**:
A picture inside a lesson that the learner moves, with one to three small goals. It is never graded.
_Avoid_: Widget, simulation, game

**Guess**:
An answer a learner gives before the idea is taught. It is never graded, and a later picture answers it.
_Avoid_: Pre-test, prediction quiz

**Confidence**:
How sure a learner says they are, before some questions: low, medium or high. It is saved with the answer and never changes a score.
_Avoid_: Self-assessment

**Companion pathway**:
A pathway of original lessons on the ideas a named book teaches. It is independent of the book's author and does not replace the book.
_Avoid_: Summary, book notes

**Explanation level**:
One of three written versions of the same idea: Simple, Standard or In depth. The learner's record picks the first one shown; the learner can change it.
_Avoid_: Difficulty, track

**Stage**:
How hard an exercise is, in five steps: recall the idea, apply it, distinguish it from a similar one, transfer it to a new setting, connect it to others.
_Avoid_: Level (that is the explanation or the mastery), difficulty (that is a number inside one stage)

**Recall**:
The short adaptive session that ends a lesson, answered with the lesson closed. Learners see it as the checkpoint. It never locks the next lesson.
_Avoid_: Quiz, final test, end-of-lesson check

**Test-out**:
One try, before a lesson, at two harder questions on each of its ideas. All right finishes the lesson; the first miss ends the try and the learner takes the lesson. The app calls it "I know this already".
_Avoid_: Skip, placement test, pre-test

**Review**:
An adaptive session on ideas whose memory is fading, across every subject.
_Avoid_: Revision, flashcards

**Endless practice**:
A feed of rule-graded exercises from lessons the learner has started, with recall exercises only from lessons they have finished. Ideas they missed and reviews that are due come up more often. A first try at a due review counts as that review; other answers never change mastery or reviews.
_Avoid_: Quiz, drill, review

**Case**:
A second version of a lesson's task, on the same idea with new facts (`case_of`). It comes only after a miss, so its answer is saved but is never a first try.
_Avoid_: Variant, duplicate

**Spare question**:
What a lesson uses after a miss when the task has no case left. An easy checkpoint question a lesson lends to a learner who missed a task, on the same idea, until one is right. The answer is saved as helped practice, so it never changes mastery, reviews or where the checkpoint starts; a miss makes the idea come up more often in endless practice. The last one of each stage is lent only when nothing else on the idea is left to ask, and one easy question always stays back for the checkpoint when it can.
_Avoid_: Retry, second chance

**Stretch question**:
A task in endless practice on an idea the learner has not been taught, when they have learned every idea it builds on: finished its checkpoint and hold it at Solid or better. The app labels it "Challenge". The answer is graded but never saved.
_Avoid_: Bonus question, pre-test

## Learner knowledge

**Personal Knowledge System (PKS)**:
The learner's record of what they understand, built only from evidence.
_Avoid_: Profile, knowledge graph

**Concept graph**:
The map of concepts and the links between them, coloured by what the learner knows. The links are content; the colours come from the PKS.
_Avoid_: Knowledge graph, skill tree

**First try**:
The first answer to a question in twelve hours, given before the app has said anything about it. Only first tries change mastery, reviews and where a checkpoint starts. A repeat, a case, a spare question and a typed answer that was right only after a reply are saved, but they are not first tries. A checkpoint question that is right on a later try puts the review of its idea off for twelve hours, when a first try can count again.
_Avoid_: Attempt, round

**Mastery level**:
How well a learner understands one concept: New, Learning, Solid or Mastered. Only first tries change it.
_Avoid_: Score, percent, proficiency, subject mastery

**Completion**:
How many of a pathway's lessons the learner has finished.
_Avoid_: Progress

**Fading**:
The state of a concept the learner is likely forgetting because its review is overdue.
_Avoid_: Decay, rusty, stale

**Review item**:
One exercise asked again later to check that a concept is still remembered.
_Avoid_: Flashcard, card

**Review session**:
A run of at least five review items, mixed across subjects.
_Avoid_: Quiz, practice set

## Points and Mind

**Subject points**:
Points earned in one subject by passing a recall or a review. Remembering after a longer gap earns more. They never go down.
_Avoid_: Mind points, XP, score

**Subject level**:
A subject's standing on the shared 0–30 rank scale (ranks E to S), derived from its subject points. It is the subject-wide measure; mastery belongs only to concepts.
_Avoid_: Subject stat, subject mastery

**Mind**:
Awaken's sixth stat, derived from subject levels so that breadth across subjects counts more than depth in one.
_Avoid_: Will, intelligence, IQ

**Breadth**:
The rule that raising a weak subject lifts Mind more than raising a strong one by the same points.

## Daily study (linked players)

**Awaken link**:
The learner's switch that lets Awaken show their Mind and their daily study quest.
_Avoid_: Connection, sync, integration

**Linked player**:
A person whose Awaken link is on.
_Avoid_: Connected user

**Study day**:
A day, in the learner's timezone, on which they submitted a recall or a review.
_Avoid_: Lesson day, streak day

**Missed study day**:
A day after linking that was not a study day.
_Avoid_: Skipped lesson, absence

**Drop**:
What a missed study day costs a linked player: one day of Constitution progress and one day of Mind progress.
_Avoid_: Penalty (Awaken's penalty quest is a different thing), decay
