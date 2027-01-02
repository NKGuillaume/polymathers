---
slug: variance
title: Variance
objectives:
- Work out the spread of a few numbers by hand
- Choose by spread when two averages are equal
concepts:
- standard-deviation
exercises:
- key: spread-by-hand
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First the mean. Then: how far is each number from it?'
  - Square the distances, so that up and down can’t cancel. Take their mean, then the root.
  - 'Smaller case: 1 and 5. Mean 3, distances 2 and 2, squares 4 and 4. Variance 4, standard deviation 2.'
  parts:
  - kind: number
    ask: The mean, in cups?
    right: 4
    reply: 16 ÷ 4 = 4.
    slips:
    - t: 16
      note: That’s the sum. Share it out.
  - kind: number
    ask: 'The variance: square each distance from the mean, then take the mean of these squares.'
    right: 4
    reply: (4 + 4 + 4 + 4) ÷ 4 = 4.
    slips:
    - t: 16
      note: That’s the sum of the squares. Divide by 4.
    - t: 0
      note: Distances below the mean count as well. Square them first.
    - t: 2
      note: That’s the mean distance. Square each one first.
  - kind: number
    ask: 'The standard deviation: the root of that, in cups?'
    right: 2
    reply: 2 × 2 = 4.
    slips:
    - t: 4
      note: That’s the variance. Which number times itself gives it?
  prompt: 'Cups of water on four days: 2, 6, 2, 6 cups.'
  reference_answer: 'Mean 4. Squared distances: 4, 4, 4, 4. Their mean is 4, and its root is 2 cups.'
  difficulty: 2
- key: spread-by-hand-2
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First the mean. Then: how far is each number from it?'
  - Square the distances, so that up and down can’t cancel. Take their mean, then the root.
  - 'Smaller case: 1 and 5. Mean 3, distances 2 and 2, squares 4 and 4. Variance 4, standard deviation 2.'
  parts:
  - kind: number
    ask: The mean, in minutes?
    right: 4
    reply: 16 ÷ 4 = 4.
    slips:
    - t: 16
      note: That’s the sum. Share it out.
  - kind: number
    ask: 'The variance: square each distance from the mean, then take the mean of these squares.'
    right: 9
    reply: (9 + 9 + 9 + 9) ÷ 4 = 9.
    slips:
    - t: 36
      note: That’s the sum of the squares. Divide by 4.
    - t: 0
      note: Distances below the mean count as well. Square them first.
    - t: 3
      note: That’s the mean distance. Square each one first.
  - kind: number
    ask: 'The standard deviation: the root of that, in minutes?'
    right: 3
    reply: 3 × 3 = 9.
    slips:
    - t: 9
      note: That’s the variance. Which number times itself gives it?
    - t: 4.5
      note: Half isn’t the root.
  prompt: 'Minutes you waited on four days: 1, 7, 1, 7 minutes.'
  reference_answer: 'Mean 4. Squared distances: 9, 9, 9, 9. Their mean is 9, and its root is 3 minutes.'
  difficulty: 2
  case_of: spread-by-hand
- key: spread-by-hand-3
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First the mean. Then: how far is each number from it?'
  - Square the distances, so that up and down can’t cancel. Take their mean, then the root.
  - 'Smaller case: 1 and 5. Mean 3, distances 2 and 2, squares 4 and 4. Variance 4, standard deviation 2.'
  parts:
  - kind: number
    ask: The mean, in plants?
    right: 10
    reply: 40 ÷ 4 = 10.
    slips:
    - t: 40
      note: That’s the sum. Share it out.
  - kind: number
    ask: 'The variance: square each distance from the mean, then take the mean of these squares.'
    right: 25
    reply: (25 + 25 + 25 + 25) ÷ 4 = 25.
    slips:
    - t: 100
      note: That’s the sum of the squares. Divide by 4.
    - t: 0
      note: Distances below the mean count as well. Square them first.
    - t: 5
      note: That’s the mean distance. Square each one first.
  - kind: number
    ask: 'The standard deviation: the root of that, in plants?'
    right: 5
    reply: 5 × 5 = 25.
    slips:
    - t: 25
      note: That’s the variance. Which number times itself gives it?
    - t: 12.5
      note: Half isn’t the root.
  prompt: 'Plants sold on four days: 5, 15, 5, 15 plants.'
  reference_answer: 'Mean 10. Squared distances: 25, 25, 25, 25. Their mean is 25, and its root is 5 plants.'
  difficulty: 2
  case_of: spread-by-hand
