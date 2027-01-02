---
slug: checkpoint-bakery
title: 'Checkpoint: A bakery'
objectives:
- Choose the right number when nobody names it
- Work out averages, spreads and percentiles by hand
- Say what an average hides
concepts:
- random-variable
- expected-value
- adding-averages
- standard-deviation
- percentiles
- claim-and-evidence
exercises:
- key: cakes-left-over
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  solved:
  - One of these always happens.
  - For the average, weigh each number by how often it comes.
  - 'Smaller case: 0 with 50%, 2 with 50%. The average is 0 × 0.5 + 2 × 0.5 = 1.'
  parts:
  - kind: number
    ask: How often are exactly 2 left, in %?
    right: 20
    reply: 100 − 80 = 20.
    slips:
    - t: 80
      note: That’s everything else.
  - kind: number
    ask: How often are at most 1 left, in %?
    right: 70
    reply: 40 + 30 = 70.
    slips:
    - t: 30
      note: Fewer than 1 fits as well.
  - kind: number
    ask: How many are left on average?
    right: 1
    reply: 'Each number, times its chance: 1 × 0.3 + 2 × 0.2 + 3 × 0.1 = 1.'
    slips:
    - t: 1.5
      note: That treats every number as equally likely.
  prompt: 'Cakes left over at closing time. The baker counted: 0: 40%, 1: 30%, 2: ?, 3: 10%. Never more.'
  reference_answer: '2 has 20%. At most 1: 70%. The average is 1.'
  difficulty: 3
- key: cakes-left-over-2
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  solved:
  - One of these always happens.
  - For the average, weigh each number by how often it comes.
  - 'Smaller case: 0 with 50%, 2 with 50%. The average is 0 × 0.5 + 2 × 0.5 = 1.'
  parts:
  - kind: number
    ask: How often are exactly 1 left, in %?
    right: 30
    reply: 100 − 70 = 30.
    slips:
    - t: 70
      note: That’s everything else.
  - kind: number
    ask: How often are at most 1 left, in %?
    right: 55
    reply: 25 + 30 = 55.
    slips:
    - t: 45
      note: That’s more than that.
    - t: 30
      note: Fewer than 1 fits as well.
  - kind: number
    ask: How many are left on average?
    right: 1.4
    reply: 'Each number, times its chance: 1 × 0.3 + 2 × 0.25 + 3 × 0.2 = 1.4.'
    slips:
    - t: 1.5
      note: That treats every number as equally likely.
  prompt: 'Cakes left over at closing time. The baker counted: 0: 25%, 1: ?, 2: 25%, 3: 20%. Never more.'
  reference_answer: '1 has 30%. At most 1: 55%. The average is 1.4.'
  difficulty: 3
  case_of: cakes-left-over
- key: cakes-left-over-3
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  solved:
  - One of these always happens.
  - For the average, weigh each number by how often it comes.
  - 'Smaller case: 0 with 50%, 2 with 50%. The average is 0 × 0.5 + 2 × 0.5 = 1.'
  parts:
  - kind: number
    ask: How often are exactly 0 left, in %?
    right: 40
    reply: 100 − 60 = 40.
    slips:
    - t: 60
      note: That’s everything else.
  - kind: number
    ask: How often are at most 2 left, in %?
    right: 90
    reply: 40 + 30 + 20 = 90.
    slips:
    - t: 10
      note: That’s more than that.
    - t: 20
      note: Fewer than 2 fits as well.
  - kind: number
    ask: How many are left on average?
    right: 1
    reply: 'Each number, times its chance: 1 × 0.3 + 2 × 0.2 + 3 × 0.1 = 1.'
    slips:
    - t: 1.5
      note: That treats every number as equally likely.
  prompt: 'Cakes left over at closing time. The baker counted: 0: ?, 1: 30%, 2: 20%, 3: 10%. Never more.'
  reference_answer: '0 has 40%. At most 2: 90%. The average is 1.'
  difficulty: 3
  case_of: cakes-left-over
- key: one-more-loaf
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The cost comes every day, the income only on some.
  - Take the average income, then take the cost off.
  - 'Smaller case: costs \$1, sells for \$4 half the time. Income \$2 on average, so a gain of \$1.'
  parts:
  - kind: number
    ask: What does it bring in per day, on average, in $?
    right: 3
    reply: 60% of 5 is 3.
    slips:
    - t: 5
      note: Only on 60% of days.
  - kind: number
    ask: So what does the baker gain per day, in $? Use a minus sign for a loss.
    right: 1
    reply: 3 − 2 = 1.
    slips:
    - t: 3
      note: Baking costs something every day.
    - t: -1
      note: Right size. Gain or loss?
  - kind: choice
    ask: Bake it every day?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Look at the sign of the average gain.
    reply: Over a whole year, that’s what counts.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: One more loaf costs \$2 to bake and sells for \$5. At this hour it gets sold on 60% of days. Otherwise
    it’s thrown away.
  reference_answer: 60% of \$5 is \$3. Less the \$2, that’s \$1 a day.
  difficulty: 3
