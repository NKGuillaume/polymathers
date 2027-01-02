---
slug: problem-of-induction
title: The problem of induction
objectives:
- Name the assumption that carries you from past cases to the next one
- Decide whether that assumption is safe in the case before you
concepts:
- problem-of-induction
exercises:
- key: the-silent-premise
  concept: problem-of-induction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What has to be added, so that the past says something about tomorrow?
  - It’s always about staying the same in the way that matters.
  - 'Smaller case: the kettle boiled 50 times. It’ll boil today, if nothing in it has changed.'
  parts:
  - kind: choice
    ask: Which premise is missing?
    right:
    - Today is like those 900 times
    wrong:
    - t: The elevator was built by experts
      note: That may be why it worked. It still doesn’t reach today.
    - t: 900 is a very large number
      note: Large, and still all in the past.
    reply: Without it, 900 past rides say nothing about this one.
  - kind: choice
    ask: Which news would break that premise?
    right:
    - The cable was swapped this morning
    wrong:
    - t: It worked an hour ago, too
      note: That makes it 901.
    - t: Many people ride it each day
      note: That was so before as well.
    reply: Now today isn’t like those 900 times.
  prompt: “The elevator has worked 900 times, so it’ll work now.” Something between the two halves is left unsaid.
  reference_answer: 'The bridge from “so far” to “next time” is: this time is like the others.'
  difficulty: 2
- key: the-silent-premise-2
  concept: problem-of-induction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What has to be added, so that the past says something about tomorrow?
  - It’s always about staying the same in the way that matters.
  - 'Smaller case: the kettle boiled 50 times. It’ll boil today, if nothing in it has changed.'
  parts:
  - kind: choice
    ask: Which premise is missing?
    right:
    - This April is like the earlier ones
    wrong:
    - t: Umbrellas are useful when it rains in April
      note: That may explain the past. You need the next step.
    - t: The ads were well made
      note: Good ads can meet a new world.
    reply: That’s what carries it over.
  - kind: choice
    ask: Which news would break that premise?
    right:
    - A three-month drought is forecast
    wrong:
    - t: Last April broke the sales record again
      note: That’s one more past case that fits.
    - t: The ads run on the same day
      note: The same as before, so nothing breaks.
    reply: No rain, no umbrellas, however good the ads were.
  prompt: “Our ads sold umbrellas every April, so they’ll sell this April.” Something is left unsaid.
  reference_answer: The ads are the same. Is April?
  difficulty: 2
  case_of: the-silent-premise
- key: spot-the-circle
  concept: problem-of-induction
  kind: check
  dimension: application
  format: steps
  code:
  - 1 Once, today was the future
  - 2 It always resembled the past
  - 3 So from now on it will too
  - 4 The future resembles the past
  solved:
  - A circle proves something by using it.
  - Which line already needs what the last line says?
  - 'Smaller case: “I never lie. How do I know? I just told you.”'
  parts:
  - kind: line
    ask: Tap the line that already uses what it should prove.
    right: 3
    miss: Which line goes from “so far” to “from now on”?
    reply: That step works only if the future resembles the past.
  - kind: choice
    ask: Why is that a problem?
    right:
    - It assumes the very thing in question
    wrong:
    - t: The past cases in line 2 were counted wrongly
      note: Line 2 can be true to the last case.
    - t: Nobody can count that many cases
      note: More cases would meet the same step.
    reply: You can’t pull yourself up by that rope while you hold both ends.
  prompt: Somebody tries to prove that the future resembles the past.
  reference_answer: 'Hume saw this in the 18th century: you can’t justify trusting the past by pointing at the past.'
  difficulty: 2
