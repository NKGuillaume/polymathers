---
slug: confidence-intervals
title: Confidence intervals
objectives:
- Put a range next to a number
- Decide with both ends of the range
concepts:
- confidence-intervals
exercises:
- key: build-the-range
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First: how far does an average of this many stray?'
  - Standard deviation divided by the root of the count. Then 2 of these to each side.
  - 'Smaller case: average 10, standard deviation 6, 9 values. 6 ÷ 3 = 2, so from 6 to 14.'
  parts:
  - kind: number
    ask: How far do averages of 36 usually stray, in minutes?
    right: 2
    reply: 12 ÷ 6 = 2.
    slips:
    - t: 0.3333
      note: Divide by the root of 36.
    - t: 12
      note: Single values stray that far. Averages stray less.
  - kind: number
    ask: The range goes 2 of these to each side. Lower end, in minutes?
    right: 16
    reply: 20 − 2 × 2 = 16.
    slips:
    - t: 18
      note: 2 of them, not 1.
    - t: -4
      note: That’s where single values go.
  - kind: number
    ask: And the upper end?
    right: 24
    reply: 20 + 2 × 2 = 24.
    slips:
    - t: 22
      note: 2 of them, not 1.
    - t: 16
      note: That’s the lower one.
  prompt: 'Waiting times: you measured 36. The average is 20 minutes, the standard deviation 12.'
  reference_answer: '12 ÷ 6 = 2. Two of these to each side: 16 to 24 minutes.'
  difficulty: 2
- key: build-the-range-2
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First: how far does an average of this many stray?'
  - Standard deviation divided by the root of the count. Then 2 of these to each side.
  - 'Smaller case: average 10, standard deviation 6, 9 values. 6 ÷ 3 = 2, so from 6 to 14.'
  parts:
  - kind: number
    ask: How far do averages of 100 usually stray, in dollars?
    right: 3
    reply: 30 ÷ 10 = 3.
    slips:
    - t: 0.3
      note: Divide by the root of 100.
    - t: 30
      note: Single values stray that far. Averages stray less.
  - kind: number
    ask: The range goes 2 of these to each side. Lower end, in dollars?
    right: 44
    reply: 50 − 2 × 3 = 44.
    slips:
    - t: 47
      note: 2 of them, not 1.
    - t: -10
      note: That’s where single values go.
  - kind: number
    ask: And the upper end?
    right: 56
    reply: 50 + 2 × 3 = 56.
    slips:
    - t: 53
      note: 2 of them, not 1.
    - t: 44
      note: That’s the lower one.
  prompt: 'Orders: you measured 100. The average is 50 dollars, the standard deviation 30.'
  reference_answer: '30 ÷ 10 = 3. Two of these to each side: 44 to 56 dollars.'
  difficulty: 2
  case_of: build-the-range
- key: build-the-range-3
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First: how far does an average of this many stray?'
  - Standard deviation divided by the root of the count. Then 2 of these to each side.
  - 'Smaller case: average 10, standard deviation 6, 9 values. 6 ÷ 3 = 2, so from 6 to 14.'
  parts:
  - kind: number
    ask: How far do averages of 25 usually stray, in cm?
    right: 1
    reply: 5 ÷ 5 = 1.
    slips:
    - t: 0.2
      note: Divide by the root of 25.
    - t: 5
      note: Single values stray that far. Averages stray less.
  - kind: number
    ask: The range goes 2 of these to each side. Lower end, in cm?
    right: 6
    reply: 8 − 2 × 1 = 6.
    slips:
    - t: 7
      note: 2 of them, not 1.
    - t: -2
      note: That’s where single values go.
  - kind: number
    ask: And the upper end?
    right: 10
    reply: 8 + 2 × 1 = 10.
    slips:
    - t: 9
      note: 2 of them, not 1.
    - t: 6
      note: That’s the lower one.
  prompt: 'Plant growth: you measured 25. The average is 8 cm, the standard deviation 5.'
  reference_answer: '5 ÷ 5 = 1. Two of these to each side: 6 to 10 cm.'
  difficulty: 2
  case_of: build-the-range
