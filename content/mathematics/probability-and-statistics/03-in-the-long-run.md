---
slug: in-the-long-run
title: In the long run
objectives:
- Work out an expected value and use it to compare choices
- Say what the law of large numbers does and does not promise
concepts:
- expected-value
- law-of-large-numbers
exercises:
- key: expected-value-recall-1
  concept: expected-value
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an expected value tell you?
  options:
  - text: The average result over many repeats
    correct: true
  - text: The result that is most likely to happen
    note: A dice never shows 3.5.
  - text: The best result that you can hope for
    note: That would be the maximum.
  reference_answer: It is the average, weighted by the chances.
  difficulty: 1
- key: expected-value-recall-2
  concept: expected-value
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you work out an expected value?
  options:
  - text: Multiply each value by its chance, and add
    correct: true
  - text: Add all the values, and divide by their number
    note: This works only if all are equally likely.
  - text: Take the value with the highest chance
    note: That is the most common value.
  reference_answer: Likely values count for more.
  difficulty: 1
- key: expected-value-apply-1
  concept: expected-value
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You win 10 euros with a chance of 0.3, and lose 2 euros with a chance of 0.7. What is the expected gain,
    in euros?
  answer: 1.6
  tolerance: 0.0005
  reference_answer: $0.3 \cdot 10 - 0.7 \cdot 2 = 3 - 1.4 = 1.6$.
  difficulty: 2
- key: law-of-large-numbers-recall-1
  concept: law-of-large-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What gets close to the expected value as you make more trials?
  options:
  - text: The average of the results
    correct: true
  - text: The result of the next trial
    note: Each single trial stays as uncertain as before.
  - text: The number of successes
    note: Its gap to the expected number usually grows.
  reference_answer: The share settles down, and single results do not.
  difficulty: 1
- key: law-of-large-numbers-recall-2
  concept: law-of-large-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does the law work, if the coin has no memory?
  options:
  - text: Early luck is swamped by later tosses
    correct: true
  - text: Later tosses make up for early ones
    note: This is the gambler's fallacy.
  - text: The coin becomes fairer with use
    note: The coin does not change.
  reference_answer: Nothing is balanced out. It just counts for less and less.
  difficulty: 1
- key: law-of-large-numbers-apply-1
  concept: law-of-large-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two hospitals record the days on which more than 60% of the babies are girls. One has 15 births a day,
    the other 45. Which has more such days?
  options:
  - text: The small one
    correct: true
  - text: The large one
    note: With more births, the share stays closer to one half.
  - text: Both have about the same
    note: The size of the group matters a great deal.
  reference_answer: Small groups vary more. This question is from a famous study by Kahneman and Tversky, and most
    people got it wrong.
  difficulty: 2
- key: law-of-large-numbers-connect-1
  concept: law-of-large-numbers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A bet has an expected gain of 1 euro. Why might you still refuse to stake all your savings on it once?
  options:
  - text: The average is reliable only over many bets
    correct: true
  - text: An expected gain of 1 euro means that you lose
    note: It is positive, so on average you win.
  - text: Expected values hold only for dice
    note: They work for any chances that you know.
  reference_answer: The long run does not help you if one loss takes you out of the game.
  difficulty: 3
- key: expected-value-do-1
  concept: expected-value
  kind: check
  dimension: application
  format: blanks
  prompt: A wheel gives 10 euros with a chance of 0.2, 5 euros with a chance of 0.4, and otherwise nothing.
  text: The expected win is $0.2 \cdot 10 + 0.4 \cdot 5$, which is {{4}} euros. The chance of winning nothing is
    {{0.4}}.
  decoys:
  - '15'
  - '7.5'
  - '0.6'
  reference_answer: $2 + 2 = 4$. The third outcome adds nothing, but the chances must add up to 1.
  difficulty: 2
