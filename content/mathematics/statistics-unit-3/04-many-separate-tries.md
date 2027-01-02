---
slug: many-separate-tries
title: The law of large numbers
objectives:
- Say what settles with many tries, and what doesn’t
- Answer “it’s due”
concepts:
- law-of-large-numbers
exercises:
- key: after-the-streak
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Does the coin know what it did before?
  - Work out the new throws as if nothing had happened. Then add the streak.
  - 'Smaller case: 4 heads in a row, then 100 throws. 4 + 50 = 54 of 104, about 52%.'
  parts:
  - kind: number
    ask: How many heads do you expect in the next 90 throws?
    right: 45
    reply: Half of 90.
    slips:
    - t: 35
      note: The coin doesn’t pay anything back. It has no memory.
    - t: 55
      note: The streak doesn’t go on either. Each throw is 50%.
  - kind: number
    ask: So how many heads in all 100 throws?
    right: 55
    reply: 10 + 45 = 55.
    slips:
    - t: 50
      note: That would need 10 extra tails. Who would send them?
  - kind: choice
    ask: 55 of 100 is about 55%. What brought it back toward 50%?
    right:
    - Many new throws, each a fair one
    wrong:
    - t: Extra tails that made up for the streak
      note: 'Count again: half of the new throws are heads.'
    - t: The coin got tired of heads
      note: Coins don’t get tired.
    reply: New throws outnumber the old ones.
  prompt: A fair coin has shown 10 heads in a row. You throw it 90 more times.
  reference_answer: About 45 more heads, so 55 of 100. That’s about 55%. The first 10 aren’t balanced out. They’re
    drowned.
  difficulty: 2
- key: after-the-streak-2
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Does the coin know what it did before?
  - Work out the new throws as if nothing had happened. Then add the streak.
  - 'Smaller case: 4 heads in a row, then 100 throws. 4 + 50 = 54 of 104, about 52%.'
  parts:
  - kind: number
    ask: How many heads do you expect in the next 194 throws?
    right: 97
    reply: Half of 194.
    slips:
    - t: 91
      note: The coin doesn’t pay anything back. It has no memory.
    - t: 103
      note: The streak doesn’t go on either. Each throw is 50%.
  - kind: number
    ask: So how many heads in all 200 throws?
    right: 103
    reply: 6 + 97 = 103.
    slips:
    - t: 100
      note: That would need 6 extra tails. Who would send them?
  - kind: choice
    ask: 103 of 200 is about 51.5%. What brought it back toward 50%?
    right:
    - Many new throws, each a fair one
    wrong:
    - t: Extra tails that made up for the streak
      note: 'Count again: half of the new throws are heads.'
    - t: The coin got tired of heads
      note: Coins don’t get tired.
    reply: New throws outnumber the old ones.
  prompt: A fair coin has shown 6 heads in a row. You throw it 194 more times.
  reference_answer: About 97 more heads, so 103 of 200. That’s about 51.5%. The first 6 aren’t balanced out. They’re
    drowned.
  difficulty: 2
  case_of: after-the-streak
- key: after-the-streak-3
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Does the coin know what it did before?
  - Work out the new throws as if nothing had happened. Then add the streak.
  - 'Smaller case: 4 heads in a row, then 100 throws. 4 + 50 = 54 of 104, about 52%.'
  parts:
  - kind: number
    ask: How many heads do you expect in the next 980 throws?
    right: 490
    reply: Half of 980.
    slips:
    - t: 470
      note: The coin doesn’t pay anything back. It has no memory.
    - t: 510
      note: The streak doesn’t go on either. Each throw is 50%.
  - kind: number
    ask: So how many heads in all 1000 throws?
    right: 510
    reply: 20 + 490 = 510.
    slips:
    - t: 500
      note: That would need 20 extra tails. Who would send them?
  - kind: choice
    ask: 510 of 1000 is about 51%. What brought it back toward 50%?
    right:
    - Many new throws, each a fair one
    wrong:
    - t: Extra tails that made up for the streak
      note: 'Count again: half of the new throws are heads.'
    - t: The coin got tired of heads
      note: Coins don’t get tired.
    reply: New throws outnumber the old ones.
  prompt: A fair coin has shown 20 heads in a row. You throw it 980 more times.
  reference_answer: About 490 more heads, so 510 of 1000. That’s about 51%. The first 20 aren’t balanced out. They’re
    drowned.
  difficulty: 2
  case_of: after-the-streak
