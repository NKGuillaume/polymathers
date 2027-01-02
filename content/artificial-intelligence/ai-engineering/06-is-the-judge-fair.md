---
slug: is-the-judge-fair
title: An AI as the grader
objectives:
- Test a model that grades for favorites
- Decide which checks a model may do and which not
concepts:
- ai-as-judge
exercises:
- key: judge-the-judge
  concept: ai-as-judge
  kind: check
  dimension: application
  format: steps
  code:
  - 'short:   “Due on May 8.”'
  - 'padded:  “Great question!'
  - '  Due on May 8. Good luck!”'
  solved:
  - Which single thing was changed?
  - If something changes that shouldn’t count, and the verdict follows, you’ve found a favorite.
  parts:
  - kind: choice
    ask: What did you test?
    right:
    - Whether length or politeness adds points
    wrong:
    - t: Whether the answer has the right date in it
      note: It’s the same date both times.
    - t: Whether the judge gives the same score twice
      note: For that, you’d send the *same* text twice.
    reply: The facts stayed, the packaging changed.
  - kind: choice
    ask: The score goes from 6 to 8. What now?
    right:
    - Tell it to score facts only, and test again
    wrong:
    - t: Add polite sentences to all the answers
      note: Then all get 2 points more, for nothing.
    - t: Take 2 points off every long answer
      note: A long one may well have earned them.
    reply: A clearer rule often helps. Whether it did, the same test will tell you.
  prompt: You let the judge score one answer, then the same answer with two polite sentences added.
  reference_answer: Change one thing that shouldn’t count, and see whether it counts.
  difficulty: 3
- key: judge-the-judge-2
  concept: ai-as-judge
  kind: check
  dimension: application
  format: steps
  code:
  - 'round 1: names shown'
  - 'round 2: names hidden'
  solved:
  - Which single thing was changed?
  - If something changes that shouldn’t count, and the verdict follows, you’ve found a favorite.
  parts:
  - kind: choice
    ask: What did you test?
    right:
    - Whether a famous name adds points
    wrong:
    - t: Whether the essays are of the same length
      note: Nobody looked at that.
    - t: Whether the famous author writes better
      note: The texts are the same in both rounds.
    reply: Only the name was missing in round 2.
  - kind: choice
    ask: In round 1 the famous one wins, in round 2 the other. What now?
    right:
    - Judge all essays without names
    wrong:
    - t: Trust round 1, as more was known there
      note: What was known had nothing to do with the text.
    - t: Give both the prize, to be on the safe side
      note: And what about the other 40 essays?
    reply: What shouldn’t count is best not shown at all.
  prompt: Two essays for a contest. In round 2, the same essays come without names.
  reference_answer: It works the same with people.
  difficulty: 3
  case_of: judge-the-judge
- key: who-checks
  concept: ai-as-judge
  kind: check
  dimension: application
  format: sort
  groups:
    A small program:
    - Is the date the same as in the table?
    - Is there a link in it?
    A judge model, tested first:
    - Does it name a next step?
    - Is it clear to a newcomer?
  replies:
  - piece: Is the date the same as in the table?
    note: A judge can be charmed by a nice sentence. A comparison can’t.
  - piece: Does it name a next step?
    note: There are a hundred ways to say it. For that, somebody has to read.
  prompt: Front Desk’s answers get checked. Who should do it?
  reference_answer: If there’s an exact answer, use the exact check.
  difficulty: 2
- key: who-checks-2
  concept: ai-as-judge
  kind: check
  dimension: application
  format: sort
  groups:
    A small program:
    - Are all the numbers still there?
    - Is any sentence missing at the end?
    A judge model, tested first:
    - Does it sound natural?
    - Is the joke still funny?
  replies:
  - piece: Are all the numbers still there?
    note: Collect the numbers on both sides and compare.
  prompt: A translation service checks its texts. Who should do it?
  reference_answer: Count what can be counted. Read the rest.
  difficulty: 2
  case_of: who-checks
- key: judge-recall-1
  concept: ai-as-judge
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How do you test whether a judge favors the first place?
  reference_answer: If the winner moves with the place, the place decided.
  difficulty: 1
  text: Show the same two answers again, in {{swapped}} order. The same {{answer}} should win, not the same {{place}}.
  decoys:
  - random
  - length
  - judge
- key: judge-recall-2
  concept: ai-as-judge
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Bring the way to a judge you can use into order.
  reference_answer: People first. If they see the judge’s marks, they’ll tend to agree with them.
  difficulty: 2
  items:
  - Write clear rules for the judge
  - Let people grade 50 answers
  - Let the judge grade the same 50
  - Read the cases where they differ
  - Let the judge grade the rest