- key: one-more-loaf-2
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The cost comes every day, the income only on some.
  - Take the average income, then take the cost off.
  - 'Smaller case: costs \$1, sells for \$4 half the time. Income \$2 on average, so a gain of \$1.'
  parts:
  - kind: number
    ask: What does it bring in per day, on average, in $?
    right: 2
    reply: 25% of 8 is 2.
    slips:
    - t: 8
      note: Only on 25% of days.
    - t: 5
      note: That’s the gain on a good day.
  - kind: number
    ask: So what does the baker gain per day, in $? Use a minus sign for a loss.
    right: -1
    reply: 2 − 3 = −1.
    slips:
    - t: 2
      note: Baking costs something every day.
    - t: 1
      note: Right size. Gain or loss?
  - kind: choice
    ask: Bake it every day?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Look at the sign of the average gain.
    reply: Over a whole year, that’s what counts.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: One more pie costs \$3 to bake and sells for \$8. At this hour it gets sold on 25% of days. Otherwise
    it’s thrown away.
  reference_answer: 25% of \$8 is \$2. Less the \$3, that’s \$−1 a day.
  difficulty: 3
  case_of: one-more-loaf
- key: one-more-loaf-3
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The cost comes every day, the income only on some.
  - Take the average income, then take the cost off.
  - 'Smaller case: costs \$1, sells for \$4 half the time. Income \$2 on average, so a gain of \$1.'
  parts:
  - kind: number
    ask: What does it bring in per day, on average, in $?
    right: 6
    reply: 30% of 20 is 6.
    slips:
    - t: 20
      note: Only on 30% of days.
    - t: 16
      note: That’s the gain on a good day.
  - kind: number
    ask: So what does the baker gain per day, in $? Use a minus sign for a loss.
    right: 2
    reply: 6 − 4 = 2.
    slips:
    - t: 6
      note: Baking costs something every day.
    - t: -2
      note: Right size. Gain or loss?
  - kind: choice
    ask: Bake it every day?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Look at the sign of the average gain.
    reply: Over a whole year, that’s what counts.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: One more cake costs \$4 to bake and sells for \$20. At this hour it gets sold on 30% of days. Otherwise
    it’s thrown away.
  reference_answer: 30% of \$20 is \$6. Less the \$4, that’s \$2 a day.
  difficulty: 3
  case_of: one-more-loaf
- key: two-ovens
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  solved:
  - Costs count breakdowns. The second question counts days.
  - A total adds up, linked or not. Days with both count once.
  - 'Smaller case: 2 and 2 breakdowns on the same 2 days: 4 repairs, 2 bad days.'
  parts:
  - kind: number
    ask: What did all breakdowns cost, in $?
    right: 2000
    reply: 12 + 8 = 20 breakdowns at $100.
    slips:
    - t: 1500
      note: On a day when both break, you pay twice.
    - t: 20
      note: That’s the number of breakdowns.
  - kind: number
    ask: On how many days was at least one oven down?
    right: 15
    reply: 20 − 5 = 15.
    slips:
    - t: 20
      note: On 5 days both were down. Count these days once.
  - kind: choice
    ask: The baker buys a battery, so the ovens now fail separately, each as often as before. What happens to the
      costs?
    right:
    - They stay the same on average
    wrong:
    - t: They drop, since bad days don’t pile up
      note: Just as many breakdowns, spread over more days.
    - t: They rise, because there are more bad days
      note: More days, but one breakdown on most of them.
    reply: A total doesn’t care about the link.
  prompt: In 300 days, the old oven broke down 12 times and the new one 8 times. Each time it cost $100. On 5 days
    both broke down, because the power failed.
  reference_answer: 20 breakdowns cost $2,000. They fell on 15 days.
  difficulty: 3
- key: two-ovens-2
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  solved:
  - Costs count breakdowns. The second question counts days.
  - A total adds up, linked or not. Days with both count once.
  - 'Smaller case: 2 and 2 breakdowns on the same 2 days: 4 repairs, 2 bad days.'
  parts:
  - kind: number
    ask: What did all breakdowns cost, in $?
    right: 1500
    reply: 9 + 6 = 15 breakdowns at $100.
    slips:
    - t: 1100
      note: On a day when both break, you pay twice.
    - t: 15
      note: That’s the number of breakdowns.
  - kind: number
    ask: On how many days was at least one oven down?
    right: 11
    reply: 15 − 4 = 11.
    slips:
    - t: 15
      note: On 4 days both were down. Count these days once.
  - kind: choice
    ask: The baker buys a battery, so the ovens now fail separately, each as often as before. What happens to the
      costs?
    right:
    - They stay the same on average
    wrong:
    - t: They drop, since bad days don’t pile up
      note: Just as many breakdowns, spread over more days.
    - t: They rise, because there are more bad days
      note: More days, but one breakdown on most of them.
    reply: A total doesn’t care about the link.
  prompt: In 200 days, the old oven broke down 9 times and the new one 6 times. Each time it cost $100. On 4 days
    both broke down, because the power failed.
  reference_answer: 15 breakdowns cost $1,500. They fell on 11 days.
  difficulty: 3
  case_of: two-ovens
