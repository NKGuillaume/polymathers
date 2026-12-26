---
slug: the-rule-behind-the-list
title: The rule behind the list
objectives:
- Find the rule for the nth term of a list with a fixed step or a fixed factor
- Read and write sums with the sum sign
concepts:
- sequence-rules
- summation-notation
exercises:
- key: sequence-rules-recall-1
  concept: sequence-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A list has the rule $a_n = 4n - 1$.
  typed: true
  accept:
  - - Place
    - position
    - Position
    - index
    - number
    - place number
  - []
  text: In $a_7$, the 7 is the {{place}} of the term in the list. Its value is {{27}}.
  decoys:
  - value
  - '46'
  replies:
  - piece: value
    note: The value comes out of the rule. The 7 goes in.
  - piece: '46'
    note: That puts the 7 behind the 4. But $4n$ means 4 times $n$.
  reference_answer: '$a_7 = 4 \cdot 7 - 1 = 27$: the seventh term is 27.'
  difficulty: 1
- key: sequence-rules-recall-2
  concept: sequence-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Find the rule for 8, 11, 14, 17 and so on.
  typed: true
  text: $a_n =$ {{3}} $\cdot\, n +$ {{5}}
  decoys:
  - '8'
  - '11'
  replies:
  - piece: '8'
    note: 8 is the first term. At $n = 1$ one step is already in the rule, so start one step earlier.
  - piece: '11'
    note: 11 is the second term. Look at the step from term to term.
  reference_answer: 'The step is 3. For $n = 1$ the rule has to give 8, so $3 + 5$. Check: $a_4 = 12 + 5 = 17$.'
  difficulty: 1
- key: sequence-rules-apply-1
  concept: sequence-rules
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list begins 7, 12, 17, 22. The step stays the same. What is the 30th term?
  answer: 152
  tolerance: 0
  reference_answer: 'From term 1 to term 30 there are 29 steps of 5: $7 + 29 \cdot 5 = 152$. The rule is $a_n =
    5n + 2$.'
  difficulty: 2
- key: summation-notation-recall-1
  concept: summation-notation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Read the sum $\sum_{n=2}^{6} n^2$.
  typed: true
  text: The first number for $n$ is {{2}}, and the last is {{6}}. The sum has {{5}} terms.
  decoys:
  - '4'
  - '36'
  replies:
  - piece: '4'
    note: $6 - 2 = 4$ counts the steps. Both ends count, so there is one term more.
  - piece: '36'
    note: 36 is the last term, $6^2$. The question is about $n$.
  reference_answer: '$n$ is 2, 3, 4, 5 and 6: five numbers, so five terms.'
  difficulty: 1
- key: summation-notation-recall-2
  concept: summation-notation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $\sum_{n=1}^{3} 2n$?
  answer: 12
  tolerance: 0
  reference_answer: 'Put in 1, 2 and 3: $2 + 4 + 6 = 12$.'
  difficulty: 1
- key: summation-notation-apply-1
  concept: summation-notation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is $\sum_{k=1}^{4} (k^2 + 1)$?
  answer: 34
  tolerance: 0
  reference_answer: $2 + 5 + 10 + 17 = 34$. The 1 belongs to the bracket, so it is added four times.
  difficulty: 2
- key: summation-notation-connect-1
  concept: summation-notation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: You train for 10 minutes in the first week. Each week you train 5 minutes more than the week before. How
    many minutes is that in the first 6 weeks together?
  answer: 135
  tolerance: 0
  unit: minutes
  reference_answer: Week $n$ has $5n + 5$ minutes. So you need $\sum_{n=1}^{6} (5n + 5) = 10 + 15 + 20 + 25 + 30
    + 35 = 135$. Week 6 alone has only 35.
  difficulty: 3
- key: sequence-rules-do-1
  concept: sequence-rules
  kind: check
  dimension: application
  format: blanks
  prompt: The list 6, 10, 14 goes on with the same step.
  text: The step is {{4}}, so the next term is {{18}}. The rule is $a_n = 4n +$ {{2}}.
  decoys:
  - '6'
  - '20'
  replies:
  - piece: '6'
    note: 'Test it with $n = 1$: $4 + 6$ is 10, but the first term is 6.'
  - piece: '20'
    note: 20 is $6 + 14$. Add the step to the last term.
  reference_answer: $14 + 4 = 18$. And $4 \cdot 1 + 2 = 6$, so the rule fits the first term.
  difficulty: 2
