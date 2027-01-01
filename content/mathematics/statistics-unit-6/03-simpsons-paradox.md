---
slug: simpsons-paradox
title: Simpson’s paradox
objectives:
- Explain how a total can turn around
- Say when to split and when not to
concepts:
- simpsons-paradox
exercises:
- key: apart-and-together
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Work out each kind on its own, then both together.
  - Who gets more of the difficult ones?
  - 'Smaller case: A: 9 of 10 easy, 30 of 100 hard. B: 80 of 100 easy, 2 of 10 hard. A is better at both, and the
    total says B.'
  parts:
  - kind: number
    ask: 'North heals, both kinds together: what share, in %?'
    right: 63
    reply: 63 of 100 is 63%.
    slips:
    - t: 75
      note: The two kinds aren’t equally many. Add the counts first.
  - kind: number
    ask: And South heals, in %?
    right: 77
    reply: 77 of 100 is 77%.
    slips:
    - t: 65
      note: Add the counts first.
  - kind: choice
    ask: Who’s better, and why does the total say otherwise?
    right:
    - North, it gets the hard cases
    wrong:
    - t: South, the total counts
      note: South is worse at easy and at hard cases.
    - t: Nobody, the numbers contradict each other
      note: They fit together. The mix is different.
    reply: 90 of 100 cases in the North are hard.
  prompt: 'North heals: 9 of 10 easy cases, 54 of 90 hard cases. South heals: 72 of 90 easy cases, 5 of 10 hard
    cases.'
  reference_answer: 'Apart: 90% against 80%, and 60% against 50%. Together: 63% against 77%.'
  difficulty: 3
- key: apart-and-together-2
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Work out each kind on its own, then both together.
  - Who gets more of the difficult ones?
  - 'Smaller case: A: 9 of 10 easy, 30 of 100 hard. B: 80 of 100 easy, 2 of 10 hard. A is better at both, and the
    total says B.'
  parts:
  - kind: number
    ask: 'Team Red solves, both kinds together: what share, in %?'
    right: 59
    reply: 59 of 100 is 59%.
    slips:
    - t: 72.5
      note: The two kinds aren’t equally many. Add the counts first.
  - kind: number
    ask: And Team Blue solves, in %?
    right: 80
    reply: 80 of 100 is 80%.
    slips:
    - t: 65
      note: Add the counts first.
  - kind: choice
    ask: Who’s better, and why does the total say otherwise?
    right:
    - Red, it gets the big bugs
    wrong:
    - t: Blue, it solves more in all
      note: Blue is worse at small and at big bugs.
    - t: Both are equal
      note: Red is ahead for both kinds.
    reply: 80 of 100 bugs for Red are big.
  prompt: 'Team Red solves: 19 of 20 small bugs, 40 of 80 big bugs. Team Blue solves: 72 of 80 small bugs, 8 of
    20 big bugs.'
  reference_answer: 'Apart: 95% against 90%, and 50% against 40%. Together: 59% against 80%.'
  difficulty: 3
  case_of: apart-and-together
- key: apart-and-together-3
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Work out each kind on its own, then both together.
  - Who gets more of the difficult ones?
  - 'Smaller case: A: 9 of 10 easy, 30 of 100 hard. B: 80 of 100 easy, 2 of 10 hard. A is better at both, and the
    total says B.'
  parts:
  - kind: number
    ask: 'Ana scores, both kinds together: what share, in %?'
    right: 42
    reply: 42 of 100 is 42%.
    slips:
    - t: 60
      note: The two kinds aren’t equally many. Add the counts first.
  - kind: number
    ask: And Ben scores, in %?
    right: 62
    reply: 62 of 100 is 62%.
    slips:
    - t: 50
      note: Add the counts first.
  - kind: choice
    ask: Who’s better, and why does the total say otherwise?
    right:
    - Ana, she shoots from far more often
    wrong:
    - t: Ben, he scores more in all, so he’s better
      note: Ben is worse from close and from far.
    - t: You can’t compare them
      note: 'You can: close with close, far with far.'
    reply: 80 of Ana’s 100 shots are from far.
  prompt: 'Ana scores: 18 of 20 shots from close, 24 of 80 shots from far. Ben scores: 56 of 70 shots from close,
    6 of 30 shots from far.'
  reference_answer: 'Apart: 90% against 80%, and 30% against 20%. Together: 42% against 62%.'
  difficulty: 3
  case_of: apart-and-together