- key: two-ovens-3
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  solved:
  - Costs count breakdowns. The second question counts days.
  - A total adds up, linked or not. Days with both count once.
  - 'Smaller case: 2 and 2 breakdowns on the same 2 days: 4 repairs, 2 bad days.'
  parts:
  - kind: number
    ask: What did all breakdowns cost, in $?
    right: 3000
    reply: 20 + 10 = 30 breakdowns at $100.
    slips:
    - t: 2300
      note: On a day when both break, you pay twice.
    - t: 30
      note: That’s the number of breakdowns.
  - kind: number
    ask: On how many days was at least one oven down?
    right: 23
    reply: 30 − 7 = 23.
    slips:
    - t: 30
      note: On 7 days both were down. Count these days once.
  - kind: choice
    ask: The baker buys a battery, so the ovens now fail separately, each as often as before. What happens to the
      costs?
    right:
    - They stay the same on average
    wrong:
    - t: They drop, since bad days don’t pile up
      note: Just as many breakdowns, spread over more days.
    - t: They rise, because there are more bad days
      note: More days, but one breakdown on most of them.
    reply: A total doesn’t care about the link.
  prompt: In 365 days, the old oven broke down 20 times and the new one 10 times. Each time it cost $100. On 7 days
    both broke down, because the power failed.
  reference_answer: 30 breakdowns cost $3,000. They fell on 23 days.
  difficulty: 3
  case_of: two-ovens
- key: two-mills
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - The means are equal. What differs?
  - Mean, distances, squares, mean of the squares, root.
  - 'Smaller case: 4 and 8: mean 6, both 2 away, so the standard deviation is 2.'
  parts:
  - kind: number
    ask: Standard deviation of North Mill, in sacks?
    right: 3
    reply: Each is 3 away from 10.
    slips:
    - t: 9
      note: That’s the variance. Take the root.
    - t: 10
      note: That’s the mean.
  - kind: number
    ask: Standard deviation of South Mill, in sacks?
    right: 1
    reply: Each is 1 away from 10.
    slips:
    - t: 10
      note: That’s the mean.
  - kind: choice
    ask: Which mill does the baker take?
    right:
    - South Mill
    wrong:
    - t: North Mill
      note: Some days it brings fewer than 8.
    - t: Either, they bring the same
      note: On average. But look at single deliveries.
    reply: Same mean, calmer days.
  prompt: 'Sacks of flour per delivery. North Mill: 7, 13, 7, 13. South Mill: 9, 11, 9, 11. With fewer than 8, the
    baker can’t bake.'
  reference_answer: 'Both bring 10 on average. Standard deviations: 3 and 1. South Mill never falls below 8.'
  difficulty: 3
- key: two-mills-2
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - The means are equal. What differs?
  - Mean, distances, squares, mean of the squares, root.
  - 'Smaller case: 4 and 8: mean 6, both 2 away, so the standard deviation is 2.'
  parts:
  - kind: number
    ask: Standard deviation of Hill Mill, in sacks?
    right: 1
    reply: Each is 1 away from 20.
    slips:
    - t: 20
      note: That’s the mean.
  - kind: number
    ask: Standard deviation of Lake Mill, in sacks?
    right: 6
    reply: Each is 6 away from 20.
    slips:
    - t: 36
      note: That’s the variance. Take the root.
    - t: 20
      note: That’s the mean.
  - kind: choice
    ask: Which mill does the baker take?
    right:
    - Hill Mill
    wrong:
    - t: Lake Mill
      note: Some days it brings fewer than 15.
    - t: Either, they bring the same
      note: On average. But look at single deliveries.
    reply: Same mean, calmer days.
  prompt: 'Sacks of flour per delivery. Hill Mill: 19, 21, 21, 19. Lake Mill: 14, 26, 26, 14. With fewer than 15,
    the baker can’t bake.'
  reference_answer: 'Both bring 20 on average. Standard deviations: 1 and 6. Hill Mill never falls below 15.'
  difficulty: 3
  case_of: two-mills