- key: share-and-count
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - Look at the share and at the count separately.
  - Half of the throws would be even. How far is the count from that?
  - 'Smaller case: 6 of 10 is 1 too many, 60%. 55 of 100 is 5 too many, 55%. The share got closer, the count further.'
  parts:
  - kind: number
    ask: Share of heads after 20 throws, in %?
    right: 70
    reply: 14 ÷ 20 = 70%.
    slips:
    - t: 14
      note: That’s the count.
  - kind: number
    ask: Share after 2,000 throws, in %?
    right: 51
    reply: 1,020 ÷ 2,000 = 51%.
    slips:
    - t: 70
      note: That’s the earlier one.
  - kind: number
    ask: How many heads too many are there now, compared with half?
    right: 20
    reply: 1,020 − 1,000 = 20.
    slips:
    - t: 4
      note: That was earlier.
    - t: 0
      note: The share is close to 50%. But count the heads.
  prompt: A coin shows 14 heads in 20 throws. Later it’s 1,020 in 2,000.
  reference_answer: The share went from 70% to 51%, closer to 50%. The count went from 4 too many to 20 too many.
  difficulty: 2
- key: share-and-count-2
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - Look at the share and at the count separately.
  - Half of the throws would be even. How far is the count from that?
  - 'Smaller case: 6 of 10 is 1 too many, 60%. 55 of 100 is 5 too many, 55%. The share got closer, the count further.'
  parts:
  - kind: number
    ask: Share of heads after 50 throws, in %?
    right: 60
    reply: 30 ÷ 50 = 60%.
    slips:
    - t: 30
      note: That’s the count.
  - kind: number
    ask: Share after 5,000 throws, in %?
    right: 51
    reply: 2,550 ÷ 5,000 = 51%.
    slips:
    - t: 60
      note: That’s the earlier one.
  - kind: number
    ask: How many heads too many are there now, compared with half?
    right: 50
    reply: 2,550 − 2,500 = 50.
    slips:
    - t: 5
      note: That was earlier.
    - t: 0
      note: The share is close to 50%. But count the heads.
  prompt: A coin shows 30 heads in 50 throws. Later it’s 2,550 in 5,000.
  reference_answer: The share went from 60% to 51%, closer to 50%. The count went from 5 too many to 50 too many.
  difficulty: 2
  case_of: share-and-count
- key: share-and-count-3
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - Look at the share and at the count separately.
  - Half of the throws would be even. How far is the count from that?
  - 'Smaller case: 6 of 10 is 1 too many, 60%. 55 of 100 is 5 too many, 55%. The share got closer, the count further.'
  parts:
  - kind: number
    ask: Share of heads after 10 throws, in %?
    right: 80
    reply: 8 ÷ 10 = 80%.
    slips:
    - t: 8
      note: That’s the count.
  - kind: number
    ask: Share after 1,000 throws, in %?
    right: 52
    reply: 520 ÷ 1,000 = 52%.
    slips:
    - t: 80
      note: That’s the earlier one.
  - kind: number
    ask: How many heads too many are there now, compared with half?
    right: 20
    reply: 520 − 500 = 20.
    slips:
    - t: 3
      note: That was earlier.
    - t: 0
      note: The share is close to 50%. But count the heads.
  prompt: A coin shows 8 heads in 10 throws. Later it’s 520 in 1,000.
  reference_answer: The share went from 80% to 52%, closer to 50%. The count went from 3 too many to 20 too many.
  difficulty: 2
  case_of: share-and-count
- key: can-you-count-on-it
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: sort
  groups:
    You can count on it:
    - Share of boys among 100,000 births
    - Sixes in 60,000 throws
    Mostly luck:
    - Share of boys among 4 children
    - 1,000 picnics, all on one Sunday
  replies:
  - piece: 1,000 picnics, all on one Sunday
    note: One weather decides for all. That’s one try, not 1,000.
  prompt: Will the share come out close to what you expect?
  reference_answer: 'Many separate tries: the share settles. A few tries, or all depending on one thing: it’s still
    luck.'
  difficulty: 2
- key: can-you-count-on-it-2
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: sort
  groups:
    You can count on it:
    - A casino’s wins in a year
    - Broken bulbs in 50,000
    Mostly luck:
    - Your wins on one evening
    - 1,000 houses insured on one river
  replies:
  - piece: 1,000 houses insured on one river
    note: One flood hits them all. Links make many tries into one.
  prompt: Will the share come out close to what you expect?
  reference_answer: 'Many separate tries: the share settles. A few tries, or all depending on one thing: it’s still
    luck.'
  difficulty: 2
  case_of: can-you-count-on-it
