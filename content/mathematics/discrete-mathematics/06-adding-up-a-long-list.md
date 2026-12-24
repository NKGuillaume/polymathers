---
slug: adding-up-a-long-list
title: Adding up a long list
objectives:
- Add a list with a fixed step without adding every number
- See at once how large a sum of doublings is
concepts:
- arithmetic-sums
- geometric-sums
exercises:
- key: arithmetic-sums-recall-1
  concept: arithmetic-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You pair the first number of a list with the last, the second with the second to last, and so on. When
    do all pairs have the same sum?
  options:
  - text: When the list grows by the same step each time
    correct: true
  - text: When the list has an even number of terms in it
    note: With an odd number, one term is left in the middle, and it is half of a pair. The step is what matters.
  - text: When every number is twice the one before
    note: In 1, 2, 4, 8 the pairs give 9 and 6.
  reference_answer: Going one place to the right adds the step on one side and takes it off on the other.
  difficulty: 1
- key: arithmetic-sums-recall-2
  concept: arithmetic-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $1 + 2 + 3 + \dots + 20$?
  answer: 210
  tolerance: 0
  reference_answer: $\frac{20 \cdot 21}{2} = 210$. There are 10 pairs, and each makes 21.
  difficulty: 1
- key: arithmetic-sums-apply-1
  concept: arithmetic-sums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A theatre has 15 rows. The first row has 20 seats, and each row has 2 seats more than the one in front
    of it. The last row has 48. How many seats are there?
  answer: 510
  tolerance: 0
  unit: seats
  reference_answer: The average row has $\frac{20 + 48}{2} = 34$ seats, and $15 \cdot 34 = 510$.
  difficulty: 2
- key: arithmetic-sums-apply-2
  concept: arithmetic-sums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What does this program print?

    ```python
    count = 0
    for i in range(100):
        for j in range(i):
            count += 1
    print(count)
    ```
  answer: 4950
  tolerance: 0
  reference_answer: The inner loop runs $0 + 1 + \dots + 99$ times. That is $\frac{100 \cdot 99}{2} = 4{,}950$.
  difficulty: 2
- key: geometric-sums-recall-1
  concept: geometric-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You add 1 + 2 + 4 + 8 and so on, up to some power of 2. How does the result compare with the *next* power
    of 2?
  options:
  - text: It is one less
    correct: true
  - text: It is exactly half of it, whatever the number of terms
    note: The last term alone is half of the next power. The earlier terms come on top.
  - text: It is twice as large as that number
    note: For 1 + 2 + 4 it is 7, and the next power is 8.
  reference_answer: $1 + 2 + 4 = 7$ and $8 - 1 = 7$. In binary it is a row of ones.
  difficulty: 1
- key: geometric-sums-recall-2
  concept: geometric-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $1 + 2 + 4 + \dots + 512$?
  answer: 1023
  tolerance: 0
  reference_answer: The next power is 1,024, and the sum is one less.
  difficulty: 1
- key: geometric-sums-apply-1
  concept: geometric-sums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You send a message to 3 friends. Each of them sends it to 3 new people, and so on, for 4 rounds. How many
    people have the message in the end, you included?
  answer: 121
  tolerance: 0
  unit: people
  reference_answer: $1 + 3 + 9 + 27 + 81 = 121$, or $\frac{3^5 - 1}{2}$. You are the 1.
  difficulty: 2
- key: geometric-sums-apply-2
  concept: geometric-sums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list has space for 1 item. Whenever it is full, its space is doubled, and all its items are copied.
    How many copies are made in all until the space is 64?
  answer: 63
  tolerance: 0
  unit: copies
  reference_answer: Growing from 1 to 2 copies 1 item, from 2 to 4 copies 2, and so on, up to 32. $1 + 2 + 4 + 8
    + 16 + 32 = 63$.
  difficulty: 2
- key: geometric-sums-connect-1
  concept: geometric-sums
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two programs handle 1,000 items in rounds. Program A does 1, 2, 3, ... , 1,000 steps in its rounds. Program
    B does 1, 2, 4, ... , 512 steps. Which statement is true?
  options:
  - text: In B, the last round is more than half of all the work
    correct: true
  - text: In A, the last round is more than half of all the work
    note: In A it is 1,000 of 500,500 steps, about 0.2 percent.
  - text: Both do about the same work in total
    note: A does 500,500 steps and B does 1,023.
  reference_answer: B does $1{,}023$ steps, 512 of them in the last round. With a fixed step the work is spread
    over all rounds, and with doubling it sits at the end.
  difficulty: 3