- key: does-it-settle-it
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  solved:
  - Look at both ends of the range, not at its middle.
  - Would you decide the same at the lower and at the upper end?
  - 'Smaller case: range 1 to 9, pays off from 5. At 1 you’d say no, at 9 yes. So it’s open.'
  parts:
  - kind: number
    ask: The worst case that still fits your data, in minutes?
    right: 3
    reply: 'The lower end: 3.'
    slips:
    - t: 9
      note: That’s the best case.
    - t: 2
      note: That’s what you need, not what you may get.
  - kind: choice
    ask: So, does it pay off?
    right:
    - Yes, even in the worst case
    wrong:
    - t: Can’t tell, since 3 and 9 are so far apart
      note: Far apart, but both are above 2.
    - t: No, 3 is too little
      note: You only need 2.
    reply: Both ends are above 2.
  - kind: choice
    ask: What do you do?
    right:
    - Switch it on
    wrong:
    - t: Measure until you have one number
      note: A shorter range wouldn’t change your decision.
    - t: Write “saves exactly 6 minutes”
      note: You know 3 to 9, not 6.
    reply: You’d decide the same everywhere in the range.
  prompt: 'A new reminder saves watering time. Your range for the gain: 3 to 9 minutes. It pays off from 2 minutes
    on.'
  reference_answer: 'Compare both ends with 2: 3 and 9.'
  difficulty: 3
- key: does-it-settle-it-2
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  solved:
  - Look at both ends of the range, not at its middle.
  - Would you decide the same at the lower and at the upper end?
  - 'Smaller case: range 1 to 9, pays off from 5. At 1 you’d say no, at 9 yes. So it’s open.'
  parts:
  - kind: number
    ask: The worst case that still fits your data, in points?
    right: -2
    reply: 'The lower end: −2.'
    slips:
    - t: 8
      note: That’s the best case.
    - t: 3
      note: That’s what you need, not what you may get.
  - kind: choice
    ask: So, does it pay off?
    right:
    - Can’t tell yet
    wrong:
    - t: Yes, the middle is 3
      note: The middle is the best guess, not the truth.
    - t: No, since −2 is below zero
      note: 8 fits as well.
    reply: From worse to great, everything fits.
  - kind: choice
    ask: What do you do?
    right:
    - Test with more emails
    wrong:
    - t: Switch, since 8 is more than −2
      note: You may end up with fewer readers.
    - t: Forget it, the idea is bad
      note: It may bring 8 points. You can’t tell.
    reply: The two ends lead to different decisions.
  prompt: 'A new subject line brings more readers. Your range for the gain: −2 to 8 points. It pays off from 3 points
    on.'
  reference_answer: 'Compare both ends with 3: −2 and 8.'
  difficulty: 3
  case_of: does-it-settle-it
- key: does-it-settle-it-3
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  solved:
  - Look at both ends of the range, not at its middle.
  - Would you decide the same at the lower and at the upper end?
  - 'Smaller case: range 1 to 9, pays off from 5. At 1 you’d say no, at 9 yes. So it’s open.'
  parts:
  - kind: number
    ask: The worst case that still fits your data, in dollars a year?
    right: 1
    reply: 'The lower end: 1.'
    slips:
    - t: 2
      note: That’s the best case.
    - t: 40
      note: That’s what you need, not what you may get.
  - kind: choice
    ask: So, does it pay off?
    right:
    - No, even in the best case
    wrong:
    - t: Yes, zero isn’t in the range
      note: It does save something. But it has to save 40.
    - t: Can’t tell, a dollar is missing in between
      note: Both ends are far below 40.
    reply: The saving is real, and too small.
  - kind: choice
    ask: What do you do?
    right:
    - Keep the old pump
    wrong:
    - t: Measure more exactly
      note: Whether 1.4 or 1.6 makes no difference.
    - t: Buy it, because it’s proven to work
      note: Proven and worth it aren’t the same.
    reply: A clear result can be a clear no.
  prompt: 'A new pump saves electricity. Your range for the gain: 1 to 2 dollars a year. It pays off from 40 dollars
    a year on.'
  reference_answer: 'Compare both ends with 40: 1 and 2.'
  difficulty: 3
  case_of: does-it-settle-it
- key: what-the-range-says
  concept: confidence-intervals
  kind: check
  dimension: application
  format: sort
  groups:
    Fits the range:
    - The true average is 13
    Doesn’t fit:
    - The true average is 25
    The range doesn’t say:
    - Most callers wait 12 to 18
    - Mondays are to blame
  replies:
  - piece: Most callers wait 12 to 18
    note: The range is for the average. Single callers wait 1 minute or 60.
  prompt: 'Average wait of all callers: between 12 and 18 minutes. Sort the statements.'
  reference_answer: The range is about the average of everybody. It’s not about single people, and not about the
    reason.
  difficulty: 2
