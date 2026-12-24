---
slug: defined-by-itself
title: Defined by itself
objectives:
- Read a definition that uses itself, and find where it stops
- Turn a problem into an equation about a smaller version of it
concepts:
- recursive-definitions
- recurrences
exercises:
- key: recursive-definitions-recall-1
  concept: recursive-definitions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does every recursive definition need, so that it comes to an end?
  options:
  - text: A base case that the steps reach
    correct: true
  - text: A formula that gives the result without any steps
    note: That would be useful, but the definition works without it.
  - text: A step in which the case gets larger each time
    note: Then it moves away from the base case.
  reference_answer: The base case is answered directly, and every step has to lead towards it.
  difficulty: 1
- key: recursive-definitions-recall-2
  concept: recursive-definitions
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A list of numbers is defined by $a_0 = 3$ and $a_n = a_{n-1} + 4$. What is $a_3$?
  answer: 15
  tolerance: 0
  reference_answer: $a_1 = 7$, $a_2 = 11$, $a_3 = 15$.
  difficulty: 1
- key: recursive-definitions-apply-1
  concept: recursive-definitions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What does this program print?

    ```python
    def f(n):
        if n == 0:
            return 1
        return 2 * f(n - 1)

    print(f(5))
    ```
  answer: 32
  tolerance: 0
  reference_answer: 'Each step doubles, and the base case gives 1: $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 1 =
    32$.'
  difficulty: 2
- key: recursive-definitions-apply-2
  concept: recursive-definitions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A function is defined by $g(0) = 0$ and $g(n) = 1 + g(n - 2)$ for $n \geq 1$. For which start does it
    never reach the base case?
  options:
  - text: $n = 7$
    correct: true
  - text: $n = 8$
    note: 8, 6, 4, 2, 0 reaches the base case.
  - text: $n = 100$
    note: Every even number comes down to 0 in steps of 2.
  reference_answer: From 7 you get 5, 3, 1 and then $-1$. The steps jump over 0. A second base case $g(1)$ would
    help.
  difficulty: 2
- key: recurrences-recall-1
  concept: recurrences
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a recurrence tell you?
  options:
  - text: How a value follows from earlier values
    correct: true
  - text: How large a value is, without any starting values
    note: The rule alone is not enough. It needs a place to begin.
  - text: How many times a loop in a program is repeated
    note: It can describe the cost of a program, but it is an equation about a list of values.
  reference_answer: Together with the starting values, it fixes the whole list.
  difficulty: 1
- key: recurrences-recall-2
  concept: recurrences
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A list begins with $t_0 = 0$ and follows $t_n = 2t_{n-1} + 1$. What is $t_4$?
  answer: 15
  tolerance: 0
  reference_answer: 0, 1, 3, 7, 15. Each value is one less than a power of 2.
  difficulty: 1
- key: recurrences-apply-1
  concept: recurrences
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You climb a staircase with 6 steps, taking 1 or 2 at a time. In how many ways can you do it?
  answer: 13
  tolerance: 0
  unit: ways
  reference_answer: '1, 2, 3, 5, 8, 13: each number is the sum of the two before it.'
  difficulty: 2
- key: recurrences-apply-2
  concept: recurrences
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Merge sort follows $T(n) = 2T(\frac n2) + n$ with $T(1) = 0$. What is $T(16)$?
  answer: 64
  tolerance: 0
  reference_answer: '$T(2) = 2$, $T(4) = 8$, $T(8) = 24$, $T(16) = 2 \cdot 24 + 16 = 64$. Or: 4 levels that cost
    16 each.'
  difficulty: 2
- key: recurrences-connect-1
  concept: recurrences
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: How many rows of 5 bits have no two 1s next to each other? Split them by the last bit. If it is 0, any
    good row of 4 may stand before it. If it is 1, the bit before it must be 0, and any good row of 3 may stand
    before that.
  answer: 13
  tolerance: 0
  unit: rows
  reference_answer: The two cases do not overlap, so the sum rule gives $b_5 = b_4 + b_3$. It begins with $b_1 =
    2$ and $b_2 = 3$, so 2, 3, 5, 8, 13. It is the recurrence of the staircase with another start.
  difficulty: 3
- key: recursive-definitions-do-1
  concept: recursive-definitions
  kind: check
  dimension: application
  format: order
  prompt: Python calculates factorial(2) with the recursive function. Put the steps in order.
  items:
  - factorial(2) needs factorial(1)
  - factorial(1) needs factorial(0)
  - factorial(0) is the base case and gives 1
  - factorial(1) gives 1 · 1 = 1
  - factorial(2) gives 2 · 1 = 2
  reference_answer: First it goes down to the base case, and then the results come back up.
  difficulty: 2
