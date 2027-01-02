---
slug: false-alarms-and-missed-effects
title: False alarms and missed effects
objectives:
- Tell the two mistakes apart
- Choose which one to lower, and say what it costs
concepts:
- false-alarms
exercises:
- key: which-mistake
  concept: false-alarms
  kind: check
  dimension: application
  format: sort
  groups:
    False alarm:
    - Smoke detector rings at burnt toast
    Missed:
    - Good page tested, “no difference found”
    Got it right:
    - No fire, no ring
    - Spam lands in the spam folder
  replies:
  - piece: Good page tested, “no difference found”
    note: Something was there, and the test stayed silent.
  - piece: Spam lands in the spam folder
    note: The filter rings, and it is spam.
  prompt: What happened here?
  reference_answer: 'False alarm: it rings, and nothing’s there. Missed: something’s there, and it stays silent.'
  difficulty: 2
- key: which-mistake-2
  concept: false-alarms
  kind: check
  dimension: application
  format: sort
  groups:
    False alarm:
    - Healthy, and the test says ill
    - Your boss’s email in the spam folder
    Missed:
    - Ill, and the test says healthy
    Got it right:
    - Ill, and the test says ill
  replies:
  - piece: Your boss’s email in the spam folder
    note: The filter rang, and it wasn’t spam.
  prompt: What happened here?
  reference_answer: 'False alarm: it rings, and nothing’s there. Missed: something’s there, and it stays silent.'
  difficulty: 2
  case_of: which-mistake
- key: which-mistake-3
  concept: false-alarms
  kind: check
  dimension: application
  format: sort
  groups:
    False alarm:
    - Useless button declared a winner
    Missed:
    - Cracked bridge passes inspection
    - Thief walks past the guard
    Got it right:
    - Useless button, “no difference found”
  replies:
  - piece: Cracked bridge passes inspection
    note: The inspection should have rung. It didn’t.
  - piece: Useless button, “no difference found”
    note: Nothing there, nothing found.
  prompt: What happened here?
  reference_answer: 'False alarm: it rings, and nothing’s there. Missed: something’s there, and it stays silent.'
  difficulty: 2
  case_of: which-mistake
- key: two-piles
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Keep two piles apart: times with nothing, and times with something.'
  - False alarms are a share of the quiet pile. Misses are a share of the other pile.
  - 'Smaller case: 10 quiet nights, rang on 2: 20%. 4 fires, silent at 1: 25%.'
  parts:
  - kind: number
    ask: How often does it ring when nothing burns, in %?
    right: 5
    reply: 10 of 200 is 5%.
    slips:
    - t: 10
      note: That’s the count. It’s out of 200.
    - t: 4.5
      note: Only count the times when nothing was there.
  - kind: number
    ask: How often does it miss, in %?
    right: 20
    reply: 4 of 20 is 20%.
    slips:
    - t: 4
      note: That’s the count. It’s out of 20.
    - t: 1.8
      note: Only count the times when something was there.
  - kind: choice
    ask: Which of the two would you lower first?
    right:
    - Missed fires
    wrong:
    - t: False alarms
      note: Annoying. But a missed fire can kill you.
    - t: It doesn’t matter which
      note: Compare what each of them costs.
    reply: A missed fire costs more than ten rude awakenings.
  prompt: 'A smoke detector. 200 times without a fire: it rang 10 times. 20 times with a fire: it stayed silent
    4 times.'
  reference_answer: 'False alarms: 10 of 200 is 5%. Missed: 4 of 20 is 20%.'
  difficulty: 2
- key: two-piles-2
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Keep two piles apart: times with nothing, and times with something.'
  - False alarms are a share of the quiet pile. Misses are a share of the other pile.
  - 'Smaller case: 10 quiet nights, rang on 2: 20%. 4 fires, silent at 1: 25%.'
  parts:
  - kind: number
    ask: How often does it ring when the mail is normal, in %?
    right: 2
    reply: 8 of 400 is 2%.
    slips:
    - t: 8
      note: That’s the count. It’s out of 400.
    - t: 1.6
      note: Only count the times when nothing was there.
  - kind: number
    ask: How often does it miss, in %?
    right: 15
    reply: 15 of 100 is 15%.
    slips:
    - t: 85
      note: That’s how often it rings.
    - t: 3
      note: Only count the times when something was there.
  - kind: choice
    ask: Which of the two would you lower first?
    right:
    - False alarms
    wrong:
    - t: Missed spam mails
      note: You delete them in a second.
    - t: It doesn’t matter which
      note: One costs a second, the other perhaps a job.
    reply: A lost job offer hurts more than one more ad.
  prompt: 'A spam filter. 400 times with normal mail: it rang 8 times. 100 times with spam: it stayed silent 15
    times.'
  reference_answer: 'False alarms: 8 of 400 is 2%. Missed: 15 of 100 is 15%.'
  difficulty: 2
  case_of: two-piles
