---
slug: off-by-half-in-june
title: Perfect in May, off by half in June
objectives:
- Find out why a perfect model fails
- Plan a check that would have caught it
concepts:
- claim-and-evidence
exercises:
- key: off-by-half
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'May: 31 days of sign-ups'
  - 'model: 31 knobs, one per day'
  - 'May: off by 0 on every day'
  - 'June: said 4,000, came 2,000'
  - 'posters, price, page: unchanged'
  solved:
  - Compare how good it was on old data and on new data.
  - Was last month ever a test? Or had the model seen it already?
  - 'Smaller case: you copy down ten lottery numbers. Do you know the eleventh?'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - It learned May by heart
    wrong:
    - t: June was simply a bad month
      note: Possible. But look at how many knobs it has.
    - t: Somebody changed the page
      note: The list says nothing was changed.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says why it could hit May exactly?
    reply: '31 knobs for 31 days: one for each.'
    isLog: true
  - kind: number
    ask: How many times as many as came did the model promise?
    right: 2
    reply: 4,000 ÷ 2,000 = 2.
    slips:
    - t: 2000
      note: That’s how many too many.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A simple line, made from May, is just as far off
    wrong:
    - t: The model hits every single day of May once again
      note: It knows May by heart. That shows nothing.
    - t: It hits every day of April, trained on April
      note: That’s learning by heart once more.
    reply: Then June itself was strange, and no model could have known.
  prompt: Sprout’s model matched May **exactly**. For June it said 4,000 sign-ups, and there were 2,000.
  reference_answer: With a knob per day, it copied May, luck included. Nobody tested it on days it hadn’t seen.
  difficulty: 4
- key: off-by-half-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'spring: 90 days of sales'
  - 'clues: 120, even the moon'
  - 'spring: off by 0 buns'
  - 'summer: ordered 600, sold 300'
  - 'bakery next door: as in spring'
  solved:
  - Compare how good it was on old data and on new data.
  - Was last month ever a test? Or had the model seen it already?
  - 'Smaller case: with 120 excuses, one always fits.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - It learned spring by heart
    wrong:
    - t: In summer, nobody eats buns
      note: Next door, they sell as many as in spring.
    - t: The moon changed
      note: It changes each month. That’s just what it shouldn’t use.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says why it could know every day?
    reply: 120 clues for 90 days.
    isLog: true
  - kind: number
    ask: What share of the ordered buns was sold, in %?
    right: 50
    reply: 300 of 600 is 50%.
    slips:
    - t: 300
      note: That’s the count.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A model with 3 clues also orders twice too many
    wrong:
    - t: The model still hits spring
      note: It knows spring by heart.
    - t: With 200 clues, it hits all of spring just as well
      note: Of course. Even more easily.
    reply: Then summer itself was different.
  prompt: A bakery’s model knew **every** day in spring. Now it orders 600 buns, and 300 are left over.
  reference_answer: 'More clues than days: for every odd day, one fits by luck.'
  difficulty: 4
  case_of: off-by-half
- key: off-by-half-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'clues: age, visits, last click'
  - 'clue: “reason for canceling”'
  - 'demo: 500 old customers, 100%'
  - 'real life: 50% of alarms right'
  - 'customers: same kind as before'
  solved:
  - Compare how good it was on old data and on new data.
  - Was last month ever a test? Or had the model seen it already?
  - 'Smaller case: a quiz with the answers printed on the back. Everybody is brilliant.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - It knew the answer in the demo
    wrong:
    - t: Customers have become moody
      note: 'The list says: same kind as before.'
    - t: 500 customers are too few to learn
      note: Too few wouldn’t give 100%. Look at the clues.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line gives the answer away?
    reply: Only somebody who has canceled gives a reason.
    isLog: true
  - kind: number
    ask: Of 80 alarms in real life, how many are right?
    right: 40
    reply: 50% of 80 is 40.
    slips:
    - t: 50
      note: That’s the percentage.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without that clue, the demo still shows 100%
    wrong:
    - t: With the clue, the demo shows 100%
      note: We know that already.
    - t: The AI explains each of its alarms very nicely
      note: An explanation isn’t a test.
    reply: Then the clue wasn’t what made it perfect.
  prompt: An AI predicted who’ll cancel, and was **never** wrong in the demo. In real life, half of its alarms are
    wrong.
  reference_answer: The reason is only known afterward. In real life, that field is still empty.
  difficulty: 4
  case_of: off-by-half
- key: build-it-again
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 1  take all days of May
  - 2  give it 31 knobs
  - '3  check it on May: off by 0'
  - 4  promise June to the boss
  solved:
  - Where should somebody have noticed it in time?
  - Hide the newest part before the model learns.
  - 'Smaller case: ask about the chapter that wasn’t in the homework.'
  parts:
  - kind: line
    ask: Which step has to change?
    right: 3
    miss: True, but who would have noticed? Look for the step that was supposed to catch it.
    reply: A check on days it already knew.
    isLog: true
  - kind: fix
    ask: Your change.
    text: 3  check it on {{the last week, hidden before}}
    tiles:
    - t: May once more, more carefully
      note: It knows May by heart.
    - t: the days it hits best
      note: Then it will always look good.
    reply: To the model, the hidden week is as new as June.
    typed: []
    slips: []
  - kind: order
    ask: Put the new plan in order.
    right:
    - Hide the last week
    - Learn from the other days
    - Test it on the hidden week
    - Tell the boss, with its usual miss
    wrong: []
    slips: []
    reply: Hide, learn, test, tell.
  prompt: 'Sprout wants a model it can believe. That’s how it was done so far:'
  reference_answer: The check has to be on days it hasn’t seen. Then 31 knobs would have shown.
  difficulty: 4
