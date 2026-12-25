---
slug: two-people-one-problem
title: Two people, one problem
objectives:
- Put the parts of a coding round in order, and say whose part each one is
- Tell a decision from a description of your typing
concepts:
- coding-round
- saying-your-decisions
exercises:
- key: coding-round-recall-1
  concept: coding-round
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A visit to the doctor and a coding round differ in one point. Fill in the two words.
  typed: true
  text: At the doctor's, the doctor proposes the {{plan}}. In a coding round, {{you}} propose it.
  decoys:
  - interviewer
  - problem
  accept:
  - - Plan
    - treatment
    - cure
    - solution
  - - You
    - the candidate
    - candidate
    - I
    - we
  reference_answer: The other person brings the problem and answers questions. The plan is your part.
  difficulty: 1
- key: coding-round-recall-2
  concept: coding-round
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: When do you say your plan, and why then?
  typed: true
  text: Say the plan {{before}} you write the code. At that moment, a wrong plan is still {{cheap}} to correct.
  decoys:
  - after
  - impossible
  accept:
  - - Before
  - - Cheap
    - easy
    - quick
    - simple
    - fast
  reference_answer: A plan is corrected in one sentence. Code has to be written again.
  difficulty: 1
- key: coding-round-apply-1
  concept: coding-round
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Lena hears a problem, works in silence for ten minutes and shows clean code. It solves a different problem.
    What would have helped most?
  options:
  - text: Saying the plan before typing
    correct: true
  - text: Typing faster, to have time for a second try
    note: The second try would start from the same misunderstanding.
  - text: Testing the code on more examples
    note: Lena would check them against the wrong reading, and they would all pass.
  reference_answer: One sentence about the plan would have shown the misunderstanding before any code was written.
  difficulty: 2
- key: saying-your-decisions-recall-1
  concept: saying-your-decisions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Fill in the word that turns this into a decision that Mia can judge.
  typed: true
  text: '"I walk through the list once, {{because}} I only need the largest so far."'
  decoys:
  - and
  - then
  accept:
  - - Because
    - since
    - as
    - for
    - cause
  reference_answer: '"Because" is followed by the reason, and the reason is what the screen does not show.'
  difficulty: 1
- key: saying-your-decisions-recall-2
  concept: saying-your-decisions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What does the other person need to hear from you, and what not?
  typed: true
  text: Say what you chose and {{why}}. Leave out what the other person can already {{see}}.
  decoys:
  - when
  - guess
  accept:
  - - Why
    - the reason
    - the reasons
    - your reason
    - your reasons
    - the reason why
    - for what reason
  - - See
    - read
    - watch
  reference_answer: The screen shows what you typed. Only you can say why.
  difficulty: 1
- key: saying-your-decisions-apply-1
  concept: saying-your-decisions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You decide to store names in a set. Which sentence helps the other person most?
  options:
  - text: '"A set, because I only ask if a name was there."'
    correct: true
  - text: '"Now I make an empty set, and I call it seen."'
    note: This can be read on the screen. The reason is missing.
  - text: '"A set, because experienced people like to use sets."'
    note: This fits every problem, so it says nothing about this one.
  reference_answer: The reason names what this problem needs, so the other person can check it.
  difficulty: 2
- key: saying-your-decisions-connect-1
  concept: saying-your-decisions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Sam says: "I sort the list, because then the longest delay is at the end." Mia asks: "Would one walk
    do?" It would. What should Sam say?'
  options:
  - text: '"Yes. One walk, because I only need the largest."'
    correct: true
  - text: '"I have already told you my plan, so I stay with sorting."'
    note: The plan is said early exactly so that it can still change.
  - text: '"Please tell me which of the two to write."'
    note: The plan is Sam's part of the round. Mia's question is not an order.
  reference_answer: Sam still proposes the plan and gives the new reason. A plan that was said aloud is cheap to
    change.
  difficulty: 3
