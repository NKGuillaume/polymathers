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
    note: Then the chance of both is 0.
  - text: When both of the chances are small
    note: Size does not matter.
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
  format: blanks
  prompt: Two coins are tossed.
  text: There are {{4}} equally likely outcomes. In {{1}} of them both are heads, so the chance is {{$\frac{1}{4}$}}.
  decoys:
  - '3'
  - '2'
  - $\frac{1}{3}$
  reference_answer: HH, HT, TH, TT.
  difficulty: 2
- key: sample-spaces-do-2
  concept: sample-spaces
  kind: check
  dimension: application
  format: order
  prompt: Two dice are thrown. Order the sums from the least likely to the most likely.
  items:
  - '12'
  - '10'
  - '8'
  - '7'
  reference_answer: They can happen in 1, 3, 5 and 6 ways out of 36.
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
  reference_answer: (1, 3) and (3, 1) are two outcomes, but (2, 2) is only one. So $\frac{3}{36} = \frac{1}{12}$.
  difficulty: 2
- key: independent-events-do-1
  concept: independent-events
  kind: check
  dimension: application
  format: sort
  prompt: Are the two events independent?
  groups:
    Independent:
    - Two tosses of the same coin
    - A dice shows 6, and it is Tuesday
    Not independent:
    - Two cards drawn without putting one back
    - Rain today, and wet streets today
  reference_answer: 'Ask: does knowing the first change the chance of the second?'
  difficulty: 2
- key: independent-events-do-2
  concept: independent-events
  kind: check
  dimension: application
  format: order
  prompt: Find the chance of at least one six in two throws.
  items:
  - The chance of no six in one throw is $\frac{5}{6}$
  - 'No six in two throws: $\frac{5}{6} \cdot \frac{5}{6} = \frac{25}{36}$'
  - 'At least one six: $1 - \frac{25}{36} = \frac{11}{36}$'
  reference_answer: '"At least one" is the opposite of "none".'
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
  reference_answer: Multiplying needs independence. A shared cable takes it away.
  difficulty: 2
---

## List what can happen {#sample-spaces}
<!-- locator: Idea 1 -->
<!-- concept: sample-spaces -->
<!-- level: beginner -->

Throw a dice. Six things can happen: 1, 2, 3, 4, 5 or 6. All are equally likely.

How likely is an even number? Count the good ones: 2, 4 and 6. Three out of six. That is one half.

Now throw *two* dice. What is the most likely sum? A sum of 2 can happen in just one way: 1 and 1. A sum of 7 can happen in six ways. So 7 comes up far more often.

First list everything. Then count.

<!-- level: intermediate -->

The set of all outcomes is the **sample space**. An **event** is a part of it. If all outcomes are *equally likely*:

$$P(A) = \frac{\text{outcomes in } A}{\text{all outcomes}}$$

Two dice have $6 \times 6 = 36$ outcomes, for (2, 5) and (5, 2) are different. Six of them have the sum 7: $P = \frac{6}{36} = \frac{1}{6}$.

A probability lies between 0 and 1. And the **complement** helps often: $P(\text{not } A) = 1 - P(A)$.

For "A or B", add the chances and take off what was counted twice: $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$.

<!-- level: advanced -->

Counting works only if the outcomes really are equally likely. "Either I win the lottery or I do not" lists two outcomes, but nobody would say that the chance is one half. Leibniz himself is said to have thought that with two dice the sums 11 and 12 were equally likely, though 11 has two ways and 12 only one.

What does "probability 0.3" *mean*? For **frequentists**, it is the share in a long series of repeats. For **Bayesians**, it is a degree of belief. The rules of calculation, which Kolmogorov set out in 1933, are the same for both. The difference shows when you ask for the chance of something that happens only once.


## The coin has no memory {#independent-events}
<!-- locator: Idea 2 -->
<!-- concept: independent-events -->
<!-- level: beginner -->

Heads, five times in a row. What comes next? Many people say: "Tails must be due now."

But the coin does not know what came before. It has no memory. The chance is still one half.

What is the chance of two heads in a row? Half of the time the first is a head. In half of *those* cases the second is as well. Half of a half is a quarter.

So when events do not touch each other, multiply their chances.

<!-- level: intermediate -->

$A$ and $B$ are **independent** if knowing one does not change the chance of the other. Then

$$P(A \text{ and } B) = P(A) \cdot P(B)$$

Three sixes in a row: $\left(\frac{1}{6}\right)^3 = \frac{1}{216}$.

For **at least one**, take the way through the complement. At least one six in four throws:

$$1 - \left(\frac{5}{6}\right)^4 \approx 0.52$$

The belief that a run must be balanced out is the **gambler's fallacy**.

<!-- level: advanced -->

Independence is an assumption about the world, and often a wrong one. If two servers share a power supply, the chance that both fail is not the product of the two chances. In 1999 Sally Clark was convicted in England after an expert had squared the chance of one sudden infant death, as if two in a family were independent. They need not be, and the Royal Statistical Society protested. The conviction was quashed in 2003.

Independent is not the same as mutually exclusive. If two events cannot happen together, one tells you a great deal about the other. So, unless one of them has probability 0, they are *not* independent.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Probability](https://chance.dartmouth.edu/teaching_aids/books_articles/probability_book/book.html) by Charles Grinstead and Laurie Snell, a free textbook.
- [Seeing Theory](https://seeing-theory.brown.edu/), moving pictures of probability from Brown University.