- key: sequence-rules-do-2
  concept: sequence-rules
  kind: check
  dimension: application
  format: sort
  prompt: How does each list go from term to term?
  groups:
    Fixed step:
    - 5, 8, 11, 14
    - 20, 15, 10, 5
    Fixed factor:
    - 3, 6, 12, 24
    - 80, 40, 20, 10
    Neither:
    - 1, 4, 9, 16
    - 1, 2, 4, 7
  replies:
  - piece: 5, 8, 11, 14
    note: Each term is 3 more than the one before.
  - piece: 20, 15, 10, 5
    note: The step is $-5$. A step may be negative.
  - piece: 3, 6, 12, 24
    note: Each term is twice the one before. The steps 3, 6, 12 grow.
  - piece: 80, 40, 20, 10
    note: The factor is $\frac{1}{2}$. The steps shrink.
  - piece: 1, 4, 9, 16
    note: The steps are 3, 5, 7. These are the squares.
  - piece: 1, 2, 4, 7
    note: The steps are 1, 2, 3. It starts like doubling, but 7 is not 8.
  reference_answer: Subtract neighbours to test for a fixed step. Divide neighbours to test for a fixed factor.
  difficulty: 2
- key: sequence-rules-solve-3
  concept: sequence-rules
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You save 50 euros in month 1, and each month 8 euros more than the month before. How much do you save
    in month 12? Find the wrong line and fix it.
  wrong: 2
  fix: 'Month 12: $50 + 11 \cdot 8 = 138$ euros'
  lines:
  - 'Month 1: 50 euros'
  - 'Each step: 8 euros more'
  - 'Month 12: $50 + 12 \cdot 8 = 146$ euros'
  decoys:
  - 'Month 12: $50 + 13 \cdot 8 = 154$ euros'
  - 'Month 12: $50 \cdot 11 + 8 = 558$ euros'
  replies:
  - piece: 'Month 12: $50 + 13 \cdot 8 = 154$ euros'
    note: Count the steps from month 1 to month 12. There are fewer than 12.
  - piece: 'Month 12: $50 \cdot 11 + 8 = 558$ euros'
    note: The 50 is there once, and the 8 comes again and again.
  reference_answer: Month 1 has no step yet, so month 12 has 11 steps. Like posts and gaps in a fence.
  difficulty: 2
- key: summation-notation-do-1
  concept: summation-notation
  kind: check
  dimension: application
  format: blanks
  prompt: Write $4 + 7 + 10 + 13 + 16$ with a sum sign.
  text: The step is 3, so each term is $3n +$ {{1}}. Then $n$ runs from 1 to {{5}}. The value of the sum is {{50}}.
  decoys:
  - '4'
  - '16'
  replies:
  - piece: '4'
    note: With $3n + 4$ the first term would be 7.
  - piece: '16'
    note: 16 is the last *term*. Above the sign stands the last $n$.
  reference_answer: '$\sum_{n=1}^{5} (3n + 1) = 50$. Check the ends: $3 \cdot 1 + 1 = 4$ and $3 \cdot 5 + 1 = 16$.'
  difficulty: 2
- key: summation-notation-do-2
  concept: summation-notation
  kind: check
  dimension: application
  format: fix
  prompt: Somebody splits $\sum_{n=1}^{4} (2n + 3)$ into two sums. Find the wrong line and fix it.
  wrong: 1
  fix: $\sum_{n=1}^{4} 3 = 3 + 3 + 3 + 3 = 12$
  lines:
  - $\sum_{n=1}^{4} 2n = 2 + 4 + 6 + 8 = 20$
  - $\sum_{n=1}^{4} 3 = 3$
  - Then add the two results.
  decoys:
  - $\sum_{n=1}^{4} 3 = 1 + 2 + 3 + 4 = 10$
  - $\sum_{n=1}^{4} 3 = 3 + 4 = 7$
  replies:
  - piece: $\sum_{n=1}^{4} 3 = 1 + 2 + 3 + 4 = 10$
    note: That adds up $n$. Here a 3 is added each time.
  - piece: $\sum_{n=1}^{4} 3 = 3 + 4 = 7$
    note: The 4 says where $n$ stops. It is not added.
  reference_answer: The 3 is added once for each $n$, although no $n$ stands beside it. Together the sum is $20
    + 12 = 32$.
  difficulty: 2