- key: arithmetic-sums-do-1
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: blanks
  prompt: Add 1 + 2 + ... + 40 by pairing the first number with the last.
  text: |-
    Each pair has the sum {{41}}.
    There are {{20}} pairs.
    So the result is {{820}}.
  decoys:
  - '40'
  - 1,640
  - '80'
  reference_answer: '$20 \cdot 41 = 820$. The formula says the same: $\frac{40 \cdot 41}{2}$.'
  difficulty: 2
- key: arithmetic-sums-do-2
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: sort
  prompt: Does pairing the first with the last work for this list?
  groups:
    Yes, the step is fixed:
    - 5, 10, 15, 20
    - 100, 98, 96, 94
    - 7, 7, 7, 7
    No, the step changes:
    - 1, 2, 4, 8
    - 1, 4, 9, 16
    - 1, 1, 2, 3
  reference_answer: The step may be negative, or even 0. It only has to stay the same.
  difficulty: 2
- key: geometric-sums-do-1
  concept: geometric-sums
  kind: check
  dimension: application
  format: fix
  prompt: How much is 1 + 2 + 4 + ... + 64? Find the wrong line and fix it.
  lines:
  - Each number is twice the one before
  - The last number is 64, so the next power would be 128
  - 'The sum is one more than the next power: 129'
  - 'Test it with a short sum: 1 + 2 + 4 = 7, and the next power is 8'
  wrong: 2
  fix: 'The sum is one less than the next power: 127'
  decoys:
  - 'The sum is half of the next power: 64'
  - 'The sum is twice the next power: 256'
  reference_answer: 'The short test shows it: 7 is one less than 8.'
  difficulty: 2
- key: geometric-sums-do-2
  concept: geometric-sums
  kind: check
  dimension: application
  format: sort
  prompt: Which part of the sum is the largest?
  groups:
    The last number is more than half of it all:
    - 1 + 2 + 4 + 8 + 16
    - 1 + 3 + 9 + 27
    No single number is that large:
    - 1 + 2 + 3 + 4 + 5
    - 10 + 10 + 10 + 10
  reference_answer: 16 of 31 and 27 of 40 are more than half. 5 of 15 is only a third.
  difficulty: 2
- key: arithmetic-sums-distinguish-1
  concept: arithmetic-sums
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: How do you add this list quickly?
  groups:
    Pair the first with the last:
    - 3 + 6 + 9 + ... + 300
    - 50 + 49 + 48 + ... + 1
    Use the next power:
    - 1 + 2 + 4 + ... + 1,024
    - 1 + 10 + 100 + ... + 1,000,000
    Neither fits:
    - 1 + 4 + 9 + 16 + 25
  reference_answer: A fixed step means pairs. A fixed factor means powers. The squares have neither.
  difficulty: 3
- key: arithmetic-sums-transfer-1
  concept: arithmetic-sums
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program compares each new photo with all the photos before it. It is done after 45 comparisons. How
    many photos were there?
  answer: 10
  tolerance: 0
  unit: photos
  reference_answer: The comparisons are $0 + 1 + \dots + (n-1) = \frac{n(n-1)}{2}$. For $n = 10$ that is $\frac{10
    \cdot 9}{2} = 45$. For 100 photos it would be 4,950.
  difficulty: 4
- key: geometric-sums-distinguish-1
  concept: geometric-sums
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A list has space for 10 items. When it is full, program A adds 10 places, and program B doubles the space.
    Both copy all items each time. Which statement about 1 million items is true?
  options:
  - text: A copies many billions of items, and B fewer than 2 million
    correct: true
  - text: Both copy about the same number, since both end with 1 million items
    note: The end is the same, but A has to grow about 100,000 times and B only 17 times.
  - text: B copies more items than A, since its steps are so much larger
    note: Larger steps mean that it grows less often. The last copy outweighs all the earlier ones.
  reference_answer: A copies $10 + 20 + 30 + \dots$, a sum with a fixed step, and that is about 50 billion. B copies
    $10 + 20 + 40 + \dots$, which stays below twice the last copy.
  difficulty: 3
- key: geometric-sums-transfer-1
  concept: geometric-sums
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: In a knockout tournament with 128 players, the loser of each match is out. The rounds have 64, 32, 16,
    8, 4, 2 and 1 matches. How many matches are there?
  answer: 127
  tolerance: 0
  unit: matches
  reference_answer: 'Read backwards, it is $1 + 2 + \dots + 64 = 128 - 1$. You can also see it at once: each match
    throws out one player, and 127 must go.'
  difficulty: 4
