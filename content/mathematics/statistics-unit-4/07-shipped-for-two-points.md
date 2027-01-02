---
slug: shipped-for-two-points
title: Shipped for two points
objectives:
- Find the number that a report left out
- Say what you’d need before you decide
concepts:
- claim-and-evidence
exercises:
- key: two-points-better
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'test: 400 visitors, by coin toss'
  - old page 30%, new page 32%
  - 'range for the gain: −7 to 11'
  - “2 points better. Shipping it!”
  - 'cost of the change: $8,000'
  solved:
  - Which number did they decide on, and which one did they leave out?
  - Look at both ends of the range. Would the decision be the same at each of them?
  - 'Smaller case: one coin, 5 heads in 8 throws. “It lands on heads 63% of the time!” A fair coin does that often,
    too.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - 'They shipped on a guess: no gain fits, too'
    wrong:
    - t: The new page got worse after the launch day
      note: Perhaps it never was better. Look at the range.
    - t: The coin toss was unfair
      note: Nothing here hints at that.
    - t: Three months are too short
      note: Sign-ups are counted every day.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says what else was possible?
    reply: From 7 points worse to 11 points better.
    isLog: true
  - kind: number
    ask: The worst gain that still fitted the test, in points?
    right: -7
    reply: −7. So even a loss was possible.
    slips:
    - t: 2
      note: That’s what they measured.
    - t: 11
      note: That’s the best one.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A large new test shows 1 to 3 points
    wrong:
    - t: Somebody on the team likes the new page
      note: Liking isn’t signing up.
    - t: The 2 points were calculated correctly
      note: They were. The trouble is what else would fit.
    reply: Then the gain is real, and something else pulled sign-ups down.
  prompt: 'The team shipped a new page. Three months later, sign-ups are where they were before. The report from
    back then:'
  reference_answer: “2 points better” was the middle of a range from −7 to 11. They shipped on a maybe and paid
    $8,000 for it.
  difficulty: 4
- key: two-points-better-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'study: 30 patients, by lot'
  - 'diet: 1 kg lost on average'
  - 'range: 2 kg gained to 4 kg lost'
  - “it works, switch everybody!”
  - 'cost: $90 per patient'
  solved:
  - Which number did they decide on, and which one did they leave out?
  - Look at both ends of the range. Would the decision be the same at each of them?
  - 'Smaller case: three pupils with a new book score 2 points more. The range runs from 10 points less to 14 more.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - The study couldn’t rule out “no effect”
    wrong:
    - t: The patients cheated on their diet at home
      note: Perhaps. But first ask whether it ever worked.
    - t: 1 kg is far too much to believe
      note: 1 kg is little. The trouble is what else fits.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says what else was possible?
    reply: From 2 kg gained to 4 kg lost.
    isLog: true
  - kind: number
    ask: How wide is the range, in kg?
    right: 6
    reply: 'From +2 to −4: 6 kg wide, around a result of 1 kg.'
    slips:
    - t: 2
      note: That’s one end.
    - t: 4
      note: That’s the other end.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A study with 2,000 shows 1 to 2 kg lost
    wrong:
    - t: One patient lost 9 kg
      note: One patient isn’t the average.
    - t: The same 30 patients are weighed again next year
      note: Same people, same uncertainty.
    reply: Then the diet works, and something went wrong in daily life.
  prompt: 'A clinic switched all patients to a new diet. A year later, they weigh as much as before. The old study:'
  reference_answer: The range went from gaining to losing. 30 patients were too few to switch everybody.
  difficulty: 4
  case_of: two-points-better
- key: two-points-better-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'test: 10 scooters, by lot'
  - 'new battery: 20 minutes longer'
  - 'range: −15 to 55 minutes'
  - “20 minutes! Order 5,000!”
  - 'warranty: none'
  solved:
  - Which number did they decide on, and which one did they leave out?
  - Look at both ends of the range. Would the decision be the same at each of them?
  - 'Smaller case: two lamps burn 10 hours longer. With two lamps, that could be luck in either direction.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - 10 scooters can’t show 20 minutes
    wrong:
    - t: The supplier sent worse batteries
      note: Possible. But the test never showed that they’re better.
    - t: They should have bought more
      note: More of something that may not help?
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says what else was possible?
    reply: From 15 minutes shorter to 55 longer.
    isLog: true
  - kind: number
    ask: With 40 scooters, about how wide would the range have been, in minutes?
    right: 35
    reply: 70 wide with 10 scooters, half of that with 40.
    slips:
    - t: 70
      note: That’s with 10 scooters.
    - t: 17.5
      note: 4 times as many scooters halve it. They don’t quarter it.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - 100 more scooters show 15 to 25 minutes
    wrong:
    - t: The same 10 scooters are driven again for a year
      note: Still only 10 scooters.
    - t: Two drivers praise the battery
      note: Praise isn’t minutes.
    reply: Then the batteries are better, and something else is draining them.
  prompt: 'A company bought new batteries for all its scooters. They don’t last any longer. The old test:'
  reference_answer: 20 minutes was the middle of −15 to 55. 40 scooters would have halved the range before the order.
  difficulty: 4
  case_of: two-points-better