- key: two-mills-3
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - The means are equal. What differs?
  - Mean, distances, squares, mean of the squares, root.
  - 'Smaller case: 4 and 8: mean 6, both 2 away, so the standard deviation is 2.'
  parts:
  - kind: number
    ask: Standard deviation of Old Mill, in sacks?
    right: 6
    reply: Each is 6 away from 8.
    slips:
    - t: 36
      note: That’s the variance. Take the root.
    - t: 8
      note: That’s the mean.
  - kind: number
    ask: Standard deviation of New Mill, in sacks?
    right: 2
    reply: Each is 2 away from 8.
    slips:
    - t: 4
      note: That’s the variance. Take the root.
    - t: 8
      note: That’s the mean.
  - kind: choice
    ask: Which mill does the baker take?
    right:
    - New Mill
    wrong:
    - t: Old Mill
      note: Some days it brings fewer than 5.
    - t: Either, they bring the same
      note: On average. But look at single deliveries.
    reply: Same mean, calmer days.
  prompt: 'Sacks of flour per delivery. Old Mill: 2, 14, 14, 2. New Mill: 6, 10, 10, 6. With fewer than 5, the baker
    can’t bake.'
  reference_answer: 'Both bring 8 on average. Standard deviations: 6 and 2. New Mill never falls below 5.'
  difficulty: 3
  case_of: two-mills
- key: dearer-cakes
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - How far is each price from the mean, before and after?
  - Move everything together, and the distances stay.
  - 'Smaller case: \$1 and \$3 are 1 away from 2. Plus \$5: \$6 and \$8 are 1 away from 7.'
  parts:
  - kind: number
    ask: The new mean price, in $?
    right: 9
    reply: 6 + 3 = 9.
    slips:
    - t: 6
      note: That was the old one.
    - t: 3
      note: That’s how far it moved.
  - kind: number
    ask: The new standard deviation, in $?
    right: 2
    reply: Every price is still 2 away from the mean.
    slips:
    - t: 5
      note: Does any price move further from the mean?
    - t: 4
      note: That’s the variance.
  - kind: choice
    ask: The baker could also double every price. What would that do to the spread?
    right:
    - It would double
    wrong:
    - t: It would stay
      note: 'Try two prices: \$2 and \$6 become \$4 and \$12.'
    - t: It would be four times as large
      note: The variance would. The standard deviation is its root.
    reply: Distances double with the prices.
  prompt: Cakes cost \$4, \$8, \$4, \$8. Flour gets dearer, so every cake goes up by \$3.
  reference_answer: The mean goes from \$6 to \$9. Every distance from it stays, so the standard deviation is still
    \$2.
  difficulty: 3
- key: dearer-cakes-2
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - How far is each price from the mean, before and after?
  - Move everything together, and the distances stay.
  - 'Smaller case: \$1 and \$3 are 1 away from 2. Plus \$5: \$6 and \$8 are 1 away from 7.'
  parts:
  - kind: number
    ask: The new mean price, in $?
    right: 15
    reply: 13 + 2 = 15.
    slips:
    - t: 13
      note: That was the old one.
    - t: 2
      note: That’s how far it moved.
  - kind: number
    ask: The new standard deviation, in $?
    right: 3
    reply: Every price is still 3 away from the mean.
    slips:
    - t: 5
      note: Does any price move further from the mean?
    - t: 9
      note: That’s the variance.
  - kind: choice
    ask: The baker could also double every price. What would that do to the spread?
    right:
    - It would double
    wrong:
    - t: It would stay
      note: 'Try two prices: \$2 and \$6 become \$4 and \$12.'
    - t: It would be four times as large
      note: The variance would. The standard deviation is its root.
    reply: Distances double with the prices.
  prompt: Cakes cost \$10, \$16, \$16, \$10. Flour gets dearer, so every cake goes up by \$2.
  reference_answer: The mean goes from \$13 to \$15. Every distance from it stays, so the standard deviation is
    still \$3.
  difficulty: 3
  case_of: dearer-cakes
- key: dearer-cakes-3
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - How far is each price from the mean, before and after?
  - Move everything together, and the distances stay.
  - 'Smaller case: \$1 and \$3 are 1 away from 2. Plus \$5: \$6 and \$8 are 1 away from 7.'
  parts:
  - kind: number
    ask: The new mean price, in $?
    right: 11
    reply: 10 + 1 = 11.
    slips:
    - t: 10
      note: That was the old one.
    - t: 1
      note: That’s how far it moved.
  - kind: number
    ask: The new standard deviation, in $?
    right: 5
    reply: Every price is still 5 away from the mean.
    slips:
    - t: 6
      note: Does any price move further from the mean?
    - t: 25
      note: That’s the variance.
  - kind: choice
    ask: The baker could also double every price. What would that do to the spread?
    right:
    - It would double
    wrong:
    - t: It would stay
      note: 'Try two prices: \$2 and \$6 become \$4 and \$12.'
    - t: It would be four times as large
      note: The variance would. The standard deviation is its root.
    reply: Distances double with the prices.
  prompt: Cakes cost \$5, \$15, \$15, \$5. Flour gets dearer, so every cake goes up by \$1.
  reference_answer: The mean goes from \$10 to \$11. Every distance from it stays, so the standard deviation is
    still \$5.
  difficulty: 3
  case_of: dearer-cakes