- key: two-piles-3
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Keep two piles apart: times with nothing, and times with something.'
  - False alarms are a share of the quiet pile. Misses are a share of the other pile.
  - 'Smaller case: 10 quiet nights, rang on 2: 20%. 4 fires, silent at 1: 25%.'
  parts:
  - kind: number
    ask: How often does it ring when somebody is healthy, in %?
    right: 5
    reply: 25 of 500 is 5%.
    slips:
    - t: 25
      note: That’s the count. It’s out of 500.
    - t: 4.6
      note: Only count the times when nothing was there.
  - kind: number
    ask: How often does it miss, in %?
    right: 15
    reply: 6 of 40 is 15%.
    slips:
    - t: 6
      note: That’s the count. It’s out of 40.
    - t: 1.1
      note: Only count the times when something was there.
  - kind: choice
    ask: Which of the two would you lower first?
    right:
    - Missed ill people
    wrong:
    - t: False alarms
      note: They get a second test the next day.
    - t: It doesn’t matter which
      note: Think about what happens next in each case.
    reply: Whoever is missed infects others.
  prompt: 'A test for a contagious illness. 500 times with healthy people: it rang 25 times. 40 times with ill people:
    it stayed silent 6 times.'
  reference_answer: 'False alarms: 25 of 500 is 5%. Missed: 6 of 40 is 15%.'
  difficulty: 2
  case_of: two-piles
- key: what-a-mistake-costs
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  solved:
  - Two kinds of mistakes, two prices.
  - For each setting, multiply both counts by their price and add up.
  - 'Smaller case: false alarm \$1, miss \$10. Strict 1 and 3: \$31. Easy 9 and 1: \$19.'
  parts:
  - kind: number
    ask: What does “strict” cost per year, in $?
    right: 6200
    reply: 4 × 50 + 3 × 2,000 = 6,200.
    slips:
    - t: 200
      note: Don’t forget the missed leaks.
  - kind: number
    ask: And “easy to set off”?
    right: 3500
    reply: 30 × 50 + 1 × 2,000 = 3,500.
    slips:
    - t: 1500
      note: Don’t forget the missed leaks.
  - kind: choice
    ask: Which one do you take?
    right:
    - Easy to set off
    wrong:
    - t: Strict
      note: Compare the two sums.
    - t: The one with the fewest mistakes in all
      note: A mistake isn’t a mistake. One kind costs far more here.
    reply: A missed leak is 40 times as expensive.
  prompt: 'A detector for leaks in a water pipe. A false alarm costs \$50, a miss costs \$2,000. Strict: 4 false
    alarms and 3 missed per year. Easy to set off: 30 and 1.'
  reference_answer: 'Strict: \$6,200. Easy: \$3,500.'
  difficulty: 3
- key: what-a-mistake-costs-2
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  solved:
  - Two kinds of mistakes, two prices.
  - For each setting, multiply both counts by their price and add up.
  - 'Smaller case: false alarm \$1, miss \$10. Strict 1 and 3: \$31. Easy 9 and 1: \$19.'
  parts:
  - kind: number
    ask: What does “strict” cost per year, in $?
    right: 2000
    reply: 10 × 20 + 6 × 300 = 2,000.
    slips:
    - t: 200
      note: Don’t forget the missed thefts.
  - kind: number
    ask: And “easy to set off”?
    right: 8600
    reply: 400 × 20 + 2 × 300 = 8,600.
    slips:
    - t: 8000
      note: Don’t forget the missed thefts.
  - kind: choice
    ask: Which one do you take?
    right:
    - Strict
    wrong:
    - t: Easy to set off
      note: Compare the two sums.
    - t: The one with the fewest mistakes in all
      note: A mistake isn’t a mistake. One kind costs far more here.
    reply: 400 angry customers cost more than 4 thefts.
  prompt: 'A bank blocks suspicious cards. A false alarm costs \$20, a miss costs \$300. Strict: 10 false alarms
    and 6 missed per year. Easy to set off: 400 and 2.'
  reference_answer: 'Strict: \$2,000. Easy: \$8,600.'
  difficulty: 3
  case_of: what-a-mistake-costs
