---
slug: checkpoint-call-center
title: 'Checkpoint: A call center'
objectives:
- Choose the right idea when nobody names it
- Tell normal wobble from a change
- Ask who’s missing from a number
concepts:
- binomial-distribution
- poisson-distribution
- normal-distribution
- law-of-large-numbers
- central-limit-theorem
- sampling-variation
- sampling-bias
- claim-and-evidence
exercises:
- key: phones-that-ring
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Write down who rings and who doesn’t.
  - One order first. Then count the orders.
  - 'Smaller case: 2 phones with 50% each. None: 25%. Exactly one: 2 × 25 = 50%.'
  parts:
  - kind: number
    ask: Chance that none rings, in %?
    right: 72.9
    reply: 0.9 × 0.9 × 0.9 = 0.729.
    slips:
    - t: 90
      note: That’s one phone. All of them have to stay quiet.
  - kind: number
    ask: Chance that exactly one rings, in %?
    right: 24.3
    reply: '3 orders with 8.1% each: 3 × 8.1 = 24.3.'
    slips:
    - t: 8.1
      note: That’s one order. There are 3.
    - t: 10
      note: That’s one phone, whatever the others do.
  prompt: 3 phones in a row. Each one rings in this minute with a chance of 10%, whatever the others do.
  reference_answer: 'None: 72.9%. Exactly one: 3 orders with 8.1% each, 24.3%.'
  difficulty: 3
- key: phones-that-ring-2
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Write down who rings and who doesn’t.
  - One order first. Then count the orders.
  - 'Smaller case: 2 phones with 50% each. None: 25%. Exactly one: 2 × 25 = 50%.'
  parts:
  - kind: number
    ask: Chance that none rings, in %?
    right: 49
    reply: 0.7 × 0.7 = 0.49.
    slips:
    - t: 70
      note: That’s one phone. All of them have to stay quiet.
  - kind: number
    ask: Chance that exactly one rings, in %?
    right: 42
    reply: '2 orders with 21% each: 2 × 21 = 42.'
    slips:
    - t: 21
      note: That’s one order. There are 2.
    - t: 30
      note: That’s one phone, whatever the others do.
  prompt: 2 phones in a row. Each one rings in this minute with a chance of 30%, whatever the others do.
  reference_answer: 'None: 49%. Exactly one: 2 orders with 21% each, 42%.'
  difficulty: 3
  case_of: phones-that-ring
- key: phones-that-ring-3
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Write down who rings and who doesn’t.
  - One order first. Then count the orders.
  - 'Smaller case: 2 phones with 50% each. None: 25%. Exactly one: 2 × 25 = 50%.'
  parts:
  - kind: number
    ask: Chance that none rings, in %?
    right: 6.25
    reply: 0.5 × 0.5 × 0.5 × 0.5 = 0.0625.
    slips:
    - t: 50
      note: That’s one phone. All of them have to stay quiet.
  - kind: number
    ask: Chance that exactly one rings, in %?
    right: 25
    reply: '4 orders with 6.25% each: 4 × 6.25 = 25.'
    slips:
    - t: 6.25
      note: That’s one order. There are 4.
    - t: 50
      note: That’s one phone, whatever the others do.
  prompt: 4 phones in a row. Each one rings in this minute with a chance of 50%, whatever the others do.
  reference_answer: 'None: 6.25%. Exactly one: 4 orders with 6.25% each, 25%.'
  difficulty: 3
  case_of: phones-that-ring
- key: a-busy-hour
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - How much do lone arrivals wobble?
  - The root of the average. Up to 2 of these is ordinary.
  - 'Smaller case: 9 calls on average, 12 today. Usual distance 3, so 1 away: ordinary.'
  parts:
  - kind: number
    ask: How far does a usual hour stray from the average, in calls?
    right: 8
    reply: 8 × 8 = 64.
    slips:
    - t: 32
      note: That’s half. Take the root.
  - kind: number
    ask: How many of these is 74 away?
    right: 1.25
    reply: (74 − 64) ÷ 8 = 1.25.
    slips:
    - t: 10
      note: Divide by 8.
  - kind: choice
    ask: What do you tell the boss?
    right:
    - An ordinary hour, no need
    wrong:
    - t: Something happened, find out what
      note: Less than 2 usual distances. That happens every day.
    - t: Yes, hire as many people as we need at the peak
      note: One hour is no reason to hire.
    reply: Compare with the usual wobble first.
  prompt: '64 calls an hour on average, each on its own. Today at ten, it’s 74. The boss asks: “Do we need more
    people?”'
  reference_answer: Usual distance 8. 74 is 1.25 times that away.
  difficulty: 3