- key: apart-or-total
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: sort
  groups:
    Compare the groups apart:
    - Two doctors, one gets more hard cases
    Compare the total:
    - A coin gave out the pills
  replies:
  - piece: A coin gave out the pills
    note: The coin has mixed both groups alike. The total is fair.
  prompt: Which comparison answers the question?
  reference_answer: If something was different **before**, compare apart. If it only came about **through** the
    change, don’t split by it.
  difficulty: 2
- key: apart-or-total-2
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: sort
  groups:
    Compare the groups apart:
    - Two schools, one has more beginners
    - Two routes, one has more trucks
    Compare the total:
    - Pages by coin toss, new or old
  replies:
  - piece: Two routes, one has more trucks
    note: Trucks are slow on any route.
  prompt: Which comparison answers the question?
  reference_answer: If something was different **before**, compare apart. If it only came about **through** the
    change, don’t split by it.
  difficulty: 2
  case_of: apart-or-total
- key: apart-or-total-3
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: sort
  groups:
    Compare the groups apart:
    - Two apps, one has more children as users
    Compare the total:
    - Lots for soil A or B
    - 'Who sleeps better, by lots: pill or none'
  replies:
  - piece: Lots for soil A or B
    note: With lots, both soils get the same kinds of plants.
  prompt: Which comparison answers the question?
  reference_answer: If something was different **before**, compare apart. If it only came about **through** the
    change, don’t split by it.
  difficulty: 2
  case_of: apart-or-total
- key: before-or-because
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Was it there before, or did the treatment cause it?
  - 'A difference from before is an unfair start: compare apart. A result of the treatment belongs to the effect:
    take the total.'
  - 'Smaller case: whoever takes the pill gets a fever, and the fever kills. Comparing only people with a fever
    hides the harm.'
  parts:
  - kind: choice
    ask: When did that difference come about?
    right:
    - Through the pill
    wrong:
    - t: Before the pill
      note: Low pressure now, after the pill.
    - t: It has nothing to do with the pill
      note: Lowering it is what the pill does.
    reply: The pill made the pressure low.
  - kind: choice
    ask: So which number do you take?
    right:
    - The total of all patients
    wrong:
    - t: Only people with low pressure
      note: Then you cut out just what the pill does.
    - t: Only people with high pressure
      note: Those are the ones for whom it didn’t work.
    reply: Its effect runs through the pressure.
  prompt: 'A pill lowers blood pressure and so prevents heart attacks. Somebody compares only people who have **low
    pressure now**: with and without the pill, equally many attacks. “So the pill is useless!”'
  reference_answer: Low pressure is how the pill helps. Whoever splits by it throws the effect away.
  difficulty: 3
- key: before-or-because-2
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Was it there before, or did the treatment cause it?
  - 'A difference from before is an unfair start: compare apart. A result of the treatment belongs to the effect:
    take the total.'
  - 'Smaller case: whoever takes the pill gets a fever, and the fever kills. Comparing only people with a fever
    hides the harm.'
  parts:
  - kind: choice
    ask: When did that difference come about?
    right:
    - Before the clinic
    wrong:
    - t: Through the clinic
      note: They were ill when they came.
    - t: It has nothing to do with healing
      note: Very ill people are harder to heal.
    reply: They came like that.
  - kind: choice
    ask: So which number do you take?
    right:
    - Very ill and slightly ill, apart
    wrong:
    - t: The total of everybody, 70 against 80
      note: Then you’d punish A for taking hard cases.
    - t: Only the slightly ill
      note: Then you don’t learn who should treat hard cases.
    reply: An unfair start has to be taken out.
  prompt: Clinic A heals 70%, clinic B 80%. But A gets mostly people who were **already very ill when they came**.
  reference_answer: How ill somebody was on arrival isn’t the clinic’s doing. So compare like with like.
  difficulty: 3
  case_of: before-or-because
- key: before-or-because-3
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Was it there before, or did the treatment cause it?
  - 'A difference from before is an unfair start: compare apart. A result of the treatment belongs to the effect:
    take the total.'
  - 'Smaller case: whoever takes the pill gets a fever, and the fever kills. Comparing only people with a fever
    hides the harm.'
  parts:
  - kind: choice
    ask: When did that difference come about?
    right:
    - Through the page
    wrong:
    - t: Before the page
      note: The friends came because of the page.
    - t: It has nothing to do with the page
      note: The page makes people invite them.
    reply: Inviting is what the page does.
  - kind: choice
    ask: So which number do you take?
    right:
    - The total of all users
    wrong:
    - t: Only users without friends
      note: Then you leave out all whom the page helped.
    - t: Only users with friends
      note: Then you leave out all whom it didn’t help.
    reply: Its effect runs through the friends.
  prompt: 'A new welcome page makes more people **invite friends**, and friends stay longer. Somebody compares only
    users without friends: no difference. “The page does nothing!”'
  reference_answer: Friends are how the page works. Splitting by them hides the effect.
  difficulty: 3
  case_of: before-or-because
