---
slug: samples-and-bells
title: Samples and bells
objectives:
- Use the 68-95-99.7 rule
- Explain why larger samples are more reliable, and when they are not
concepts:
- normal-distribution
- sampling-variation
exercises:
- key: normal-distribution-recall-1
  concept: normal-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: About how many values of a normal distribution lie within two standard deviations of the mean?
  options:
  - text: 95%
    correct: true
  - text: 68%
    note: That is within one standard deviation.
  - text: 50%
    note: This is the share below the mean.
  reference_answer: The rule is 68, 95, 99.7.
  difficulty: 1
- key: normal-distribution-recall-2
  concept: normal-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a z-score of $-1$ mean?
  options:
  - text: One standard deviation below the mean
    correct: true
  - text: One point below the mean
    note: The unit is the standard deviation.
  - text: A mistake, as scores cannot be negative
    note: The sign shows the side of the mean.
  reference_answer: $z = \frac{x - \mu}{\sigma}$.
  difficulty: 1
- key: normal-distribution-apply-1
  concept: normal-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Bags of flour weigh 1,000 grams on average, with a standard deviation of 5 grams, and are normally distributed.
    About what percentage weighs less than 990 grams?
  answer: 2.5
  tolerance: 0.3
  unit: per cent
  reference_answer: 990 is two standard deviations below. 5% lie outside, half of them on this side. The exact value
    is about 2.3%.
  difficulty: 2
- key: sampling-variation-recall-1
  concept: sampling-variation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the standard error describe?
  options:
  - text: How much a sample figure varies by chance
    correct: true
  - text: How much single values vary in the group
    note: That is the standard deviation.
  - text: How many errors were made in measuring
    note: It is about chance, not about mistakes.
  reference_answer: It becomes smaller as the sample grows.
  difficulty: 1
- key: sampling-variation-recall-2
  concept: sampling-variation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Your sample is biased. What does a larger sample of the same kind do?
  options:
  - text: It repeats the same bias
    correct: true
  - text: It removes the bias little by little
    note: The method still misses the same people.
  - text: It makes the result more doubtful
    note: Chance variation falls, but the systematic error stays.
  reference_answer: A bigger spoon does not help if you did not stir.
  difficulty: 1
- key: sampling-variation-apply-1
  concept: sampling-variation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A sample of 100 gives a standard error of 3. How large must the sample be for a standard error of 1?
  answer: 900
  tolerance: 0
  reference_answer: Three times the accuracy needs $3^2 = 9$ times the data.
  difficulty: 2
- key: sampling-variation-connect-1
  concept: sampling-variation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Incomes have a long tail and are not normal. Why is the *mean* of many large random samples still nearly
    normal?
  options:
  - text: It averages many independent values
    correct: true
  - text: Large samples leave out the high incomes
    note: A random sample includes them now and then.
  - text: Every quantity becomes normal in time
    note: The incomes themselves stay skewed.
  reference_answer: This is the central limit theorem. It speaks of sums and averages, and not of single values.
  difficulty: 3
- key: normal-distribution-do-1
  concept: normal-distribution
  kind: check
  dimension: application
  format: blanks
  prompt: Scores are normal, with mean 500 and standard deviation 100.
  text: About 68% lie between 400 and {{600}}. About 95% lie between {{300}} and 700. A score of 650 has a z-score
    of {{1.5}}.
  decoys:
  - '200'
  - '550'
  - '6.5'
  reference_answer: Count in steps of one standard deviation.
  difficulty: 2
- key: normal-distribution-do-2
  concept: normal-distribution
  kind: check
  dimension: application
  format: sort
  prompt: Is a bell curve a good first model?
  groups:
    'Yes':
    - Heights of adults of one sex
    - The mean of many throws of a dice
    'No':
    - Incomes in a country
    - The number of people in each city
  reference_answer: Incomes and cities have a few gigantic values. A bell has practically none.
  difficulty: 2
- key: normal-distribution-solve-3
  concept: normal-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Which result is the most unusual? Order from the least to the most unusual.
  items:
  - 110 points, with mean 100 and standard deviation 20
  - 105 points, with mean 100 and standard deviation 5
  - 90 points, with mean 70 and standard deviation 10
  - 53 points, with mean 50 and standard deviation 1
  reference_answer: The z-scores are 0.5, 1, 2 and 3.
  difficulty: 2
- key: sampling-variation-do-1
  concept: sampling-variation
  kind: check
  dimension: application
  format: sort
  prompt: What helps against each problem?
  groups:
    Chance variation:
    - Ask four times as many people
    A biased sample:
    - Choose people at random from the whole group
    - Follow up those who did not answer
  reference_answer: Size cures chance, but not bias.
  difficulty: 2
- key: sampling-variation-do-2
  concept: sampling-variation
  kind: check
  dimension: application
  format: blanks
  prompt: The standard deviation is 12.
  text: With 36 values the standard error is {{2}}. With 144 values it is {{1}}. So {{four}} times the data halve
    the error.
  decoys:
  - '3'
  - '6'
  - two
  reference_answer: $\frac{12}{\sqrt{36}} = 2$ and $\frac{12}{\sqrt{144}} = 1$.
  difficulty: 2
- key: sampling-variation-solve-3
  concept: sampling-variation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A survey about reading. Find the step that spoils it, and fix it.
  lines:
  - 'The question: how many books have you read this year?'
  - We ask 500 people at the entrance of a library.
  - We work out the mean and the standard error.
  - We report the range as well as the mean.
  wrong: 1
  fix: We ask 500 people drawn at random from the town register.
  decoys:
  - We ask 5,000 people at the entrance of a library.
  - We ask 500 people who write to us.
  reference_answer: People at a library read more than others do. Asking more of them would not change that.
  difficulty: 2