- key: summation-notation-solve-3
  concept: summation-notation
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Work out $\sum_{n=1}^{3} (5n - 2)$. Put the lines in order. One line is wrong and stays out.
  items:
  - $\sum_{n=1}^{3} (5n - 2)$
  - $= (5 \cdot 1 - 2) + (5 \cdot 2 - 2) + (5 \cdot 3 - 2)$
  - $= 3 + 8 + 13$
  - $= 24$
  decoys:
  - $= 5 \cdot 6 - 2$
  replies:
  - piece: $= 5 \cdot 6 - 2$
    note: The 2 is taken away in each of the three terms, and not only once.
  - piece: $= 24$
    before: $= 3 + 8 + 13$
    note: The single number is the result. It comes last.
  - piece: $= 3 + 8 + 13$
    before: $= (5 \cdot 1 - 2) + (5 \cdot 2 - 2) + (5 \cdot 3 - 2)$
    note: Put in the numbers first. Then work out each bracket.
  reference_answer: Put in 1, 2 and 3, work out each term, then add.
  difficulty: 2
- key: sequence-rules-distinguish-1
  concept: sequence-rules
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The seats in row $n$ of a theatre are $a_n = 3n + 17$. Do you put a number in for $n$, or do you look
    for $n$?
  groups:
    The place $n$ is known:
    - How many seats has row 12?
    - Find $a_{20}$
    - Has row 8 more than 40 seats?
    The place $n$ is wanted:
    - Which row has 50 seats?
    - Solve $a_n = 65$
    - From which row on are there more than 100 seats?
  replies:
  - piece: How many seats has row 12?
    note: 'The row is known: $n = 12$. You look for the seats.'
  - piece: Find $a_{20}$
    note: The small number is the place, so $n = 20$.
  - piece: Has row 8 more than 40 seats?
    note: The row is known. Work out $a_8 = 41$ and compare.
  - piece: Which row has 50 seats?
    note: 50 is a number of seats. Solve $3n + 17 = 50$, so $n = 11$.
  - piece: Solve $a_n = 65$
    note: 65 is a term. You look for its place, $n = 16$.
  - piece: From which row on are there more than 100 seats?
    note: You look for the first $n$ with $3n + 17 > 100$. It is 28.
  reference_answer: If the place is known, put it in. If the term is known, you have an equation for $n$.
  difficulty: 3
- key: sequence-rules-transfer-1
  concept: sequence-rules
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: In a program, the items of a list are numbered from 0. Item 0 is 10, item 1 is 13, item 2 is 16, and so
    on with the same step. What is item 50?
  answer: 160
  tolerance: 0
  reference_answer: 'Item 0 has no step yet, so item 50 has exactly 50 steps: $10 + 50 \cdot 3 = 160$. If the count
    starts at 0, the number of steps is $n$, and not $n - 1$.'
  difficulty: 3
- key: summation-notation-distinguish-1
  concept: summation-notation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these have the same value as $\sum_{n=1}^{3} n^2$?
  groups:
    The same value:
    - $\sum_{k=1}^{3} k^2$
    - $\sum_{n=0}^{3} n^2$
    - $1 + 4 + 9$
    Another value:
    - $\sum_{n=1}^{3} 2n$
    - $\left(\sum_{n=1}^{3} n\right)^2$
    - $\sum_{n=1}^{4} n^2$
  replies:
  - piece: $\sum_{k=1}^{3} k^2$
    note: Only the letter has changed.
  - piece: $\sum_{n=0}^{3} n^2$
    note: The extra term is $0^2 = 0$. It changes nothing.
  - piece: $1 + 4 + 9$
    note: These are the three squares, one by one.
  - piece: $\sum_{n=1}^{3} 2n$
    note: $n^2$ is $n$ times $n$, and not 2 times $n$. This is $2 + 4 + 6 = 12$.
  - piece: $\left(\sum_{n=1}^{3} n\right)^2$
    note: 'Here you add first and then square: $6^2 = 36$.'
  - piece: $\sum_{n=1}^{4} n^2$
    note: One more term, 16. This is 30.
  reference_answer: The value is 14. Ask what is added, from where, and up to where. The name of the letter does
    not matter.
  difficulty: 3
- key: summation-notation-transfer-1
  concept: summation-notation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: |-
    What does this program work out?

    ```python
    total = 0
    for n in range(1, 10):
        total += n * n
    ```
  options:
  - text: $\sum_{n=1}^{9} n^2$
    correct: true
  - text: $\sum_{n=1}^{10} n^2$
    note: '`range(1, 10)` stops before 10. The last `n` is 9.'
  - text: $\sum_{n=1}^{9} 2n$
    note: '`n * n` is $n^2$. For $n = 3$ it is 9, and not 6.'
  - text: $\left(\sum_{n=1}^{9} n\right)^2$
    note: The program squares each number first and then adds.
  reference_answer: '`n` runs from 1 to 9, and each time $n^2$ is added.'
  difficulty: 3