- key: everybody-up-total-down
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Each group went up. So what made the total go down?
  - Weigh each average by how many there are, before and after.
  - 'Smaller case: 10 pros at 9, and 90 beginners at 2 join. Nobody got worse, and the average is 2.7.'
  parts:
  - kind: number
    ask: Average of all before, in $?
    right: 44
    reply: (80 × 50 + 20 × 20) ÷ 100 = 44.
    slips:
    - t: 35
      note: The groups aren’t equally large. Weigh them.
  - kind: number
    ask: And after, in $?
    right: 37
    reply: (50 × 52 + 50 × 22) ÷ 100 = 37.
    slips: []
  - kind: choice
    ask: What happened?
    right:
    - More people with low pay joined
    wrong:
    - t: Everybody earns less
      note: Both groups earn $2 more.
    - t: The company pays new ones less than before
      note: They get \$22, before it was \$20.
    reply: Everybody earns more, and the average falls.
  prompt: 'A company pays 80 experienced people \$50 an hour and 20 new ones \$20. A year later: 50 experienced
    at \$52, 50 new ones at \$22. “Pay has gone down!”'
  reference_answer: Before 44, after 37. Each group went up, and the mix changed.
  difficulty: 3
- key: everybody-up-total-down-2
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Each group went up. So what made the total go down?
  - Weigh each average by how many there are, before and after.
  - 'Smaller case: 10 pros at 9, and 90 beginners at 2 join. Nobody got worse, and the average is 2.7.'
  parts:
  - kind: number
    ask: Average of all before, in tenths of a star?
    right: 38
    reply: (90 × 40 + 10 × 20) ÷ 100 = 38.
    slips:
    - t: 30
      note: The groups aren’t equally large. Weigh them.
  - kind: number
    ask: And after, in tenths of a star?
    right: 27
    reply: (90 × 41 + 210 × 21) ÷ 300 = 27.
    slips:
    - t: 31
      note: The groups aren’t equally large. Weigh them.
  - kind: choice
    ask: What happened?
    right:
    - Many new users joined
    wrong:
    - t: Old users like it less
      note: They give 4.1, before it was 4.
    - t: New users like it less
      note: They give 2.1, before it was 2.
    reply: Each group is happier, and the average falls.
  prompt: 'An app gets 4 stars from 90 old users and 2 from 10 new ones. After a big ad: 90 old ones give 4.1, 210
    new ones 2.1. “The app is getting worse!”'
  reference_answer: Before 38, after 27. Each group went up, and the mix changed.
  difficulty: 3
  case_of: everybody-up-total-down
- key: everybody-up-total-down-3
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Each group went up. So what made the total go down?
  - Weigh each average by how many there are, before and after.
  - 'Smaller case: 10 pros at 9, and 90 beginners at 2 join. Nobody got worse, and the average is 2.7.'
  parts:
  - kind: number
    ask: Average of all before, in pages?
    right: 80
    reply: (60 × 100 + 40 × 50) ÷ 100 = 80.
    slips:
    - t: 75
      note: The groups aren’t equally large. Weigh them.
  - kind: number
    ask: And after, in pages?
    right: 75
    reply: (30 × 110 + 70 × 60) ÷ 100 = 75.
    slips:
    - t: 85
      note: The groups aren’t equally large. Weigh them.
  - kind: choice
    ask: What happened?
    right:
    - The school got more young pupils
    wrong:
    - t: Older ones read less
      note: 110, before it was 100.
    - t: Younger ones read less
      note: 60, before it was 50.
    reply: Everybody reads more, and the average falls.
  prompt: 'A school: 60 older pupils read 100 pages a week, 40 younger ones 50. A year later: 30 older ones read
    110, 70 younger ones 60. “Children read less and less!”'
  reference_answer: Before 80, after 75. Each group went up, and the mix changed.
  difficulty: 3
  case_of: everybody-up-total-down
- key: simpson-recall-1
  concept: simpsons-paradox
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Perhaps clinic A gets more {{hard}} cases. So compare {{like with like}}, and don’t trust the {{total}}
    alone.
  decoys:
  - easy
  - best with worst
  - doctor
  prompt: “Clinic B heals more people in all, so go to B!” Finish your answer.
  reference_answer: Ask who comes to which clinic.
  difficulty: 1