- key: spot-the-circle-2
  concept: problem-of-induction
  kind: check
  dimension: application
  format: steps
  code:
  - 1 My ball tells the future
  - '2 I asked it: are you right?'
  - 3 It said yes, so it is right
  - 4 You can trust my ball
  solved:
  - A circle proves something by using it.
  - Which line already needs what the last line says?
  - 'Smaller case: “I never lie. How do I know? I just told you.”'
  parts:
  - kind: line
    ask: Tap the line that already uses what it should prove.
    right: 3
    miss: Where does he get that from?
    reply: He asked the ball whether the ball is right.
  - kind: choice
    ask: 'A fan of induction says: “My method is different, it worked so far.” Does that leave the circle?'
    right:
    - No, “so far” must still reach tomorrow
    wrong:
    - t: Yes, because success so far is proof enough
      note: Proof for the past. Tomorrow is the question.
    - t: Yes, because a crystal ball is silly
      note: It is. But this is about the shape of the argument.
    reply: Same shape. That’s what makes Hume’s point so stubborn.
  prompt: A salesman defends his crystal ball.
  reference_answer: The circle is easy to see in a crystal ball, and easy to miss in our own habits.
  difficulty: 2
  case_of: spot-the-circle
- key: day-301
  concept: problem-of-induction
  kind: check
  dimension: application
  format: order
  items:
  - Say what you’re about to rely on
  - Ask what made it work for 300 days
  - Ask what could have changed since
  - Check that one thing today
  decoys:
  - Wait for day 302 to be sure
  replies:
  - piece: Wait for day 302 to be sure
    note: Then you’d have 301 past cases, and the same question.
  - piece: Check that one thing today
    before: Ask what could have changed since
    note: First find out what’s worth checking.
  prompt: Juno gave the right opening hours for 300 days. Before you rely on day 301, put the checks in order. One
    piece doesn’t belong.
  reference_answer: Don’t count more days. Ask whether the cause is still there.
  difficulty: 2
- key: day-301-2
  concept: problem-of-induction
  kind: check
  dimension: application
  format: order
  items:
  - 'Say what you’re about to rely on: the ice holds'
  - 'Ask what made it hold: weeks of frost'
  - 'Ask what has changed: two warm days'
  - Measure the ice before you step on it
  decoys:
  - Cross fast, since it held ten times
  replies:
  - piece: Cross fast, since it held ten times
    note: The ten times were in the frost.
  - piece: Measure the ice before you step on it
    before: 'Ask what has changed: two warm days'
    note: The change tells you what to measure.
  prompt: You’ve crossed the frozen lake ten times. Before the eleventh, put the checks in order. One piece doesn’t
    belong.
  reference_answer: Ten crossings tell you about cold weeks.
  difficulty: 2
  case_of: day-301
- key: induction-recall-1
  concept: problem-of-induction
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Why doesn’t “it always worked” prove that it will work again?
  reference_answer: That’s the problem David Hume raised.
  difficulty: 1
  text: 'You also need: the next case is {{like}} the past ones. Logic can’t {{prove}} that, and to argue for it
    from past cases goes in a {{circle}}.'
  decoys:
  - older than
  - guess
  - straight line
- key: induction-recall-2
  concept: problem-of-induction
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which step needs “the next one is like the others”?
  reference_answer: Only the first two go beyond what was seen.
  difficulty: 2
  groups:
    Needs it:
    - All swans I saw were white, so the next one is
    - It rained every Monday, so bring a coat on Monday
    Doesn’t need it:
    - All 12 eggs are broken, so this one of them is
    - It rained on Monday, so it rained this week
  replies:
  - piece: All 12 eggs are broken, so this one of them is
    note: You’ve looked at all 12. Nothing new is claimed.
- key: induction-recall-3
  concept: problem-of-induction
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: 'Put the argument about the sun in order: what was seen, then the silent premise, then the conclusion.'
  reference_answer: The middle line is the one nobody says.
  difficulty: 1
  items:
  - The sun has come up every day so far
  - Tomorrow is like the days so far
  - So the sun will come up tomorrow
- key: induction-apply-1
  concept: problem-of-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A turkey is fed at 9 am for 300 days. On which day is its belief “I get fed at 9” best supported by past
    cases?
  reference_answer: Its evidence is at its peak just before it fails. Bertrand Russell told such a story about a
    chicken.
  difficulty: 2
  options:
  - text: The day before the feast
    correct: true
  - text: The first day
    note: With one case? It has hardly anything to go on.
  - text: It’s the same on all of the 300 days
    note: Each feeding adds a case.
- key: induction-apply-2
  concept: problem-of-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A lock has survived 1,000 break-in attempts. What would make you trust it less tomorrow, although the
    1,000 stay true?
  reference_answer: Tomorrow’s burglars aren’t like the past ones.
  difficulty: 2
  options:
  - text: Someone published how to open it
    correct: true
  - text: There was attempt 1,001, and it held
    note: One more case for the lock.
  - text: The 1,000 attempts took ten years
    note: That alone changes nothing about tomorrow.
