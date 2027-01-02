---
slug: utilitarianism
title: 'Utilitarianism: judging by consequences'
objectives:
- Add up what a choice does to everyone it touches
- Spot who was left out of the count, and what a sum can’t show
concepts:
- consequentialism
exercises:
- key: which-plan-wins
  concept: consequentialism
  kind: check
  dimension: application
  format: steps
  solved:
  - Gain per person × number of people, for each plan.
  - Take off what it costs the others.
  - 'Smaller case: 3 people gain 2 each, 1 person loses 4. 6 − 4 = 2.'
  parts:
  - kind: number
    ask: 'Route A: how many minutes in all?'
    right: 1000
    slips:
    - t: 205
      note: Each of the 200 saves 5. Multiply.
    - t: 40
      note: Multiply, don’t divide.
    reply: 200 × 5.
  - kind: number
    ask: 'Route B: how many minutes in all?'
    right: 1200
    slips:
    - t: 80
      note: Each of the 60 saves 20. Multiply.
    - t: 3
      note: Multiply, don’t divide.
    reply: 60 × 20.
  - kind: choice
    ask: Which one does the utilitarian pick?
    right:
    - Route B
    wrong:
    - t: Route A, since more people gain from it
      note: It isn’t a vote. How much each one gains counts as well.
    reply: 1200 is more than 1000, though fewer people gain.
  prompt: A bus can take one of two routes. Route A saves 200 riders 5 minutes each. Route B saves 60 riders 20
    minutes each. Nobody loses anything. Count by minutes saved.
  reference_answer: More people isn’t the same as more good. Both the number and the amount count.
  difficulty: 2
- key: which-plan-wins-2
  concept: consequentialism
  kind: check
  dimension: application
  format: steps
  solved:
  - Gain per person × number of people, for each plan.
  - Take off what it costs the others.
  - 'Smaller case: 3 people gain 2 each, 1 person loses 4. 6 − 4 = 2.'
  parts:
  - kind: number
    ask: How many minutes do the visitors gain in all?
    right: 2400
    slips:
    - t: 110
      note: Each of the 80 gains 30. Multiply.
    reply: 80 × 30.
  - kind: number
    ask: How many are left after the employees’ loss?
    right: 1200
    slips:
    - t: 2400
      note: The employees count, too.
    - t: 2280
      note: That’s the loss of one of them. There are 10.
    - t: 3600
      note: A loss is taken off.
    reply: 2400 − 10 × 120 = 1200.
  - kind: choice
    ask: Which assumption in this count would you check first?
    right:
    - That both kinds of hour weigh the same
    wrong:
    - t: That 80 × 30 is 2400
      note: It is.
    reply: If a lost hour of sleep weighs more than twice as much, it turns around.
  prompt: The library could open at 7 instead of 9. 80 early visitors would gain 30 minutes each. 10 employees would
    lose 120 minutes of sleep each. Count an hour of sleep and an hour of reading the same.
  reference_answer: Above zero, so by this count the library opens at 7. The sum is easy. What goes into it isn’t.
  difficulty: 2
  case_of: which-plan-wins
- key: who-is-missing
  concept: consequentialism
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Everyone it touches counts, also those who never show up at a meeting.
  - Put the missing group in, and add up again.
  - 'Smaller case: two friends share your cake and are happy. Who’s missing? You.'
  parts:
  - kind: choice
    ask: Who’s missing from that count?
    right:
    - The neighbors who want to sleep
    wrong:
    - t: The guests who like it most
      note: They’re among the 40.
    - t: People in other towns
      note: Nobody there hears it.
    reply: They aren’t at the café, but they hear the music.
  - kind: number
    ask: 20 neighbors, each −5. What’s the total now?
    right: 20
    slips:
    - t: -100
      note: That’s the neighbors alone. Add the guests.
    - t: 220
      note: A loss is taken off.
    reply: 120 − 20 × 5 = 20.
  - kind: number
    ask: How many neighbors would bring it down to exactly 0?
    right: 24
    slips:
    - t: 40
      note: That’s the number of guests. Divide 120 by 5.
    - t: 4
      note: Those come on top of the 20.
    reply: 120 ÷ 5 = 24.
  prompt: 'A café wants music until midnight. The owner’s count: “40 guests, each +3. That’s +120. Let’s do it.”'
  reference_answer: Still above zero, but barely. Nobody would have seen that from the first count.
  difficulty: 2