- key: expected-value-do-2
  concept: expected-value
  kind: check
  dimension: application
  format: sort
  prompt: Is the game good for the player in the long run?
  groups:
    Good:
    - Pay 3, get the number on a dice
    - Pay 1, win 10 with a chance of $\frac{1}{5}$
    Bad:
    - Pay 4, get the number on a dice
    - Pay 2, win 100 with a chance of $\frac{1}{100}$
  reference_answer: 'Compare the price with the expected win: 3.50, 2, 3.50 and 1.'
  difficulty: 2
- key: expected-value-solve-3
  concept: expected-value
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A lottery sells 1,000 tickets at 1 euro. There is one prize of 500 euros. Find the wrong line and fix
    it.
  lines:
  - The chance of winning is $\frac{1}{1000}$.
  - The expected win is 500 euros.
  - So a ticket loses money on average.
  wrong: 1
  fix: The expected win is 0.50 euros.
  decoys:
  - The expected win is 5 euros.
  - The expected win is 1 euro.
  reference_answer: $500 \cdot \frac{1}{1000} = 0.5$. You pay 1 and get 0.50 back on average.
  difficulty: 2
- key: law-of-large-numbers-do-1
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: sort
  prompt: Does the law of large numbers say this?
  groups:
    'Yes':
    - After many tosses, the share of heads is near one half
    - A casino can rely on its average income
    'No':
    - After five heads, tails is more likely
    - The number of heads will be exactly half
  reference_answer: It speaks about averages over many trials, never about the next one.
  difficulty: 2
- key: law-of-large-numbers-do-2
  concept: law-of-large-numbers
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the idea.
  text: As trials are added, the {{share}} of heads settles down. Early luck is not made up for, it is {{outweighed}}.
    For 10 times the accuracy you need {{100}} times the data.
  decoys:
  - number
  - corrected
  - '20'
  reference_answer: The gap in the share falls with the square root of the number of trials.
  difficulty: 2
- key: law-of-large-numbers-solve-3
  concept: law-of-large-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A fair coin. Order these from the most likely to the least likely.
  items:
  - At least 60% heads in 10 tosses
  - At least 60% heads in 100 tosses
  - At least 60% heads in 1,000 tosses
  reference_answer: The more tosses, the harder it is to get far from one half.
  difficulty: 2
- key: expected-value-distinguish-1
  concept: expected-value
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A gives you 10 euros for certain. B gives you 1,000 euros with a chance of 1%, and otherwise nothing.
    How do they differ?
  options:
  - text: B is worth more on average, as 1,000 is more
    note: $1000 \cdot 0.01 = 10$.
  - text: Not at all, since the expected values are equal
    note: With B, you leave with nothing in 99 of 100 cases.
  - text: In the risk, but not in the average
    correct: true
  reference_answer: Both have the expected value 10. For somebody who plays thousands of times they are nearly the
    same. For one single game they are not.
  difficulty: 3
- key: expected-value-transfer-1
  concept: expected-value
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program looks for data in a small, fast store first. In 90% of cases it finds them there, in 2 milliseconds.
    Otherwise the whole search takes 50 milliseconds. How long does it take on average?
  answer: 6.8
  tolerance: 0.01
  unit: milliseconds
  reference_answer: $0.9 \cdot 2 + 0.1 \cdot 50 = 1.8 + 5 = 6.8$. No single search takes 6.8 milliseconds. The rare
    slow cases make up most of the average, so raising the 90% helps more than speeding up the 2.
  difficulty: 3
- key: law-of-large-numbers-distinguish-1
  concept: law-of-large-numbers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You go on tossing a fair coin. What happens to each quantity?
  groups:
    It tends to shrink:
    - The gap between the share of heads and one half
    It tends to grow:
    - The gap between the number of heads and half of the tosses
    It stays the same:
    - The chance of heads on the next toss
  reference_answer: After 100 tosses, the number is typically off by about 5, which is 5%. After 10,000 it is off
    by about 50, but this is only 0.5%. The coin never knows any of this.
  difficulty: 4