- key: coding-round-do-1
  concept: coding-round
  kind: check
  dimension: application
  format: order
  prompt: Sam gets a new problem and clears up all questions before planning. Put the round in order.
  items:
  - Mia reads out the problem
  - Sam asks if the list can be empty
  - Sam proposes one walk, and Mia agrees
  - Sam writes the five lines
  - Sam runs the five lines by hand on 4, 0, 9, 2
  decoys:
  - Sam asks Mia for the best plan
  replies:
  - piece: Sam asks Mia for the best plan
    note: Proposing the plan is Sam's part. Mia can agree or object.
  - piece: Sam writes the five lines
    before: Sam proposes one walk, and Mia agrees
    note: If the plan is wrong, the code was written for nothing. The plan comes first.
  - piece: Sam proposes one walk, and Mia agrees
    before: Sam asks if the list can be empty
    note: An open question can still change the plan.
  reference_answer: Problem, questions, plan, code, test. Each part makes the next one safer.
  difficulty: 2
- key: coding-round-do-2
  concept: coding-round
  kind: check
  dimension: application
  format: sort
  prompt: Whose part is it in a coding round?
  groups:
    The interviewer:
    - Bring the problem
    - Answer questions about it
    You:
    - Propose a plan
    - Run the code by hand
    - Say what it costs
  replies:
  - piece: Bring the problem
    note: You start from a problem that somebody else gives you.
  - piece: Answer questions about it
    note: You ask, and the person who knows the problem answers.
  - piece: Propose a plan
    note: 'This is where the visit to the doctor stops fitting: here the plan is yours.'
  - piece: Run the code by hand
    note: Do not wait to be told that something is wrong. Look for it yourself.
  - piece: Say what it costs
    note: '"One look at each bus" is a sentence that belongs to your solution.'
  reference_answer: The other person brings the problem and answers. Everything that solves it is your part.
  difficulty: 2
- key: coding-round-do-3
  concept: coding-round
  kind: check
  dimension: application
  format: choice
  prompt: 'Sam has written the code for the longest delay and says: "Done." Which step should come next?'
  options:
  - text: Run it by hand on 4, 0, 9, 2
    correct: true
  - text: Ask if a delay can be negative
    note: Useful, but it belongs before the plan. Now the answer could undo the code.
  - text: Ask Mia if the code is right
    note: Testing is Sam's part. Mia wants to see how Sam finds out.
  reference_answer: After the code come the test and the cost. Sam shows that it works, and does not ask Mia to
    judge.
  difficulty: 2
- key: coding-round-solve-4
  concept: coding-round
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Sam writes notes for the next round. One line leaves Mia out. Find it and repair it.
  lines:
  - I ask what is unclear.
  - I start to type and keep my plan to myself.
  - I write the code.
  - I run it by hand on a small list.
  wrong: 1
  fix: I say my plan in one sentence before I type.
  decoys:
  - I ask Mia which plan is the best one.
  - I explain my plan after the code is done.
  replies:
  - piece: I ask Mia which plan is the best one.
    note: This gives away your own part. You propose, and Mia agrees or objects.
  - piece: I explain my plan after the code is done.
    note: Then it is too late to correct it cheaply.
  reference_answer: A plan said before the code can be corrected for the price of a sentence.
  difficulty: 2
- key: coding-round-solve-5
  concept: coding-round
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A coding round with a person, or an online test that you take alone?
  groups:
    Coding round:
    - You can ask what a word in the task means
    - Your plan can be corrected before you type
    Online test:
    - Only the finished code counts
    - You choose between two readings without help
  replies:
  - piece: You can ask what a word in the task means
    note: Only a person can answer you.
  - piece: Your plan can be corrected before you type
    note: Somebody has to hear the plan to correct it.
  - piece: Only the finished code counts
    note: With a person there, the way to the code is seen as well.
  - piece: You choose between two readings without help
    note: With a person there, you would simply ask.
  reference_answer: The difference is the other person, who can answer, object and see how you work.
  difficulty: 3
