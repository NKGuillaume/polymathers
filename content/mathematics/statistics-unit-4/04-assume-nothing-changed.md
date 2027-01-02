---
slug: assume-nothing-changed
title: 'Hypothesis tests: assume nothing changed'
objectives:
- Say what you’d expect if nothing were going on
- Tell “not shown” from “not there”
concepts:
- hypothesis-tests
exercises:
- key: if-nothing-changed
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What would you expect if everything were as before?
  - 'Expected number first. Then: how many steps away is what you saw?'
  - 'Smaller case: before 50%, now 14 of 16, luck strays by 2. Expected 8, so 3 steps away. Luck hardly does that.'
  parts:
  - kind: number
    ask: Assume nothing changed. How many opened emails do you expect among 100?
    right: 20
    reply: 20% of 100 is 20.
    slips:
    - t: 23
      note: That’s what you saw.
  - kind: number
    ask: By luck, this strays by about 4. How many of these steps away is 23?
    right: 0.75
    reply: 3 ÷ 4 = 0.75.
    slips:
    - t: 3
      note: Divide by 4.
  - kind: choice
    ask: So?
    right:
    - Luck alone does that often
    wrong:
    - t: Luck alone hardly does that
      note: Less than 2 steps. That’s everyday luck.
    - t: Now it’s certain
      note: Nothing here is certain. You only know how well luck explains it.
    reply: Within 2 steps, luck is a good explanation. Beyond, it’s a poor one.
  prompt: A new subject line for your emails. Before, it was 20%. Now 23 of 100. Is it different now?
  reference_answer: 'If nothing changed: 20, give or take 4. 23 is 0.75 of these steps away.'
  difficulty: 2
- key: if-nothing-changed-2
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What would you expect if everything were as before?
  - 'Expected number first. Then: how many steps away is what you saw?'
  - 'Smaller case: before 50%, now 14 of 16, luck strays by 2. Expected 8, so 3 steps away. Luck hardly does that.'
  parts:
  - kind: number
    ask: Assume nothing changed. How many sign-ups do you expect among 400?
    right: 200
    reply: 50% of 400 is 200.
    slips:
    - t: 230
      note: That’s what you saw. What would you see if nothing had changed?
    - t: 50
      note: That’s the percentage. Take it of 400.
  - kind: number
    ask: By luck, this strays by about 10. How many of these steps away is 230?
    right: 3
    reply: 30 ÷ 10 = 3.
    slips:
    - t: 30
      note: Divide by 10.
  - kind: choice
    ask: So?
    right:
    - Luck alone hardly does that
    wrong:
    - t: Luck alone does that often
      note: More than 2 steps. Luck rarely goes that far.
    - t: Now it’s certain
      note: Nothing here is certain. You only know how well luck explains it.
    reply: Within 2 steps, luck is a good explanation. Beyond, it’s a poor one.
  prompt: A new button for the sign-up. Before, it was 50%. Now 230 of 400. Is it different now?
  reference_answer: 'If nothing changed: 200, give or take 10. 230 is 3 of these steps away.'
  difficulty: 2
  case_of: if-nothing-changed
- key: if-nothing-changed-3
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What would you expect if everything were as before?
  - 'Expected number first. Then: how many steps away is what you saw?'
  - 'Smaller case: before 50%, now 14 of 16, luck strays by 2. Expected 8, so 3 steps away. Luck hardly does that.'
  parts:
  - kind: number
    ask: Assume nothing changed. How many sprouting seeds do you expect among 64?
    right: 32
    reply: 50% of 64 is 32.
    slips:
    - t: 38
      note: That’s what you saw. What would you see if nothing had changed?
    - t: 50
      note: That’s the percentage. Take it of 64.
  - kind: number
    ask: By luck, this strays by about 4. How many of these steps away is 38?
    right: 1.5
    reply: 6 ÷ 4 = 1.5.
    slips:
    - t: 6
      note: Divide by 4.
  - kind: choice
    ask: So?
    right:
    - Luck alone does that often
    wrong:
    - t: Luck alone hardly does that
      note: Less than 2 steps. That’s everyday luck.
    - t: Now it’s certain
      note: Nothing here is certain. You only know how well luck explains it.
    reply: Within 2 steps, luck is a good explanation. Beyond, it’s a poor one.
  prompt: A new soil for the seeds. Before, it was 50%. Now 38 of 64. Is it different now?
  reference_answer: 'If nothing changed: 32, give or take 4. 38 is 1.5 of these steps away.'
  difficulty: 2
  case_of: if-nothing-changed