- key: a-busy-hour-2
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - How much do lone arrivals wobble?
  - The root of the average. Up to 2 of these is ordinary.
  - 'Smaller case: 9 calls on average, 12 today. Usual distance 3, so 1 away: ordinary.'
  parts:
  - kind: number
    ask: How far does a usual hour stray from the average, in calls?
    right: 7
    reply: 7 × 7 = 49.
    slips:
    - t: 24.5
      note: That’s half. Take the root.
  - kind: number
    ask: How many of these is 84 away?
    right: 5
    reply: (84 − 49) ÷ 7 = 5.
    slips:
    - t: 35
      note: Divide by 7.
  - kind: choice
    ask: What do you tell the boss?
    right:
    - Something happened, find out what
    wrong:
    - t: An ordinary hour, no need
      note: Luck hardly ever goes that far.
    - t: Yes, hire as many people as we need at the peak
      note: One hour is no reason to hire.
    reply: Compare with the usual wobble first.
  prompt: '49 calls an hour on average, each on its own. Today at ten, it’s 84. The boss asks: “Do we need more
    people?”'
  reference_answer: Usual distance 7. 84 is 5 times that away.
  difficulty: 3
  case_of: a-busy-hour
- key: a-busy-hour-3
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - How much do lone arrivals wobble?
  - The root of the average. Up to 2 of these is ordinary.
  - 'Smaller case: 9 calls on average, 12 today. Usual distance 3, so 1 away: ordinary.'
  parts:
  - kind: number
    ask: How far does a usual hour stray from the average, in calls?
    right: 6
    reply: 6 × 6 = 36.
    slips:
    - t: 18
      note: That’s half. Take the root.
  - kind: number
    ask: How many of these is 45 away?
    right: 1.5
    reply: (45 − 36) ÷ 6 = 1.5.
    slips:
    - t: 9
      note: Divide by 6.
  - kind: choice
    ask: What do you tell the boss?
    right:
    - An ordinary hour, no need
    wrong:
    - t: Something happened, find out what
      note: Less than 2 usual distances. That happens every day.
    - t: Yes, hire as many people as we need at the peak
      note: One hour is no reason to hire.
    reply: Compare with the usual wobble first.
  prompt: '36 calls an hour on average, each on its own. Today at ten, it’s 45. The boss asks: “Do we need more
    people?”'
  reference_answer: Usual distance 6. 45 is 1.5 times that away.
  difficulty: 3
  case_of: a-busy-hour
- key: the-red-lamp
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - How many standard deviations up is the lamp?
  - 'Outside 1: 32%. Outside 2: 5%. Half of that is above.'
  - 'Smaller case: mean 5, standard deviation 1, lamp at 6. 16% go beyond: 16 of 100 calls.'
  parts:
  - kind: number
    ask: What share of calls turns the lamp red, in %?
    right: 2.5
    reply: '2 standard deviations up: 2.5%.'
    slips:
    - t: 5
      note: That’s both ends. Very short calls don’t turn it red.
    - t: 95
      note: That’s the share in the middle.
  - kind: number
    ask: How many of 400 calls is that?
    right: 10
    reply: 2.5% of 400 is 10.
    slips:
    - t: 20
      note: Count one end only.
  - kind: choice
    ask: Today it turned red 50 times. What now?
    right:
    - Find out what changed
    wrong:
    - t: Nothing, that’s how luck goes
      note: Luck would do it about 10 times.
    - t: Turn the lamp off for a while
      note: Then nobody notices.
    reply: Five times as often as luck would do it.
  prompt: 'Calls with one agent take 6 minutes on average, standard deviation 2, in a bell. A lamp turns red at
    10 minutes. Today: 400 calls.'
  reference_answer: '10 is 2 standard deviations up. 2.5% go beyond: 10 of 400.'
  difficulty: 3
- key: the-red-lamp-2
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - How many standard deviations up is the lamp?
  - 'Outside 1: 32%. Outside 2: 5%. Half of that is above.'
  - 'Smaller case: mean 5, standard deviation 1, lamp at 6. 16% go beyond: 16 of 100 calls.'
  parts:
  - kind: number
    ask: What share of calls turns the lamp red, in %?
    right: 16
    reply: '1 standard deviation up: 16%.'
    slips:
    - t: 32
      note: That’s both ends. Very short calls don’t turn it red.
    - t: 68
      note: That’s the share in the middle.
  - kind: number
    ask: How many of 50 calls is that?
    right: 8
    reply: 16% of 50 is 8.
    slips:
    - t: 16
      note: Count one end only.
  - kind: choice
    ask: Today it turned red 40 times. What now?
    right:
    - Find out what changed
    wrong:
    - t: Nothing, that’s how luck goes
      note: Luck would do it about 8 times.
    - t: Turn the lamp off for a while
      note: Then nobody notices.
    reply: Five times as often as luck would do it.
  prompt: 'Calls with one agent take 8 minutes on average, standard deviation 3, in a bell. A lamp turns red at
    11 minutes. Today: 50 calls.'
  reference_answer: '11 is 1 standard deviation up. 16% go beyond: 8 of 50.'
  difficulty: 3
  case_of: the-red-lamp