- key: judge-apply-1
  concept: ai-as-judge
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: People called 20 answers wrong. The judge noticed 12 of them. What percent of the wrong answers did it
    catch?
  reference_answer: 12 of 20. 8 wrong answers would have gone out to students.
  difficulty: 2
  answer: 60
  tolerance: 0
  unit: '%'
- key: judge-apply-2
  concept: ai-as-judge
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 95 of 100 answers are good. A lazy judge says “good” every time. How do you notice?
  reference_answer: High agreement means little if nearly all the answers are good.
  difficulty: 3
  options:
  - text: 'Look only at the 5 bad ones: it caught none'
    correct: true
  - text: 'Look at the agreement with people: it’s very low'
    note: It’s 95%! That’s what makes it so treacherous.
  - text: 'Look at how fast it is: lazy judges are quick'
    note: Speed doesn’t tell you whether it reads.
- key: judge-distinguish-1
  concept: ai-as-judge
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: “A is better than B.” “A is good enough to send.” Why isn’t that the same?
  reference_answer: A comparison finds the winner. For sending, you need a rule that an answer can fail.
  difficulty: 3
  options:
  - text: Both of them could be bad
    correct: true
  - text: The first one is about length, the second about facts
    note: Neither says what it looked at.
  - text: The first is for models, the second only for people
    note: Both kinds of judges can make both statements.
- key: judge-transfer-1
  concept: ai-as-judge
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: At a baking contest, the juror tastes 12 cakes in a row. The first ones nearly always win. What’s the
    cheapest way to check whether it’s the order?
  reference_answer: Same cakes, other order. If the marks move, it’s the order.
  difficulty: 4
  options:
  - text: Serve some cakes a second time in another order
    correct: true
  - text: Ask the juror whether the order had any influence
    note: He’d say no, and he’d believe it.
  - text: Let all of the bakers bake a second cake
    note: Then the cakes change, too.
- key: judge-connect-1
  concept: ai-as-judge
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this plan gives the judge a job it shouldn’t have. Fix it.
  reference_answer: There’s a table with the date in it. So look it up.
  difficulty: 3
  lines:
  - The judge scores how clear it is
  - The judge decides if the date is right
  - People check 50 of its verdicts
  wrong: 1
  fix: A program compares the date
  decoys:
  - A second judge decides on the date
  - The judge decides on it twice
  replies:
  - piece: A second judge decides on the date
    note: Two judges can both be charmed.
  - piece: The judge decides on it twice
    note: The same weakness, twice.
retired:
- judge-bias-tests-recall-1
- judge-bias-tests-recall-2
- judge-bias-tests-apply-1
- score-or-compare-recall-1
- score-or-compare-recall-2
- score-or-compare-apply-1
- score-or-compare-apply-2
- score-or-compare-connect-1
- judge-bias-tests-do-1
- judge-bias-tests-do-2
- judge-bias-tests-solve-3
- judge-bias-tests-solve-4
- judge-bias-tests-solve-5
- score-or-compare-do-1
- score-or-compare-do-2
- score-or-compare-solve-3
- score-or-compare-solve-4
- score-or-compare-solve-5
---

## The winner sits in front {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: ai-as-judge -->
<!-- short -->

1,000 answers, and nobody has time to read them all. So a second model is going to grade them. Who grades the grader?

<!-- figure: 1 -->

### Three tests for a judge
<!-- figure: 2 -->

<!-- task: judge-the-judge -->

### Don’t ask a judge what you can look up
If a program can check it, let the program do it. Keep the judge for what has to be *read*.

<!-- task: who-checks -->

### Tell a friend
A judge is a tool like any other. Change something that shouldn’t count. If the verdict changes, the judge isn’t ready.

## A worked example {#full-1}
<!-- locator: Full text -->

You let a judge compare 40 pairs of answers, each pair in both orders.

1. In 28 pairs, the same answer wins both times. These verdicts hold.
2. In 10 pairs, whatever comes first wins. In 2 pairs, whatever comes second.
3. So in 12 of 40 pairs, 30%, the place decided. And it’s mostly the first place.

What can you do with that? Show every pair in both orders, and count a win only if it’s a win **both times**. Everything else is a tie. It costs twice as much, and the favorite seat is gone.

Then take the 28 clear ones and let two people look at 10 of them. A judge can be perfectly steady and still wrong.

## What judges tend to favor {#full-2}
<!-- locator: Full text -->

Studies of AI judges keep finding the same favorites:

- **The place.** The first or the second answer, depending on the model.
- **The length.** More text looks more thorough.
- **Their own kind.** Some models rate answers in their own style higher.

None of this makes judges useless. In one well-known study, strong judges agreed with people about as often as people agreed with each other. But that holds for the tasks that were tested there. For yours, you have to look yourself: 50 answers, two people, one afternoon.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685) the study on favorites for place, length and own style.