- key: law-of-large-numbers-transfer-1
  concept: law-of-large-numbers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A shop shows half of its visitors a new button. After 20 visitors, the new one leads by 20 percentage
    points. After 20,000 visitors, it leads by 0.1 points. Which result should the shop trust more?
  options:
  - text: The early one, since the lead is larger
    note: With so few visitors, a large lead often comes from luck.
  - text: Both, so the button has lost its effect
    note: The simpler explanation is that the early lead was luck.
  - text: The later one
    correct: true
  reference_answer: Small samples swing widely. Whoever stops as soon as a lead looks large will often pick luck.
    So fix the number of visitors before the test begins.
  difficulty: 3
---

## What a game is worth {#expected-value}
<!-- locator: Idea 1 -->
<!-- concept: expected-value -->
<!-- level: beginner -->

A game costs 3 euros. You throw a dice, and get as many euros as the dice shows. Would you play?

Imagine six games in which each number comes up once. You get $1 + 2 + 3 + 4 + 5 + 6 = 21$ euros. That is 3.50 for each game.

You pay 3, and get 3.50 on average. A good game!

The average in the long run is called the **expected value**. You will never *throw* a 3.5. But it tells you what the game is worth.

<!-- level: intermediate -->

Multiply each value by its chance, and add:

$$E(X) = \sum x \cdot P(X = x)$$

A ticket costs 2. It wins 100 with a chance of $\frac{1}{100}$, and otherwise nothing. The expected win is $100 \cdot \frac{1}{100} = 1$. So you lose 1 per ticket on average.

Expected values add up, always: $E(X + Y) = E(X) + E(Y)$, even if $X$ and $Y$ depend on each other. Two dice have $3.5 + 3.5 = 7$.

<!-- level: advanced -->

The highest expected value is not always the best choice. Insurance has a negative one, since the company has to live from it. Yet it can be sensible: a small certain loss is easier to bear than ruin. Economists describe this with **utility**, a measure of what money is worth *to you*, where each further euro counts for less.

The **St Petersburg paradox** shows the limit. A coin is tossed until heads appears. If that is on toss $n$, you get $2^n$ euros. The expected value is $1 + 1 + 1 + \dots$, which is infinite, and still nobody would pay a fortune to play.


## Chaos that calms down {#law-of-large-numbers}
<!-- locator: Idea 2 -->
<!-- concept: law-of-large-numbers -->
<!-- level: beginner -->

Toss a coin 10 times. You may well get 7 heads: that is 70%.

Toss it 10,000 times. Now 70% is as good as impossible. You will be very close to 50%.

Does the coin make up for the early heads? No! It simply drowns them. Two heads too many are a lot among 10, and nothing at all among 10,000.

This is why a casino can be calm. One guest may win. A million bets do not surprise it.

<!-- level: intermediate -->

The **law of large numbers**: as the number of independent trials grows, the *average* gets as close as you like to the expected value.

What it does *not* say:

- not that the next toss makes up for the last
- not that the *number* of heads gets close to half the tosses

After 100 tosses, the gap from 50 heads is typically about 5. After 10,000, the gap from 5,000 is typically about 50. The gap grows, but as a *share* it shrinks, from 5% to 0.5%.

<!-- level: advanced -->

The typical gap in the share falls like $\frac{1}{\sqrt{n}}$. For ten times the accuracy, you need a hundred times the data.

The law needs conditions: the trials must be independent, or nearly so, and there must be an expected value. The **Cauchy distribution** has none, and the average of a million such values is as wild as a single one. In finance and in natural disasters, a few extreme events can dominate the sum, so that an average over calm years says little.

And a large sample does not help against a *skewed* one. It gives you the wrong answer with great precision.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Probability](https://chance.dartmouth.edu/teaching_aids/books_articles/probability_book/book.html) by Charles Grinstead and Laurie Snell, a free textbook.
- [Seeing Theory](https://seeing-theory.brown.edu/), moving pictures of probability from Brown University.