- key: coding-round-solve-6
  concept: coding-round
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A friend with a bakery says: "Can you make me a website?" You want to work as in a good coding round.
    What do you do first?'
  options:
  - text: Ask what visitors must be able to do
    correct: true
  - text: Build a first page and show it tomorrow
    note: This is code before the question is clear. It may be the wrong page.
  - text: Ask which plan the friend prefers
    note: There is no plan yet, and proposing one is your part.
  reference_answer: The friend brings the problem. First clear it up, then propose a plan, then build.
  difficulty: 3
- key: saying-your-decisions-do-1
  concept: saying-your-decisions
  kind: check
  dimension: application
  format: sort
  prompt: Sort Sam's sentences.
  groups:
    A decision:
    - I start at 0, because the list may be empty
    - One walk, because I need only the largest
    - No sorting, because the order does not matter
    Only typing:
    - Now I write a `for` loop
    - I type `for`, because a loop starts with it
  replies:
  - piece: I start at 0, because the list may be empty
    note: Sam could have started elsewhere, and says why not.
  - piece: One walk, because I need only the largest
    note: This names a choice and its reason.
  - piece: No sorting, because the order does not matter
    note: Leaving something out is a decision too.
  - piece: Now I write a `for` loop
    note: Mia can see this on the screen.
  - piece: I type `for`, because a loop starts with it
    note: There is a "because", but no choice. Every loop in Python starts like this.
  reference_answer: A decision could have gone another way, and it comes with a reason that belongs to this problem.
  difficulty: 2
- key: saying-your-decisions-do-2
  concept: saying-your-decisions
  kind: check
  dimension: application
  format: fix
  prompt: Sam talks about the code for the longest delay. One line gives no reason. Find it and repair it.
  lines:
  - I walk once, because I only need the largest.
  - Now I type that best equals zero.
  - I look at every bus, because the last may be the worst.
  wrong: 1
  fix: I start at 0, because an empty list must give 0.
  decoys:
  - I type best equals zero in the second line.
  - I start at 0, because lists in Python start at 0.
  replies:
  - piece: I type best equals zero in the second line.
    note: Where the line stands can be seen. Why it says 0 cannot.
  - piece: I start at 0, because lists in Python start at 0.
    note: That is about places in a list. Here, 0 is a delay in minutes.
  reference_answer: The empty list is the reason for the 0. With the reason, Mia can object.
  difficulty: 2
- key: saying-your-decisions-do-3
  concept: saying-your-decisions
  kind: check
  dimension: application
  format: choice
  prompt: Sam needs a quiet minute to compare two ways. What is best?
  options:
  - text: 'Say: "Give me a minute to compare two ways."'
    correct: true
  - text: Say nothing and look at the screen until the answer comes
    note: Mia cannot tell thinking from being stuck.
  - text: Read the finished lines aloud again
    note: This fills the time, but tells Mia nothing that is not on the screen.
  reference_answer: Silence is fine if the other person knows what it is for.
  difficulty: 2
- key: saying-your-decisions-solve-4
  concept: saying-your-decisions
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Each sentence has a "because". In which one could the other person find a mistake in your reason?
  options:
  - text: I sort, because then equal names are neighbours
    correct: true
  - text: I sort, because this line calls `sort()`
    note: This only repeats the line in other words.
  - text: I sort, because sorting is the plan that I decided on
    note: This says that you decided, but not why.
  reference_answer: A real reason claims something about the problem. It can be checked, and so it can be wrong.
  difficulty: 3
- key: saying-your-decisions-solve-5
  concept: saying-your-decisions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: At work you change a waiting time from 10 to 30 seconds. Colleagues can see the changed line. What should
    your note to them say?
  options:
  - text: Large reports need 25 seconds, so 10 was too short
    correct: true
  - text: The waiting time in this file was changed from 10 to 30
    note: The changed line shows exactly this.
  - text: The settings are better now
    note: Better for what? Nobody can check or question this.
  reference_answer: 'As in a coding round, write down what cannot be seen: the reason.'
  difficulty: 3
