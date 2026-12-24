---
slug: what-are-the-chances
title: What are the chances?
objectives:
- Find a probability by listing equally likely outcomes
- Say when chances may be multiplied
concepts:
- sample-spaces
- independent-events
exercises:
- key: sample-spaces-recall-1
  concept: sample-spaces
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a sample space?
  options:
  - text: The set of all possible outcomes
    correct: true
  - text: The set of outcomes that you want
    note: That is an event, a part of the whole.
  - text: The number of times you try something
    note: That is the number of trials.
  reference_answer: You need the whole list before you can say what share is good.
  difficulty: 1
- key: sample-spaces-recall-2
  concept: sample-spaces
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the chance of throwing a 5 or a 6 with one dice?
  options:
  - text: $\frac{1}{3}$
    correct: true
  - text: $\frac{1}{6}$
    note: That is the chance of just one of them.
  - text: $\frac{5}{6}$
    note: That is the chance of *not* throwing a particular number.
  reference_answer: 'Two of six outcomes: $\frac{2}{6} = \frac{1}{3}$.'
  difficulty: 1
- key: sample-spaces-apply-1
  concept: sample-spaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You toss two fair coins. What is the chance of exactly one head?
  options:
  - text: $\frac{1}{2}$
    correct: true
  - text: $\frac{1}{3}$
    note: '"Two, one or no heads" are three results, but they are not equally likely.'
  - text: $\frac{1}{4}$
    note: That is the chance of head first and then tail. Tail first counts as well.
  reference_answer: The outcomes are HH, HT, TH and TT. Two of the four have exactly one head.
  difficulty: 2
- key: independent-events-recall-1
  concept: independent-events
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A fair coin has shown tails six times running. What is the chance of heads next?
  options:
  - text: One half
    correct: true
  - text: More than one half
    note: This is the gambler's fallacy. The coin has no memory.
  - text: Less than one half
    note: A fair coin does not get into the habit of tails either.
  reference_answer: The tosses are independent.
  difficulty: 1
- key: independent-events-recall-2
  concept: independent-events
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When may you simply multiply two chances?
  options:
  - text: When the events are independent
    correct: true
  - text: When the events cannot happen together
    note: Then the chance of both is 0, and the product would be larger.
  - text: When both of the chances are small
    note: Rare events can be linked too. One cause can bring about both.
  reference_answer: Otherwise the first event changes the chance of the second.
  difficulty: 1
- key: independent-events-apply-1
  concept: independent-events
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A lamp fails with probability 0.1. Two lamps are independent. What is the chance that at least one of
    them works?
  answer: 0.99
  tolerance: 0.0005
  reference_answer: Both fail with probability $0.1 \cdot 0.1 = 0.01$. So at least one works with probability $0.99$.
  difficulty: 2
- key: independent-events-connect-1
  concept: independent-events
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You draw two cards from a pack of 52, without putting the first one back. Why is the chance of two aces
    not $\frac{4}{52} \cdot \frac{4}{52}$?
  options:
  - text: After one ace, only 3 of the 51 cards are aces
    correct: true
  - text: The pack has more than four aces in it
    note: There are four. But one is now in your hand.
  - text: Chances may be added, but never multiplied
    note: 'You do multiply: $\frac{4}{52} \cdot \frac{3}{51}$.'
  reference_answer: The first draw changes the sample space of the second, so they are not independent.
  difficulty: 3
- key: sample-spaces-do-1
  concept: sample-spaces
  kind: check
  dimension: application
  format: choice
  prompt: In a board game you throw two dice and add them up. Which sum comes up most often?
  options:
  - text: '7'
    correct: true
  - text: '6'
    note: Close. But 6 can be made in only five ways, as neither dice may show a 6. The sum 7 has six ways.
  - text: '12'
    note: 12 is the largest sum, but it needs a 6 on both dice. That is one way out of 36.
  - text: All sums from 2 to 12 are equally likely
    note: Every *throw* is equally likely. But one throw makes 2, and six different throws make 7.
  reference_answer: 'Seven can be made in six ways: 1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2 and 6 + 1. No other sum has
    that many.'
  difficulty: 2