- key: what-a-mistake-costs-3
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  solved:
  - Two kinds of mistakes, two prices.
  - For each setting, multiply both counts by their price and add up.
  - 'Smaller case: false alarm \$1, miss \$10. Strict 1 and 3: \$31. Easy 9 and 1: \$19.'
  parts:
  - kind: number
    ask: What does “strict” cost per year, in $?
    right: 180000
    reply: 0 × 1 + 2 × 90,000 = 180,000.
    slips:
    - t: 90000
      note: 2 of them.
  - kind: number
    ask: And “easy to set off”?
    right: 500
    reply: 500 × 1 + 0 × 90,000 = 500.
    slips:
    - t: 180000
      note: That’s the strict one.
  - kind: choice
    ask: Which one do you take?
    right:
    - Easy to set off
    wrong:
    - t: Strict
      note: Compare the two sums.
    - t: The one with the fewest mistakes in all
      note: A mistake isn’t a mistake. One kind costs far more here.
    reply: 500 good screws thrown away cost next to nothing.
  prompt: 'A scale sorts out bad screws for planes. A false alarm costs \$1, a miss costs \$90,000. Strict: 0 false
    alarms and 2 missed per year. Easy to set off: 500 and 0.'
  reference_answer: 'Strict: \$180,000. Easy: \$500.'
  difficulty: 3
  case_of: what-a-mistake-costs
- key: no-free-lunch
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  code:
  - 'now: 5% false alarms allowed'
  - 'new: only 1% allowed'
  - same number of visitors
  - “fewer mistakes of every kind!”
  solved:
  - What happens to the other kind of mistake?
  - With the same data, fewer of one kind means more of the other.
  - 'Smaller case: a teacher who never fails anybody makes no wrong fails, and lots of wrong passes.'
  parts:
  - kind: line
    ask: Tap the line that promises too much.
    right: 4
    miss: Which line forgets one kind of mistake?
    reply: The other kind grows.
    isLog: true
  - kind: fix
    ask: Write what really happens.
    text: Fewer false alarms, {{more missed effects}}
    tiles:
    - t: and nothing else changes
      note: With the same visitors, something has to give.
    - t: fewer missed effects as well
      note: A stricter test rings less, also when it should.
    reply: The test rings less often, whether it should or not.
    typed: []
    slips: []
  prompt: An AI suggests a new rule for tests at Sprout.
  reference_answer: Stricter means fewer false alarms and more misses. Only more data lowers both.
  difficulty: 3
- key: no-free-lunch-2
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  code:
  - 'now: misses 5 fires of 100'
  - 'new: rings at the first bit of smoke'
  - misses 1 fire of 100
  - “that costs us nothing”
  solved:
  - What happens to the other kind of mistake?
  - With the same data, fewer of one kind means more of the other.
  - 'Smaller case: a teacher who never fails anybody makes no wrong fails, and lots of wrong passes.'
  parts:
  - kind: line
    ask: Tap the line that promises too much.
    right: 4
    miss: Which line forgets a price?
    reply: It’ll ring at every slice of toast.
    isLog: true
  - kind: fix
    ask: Write what really happens.
    text: Fewer missed fires, {{more false alarms}}
    tiles:
    - t: and everybody sleeps better
      note: They’ll be standing outside in pajamas.
    - t: fewer false alarms as well
      note: Whoever rings at every bit of smoke rings too often.
    reply: And after the tenth false alarm, nobody gets up.
    typed: []
    slips: []
  prompt: An AI sets up a fire alarm.
  reference_answer: Easier to set off means fewer misses and more false alarms.
  difficulty: 3
  case_of: no-free-lunch
- key: no-free-lunch-3
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  code:
  - 'now: 100 photos of each animal'
  - 'new: 1,000 photos of each animal'
  - fewer dogs taken for cats
  - “so more cats will be missed”
  solved:
  - What happens to the other kind of mistake?
  - With the same data, fewer of one kind means more of the other.
  - 'Smaller case: a teacher who never fails anybody makes no wrong fails, and lots of wrong passes.'
  parts:
  - kind: line
    ask: Tap the line that promises too much.
    right: 4
    miss: Which line applies a rule where it doesn’t belong?
    reply: That’s only true with the same data.
    isLog: true
  - kind: fix
    ask: Write what really happens.
    text: With ten times the photos, {{both mistakes can shrink}}
    tiles:
    - t: one mistake has to grow
      note: That’s with the same data. Here there’s more.
    - t: no mistakes are left at all
      note: Fewer, but hardly none.
    reply: More data is the one way to lower both.
    typed: []
    slips: []
  prompt: An AI improves a cat detector.
  reference_answer: With the same data you trade one mistake for the other. More data can lower both.
  difficulty: 3
  case_of: no-free-lunch
