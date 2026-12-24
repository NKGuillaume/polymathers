---
slug: describing-data
title: Describing data
objectives:
- Choose between mean and median
- Explain what a standard deviation tells you
concepts:
- mean-and-median
- standard-deviation
exercises:
- key: mean-and-median-recall-1
  concept: mean-and-median
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you find the median?
  options:
  - text: Order the values and take the middle one
    correct: true
  - text: Add the values and divide by their number
    note: That is the mean.
  - text: Take the value that appears most often
    note: That is the mode.
  reference_answer: Half of the values lie on each side.
  difficulty: 1
- key: mean-and-median-recall-2
  concept: mean-and-median
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which one does a single huge value change most?
  options:
  - text: The mean
    correct: true
  - text: The median
    note: It depends only on the order.
  - text: Both in the same way
    note: The middle hardly notices what happens at the edge.
  reference_answer: The mean uses the size of every value.
  difficulty: 1
- key: mean-and-median-apply-1
  concept: mean-and-median
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is the median of 7, 1, 9, 4, 30?
  answer: 7
  tolerance: 0
  reference_answer: 'In order: 1, 4, 7, 9, 30. The middle one is 7. The mean would be 10.2.'
  difficulty: 2
- key: standard-deviation-recall-1
  concept: standard-deviation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a small standard deviation tell you?
  options:
  - text: The values lie close to the mean
    correct: true
  - text: The mean is a small number
    note: Values near 1,000 can have a small spread.
  - text: There are only a few values
    note: The number of values does not decide it.
  reference_answer: It measures spread, not size.
  difficulty: 1
- key: standard-deviation-recall-2
  concept: standard-deviation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are the distances from the mean squared?
  options:
  - text: Otherwise they would add up to 0
    correct: true
  - text: To make the numbers easier to add
    note: Squares are no easier to add.
  - text: To give less weight to large distances
    note: Squaring gives them more weight.
  reference_answer: Those above and those below the mean cancel exactly.
  difficulty: 1
- key: standard-deviation-apply-1
  concept: standard-deviation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You add 10 to every value in a list. What happens to the standard deviation?
  options:
  - text: It stays the same
    correct: true
  - text: It grows by 10
    note: The mean does. The distances from it do not change.
  - text: It grows ten times as large
    note: This would happen if you multiplied by 10.
  reference_answer: Everything moves together, so the spread is the same.
  difficulty: 2
- key: standard-deviation-connect-1
  concept: standard-deviation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two classes have a mean of 70 points. Class A has a standard deviation of 3, class B of 20. What do you
    know?
  options:
  - text: B has more very good and very weak results
    correct: true
  - text: B is the better class
    note: The means are the same.
  - text: In A everybody has exactly 70 points
    note: Then the standard deviation would be 0.
  reference_answer: The mean hides the difference. The spread shows it.
  difficulty: 3
- key: mean-and-median-do-1
  concept: mean-and-median
  kind: check
  dimension: application
  format: sort
  prompt: Mean or median?
  groups:
    Mean:
    - You need the total cost of 200 repairs
    - You want to share a bill equally
    Median:
    - What does a typical house cost here?
    - What does an ordinary person earn?
  reference_answer: For totals take the mean. For "typical" with extreme values, take the median.
  difficulty: 2
- key: mean-and-median-do-2
  concept: mean-and-median
  kind: check
  dimension: application
  format: blanks
  prompt: The values are 3, 8, 1, 4.
  text: 'In order: 1, 3, 4, 8. The median is halfway between 3 and 4, so {{3.5}}. The sum is {{16}}, and the mean
    is {{4}}.'
  decoys:
  - '3'
  - '8'
  - '12'
  reference_answer: The 8 lies far from the others, and pulls the mean above the median.
  difficulty: 2
- key: mean-and-median-solve-3
  concept: mean-and-median
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line and fix it.
  lines:
  - The values are 9, 2, 5, 30, 4.
  - The median is 5, because it stands in the middle of the list.
  - The third one of five is the median.
  wrong: 1
  fix: In order they are 2, 4, 5, 9, 30.
  decoys:
  - The median is 10, because the sum is 50.
  - In order they are 30, 9, 5, 4, 2, 1.
  reference_answer: Order first. Here the answer happens to be 5 both ways, but the reason given was wrong.
  difficulty: 2
- key: standard-deviation-do-1
  concept: standard-deviation
  kind: check
  dimension: application
  format: order
  prompt: Put the steps for the standard deviation in order.
  items:
  - Find the mean
  - Take the distance of each value from the mean
  - Square the distances
  - Take the mean of the squares
  - Take the square root
  reference_answer: The last step brings back the original unit.
  difficulty: 2
- key: standard-deviation-do-2
  concept: standard-deviation
  kind: check
  dimension: application
  format: sort
  prompt: Compare the spread of each list with that of 4, 5, 6.
  groups:
    The same spread:
    - 14, 15, 16
    A larger spread:
    - 1, 5, 9
    - 40, 50, 60
    No spread at all:
    - 5, 5, 5
  reference_answer: Shifting keeps the spread. Stretching changes it.
  difficulty: 2
- key: standard-deviation-solve-3
  concept: standard-deviation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The values are 1, 3, 5. Find the wrong line and fix it.
  lines:
  - The mean is 3.
  - The distances are $-2$, 0 and 2.
  - The mean distance is 0, so there is no spread.
  - The square root of this is about 1.63.
  wrong: 2
  fix: The mean of the squares is $\frac{8}{3}$.
  decoys:
  - The mean of the squares is $\frac{4}{3}$.
  - The mean distance is 2, so the spread is 2.
  reference_answer: Distances always cancel. Squaring them first prevents this.
  difficulty: 2
