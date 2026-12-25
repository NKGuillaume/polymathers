---
slug: memory-that-lasts
title: Memory that lasts
objectives:
- Work within the limits of working memory
- Plan study that uses retrieval and spacing
concepts:
- working-memory
- retrieval-practice
exercises:
- key: working-memory-recall-1
  concept: working-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Roughly how many chunks can most adults hold in working memory?
  options:
  - text: About four
    correct: true
  - text: About fifteen
    note: That is far above what people manage without grouping items.
  - text: No fixed limit, with effort
    note: Effort does not remove the limit. Chunking works around it.
  reference_answer: Careful experiments that prevent rehearsal and grouping find a limit of around four.
  difficulty: 1
- key: working-memory-recall-2
  concept: working-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a chunk?
  options:
  - text: Several items stored as one familiar unit
    correct: true
  - text: One letter or digit
    note: It can be, but a chunk may hold many letters if you know the pattern.
  - text: A piece of information in long-term memory that has faded
    note: Fading has nothing to do with it. A chunk is a grouping.
  reference_answer: '"FBI" is one chunk to somebody who knows it, and three to somebody who does not.'
  difficulty: 1
- key: working-memory-apply-1
  concept: working-memory
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A slide shows a complicated diagram while the teacher reads out a different paragraph. Students learn
    little. What is the best explanation?
  options:
  - text: The two together overload working memory
    correct: true
  - text: The students' long-term memory is full
    note: No practical limit on long-term memory has been found.
  - text: Diagrams are bad for learning
    note: Diagrams help when the words that go with them explain them.
  reference_answer: Two unrelated streams compete for the same few places.
  difficulty: 2
- key: working-memory-apply-2
  concept: working-memory
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Chess masters recall real game positions far better than beginners, but random positions only slightly
    better. What does this show?
  options:
  - text: Their advantage comes from known patterns
    correct: true
  - text: They were born with larger working memories
    note: A larger memory would help just as much with random positions.
  - text: Beginners are not trying
    note: Beginners do equally badly on both, and masters drop only when the patterns disappear.
  reference_answer: Expertise supplies chunks. Take the familiar patterns away and most of the advantage goes.
  difficulty: 3
- key: retrieval-practice-recall-1
  concept: retrieval-practice
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does retrieval practice mean?
  options:
  - text: Trying to recall something without looking
    correct: true
  - text: Reading something again until it feels familiar
    note: That is rereading. Familiarity is not the same as being able to recall.
  - text: Finding information quickly online
    note: Then the search engine does the retrieving, not your memory.
  reference_answer: The effort of pulling something from memory is what strengthens it.
  difficulty: 1
- key: retrieval-practice-recall-2
  concept: retrieval-practice
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do people often prefer rereading, though it works less well?
  options:
  - text: It feels like it is working
    correct: true
  - text: It takes less time than testing
    note: In the experiments, the time was matched. Rereading simply feels more effective.
  - text: It works better in the long run
    note: It gives a small advantage only at very short delays.
  reference_answer: Fluency is a poor guide to whether you will remember later.
  difficulty: 1
- key: retrieval-practice-apply-1
  concept: retrieval-practice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You have four hours to learn some vocabulary for a test in two weeks. Which plan should work best?
  options:
  - text: One hour on each of four days, testing yourself
    correct: true
  - text: Four hours the night before, testing yourself
    note: Self-testing is right, but massed practice fades much faster than spaced practice.
  - text: One hour on each of four days, rereading the list
    note: Spacing is right, but rereading wastes the time. Recall the words, then check.
  reference_answer: Spacing and retrieval each help, and together they help most.
  difficulty: 2
- key: retrieval-practice-apply-2
  concept: retrieval-practice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In a study, group A rereads and group B self-tests. Right afterwards A scores 81% and B 75%. What would
    you predict for a week later?
  options:
  - text: B scores higher than A
    correct: true
  - text: A stays ahead by the same amount
    note: The early lead comes from short-term familiarity, which fades quickly.
  - text: They score the same
    note: Retrieval makes memories last, so the groups drift apart rather than together.
  reference_answer: This matches the classic result. Judging a study method by how you do straight away points you
    the wrong way.
  difficulty: 3
- key: retrieval-practice-connect-1
  concept: retrieval-practice
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Which way of learning a hard new topic respects both limits: a small working memory, and forgetting?'
  options:
  - text: Small steps with worked examples, then spaced self-tests
    correct: true
  - text: One long session that covers everything at once
    note: That overloads working memory and masses the practice.
  - text: Self-tests from the very first minute, with no explanation
    note: With nothing learned yet, there is nothing to retrieve, and unaided problems overload a beginner.
  reference_answer: First keep the load low while understanding forms, and then use retrieval over time to make
    it last.
  difficulty: 3