- key: same-mean-other-days
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - The means are equal, so they can’t decide.
  - 'What does the harm: the mean, or one bad day?'
  - 'Smaller case: lunch at 12 and 12, or at 9 and 15. Both are 12 on average, and one of them leaves you hungry.'
  parts:
  - kind: number
    ask: The mean of Pump A?
    right: 5
    reply: 20 ÷ 4 = 5. pump B has the same.
    slips:
    - t: 20
      note: That’s the sum.
  - kind: number
    ask: On how many days is Pump A above 7?
    right: 2
    reply: 9, 8.
    slips:
    - t: 0
      note: Look at the single days, not at the mean.
    - t: 4
      note: Not every day.
  - kind: choice
    ask: Which one do you take?
    right:
    - pump B
    wrong:
    - t: Pump A
      note: It drowns the fern on two days of four.
    - t: Either, the means are equal
      note: The mean isn’t what does the harm. Single days are.
    reply: Same mean, much smaller spread.
  prompt: 'Two pumps water a fern that drowns above 7 cups. Pump A: 1, 9, 2, 8. pump B: 4, 6, 5, 5 cups.'
  reference_answer: Both have a mean of 5. But Pump A goes above 7 on 2 of 4 days. pump B never does.
  difficulty: 2
- key: same-mean-other-days-2
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - The means are equal, so they can’t decide.
  - 'What does the harm: the mean, or one bad day?'
  - 'Smaller case: lunch at 12 and 12, or at 9 and 15. Both are 12 on average, and one of them leaves you hungry.'
  parts:
  - kind: number
    ask: The mean of The red bus?
    right: 15
    reply: 60 ÷ 4 = 15. the blue bus has the same.
    slips:
    - t: 60
      note: That’s the sum.
  - kind: number
    ask: On how many days is the blue bus above 20?
    right: 2
    reply: 25, 22.
    slips:
    - t: 0
      note: Look at the single days, not at the mean.
    - t: 4
      note: Not every day.
  - kind: choice
    ask: Which one do you take?
    right:
    - The red bus
    wrong:
    - t: the blue bus
      note: On two days of four you miss the train.
    - t: Either, the means are equal
      note: The mean isn’t what does the harm. Single days are.
    reply: Same mean, much smaller spread.
  prompt: 'Two buses take you to the train, which leaves after 20 minutes. The red bus: 14, 16, 15, 15. the blue
    bus: 5, 25, 8, 22 minutes.'
  reference_answer: Both have a mean of 15. But the blue bus goes above 20 on 2 of 4 days. The red bus never does.
  difficulty: 2
  case_of: same-mean-other-days
- key: same-mean-other-days-3
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  solved:
  - The means are equal, so they can’t decide.
  - 'What does the harm: the mean, or one bad day?'
  - 'Smaller case: lunch at 12 and 12, or at 9 and 15. Both are 12 on average, and one of them leaves you hungry.'
  parts:
  - kind: number
    ask: The mean of Baker A?
    right: 50
    reply: 150 ÷ 3 = 50. baker B has the same.
    slips:
    - t: 150
      note: That’s the sum.
  - kind: number
    ask: On how many days is Baker A above 60?
    right: 1
    reply: '80.'
    slips:
    - t: 0
      note: Look at the single days, not at the mean.
    - t: 3
      note: Not every day.
  - kind: choice
    ask: Which one do you take?
    right:
    - baker B
    wrong:
    - t: Baker A
      note: On one day of three, 20 rolls land in the bin.
    - t: Either, the means are equal
      note: The mean isn’t what does the harm. Single days are.
    reply: Same mean, much smaller spread.
  prompt: 'Two bakers deliver rolls. Anything above 60 is thrown away. Baker A: 20, 80, 50. baker B: 45, 55, 50
    rolls.'
  reference_answer: Both have a mean of 50. But Baker A goes above 60 on 1 of 3 days. baker B never does.
  difficulty: 2
  case_of: same-mean-other-days
- key: grow-stay-shrink
  concept: standard-deviation
  kind: check
  dimension: application
  format: sort
  groups:
    Grows:
    - Double every number
    Stays:
    - Add 10 to every number
    Shrinks:
    - Change 4 to 5 and 8 to 7
  replies:
  - piece: Add 10 to every number
    note: The mean moves along, so every distance stays.
  - piece: Double every number
    note: 2, 0 and 2 away become 4, 0 and 4.
  prompt: The numbers are 4, 6, 8. What happens to their spread?
  reference_answer: Spread is about distances from the mean. Move everything together, and no distance changes.
  difficulty: 2
- key: grow-stay-shrink-2
  concept: standard-deviation
  kind: check
  dimension: application
  format: sort
  groups:
    Grows:
    - Change 30 to 60
    Stays:
    - Take 5 off every number
    Shrinks:
    - Halve every number
  replies:
  - piece: Halve every number
    note: The distances are halved, too.
  - piece: Take 5 off every number
    note: Everything slides together.
  prompt: The numbers are 10, 20, 30. What happens to their spread?
  reference_answer: Spread is about distances from the mean. Move everything together, and no distance changes.
  difficulty: 2
  case_of: grow-stay-shrink