- key: what-the-range-says-2
  concept: confidence-intervals
  kind: check
  dimension: application
  format: sort
  groups:
    Fits the range:
    - On average they gain 5 cm
    Doesn’t fit:
    - On average they gain nothing
    The range doesn’t say:
    - Your own plant gains 2 to 6 cm
    - The light did it
  replies:
  - piece: Your own plant gains 2 to 6 cm
    note: One plant may shrink while the average grows.
  - piece: The light did it
    note: The range says how much, not why.
  prompt: 'Average gain of all plants: between 2 and 6 cm. Sort the statements.'
  reference_answer: The range is about the average of everybody. It’s not about single people, and not about the
    reason.
  difficulty: 2
  case_of: what-the-range-says
- key: what-the-range-says-3
  concept: confidence-intervals
  kind: check
  dimension: application
  format: sort
  groups:
    Fits the range:
    - Half of them would pay
    Doesn’t fit:
    - A third of them would pay
    The range doesn’t say:
    - Why they’d pay
    - Whether your neighbor would
  replies:
  - piece: Half of them would pay
    note: 50 lies between 41 and 53. So you can’t rule it out, or prove it.
  prompt: 'Share of people who’d pay: between 41% and 53%. Sort the statements.'
  reference_answer: The range is about the average of everybody. It’s not about single people, and not about the
    reason.
  difficulty: 2
  case_of: what-the-range-says
- key: range-in-code
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  code:
  - mean, sd, n = 30, 8, 16
  - stray = sd / n**0.5
  - low = mean - stray
  - 'print(low)   # 28.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: average 10, standard deviation 6, 9 values. Averages stray by 6 ÷ 3 = 2. The range goes 2 × 2
    = 4 to each side: 6 to 14.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Averages stray by 2. How far does a range for 95% go?
    reply: Line 3 goes only 1 step.
  - kind: fix
    ask: Fix it.
    text: low = mean - {{2}} * stray
    tiles:
    - t: '1'
      note: That’s what it does already.
    - t: '16'
      note: The count is already inside stray.
    reply: 30 − 2 × 2 = 26.
    typed:
    - low = mean - stray * 2
    - low = mean - stray - stray
    slips:
    - t: low = mean + 2 * stray
      note: That’s the upper end.
  - kind: choice
    ask: How often would a range with 1 step catch the truth?
    right:
    - Only in about 68% of cases
    wrong:
    - t: In half of 95% of cases, so 47.5%
      note: 'Look at the bell: 1 step isn’t half of 2 steps.'
    - t: Never, it’s far too short
      note: It catches the truth more often than not.
    reply: 1 step to each side of a bell holds 68%.
  prompt: The code should print the lower end of the range. 16 values, average 30, standard deviation 8.
  reference_answer: For 95%, go 2 steps to each side, not 1.
  difficulty: 2
- key: range-in-code-2
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  code:
  - sd, n = 15, 100
  - stray = sd / n
  - 'print(round(2 * stray, 2))  # 0.3'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: average 10, standard deviation 6, 9 values. Averages stray by 6 ÷ 3 = 2. The range goes 2 × 2
    = 4 to each side: 6 to 14.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 0.3 would be very exact for 100 values. Which line is too generous?
    reply: Line 2 divides by 100, not by its root.
  - kind: fix
    ask: Fix it.
    text: stray = sd / n**{{0.5}}
    tiles:
    - t: '2'
      note: That makes it even shorter.
    - t: '1'
      note: That’s what it does already.
    reply: 15 ÷ 10 = 1.5, and 2 × 1.5 = 3.
    typed:
    - stray = sd / 10
    slips:
    - t: stray = sd
      note: That’s how far single values stray.
  - kind: choice
    ask: What happens if you report 0.3?
    right:
    - You’ll look far too sure
    wrong:
    - t: Nothing, smaller is better
      note: Only if it’s true.
    - t: You’ll look far too unsure
      note: A short range means very sure.
    reply: A range that’s 10 times too short misses most of the time.
  prompt: The code should print how far the range goes to each side. 100 values, standard deviation 15.
  reference_answer: 'Divide by the root of the count: 15 ÷ 10 = 1.5.'
  difficulty: 2
  case_of: range-in-code
- key: range-in-code-3
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  code:
  - mean, sd, n = 10, 16, 64
  - stray = sd / n**0.5
  - 'print(mean + 2 * stray)  # 14.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: average 10, standard deviation 6, 9 values. Averages stray by 6 ÷ 3 = 2. The range goes 2 × 2
    = 4 to each side: 6 to 14.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The range is about the average
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The 70 minutes were left out
      note: Nobody left them out. They’re in the average.
    reply: The average can’t be 70 because one caller waited 70.
  prompt: 'Waits of 64 callers: average 10 minutes, standard deviation 16. A tester says: “One caller waited 70
    minutes, so 14 can’t be the upper end!”'
  reference_answer: 16 ÷ 8 = 2, and 10 + 2 × 2 = 14. Single callers can wait much longer.
  difficulty: 2
  case_of: range-in-code