- key: the-sign-at-the-door
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - Count places in the line.
  - 'Nine of ten at most: the 9th. Usual: the middle. The mean needs the sum.'
  - 'Smaller case: 1, 1, 1, 1, 6. 4 of 5 wait at most 1, and the mean is 2.'
  parts:
  - kind: number
    ask: Which number belongs on the sign?
    right: 9
    reply: 9 of 10 waited 9 minutes or less.
    slips:
    - t: 6
      note: That’s the mean. How many waited longer than that?
    - t: 3
      note: Half waited longer than that.
    - t: 30
      note: All ten waited at most that long.
  - kind: number
    ask: How many of the ten waited longer than the mean?
    right: 2
    reply: The mean is 6.
    slips:
    - t: 5
      note: Half are above the median. The mean is 6.
  - kind: choice
    ask: 'A customer asks: “What’s usual here?” What do you say?'
    right:
    - About 3 minutes
    wrong:
    - t: About 6 minutes
      note: Hardly anybody waits that long. Two long waits pull the mean up.
    - t: About 30 minutes
      note: That’s the longest wait of all.
    reply: “Usual” is the middle.
  prompt: 'Ten customers waited, sorted: 1, 1, 2, 2, 3, 3, 4, 5, 9, 30 minutes. The baker wants to put up a sign:
    “9 of 10 wait at most … minutes.”'
  reference_answer: The 9th of ten is 9. The mean is 6, and the median 3.
  difficulty: 3
- key: the-sign-at-the-door-2
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - Count places in the line.
  - 'Nine of ten at most: the 9th. Usual: the middle. The mean needs the sum.'
  - 'Smaller case: 1, 1, 1, 1, 6. 4 of 5 wait at most 1, and the mean is 2.'
  parts:
  - kind: number
    ask: Which number belongs on the sign?
    right: 12
    reply: 9 of 10 waited 12 minutes or less.
    slips:
    - t: 8
      note: That’s the mean. How many waited longer than that?
    - t: 4
      note: Half waited longer than that.
    - t: 40
      note: All ten waited at most that long.
  - kind: number
    ask: How many of the ten waited longer than the mean?
    right: 2
    reply: The mean is 8.
    slips:
    - t: 5
      note: Half are above the median. The mean is 8.
  - kind: choice
    ask: 'A customer asks: “What’s usual here?” What do you say?'
    right:
    - About 4 minutes
    wrong:
    - t: About 8 minutes
      note: Hardly anybody waits that long. Two long waits pull the mean up.
    - t: About 40 minutes
      note: That’s the longest wait of all.
    reply: “Usual” is the middle.
  prompt: 'Ten customers waited, sorted: 2, 2, 2, 3, 3, 5, 5, 6, 12, 40 minutes. The baker wants to put up a sign:
    “9 of 10 wait at most … minutes.”'
  reference_answer: The 9th of ten is 12. The mean is 8, and the median 4.
  difficulty: 3
  case_of: the-sign-at-the-door
- key: the-sign-at-the-door-3
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - Count places in the line.
  - 'Nine of ten at most: the 9th. Usual: the middle. The mean needs the sum.'
  - 'Smaller case: 1, 1, 1, 1, 6. 4 of 5 wait at most 1, and the mean is 2.'
  parts:
  - kind: number
    ask: Which number belongs on the sign?
    right: 12
    reply: 9 of 10 waited 12 minutes or less.
    slips:
    - t: 9
      note: That’s the mean. How many waited longer than that?
    - t: 4
      note: Half waited longer than that.
    - t: 50
      note: All ten waited at most that long.
  - kind: number
    ask: How many of the ten waited longer than the mean?
    right: 2
    reply: The mean is 9.
    slips:
    - t: 5
      note: Half are above the median. The mean is 9.
  - kind: choice
    ask: 'A customer asks: “What’s usual here?” What do you say?'
    right:
    - About 4 minutes
    wrong:
    - t: About 9 minutes
      note: Hardly anybody waits that long. Two long waits pull the mean up.
    - t: About 50 minutes
      note: That’s the longest wait of all.
    reply: “Usual” is the middle.
  prompt: 'Ten customers waited, sorted: 1, 2, 2, 4, 4, 4, 5, 6, 12, 50 minutes. The baker wants to put up a sign:
    “9 of 10 wait at most … minutes.”'
  reference_answer: The 9th of ten is 12. The mean is 9, and the median 4.
  difficulty: 3
  case_of: the-sign-at-the-door