- key: can-you-count-on-it-3
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: sort
  groups:
    You can count on it:
    - Clicks on an ad shown 200,000 times
    - Rainy days in 50 years
    Mostly luck:
    - Clicks among the first 10 viewers
    - 500 copies of the same answer
  replies:
  - piece: 500 copies of the same answer
    note: You asked one person and copied it 500 times.
  prompt: Will the share come out close to what you expect?
  reference_answer: 'Many separate tries: the share settles. A few tries, or all depending on one thing: it’s still
    luck.'
  difficulty: 2
  case_of: can-you-count-on-it
- key: is-it-due
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - Does the past change the next try, and if so, how?
  - Separate tries have no memory. Only the chance itself could be different from what you think.
  - 'Smaller case: 3 rainy Mondays in a row. Does Monday know? No. But if it rains on 30 Mondays of 30, look for
    a cause.'
  parts:
  - kind: choice
    ask: What do you answer?
    right:
    - The wheel has no memory
    wrong:
    - t: Good idea, black has to catch up
      note: Who tells the ball?
    - t: Put it on red, it’s hot
      note: The same mistake, the other way around.
    reply: The next spin is like any other.
  - kind: number
    ask: 18 of 37 fields are black. What’s the chance of black on the next spin, rounded to whole %?
    right: 49
    reply: 18 of 37 is 48.6%, as always.
    slips:
    - t: 100
      note: Nothing is certain on a fair wheel.
    - t: 51
      note: That’s the chance of not black.
  - kind: choice
    ask: What could make you change your mind?
    right:
    - Red in 800 of 1,000 spins
    wrong:
    - t: Two more reds on this evening
      note: Ten in a row come up somewhere every day.
    - t: A black one
      note: Black comes up in about half of the spins anyway.
    reply: Then the wheel itself is crooked, and red is the better bet.
  prompt: 'Roulette: red came up 8 times in a row. A friend puts everything on black: “It’s due!”'
  reference_answer: A fair wheel doesn’t pay back. Black has 48.6% on every spin, after any streak.
  difficulty: 3
- key: is-it-due-2
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - Does the past change the next try, and if so, how?
  - Separate tries have no memory. Only the chance itself could be different from what you think.
  - 'Smaller case: 3 rainy Mondays in a row. Does Monday know? No. But if it rains on 30 Mondays of 30, look for
    a cause.'
  parts:
  - kind: choice
    ask: What do you answer?
    right:
    - Nothing makes next month quieter
    wrong:
    - t: Yes, in the end it always evens out
      note: Nobody hands out breakdowns in equal parts.
    - t: No, next month will be worse
      note: Not from luck alone.
    reply: On average, next month is an ordinary month.
  - kind: number
    ask: One pump breaks per month on average. How many do you expect next month?
    right: 1
    reply: The average, as before.
    slips:
    - t: 0
      note: Pumps don’t know about the other ones.
    - t: 3
      note: That was a bad month, not a new average.
  - kind: choice
    ask: What could make you change your mind?
    right:
    - All three had the same crack
    wrong:
    - t: One more pump breaks next month
      note: One a month is normal.
    - t: Three breakdowns cost a lot
      note: Costs don’t tell you why they broke.
    reply: A shared cause isn’t luck. Then more will break.
  prompt: 'Three pumps broke this month. Your friend says: “So next month will be quiet, it evens out.”'
  reference_answer: Luck doesn’t even out by itself. Expect 1, unless the three share a cause.
  difficulty: 3
  case_of: is-it-due
- key: is-it-due-3
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - Does the past change the next try, and if so, how?
  - Separate tries have no memory. Only the chance itself could be different from what you think.
  - 'Smaller case: 3 rainy Mondays in a row. Does Monday know? No. But if it rains on 30 Mondays of 30, look for
    a cause.'
  parts:
  - kind: choice
    ask: What do you answer?
    right:
    - Tomorrow is about 7 again
    wrong:
    - t: Yes, 5, so that the average fits
      note: No arrow pays for yesterday’s.
    - t: 9 again, now you’ve got it
      note: One good day isn’t a new level.
    reply: Back to usual, not below it.
  - kind: number
    ask: How many of 10 arrows do you expect tomorrow?
    right: 7
    reply: The usual 7.
    slips:
    - t: 5
      note: That would be punishment for a good day.
    - t: 9
      note: Part of today was luck.
  - kind: choice
    ask: What could make you change your mind?
    right:
    - 9 of 10 on twenty days in a row
    wrong:
    - t: A hit with the first arrow tomorrow
      note: That happens 7 times out of 10.
    - t: A miss with the first arrow
      note: That happens 3 times out of 10.
    reply: Then the archer has become better.
  prompt: An archer hit the target 9 times out of 10 today. Usually it’s 7. “Tomorrow I’ll only hit 5, to make up
    for it.”
  reference_answer: 'After a lucky day, the usual comes back: 7. Not 5.'
  difficulty: 3
  case_of: is-it-due