- key: recursive-definitions-do-2
  concept: recursive-definitions
  kind: check
  dimension: application
  format: blanks
  prompt: Define the sum of a list by itself.
  text: |-
    Base case: the sum of the empty list is {{0}}.
    Step: the sum of any other list is its first number {{plus}} the sum of {{the rest}}.
  decoys:
  - '1'
  - times
  - the whole list
  reference_answer: The rest is always shorter by one, so you get to the empty list. With "the whole list" it would
    never end.
  difficulty: 2
- key: recurrences-do-1
  concept: recurrences
  kind: check
  dimension: application
  format: blanks
  prompt: A code consists of short signals (1 second) and long ones (2 seconds). $c_n$ is the number of codes that
    take exactly $n$ seconds.
  text: |-
    If the last signal is short, the part before it takes {{n − 1}} seconds.
    If it is long, the part before it takes {{n − 2}} seconds.
    The two cases do not overlap, so {{add}} them.
  decoys:
  - n + 1
  - multiply
  - 2n
  reference_answer: $c_n = c_{n-1} + c_{n-2}$. It is the staircase again.
  difficulty: 2
- key: recurrences-do-2
  concept: recurrences
  kind: check
  dimension: application
  format: sort
  prompt: Match each program with the recurrence for its cost.
  groups:
    $T(n) = T(\frac n2) + 1$:
    - Compare once, then go on in one half
    - Halve a number until it is 1
    $T(n) = 2T(\frac n2) + n$:
    - Sort both halves, then merge them in one pass
    $T(n) = T(n-1) + 1$:
    - Look at the first item, then do the same with the rest
  reference_answer: Ask two things. How many smaller problems are there, and how large are they? And what work is
    left over?
  difficulty: 2
- key: recursive-definitions-distinguish-1
  concept: recursive-definitions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does this definition come to an end for every whole number $n \geq 0$?
  groups:
    It always ends:
    - $f(0) = 1$, and $f(n) = f(n-1) + 2$
    - $f(0) = 0$, and $f(n) = f(\lfloor n/2 \rfloor) + 1$
    It does not always end:
    - $f(0) = 1$, and $f(n) = f(n+1) - 2$
    - $f(1) = 1$, and $f(n) = f(n-2)$ for all other $n$
  reference_answer: Halving and rounding down brings every number to 0. In the last one, 4 goes to 2, 0, $-2$ and
    so on, and it misses the 1.
  difficulty: 3
- key: recursive-definitions-transfer-1
  concept: recursive-definitions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A box is either empty, or it holds exactly two smaller boxes. A nest of level 0 is one empty box. A nest
    of level $n$ is a box that holds two nests of level $n - 1$. How many boxes are there in a nest of level 5,
    counting all of them?
  answer: 63
  tolerance: 0
  unit: boxes
  reference_answer: $b_0 = 1$ and $b_n = 2b_{n-1} + 1$. That gives 1, 3, 7, 15, 31, 63.
  difficulty: 4
- key: recurrences-distinguish-1
  concept: recurrences
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: One program makes two calls with half of the items, and another makes two calls with one item less. Apart
    from that, both do one step. How do they compare for 1,000 items?
  options:
  - text: The first takes about 2,000 steps, the second more than there are atoms on Earth
    correct: true
  - text: Both take about the same time, since both make two calls each time
    note: What matters is how fast the problem shrinks. Halving reaches the end after 10 levels, and taking one
      away after 1,000.
  - text: The second one is faster, since it only has to handle one item each time
    note: Each call doubles the number of open problems, and this happens 1,000 times.
  reference_answer: The calls double on every level. 10 levels give about $2^{10}$ calls, and 1,000 levels give
    about $2^{1000}$.
  difficulty: 3
- key: recurrences-transfer-1
  concept: recurrences
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: You cover a strip of 2 by 7 squares with dominoes of 2 by 1. At the right end, there is either one upright
    domino, or two lying ones on top of each other. In how many ways can you cover the strip?
  answer: 21
  tolerance: 0
  unit: ways
  reference_answer: 'An upright domino leaves a strip of length $n - 1$, and two lying ones leave $n - 2$. It is
    the recurrence of the staircase: 1, 2, 3, 5, 8, 13, 21.'
  difficulty: 4
---

## A smaller copy inside {#recursive-definitions}
<!-- locator: Idea 1 -->
<!-- concept: recursive-definitions -->
<!-- level: beginner -->

How large is a folder on your computer? Add the sizes of its files, and the sizes of the folders inside it. And how large is a folder inside it? The same rule again.