---

## One round from start to end {#coding-round}
<!-- locator: Idea 1 -->
<!-- concept: coding-round -->
<!-- level: beginner -->

Mia gives Sam a small problem: "Here is a list of bus delays in minutes. Return the longest one."

Sam does not type yet. Sam asks what is unclear, says a plan, and Mia nods. Then Sam writes the code, tries it on a small list and says how much work it does.

That is a **coding round**: two people, one small problem.

It is like a visit to the doctor. Somebody describes a problem, questions follow, and then there is a plan. But here Mia brings the problem, and *you* are the doctor. You ask, and you propose the plan.

<!-- level: intermediate -->

Mia: "Here is a list of bus delays in minutes. Return the longest one."

Sam first asks: "Can the list be empty?" Yes, then return 0. Then:

- **Plan:** "I walk once and keep the largest so far." A wrong plan is still cheap to correct here.
- **Code:** five lines.
- **Test:** 4, 0, 9, 2 by hand. The largest so far: 4, 4, 9, 9.
- **Cost:** "One look at each bus."

A **coding round** is a talk in which you solve one small problem with another person, who sees how you get there. In an online test nobody answers you, and only the finished code counts.

A visit to the doctor has questions and a plan too. But there, the doctor proposes the plan. Here, you do.

<!-- level: advanced -->

Why talk before you type? A wrong plan costs one sentence to correct. Wrong code can cost ten minutes. Mia's nod after the plan is the cheapest check in the whole round.

The parts are not a strict line. A test can send you back to the plan. Going back is normal. Skipping a part without noticing is the problem.

Rounds differ. Some use a whiteboard, some a shared editor, some have two short problems. Ask how yours works.

Critics say that puzzles in interviews are far from daily work. That is a fair point. But asking, planning and testing are useful wherever two people work on one problem.


## Say why, not what {#saying-your-decisions}
<!-- locator: Idea 2 -->
<!-- concept: saying-your-decisions -->
<!-- level: beginner -->

Two people solve the same problem.

- Ben says: "Now I type a for loop. Now I type an if."
- Sam says: "I walk once, because I only need the largest so far."

Mia can see Ben's loop on the screen. Ben's words add nothing. Sam tells Mia something that no screen shows: the reason.

It is like a driving lesson. "I turn the wheel" is no news to the teacher. "I slow down, because a child is near the road" shows what you noticed.

So **say what you decide, and why**.

<!-- level: intermediate -->

The same minute of work, told twice:

- Ben: "Now I type a for loop. Now I type an if."
- Sam: "I walk once, because I only need the largest so far."

Mia can see the loop, but not the reason. **Saying your decisions** means naming what you chose and why, and leaving out what anyone can see.

Take the line `best = 0`. Sam says: "I start at 0, because an empty list must give 0." Now Mia can object.

If you need quiet, say so: "Give me a minute to compare two ways."

A learner driver talks like this: "I brake, because the light is red." The picture stops at the brake: a teacher can brake for you. Mia can only speak.

<!-- level: advanced -->

Not every "because" is a reason. "I use a set, because sets are good" fits any problem, so it explains nothing. "I use a set, because I only ask whether a name was there" fits this one, and Mia could check it. A useful reason can turn out to be wrong.

Name what you rejected as well: "Sorting would work, but one walk is enough."

This is not the thinking aloud that psychologists record. They ask people to say whatever passes through their mind and *not* to explain, because explaining can change how people think. In a round you do explain. That takes effort, so practise it on easy problems first.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Coding interview](https://en.wikipedia.org/wiki/Coding_interview), on Wikipedia: where the format comes from, and what critics say.
- [Think aloud protocol](https://en.wikipedia.org/wiki/Think_aloud_protocol), on Wikipedia: how researchers use talking while working.
- The lesson "Watching people think" in [Human Problem Solving](/pathways/human-problem-solving), and "What they see, and how to practise" in [System Design Interview](/pathways/system-design-interview).