- key: working-memory-do-1
  concept: working-memory
  kind: check
  dimension: application
  format: sort
  prompt: Which belongs to the tiny desk, and which to the huge library?
  groups:
    The desk (working memory):
    - Holds about four things
    - What you are thinking about right now
    The library (long-term memory):
    - Holds a lifetime of facts
    - Your first day at school
  reference_answer: Working memory is small and short. Long-term memory is vast.
  difficulty: 2
- key: working-memory-do-2
  concept: working-memory
  kind: check
  dimension: application
  format: blanks
  prompt: Use chunking on the letters F B I C I A.
  text: Letter by letter, that is {{six}} things. Grouped as FBI and CIA, it is only {{two}}. The desk did not get
    bigger. The {{chunks}} did.
  decoys:
  - three
  - one
  - letters
  reference_answer: Grouping works because you already know what the groups mean.
  difficulty: 2
- key: working-memory-solve-3
  concept: working-memory
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A teacher plans a lesson for beginners. Find the step that will overload them, and fix it.
  lines:
  - Start with one worked example.
  - Give all nine rules at once, spoken aloud.
  - Leave the example on the board.
  - Check what they remember before going on.
  wrong: 1
  fix: Give two rules, then practise them.
  decoys:
  - Give all nine rules twice as fast.
  - Give all nine rules without examples.
  reference_answer: Nine new things do not fit on the desk. Fewer at a time, with practice, do.
  difficulty: 2
- key: retrieval-practice-do-1
  concept: retrieval-practice
  kind: check
  dimension: application
  format: sort
  prompt: Which study methods make you pull things out of memory?
  groups:
    Retrieval:
    - Writing down what you remember with the book closed
    - Answering flashcards
    - Explaining it to a friend without notes
    Not retrieval:
    - Reading your notes again
    - Highlighting
  reference_answer: Reading again makes things look familiar. Producing them is what makes them stay.
  difficulty: 2
- key: retrieval-practice-do-2
  concept: retrieval-practice
  kind: check
  dimension: application
  format: order
  prompt: The exam is in two weeks. Put a good plan in order.
  items:
  - Read the chapter once, carefully
  - Close the book and write down what you remember
  - Check what you missed
  - Test yourself again a few days later
  reference_answer: Recall, check, then wait a while. Spacing the practice out beats doing it all in one night.
  difficulty: 2
- key: retrieval-practice-solve-3
  concept: retrieval-practice
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two students study for the same time. Complete the prediction.
  text: One rereads and the other tests themselves. Right after, the one who {{reread}} feels more confident. A
    week later, the one who {{was tested}} usually remembers more. What felt {{harder}} worked better.
  decoys:
  - slept
  - easier
  - louder
  reference_answer: Ease while studying is a poor guide to what will last.
  difficulty: 2
- key: working-memory-distinguish-1
  concept: working-memory
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two ways of dealing with a small working memory. Name them.
  text: |-
    Jo repeats a code under their breath until
    it is typed in. This is {{rehearsal}}.

    Kim reads 1 9 6 9 as the year of the
    first Moon landing. This is {{chunking}}.

    Kim's trick needs {{knowledge already stored}}.
  decoys:
  - spacing
  - a bigger working memory
  replies:
  - piece: spacing
    note: Spacing means spreading study over days.
  - piece: a bigger working memory
    note: The limit is the same. The items have been grouped.
  reference_answer: Rehearsal keeps items alive by repeating them. Chunking turns several items into one by using
    what you know.
  difficulty: 3
- key: working-memory-transfer-1
  concept: working-memory
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Sam knows 1492 and 1776 as famous years. The other digits mean nothing to Sam. How many chunks is the
    string 149217763850 for Sam?
  answer: 6
  tolerance: 0
  unit: chunks
  reference_answer: '1492 is one chunk, 1776 is one, and 3, 8, 5 and 0 are four more: 6 in all.'
  difficulty: 3
- key: retrieval-practice-distinguish-1
  concept: retrieval-practice
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Retrieval and spacing are two different things. Which does each plan use?
  groups:
    Retrieval only:
    - Five self-tests in a single evening
    Spacing only:
    - Rereading the notes on five separate days
    Both:
    - One self-test a day for five days
    - Flashcards on Monday, Thursday and Sunday
  replies:
  - piece: Five self-tests in a single evening
    note: Recalling yes, but all packed into one sitting.
  - piece: Rereading the notes on five separate days
    note: Spread out, but nothing is pulled from memory.
  - piece: One self-test a day for five days
    note: Recalling, and spread over days.
  - piece: Flashcards on Monday, Thursday and Sunday
    note: Answering cards is recall, and the days are apart.
  reference_answer: Retrieval is recalling without looking. Spacing is spreading the work over days. A plan can
    have one, the other or both.
  difficulty: 3
