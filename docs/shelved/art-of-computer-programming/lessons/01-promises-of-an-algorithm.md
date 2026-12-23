---
slug: promises-of-an-algorithm
title: A recipe that keeps its promise
objectives:
- Run Euclid's algorithm by hand, and say why it always stops
- Use an invariant to show that a loop does its job
concepts:
- euclids-algorithm
- loop-invariants
exercises:
- key: euclids-algorithm-recall-1
  concept: euclids-algorithm
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why must Euclid's algorithm come to an end?
  options:
  - text: The remainder gets smaller, but never negative
    correct: true
  - text: The two numbers get closer to each other
    note: They need not. From (30, 24) the next pair is (24, 6), which is further apart.
  - text: The loop runs a fixed number of rounds
    note: The number of rounds depends on the two inputs.
  reference_answer: A whole number that shrinks in every round must reach 0.
  difficulty: 1
- key: euclids-algorithm-recall-2
  concept: euclids-algorithm
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is the greatest common divisor of 56 and 21?
  answer: 7
  tolerance: 0
  reference_answer: (56, 21), (21, 14), (14, 7), (7, 0). The answer is 7.
  difficulty: 1
- key: euclids-algorithm-apply-1
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    How many rounds does the loop make for `gcd(48, 20)`?
    ```python
    def rounds(a, b):
        n = 0
        while b != 0:
            a, b = b, a % b
            n += 1
        return n
    print(rounds(48, 20))
    ```
  answer: 3
  tolerance: 0
  unit: rounds
  reference_answer: '(48, 20), (20, 8), (8, 4), (4, 0): three steps from the first pair to the last.'
  difficulty: 2
- key: loop-invariants-recall-1
  concept: loop-invariants
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When must a loop invariant be true?
  options:
  - text: Before the loop, and after each round
    correct: true
  - text: Only once the loop has come to its end
    note: Then you could not argue from one round to the next.
  - text: At every single line of the loop's body
    note: Inside a round it may be false for a moment.
  reference_answer: True at the start and kept by each round, so true at the end.
  difficulty: 1
- key: loop-invariants-recall-2
  concept: loop-invariants
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an invariant alone *not* show?
  options:
  - text: That the loop stops
    correct: true
  - text: That a result is right if the loop stops
    note: That is just what an invariant is good for.
  - text: That a statement survives every round
    note: This is what makes it an invariant.
  reference_answer: Stopping needs a second argument, about something that shrinks.
  difficulty: 1
- key: loop-invariants-apply-1
  concept: loop-invariants
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    In this loop, which statement is true before the loop and after every round?
    ```python
    s, i = 0, 0
    while i < 10:
        i += 1
        s += i
    ```
  options:
  - text: '`s` is the sum of the numbers from 1 to `i`'
    correct: true
  - text: '`s` is the sum of the numbers from 1 to 10'
    note: This is true only after the last round.
  - text: '`s` is larger than `i` in every single case'
    note: At the start both are 0, and after one round both are 1.
  reference_answer: At the end `i` is 10, so the invariant tells you that `s` is the sum from 1 to 10.
  difficulty: 2
- key: loop-invariants-connect-1
  concept: loop-invariants
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which statement is the invariant that proves Euclid's algorithm right?
  options:
  - text: The pair always has the same greatest common divisor
    correct: true
  - text: The first number is always a multiple of the second
    note: This holds only at the end, if at all. 84 is no multiple of 30.
  - text: The second number is smaller after each of the rounds
    note: This is true and shows that the loop stops, but not that the result is right.
  reference_answer: At the end the pair is (g, 0), whose greatest common divisor is g. So g was the answer from
    the start.
  difficulty: 3
- key: euclids-algorithm-do-1
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: blanks
  prompt: Follow gcd(48, 20) step by step.
  code: true
  text: |-
    a, b = 48, 20
    a, b = 20, {{8}}
    a, b = 8, {{4}}
    a, b = 4, {{0}}
  decoys:
  - '12'
  - '2'
  - '28'
  reference_answer: Each new b is the remainder of the old pair. When it is 0, the answer is a, which is 4.
  difficulty: 2
- key: euclids-algorithm-do-2
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: sort
  prompt: Is each recipe an algorithm? If not, what is missing?
  groups:
    All in order:
    - Subtract 5 from 23 until the result is below 5
    It never ends:
    - Start at 1, and add 2 until you have exactly 10
    A step is not clear:
    - Add a suitable amount of salt
  reference_answer: '1, 3, 5, 7, 9, 11: the second recipe jumps over the 10 and goes on for ever.'
  difficulty: 2
- key: euclids-algorithm-solve-3
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the greatest common divisor of two positive numbers. Find the wrong line and
    fix it.
  code: true
  lines:
  - 'def gcd(a, b):'
  - '    while b != 0:'
  - '        a, b = b, a - b'
  - '    return a'
  wrong: 2
  fix: '        a, b = b, a % b'
  decoys:
  - '        a, b = b, a // b'
  - '        a, b = a % b, b'
  reference_answer: The remainder is always smaller than b and never negative. A single difference is neither for
    sure.
  difficulty: 2