- key: alarm-recall-1
  concept: false-alarms
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: A detector without a battery never gives one {{either}}. Ask how often it {{stays silent}} although something’s
    {{there}}.
  decoys:
  - rings
  - gone
  - always
  prompt: “Our test never gives a false alarm, so it’s perfect!” Finish your answer.
  reference_answer: Whoever never rings makes no false alarms.
  difficulty: 1
- key: alarm-recall-2
  concept: false-alarms
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 5
  tolerance: 0
  unit: '%'
  prompt: 80 healthy people are tested, and 4 get a positive result. How often does the test give a false alarm,
    in %?
  reference_answer: 4 of 80.
  difficulty: 1
- key: alarm-apply-1
  concept: false-alarms
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 51
  tolerance: 0
  unit: fires
  prompt: A detector misses 15% of fires. Out of 60 fires, how many does it report?
  reference_answer: 9 are missed.
  difficulty: 2
- key: alarm-apply-2
  concept: false-alarms
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2400
  tolerance: 0
  unit: $
  prompt: Each false alarm costs \$30, each miss \$900. A setting gives 20 false alarms and 2 misses a year. What
    does it cost, in \$?
  reference_answer: 600 + 1,800.
  difficulty: 2
- key: alarm-distinguish-1
  concept: false-alarms
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Trades one for the other:
    - Agree on 1% in place of 5%
    - Let it ring more easily
    Lowers both:
    - Test four times as many people
  replies:
  - piece: Agree on 1% in place of 5%
    note: Fewer false alarms, more misses.
  prompt: You change something about a test. What happens to the mistakes?
  reference_answer: Turning the knob trades. More data helps with both.
  difficulty: 3
- key: alarm-transfer-1
  concept: false-alarms
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It accepts many misses for few false alarms
    correct: true
  - text: It makes no mistakes
    note: It lets guilty people go. That’s a mistake, chosen on purpose.
  - text: Both mistakes weigh the same in this court
    note: One weighs ten times as much.
  prompt: A court would rather let ten guilty people go than lock up an innocent one. What does that say about its
    two mistakes?
  reference_answer: Courts pay for few false alarms with many misses.
  difficulty: 3
- key: alarm-connect-1
  concept: false-alarms
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - tests = [[1,0],[0,1],[1,1],[1,0]]
  - miss = [f < r for f, r in tests]
  - print(sum(miss))
  wrong: 1
  fix: miss = [f > r for f, r in tests]
  decoys:
  - miss = [f == r for f, r in tests]
  - miss = [f * r for f, r in tests]
  replies:
  - piece: miss = [f == r for f, r in tests]
    note: That’s where it was right.
  prompt: 'Each test is [is_fire, did_ring]. The code should print how many fires were missed: 2. Fix the wrong
    line.'
  reference_answer: 'Missed: fire, and no ring.'
  difficulty: 3
---

## Toast or fire? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: false-alarms -->
<!-- short -->

A test is like a smoke detector. It’s supposed to ring when something’s there.

<!-- figure: 1 -->

### Turn the knob
<!-- figure: 2 -->

### And now both?
<!-- figure: 3 -->

<!-- task: which-mistake -->

<!-- task: two-piles -->

## What does a mistake cost? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: false-alarms -->
<!-- short -->

<!-- task: what-a-mistake-costs -->

<!-- task: no-free-lunch -->

### Tell a friend
There are always **two** ways to be wrong. Whoever shows you only one of them wants to sell you something.

Next puzzle: a test finds nothing. Was nothing there, or was the test half **blind**?

## Two ways to be wrong {#full-1}
<!-- locator: Full text -->

A smoke detector can ring at toast, and it can sleep through a fire. A test can do the same. It can call a useless page a winner: a **false alarm**. Or it can find nothing although the page is better: a **missed effect**.

Count them from two piles. False alarms are a share of the times when nothing was there. Misses are a share of the times when something was there. Whoever mixes the piles gets nonsense.

If you agree that “below 5% counts as more than luck”, you’ve set your false alarms to 5%. Go down to 1%, and you get fewer of them, but you’ll miss more. That’s the knob. With the same data, you always trade.

Where to set it depends on what a mistake costs. A missed fire costs more than a bad night. A lost job offer costs more than a bit of spam.

## Where it stops working {#full-2}
<!-- locator: Full text -->

Prices in dollars are a help, not the whole truth. Who pays matters, too: the false alarm may hit somebody else than the miss.

And people get used to alarms. A detector that rings every day isn’t heard anymore, so many false alarms lead to misses in the end.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Outcomes and the two types of error](https://openstax.org/books/introductory-statistics-2e/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors) in Introductory Statistics 2e by OpenStax. Books call them type I and type II errors.
