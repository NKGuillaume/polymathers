---
slug: normal-curve
title: The normal curve
objectives:
- Turn a value into a rarity
- Compare results on different scales
- Notice data that isn’t a bell
concepts:
- normal-distribution
exercises:
- key: how-far-out
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Count in standard deviations, not in units.
  - 'Within 1: 68%. Within 2: 95%. Within 3: 99.7%. What’s left is split between both ends.'
  - 'Smaller case: average 10, standard deviation 2. 12 is 1 away. Outside: 32%, half of it above: 16% have 12 or
    more.'
  parts:
  - kind: number
    ask: How many standard deviations is 170 away from the average?
    right: 2
    reply: 20 ÷ 10 = 2.
    slips:
    - t: 20
      note: That’s the distance. Divide it by 10.
  - kind: number
    ask: What share has 170 cm or more, in %?
    right: 2.5
    reply: '100 − 95 = 5 outside, and half of it on this side: 2.5.'
    slips:
    - t: 5
      note: That’s both ends together. You need one.
    - t: 95
      note: That’s the share in the middle.
  - kind: number
    ask: Out of 1,000, how many are that?
    right: 25
    reply: 2.5% of 1,000 is 25.
    slips:
    - t: 50
      note: That counts both ends.
  prompt: 'Heights of sunflowers: 150 cm on average, with a standard deviation of 10. The chart is a bell.'
  reference_answer: '170 is 2 standard deviations away. 95% lie within that, 5% outside, and half of these on each
    side: 2.5%.'
  difficulty: 2
- key: how-far-out-2
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Count in standard deviations, not in units.
  - 'Within 1: 68%. Within 2: 95%. Within 3: 99.7%. What’s left is split between both ends.'
  - 'Smaller case: average 10, standard deviation 2. 12 is 1 away. Outside: 32%, half of it above: 16% have 12 or
    more.'
  parts:
  - kind: number
    ask: How many standard deviations is 165 away from the average?
    right: 1
    reply: 15 ÷ 15 = 1.
    slips:
    - t: 15
      note: That’s the distance. Divide it by 15.
  - kind: number
    ask: What share has 165 grams or less, in %?
    right: 16
    reply: '100 − 68 = 32 outside, and half of it on this side: 16.'
    slips:
    - t: 32
      note: That’s both ends together. You need one.
    - t: 68
      note: That’s the share in the middle.
  - kind: number
    ask: Out of 1,000, how many are that?
    right: 160
    reply: 16% of 1,000 is 160.
    slips:
    - t: 320
      note: That counts both ends.
  prompt: 'Weights of apples: 180 grams on average, with a standard deviation of 15. The chart is a bell.'
  reference_answer: '165 is 1 standard deviation away. 68% lie within that, 32% outside, and half of these on each
    side: 16%.'
  difficulty: 2
  case_of: how-far-out
- key: how-far-out-3
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Count in standard deviations, not in units.
  - 'Within 1: 68%. Within 2: 95%. Within 3: 99.7%. What’s left is split between both ends.'
  - 'Smaller case: average 10, standard deviation 2. 12 is 1 away. Outside: 32%, half of it above: 16% have 12 or
    more.'
  parts:
  - kind: number
    ask: How many standard deviations is 46 away from the average?
    right: 2
    reply: 6 ÷ 3 = 2.
    slips:
    - t: 6
      note: That’s the distance. Divide it by 3.
  - kind: number
    ask: What share has 46 minutes or more, in %?
    right: 2.5
    reply: '100 − 95 = 5 outside, and half of it on this side: 2.5.'
    slips:
    - t: 5
      note: That’s both ends together. You need one.
    - t: 95
      note: That’s the share in the middle.
  - kind: number
    ask: Out of 1,000, how many are that?
    right: 25
    reply: 2.5% of 1,000 is 25.
    slips:
    - t: 50
      note: That counts both ends.
  prompt: 'Minutes that a bus needs: 40 minutes on average, with a standard deviation of 3. The chart is a bell.'
  reference_answer: '46 is 2 standard deviations away. 95% lie within that, 5% outside, and half of these on each
    side: 2.5%.'
  difficulty: 2
  case_of: how-far-out
