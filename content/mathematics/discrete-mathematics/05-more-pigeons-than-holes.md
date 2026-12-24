---
slug: more-pigeons-than-holes
title: More pigeons than holes
objectives:
- Prove that a repeat must happen
- Read numbers of selections from Pascal's triangle
concepts:
- pigeonhole-principle
- pascals-triangle
exercises:
- key: pigeonhole-principle-recall-1
  concept: pigeonhole-principle
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the pigeonhole principle say?
  options:
  - text: With more things than boxes, some box holds at least two
    correct: true
  - text: With more things than boxes, every box holds at least one
    note: All the things could be in one box, and the others would be empty.
  - text: With as many things as boxes, each box holds exactly one
    note: Two things can share a box even then.
  reference_answer: It promises one box with two things or more. It does not say which box.
  difficulty: 1
- key: pigeonhole-principle-recall-2
  concept: pigeonhole-principle
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A bag holds balls in 5 colours. You take balls without looking. How many must you take to be sure of two
    in the same colour?
  answer: 6
  tolerance: 0
  unit: balls
  reference_answer: The first 5 could all be different. The sixth must repeat a colour.
  difficulty: 1
- key: pigeonhole-principle-apply-1
  concept: pigeonhole-principle
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 100 students get one of the grades 1 to 6. What is the largest number of students of whom you can be sure
    that they share a grade?
  answer: 17
  tolerance: 0
  unit: students
  reference_answer: If each grade had at most 16 students, there would be only 96. So some grade has at least 17.
  difficulty: 2
- key: pigeonhole-principle-apply-2
  concept: pigeonhole-principle
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You choose 6 different numbers from 1 to 10. Why must two of them add up to 11?
  options:
  - text: The boxes 1+10, 2+9, 3+8, 4+7 and 5+6 are only five
    correct: true
  - text: 6 numbers are more than half of the 10
    note: That is true, but why does it give the sum 11? Which boxes do you use?
  - text: Most of the pairs of numbers from 1 to 10 add up to 11
    note: Only 5 of the 45 pairs do.
  reference_answer: 'Each number is in exactly one of the five pairs. Six numbers in five pairs: two of them are
    from the same pair, and it adds up to 11.'
  difficulty: 2
- key: pascals-triangle-recall-1
  concept: pascals-triangle
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you get a number inside Pascal's triangle?
  options:
  - text: Add the two numbers above it
    correct: true
  - text: Multiply the two numbers above it
    note: Below 3 and 3 stands 6, and not 9.
  - text: Double the number above it
    note: This fits for the sum of a whole row, but not for single numbers.
  reference_answer: 'Each number adds up two separate cases: with one chosen person, and without.'
  difficulty: 1
- key: pascals-triangle-recall-2
  concept: pascals-triangle
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Row 4 is 1, 4, 6, 4, 1. What is the third number in row 5?
  answer: 10
  tolerance: 0
  reference_answer: $4 + 6 = 10$. Row 5 is 1, 5, 10, 10, 5, 1.
  difficulty: 1
- key: pascals-triangle-apply-1
  concept: pascals-triangle
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Row 6 is 1, 6, 15, 20, 15, 6, 1. How many ways are there to choose 4 of 6 books?
  answer: 15
  tolerance: 0
  unit: ways
  reference_answer: 'Count the places from 0: for 0, 1, 2, 3 and 4 books there are 1, 6, 15, 20 and 15 ways. It
    is the same as for 2 books, since choosing 4 to take means choosing 2 to leave.'
  difficulty: 2
- key: pascals-triangle-apply-2
  concept: pascals-triangle
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is the sum of all the numbers in row 7?
  answer: 128
  tolerance: 0
  reference_answer: 'Together they count all subsets of 7 things: $2^7 = 128$.'
  difficulty: 2
- key: pigeonhole-principle-connect-1
  concept: pigeonhole-principle
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: 'How many people must be in a room so that you can be sure: two of them were born on the same day of the
    week *and* in the same month?'
  answer: 85
  tolerance: 0
  unit: people
  reference_answer: The boxes are pairs of a weekday and a month. By the product rule there are $7 \cdot 12 = 84$
    boxes. So 85 people are enough, and with 84 they could all be different.
  difficulty: 3