- key: the-red-lamp-3
  concept: normal-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - How many standard deviations up is the lamp?
  - 'Outside 1: 32%. Outside 2: 5%. Half of that is above.'
  - 'Smaller case: mean 5, standard deviation 1, lamp at 6. 16% go beyond: 16 of 100 calls.'
  parts:
  - kind: number
    ask: What share of calls turns the lamp red, in %?
    right: 2.5
    reply: '2 standard deviations up: 2.5%.'
    slips:
    - t: 5
      note: That’s both ends. Very short calls don’t turn it red.
    - t: 95
      note: That’s the share in the middle.
  - kind: number
    ask: How many of 200 calls is that?
    right: 5
    reply: 2.5% of 200 is 5.
    slips:
    - t: 10
      note: Count one end only.
  - kind: choice
    ask: Today it turned red 25 times. What now?
    right:
    - Find out what changed
    wrong:
    - t: Nothing, that’s how luck goes
      note: Luck would do it about 5 times.
    - t: Turn the lamp off for a while
      note: Then nobody notices.
    reply: Five times as often as luck would do it.
  prompt: 'Calls with one agent take 5 minutes on average, standard deviation 1, in a bell. A lamp turns red at
    7 minutes. Today: 200 calls.'
  reference_answer: '7 is 2 standard deviations up. 2.5% go beyond: 5 of 200.'
  difficulty: 3
  case_of: the-red-lamp
- key: a-good-start
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - What do you know about the new cases?
  - Expect the usual share there. Then add what you have.
  - 'Smaller case: 9 of 10, usually 6. Of 20 more: 12. In all 21 of 30.'
  parts:
  - kind: number
    ask: How many of the next 90 do you expect to be solved?
    right: 63
    reply: 7 of 10, so 63 of 90.
    slips:
    - t: 81
      note: That takes ten cases for a new level.
    - t: 61
      note: Nobody pays back a good start.
  - kind: number
    ask: And of all 100?
    right: 72
    reply: 9 + 63 = 72.
    slips:
    - t: 70
      note: That leaves out the good start. It stays on the list.
  - kind: choice
    ask: The boss plans with 9 of 10 from now on. Your answer?
    right:
    - Too early, ten cases swing a lot
    wrong:
    - t: Right, this is clearly their new level now
      note: Perhaps. Ten cases can’t show it.
    - t: Wrong, next month will be bad to even it out
      note: Luck doesn’t even out.
    reply: Wait for more cases.
  prompt: A new agent solved 9 of the first 10 cases this month. Usually it’s 7 of 10. 90 more cases are coming.
  reference_answer: 9 + 63 = 72 of 100.
  difficulty: 3
- key: a-good-start-2
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - What do you know about the new cases?
  - Expect the usual share there. Then add what you have.
  - 'Smaller case: 9 of 10, usually 6. Of 20 more: 12. In all 21 of 30.'
  parts:
  - kind: number
    ask: How many of the next 40 do you expect to be solved?
    right: 24
    reply: 6 of 10, so 24 of 40.
    slips:
    - t: 40
      note: That takes ten cases for a new level.
    - t: 20
      note: Nobody pays back a good start.
  - kind: number
    ask: And of all 50?
    right: 34
    reply: 10 + 24 = 34.
    slips:
    - t: 30
      note: That leaves out the good start. It stays on the list.
  - kind: choice
    ask: The boss plans with 10 of 10 from now on. Your answer?
    right:
    - Too early, ten cases swing a lot
    wrong:
    - t: Right, this is clearly their new level now
      note: Perhaps. Ten cases can’t show it.
    - t: Wrong, next month will be bad to even it out
      note: Luck doesn’t even out.
    reply: Wait for more cases.
  prompt: The night shift solved 10 of the first 10 cases this month. Usually it’s 6 of 10. 40 more cases are coming.
  reference_answer: 10 + 24 = 34 of 50.
  difficulty: 3
  case_of: a-good-start
- key: a-good-start-3
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: steps
  solved:
  - What do you know about the new cases?
  - Expect the usual share there. Then add what you have.
  - 'Smaller case: 9 of 10, usually 6. Of 20 more: 12. In all 21 of 30.'
  parts:
  - kind: number
    ask: How many of the next 90 do you expect to be solved?
    right: 45
    reply: 5 of 10, so 45 of 90.
    slips:
    - t: 72
      note: That takes ten cases for a new level.
    - t: 42
      note: Nobody pays back a good start.
  - kind: number
    ask: And of all 100?
    right: 53
    reply: 8 + 45 = 53.
    slips:
    - t: 50
      note: That leaves out the good start. It stays on the list.
  - kind: choice
    ask: The boss plans with 8 of 10 from now on. Your answer?
    right:
    - Too early, ten cases swing a lot
    wrong:
    - t: Right, this is clearly their new level now
      note: Perhaps. Ten cases can’t show it.
    - t: Wrong, next month will be bad to even it out
      note: Luck doesn’t even out.
    reply: Wait for more cases.
  prompt: The new helper solved 8 of the first 10 cases this month. Usually it’s 5 of 10. 90 more cases are coming.
  reference_answer: 8 + 45 = 53 of 100.
  difficulty: 3
  case_of: a-good-start