- key: which-stands-out
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Different scales can’t be compared directly.
  - Distance from the average, divided by the standard deviation. Then compare.
  - 'Smaller case: 12 where the average is 10 ± 2, or 30 where it’s 25 ± 10? 1 against 0.5: the 12 stands out more.'
  parts:
  - kind: number
    ask: 'History: how many standard deviations above average?'
    right: 1
    reply: (80 − 60) ÷ 20 = 1.
    slips:
    - t: 20
      note: Divide by 20.
  - kind: number
    ask: 'Biology: how many standard deviations above average?'
    right: 3
    reply: (65 − 50) ÷ 5 = 3.
    slips:
    - t: 15
      note: Divide by 5.
  - kind: choice
    ask: Which one stands out more?
    right:
    - Biology
    wrong:
    - t: History
      note: Fewer standard deviations means more people got as far.
    - t: You can’t compare them
      note: You can, once both are counted in standard deviations.
    reply: Further out on its own bell.
  prompt: 'You got 80 points in history: the class had 60 on average, standard deviation 20. In biology you got
    65: the class had 50, standard deviation 5.'
  reference_answer: 'History: 1 standard deviations above average. Biology: 3. Biology is the rarer result.'
  difficulty: 2
- key: which-stands-out-2
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Different scales can’t be compared directly.
  - Distance from the average, divided by the standard deviation. Then compare.
  - 'Smaller case: 12 where the average is 10 ± 2, or 30 where it’s 25 ± 10? 1 against 0.5: the 12 stands out more.'
  parts:
  - kind: number
    ask: 'The oak: how many standard deviations above average?'
    right: 3
    reply: (26 − 20) ÷ 2 = 3.
    slips:
    - t: 6
      note: Divide by 2.
  - kind: number
    ask: 'The birch: how many standard deviations above average?'
    right: 2
    reply: (25 − 15) ÷ 5 = 2.
    slips:
    - t: 10
      note: Divide by 5.
  - kind: choice
    ask: Which one stands out more?
    right:
    - The oak
    wrong:
    - t: The birch
      note: Fewer standard deviations means more people got as far.
    - t: You can’t compare them
      note: You can, once both are counted in standard deviations.
    reply: Further out on its own bell.
  prompt: 'An oak of 26 meters: oaks have 20 on average, standard deviation 2. A birch of 25 meters: birches have
    15, standard deviation 5.'
  reference_answer: 'The oak: 3 standard deviations above average. The birch: 2. The oak is the rarer result.'
  difficulty: 2
  case_of: which-stands-out
- key: which-stands-out-3
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Different scales can’t be compared directly.
  - Distance from the average, divided by the standard deviation. Then compare.
  - 'Smaller case: 12 where the average is 10 ± 2, or 30 where it’s 25 ± 10? 1 against 0.5: the 12 stands out more.'
  parts:
  - kind: number
    ask: 'Monday: how many standard deviations above average?'
    right: 1
    reply: (230 − 200) ÷ 30 = 1.
    slips:
    - t: 30
      note: Divide by 30.
  - kind: number
    ask: 'Sunday: how many standard deviations above average?'
    right: 2
    reply: (74 − 50) ÷ 12 = 2.
    slips:
    - t: 24
      note: Divide by 12.
  - kind: choice
    ask: Which one stands out more?
    right:
    - Sunday
    wrong:
    - t: Monday
      note: Fewer standard deviations means more people got as far.
    - t: You can’t compare them
      note: You can, once both are counted in standard deviations.
    reply: Further out on its own bell.
  prompt: '230 visitors on Monday: 200 on average, standard deviation 30. 74 on Sunday: 50 on average, standard
    deviation 12.'
  reference_answer: 'Monday: 1 standard deviations above average. Sunday: 2. Sunday is the rarer result.'
  difficulty: 2
  case_of: which-stands-out