- key: who-is-missing-2
  concept: consequentialism
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Everyone it touches counts, also those who never show up at a meeting.
  - Put the missing group in, and add up again.
  - 'Smaller case: two friends share your cake and are happy. Who’s missing? You.'
  parts:
  - kind: choice
    ask: Who’s missing from that count?
    right:
    - The few who can’t stop playing
    wrong:
    - t: The players who hardly notice it
      note: They’re among the 1000, with a small gain.
    - t: The people who wrote the code
      note: They don’t carry the effect.
    reply: A small joy for many can hide a big loss for a few.
  - kind: number
    ask: 30 players each lose 40, in sleep and grades. What’s the total, if the other 970 still gain 1 each?
    right: -230
    slips:
    - t: 970
      note: The 30 count as well.
    - t: -200
      note: 30 of the 1000 no longer gain. That leaves 970.
    - t: 230
      note: Which one is larger, the gain or the loss?
    reply: 970 − 30 × 40 = −230.
  prompt: 'A game studio adds a daily prize to keep players coming. Its count: “1000 players, each +1. That’s +1000.”'
  reference_answer: 'An average player is fine. The sum says: don’t do it.'
  difficulty: 2
  case_of: who-is-missing
- key: what-goes-in
  concept: consequentialism
  kind: check
  dimension: application
  format: sort
  groups:
    Goes in:
    - How much it will hurt
    - How many people it helps
    - Whether others lose trust later
    Stays out:
    - That it was meant well
    - That it breaks a rule, if nobody is worse off
  replies:
  - piece: Whether others lose trust later
    note: That’s an effect, just a slow one.
  - piece: That it was meant well
    note: It may say something about you. The sum asks what happened.
  prompt: For a utilitarian, only what a choice does to people’s lives counts. What goes into the sum?
  reference_answer: Later effects count as well. Good intentions don’t, by themselves.
  difficulty: 2
- key: what-goes-in-2
  concept: consequentialism
  kind: check
  dimension: application
  format: sort
  groups:
    Goes in:
    - The fear of a stranger far away
    - The pain of an animal
    - Relief that lasts for years
    Stays out:
    - That it’s my own child, so it counts double
    - That my family has always done it this way
  replies:
  - piece: The pain of an animal
    note: If it can suffer, it counts. Jeremy Bentham already said so.
  - piece: That it’s my own child, so it counts double
    note: Each counts as one, and that’s a hard demand.
  prompt: 'Once more: what goes into a utilitarian’s sum?'
  reference_answer: Everyone’s wellbeing counts the same, whoever they are.
  difficulty: 2
  case_of: what-goes-in
- key: outcomes-recall-1
  concept: consequentialism
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Somebody asks how a utilitarian decides. Finish the sentence.
  reference_answer: Everyone, equally, gains and losses.
  difficulty: 1
  text: Look at what each choice does to {{everyone it touches}}. Count each person {{the same}}, add up gains and
    {{losses}}, and take the best total.
  decoys:
  - the people who vote
  - by rank
  - intentions
- key: outcomes-recall-2
  concept: consequentialism
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A new bench makes 30 people a little happier, +2 each. It blocks the way for 4 people in wheelchairs,
    −10 each. What’s the total?
  reference_answer: 30 × 2 − 4 × 10 = 20.
  difficulty: 1
  answer: 20
  tolerance: 0
- key: outcomes-recall-3
  concept: consequentialism
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put a utilitarian’s steps in order.
  reference_answer: The second step is the one people skip.
  difficulty: 1
  items:
  - List the choices you have
  - Ask whom each one touches
  - Estimate gain and loss for each of them
  - Add up, and take the best total
- key: outcomes-apply-1
  concept: consequentialism
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A park can have a playground (50 children, +4 each) or parking spaces (90 drivers, +2 each). By how much
    is the better total ahead?
  reference_answer: 200 against 180.
  difficulty: 2
  answer: 20
  tolerance: 0