- key: loop-invariants-do-1
  concept: loop-invariants
  kind: check
  dimension: application
  format: blanks
  prompt: Divide 17 by 5 with subtractions. Keep 17 == q * 5 + r true in every line.
  code: true
  text: |-
    q = 0   r = 17
    q = 1   r = {{12}}
    q = 2   r = {{7}}
    q = 3   r = {{2}}
  decoys:
  - '5'
  - '3'
  - '0'
  reference_answer: 'Now r is smaller than 5, so the loop stops: 17 divided by 5 is 3, remainder 2.'
  difficulty: 2
- key: loop-invariants-do-2
  concept: loop-invariants
  kind: check
  dimension: application
  format: order
  prompt: Put the proof that a loop works in order.
  items:
  - The claim is true before the first round
  - If it is true before a round, it is true after it
  - So it is true after the last round
  - With the reason for stopping, this gives the result
  reference_answer: 'It is induction: a first case, a step, and then the conclusion.'
  difficulty: 2
- key: loop-invariants-solve-3
  concept: loop-invariants
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Multiply by adding, for b at least 0. After each round, total + a * n should equal a * b. Find the line
    that breaks this, and fix it.
  code: true
  lines:
  - 'def times(a, b):'
  - '    total, n = 0, b'
  - '    while n > 0:'
  - '        total += n'
  - '        n -= 1'
  - '    return total'
  wrong: 3
  fix: '        total += a'
  decoys:
  - '        total += b'
  - '        total *= a'
  reference_answer: n falls by 1, so a * n falls by a. The total has to rise by the same amount.
  difficulty: 2
---

## The largest tile that fits {#euclids-algorithm}
<!-- locator: Idea 1 -->
<!-- concept: euclids-algorithm -->
<!-- level: beginner -->

A floor is 84 by 30 centimetres. You want to cover it with equal square tiles, as large as possible, without cutting any.

Try tiles of 30. Two of them fit along the long side, and a strip of 24 by 30 is left.

Now cover the strip. One tile of 24 fits, and a strip of 24 by 6 is left.

Tiles of 6 fill that strip exactly. And they fill all the larger squares too.

So the answer is 6. You never had to guess. You only asked, again and again: what is left over?

<!-- level: intermediate -->

The answer is the **greatest common divisor** of 84 and 30. **Euclid's algorithm** finds it with remainders:

```python
def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

For 84 and 30 the pairs are (84, 30), (30, 24), (24, 6), (6, 0). The result is 6.

*Why is it right?* If $a = qb + r$, then a number that divides $a$ and $b$ also divides $r$. And a number that divides $b$ and $r$ also divides $a$. So both pairs have the same common divisors.

*Why does it stop?* The remainder is always smaller than $b$, and never below 0. It cannot shrink for ever.

This is what we ask of an **algorithm**: clear steps that can really be carried out, a stated input and output, and an end.

<!-- level: advanced -->

Euclid described the method in the *Elements*, around 300 BC, with repeated subtraction in place of division. For 1,000,000 and 1, that means about a million subtractions, where one division is enough. The word "algorithm" is much younger. It comes from the name of the scholar al-Khwarizmi, who worked in Baghdad in the ninth century.

The slowest inputs for their size are neighbours in the Fibonacci sequence. For 55 and 34 the loop needs 8 rounds, while 1000 and 999 need only 2.

Must an algorithm end? Most definitions say so. A web server is meant to run for ever, so by that definition the server is not an algorithm, though each single answer it gives should come from one.


## What stays true all the time {#loop-invariants}
<!-- locator: Idea 2 -->
<!-- concept: loop-invariants -->
<!-- level: beginner -->

A jar holds 50 beans. You move them one by one into a bowl.

Everything keeps changing. The jar gets emptier, and the bowl gets fuller. But one thing never changes: *beans in the jar plus beans in the bowl make 50*.

It is true before you start: 50 and 0. Moving a bean keeps it true: one less here, one more there.

And when the jar is empty? Then the bowl must hold 50. You know this without counting the bowl.

A fact that survives every round is called an **invariant**.

<!-- level: intermediate -->

Division by repeated subtraction, for $a \ge 0$ and $b > 0$:

```python
def divide(a, b):
    q, r = 0, a
    while r >= b:
        r -= b
        q += 1
    return q, r
```

The **loop invariant**: $a = q \cdot b + r$ and $r \ge 0$. Check three things.

1. **Start**: $q = 0$ and $r = a$, so it is true.
2. **Step**: $r$ falls by $b$ and $q$ rises by 1, so the sum is the same. The loop only subtracts if $r \ge b$, so $r$ stays at 0 or above.
3. **End**: the loop has stopped, so $r < b$. Together with the invariant, $q$ is the quotient and $r$ the remainder.

This is mathematical induction over the number of rounds.

<!-- level: advanced -->

An invariant says nothing about *stopping*. With $b = 0$ the invariant above still holds in every round, and the loop runs for ever. The end needs its own argument, such as "$r$ falls in every round, and cannot fall below 0".

An invariant may also be true and useless. "$r \ge 0$" alone survives every round, but does not give the result. The art is to find a statement that is strong enough at the end and still survives each step. Between two lines of the loop body it may be false for a moment. That is allowed.

A proof covers all inputs, a test only those you tried. But a proof is about the code as you understood it. A typing slip or a wrong idea of the task can still get past, so careful people do both.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Art of Computer Programming](https://www-cs-faculty.stanford.edu/~knuth/taocp.html), the author's page. Volume 1 is about fundamental algorithms.
- [Euclid's Elements, Book VII, Proposition 2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html), with a guide by David E. Joyce.