- key: the-evening-average
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  solved:
  - Single calls or averages of many?
  - Divide by the root of the number of calls.
  - 'Smaller case: standard deviation 10, averages of 25. 10 ÷ 5 = 2, so 95% lie within 4.'
  parts:
  - kind: number
    ask: The standard deviation of the evening average, in minutes?
    right: 1
    reply: 8 ÷ 8 = 1.
    slips:
    - t: 0.125
      note: Divide by the root.
    - t: 8
      note: That’s for single calls.
  - kind: number
    ask: So 95% of evenings lie within how many minutes of 6?
    right: 2
    reply: 2 × 1 = 2. Above 8 is rare.
    slips:
    - t: 16
      note: That’s for single calls.
    - t: 1
      note: 2 standard deviations, not 1.
  - kind: choice
    ask: Tonight’s average is 9. Worth a look?
    right:
    - Yes, averages hardly stray that far
    wrong:
    - t: No, many single calls are far longer than that
      note: You’re looking at an average of many.
    - t: No, because the chart of calls isn’t a bell
      note: Averages of this many draw one anyway.
    reply: An average of many is calm.
  prompt: 'Single calls are wild: 6 minutes on average, standard deviation 8. Each evening you average 64 calls.'
  reference_answer: 8 ÷ 8 = 1. 95% of evenings lie within 2 of 6. 9 doesn’t.
  difficulty: 4
- key: the-evening-average-2
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  solved:
  - Single calls or averages of many?
  - Divide by the root of the number of calls.
  - 'Smaller case: standard deviation 10, averages of 25. 10 ÷ 5 = 2, so 95% lie within 4.'
  parts:
  - kind: number
    ask: The standard deviation of the evening average, in minutes?
    right: 1.5
    reply: 15 ÷ 10 = 1.5.
    slips:
    - t: 0.15
      note: Divide by the root.
    - t: 15
      note: That’s for single calls.
  - kind: number
    ask: So 95% of evenings lie within how many minutes of 7?
    right: 3
    reply: 2 × 1.5 = 3. Above 10 is rare.
    slips:
    - t: 30
      note: That’s for single calls.
    - t: 1.5
      note: 2 standard deviations, not 1.
  - kind: choice
    ask: Tonight’s average is 12. Worth a look?
    right:
    - Yes, averages hardly stray that far
    wrong:
    - t: No, many single calls are far longer than that
      note: You’re looking at an average of many.
    - t: No, because the chart of calls isn’t a bell
      note: Averages of this many draw one anyway.
    reply: An average of many is calm.
  prompt: 'Single calls are wild: 7 minutes on average, standard deviation 15. Each evening you average 100 calls.'
  reference_answer: 15 ÷ 10 = 1.5. 95% of evenings lie within 3 of 7. 12 doesn’t.
  difficulty: 4
  case_of: the-evening-average
- key: the-evening-average-3
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  solved:
  - Single calls or averages of many?
  - Divide by the root of the number of calls.
  - 'Smaller case: standard deviation 10, averages of 25. 10 ÷ 5 = 2, so 95% lie within 4.'
  parts:
  - kind: number
    ask: The standard deviation of the evening average, in minutes?
    right: 1
    reply: 12 ÷ 12 = 1.
    slips:
    - t: 0.0833
      note: Divide by the root.
    - t: 12
      note: That’s for single calls.
  - kind: number
    ask: So 95% of evenings lie within how many minutes of 5?
    right: 2
    reply: 2 × 1 = 2. Above 7 is rare.
    slips:
    - t: 24
      note: That’s for single calls.
    - t: 1
      note: 2 standard deviations, not 1.
  - kind: choice
    ask: Tonight’s average is 8. Worth a look?
    right:
    - Yes, averages hardly stray that far
    wrong:
    - t: No, many single calls are far longer than that
      note: You’re looking at an average of many.
    - t: No, because the chart of calls isn’t a bell
      note: Averages of this many draw one anyway.
    reply: An average of many is calm.
  prompt: 'Single calls are wild: 5 minutes on average, standard deviation 12. Each evening you average 144 calls.'
  reference_answer: 12 ÷ 12 = 1. 95% of evenings lie within 2 of 5. 8 doesn’t.
  difficulty: 4
  case_of: the-evening-average