- key: pigeonhole-principle-do-1
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: blanks
  prompt: 13 people sit in a room. Prove that two of them were born in the same month.
  text: |-
    The things are the {{people}}, and there are 13.
    The boxes are the {{months}}, and there are {{12}}.
    There are more things than boxes, so some box holds at least {{two}} things.
  decoys:
  - days
  - '1'
  - '31'
  reference_answer: Name the things and the boxes, compare the two numbers, and you are done.
  difficulty: 2
- key: pigeonhole-principle-do-2
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: sort
  prompt: Can you be sure?
  groups:
    You can be sure:
    - Of 8 people, two were born on the same weekday
    - Of 27 English words, two begin with the same letter
    You cannot be sure:
    - Of 7 people, two were born on the same weekday
    - Of 20 people, two have the same birthday
    - Of 30 people, one was born in March
  reference_answer: 'Count the boxes: 7 weekdays and 26 letters. The principle never promises that a *certain* box
    is used, so March may stay empty.'
  difficulty: 2
- key: pascals-triangle-do-1
  concept: pascals-triangle
  kind: check
  dimension: application
  format: blanks
  prompt: Build row 5 from row 4, which is 1, 4, 6, 4, 1.
  text: |-
    It begins with 1.
    Then come 1 + 4 = {{5}} and 4 + 6 = {{10}}.
    The row is the same from both ends, and its sum is {{32}}.
  decoys:
  - '24'
  - '4'
  - '16'
  reference_answer: 'Row 5 is 1, 5, 10, 10, 5, 1. The sum doubles from row to row: 16, then 32.'
  difficulty: 2
- key: pascals-triangle-do-2
  concept: pascals-triangle
  kind: check
  dimension: application
  format: order
  prompt: You choose 3 of 6 people, and one of the six is Ana. Explain why the number is the sum of two numbers
    in the row above. Put the steps in order.
  items:
  - Split the groups into those with Ana and those without her
  - 'Count each case: 10 ways with her, 10 ways without her'
  - Check that no group is in both cases, so that you may add
  - 'Add the two cases: 20 groups'
  reference_answer: 'The two cases are the two numbers above: $\binom{5}{2} = 10$ and $\binom{5}{3} = 10$.'
  difficulty: 2
- key: pigeonhole-principle-distinguish-1
  concept: pigeonhole-principle
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: There are 40 people in a room. Which statement can you be sure of?
  options:
  - text: Somebody was born in January
    note: January may be empty. The principle does not say which box is full.
  - text: Two people have the same birthday
    note: This is likely, at about 89 percent, but not sure. There are more dates than people.
  - text: Some month has at least 4 birthdays
    correct: true
  reference_answer: 3 in each of the 12 months would make only 36. Likely and certain are two different things.
  difficulty: 3
- key: pigeonhole-principle-transfer-1
  concept: pigeonhole-principle
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A hash table has 1,000 slots, and a function sends each key to a slot. A programmer says: "My function
    is so good that 1,200 keys will never collide." What do you answer?'
  options:
  - text: It is possible with a very good function
    note: No function can place 1,200 keys in 1,000 slots without a repeat.
  - text: It is possible if the keys are chosen well
    note: Whatever the keys are, there are more keys than slots.
  - text: At least two keys will share a slot
    correct: true
  reference_answer: Keys are the pigeons, slots the holes. In fact, collisions come much earlier than at 1,001 keys.
    So every hash table needs a plan for them.
  difficulty: 4
- key: pascals-triangle-distinguish-1
  concept: pascals-triangle
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: $\binom{9}{4} = 126$ and $\binom{9}{3} = 84$. Which number do you get by adding the two?
  options:
  - text: $\binom{9}{7}$
    note: Adding does not add the places. Which row lies below row 9?
  - text: $\binom{10}{4}$
    correct: true
  - text: $\binom{18}{7}$
    note: Rows and places are not added. Think of one person who is in the group or not.
  reference_answer: '$126 + 84 = 210$ stands in the row below, between the two. Choose 4 of 10 people: without Ana,
    4 of 9, and with Ana, 3 of 9.'
  difficulty: 3
- key: pascals-triangle-transfer-1
  concept: pascals-triangle
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: You toss a fair coin 5 times. How many of the 32 results have exactly 2 heads?
  answer: 10
  tolerance: 0
  unit: results
  reference_answer: 'Choose the 2 of the 5 tosses that show heads: $\binom{5}{2} = 10$. So the chance is $\frac{10}{32}$,
    a little under one third.'
  difficulty: 4
---