- key: simpson-recall-2
  concept: simpsons-paradox
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 29
  tolerance: 0
  unit: '%'
  prompt: 9 of 10 easy cases and 20 of 90 hard ones are solved. What share in all, in %?
  reference_answer: 29 of 100. Not the middle of 90% and 22%.
  difficulty: 1
- key: simpson-apply-1
  concept: simpsons-paradox
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40
  tolerance: 0
  unit: points
  prompt: Average of 20 pros at 80 points and 80 beginners at 30 points?
  reference_answer: 1,600 + 2,400 = 4,000, over 100.
  difficulty: 2
- key: simpson-apply-2
  concept: simpsons-paradox
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: Women applied more to the hardest subjects
    correct: true
  - text: Somebody made a mistake with the percentages
    note: Both can be true at the same time.
  - text: The subjects turned women away
    note: In each subject, women did slightly better.
  prompt: A university admits 40% of men and 30% of women. In each subject, women are admitted slightly more often.
    How can that be?
  reference_answer: Women applied more to subjects that turn most people away.
  difficulty: 3
- key: simpson-distinguish-1
  concept: simpsons-paradox
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Split by it:
    - Weight before the start
    - Age
    Don’t split by it:
    - Weight after four weeks
  replies:
  - piece: Weight after four weeks
    note: That’s what the diet was supposed to change.
  prompt: You compare two diets. By what should you split, and by what not?
  reference_answer: Split by what was there before, not by what the diet caused.
  difficulty: 3
- key: simpson-transfer-1
  concept: simpsons-paradox
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: They drove in town more often
    correct: true
  - text: They drove slower everywhere
    note: Faster in both places.
  - text: The speedometer shows too little
    note: It doesn’t have to be.
  prompt: Your friend’s average speed fell this month, though they drove faster in town and on the highway. How?
  reference_answer: More town, less highway.
  difficulty: 3
- key: simpson-connect-1
  concept: simpsons-paradox
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - easy, hard = [10, 9], [90, 54]
  - a = easy[1] / easy[0]
  - b = hard[1] / hard[0]
  - print(round((a + b) / 2, 2))
  wrong: 3
  fix: print((9 + 54) / (10 + 90))
  decoys:
  - print(round(a * b, 2))
  - print(round(a - b, 2))
  replies:
  - piece: print(round(a * b, 2))
    note: That’s the chance of two things at once.
  prompt: 'Each kind is [cases, healed]. The code should print the share of all who were healed: 0.63. Fix the wrong
    line.'
  reference_answer: Add up the counts, then divide.
  difficulty: 3
---

## Two hospitals {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: simpsons-paradox -->
<!-- short -->

Look first, then decide where you’d go.

<!-- figure: 1 -->

### With a hard case
<!-- figure: 2 -->

<!-- task: apart-and-together -->

<!-- task: apart-or-total -->

## When not to split {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: simpsons-paradox -->
<!-- short -->

<!-- task: before-or-because -->

<!-- task: everybody-up-total-down -->

### Tell a friend
A total hides the mix. Ask: who got the **harder** share? But split only by what was there before, never by what the treatment itself caused.

Next puzzle: the worst 10% of pupils get tutoring, and next time they’re all better. Would they have been better **without** it?

## How a total turns around {#full-1}
<!-- locator: Full text -->

Hospital North heals 9 of 10 easy cases and 54 of 90 hard ones. Hospital South heals 72 of 90 easy ones and 5 of 10 hard ones. So North is better at easy cases, 90% against 80%, and at hard ones, 60% against 50%.

In all, North heals 63 of 100 and South 77 of 100. South is ahead! No number is wrong. North gets nearly all the hard cases, and hard ones are harder to heal anywhere.

This is **Simpson’s paradox**. It always appears when two things differ at once: how good somebody is, and what they were given.

Should you always split then? No. Split by what was different **before**, such as how ill people were on arrival. Don’t split by something the treatment itself changed. If a pill helps by lowering blood pressure, and you compare only people with low pressure, you’ve cut out the effect.

If a coin decides who gets what, both groups have the same mix. Then the total is fair.

## Where it stops working {#full-2}
<!-- locator: Full text -->

You can only split by what you know. Perhaps hard cases in the North are harder than hard cases in the South, and nobody wrote it down. So splitting makes a comparison fairer, but never as fair as a coin.

And if you split into ever smaller groups, each holds only a few people. Then luck takes over, and you’re testing many things at once.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Modern Statistics](https://openintro.org/book/ims) a free textbook from OpenIntro. Its part on study design covers Simpson’s paradox.