- key: friendly-calls
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How far could luck have moved this share?
  - 100 divided by the root. Then see whether the goal lies inside.
  - 'Smaller case: 25 calls, 70%, goal 80%. Margin 20 points: the goal lies inside.'
  parts:
  - kind: number
    ask: The margin, in points?
    right: 10
    reply: 100 ÷ 10 = 10.
    slips:
    - t: 1
      note: Divide by the root.
  - kind: choice
    ask: Did the team miss the goal?
    right:
    - You can’t tell yet
    wrong:
    - t: Yes, by more than luck
      note: 90% lies inside the margin.
    - t: No, the goal doesn’t count
      note: It does. Compare it with the margin.
    reply: Is the goal inside the margin?
  - kind: number
    ask: How many calls for half that margin?
    right: 400
    reply: 4 × 100 = 400.
    slips:
    - t: 200
      note: Twice as many isn’t enough. Think of the root.
  prompt: You listen to 100 calls drawn at random. 82% were friendly. The goal is 90%.
  reference_answer: 'Margin: 100 ÷ 10 = 10 points, so 72% to 92%.'
  difficulty: 3
- key: friendly-calls-2
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How far could luck have moved this share?
  - 100 divided by the root. Then see whether the goal lies inside.
  - 'Smaller case: 25 calls, 70%, goal 80%. Margin 20 points: the goal lies inside.'
  parts:
  - kind: number
    ask: The margin, in points?
    right: 5
    reply: 100 ÷ 20 = 5.
    slips:
    - t: 0.25
      note: Divide by the root.
    - t: 20
      note: That’s the root. Now 100 ÷ 20.
  - kind: choice
    ask: Did the team miss the goal?
    right:
    - Yes, by more than luck
    wrong:
    - t: You can’t tell yet
      note: Even the upper end, 83%, is below the goal.
    - t: No, the goal doesn’t count
      note: It does. Compare it with the margin.
    reply: Is the goal inside the margin?
  - kind: number
    ask: How many calls for half that margin?
    right: 1600
    reply: 4 × 400 = 1600.
    slips:
    - t: 800
      note: Twice as many isn’t enough. Think of the root.
  prompt: You listen to 400 calls drawn at random. 78% were friendly. The goal is 85%.
  reference_answer: 'Margin: 100 ÷ 20 = 5 points, so 73% to 83%.'
  difficulty: 3
  case_of: friendly-calls
- key: friendly-calls-3
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How far could luck have moved this share?
  - 100 divided by the root. Then see whether the goal lies inside.
  - 'Smaller case: 25 calls, 70%, goal 80%. Margin 20 points: the goal lies inside.'
  parts:
  - kind: number
    ask: The margin, in points?
    right: 20
    reply: 100 ÷ 5 = 20.
    slips:
    - t: 4
      note: Divide by the root.
    - t: 5
      note: That’s the root. Now 100 ÷ 5.
  - kind: choice
    ask: Did the team miss the goal?
    right:
    - You can’t tell yet
    wrong:
    - t: Yes, by more than luck
      note: 85% lies inside the margin.
    - t: No, the goal doesn’t count
      note: It does. Compare it with the margin.
    reply: Is the goal inside the margin?
  - kind: number
    ask: How many calls for half that margin?
    right: 100
    reply: 4 × 25 = 100.
    slips:
    - t: 50
      note: Twice as many isn’t enough. Think of the root.
  prompt: You listen to 25 calls drawn at random. 72% were friendly. The goal is 85%.
  reference_answer: 'Margin: 100 ÷ 5 = 20 points, so 52% to 92%.'
  difficulty: 3
  case_of: friendly-calls
- key: press-nine
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  solved:
  - Who can press 9 at all?
  - Think of the callers who aren’t there anymore when the offer comes.
  - 'Smaller case: a shop asks ten people at the cash desk. The five who left without buying aren’t asked.'
  parts:
  - kind: number
    ask: How many callers didn’t rate?
    right: 1800
    reply: 2,000 − 200 = 1,800.
    slips:
    - t: 200
      note: Those did.
  - kind: choice
    ask: Which way is the rating probably off?
    right:
    - Too rosy
    wrong:
    - t: Too gloomy
      note: Whoever hangs up angry is missing.
    - t: Only by the margin
      note: The margin is about luck. These people are missing for a reason.
    reply: Angry callers hang up first.
  - kind: choice
    ask: What do you do?
    right:
    - Call back 100 callers drawn at random
    wrong:
    - t: Wait until ten times as many ratings are in
      note: Again only from those who stay on the line.
    - t: Play the offer twice at the end of the call
      note: Nobody who hung up hears it.
    reply: Then those who hung up get a voice.
  prompt: “Press 9 to rate this call.” Of 2,000 callers, 10% stay on the line and press it. 96% of them are happy.
    Whoever hangs up early never hears the offer.
  reference_answer: 200 of 2,000 rated. 1,800 didn’t, and the angriest ones couldn’t.
  difficulty: 3