---

## Pair the first with the last {#arithmetic-sums}
<!-- locator: Idea 1 -->
<!-- concept: arithmetic-sums -->
<!-- level: beginner -->

What is 1 + 2 + 3 + ... + 10? You could add one number after another. Here is a shorter way.

Pair the first with the last: 1 + 10 = 11. Then 2 + 9 = 11, and 3 + 8 = 11. Every pair makes 11, and there are 5 pairs. So the sum is 5 × 11 = 55.

It is like levelling a staircase. Take the blocks from the high end and put them on the low end, until all steps have the same height.

This works because each number is larger than the last by the **same** step. In 1 + 2 + 4 + 8 the steps grow, and the pairs no longer match: 1 + 8 is 9, but 2 + 4 is 6.

<!-- level: intermediate -->

Write the list 1 to $n$, and below it the same list backwards. Each column adds up to $n + 1$, and there are $n$ columns. That counts the sum twice, so

$$1 + 2 + \dots + n = \frac{n(n+1)}{2}$$

For $n = 100$ this is $\frac{100 \cdot 101}{2} = 5{,}050$.

Any list with a fixed step works: take the number of terms times the average of first and last. For $5 + 8 + 11 + 14$ that is $4 \cdot \frac{5 + 14}{2} = 38$.

You meet this sum in loops. If the inner loop runs 0, 1, 2, up to $n - 1$ times, the total is $\frac{n(n-1)}{2}$.

It fails for steps that change. $1 + 4 + 9 + 16$ is 30, not $4 \cdot \frac{1 + 16}{2} = 34$.

<!-- level: advanced -->

For large $n$, the sum $\frac{n(n+1)}{2}$ is close to $\frac{n^2}{2}$. This is why a loop whose inner loop depends on the outer one still counts as quadratic in [Big O](concept:big-o). Half of the square is saved, but twice the input still costs about four times the work.

The same number has a second meaning. $\frac{n(n-1)}{2}$ is also $\binom{n}{2}$, the number of [pairs](concept:selections) out of $n$ things. That is no accident: a loop with `j < i` visits each pair exactly once.

Pairing explains the formula. A proof for every $n$ at once can use [induction](concept:mathematical-induction): if the formula is right for $n$, then adding $n + 1$ gives the formula for $n + 1$.


## The last one weighs most {#geometric-sums}
<!-- locator: Idea 2 -->
<!-- concept: geometric-sums -->
<!-- level: beginner -->

Put 1 coin on the first square of a board, 2 on the next, then 4, then 8. How many coins are on the first four squares?

1 + 2 + 4 + 8 = 15. The next square would get 16. So everything so far is just one less than the next square.

That is always so when the numbers double: **all the earlier ones together never quite reach the next one**.

Think of a rumour. If the number of people who hear it doubles every day, then more people heard it today than on all the earlier days together.

The rumour has to stop somewhere, because a town has only so many people. The sum has no such limit.

<!-- level: intermediate -->

A sum in which each term is the one before, times a fixed factor $r$, is a **geometric sum**. For doubling:

$$1 + 2 + 4 + \dots + 2^n = 2^{n+1} - 1$$

You can see it in binary: $1111$ is $8 + 4 + 2 + 1 = 15$, one less than $10000$, which is 16.

For any factor $r \neq 1$, multiply the sum $S$ by $r$ and take $S$ away. Almost everything cancels: $rS - S = r^{n+1} - 1$, so

$$S = \frac{r^{n+1} - 1}{r - 1}$$

With $r = 3$: $1 + 3 + 9 + 27 = \frac{81 - 1}{2} = 40$.

The factor must stay the same. If it changes, there is no such shortcut.

<!-- level: advanced -->

This explains why a list in Python can grow cheaply. When its space is full, it asks for more and copies everything. If the space doubles each time, then filling it with $n$ items copies fewer than $1 + 2 + 4 + \dots + n < 2n$ items in all. On average that is less than two copies for each item, although a single step can be expensive. Python itself grows by a smaller factor, and the same argument works with another constant.

If the factor lies between 0 and 1, the terms shrink, and the sum stays below a limit even if it never ends: $1 + \frac12 + \frac14 + \dots$ comes as close to 2 as you like. In general the limit is $\frac{1}{1-r}$.

So a geometric sum is ruled by its largest term, which is the last one if $r > 1$ and the first one if $r < 1$. If $r = 1$ all terms weigh the same, and you simply count them.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on sums.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: chapter 10, Mathematical Induction, where such formulas are proved.