- key: interval-recall-1
  concept: confidence-intervals
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 4.2 is the {{best guess}}. 3.8 fits {{as well}}, so you can’t {{rule out}} that you’re below 4.
  decoys:
  - truth
  - less often
  - believe
  prompt: “Average rating 4.2, so we’re above 4!” The range runs from 3.7 to 4.7. Finish your answer.
  reference_answer: A decision needs both ends on one side.
  difficulty: 1
- key: interval-recall-2
  concept: confidence-intervals
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 46
  tolerance: 0
  unit: ''
  prompt: An average of 40, and such averages usually stray by 3. What’s the upper end of the 95% range?
  reference_answer: 40 + 2 × 3 = 46.
  difficulty: 1
- key: interval-apply-1
  concept: confidence-intervals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 18
  tolerance: 0
  unit: ''
  prompt: A range runs from 14 to 22. What was the average in the sample?
  reference_answer: 'The middle: 36 ÷ 2 = 18.'
  difficulty: 2
- key: interval-apply-2
  concept: confidence-intervals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 6
  tolerance: 0
  unit: ''
  prompt: With 50 people, your range is 12 wide. About how wide would it be with 200?
  reference_answer: 4 times as many people, half the width.
  difficulty: 2
- key: interval-distinguish-1
  concept: confidence-intervals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Pays off:
    - 6 to 9
    Doesn’t:
    - 1 to 4
    Still open:
    - 3 to 11
    - −2 to 20
  replies:
  - piece: 3 to 11
    note: At 3 no, at 11 yes.
  prompt: It pays off from 5 points on. What does each range tell you?
  reference_answer: Look at both ends.
  difficulty: 3
- key: interval-transfer-1
  concept: confidence-intervals
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Plan for 30, since it’s possible
    correct: true
  - text: Plan for 16, the middle of the two
    note: With 30 cm, you’d be stuck.
  - text: Ignore it, it’s far too vague
    note: It tells you that 30 is possible. That’s worth a lot.
  prompt: The weather service expects 2 to 30 cm of snow tonight. Your town has one snowplow for 10 cm. What do
    you do with this?
  reference_answer: Both ends matter, and being short of plows costs more.
  difficulty: 3
- key: interval-connect-1
  concept: confidence-intervals
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - low, high = 2, 12
  - need = 5
  - sure = high >= need
  - print(sure)
  wrong: 2
  fix: sure = low >= need
  decoys:
  - sure = low < need
  - sure = high > low
  replies:
  - piece: sure = low < need
    note: That prints True.
  prompt: Does it pay off for sure? The code should print False, since 2 is below the 5 you need. Fix the wrong
    line.
  reference_answer: 'Sure means: even the lower end is enough.'
  difficulty: 3
---

## Build it or not? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: confidence-intervals -->
<!-- short -->

<!-- figure: 1 -->

### Same share, other range
<!-- figure: 2 -->

### And now?
<!-- figure: 3 -->

<!-- task: build-the-range -->

<!-- task: does-it-settle-it -->

## What the range is about {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: confidence-intervals -->
<!-- short -->

<!-- task: what-the-range-says -->

<!-- task: range-in-code -->

### Tell a friend
One number says what you saw. The range says what **still fits**. Look at both ends before you decide.

Next puzzle: you made 100 such ranges. Some of them miss the truth. Which ones, and can you **see** it?

## A number with a range {#full-1}
<!-- locator: Full text -->

You ask 25 people, and 60% say yes. Another 25 people could have said 45% or 72%. So write a range next to your number.

For an average: take the standard deviation, divide it by the root of how many you measured, and go 2 of these steps to each side. For a share, 100 points divided by the root of the number of people is a good rule. Or redraw your sample and cut off the ends. All three lead to much the same place.

This range is a **confidence interval**. It holds the values that still fit your data.

To decide, look at both ends. If you’d do the same at each of them, you’re done, and more data would be wasted. If not, you don’t know enough yet. And a range can be clearly above zero and still far below what you need. Then the answer is a clear no.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The range only knows luck. If only happy users answered, it’s a tidy range around the wrong number.

It’s about the average of everybody. Single people lie far outside it. And the rule with 2 steps needs enough values, about 30 or more, or fewer if they already look like a bell. With very few values, the steps have to be longer.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [A single population mean](https://openstax.org/books/introductory-statistics-2e/pages/8-1-a-single-population-mean-using-the-normal-distribution) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Confidence intervals, introduction](https://openstax.org/books/introductory-statistics-2e/pages/8-introduction) in the same book.