- key: induction-distinguish-1
  concept: problem-of-induction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two worries about a forecast. Which is which?
  reference_answer: More data helps with the first worry, and not with the second.
  difficulty: 3
  groups:
    Too few cases:
    - “You asked three people about the election”
    - “One sunny day, and you call it a dry town”
    The world has changed:
    - “Your data is from before the new road”
    - “These are sales from before the prices doubled”
  replies:
  - piece: “Your data is from before the new road”
    note: A million cars from before the road don’t help.
- key: induction-transfer-1
  concept: problem-of-induction
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A school always planned 10 absent students on exam day, and it always fit. This year the exam is online
    for the first time. What’s the best plan?
  reference_answer: Buses and colds kept people away. Online, other things will.
  difficulty: 3
  options:
  - text: Plan again, since the cause may be gone
    correct: true
  - text: Plan 10, since it has always been right
    note: It was right for exams in a building.
  - text: Plan nothing, since the past is useless
    note: It isn’t useless. Ask which part of it carries over.
- key: induction-connect-1
  concept: problem-of-induction
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: An AI report ends too boldly. Fix the line that claims more than the rest supports.
  reference_answer: Past cases support the next one as far as it’s like them.
  difficulty: 3
  lines:
  - The model was right on all 500 old cases
  - The old cases come from one hospital
  - So it will be right in every hospital
  - We should test it where we use it
  wrong: 2
  fix: So it’s likely to be right on cases like those
  decoys:
  - So it was never wrong in this hospital
  - So 500 cases say nothing at all
  replies:
  - piece: So it was never wrong in this hospital
    note: That goes past the 500 cases, too.
  - piece: So 500 cases say nothing at all
    note: They do say something, about cases like them.
---

## 300 good mornings {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: problem-of-induction -->
<!-- short -->

Juno has given the right opening hours every single day. Somebody on the team says: “Then we can stop checking.” Before you answer, think about the sun, and about a turkey.

<!-- figure: 1 -->

### A turkey counts
<!-- figure: 2 -->

### Both ideas fit
<!-- figure: 3 -->

<!-- task: the-silent-premise -->

## Can you prove it? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: problem-of-induction -->
<!-- short -->

### It has always held
<!-- figure: 4 -->

<!-- task: spot-the-circle -->

<!-- task: day-301 -->

### Tell a friend
Past cases help only if the next one is like them. You can’t prove that it is. But you can ask what made them come out that way, and whether that’s still there.

Next puzzle: everybody cheats on this form. That’s a **fact**. Does it follow that you may?

## Hume’s two dead ends {#full-1}
<!-- locator: Full text -->

David Hume asked what supports the step from “bread has fed me so far” to “this bread will feed me”. He saw two ways to justify it, and both fail.

**By pure logic?** No. There’s no contradiction in bread that suddenly doesn’t feed you. You can imagine it, so logic alone doesn’t rule it out.

**From experience?** That would mean: so far, the future has resembled the past, so it will go on. But this already takes the step that you wanted to justify. It goes in a circle.

Hume didn’t conclude that we should stop expecting bread to feed us. He said that **habit** carries us, not proof, and that we couldn’t live without it.

## Answers people have tried {#full-2}
<!-- locator: Full text -->

- **It’s the best bet.** Hans Reichenbach argued: if there’s any regularity to be found, this method will find it in the end. If there’s none, no other method will do better.
- **It’s what “reasonable” means.** Peter Strawson held that asking whether it’s reasonable to go by past cases is like asking whether the law is legal.
- **Look for the explanation.** Some say that the best explanation of 10,000 sunrises is a turning Earth, and that’s what we rely on, not the counting.

None of these has convinced everyone. In practice, the third is the most useful. Don’t ask only how often something has worked. Ask what makes it work, and whether that’s still so today.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Problem of Induction](https://plato.stanford.edu/entries/induction-problem/) lays out Hume’s argument and the answers to it.
- [David Hume](https://plato.stanford.edu/entries/hume/) on his life and his view of habit.