- key: press-nine-2
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  solved:
  - Who can press 9 at all?
  - Think of the callers who aren’t there anymore when the offer comes.
  - 'Smaller case: a shop asks ten people at the cash desk. The five who left without buying aren’t asked.'
  parts:
  - kind: number
    ask: How many callers didn’t rate?
    right: 400
    reply: 500 − 100 = 400.
    slips:
    - t: 100
      note: Those did.
  - kind: choice
    ask: Which way is the rating probably off?
    right:
    - Too rosy
    wrong:
    - t: Too gloomy
      note: Whoever hangs up angry is missing.
    - t: Only by the margin
      note: The margin is about luck. These people are missing for a reason.
    reply: Angry callers hang up first.
  - kind: choice
    ask: What do you do?
    right:
    - Call back 100 callers drawn at random
    wrong:
    - t: Wait until ten times as many ratings are in
      note: Again only from those who stay on the line.
    - t: Play the offer twice at the end of the call
      note: Nobody who hung up hears it.
    reply: Then those who hung up get a voice.
  prompt: “Press 9 to rate this call.” Of 500 callers, 20% stay on the line and press it. 94% of them are happy.
    Whoever hangs up early never hears the offer.
  reference_answer: 100 of 500 rated. 400 didn’t, and the angriest ones couldn’t.
  difficulty: 3
  case_of: press-nine
- key: press-nine-3
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  solved:
  - Who can press 9 at all?
  - Think of the callers who aren’t there anymore when the offer comes.
  - 'Smaller case: a shop asks ten people at the cash desk. The five who left without buying aren’t asked.'
  parts:
  - kind: number
    ask: How many callers didn’t rate?
    right: 3800
    reply: 4,000 − 200 = 3,800.
    slips:
    - t: 200
      note: Those did.
  - kind: choice
    ask: Which way is the rating probably off?
    right:
    - Too rosy
    wrong:
    - t: Too gloomy
      note: Whoever hangs up angry is missing.
    - t: Only by the margin
      note: The margin is about luck. These people are missing for a reason.
    reply: Angry callers hang up first.
  - kind: choice
    ask: What do you do?
    right:
    - Call back 100 callers drawn at random
    wrong:
    - t: Wait until ten times as many ratings are in
      note: Again only from those who stay on the line.
    - t: Play the offer twice at the end of the call
      note: Nobody who hung up hears it.
    reply: Then those who hung up get a voice.
  prompt: “Press 9 to rate this call.” Of 4,000 callers, 5% stay on the line and press it. 98% of them are happy.
    Whoever hangs up early never hears the offer.
  reference_answer: 200 of 4,000 rated. 3,800 didn’t, and the angriest ones couldn’t.
  difficulty: 3
  case_of: press-nine
- key: best-team-in-town
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - Team Blue   3 minutes
  - Team Red    7 minutes
  - Blue hands hard cases to Red
  - call back   Blue 40%, Red 10%
  solved:
  - How did these people get into the number?
  - Find the line that says who was asked, not the one with the best score.
  - 'Smaller case: two runners. One enters only 1 km races and has the best times. Let both run 5 km.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Blue’s number leaves out hard cases
    wrong:
    - t: Blue works faster on the very same cases
      note: Line 3 says that they don’t get the same cases.
    - t: Red is lazy
      note: Red gets the hard cases, and few call back.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says who ends up in which average?
    reply: Whoever has a hard case isn’t in Blue’s number.
    isLog: true
  - kind: number
    ask: Blue takes 200 calls. How many callers call back?
    right: 80
    reply: 40% of 200 is 80.
    slips:
    - t: 40
      note: That’s the percentage.
    - t: 120
      note: Those don’t.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Blue is as good on random cases
    wrong:
    - t: Blue’s calls get even shorter next month
      note: Passing on more cases does that, too.
    - t: Red gets more calls
      note: That doesn’t compare the same cases.
    reply: Then it’s not the cases.
  prompt: “Team Blue has the shortest calls, so it’s our best team.” Its callers keep calling back.
  reference_answer: Blue hands over the hard cases. Compare both teams on cases drawn at random.
  difficulty: 4