---

## Seats in row ten {#sequence-rules}
<!-- locator: Idea 1 -->
<!-- concept: sequence-rules -->
<!-- level: beginner -->

In a theatre, row 1 has 20 seats, row 2 has 23, row 3 has 26 and row 4 has 29. Each row has 3 seats more than the one before.

How many seats has row 10? You need not write down all the rows. From row 1 to row 10 there are 9 steps, and each step adds 3:

$$20 + 9 \cdot 3 = 47$$

The same idea works for every row. Row $n$ has $3n + 17$ seats. Try it: for $n = 1$ you get 20, and for $n = 10$ you get 47.

<!-- level: intermediate -->

A **sequence** is a list in a fixed order. The **rule for the nth term** gives the term $a_n$ directly from its place $n$. So $a_4 = 29$ says: the fourth term is 29.

- **Fixed step** $d$: $a_n = a_1 + (n - 1) \cdot d$
- **Fixed factor** $r$: $a_n = a_1 \cdot r^{n-1}$

Take 5, 9, 13, 17. The step is 4, so $a_n = 5 + (n - 1) \cdot 4 = 4n + 1$. Check: $a_3 = 13$.

Take 2, 6, 18, 54. The factor is 3, so $a_n = 2 \cdot 3^{n-1}$, and $a_5 = 2 \cdot 81 = 162$.

Why $n - 1$? A fence with 10 posts has only 9 gaps. The terms are the posts, and the steps are the gaps. The picture stops here: a fence has an end, but a sequence may go on for ever.

<!-- level: advanced -->

Some lists have neither a fixed step nor a fixed factor. The squares 1, 4, 9, 16 have the rule $a_n = n^2$.

The first few terms never settle the rule. After 1, 2, 4 may come 8, if the numbers double. Or 7, if the steps are 1, 2, 3.

A list may also be described by how each term follows from the one before, such as $a_{n+1} = a_n + 3$. That is a [recursive definition](concept:recursive-definitions). For row 100 you then have to go through all the rows before it.

Many programming languages count places from 0. Then the first term is `a[0]`, and the theatre has the rule $3n + 20$. Always test a rule with the first term.


## A loop in one sign {#summation-notation}
<!-- locator: Idea 2 -->
<!-- concept: summation-notation -->
<!-- level: beginner -->

How many seats have the first four rows together? $20 + 23 + 26 + 29 = 98$.

For 40 rows, nobody wants to write that down. There is a short way:

$$\sum_{n=1}^{4} (3n + 17) = 98$$

Read it like this: "Let $n$ be 1, 2, 3 and 4. Work out $3n + 17$ each time. Add up the results."

The large sign is the Greek letter sigma, an S for "sum". Below it stands where to start, and above it where to stop. For 40 rows, only the 4 becomes a 40.

<!-- level: intermediate -->

The **sum sign** $\sum$ tells you to put in every whole number from the lower one to the upper one, and to add the results.

$$\sum_{k=2}^{5} k^2 = 2^2 + 3^2 + 4^2 + 5^2 = 54$$

These are $5 - 2 + 1 = 4$ terms, as both ends count. The letter does not matter: $k$, $n$ and $i$ do the same job.

It is a loop in a program:

```python
total = 0
for n in range(1, 5):
    total += 3 * n + 17
```

Python's `range(1, 5)` stops *before* 5, so `n` is 1, 2, 3 and 4. The picture stops here: a loop can do anything, but a sum sign only adds.

<!-- level: advanced -->

A sum may be split, and a constant factor may move to the front:

$$\sum_{n=1}^{4} (3n + 17) = 3\sum_{n=1}^{4} n + \sum_{n=1}^{4} 17$$

That is $3 \cdot 10 + 4 \cdot 17 = 98$. Note the last part: 17 is added *four times*, although it contains no $n$.

Products do not split. $\sum n^2$ from 1 to 4 is 30, but $\left(\sum n\right)^2$ is $10^2 = 100$.

For long sums there are shortcuts, such as pairing the first term with the last in [arithmetic sums](concept:arithmetic-sums). All 40 rows have $40 \cdot \frac{20 + 137}{2} = 3140$ seats.

If the upper number is smaller than the lower one, there is nothing to add, and the sum is 0.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Discrete Mathematics: An Open Introduction](https://discrete.openmathbooks.org/dmoi3/sec_seq_intro.html) by Oscar Levin, third edition, an open textbook: see the chapter on sequences.
- [Discrete Mathematics](/pathways/discrete-mathematics), our pathway: the lesson "Adding up a long list" teaches shortcuts for long sums.
