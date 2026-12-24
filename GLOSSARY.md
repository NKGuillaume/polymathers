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
A question about one concept, graded by a fixed rule (one right option, number or arrangement) or against a rubric.
_Avoid_: Question, problem, quiz item

**Task**:
A hands-on exercise: fill in the gaps, find and fix the mistake, put in order, or sort. Tasks inside a lesson are practice and count as recall at most.
_Avoid_: Game, widget, activity

**Companion pathway**:
A pathway of original lessons on the ideas a named book teaches. It is independent of the book's author and does not replace the book.
_Avoid_: Summary, book notes

**Explanation level**:
One of three written versions of the same idea: Simple, Standard or In depth. The learner's record picks the first one shown; the learner can change it.
_Avoid_: Difficulty, track

**Recall**:
The short adaptive session that ends a lesson, answered with the lesson closed. It asks from memory, then on a new problem, then across ideas. Passing it finishes the lesson; it never locks the next one.
_Avoid_: Quiz, final test, end-of-lesson check

**Review**:
An adaptive session on ideas whose memory is fading, across every subject.
_Avoid_: Revision, flashcards

**Endless practice**:
A feed of random rule-graded exercises from lessons the learner has started, with recall exercises only from lessons they have finished. Nothing in it is saved, so it never changes mastery or reviews.
_Avoid_: Quiz, drill, review

## Learner knowledge

**Personal Knowledge System (PKS)**:
The learner's record of what they understand, built only from evidence.
_Avoid_: Profile, knowledge graph (the graph is content, not the learner)

**Mastery level**:
How well a learner understands one concept: New, Learning, Solid or Mastered.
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

## Grading

**Grade**:
The AI's judgement of one answer against a rubric, per criterion and overall.
_Avoid_: Mark, result

**Pending grade**:
The state of a submitted answer that has not been graded yet.
_Avoid_: Ungraded, draft

**Challenge**:
A learner's one-time request to have a grade judged again by the stronger model.
_Avoid_: Appeal, dispute

**Official grade**:
The grade that counts: the regrade after a challenge, otherwise the first grade.
_Avoid_: Final grade

**Prove it**:
A learner's claim to know a concept better than recorded, settled only by passing a short check.
_Avoid_: Dispute

**Mark down**:
A learner's own statement that they know a concept less than recorded. It lowers that concept's mastery at once.
_Avoid_: Dispute, reset

## Points and Mind

**Subject points**:
Points earned in one subject by demonstrating understanding: a passing grade, or a review remembered after a gap. They never go down, except through a grade correction.
_Avoid_: Mind points, XP, score

**Grade correction**:
The change to subject points when a challenge's regrade differs from the first grade. It is the only way subject points can fall.
_Avoid_: Penalty, deduction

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