The rule uses itself. That sounds like going round in a circle, but each time the folder is **smaller**. At some point there is a folder with no folders in it, and there the rule stops.

A definition like this is called **recursive**. It needs two parts:

- a **base case**, which is answered directly
- a **step**, which uses a smaller case

Russian dolls work like this: open one, and there is a smaller one, until you reach the doll that does not open. But dolls are only opened, while a definition also has to put the answers together on the way back.

<!-- level: intermediate -->

A **recursive definition** has a base case and a step. The factorial, for example:

- Base: $0! = 1$
- Step: $n! = n \cdot (n-1)!$ for $n \geq 1$

To find $3!$, go down to the base and then back up: $3! = 3 \cdot 2! = 3 \cdot 2 \cdot 1! = 3 \cdot 2 \cdot 1 \cdot 0! = 6$.

```python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
```

The step must lead towards the base case. Without a base case the chain never ends. With one that is never reached, it does not end either: `factorial(-1)` asks for $-2$, then $-3$, and Python stops it with an error.

<!-- level: advanced -->

Things can be defined this way too, not only numbers. A list is either empty, or an item followed by a list. A [folder tree](concept:tree-depth-first-search) is a folder with a collection of folder trees. When the data is recursive, a function on it usually has the same shape: one case for each line of the definition.

Such definitions come with their own way of proof. Show that something holds for the base case. Then show that each step keeps it. Then it holds for everything the definition can build. This is called structural induction, and [ordinary induction](concept:mathematical-induction) is the case of the whole numbers.

Not every rule that ends is known to end. Take a number. If it is even, halve it. If it is odd, triple it and add 1. Repeat. Does every positive start reach 1? For all numbers tested so far it does, but nobody has a proof. This is the Collatz problem.


## How long will it take? {#recurrences}
<!-- locator: Idea 2 -->
<!-- concept: recurrences -->
<!-- level: beginner -->

You climb a staircase, taking 1 or 2 steps at a time. In how many ways can you climb 4 steps?

Look at your **last** move. Either it was 1 step, and before it you stood on step 3. Or it was 2 steps, and before it you stood on step 2. These cases never overlap, so add them:

ways to 4 = ways to 3 + ways to 2

There is 1 way to climb 1 step and there are 2 ways to climb 2. So 3 steps have 2 + 1 = 3 ways, and 4 steps have 3 + 2 = 5.

An equation like this is called a **recurrence**. You do not solve the whole problem at once. You ask only: how does it depend on a smaller one?

This works only if you know the first values. The rule alone does not say where to begin.

<!-- level: intermediate -->

A **recurrence** gives each value from earlier ones. It also needs starting values. The staircase: $w_1 = 1$, $w_2 = 2$ and $w_n = w_{n-1} + w_{n-2}$. That gives 1, 2, 3, 5, 8, 13.

Recurrences tell you the cost of programs that call themselves. [Merge sort](concept:merge-sort) sorts two halves and then merges them, which takes about $n$ steps:

$$T(n) = 2\,T\!\left(\tfrac{n}{2}\right) + n, \quad T(1) = 0$$

For 8 items: one merge of 8, two merges of 4, four merges of 2. Each level costs 8. There are 3 levels, since 8 can be halved 3 times. So $T(8) = 24$.

In general there are $\log_2 n$ levels of cost $n$ each: $T(n) = n \log_2 n$. This is exact if $n$ is a power of 2.

<!-- level: advanced -->

Small changes in a recurrence change everything. Compare three programs:

- $T(n) = T(\frac n2) + 1$: one half, little extra work. This is [binary search](concept:binary-search), with about $\log_2 n$ steps.
- $T(n) = 2T(\frac n2) + n$: both halves, and a pass over all items. About $n \log_2 n$.
- $T(n) = 2T(n-1) + 1$: two copies that are only one smaller. This is $2^n - 1$, the number of moves in the Tower of Hanoi puzzle. With $T(0) = 0$ you get 1, 3, 7, 15.

To solve one, unfold it: draw the calls as a tree, and add the work on each level. If the levels cost the same, multiply by their number. If they grow or shrink by a fixed factor, you have a [geometric sum](concept:geometric-sums), and the largest level decides.

If you turn $w_n = w_{n-1} + w_{n-2}$ into a function word for word, it solves the same small cases again and again, and the number of calls grows exponentially. Storing each result once repairs this. That is [dynamic programming](concept:dynamic-programming).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on recurrences.
- [How to Design Programs](https://htdp.org/), a free textbook, on functions that follow the shape of recursive data.