- key: best-team-in-town-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - callers          1,000 a day
  - give up in the menu      600
  - rate it after talking    200
  - happy                    194
  solved:
  - How did these people get into the number?
  - Find the line that says who was asked, not the one with the best score.
  - 'Smaller case: a very heavy door. Ten try, four get in, and all four say that the door is fine.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Unhappy callers give up earlier
    wrong:
    - t: The menu makes people happy
      note: 600 of 1,000 give up in it.
    - t: 200 ratings are too few
      note: The margin is 7 points, and the jump is 17.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line shows who can’t rate anymore?
    reply: 600 never talk to anybody.
    isLog: true
  - kind: number
    ask: 194 happy callers out of 1,000. What share is that, in %?
    right: 19.4
    reply: 194 ÷ 1,000 = 19.4%.
    slips:
    - t: 97
      note: That’s of those who rated.
    - t: 194
      note: That’s the number. Of 1,000.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Those who give up are just as happy
    wrong:
    - t: 98% of the callers who rate are happy tomorrow
      note: Again only those who got through.
    - t: More people rate
      note: Still only after talking.
    reply: Then the menu isn’t the trouble.
  prompt: “Since the new phone menu, callers are 97% happy.” Before, it was 80%.
  reference_answer: 600 of 1,000 are gone before anybody asks them. Call some of them back.
  difficulty: 4
  case_of: best-team-in-town
- key: best-team-in-town-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - new agents per year      40
  - gone after a year        20
  - 'asked: 5 years or longer'
  - happy                    100%
  solved:
  - How did these people get into the number?
  - Find the line that says who was asked, not the one with the best score.
  - 'Smaller case: ten people queue, six give up. Ask the four at the front whether waiting is bad.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Whoever was unhappy has left
    wrong:
    - t: Older people complain less than young ones
      note: Perhaps. But look at who is still there.
    - t: The agents are afraid to speak
      note: Possible. But something simpler is on the list.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says who was asked?
    reply: After five years, only those who like it are left.
    isLog: true
  - kind: number
    ask: What share of new agents is gone after a year, in %?
    right: 50
    reply: 20 of 40 is 50%.
    slips:
    - t: 20
      note: That’s the number. Of 40.
    - t: 40
      note: That’s how many start.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Those who quit were happy, too
    wrong:
    - t: The old agents stay happy next year
      note: They would in either case.
    - t: 40 more agents start
      note: That doesn’t say why people leave.
    reply: Then they left for another reason.
  prompt: “Nobody who has been here for 5 years complains. So everybody likes it here.” Half of the new ones quit.
  reference_answer: Only those who stayed were asked. Talk to the 20 who quit.
  difficulty: 4
  case_of: best-team-in-town
- key: calls-binomial-1
  concept: binomial-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 48
  tolerance: 0
  unit: '%'
  prompt: Two callers wait. Each hangs up within a minute with a chance of 40%, separately. What’s the chance that
    exactly one hangs up, in %?
  reference_answer: 40% of 60% is 24%, in two orders.
  difficulty: 2
- key: calls-binomial-2
  concept: binomial-distribution
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The phones fail together
    correct: true
  - text: 50 is too many to multiply
    note: Fifty separate ones would be fine.
  - text: 99% is too good to be true
    note: 'Even then: separate or not is the question.'
  prompt: All 50 phones hang on one cable, and each works 99% of the time. Somebody multiplies 50 chances to get
    “all dead at once”. What’s wrong?
  reference_answer: One broken cable kills them all together.
  difficulty: 3
- key: calls-poisson-1
  concept: poisson-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 16
  tolerance: 0
  unit: '%'
  prompt: In 40% of minutes, nobody calls. What’s the chance of two quiet minutes in a row, in %?
  reference_answer: 40% of 40% is 16%.
  difficulty: 2
- key: calls-poisson-2
  concept: poisson-distribution
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    On their own:
    - People asking for an address
    Linked or planned:
    - Calls after a wrong bill to everybody
    - The boss’s check call every hour
  replies:
  - piece: The boss’s check call every hour
    note: Exactly one an hour. No wobble at all.
  prompt: Which calls come on their own?
  reference_answer: A shared cause or a plan breaks that.
  difficulty: 3
- key: calls-normal-1
  concept: normal-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 16
  tolerance: 0
  unit: '%'
  prompt: Talks last 20 minutes on average, standard deviation 4, in a bell. What share lasts 16 minutes or less,
    in %?
  reference_answer: 1 standard deviation down. 32% lie outside, half of them below.
  difficulty: 2
- key: calls-normal-2
  concept: normal-distribution
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Waits don’t follow a bell
    correct: true
  - text: Monday didn’t happen
    note: It did. So the assumption goes.
  - text: It won’t happen again
    note: With a long tail, it will.
  prompt: “A queue of 2 hours is 9 standard deviations out, so it can’t happen.” It happened on Monday. What do
    you conclude?
  reference_answer: Waits have a long tail.
  difficulty: 3
- key: calls-large-1
  concept: law-of-large-numbers
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The next one is like any other
    correct: true
  - text: Yes, in the long run it evens out
    note: Nobody sends nice callers to make up for it.
  - text: No, now they’re all angry
    note: Unless something broke, five can be luck.
  prompt: 'Five angry callers in a row. A colleague says: “The next one has to be nice.” Your answer?'
  reference_answer: Callers don’t know about each other.
  difficulty: 3