- key: large-recall-1
  concept: law-of-large-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The coin has no {{memory}}. The next throw is {{50%}} again. Over many throws, the streak gets {{drowned}},
    not paid back.
  decoys:
  - above 50%
  - tails
  - balanced
  prompt: “My coin showed 7 heads in a row, so tails is due.” Finish your answer.
  reference_answer: New throws don’t balance the old ones, they outnumber them.
  difficulty: 1
- key: large-recall-2
  concept: law-of-large-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: A fair coin showed 5 tails in a row. What’s the chance of tails on the next throw, in %?
  reference_answer: Each throw starts afresh.
  difficulty: 1
- key: large-apply-1
  concept: law-of-large-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 104
  tolerance: 0
  unit: heads
  prompt: A coin shows 9 heads in its first 10 throws. You throw 190 more. How many heads do you expect in all 200?
  reference_answer: 9 + 95 = 104.
  difficulty: 2
- key: large-apply-2
  concept: law-of-large-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 10
  tolerance: 0
  unit: sixes
  prompt: A dice has shown no six in 12 throws. How many sixes do you expect in the next 60?
  reference_answer: 60 ÷ 6 = 10. The missing ones don’t come later.
  difficulty: 2
- key: large-distinguish-1
  concept: law-of-large-numbers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Gets closer to even:
    - The share of heads
    Usually strays further:
    - Heads minus tails
    Never changes:
    - The chance of the next head
  replies:
  - piece: Heads minus tails
    note: With a million throws, a gap of 1,000 is ordinary, and still only 0.1%.
  prompt: You throw a fair coin more and more often. What happens?
  reference_answer: The share settles. The number of heads too many or too few tends to grow.
  difficulty: 3
- key: large-transfer-1
  concept: law-of-large-numbers
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: With few pupils, averages swing a lot
    correct: true
  - text: Small schools are the best ones in the country
    note: Last year this one was the worst.
  - text: It had to come up after a bad year
    note: Nothing pays back a bad year.
  prompt: A small school tops the list of best test scores this year. Last year it came last. Why?
  reference_answer: Averages of a few children swing a lot. Small schools end up at both ends of such lists.
  difficulty: 3
- key: large-connect-1
  concept: law-of-large-numbers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - first, new = 30, 160
  - later = new / 2 - 10
  - print((first + later) / 200)
  wrong: 1
  fix: later = new / 2
  decoys:
  - later = new - first
  - later = new / 2 - first
  replies:
  - piece: later = new / 2 - first
    note: The coin doesn’t pay back.
  prompt: '30 heads in the first 40 throws, then 160 fair ones. The code should print the expected share of heads:
    0.55. Fix the wrong line.'
  reference_answer: 30 + 80 = 110 of 200.
  difficulty: 3
---

## Is tails due? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: law-of-large-numbers -->
<!-- short -->

<!-- figure: 1 -->

### More coins per round
<!-- figure: 2 -->

### Where did the streak go?
<!-- figure: 3 -->

<!-- task: after-the-streak -->

<!-- task: share-and-count -->

## Many tries, or one? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: law-of-large-numbers -->
<!-- short -->

<!-- task: can-you-count-on-it -->

### “It has to even out”
<!-- task: is-it-due -->

### Tell a friend
Shares settle when you have many **separate** tries. Nothing gets paid back. The old luck just gets outnumbered.

Next puzzle: single waits are wild, with many short and a few very long ones. What do **averages** of 40 waits look like?

## What settles {#full-1}
<!-- locator: Full text -->

Throw a fair coin 10 times, and 30% or 70% heads is nothing special. Throw it 1,000 times, and nearly every round lands between 45% and 55%. That’s the **law of large numbers**: with many separate tries, the share gets close to the chance.

It’s not because luck pays back. After 10 heads in a row, the next 1,000 throws bring about 500 heads and 500 tails. So you have 510 of 1,010, which is 50.5%. The ten extra heads are still there. They’re outnumbered.

The **count** doesn’t settle at all. The gap between heads and tails tends to grow. It just grows more slowly than the number of throws.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The tries have to be separate. A thousand picnics on the same Sunday are one try, because one weather decides for all. An insurer with 1,000 houses along one river can’t count on the average either.

And “many” depends on how rare the thing is. If something happens once in 10,000 tries, 1,000 tries tell you next to nothing about it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Using the central limit theorem](https://openstax.org/books/introductory-statistics-2e/pages/7-3-using-the-central-limit-theorem) in Introductory Statistics 2e by OpenStax. It also covers the law of large numbers.