- key: normal-distribution-distinguish-1
  concept: normal-distribution
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Waiting times at an office have the mean 5 minutes and the standard deviation 10 minutes. A colleague
    wants to describe them with a normal curve. What speaks against it?
  options:
  - text: A standard deviation is never larger than the mean
    note: It can be. A few very long waits are enough.
  - text: The curve would give many waits below 0
    correct: true
  - text: The mean of a normal curve is always 0
    note: It can be any number.
  reference_answer: 0 lies only half a standard deviation below the mean. The curve would put about 3 in 10 waits
    below 0. Such data have a long tail to the right, and no tail to the left.
  difficulty: 4
- key: normal-distribution-transfer-1
  concept: normal-distribution
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A machine makes bolts of 10.0 mm on average, with a standard deviation of 0.1 mm, normally distributed.
    Bolts outside the range from 9.8 to 10.2 mm are thrown away. About how many of 10,000 bolts are lost?
  answer: 500
  tolerance: 60
  unit: bolts
  reference_answer: 'The limits lie two standard deviations from the mean, and about 5% are outside: 500. (More
    exactly, about 455.) If the machine worked twice as precisely, the limits would lie four standard deviations
    away, and fewer than one bolt would be lost.'
  difficulty: 4
- key: sampling-variation-distinguish-1
  concept: sampling-variation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You ask ten times as many people, in the same way as before. What happens to each of these?
  groups:
    It gets smaller:
    - The standard error of the mean
    - The typical gap between the means of two such surveys
    It stays about the same:
    - The standard deviation of single answers
    - The bias from asking only visitors of one website
  reference_answer: More answers make the *mean* steadier. They do not make people more alike, and they do not repair
    the way in which people were chosen.
  difficulty: 3
- key: sampling-variation-transfer-1
  concept: sampling-variation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A program learned to recognise people from a million photos, all taken by day. At night it fails. A colleague
    suggests ten million more photos from the same source. What do you say?
  options:
  - text: Good, since ten times the data means a third of the error
    note: This rule is for errors by chance. Is this one by chance?
  - text: Add night photos, as the sample is biased
    correct: true
  - text: Useless, since a million is always enough
    note: The number is not the problem.
  reference_answer: The sample is skewed, and a bigger one of the same kind repeats the fault. A few thousand photos
    taken at night will help more than ten million by day.
  difficulty: 3
---

## The bell curve {#normal-distribution}
<!-- locator: Idea 1 -->
<!-- concept: normal-distribution -->
<!-- level: beginner -->

Measure the height of many people of the same age and sex. Most are near the average. A few are quite tall or quite short. Hardly anybody is *very* tall or *very* short.

Draw this, and you get a hill that looks like a bell.

For such a bell there is a simple rule. About two thirds of all values lie within *one* standard deviation of the middle. About 95 out of 100 lie within *two*.

So if you are three away, you are very rare.

<!-- level: intermediate -->

The **normal distribution** is fixed by its mean $\mu$ and its standard deviation $\sigma$:

- 68% lie within $1\sigma$
- 95% within $2\sigma$
- 99.7% within $3\sigma$

The **z-score** says how many standard deviations a value is from the mean: $z = \frac{x - \mu}{\sigma}$.

Test scores with $\mu = 100$ and $\sigma = 15$: a score of 130 has $z = 2$. About 2.5% are higher, since the 5% outside are shared between the two sides.

<!-- level: advanced -->

Why is it so common? The **central limit theorem**: a sum of many small independent effects is approximately normal, whatever the single effects look like. Height is influenced by thousands of genes and by surroundings, and so it fits well.

But "normal" does not mean "usual". Incomes, city sizes and the damage done by earthquakes have much heavier tails. On the normal curve, a value beyond $5\sigma$ is expected in fewer than one case in a million. In financial markets such days have come up many times within a few decades. Whoever calculates with a bell there will think that the worst is impossible.


## A spoonful of soup {#sampling-variation}
<!-- locator: Idea 2 -->
<!-- concept: sampling-variation -->
<!-- level: beginner -->

To taste the soup, you do not drink the whole pot. A spoonful is enough, if you have *stirred* well.

That is a **sample**. Stirring means choosing at random. If you taste only from the top, a bigger spoon does not help.

Take another spoonful, and it tastes slightly different. This is normal. The bigger the spoon, the smaller such differences.

And how large the pot is hardly matters at all.

<!-- level: intermediate -->

A figure from a sample, such as a mean, varies from sample to sample. Its typical distance from the true value is the **standard error**:

$$SE = \frac{\sigma}{\sqrt{n}}$$

With $\sigma = 20$ and $n = 100$ it is $2$. To halve it you need *four* times as many: $n = 400$.

A **biased** sample has a different fault: it misses systematically. A survey on a website asks only people who visit it and feel like answering. More answers do not repair that.

<!-- level: advanced -->

The size of the population does not appear in the formula. A poll of 1,000 people is almost as exact for a country as for a town, as long as the sample is a small share of the whole.

The classic warning is from 1936. The *Literary Digest* had more than 2 million replies, and forecast that Landon would beat Roosevelt. Roosevelt won by a landslide. The addresses had come largely from lists of telephone and car owners, and only some of those asked had replied. George Gallup was right about the winner with a far smaller sample.

Polls today suffer mainly from low response, and correct it with weights. Such weights rest on assumptions that the stated margin of error does not include.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Online Statistics Education](https://onlinestatbook.com/2/index.html), a free course led by David Lane at Rice University.
- [Seeing Theory](https://seeing-theory.brown.edu/), moving pictures of statistics from Brown University.