- key: the-boring-assumption
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: sort
  groups:
    Nothing’s going on:
    - Both pages sell equally well
    - The dice shows each number equally often
    Something’s going on:
    - The new page sells better
    - The dice shows too many sixes
  replies:
  - piece: The dice shows each number equally often
    note: That’s a fair dice, so nothing special.
  prompt: You test a claim. Which sentences say that nothing’s going on?
  reference_answer: '“Nothing’s going on” says: no difference, no effect, pure chance. It predicts exact numbers,
    so you can test it.'
  difficulty: 2
- key: the-boring-assumption-2
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: sort
  groups:
    Nothing’s going on:
    - With the pill, people sleep as before
    Something’s going on:
    - With the pill, people sleep less
    - With the pill, people sleep longer
  replies:
  - piece: With the pill, people sleep less
    note: Less is a difference, too.
  prompt: You test a claim. Which sentences say that nothing’s going on?
  reference_answer: '“Nothing’s going on” says: no difference, no effect, pure chance. It predicts exact numbers,
    so you can test it.'
  difficulty: 2
  case_of: the-boring-assumption
- key: the-boring-assumption-3
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: sort
  groups:
    Nothing’s going on:
    - He guesses, so he’s right half of the time
    - Boys and girls read equally much
    Something’s going on:
    - He can hear the difference
    - Girls read more
  replies:
  - piece: He guesses, so he’s right half of the time
    note: Guessing is the boring explanation, and it predicts 50%.
  prompt: You test a claim. Which sentences say that nothing’s going on?
  reference_answer: '“Nothing’s going on” says: no difference, no effect, pure chance. It predicts exact numbers,
    so you can test it.'
  difficulty: 2
  case_of: the-boring-assumption
- key: not-found-not-there
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  solved:
  - Did they look hard enough to find something?
  - “Luck could explain it” isn’t “it was luck”. Look at what else still fits.
  - 'Smaller case: you looked for your keys for 5 seconds. Not found isn’t the same as not there.'
  parts:
  - kind: choice
    ask: What’s wrong with that?
    right:
    - 50 visitors can’t show that
    wrong:
    - t: Nothing, that’s how you prove it
      note: You can’t prove “no difference” by looking too briefly.
    - t: The gain was measured wrongly
      note: Perhaps it’s right. It’s the conclusion that goes too far.
    reply: A gain of 10 points could hide in there.
  - kind: number
    ask: 50 people were tested in all. The margin of the gain is 28 points, and you measured a gain of 2. What’s
      the largest gain that still fits, in points?
    right: 30
    reply: 2 + 28 = 30.
    slips:
    - t: 28
      note: From the measured 2, go up by the margin.
    - t: 2
      note: That’s what you measured. Go up by the margin.
  - kind: choice
    ask: What may you say?
    right:
    - “We can’t tell yet”
    wrong:
    - t: “The new page is better”
      note: Luck explains the 2 points, too.
    - t: “The pages are equal”
      note: Up to 30 points would still fit.
    reply: Not enough data isn’t a result.
  prompt: “We tested the new page with 50 visitors. Luck could explain the gain. So both pages are equally good.”
  reference_answer: With 50 visitors, a large gain could stay hidden. “No difference found” isn’t “no difference”.
  difficulty: 3
- key: not-found-not-there-2
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  solved:
  - Did they look hard enough to find something?
  - “Luck could explain it” isn’t “it was luck”. Look at what else still fits.
  - 'Smaller case: you looked for your keys for 5 seconds. Not found isn’t the same as not there.'
  parts:
  - kind: choice
    ask: What’s wrong with that?
    right:
    - 40 patients can’t show that
    wrong:
    - t: Nothing, patients were asked
      note: 40 of them. Rare trouble doesn’t show up there.
    - t: There are always side effects
      note: Maybe, maybe not. The study doesn’t show it.
    reply: Something that hits 1 in 100 probably won’t show up at all.
  - kind: number
    ask: 40 people were tested in all. The margin of the gain is 32 points, and you measured a gain of 2. What’s
      the largest gain that still fits, in points?
    right: 34
    reply: 2 + 32 = 34.
    slips:
    - t: 32
      note: From the measured 2, go up by the margin.
    - t: 2
      note: That’s what you measured. Go up by the margin.
  - kind: choice
    ask: What may you say?
    right:
    - “We found nothing with 40 patients”
    wrong:
    - t: “The drug is safe”
      note: Up to 34 points more would still fit.
    - t: “The drug is dangerous”
      note: The study doesn’t show that either.
    reply: Say how hard you looked.
  prompt: “In our study with 40 patients, side effects weren’t clearly more common. So the drug is safe.”
  reference_answer: 40 patients are too few to call anything safe. Say how many you tested.
  difficulty: 3
  case_of: not-found-not-there