- key: grow-stay-shrink-3
  concept: standard-deviation
  kind: check
  dimension: application
  format: sort
  groups:
    Grows:
    - Change 3 to 1 and 9 to 11
    Stays:
    - Write every number twice
    Shrinks:
    - Change every number to 6
  replies:
  - piece: Write every number twice
    note: The same distances, each twice as often. Their mean stays.
  - piece: Change every number to 6
    note: 'No distance at all: the spread is 0.'
  prompt: The numbers are 3, 5, 7, 9. What happens to their spread?
  reference_answer: Spread is about distances from the mean. Move everything together, and no distance changes.
  difficulty: 2
  case_of: grow-stay-shrink
- key: the-spread-that-is-always-zero
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  code:
  - data = [2, 4, 9]
  - mean = sum(data) / 3
  - gaps = [x - mean for x in data]
  - 'print(sum(gaps) / 3)   # 0.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 3 and 5. Mean 4, distances −1 and 1: together 0. Squares 1 and 1, so the variance is 1, and the
    root is 1.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: −3, −1 and 4. What do they add up to?
    reply: 'The distances cancel: −3 − 1 + 4 = 0.'
  - kind: fix
    ask: Fix it.
    text: gaps = [{{(x - mean)**2}} for x in data]
    tiles:
    - t: (x + mean)**2
      note: A distance is a difference.
    - t: x**2
      note: Those are squares of the numbers, not of the distances.
    reply: 9, 1 and 16 can’t cancel.
    typed:
    - gaps = [(mean - x)**2 for x in data]
    - gaps = [(x - mean)*(x - mean) for x in data]
    slips:
    - t: gaps = [mean - x for x in data]
      note: Turned around, they still cancel.
  - kind: choice
    ask: Why is it 0 for any numbers?
    right:
    - Gaps above and below the mean cancel
    wrong:
    - t: The numbers are too close to one another
      note: Try 1 and 1,000. Still 0.
    - t: Dividing by 3 makes it small
      note: 0 is 0 before you divide.
    reply: So you need squares, which are never below zero.
  prompt: The code should print the variance of 2, 4 and 9. It says 0, whatever numbers you put in.
  reference_answer: 'Distances from the mean always add up to 0. Square them first: 9 + 1 + 16 = 26, and 26 ÷ 3
    ≈ 8.67.'
  difficulty: 2
- key: the-spread-that-is-always-zero-2
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  code:
  - data = [1, 3, 5]
  - mean = sum(data) / 3
  - sq = [(x - mean)**2 for x in data]
  - spread = sum(sq) / 3
  - 'print(round(spread, 2))   # 2.67'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 3 and 5. Mean 4, distances −1 and 1: together 0. Squares 1 and 1, so the variance is 1, and the
    root is 1.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: No wait is further than 2 minutes from the mean. Can 2.67 be a typical distance?
    reply: Line 4 stops at the variance.
  - kind: fix
    ask: Fix it.
    text: spread = (sum(sq) / 3) ** {{0.5}}
    tiles:
    - t: '2'
      note: That squares it again. You want the way back.
    - t: '1'
      note: To the power of 1 changes nothing.
    reply: The root of 2.67 is about 1.63.
    typed:
    - spread = (sum(sq) / 3)**(1/2)
    slips:
    - t: spread = sum(sq) / 3 / 2
      note: Half isn’t the root.
  - kind: choice
    ask: What is 2.67 measured in?
    right:
    - Square minutes
    wrong:
    - t: Minutes
      note: Then it would be a distance. The largest one is 2.
    - t: Nothing, it’s only a number
      note: You squared minutes, so the unit got squared, too.
    reply: That’s why you take the root at the end.
  prompt: Waits of 1, 3 and 5 minutes. The code prints a standard deviation of 2.67 minutes. It should be about
    1.63.
  reference_answer: 2.67 is the variance, in square minutes. The root, 1.63 minutes, is the standard deviation.
  difficulty: 2
  case_of: the-spread-that-is-always-zero
- key: the-spread-that-is-always-zero-3
  concept: standard-deviation
  kind: check
  dimension: application
  format: steps
  code:
  - cups = [5, 5, 5]
  - mean = sum(cups) / 3
  - sq = [(x - mean)**2 for x in cups]
  - 'print(sum(sq) / 3)   # 0.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 3 and 5. Mean 4, distances −1 and 1: together 0. Squares 1 and 1, so the variance is 1, and the
    root is 1.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - No day differs from the mean
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The distances cancel out
      note: Squares don’t cancel. They’re all 0 here.
    reply: 0 is the smallest spread there is, and here it’s true.
  prompt: 'Every day the pump gives exactly 5 cups. A tester says: “A spread of 0 must be a mistake!”'
  reference_answer: All numbers are equal to the mean, so every distance is 0.
  difficulty: 2
  case_of: the-spread-that-is-always-zero