- key: sample-spaces-do-2
  concept: sample-spaces
  kind: check
  dimension: application
  format: blanks
  prompt: You throw a red dice and a blue dice. What is the chance that they add up to 5? Finish the working.
  text: |-
    All throws: 6 × 6 = 36
    Red 1 needs blue 4
    Red 2 needs blue 3
    and so on, as far as it goes
    Good throws: {{4}}
    Chance: {{1/9}}
  decoys:
  - '2'
  - 1/11
  - 1/18
  replies:
  - piece: '2'
    note: You counted 1 and 4 only once, and 2 and 3 only once. Red 4 with blue 1 is a throw of its own, and so
      is red 3 with blue 2.
  - piece: 1/11
    note: There are eleven different sums, but they are not equally likely. Count throws, not sums.
  - piece: 1/18
    note: That is 2 of 36 throws. Red 4 with blue 1 and red 3 with blue 2 count as well.
  reference_answer: 'Red 1 to 4 each have one partner: (1, 4), (2, 3), (3, 2) and (4, 1). Four of 36 throws is one
    in nine.'
  difficulty: 2
- key: sample-spaces-do-3
  concept: sample-spaces
  kind: check
  dimension: application
  format: blanks
  prompt: Two flatmates each pick a cleaning day from Monday to Friday, at random and without talking. What is the
    chance that they pick the same day?
  text: There are {{25}} equally likely pairs of days. In {{5}} of them both days are the same. So the chance is
    {{$\frac{1}{5}$}}.
  decoys:
  - '10'
  - $\frac{1}{25}$
  - $\frac{1}{2}$
  replies:
  - piece: '10'
    note: That adds the days, 5 + 5. But each day of the first person goes with every day of the second, so multiply.
  - piece: $\frac{1}{25}$
    note: That is the chance for one fixed day, such as Monday for both. There are five such days.
  - piece: $\frac{1}{2}$
    note: '"Same" and "different" are two results, but they are not equally likely. Only 5 of the 25 pairs are the
      same.'
  reference_answer: Each of the first person's 5 days goes with 5 days of the other. Counting like this works only
    if they really pick at random. If both like Fridays, the pairs are not equally likely.
  difficulty: 2
- key: sample-spaces-solve-3
  concept: sample-spaces
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: What is the chance of a sum of 4 with two dice? Find the wrong line and fix it.
  lines:
  - There are 36 outcomes.
  - 'Good ones: 1 and 3, 2 and 2'
  - The chance is the good ones divided by 36.
  wrong: 1
  fix: 'Good ones: 1 and 3, 3 and 1, 2 and 2'
  decoys:
  - 'Good ones: 1 and 3, 3 and 1, 2 and 2, 2 and 2'
  - 'Good ones: 1 and 3, 3 and 1'
  replies:
  - piece: 'Good ones: 1 and 3, 3 and 1, 2 and 2, 2 and 2'
    note: If you swap the dice in 2 and 2, you get the same throw. It counts once.
  - piece: 'Good ones: 1 and 3, 3 and 1'
    note: This leaves out 2 and 2, which also makes 4.
  reference_answer: (1, 3) and (3, 1) are two outcomes, but (2, 2) is only one. So $\frac{3}{36} = \frac{1}{12}$.
  difficulty: 2
- key: independent-events-do-1
  concept: independent-events
  kind: check
  dimension: application
  format: choice
  prompt: There are two traffic lights on your way to class. Each is green half of the time, and one tells you nothing
    about the other. How often are both green?
  options:
  - text: On one morning in four
    correct: true
  - text: On one morning in two
    note: That is how often *one* light is green. On half of those mornings the other one is red.
  - text: On one morning in three
    note: '"Both, one, none" are three results, but they are not equally likely. "One green" can happen in two ways.'
  - text: On every morning
    note: That adds the two halves. But two lights that are each red half of the time cannot always be green together.
  reference_answer: Half of the time the first is green, and in half of *those* cases the second is too. Half of
    a half is a quarter.
  difficulty: 2
- key: independent-events-do-2
  concept: independent-events
  kind: check
  dimension: application
  format: blanks
  prompt: You throw a dice twice. What is the chance of at least one six? It is easier to start with the opposite.
    Finish the working.
  text: |-
    No six in one throw: 5/6
    No six in two throws:
    5/6 × 5/6 = {{25/36}}
    At least one six:
    1 - no six = {{11/36}}
  decoys:
  - 10/36
  - 1/3
  - 1/36
  replies:
  - piece: 10/36
    gap: 1
    note: 5 × 5 is 25. This adds 5 and 5.
  - piece: 10/36
    gap: 2
    note: That is the chance of *exactly* one six. Two sixes count as well.
  - piece: 1/3
    note: That adds 1/6 and 1/6. The throw with two sixes is then counted twice.
  - piece: 1/36
    note: That is the chance of two sixes. Here one six is enough.
  - piece: 25/36
    gap: 2
    note: That is the chance of no six at all. Take it away from 1.
  reference_answer: '"At least one" is the opposite of "none". The throws are independent, so the chances of no
    six may be multiplied.'
  difficulty: 2