- key: write-it-honestly
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'Question: does the new page win?'
  - 'Test: 400 visitors, by coin toss'
  - 'Result: the new page wins, +2 points'
  - 'Cost: $8,000'
  solved:
  - What does the range allow, from end to end?
  - Say what’s known, what’s open, and what you need before you decide.
  - 'Smaller case: “I measured 2 cm, give or take 9” tells you more than “2 cm”.'
  parts:
  - kind: line
    ask: Which line has to be rewritten?
    right: 3
    miss: Which line hides the range?
    reply: “Wins” is more than the test can carry.
    isLog: true
  - kind: fix
    ask: Your version.
    text: 'Result: {{+2 points, could be −7 to 11}}'
    tiles:
    - t: +2 points, and that’s certain
      note: Anything from −7 to 11 still fits.
    - t: no difference, the page is useless
      note: Up to 11 points may be in there.
    reply: Now everybody sees that it’s open.
    typed: []
    slips: []
  - kind: order
    ask: What should happen next time? Put it in order.
    right:
    - Say which gain is worth $8,000
    - Work out how many visitors that takes
    - Test with that many
    - Ship if even the lower end is enough
    wrong: []
    slips: []
    reply: Need first, then size, then the test, then the decision.
  prompt: Rewrite the report about the new page so that nobody ships by mistake.
  reference_answer: 'Number with range, then the decision that follows: test with more visitors.'
  difficulty: 4
- key: write-it-honestly-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'Question: does the diet help?'
  - 'Study: 30 patients, by lot'
  - 'Result: the diet works, 1 kg less'
  - 'Cost: $90 per patient'
  solved:
  - What does the range allow, from end to end?
  - Say what’s known, what’s open, and what you need before you decide.
  - 'Smaller case: “30 minutes, give or take an hour” tells a guest more than “30 minutes”.'
  parts:
  - kind: line
    ask: Which line has to be rewritten?
    right: 3
    miss: Which line hides the range?
    reply: “Works” is more than 30 patients can show.
    isLog: true
  - kind: fix
    ask: Your version.
    text: 'Result: {{1 kg less, from +2 to −4 kg}}'
    tiles:
    - t: 1 kg less for every patient
      note: On average, and even that is unsure.
    - t: no effect, stop the study
      note: Up to 4 kg less may be in there.
    reply: Now everybody sees that it’s open.
    typed: []
    slips: []
  - kind: order
    ask: What should happen next time? Put it in order.
    right:
    - Say how many kg are worth $90
    - Work out how many patients that takes
    - Draw lots for who gets the diet
    - Switch if even the weak end is enough
    wrong: []
    slips: []
    reply: Need first, then size, then the test, then the decision.
  prompt: Rewrite the study on the diet so that the clinic decides well.
  reference_answer: Number with range, then a larger study before anybody switches.
  difficulty: 4
  case_of: write-it-honestly
- key: write-it-honestly-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'Question: does it last longer?'
  - 'Test: 10 scooters, by lot'
  - 'Result: lasts 20 minutes longer'
  - 'Order: 5,000 pieces'
  solved:
  - What does the range allow, from end to end?
  - Say what’s known, what’s open, and what you need before you decide.
  - 'Smaller case: “about 20 people, between 5 and 35” helps a cook more than “20”.'
  parts:
  - kind: line
    ask: Which line has to be rewritten?
    right: 3
    miss: Which line hides the range?
    reply: It sounds settled. It isn’t.
    isLog: true
  - kind: fix
    ask: Your version.
    text: 'Result: {{+20 minutes, from −15 to 55}}'
    tiles:
    - t: +55 minutes if all goes well
      note: That’s only the friendliest end.
    - t: +20 minutes for every scooter
      note: On average, and even that is unsure.
    reply: Now everybody sees that it’s open.
    typed: []
    slips: []
  - kind: order
    ask: What should happen next time? Put it in order.
    right:
    - Say how many minutes pay for the order
    - Work out how many scooters that takes
    - Draw lots for who gets new batteries
    - Order if even the lower end is enough
    wrong: []
    slips: []
    reply: Need first, then size, then the test, then the decision.
  prompt: Rewrite the battery report so that nobody orders too early.
  reference_answer: Number with range, then test more scooters before the order.
  difficulty: 4
  case_of: write-it-honestly