- key: outcomes-apply-2
  concept: consequentialism
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A factory gives 200 people work, +6 each. Its smoke harms 150 people, −9 each. What’s the total?
  reference_answer: 1200 − 1350 = −150.
  difficulty: 2
  answer: -150
  tolerance: 0
- key: outcomes-distinguish-1
  concept: consequentialism
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which reason would a utilitarian give, and which one wouldn’t they?
  reference_answer: Listen for what happens afterward.
  difficulty: 3
  groups:
    A utilitarian would:
    - “Lying here would make people trust us less”
    - “It spares a hundred people a long wait”
    They wouldn’t:
    - “A lie is a lie, whatever comes of it”
    - “A good person doesn’t do such a thing”
  replies:
  - piece: “Lying here would make people trust us less”
    note: It’s against the lie, but because of its effects.
- key: outcomes-transfer-1
  concept: consequentialism
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A town can give one family a clean house or 2000 people a free ice cream. The sum is slightly higher for
    the ice cream. What does the sum not show you?
  reference_answer: Many tiny gains can outweigh a life-changing one. Whether that’s right is what people argue
    about.
  difficulty: 3
  options:
  - text: How little each of the 2000 gains
    correct: true
  - text: How many people like ice cream in this town
    note: That went into the sum.
  - text: Which of the two totals is the larger one
    note: That’s exactly what it shows.
- key: outcomes-connect-1
  concept: consequentialism
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A report recommends a dam. One line leaves something out. Fix it.
  reference_answer: 4500 − 6000 = −1500. One forgotten group turns it around.
  difficulty: 3
  lines:
  - The dam gives 900 people power, +5 each
  - Nobody else is affected
  - So the total is +4500 and we should build
  wrong: 1
  fix: 200 people lose their homes, −30 each
  decoys:
  - The power comes from the river
  - The 900 people are glad about it
  replies:
  - piece: The power comes from the river
    note: True, and nobody is counted by it.
  - piece: The 900 people are glad about it
    note: They’re already in line 1.
---

## Sixty-one people, one night {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: consequentialism -->
<!-- short -->

The city wants concerts in the park behind the library. Juno is asked to say whether that’s a good idea. Somebody has to tell it what **good** means.

<!-- figure: 1 -->

### Move the sliders
<!-- figure: 2 -->

### Same total
<!-- figure: 3 -->

<!-- task: which-plan-wins -->

<!-- task: who-is-missing -->

## What a sum can do {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: consequentialism -->
<!-- short -->

<!-- task: what-goes-in -->

### Five for one
<!-- figure: 4 -->

### Tell a friend
Ask whom it touches, and how much. Count everyone the same. And then ask the question that the sum won’t answer: who carries the loss?

Next puzzle: a lie that helps you and hurts nobody. The sum says yes. Who says **no**?

## The idea, and where it comes from {#full-1}
<!-- locator: Full text -->

In London in the 18th and 19th centuries, Jeremy Bentham and John Stuart Mill asked what laws are for. Their answer: for people’s happiness, and everybody’s counts the same. In its day that was a bold thing to say about servants, women and prisoners.

Three parts belong together. **Only consequences count**, not good intentions. **What counts is how people fare**, their joy and suffering. And **everyone counts equally**, strangers as well as friends.

You can use this way of thinking without believing it’s the whole truth. Whoever asks “who else does this touch?” makes better decisions than someone who doesn’t.

## Objections worth taking seriously {#full-2}
<!-- locator: Full text -->

- **How do you measure it?** Is your joy a 3 or a 4? The numbers in this lesson are made up so that you can see how the sum works. In real life, they’re often the weakest part.
- **Nobody knows the future.** Utilitarians answer: then go by what you can expect.
- **It uses people.** If a sum says that one may be hurt for the good of many, is that fine? *Act* utilitarians look at each single choice. *Rule* utilitarians ask which rules would do the most good if people lived by them, and a rule like “doctors may take organs from visitors” wouldn’t be one of them.
- **It asks too much.** If a stranger counts as much as your sister, may you ever buy her a birthday present?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Consequentialism](https://plato.stanford.edu/entries/consequentialism/) takes the idea apart and answers the objections.
- [The History of Utilitarianism](https://plato.stanford.edu/entries/utilitarianism-history/) on Bentham, Mill and those before them.