- key: independent-events-do-3
  concept: independent-events
  kind: check
  dimension: application
  format: sort
  prompt: You know the chance of each event. May you multiply the two chances to get the chance of both?
  groups:
    Yes, multiply:
    - A dice shows a six, and the next throw is a six too
    - Your coin shows heads, and a friend's coin does too
    No, they are linked:
    - You miss the bus, and you are late for class
    - Two friends share a salad, and both feel ill
  replies:
  - piece: A dice shows a six, and the next throw is a six too
    note: The dice does not remember the first six. The second throw has the same chance as always.
  - piece: Your coin shows heads, and a friend's coin does too
    note: Neither coin affects the other, so knowing one tells you nothing about the other.
  - piece: You miss the bus, and you are late for class
    note: Missing the bus makes it more likely that you are late. The chance of both is larger than the product.
  - piece: Two friends share a salad, and both feel ill
    note: One bad salad can make both ill. If one is ill, the other is more likely to be ill too.
  reference_answer: 'Ask: does knowing the first change the chance of the second? Dice and coins have no memory,
    so there it does not.'
  difficulty: 2
- key: independent-events-solve-3
  concept: independent-events
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A report on a data centre. Find the unsafe step and fix it.
  lines:
  - Each power supply fails in 1 of 100 years.
  - Both hang on the same cable.
  - So both fail together in 1 of 10,000 years.
  - We recommend a second cable.
  wrong: 2
  fix: So we cannot multiply, as one cause can stop both.
  decoys:
  - So both fail together in 1 of 200 years.
  - So they never fail together.
  replies:
  - piece: So both fail together in 1 of 200 years.
    note: 'That number has no basis: 200 comes from adding 100 and 100. And one broken cable still stops both.'
  - piece: So they never fail together.
    note: They can. If the shared cable breaks, both stop at once.
  reference_answer: Multiplying needs independence. A shared cable takes it away.
  difficulty: 2
- key: sample-spaces-distinguish-1
  concept: sample-spaces
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want to find chances by counting. In which lists are all the outcomes equally likely?
  groups:
    Equally likely:
    - The 36 results of a red and a blue dice
    - HH, HT, TH and TT for two coins
    Not equally likely:
    - The sums 2 to 12 of two dice
    - 0, 1 or 2 heads for two coins
  reference_answer: Exactly one head can happen in two ways, and two heads in only one. If you count in a list of
    the second kind, you get wrong chances.
  difficulty: 3
- key: sample-spaces-transfer-1
  concept: sample-spaces
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A code for a door has four digits. The worn keys show that it uses 1, 2, 5 and 8, each exactly once. How
    many codes does a thief have to try at most?
  answer: 24
  tolerance: 0
  unit: codes
  reference_answer: '4 choices for the first digit, 3 for the second, 2 for the third and 1 for the last: $4 \cdot
    3 \cdot 2 \cdot 1 = 24$. Without the worn keys there would be 10,000. Information shrinks the sample space.'
  difficulty: 3
- key: independent-events-distinguish-1
  concept: independent-events
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You throw one dice. How are the two events related?
  groups:
    Independent:
    - The number is even, and it is at most 2
    Cannot both happen:
    - The number is even, and it is 3
    Linked in another way:
    - The number is even, and it is at least 4
  reference_answer: 'Even and at most 2 is only the 2: $\frac{1}{6}$, which is $\frac{1}{2} \cdot \frac{1}{3}$.
    Even and at least 4 is 4 or 6: $\frac{1}{3}$, and not $\frac{1}{2} \cdot \frac{1}{2}$. Whether events are independent
    is something to work out, and not to feel.'
  difficulty: 4