- key: mean-and-median-distinguish-1
  concept: mean-and-median
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The values are 1, 2, 3, 4 and 10. What does each change do?
  groups:
    Only the mean changes:
    - The 10 becomes 100
    Both change:
    - Every value is doubled
    Neither changes:
    - The values are put in another order
  reference_answer: The mean goes from 4 to 22 if the 10 becomes 100, but the middle value is still 3. If everything
    is doubled, both double.
  difficulty: 3
- key: mean-and-median-transfer-1
  concept: mean-and-median
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A website answers ten requests. Nine take 10 milliseconds each, and one takes 910. How many times as large
    as the median is the mean?
  answer: 10
  tolerance: 0
  unit: times
  reference_answer: 'The mean is $\frac{90 + 910}{10} = 100$, and the median is 10. Neither tells the whole story:
    nobody waited for 100 milliseconds, and the median hides the one who waited for almost a second. So engineers
    also report the slowest 1%.'
  difficulty: 4
- key: standard-deviation-distinguish-1
  concept: standard-deviation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: All these lists have the mean 5. Order them by their standard deviation, from the smallest to the largest.
  items:
  - 5, 5, 5, 5
  - 4, 5, 5, 6
  - 2, 5, 5, 8
  - 2, 2, 8, 8
  reference_answer: The variances are 0, 0.5, 4.5 and 9. The last two lists reach equally far, from 2 to 8. But
    in the last one *every* value is far from the mean.
  difficulty: 3
- key: standard-deviation-transfer-1
  concept: standard-deviation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'Before training, a program puts all columns on the same scale: subtract the mean, then divide by the
    standard deviation. Ages have the mean 40 and the standard deviation 10. Incomes have the mean 3,000 and the
    standard deviation 500.'
  text: |-
    The age 55 becomes {{1.5}}.

    The income 2,000 becomes {{$-2$}}.

    So for this person, the {{income}} is the more unusual of the two.
  decoys:
  - '15'
  - $-1000$
  - age
  replies:
  - piece: '15'
    gap: 1
    note: This is the distance in years. How many standard deviations is it?
  - piece: $-1000$
    gap: 2
    note: This is the distance in money. Now divide by 500.
  - piece: age
    gap: 3
    note: 'Compare the sizes, without the sign: 1.5 and 2.'
  reference_answer: Years and money cannot be compared, but standard deviations can. Without this step, the incomes
    would count for more just because their numbers are larger.
  difficulty: 4
---

## The typical value {#mean-and-median}
<!-- locator: Idea 1 -->
<!-- concept: mean-and-median -->
<!-- level: beginner -->

Five friends earn 2, 2, 3, 3 and 5 thousand a month. The **mean** is $15 \div 5 = 3$ thousand.

Now a sixth person joins them: a film star with 285 thousand. The mean jumps to 50 thousand. But nobody there earns anything like that!

The **median** does not care. Put all six in order: 2, 2, 3, 3, 5, 285. The middle is still 3.

So if a few values are huge, ask for the median.

<!-- level: intermediate -->

The **mean** is the sum divided by the number of values. The **median** is the middle value in order. With an even number of values, take the mean of the two in the middle.

The mean uses every value, and so one **outlier** can pull it far away. The median looks only at the order, so it is **robust**.

If the data have a long tail to the right, as incomes and house prices do, the mean usually lies above the median. A gap between them is a hint: look at the whole distribution.

<!-- level: advanced -->

Both are "best" in some sense. The mean minimises the sum of the *squared* distances to all values, and the median the sum of the plain distances. So your choice says which errors you mind most.

The median is not always the more honest one. If you need the *total*, only the mean helps: a hospital with a median stay of 2 days and a mean of 6 must plan its beds with the 6. And no single number shows that data fall into two groups. The average adult has about one ovary and one testicle.


## How far apart? {#standard-deviation}
<!-- locator: Idea 2 -->
<!-- concept: standard-deviation -->
<!-- level: beginner -->

Two buses take 20 minutes on average. The first always takes between 19 and 21. The second takes 5 minutes, or 35.

Same average. But you would not take the second one to an exam!

The average says where the middle is. You also need the **spread**: how far do the values usually lie from the middle?

The most common measure is the **standard deviation**. Small means "you can rely on it". Large means "be ready for surprises".

<!-- level: intermediate -->

In steps, for 2, 4, 4, 4, 5, 5, 7, 9:

1. Mean: 5.
2. Distances from it: $-3, -1, -1, -1, 0, 0, 2, 4$.
3. Square them: $9, 1, 1, 1, 0, 0, 4, 16$, with the sum 32.
4. The mean of the squares is $32 \div 8 = 4$. This is the **variance**.
5. The root is $2$. This is the **standard deviation**.

We square because the plain distances always add up to 0. We take the root to get back to the original unit.

For a *sample*, divide by $n - 1$ and not by $n$.

<!-- level: advanced -->

Why $n - 1$? The sample mean lies as close as possible to its own data, closer than the true mean does. So the squared distances come out a little too small on average, and dividing by $n - 1$ makes up for it.

Variances of independent quantities add up, but standard deviations do not. Two independent errors of 3 and 4 give a joint error of $\sqrt{9 + 16} = 5$, not 7.

Like the mean, the standard deviation is easily moved by outliers. The **interquartile range**, the width of the middle half of the data, is the robust alternative.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Online Statistics Education](https://onlinestatbook.com/2/index.html), a free course led by David Lane at Rice University.
- [SticiGui](https://www.stat.berkeley.edu/~stark/SticiGui/) by Philip Stark, University of California, Berkeley.