## Somebody has to share {#pigeonhole-principle}
<!-- locator: Idea 1 -->
<!-- concept: pigeonhole-principle -->
<!-- level: beginner -->

A drawer holds black socks and blue socks, all mixed up. It is dark. How many must you take to be *sure* of a pair in one colour?

Three. There are only two colours. If you hold three socks, two of them must share a colour.

This is the **pigeonhole principle**: if there are more pigeons than holes, some hole has at least two pigeons.

It sounds too simple to be useful. But look: among 367 people, two must have the same birthday, because there are at most 366 dates. You know this without asking anybody.

It does not tell you *which* two, or which date. It says only that there must be a pair.

<!-- level: intermediate -->

**The pigeonhole principle.** If more than $n$ things go into $n$ boxes, some box holds at least two things.

The skill lies in choosing the boxes. In every use, ask: what are the things, and what are the boxes?

- 367 people and 366 dates: two people share a birthday.
- 11 whole numbers and 10 last digits: two numbers end in the same digit, so their difference is divisible by 10.

There is a stronger form. If 25 people were born in 12 months, some month has at least 3 of them, because 2 in each month would make only 24. In general, some box holds at least the average, rounded up.

The principle proves that a pair exists. It does not find it, and it does not say that a repeat is unlikely with fewer things. Step through the boxes.

<!-- level: advanced -->

A useful consequence: **no program can make every file shorter** without losing anything. There are $2^n$ files with $n$ bits, but only $2^n - 1$ files with fewer bits, since $1 + 2 + 4 + \dots + 2^{n-1} = 2^n - 1$. If every file with $n$ bits became shorter, two would become the same, and you could not get both back. Compression works because real files are not random.

In the language of functions: from a larger finite set to a smaller one, no function is [one-to-one](concept:one-to-one-and-onto). That is why [hash tables](concept:hash-collisions) have to deal with collisions.

Repeats usually come long before they are certain. You need 367 people to be sure of a shared birthday. But with only 23 people the chance is already above one half, if all days are equally likely. This is called the birthday paradox.


## A triangle of choices {#pascals-triangle}
<!-- locator: Idea 2 -->
<!-- concept: pascals-triangle -->
<!-- level: beginner -->

Write a 1 at the top. In each new row, begin and end with a 1. Each number in between is the sum of the two above it:

```
        1
      1   1
    1   2   1
  1   3   3   1
1   4   6   4   1
```

This is **Pascal's triangle**. The last row answers a question. You have 4 friends. In how many ways can you invite none, one, two, three or all of them? 1, 4, 6, 4, 1.

Why does adding work? Pick out one friend, Ana. To invite 2 of the 4, there are two cases. With Ana, choose 1 more from the other 3: that is 3 ways. Without Ana, choose 2 from the other 3: 3 ways again. Together that makes 6.

<!-- level: intermediate -->

In **Pascal's triangle** each number is the sum of the two above it. Count rows and places from 0. Then row $n$, place $k$ is $\binom{n}{k}$, the number of ways to choose $k$ out of $n$ things. Row 4 is 1, 4, 6, 4, 1, so $\binom{4}{2} = 6$.

**Why adding works.** Choose $k$ out of $n$ people, one of whom is Ana. There are two separate cases:

- With Ana: choose $k - 1$ from the other $n - 1$.
- Without Ana: choose all $k$ from the other $n - 1$.

$$\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$$

Add up a whole row: $1 + 4 + 6 + 4 + 1 = 16 = 2^4$. That is the number of all [subsets](concept:subsets), sorted by size.

For large $n$, the triangle is slow by hand, and the formula with factorials is quicker.

<!-- level: advanced -->

The numbers also appear when you multiply out:

$$(x + y)^4 = x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4$$

Each term takes $x$ or $y$ from each of the 4 brackets. To get $x^2y^2$, choose the 2 brackets that give $y$: $\binom{4}{2} = 6$ ways. This is the **binomial theorem**, and it gives the numbers the name binomial coefficients.

Divide row $n$ by $2^n$ and you have the chances of 0, 1, 2 and so on heads in $n$ tosses. For large $n$, the row takes the shape of the [bell curve](concept:normal-distribution).

The triangle carries Blaise Pascal's name, but it is much older. It was known in India, in Persia and in China centuries before he wrote about it in the 1650s. For programmers it is a first example of [storing partial results](concept:dynamic-programming): each number is built once from two that you already have.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on counting.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: chapter 3, Counting.