- key: shipped-incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 3 more is the {{middle}}. 4 fewer fits {{as well}}. So {{test longer}} before you pay for it.
  decoys:
  - truth
  - badly
  - order now
  prompt: “The new ad brought 3 more orders a day!” The range runs from −4 to 10. Finish your answer.
  reference_answer: Say the number, the range and what follows.
  difficulty: 1
- key: shipped-incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Say which gain would pay for it
  - Work out how many people you need
  - Test by coin toss
  - Compare the whole range with your need
  prompt: 'Before a change that costs money: put the steps in order.'
  reference_answer: What you need comes before the test.
  difficulty: 2
- key: shipped-incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: -2
  tolerance: 0
  unit: ''
  prompt: A gain of 6, and the range goes 8 to each side. What’s the worst gain that still fits?
  reference_answer: 6 − 8 = −2.
  difficulty: 2
- key: shipped-incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Ship it:
    - 4 to 7
    Drop it:
    - −3 to 2
    Test more:
    - −1 to 9
    - 2 to 12
  replies:
  - piece: 2 to 12
    note: At 2 it’s not enough.
  prompt: You need at least 3 points. What do you do with each range?
  reference_answer: 'Same answer at both ends: decide. Otherwise: test.'
  difficulty: 3
- key: shipped-incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Switch, and keep an eye on it
    correct: true
  - text: Never switch while zero still fits
    note: A mistake costs nothing here. Waiting may cost you up to 6.
  - text: Test for another year first
    note: The test would cost more than a mistake.
  prompt: 'A change is free and can be undone in a minute. The range for the gain: −1 to 6. What now?'
  reference_answer: How sure you have to be depends on what a mistake costs.
  difficulty: 3
- key: shipped-incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - low, mid, high = -7, 2, 11
  - need = 1
  - ok = mid >= need
  - print('ship' if ok else 'test more')
  wrong: 2
  fix: ok = low >= need
  decoys:
  - ok = high >= need
  - ok = mid > low
  replies:
  - piece: ok = high >= need
    note: The friendliest end always looks good.
  prompt: The code should only print “ship” if even the lower end pays off. It should print “test more” here. Fix
    the wrong line.
  reference_answer: Compare the lower end with what you need.
  difficulty: 3
---

## Three months later {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Sprout’s friends next door shipped a new page because it was “2 points better”. Now sign-ups are right where they were before. Nobody made a calculation mistake.

Find out what the report didn’t say, and say what would prove you wrong.

<!-- task: two-points-better -->

<!-- task: write-it-honestly -->

### Case closed
The report had the range in it. Nobody read it aloud. Next time, write the range **into the sentence** with the result, so that nobody can skip it.

## What happened {#full-1}
<!-- locator: Full text -->

400 visitors saw one of two pages, by coin toss. Old page: 30% signed up. New page: 32%. The team read “2 points better” and shipped it for $8,000.

But with 200 visitors per page, the gain could be anything from −7 to 11 points. “2” was only the middle. The test hadn’t shown that the new page was better. It had shown that they didn’t know yet.

What should have happened? First say which gain would pay for the change. Then work out how many visitors it takes to see that gain. Then test. And ship only if even the lower end is good enough, or if a mistake is cheap and easy to undo.

The claim could still be wrong. If a large new test shows a gain of 1 to 3 points, then the page does help, and something else, such as the season, pulled sign-ups down.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Statistical significance and effect size](https://www.statisticsdonewrong.com/significant-differences.html) from Statistics Done Wrong, a free book by Alex Reinhart.
- [A single population mean](https://openstax.org/books/introductory-statistics-2e/pages/8-1-a-single-population-mean-using-the-normal-distribution) in Introductory Statistics 2e by OpenStax, a free textbook.