- key: not-found-not-there-3
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  solved:
  - Did they look hard enough to find something?
  - “Luck could explain it” isn’t “it was luck”. Look at what else still fits.
  - 'Smaller case: you looked for your keys for 5 seconds. Not found isn’t the same as not there.'
  parts:
  - kind: choice
    ask: What’s wrong with that?
    right:
    - Nothing, they looked hard enough
    wrong:
    - t: Even 10,000 users can’t show that
      note: They can show that it’s at most 4 points.
    - t: You can never say that
      note: You can say how large it is at most.
    reply: Even the largest gain that fits is below 5.
  - kind: number
    ask: 10000 people were tested in all. The margin of the gain is 2 points, and you measured a gain of 2. What’s
      the largest gain that still fits, in points?
    right: 4
    reply: 2 + 2 = 4.
    slips:
    - t: 2
      note: That’s what you measured. Go up by the margin.
  - kind: choice
    ask: What may you say?
    right:
    - “At most 4 points, too little for us”
    wrong:
    - t: “The change does exactly nothing”
      note: It may do 1 point. You only know that it’s little.
    - t: “We can’t tell yet”
      note: For your question, you can.
    reply: With enough data, “too small to matter” is a real result.
  prompt: “We asked 10,000 users. The change did nothing that luck can’t explain, so it does nothing that matters.”
    A gain would matter from 5 points on.
  reference_answer: It depends on how hard you looked. With 10,000 users, 5 points would have shown.
  difficulty: 3
  case_of: not-found-not-there
- key: rule-before-result
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  code:
  - 'Mon  ask: do more people sign up?'
  - Tue  show both pages by coin toss
  - 'Fri  look: new page 3 points up'
  - 'Fri  agree: 3 points is enough'
  solved:
  - What has to be fixed before you look at the numbers?
  - Question, rule and number of people come first. Then you measure, then you decide.
  - 'Smaller case: painting the target around the arrow: whoever draws it after the shot always hits.'
  parts:
  - kind: line
    ask: Tap the line that came at the wrong time.
    right: 4
    miss: Which line fits the rule to the result?
    reply: After looking, everybody finds a rule that fits.
    isLog: true
  - kind: order
    ask: Put it in the right order.
    right:
    - Ask the question
    - Agree what counts as enough
    - Show both pages by coin toss
    - Look, and apply the rule
    wrong: []
    slips: []
    reply: The rule has to be there before the result.
  prompt: How a team tested its new page.
  reference_answer: Agree first what counts. Otherwise the rule follows the result.
  difficulty: 3
- key: rule-before-result-2
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  code:
  - 'throws 10 times: 5 heads'
  - “those were for practice”
  - 'throws 10 times: 8 heads'
  - “see, it’s lucky!”
  solved:
  - What has to be fixed before you look at the numbers?
  - Question, rule and number of people come first. Then you measure, then you decide.
  - 'Smaller case: painting the target around the arrow: whoever draws it after the shot always hits.'
  parts:
  - kind: line
    ask: Tap the line that came at the wrong time.
    right: 2
    miss: Which line throws out a result?
    reply: He’d have kept it with 8 heads.
    isLog: true
  - kind: order
    ask: Put it in the right order.
    right:
    - 'Say: I throw 10 times, and all count'
    - 'Say: from 9 on I believe it'
    - Throw 10 times
    - Count, and apply the rule
    wrong: []
    slips: []
    reply: What counts is settled before the first throw.
  prompt: How a friend tested his lucky coin.
  reference_answer: Practice throws get named before, not after. Otherwise only good rounds count.
  difficulty: 3
  case_of: rule-before-result
- key: rule-before-result-3
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  code:
  - 'agree: compare weight after 8 weeks'
  - 200 people, half of them on the diet
  - 'weight: luck could explain it'
  - 'new question: do they feel better?'
  solved:
  - What has to be fixed before you look at the numbers?
  - Question, rule and number of people come first. Then you measure, then you decide.
  - 'Smaller case: painting the target around the arrow: whoever draws it after the shot always hits.'
  parts:
  - kind: line
    ask: Tap the line that came at the wrong time.
    right: 4
    miss: Which line looks for another question?
    reply: Ask enough questions, and one turns out well.
    isLog: true
  - kind: order
    ask: Put it in the right order.
    right:
    - 'Choose one question: weight'
    - Agree what counts as enough
    - Assign people by coin toss
    - Measure, and report the weight
    wrong: []
    slips: []
    reply: One question, chosen before.
  prompt: How a magazine tested a diet.
  reference_answer: A new question is allowed. But it needs new data, and the first result belongs in the report.
  difficulty: 3
  case_of: rule-before-result