- key: one-typing-error
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - One number is far too large. Who notices?
  - The mean shares out everything. The median only counts places.
  - 'Smaller case: 1, 2, 3 becomes 1, 2, 30. The mean goes from 2 to 11, and the median stays 2.'
  parts:
  - kind: number
    ask: The mean with the typing error?
    right: 130
    reply: 650 ÷ 5 = 130.
    slips:
    - t: 30
      note: That’s the mean without it.
  - kind: number
    ask: The median with the typing error?
    right: 30
    reply: 'Still the one in the middle: 30.'
    slips:
    - t: 130
      note: That’s the mean. Count places.
    - t: 40
      note: That’s not the middle one.
  - kind: choice
    ask: The baker wants to know how much flour a week of such hours needs. Which number?
    right:
    - The mean, with the error corrected
    wrong:
    - t: The median, since errors don’t move it
      note: For a total you need the mean.
    - t: The mean as it stands
      note: It’s far too high. One number is wrong.
    reply: The median warns you. The corrected mean gives you the total.
  prompt: 'Rolls sold per hour: 10, 20, 30, 40, 50. Somebody types 550 instead of 50.'
  reference_answer: The mean jumps from 30 to 130. The median stays 30.
  difficulty: 3
- key: one-typing-error-2
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - One number is far too large. Who notices?
  - The mean shares out everything. The median only counts places.
  - 'Smaller case: 1, 2, 3 becomes 1, 2, 30. The mean goes from 2 to 11, and the median stays 2.'
  parts:
  - kind: number
    ask: The mean with the typing error?
    right: 60
    reply: 300 ÷ 5 = 60.
    slips:
    - t: 20
      note: That’s the mean without it.
  - kind: number
    ask: The median with the typing error?
    right: 20
    reply: 'Still the one in the middle: 20.'
    slips:
    - t: 60
      note: That’s the mean. Count places.
    - t: 25
      note: That’s not the middle one.
  - kind: choice
    ask: The baker wants to know how much flour a week of such hours needs. Which number?
    right:
    - The mean, with the error corrected
    wrong:
    - t: The median, since errors don’t move it
      note: For a total you need the mean.
    - t: The mean as it stands
      note: It’s far too high. One number is wrong.
    reply: The median warns you. The corrected mean gives you the total.
  prompt: 'Rolls sold per hour: 8, 12, 20, 25, 35. Somebody types 235 instead of 35.'
  reference_answer: The mean jumps from 20 to 60. The median stays 20.
  difficulty: 3
  case_of: one-typing-error
- key: one-typing-error-3
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - One number is far too large. Who notices?
  - The mean shares out everything. The median only counts places.
  - 'Smaller case: 1, 2, 3 becomes 1, 2, 30. The mean goes from 2 to 11, and the median stays 2.'
  parts:
  - kind: number
    ask: The mean with the typing error?
    right: 80
    reply: 400 ÷ 5 = 80.
    slips:
    - t: 20
      note: That’s the mean without it.
  - kind: number
    ask: The median with the typing error?
    right: 15
    reply: 'Still the one in the middle: 15.'
    slips:
    - t: 80
      note: That’s the mean. Count places.
    - t: 20
      note: That’s not the middle one.
  - kind: choice
    ask: The baker wants to know how much flour a week of such hours needs. Which number?
    right:
    - The mean, with the error corrected
    wrong:
    - t: The median, since errors don’t move it
      note: For a total you need the mean.
    - t: The mean as it stands
      note: It’s far too high. One number is wrong.
    reply: The median warns you. The corrected mean gives you the total.
  prompt: 'Rolls sold per hour: 5, 10, 15, 20, 50. Somebody types 350 instead of 50.'
  reference_answer: The mean jumps from 20 to 80. The median stays 15.
  difficulty: 3
  case_of: one-typing-error
- key: full-shelves-angry-guests
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - rolls left   5 a day
  - Mon to Sat   sold out at 11:00
  - Sunday       35 rolls left
  - price        unchanged
  solved:
  - The average is true. So what can it hide?
  - Look for the line that shows a group or a tail, not one more average.
  - 'Smaller case: 0, 0 and 9 coins: 3 on average, and two pockets are empty.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Too few on six days, too many on one
    wrong:
    - t: There are too few rolls on every day of the week
      note: On Sunday, 35 are left.
    - t: The rolls got too dear
      note: The price hasn’t changed.
    reply: One average, two troubles.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line shows that not all days are alike?
    reply: On Sunday, the shelves are full.
    isLog: true
  - kind: number
    ask: 35 left on Sunday and 0 on the six other days. How many is that per day on average?
    right: 5
    reply: 35 ÷ 7 = 5, and no day looks like that.
    slips:
    - t: 35
      note: That’s Sunday alone. Share it out over 7 days.
    - t: 6
      note: That’s the number of days without any.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Sundays bring as many complaints
    wrong:
    - t: The average drops to 4
      note: It says nothing about single days.
    - t: More guests come to the bakery next week
      note: That doesn’t say when rolls are missing.
    reply: Then it isn’t the empty shelves.
  prompt: The bakery throws away only 5 rolls a day on average, and sells out by noon. So why do guests complain?
  reference_answer: 35 ÷ 7 = 5. Bake less for Sunday and more for the rest of the week.
  difficulty: 4