- key: bell-or-not
  concept: normal-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    Close to a bell:
    - Heights of 1,000 women
    - Errors of a good scale
    Not a bell:
    - What people earn
    - Plants per user
  replies:
  - piece: What people earn
    note: A few earn a thousand times the usual.
  - piece: Plants per user
    note: Most have 2, a few collectors have 60.
  prompt: Can you use “95% lie within 2 standard deviations” here?
  reference_answer: Many small, separate pushes make a bell. A few huge values, a hard edge or two mixed groups
    don’t.
  difficulty: 2
- key: bell-or-not-2
  concept: normal-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    Close to a bell:
    - Weights of machine-filled bags
    - Heads in 1,000 throws
    Not a bell:
    - Views per video
    - Minutes until the next call
  replies:
  - piece: Minutes until the next call
    note: Many short waits, a few long ones, and never below 0.
  - piece: Views per video
    note: Most have a few, one has ten million.
  prompt: Can you use “95% lie within 2 standard deviations” here?
  reference_answer: Many small, separate pushes make a bell. A few huge values, a hard edge or two mixed groups
    don’t.
  difficulty: 2
  case_of: bell-or-not
- key: bell-or-not-3
  concept: normal-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    Close to a bell:
    - Body temperature of healthy people
    - Average of 100 dice
    Not a bell:
    - One throw of a dice
    - Followers per person
  replies:
  - piece: One throw of a dice
    note: 'Flat: 1 is as common as 4.'
  - piece: Followers per person
    note: A few have millions.
  prompt: Can you use “95% lie within 2 standard deviations” here?
  reference_answer: Many small, separate pushes make a bell. A few huge values, a hard edge or two mixed groups
    don’t.
  difficulty: 2
  case_of: bell-or-not
- key: one-in-a-million-day
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - last week, 1,000 answers
  - 950 took below 3 seconds
  - 42 took 3 to 6 seconds
  - 8 took 9 seconds or more
  solved:
  - Work out how far out the value is.
  - More than 4 standard deviations should practically never happen. If it did, doubt the bell.
  - 'Smaller case: average 50, standard deviation 5, and one value of 100. 10 away! Either it’s an error, or this
    isn’t a bell.'
  parts:
  - kind: number
    ask: How many standard deviations is 9 seconds away?
    right: 7
    reply: (9 − 2) ÷ 1 = 7.
    slips:
    - t: 9
      note: Take off the average first.
    - t: 4.5
      note: That’s 9 ÷ 2. Use the distance from the average, divided by the standard deviation.
  - kind: line
    ask: Tap the line that the bell can’t explain.
    right: 4
    miss: Once in a million, and how often did it happen?
    reply: 8 in a thousand, not one in a million.
    isLog: true
  - kind: choice
    ask: So what do you tell your friend?
    right:
    - 'Waits aren’t a bell: count them'
    wrong:
    - t: You were very unlucky this week
      note: 8 times one in a million?
    - t: The eight values must be wrong
      note: Maybe one. Eight slow answers are a pattern.
    reply: Percentiles come straight from the list.
  prompt: 'An AI writes: “Response times follow a bell, so a 9-second answer is a once-in-a-million event.” Average
    2 seconds, standard deviation 1.'
  reference_answer: 7 standard deviations out should never happen, and it happened 8 times. Waits have a long tail,
    so the bell doesn’t fit.
  difficulty: 3