- key: build-it-again-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 1  collect 90 days of sales
  - 2  use 120 clues, even the moon
  - 3  order as the model says
  solved:
  - Where should somebody have noticed it in time?
  - Hide the newest part before the model learns.
  - 'Smaller case: who eats buns on Sundays? That you can explain. The moon you can’t.'
  parts:
  - kind: line
    ask: Which step has to change?
    right: 2
    miss: That’s not what made it silly. What did it have too many of?
    reply: More clues than days.
    isLog: true
  - kind: fix
    ask: Your change.
    text: 2  use {{weekday and weather, then test}}
    tiles:
    - t: 240 clues to be safe
      note: Then it’s even easier to learn by heart.
    - t: only the moon
      note: It has no reason to change the sale of buns.
    reply: Few clues, each with a reason.
    typed: []
    slips: []
  - kind: order
    ask: Put the new plan in order.
    right:
    - Choose a few clues with a reason
    - Hide the newest 20 days
    - Learn from the other 70
    - Order by it if the 20 days fit
    wrong: []
    slips: []
    reply: Choose, hide, learn, test.
  prompt: 'The bakery wants to do better. That’s how it was done so far:'
  reference_answer: Few clues with a reason, and a test on hidden days.
  difficulty: 4
  case_of: build-it-again
- key: build-it-again-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 1  take 500 old customers
  - 2  use every field there is
  - 3  test on customers from before
  - 4  sell it as “never wrong”
  solved:
  - Where should somebody have noticed it in time?
  - Hide the newest part before the model learns.
  - 'Smaller case: forecasting rain with a wet umbrella from the evening.'
  parts:
  - kind: line
    ask: Which step has to change?
    right: 2
    miss: Fine in itself. But what did the model know about these customers?
    reply: One of the fields was the answer.
    isLog: true
  - kind: fix
    ask: Your change.
    text: 2  use only what’s known {{before somebody cancels}}
    tiles:
    - t: after somebody has canceled
      note: That’s just the mistake.
    - t: to the boss
      note: It matters when, not who.
    reply: In real life, nobody knows the rest.
    typed: []
    slips: []
  - kind: order
    ask: Put the new plan in order.
    right:
    - Cross out fields filled in afterward
    - Hide the newest customers
    - Learn from the older ones
    - Count right alarms on hidden ones
    wrong: []
    slips: []
    reply: Cross out, hide, learn, count.
  prompt: 'The AI for cancellations gets a second chance. That’s how it was done so far:'
  reference_answer: Only use what you’ll know at the moment of the prediction.
  difficulty: 4
  case_of: build-it-again
- key: half-incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: May was no {{test}}. The model had already {{seen}} it. We need days it {{didn’t know}}, and its usual miss
    there.
  decoys:
  - holiday
  - missed
  - liked
  prompt: “But it was perfect in May!” Explain it to your boss.
  reference_answer: It had already seen May.
  difficulty: 1
- key: half-incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  groups:
    By heart:
    - As many knobs as days
    Answer leaked:
    - A field filled in afterward
    World changed:
    - A new competitor since June
  replies:
  - piece: A new competitor since June
    note: No old data could have known that.
  prompt: A model is perfect on old data and poor in real life. What may be behind it?
  reference_answer: By heart, leaked, or a changed world.
  difficulty: 3
- key: half-incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: A model promises 900 visitors, and 600 come. By what share of those who came was it too high, in %?
  reference_answer: 300 too many, out of 600.
  difficulty: 2
- key: half-incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    By heart:
    - A simple line still hits June
    Changed world:
    - All models fail from June 10 on
  replies:
  - piece: All models fail from June 10 on
    note: On June 10, something happened.
  prompt: The model fails in June. What points to learning by heart, and what to a changed world?
  reference_answer: Does a simple model fail as well?
  difficulty: 3
- key: half-incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Write it down before the game
    correct: true
  - text: Let them explain more games
    note: They’ll be right about those as well, afterward.
  - text: Believe them, they’re always right
    note: Afterward isn’t predicting.
  prompt: A friend explains after each game why it had to end that way, and is always right. Before the game, they
    say nothing. What do you suggest?
  reference_answer: Afterward, everybody fits.
  difficulty: 3
- key: half-incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: order
  items:
  - On which data was it tested?
  - Had it seen those data before?
  - Did it know anything from afterward?
  - May I test it on my newest days?
  prompt: Somebody offers you a model that’s “100% accurate”. Put your questions in order.
  reference_answer: On what? Seen before? What did it know? Then try it.
  difficulty: 2
---

## Zero misses {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

In May, the model was right on every single day. The boss hired two people for June. Half of the sign-ups never came.

Who’s guilty: June, or the model? Say it, show the line, and say what would change your mind.

<!-- task: off-by-half -->

<!-- task: build-it-again -->

### Case closed
Being perfect on old data isn’t proof. It’s a **warning**. Real numbers have luck in them, and nobody can predict luck.

## Why perfect is suspicious {#full-1}
<!-- locator: Full text -->

The model matched all 31 days of May exactly. It had 31 knobs, one for each day. That way, you can match any list of numbers, even a random one.

In June, it promised 4,000 sign-ups, and 2,000 came. Posters, price and page were the same as before.

Sign-ups swing from day to day, just by luck. A model that’s never off has learned this luck by heart. A good one is always a bit off, and on new days about as much as on old ones.

There’s a second way to be perfect: the answer is hidden among the clues. Whoever knows the “reason for canceling” doesn’t have to predict anything.

The claim could be wrong. Perhaps June was strange, and nobody could have known. You’d see that if a simple line from May failed just as badly.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Overfitting](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting) from Google’s free machine learning course.