- key: independent-events-transfer-1
  concept: independent-events
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A website needs three services at the same time. Each one works with probability 0.99, independently of
    the others. With what probability does the website work?
  answer: 0.97
  tolerance: 0.001
  reference_answer: 'All three must work: $0.99^3 \approx 0.970$. Each part fails for about 7 hours in a month,
    but the whole website for about 21. The more parts a chain has, the weaker it gets.'
  difficulty: 3
---

## List what can happen {#sample-spaces}
<!-- locator: Idea 1 -->
<!-- concept: sample-spaces -->
<!-- level: beginner -->

Paint one dice red and one blue. Red has six results, and for each of them blue has six. That makes 36 different throws, all equally likely.

Now count. The sum 2 needs a 1 on both dice, so there is one way. The sum 7 can be made in six ways. So 7 comes up six times as often.

First list everything that can happen. Then count what you want, and divide: 7 has a chance of 6 out of 36, or one sixth.

This works because every throw is equally likely. With a loaded dice it would be wrong. Step through the sums and watch the good throws.

<!-- level: intermediate -->

Paint one dice red and one blue. Red 2 with blue 5 is not the same throw as red 5 with blue 2. So there are 6 × 6 = 36 throws.

The list of all outcomes is the **sample space**. An **event** is the part you care about, such as "the sum is 7". If all outcomes are *equally likely*, you only have to count:

$$P(A) = \frac{\text{outcomes in } A}{\text{all outcomes}}$$

Sometimes what you do *not* want is easier to count: $P(\text{not } A) = 1 - P(A)$. For "A or B", add the two chances and take off what you counted twice: $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$.

Counting stops working when the outcomes are not equally likely. A dropped drawing pin lands point up or on its side, and nothing tells you that both are equally likely. Then you need [many trials](concept:law-of-large-numbers). With fair dice you can count: step through the sums.

<!-- level: advanced -->

Counting works only if the outcomes really are equally likely. "Either I win the lottery or I do not" lists two outcomes, but nobody would say that the chance is one half. Leibniz himself is said to have thought that with two dice the sums 11 and 12 were equally likely, though 11 has two ways and 12 only one.

What does "probability 0.3" *mean*? For **frequentists**, it is the share in a [long series of repeats](concept:law-of-large-numbers). For **Bayesians**, it is a degree of belief.

The rules of calculation, which Kolmogorov set out in 1933, are the same for both. The difference shows when you ask for the chance of something that happens only once. Step to the sums 11 and 12 to see what Leibniz missed.


## Does one change the other? {#independent-events}
<!-- locator: Idea 2 -->
<!-- concept: independent-events -->
<!-- level: beginner -->

Think of 100 mornings. On about 50 of them the first light is green. On about half of those 50, the second is green too. That leaves about 25 mornings, a quarter.

You may multiply like this because one light tells you nothing about the other. Such events are called **independent**.

A coin is the same. After five heads, many people say that tails must be due now. But the coin has no memory. The chance is still one half.

On a real street, lights are often timed together. Then one green makes the next more likely, and a quarter is wrong. Step through to see it.

<!-- level: intermediate -->

Think of 100 mornings. On about 50 the first light is green. On about half of *those*, the second is green too. That leaves about 25, a quarter.

You may multiply because the first light tells you nothing about the second. Such events are **independent**: knowing one does not change the chance of the other. Then

$$P(A \text{ and } B) = P(A) \cdot P(B)$$

Coins and dice work the same way. After five heads, the chance of another head is still one half. The coin has no memory. To think that tails must be due now is the **gambler's fallacy**.

The picture stops on a real street, where lights are often timed together. Then one green makes the next more likely, and you need [conditional probability](concept:conditional-probability). Step through to see what the link changes.

<!-- level: advanced -->

Independence is an assumption about the world, and often a wrong one. If two servers share a power supply, the chance that both fail is not the product of the two chances.

In 1999 Sally Clark was convicted in England after an expert had squared the chance of one sudden infant death, as if two in a family were independent. They need not be, and the Royal Statistical Society protested. The conviction was quashed in 2003.

Independent is not the same as mutually exclusive. If two events cannot happen together, one tells you a great deal about the other. So, unless one of them has probability 0, they are *not* independent. Step to 0% to see it with two lights, and read on in [conditional probability](concept:conditional-probability).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Probability](https://chance.dartmouth.edu/teaching_aids/books_articles/probability_book/book.html) by Charles Grinstead and Laurie Snell, a free textbook.
- [Seeing Theory](https://seeing-theory.brown.edu/), moving pictures of probability from Brown University.