- key: one-in-a-million-day-2
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - last month, 2,000 orders
  - 1,900 were below $80
  - 80 were $80 to $200
  - 20 were $500 or more
  solved:
  - Work out how far out the value is.
  - More than 4 standard deviations should practically never happen. If it did, doubt the bell.
  - 'Smaller case: average 50, standard deviation 5, and one value of 100. 10 away! Either it’s an error, or this
    isn’t a bell.'
  parts:
  - kind: number
    ask: How many standard deviations is $500 away?
    right: 15
    reply: (500 − 50) ÷ 30 = 15.
    slips:
    - t: 10
      note: That’s 500 ÷ 50. Use the distance and the standard deviation.
    - t: 450
      note: That’s the distance. Divide by 30.
  - kind: line
    ask: Tap the line that the bell can’t explain.
    right: 4
    miss: Practically impossible, and how often did it happen?
    reply: 20 times in a month.
    isLog: true
  - kind: choice
    ask: So what do you tell your friend?
    right:
    - 'Orders aren’t a bell: look at the large ones'
    wrong:
    - t: Refuse orders of $500, they must be typing errors
      note: 20 real customers, and your best ones.
    - t: It won’t happen again
      note: It happened 20 times.
    reply: A few large orders can bring most of the money.
  prompt: 'An AI writes: “Orders follow a bell, so \$500 is practically impossible.” Average \$50, standard deviation
    \$30.'
  reference_answer: 15 standard deviations out, and still 20 times a month. Money rarely follows a bell.
  difficulty: 3
  case_of: one-in-a-million-day
- key: one-in-a-million-day-3
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - the last 10 years
  - 2,400 days without rain
  - 1,240 days with 1 to 40 mm
  - 10 days with 60 mm or more
  solved:
  - Work out how far out the value is.
  - More than 4 standard deviations should practically never happen. If it did, doubt the bell.
  - 'Smaller case: average 50, standard deviation 5, and one value of 100. 10 away! Either it’s an error, or this
    isn’t a bell.'
  parts:
  - kind: number
    ask: How many standard deviations is 60 mm away?
    right: 9.5
    reply: (60 − 3) ÷ 6 = 9.5.
    slips:
    - t: 10
      note: Take off the average of 3 first.
    - t: 57
      note: That’s the distance. Divide by 6.
  - kind: line
    ask: Tap the line that the bell can’t explain.
    right: 4
    miss: Which line shows how often very wet days come?
    reply: Once a year, 60 mm or more.
    isLog: true
  - kind: choice
    ask: So what do you tell your friend?
    right:
    - 'Rain isn’t a bell: plan for wet days'
    wrong:
    - t: 60 mm can’t happen again, it was bad luck
      note: It happened ten times in ten years.
    - t: The average must be wrong
      note: 3 mm can be right, with many dry days and a few wet ones.
    reply: The tail is what floods your cellar.
  prompt: 'An AI writes: “Daily rain follows a bell, so 60 mm won’t happen in our lifetime.” Average 3 mm, standard
    deviation 6 mm.'
  reference_answer: 9.5 standard deviations out, once a year. Most days are dry and a few are very wet, so a bell
    is the wrong picture.
  difficulty: 3
  case_of: one-in-a-million-day
- key: normal-recall-1
  concept: normal-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: No. {{68%}} of people lie within 1 standard deviation, so about {{1 in 6}} has that much or more. I’d worry
    at {{3}}.
  decoys:
  - 5%
  - 1 in 1,000
  - '0.5'
  prompt: A friend’s blood value is 1 standard deviation above average. “That’s bad, isn’t it?” Finish your answer.
  reference_answer: If the values follow a bell, 16% lie at least that far above.
  difficulty: 1
- key: normal-recall-2
  concept: normal-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 1010
  tolerance: 0
  unit: grams
  prompt: Bags of flour weigh 1,000 grams on average, standard deviation 5, in a bell. 95% of bags weigh between
    990 and how many grams?
  reference_answer: 2 × 5 = 10 on each side.
  difficulty: 1
- key: normal-apply-1
  concept: normal-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2.5
  tolerance: 0
  unit: '%'
  prompt: Eggs weigh 60 grams on average, standard deviation 5, in a bell. What share weighs 70 grams or more, in
    %?
  reference_answer: 2 standard deviations up. 5% lie outside, half of them above.
  difficulty: 2