- key: full-shelves-angry-guests-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - average    4 stars
  - ratings    100
  - 1 star     10 ratings
  - new oven   since May
  solved:
  - The average is true. So what can it hide?
  - Look for the line that shows a group or a tail, not one more average.
  - 'Smaller case: ten apples, one rotten. “90% good” doesn’t help whoever bites into it.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A few loaves are very bad
    wrong:
    - t: All the bread is a little worse than before
      note: Then you’d see many 3s, not ten 1s.
    - t: Guests are too strict
      note: The average is 4 stars.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line shows the worst cases?
    reply: 10 of 100 gave 1 star.
    isLog: true
  - kind: number
    ask: The other 90 ratings add up to 390 stars. What’s the average of all 100?
    right: 4
    reply: (390 + 10) ÷ 100 = 4.
    slips:
    - t: 3.9
      note: 'The ten 1s count as well: 10 more stars.'
    - t: 1
      note: That’s the worst one.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Those 10 never bought bread
    wrong:
    - t: The average climbs to 4.2
      note: Good loaves can still hide bad ones.
    - t: There are more than 100 ratings
      note: More ratings don’t tell you what went wrong.
    reply: Then the loaves aren’t the reason.
  prompt: Guests rate the new bread from 1 to 5 stars. The baker is happy with a 4, but the trash can by the door
    is full of bitten loaves.
  reference_answer: 400 stars over 100 ratings is 4. The ten bad loaves only show if you look at the worst ratings.
  difficulty: 4
  case_of: full-shelves-angry-guests
- key: full-shelves-angry-guests-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - average     20 minutes
  - promised    20 minutes
  - before 7:00 5 minutes
  - at 8:00     50 minutes
  - café opens  at 8:30
  solved:
  - The average is true. So what can it hide?
  - Look for the line that shows a group or a tail, not one more average.
  - 'Smaller case: a bus that’s early four times and an hour late on the day of your exam.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The 8:00 deliveries are slow
    wrong:
    - t: All deliveries are a little late
      note: On average they’re on time.
    - t: The café is too far away
      note: It’s next door.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Which line is about the time the café needs its bread?
    reply: 50 minutes, just when it matters.
    isLog: true
  - kind: number
    ask: Twice as many go out before 7:00 as at 8:00. Two take 5 minutes, one takes 50. The average, in minutes?
    right: 20
    reply: (5 + 5 + 50) ÷ 3 = 20. Right, and no help to the café.
    slips:
    - t: 27.5
      note: That counts both times equally. There are two early ones for each late one.
    - t: 60
      note: That’s the sum of the three.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The café’s bread was on time
    wrong:
    - t: The average goes down to 15
      note: Early ones could do that alone.
    - t: Another café orders as well
      note: That doesn’t say why this one left.
    reply: Then it left for another reason.
  prompt: Deliveries take 20 minutes on average, as promised. The café next door has canceled.
  reference_answer: The average is right, and the café gets its bread at 8:50. Look at the time that matters to
    the customer.
  difficulty: 4
  case_of: full-shelves-angry-guests
- key: bakery-variable-1
  concept: random-variable
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 65
  tolerance: 0
  unit: '%'
  prompt: Guests buy 1, 2 or 3 rolls. 1 has a chance of 35%, 2 has 45%. What’s the chance of 2 or more, in %?
  reference_answer: 'Everything but 1: 100 − 35 = 65.'
  difficulty: 2
- key: bakery-variable-2
  concept: random-variable
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Can be true:
    - '0: 25%, 1: 75%'
    Can’t be true:
    - '0: 50%, 1: 40%, 2: 20%'
    - '0: 120%, 1: −20%'
  replies:
  - piece: '0: 50%, 1: 40%, 2: 20%'
    note: That’s 110%.
  prompt: Chances for the number of cakes sold in an hour. Which lists can be true?
  reference_answer: Each chance from 0% to 100%, and together 100%.
  difficulty: 3
- key: bakery-expected-1
  concept: expected-value
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 18
  tolerance: 0
  unit: $
  prompt: A cake sells for \$30 on 40% of days and for \$10 on all others. What does it bring on average, in \$?
  reference_answer: 0.4 × 30 = 12 and 0.6 × 10 = 6. Together $18.
  difficulty: 2