- key: calls-large-2
  concept: law-of-large-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 77
  tolerance: 0
  unit: '%'
  prompt: An agent solved 10 of the first 20 cases. The usual share is 80%. After 180 more, what share of all 200
    do you expect, in %?
  reference_answer: 10 + 144 = 154 of 200.
  difficulty: 2
- key: calls-clt-1
  concept: central-limit-theorem
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 12
  tolerance: 0
  unit: minutes
  prompt: The evening average over 64 calls usually strays by 1.5 minutes. How far do single calls usually stray,
    in minutes?
  reference_answer: 'Going back to single calls, multiply by the root of 64: 1.5 × 8 = 12.'
  difficulty: 2
- key: calls-clt-2
  concept: central-limit-theorem
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    A bell:
    - Averages of 80 calls
    No bell:
    - 80,000 single calls
    - The longest call of each day
  replies:
  - piece: 80,000 single calls
    note: More calls, the same lopsided shape.
  prompt: Call lengths are lopsided. What draws a bell?
  reference_answer: Averages of many do, single ones never.
  difficulty: 3
- key: calls-size-1
  concept: sampling-variation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 625
  tolerance: 0
  unit: callers
  prompt: You want to know the share of happy callers within 4 points. How many random callers do you need?
  reference_answer: 100 ÷ 4 = 25, and 25 × 25 = 625.
  difficulty: 2
- key: calls-size-2
  concept: sampling-variation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Both are equally exact
    correct: true
  - text: The small one’s, it asked a larger part
    note: What counts is how many were asked, not which part.
  - text: The large one’s, it has more data
    note: Each has 400 answers.
  prompt: A call center with 50,000 callers and one with 5 million each ask 400 at random. Whose result is more
    exact?
  reference_answer: Both have a margin of about 5 points.
  difficulty: 3
- key: calls-bias-1
  concept: sampling-bias
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Everybody has a chance:
    - 100 numbers drawn from all calls
    Some are shut out:
    - Callers who stay until the end
    - People who write a review
  replies:
  - piece: Callers who stay until the end
    note: Whoever hung up angry is missing.
  prompt: You want to know what all callers think. Whom does each way reach?
  reference_answer: Ask so that those who hung up can answer, too.
  difficulty: 3
- key: calls-bias-2
  concept: sampling-bias
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 75
  tolerance: 0
  unit: '%'
  prompt: 60 happy and 40 unhappy callers. Half of the happy ones rate the call, and a quarter of the unhappy ones.
    What share of the ratings is happy, in %?
  reference_answer: 30 of 40. In truth it’s 60%.
  difficulty: 2
- key: calls-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - Find out when the question is asked
  - Count who is gone by then
  - Ask some of those who are gone
  - Compare both groups
  prompt: “97% happy” looks too good. Put your steps in order.
  reference_answer: Who could answer, who’s missing, ask them, compare.
  difficulty: 2
- key: calls-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Nothing about how happy people are
    correct: true
  - text: That it’s the best center of them all
    note: Nobody can complain there.
  - text: That its callers are patient
    note: You can’t know. They have no way to tell you.
  prompt: The center with the fewest complaints has no phone number for complaints. What does its low number show?
  reference_answer: Whoever can’t complain isn’t counted.
  difficulty: 3
---

## Please hold the line {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: binomial-distribution -->
<!-- short -->

Eight new problems from a call center, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back with new numbers.

<!-- task: phones-that-ring -->

<!-- task: a-busy-hour -->

<!-- task: the-red-lamp -->

<!-- task: a-good-start -->

<!-- task: the-evening-average -->

<!-- task: friendly-calls -->

<!-- task: press-nine -->

<!-- task: best-team-in-town -->

### Unit done
You told luck from trouble, and you asked who was missing.

Next puzzle: you have **one** sample and no money for a second one. How can you still see what another one would have said?

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Uniform:** all values equally likely. **Binomial:** chance of one order, times the number of orders. Needs separate tries with the same chance.
- **Poisson:** arrivals one by one, on their own. Usual distance: the root of the average.
- **Normal curve:** 68% within 1 standard deviation, 95% within 2, 99.7% within 3. Not for waits, money or views.
- **Law of large numbers:** shares settle over many separate tries. Nothing is paid back.
- **Central limit theorem:** averages of many draw a bell. Divide the standard deviation by the root of how many you average.
- **Margin of a share:** about 100 points divided by the root of the people asked. Half the margin needs 4 times as many.
- **Bias:** who never got the chance to be in the sample? More of the same people won’t help.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The central limit theorem](https://openstax.org/books/introductory-statistics-2e/pages/7-introduction) the chapter in Introductory Statistics 2e by OpenStax, with many more problems.