- key: normal-apply-2
  concept: normal-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: ''
  prompt: The average is 100, the standard deviation 15. Somebody has 130. How many standard deviations above average
    is that?
  reference_answer: 30 ÷ 15 = 2.
  difficulty: 2
- key: normal-distinguish-1
  concept: normal-distribution
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Ordinary:
    - '17'
    - '25'
    Rare:
    - '31'
    Practically never:
    - '44'
  replies:
  - piece: '25'
    note: 1.25 standard deviations. Quite common.
  - piece: '31'
    note: '2.75 standard deviations: about 3 in 1,000 go that high.'
  prompt: Average 20, standard deviation 4, in a bell. Sort the values.
  reference_answer: 'Within 2 standard deviations: 12 to 28.'
  difficulty: 3
- key: normal-transfer-1
  concept: normal-distribution
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, 250 trips a day are heavier
    correct: true
  - text: Yes, 2 standard deviations cover everybody
    note: They cover 97.5% of trips.
  - text: No, half of all trips are heavier
    note: Half are heavier than the average alone.
  prompt: A lift is built for the average weight of its passengers plus 2 standard deviations. Ten thousand trips
    a day. Enough?
  reference_answer: 2.5% lie above. That’s about 250 trips a day.
  difficulty: 3
- key: normal-connect-1
  concept: normal-distribution
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - average = 50
  - spread = 10
  - far = 75 / spread - average
  - print(far)
  wrong: 2
  fix: far = (75 - average) / spread
  decoys:
  - far = 75 - average / spread
  - far = (75 - spread) / average
  replies:
  - piece: far = 75 - average / spread
    note: Without the brackets, it divides first.
  prompt: 'The code should print how many standard deviations 75 is above average: 2.5. Fix the wrong line.'
  reference_answer: (75 − 50) ÷ 10 = 2.5.
  difficulty: 3
---

## Twenty small pushes {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: normal-distribution -->
<!-- short -->

Sprout measures how high seedlings grow in a week.

<!-- figure: 1 -->

### Push a thousand plants
<!-- figure: 2 -->

### Nobody planned this
<!-- figure: 3 -->

<!-- task: how-far-out -->

<!-- task: which-stands-out -->

## Is it a bell at all? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: normal-distribution -->
<!-- short -->

### Cats and dogs
<!-- figure: 4 -->

<!-- task: bell-or-not -->

### “Once in a million years”
<!-- task: one-in-a-million-day -->

### Tell a friend
In a bell, count in standard deviations: 1 away is ordinary, 2 is rare, 3 is very rare. But waits, money and followers aren’t bells.

Next puzzle: red came up five times in a row. Is black **due**?

## The bell {#full-1}
<!-- locator: Full text -->

If a value is the sum of many small, separate pushes, most of them cancel. The chart becomes a bell, called the **normal curve**. Heights, weights of filled bags and errors of scales come close to it.

A bell needs two numbers: the average and the standard deviation. 68% lie within 1 standard deviation, 95% within 2, and 99.7% within 3.

To see how rare a value is, count how many standard deviations it’s away from the average. Two exams with different scales become comparable that way. 80 points are 1 standard deviation up if the average is 60 and the standard deviation 20.

## Where it stops working {#full-2}
<!-- locator: Full text -->

Money, waits, views and followers have long tails. In a bell, 7 standard deviations would never happen. In a list of waits it happens every week. If somebody calls an event “once in a million years” and it came twice, doubt the bell, not the calendar.

Two mixed groups aren’t a bell either, such as cats and dogs on one scale. Look at the chart before you use the percentages.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Using the normal distribution](https://openstax.org/books/introductory-statistics-2e/pages/6-2-using-the-normal-distribution) in Introductory Statistics 2e by OpenStax, a free textbook.