- key: nothing-recall-1
  concept: hypothesis-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: First assume he’s {{guessing}}. Then 8 or more right comes up in about {{5%}} of cases. That’s {{rare}},
    but it happens.
  decoys:
  - certain
  - 80%
  - impossible
  prompt: “8 of 10 right, so he can taste it!” Finish your answer.
  reference_answer: Compare with what guessing would do.
  difficulty: 1
- key: nothing-recall-2
  concept: hypothesis-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Assume that nothing changed
  - Work out what luck would do then
  - Look how far off your result is
  - Say how well luck explains it
  prompt: How do you test whether a change did something?
  reference_answer: Assume, predict, compare, decide.
  difficulty: 2
- key: nothing-apply-1
  concept: hypothesis-tests
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3.1
  tolerance: 0
  unit: steps
  prompt: Before, 30% of parcels came late. In a new test, 80 of 200 do. Luck strays by 6.5. How many steps away
    is that? Round to one decimal.
  reference_answer: Expected 60. 20 ÷ 6.5 = 3.1.
  difficulty: 2
- key: nothing-apply-2
  concept: hypothesis-tests
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 10
  tolerance: 0
  unit: answers
  prompt: Somebody guesses on 50 questions with 5 answers each. How many right answers do you expect?
  reference_answer: A fifth of 50.
  difficulty: 2
- key: nothing-distinguish-1
  concept: hypothesis-tests
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    You may:
    - Luck is enough to explain this
    - A small effect may still be there
    You may not:
    - There’s no effect
    - It was luck
  replies:
  - piece: It was luck
    note: It could have been. You don’t know.
  prompt: A test ends. Luck explains the result well. What may you say?
  reference_answer: You didn’t prove anything. You have no reason to drop luck.
  difficulty: 3
- key: nothing-transfer-1
  concept: hypothesis-tests
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: “We couldn’t show a difference”
    correct: true
  - text: “There is no difference here”
    note: That would be “proven innocent”.
  - text: “The test failed”
    note: The test worked. It just didn’t find enough.
  prompt: In court, “not guilty” means the evidence wasn’t enough. What’s the matching sentence for a test?
  reference_answer: No proof of a difference isn’t proof of no difference.
  difficulty: 3
- key: nothing-connect-1
  concept: hypothesis-tests
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - want, stray = 100 * .5, 5
  - seen = 62.5
  - steps = seen / stray
  - print(steps)
  wrong: 2
  fix: steps = (seen - want) / stray
  decoys:
  - steps = seen - stray
  - steps = (seen - 100) / stray
  replies:
  - piece: steps = (seen - 100) / stray
    note: That compares with 100 of 100.
  prompt: 'The code should print how many steps the result is away from “nothing changed”: 2.5. Fix the wrong line.'
  reference_answer: Compare with what you’d expect, not with zero.
  difficulty: 3
---

## Tap water or bottled? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hypothesis-tests -->
<!-- short -->

<!-- figure: 1 -->

### Let guessers try
<!-- figure: 2 -->

### And your friend?
<!-- figure: 3 -->

<!-- task: if-nothing-changed -->

<!-- task: the-boring-assumption -->

## When luck explains it {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hypothesis-tests -->
<!-- short -->

<!-- task: not-found-not-there -->

<!-- task: rule-before-result -->

### Tell a friend
Assume the boring thing, see what luck does, compare. If luck explains it, you’ve shown nothing. Not even that there’s **nothing**.

Next puzzle: eight people with the old sign-up, eight with the new one. No formula at hand, just scissors and a hat. How do you test **that**?

## Start with the boring explanation {#full-1}
<!-- locator: Full text -->

Somebody claims something exciting: the new page works better, a friend can taste bottled water. You can’t test that directly, because “better” doesn’t say how much. But the boring explanation predicts exact numbers: if he’s guessing, he gets 5 of 10 on average, and 8 or more in about 5% of cases.

So turn it around. Assume that nothing’s going on. Work out what luck alone would do. Then look at your result. If luck does this often, you have no reason to believe in more. If luck hardly ever does it, the boring explanation is a poor one.

The boring assumption is called the **null hypothesis**. And fix before you measure: one question, how many tries, and how rare it has to be for you to drop luck.

## Where it stops working {#full-2}
<!-- locator: Full text -->

“Luck explains it well” doesn’t mean “it was luck”. With few people, even a large effect looks like luck. So always say how hard you looked, and which effects would still fit.

And a surprising result doesn’t tell you why. Perhaps your friend saw the label. A test rules out luck. It doesn’t rule out cheating, mistakes, or the wrong people.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Null and alternative hypotheses](https://openstax.org/books/introductory-statistics-2e/pages/9-1-null-and-alternative-hypotheses) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Hypothesis testing, introduction](https://openstax.org/books/introductory-statistics-2e/pages/9-introduction) in the same book.