- key: retrieval-practice-transfer-1
  concept: retrieval-practice
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A nurse must still know a procedure in 60 days. Use the rough guide of a gap of 10 to 20 per cent of the
    delay. What is the shortest gap, in days, that fits the guide?
  answer: 6
  tolerance: 0
  unit: days
  reference_answer: 10 per cent of 60 days is 6 days. The guide then runs up to 12 days.
  difficulty: 3
---

## A very small desk {#working-memory}
<!-- locator: Idea 1 -->
<!-- concept: working-memory -->
<!-- level: beginner -->

Think of your mind as a huge library with a tiny desk. The library is long-term memory. The desk is what you can think about right now, and it holds only about four things.

Put too much on the desk and something falls off. That is why you lose your place in long instructions.

The trick is to make each thing bigger. The letters F B I C I A are six things. FBI and CIA are two. This is called chunking.

<!-- level: intermediate -->

**Working memory** holds and manipulates information for a few seconds. For most adults the limit is about **four chunks**. An older and famous estimate, "seven plus or minus two", was partly due to people silently rehearsing and grouping items.

A **chunk** is a group that counts as one unit because you already know the pattern. Chess masters can glance at a board from a real game and rebuild it, but do hardly better than beginners when the pieces are placed at random. They do not have bigger desks. They have better chunks.

This matters for learning. If a problem already fills working memory, there is no room left to learn from it. Worked examples, diagrams next to their explanation, and one new idea at a time all leave space.

<!-- level: advanced -->

In Baddeley's model, working memory has a phonological loop for sounds, a visuospatial sketchpad, an episodic buffer that combines them, and a central executive that directs attention. This explains why you can hold a tune and a picture together more easily than two tunes.

Cowan's alternative treats working memory not as a separate store but as the part of long-term memory that is currently activated, with a focus of attention limited to around four items. Whether the limit is a fixed number of slots or a shared pool of precision is still debated.

**Cognitive load theory** applies this to teaching. One striking result is the *expertise reversal effect*: guidance that helps beginners can slow experts, who must match it against what they already know. "Training" working memory with games improves the games, but evidence that it carries over to intelligence or school results is weak.


## Remembering is practice {#retrieval-practice}
<!-- locator: Idea 2 -->
<!-- concept: retrieval-practice -->
<!-- level: beginner -->

Most people study by reading their notes again. It feels good, because the words look familiar. But knowing something when you see it is not the same as being able to produce it.

Try this. Close the book and write down what you remember. It feels harder and worse. It works far better.

Each time you pull something out of memory, you make it easier to find next time. And do it again tomorrow, not five times tonight.

<!-- level: intermediate -->

In one well-known experiment, students read a passage. Some then studied it again, and others tried to recall it. After five minutes, those who had studied again did slightly better. **After a week, those who had practised recalling remembered much more**, although the restudiers had been the more confident.

Two methods stand out in reviews of the evidence:

- **Retrieval practice**: test yourself, then check.
- **Spacing**: spread practice over days rather than massing it.

Rereading and highlighting are popular, and rank low.

Forgetting is steep at first and then levels off. A review just as something starts to slip costs a little effort and flattens the curve. This site schedules your reviews on that principle.

<!-- level: advanced -->

Bjork calls these **desirable difficulties**: conditions that slow performance now but improve later learning. They fool us because we judge learning by how fluent it feels. The difficulty must be one that you can overcome. If you can recall nothing, there is nothing to strengthen, so failed attempts need feedback.

Retrieval also changes memory. Remembering is reconstruction, not playback, and a recalled memory can absorb new details. In Loftus and Palmer's study, people who were asked how fast cars were going when they "smashed" gave higher speeds than those asked about cars that "hit", and later more often "remembered" broken glass that was never there. Confidence is an imperfect guide to accuracy, which matters in court.

The best gap depends on when you need the knowledge. Longer retention calls for longer gaps, and a rough guide from one large study was around 10 to 20 per cent of the delay until the test.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Test-Enhanced Learning](https://pubmed.ncbi.nlm.nih.gov/16507066/), Roediger and Karpicke, Psychological Science (2006).
- [Strengthening the Student Toolbox](https://www.aft.org/ae/fall2013/dunlosky), John Dunlosky, American Educator (2013): which study methods work, for a general reader.