- key: spread-recall-1
  concept: standard-deviation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The {{mean}} is the same, but one train may {{spread}} much more. For an exam, take the one with the {{smaller}}
    standard deviation.
  decoys:
  - total
  - cost
  - larger
  prompt: “Both trains take 30 minutes on average, so it doesn’t matter which one I take to my exam.” Finish your
    answer.
  reference_answer: Look at how far single trips stray from 30 minutes.
  difficulty: 1
- key: spread-recall-2
  concept: standard-deviation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 5
  tolerance: 0
  unit: minutes
  prompt: A list has a variance of 25 square minutes. What’s its standard deviation, in minutes?
  reference_answer: 5 × 5 = 25.
  difficulty: 1
- key: spread-apply-1
  concept: standard-deviation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3
  tolerance: 0
  unit: ''
  prompt: Two numbers, 10 and 16. What’s their standard deviation?
  reference_answer: 'Mean 13. Both are 3 away: variance 9, root 3.'
  difficulty: 2
- key: spread-apply-2
  concept: standard-deviation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: ''
  prompt: A list has a standard deviation of 4. You add 100 to every number. What’s the standard deviation now?
  reference_answer: The mean moves by 100 as well, so no distance changes.
  difficulty: 2
- key: spread-distinguish-1
  concept: standard-deviation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    No spread:
    - 10, 10, 10
    Small spread:
    - 9, 10, 11
    Large spread:
    - 0, 10, 20
  replies:
  - piece: 0, 10, 20
    note: Two of three numbers are 10 away from the mean.
  prompt: Three lists with a mean of 10. Sort them by spread.
  reference_answer: How far are the numbers from 10?
  difficulty: 3
- key: spread-transfer-1
  concept: standard-deviation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The one who always hits the same spot
    correct: true
  - text: The one whose arrows land all over
    note: There’s no single thing to change.
  - text: Neither, they’re equally good
    note: Equally far off on average. But one of them only has to aim 5 cm further right.
  prompt: Two archers each hit 5 cm from the center on average. One of them hits 5 cm to the left every single time.
    Who is easier to help?
  reference_answer: No spread means that one fix, aiming further right, cures every shot.
  difficulty: 3
- key: spread-connect-1
  concept: standard-deviation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - data = [1, 7]
  - mean = sum(data) / 2
  - sq = [abs(x - mean) for x in data]
  - print(sum(sq) / 2)
  wrong: 2
  fix: sq = [(x - mean)**2 for x in data]
  decoys:
  - sq = [x - mean for x in data]
  - sq = [x**2 for x in data]
  replies:
  - piece: sq = [x - mean for x in data]
    note: '−3 and 3 cancel: 0.'
  prompt: The code should print the variance of 1 and 7, which is 9. Fix the wrong line.
  reference_answer: The mean is 4, both are 3 away, and 3 squared is 9.
  difficulty: 3
---

## Same average, other days {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: standard-deviation -->
<!-- short -->

Sprout tests pumps that water plants while people are away.

<!-- figure: 1 -->

### Tame the pump
<!-- figure: 2 -->

### Why square?
<!-- figure: 3 -->

<!-- task: spread-by-hand -->

<!-- task: same-mean-other-days -->

## What moves the spread? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: standard-deviation -->
<!-- short -->

<!-- task: grow-stay-shrink -->

<!-- task: the-spread-that-is-always-zero -->

### One long wait
<!-- figure: 4 -->

### Tell a friend
The mean says where the numbers sit. The standard deviation says how far they usually stray. When single bad days do the harm, ask for the second one.

Next puzzle: one wait of 55 minutes pulled the mean up. Which number **doesn’t** let itself be pulled?

## Variance and standard deviation {#full-1}
<!-- locator: Full text -->

Two pumps give 5 cups a day on average. One gives 5 every day, the other 0 and 10 in turn. The mean can’t tell them apart. The spread can.

Take each number’s distance from the mean. Their plain average is always 0, because the mean sits exactly where the gaps above and below are equal. So square each distance first. The mean of the squares is the **variance**.

Squared cups are hard to picture. So take the root at the end: that’s the **standard deviation**, a typical distance from the mean, in cups.

Add the same number to everything, and the spread stays. Double everything, and it doubles.

## Where it stops working {#full-2}
<!-- locator: Full text -->

Squares make far values count a lot. One wait of 55 minutes among nine of 5 gives a mean of 10 and a standard deviation of 15, and neither describes anybody. If you see a spread that’s larger than the mean in a list of waits or prices, look for a few very large values.

You’ll also see a version that divides by one less than the number of values. It’s used when a small sample stands for a larger crowd. With many values, both give nearly the same.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Measures of spread](https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data) in Introductory Statistics 2e by OpenStax, a free textbook.