- key: bakery-expected-2
  concept: expected-value
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: One fire would end the bakery for good
    correct: true
  - text: It pays more than it costs on average
    note: \$100,000 ÷ 1,000 is \$100 a year, for \$500.
  - text: Fires are common in bakeries
    note: The offer says once in 1,000 years.
  prompt: 'An offer: pay \$500 a year, and if the bakery burns down, you get \$100,000. That happens once in 1,000
    years. The fire would ruin the baker. Why might the baker still pay?'
  reference_answer: On average it returns \$100 a year for \$500. But one fire would end everything.
  difficulty: 3
- key: bakery-adds-1
  concept: adding-averages
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1
  tolerance: 0
  unit: guests
  prompt: Ten guests leave their umbrellas by the door. In the rush, each grabs one at random. How many get their
    own on average?
  reference_answer: Ten guests, each with a chance of 1 in 10.
  difficulty: 2
- key: bakery-adds-2
  concept: adding-averages
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  options:
  - text: $350
    correct: true
  - text: Less than $350, because of the rain
    note: Both averages include the rainy days already.
  - text: You can’t know without the weather
    note: You’d need it for a single day, not for the average.
  prompt: Rolls bring \$200 a day on average, coffee \$150. On rainy days both drop. What do they bring together
    on average?
  reference_answer: Averages add up, linked or not.
  difficulty: 3
- key: bakery-spread-1
  concept: standard-deviation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 10
  tolerance: 0
  unit: ''
  prompt: A recipe wants the oven at 200 degrees, give or take 5. Yours swings between 190 and 210, half the time
    each. What’s the standard deviation, in degrees?
  reference_answer: The mean is 200, and both are 10 away. Twice what the recipe allows.
  difficulty: 2
- key: bakery-spread-2
  concept: standard-deviation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How much the weights vary
    correct: true
  - text: How many loaves each one bakes
    note: That doesn’t say how light a single loaf can be.
  - text: The average of both bakers together
    note: It’s 500. That you know.
  prompt: Two bakers’ loaves weigh 500 grams on average. By law, no loaf may weigh less than 480. What do you need
    to know?
  reference_answer: How far single loaves stray from 500 grams.
  difficulty: 3
- key: bakery-percentile-1
  concept: percentiles
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: $
  prompt: Nine guests paid 2, 2, 3, 3, 4, 5, 6, 8 and 48 dollars. What’s the median, in $?
  reference_answer: The 5th of nine is 4. The mean is 9.
  difficulty: 2
- key: bakery-percentile-2
  concept: percentiles
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Mean:
    - Flour for a whole year of cakes
    Median:
    - What a guest in the middle spends
    90th percentile:
    - A wait that 9 of 10 stay under
  replies:
  - piece: Flour for a whole year of cakes
    note: 'For a total: the mean, times the number of cakes.'
  prompt: Which number does the baker need?
  reference_answer: Totals need the mean, the middle is the median, and promises for most need a high percentile.
  difficulty: 3
- key: bakery-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - Guess what the average could hide
  - Look at each kind of cake alone
  - Stop baking the one that loses money
  - Check next month’s money again
  prompt: “Our cakes sell well on average, but the baker is broke.” Put your steps in order.
  reference_answer: Claim, evidence, fix, test.
  difficulty: 2
- key: bakery-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: An average can describe nobody
    correct: true
  - text: The ages were added up wrongly
    note: Children of 5 and grandparents of 65 do give 35.
  - text: There are too few guests for an average
    note: You can take the average of any number of guests.
  prompt: “Our guests are 35 years old on average, so let’s play music for 35-year-olds.” In the room you see children
    and their grandparents. What went wrong?
  reference_answer: The average falls between two groups, and nobody is there.
  difficulty: 3
---

## Open at six {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: random-variable -->
<!-- short -->

Eight new problems from a bakery, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back with new numbers.

<!-- task: cakes-left-over -->

<!-- task: one-more-loaf -->

<!-- task: two-ovens -->

<!-- task: two-mills -->

<!-- task: dearer-cakes -->

<!-- task: the-sign-at-the-door -->

<!-- task: one-typing-error -->

<!-- task: full-shelves-angry-guests -->

### Unit done
You chose a mill, wrote a sign and found out what an average hides.

Next puzzle: ten coins show five heads **on average**. How often do they show exactly five?

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Random variable:** a number that luck picks. List its values and their chances. All together, that’s 100%.
- **Expected value:** weigh each value by its chance, and add up. It comes true over many rounds, not in one.
- **Averages add up**, linked or not. “At least one” and products don’t work that way.
- **Variance:** the mean of the squared distances from the mean. Its root is the **standard deviation**, in the usual unit.
- **Median and percentiles** count places in the sorted list. A few huge values don’t move them.
- **Mean for totals, median for the middle, a high percentile for how bad it gets.**
- **If the average looks fine and people complain,** look for the group or the tail that it hides.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Descriptive statistics](https://openstax.org/books/introductory-statistics-2e/pages/2-introduction) in Introductory Statistics 2e by OpenStax, a free textbook with many more problems.
