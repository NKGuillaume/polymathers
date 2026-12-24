---
slug: the-largest-shared-divisor
title: The largest shared divisor
objectives:
- Find the greatest common divisor of two numbers in a few steps
- Decide whether a multiplication on a clock can be undone, and undo it
concepts:
- euclids-algorithm
- modular-inverses
exercises:
- key: euclids-algorithm-recall-1
  concept: euclids-algorithm
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $\gcd(20, 12)$?
  answer: 4
  tolerance: 0
  reference_answer: $\gcd(20, 12) = \gcd(12, 8) = \gcd(8, 4) = \gcd(4, 0) = 4$.
  difficulty: 1
- key: euclids-algorithm-recall-2
  concept: euclids-algorithm
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Euclid's algorithm has the pair $(a, b)$. What is the next pair?
  options:
  - text: $(b, a \bmod b)$
    correct: true
  - text: $(a, a \bmod b)$
    note: The larger number has to go. Otherwise the pair stays large.
  - text: $(\frac a2, \frac b2)$
    note: Halving can lose common divisors, and it fails for odd numbers.
  reference_answer: The smaller number moves to the front, and the remainder takes its old place.
  difficulty: 1
- key: euclids-algorithm-apply-1
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two ribbons are 84 cm and 60 cm long. You cut both into pieces of one and the same length, with nothing
    left over. How long can the pieces be at most?
  answer: 12
  tolerance: 0
  unit: cm
  reference_answer: $\gcd(84, 60) = \gcd(60, 24) = \gcd(24, 12) = 12$. That makes 7 and 5 pieces.
  difficulty: 2
- key: euclids-algorithm-apply-2
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You want to reduce the fraction $\frac{105}{252}$ in one step. By which number do you divide both parts?
  answer: 21
  tolerance: 0
  reference_answer: $\gcd(252, 105) = \gcd(105, 42) = \gcd(42, 21) = 21$. The result is $\frac{5}{12}$.
  difficulty: 2
- key: modular-inverses-recall-1
  concept: modular-inverses
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does $a$ have an inverse mod $n$?
  options:
  - text: When $a$ and $n$ share no divisor above 1
    correct: true
  - text: When $a$ is a prime number, whatever $n$ is
    note: 3 is a prime, but it has no inverse mod 6.
  - text: When $a$ is smaller than $n$ and not zero
    note: 2 is smaller than 4, but $2 \cdot b$ is always even and never 1 mod 4.
  reference_answer: The condition is $\gcd(a, n) = 1$.
  difficulty: 1
- key: modular-inverses-recall-2
  concept: modular-inverses
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is the inverse of 3 mod 10? Give the number between 0 and 9.
  answer: 7
  tolerance: 0
  reference_answer: $3 \cdot 7 = 21 \equiv 1 \pmod{10}$.
  difficulty: 1
- key: modular-inverses-apply-1
  concept: modular-inverses
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Which $x$ from 0 to 10 solves $4x \equiv 5 \pmod{11}$? The inverse of 4 is 3.
  answer: 4
  tolerance: 0
  reference_answer: '$x \equiv 3 \cdot 5 = 15 \equiv 4$. Check: $4 \cdot 4 = 16 \equiv 5$.'
  difficulty: 2
- key: modular-inverses-apply-2
  concept: modular-inverses
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A simple code multiplies the number of each letter, 0 to 25, by a secret factor mod 26. Which factor can
    be undone?
  options:
  - text: '5'
    correct: true
  - text: '4'
    note: 4 and 26 share the divisor 2. The letters 0 and 13 would both become 0.
  - text: '13'
    note: 13 divides 26. Every letter would become 0 or 13.
  reference_answer: $\gcd(5, 26) = 1$, so 5 has an inverse. It is 21, since $5 \cdot 21 = 105 = 4 \cdot 26 + 1$.
  difficulty: 2
- key: modular-inverses-connect-1
  concept: modular-inverses
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: 12 points lie on a circle. You start at one of them and always jump 8 places ahead, until you are back
    at the start. How many different points do you visit?
  answer: 3
  tolerance: 0
  unit: points
  reference_answer: '$\gcd(8, 12) = 4$, so you only land on every fourth point: $12 \div 4 = 3$. With jumps of 5
    you would visit all 12, because 5 has an inverse mod 12.'
  difficulty: 3
- key: euclids-algorithm-do-1
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: order
  prompt: Find the greatest common divisor of 90 and 24. Put the steps in order.
  items:
  - 90 = 3 · 24 + 18, so go on with 24 and 18
  - 24 = 1 · 18 + 6, so go on with 18 and 6
  - 18 = 3 · 6 + 0, so nothing is left over
  - 'The last number that was not 0 is the answer: 6'
  reference_answer: $\gcd(90, 24) = 6$. The remainder of one step is the divisor of the next.
  difficulty: 2
- key: euclids-algorithm-do-2
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: blanks
  prompt: Why does the strip that is left over tell you the size of the tiles?
  text: |-
    A tile that fits the floor also fits the {{squares}} you have laid.
    So it must fit what is {{left over}} too.
    The problem stays the same, but the numbers get {{smaller}}.
  decoys:
  - larger
  - thrown away
  - walls
  reference_answer: If a number divides 48 and 18, it also divides $48 - 2 \cdot 18 = 12$.
  difficulty: 2
- key: modular-inverses-do-1
  concept: modular-inverses
  kind: check
  dimension: application
  format: blanks
  prompt: Find the inverse of 4 on a clock with 9 hours.
  text: |-
    Look for a number that gives {{1}} when it is multiplied by 4.
    4 · {{7}} = 28
    28 = 3 · 9 + 1, so the inverse is found.
    It exists because 4 and 9 share {{no divisor}} above 1.
  decoys:
  - '0'
  - '5'
  - the divisor 2
  reference_answer: $4 \cdot 7 = 28 \equiv 1 \pmod 9$.
  difficulty: 2
- key: modular-inverses-do-2
  concept: modular-inverses
  kind: check
  dimension: application
  format: sort
  prompt: The clock has 10 hours. Which numbers have an inverse?
  groups:
    It has one:
    - '3'
    - '7'
    - '9'
    It has none:
    - '2'
    - '5'
    - '8'
  reference_answer: 10 is $2 \cdot 5$. Every number that shares the 2 or the 5 with it has no inverse. $9 \cdot
    9 = 81$, so 9 is its own inverse.
  difficulty: 2
- key: euclids-algorithm-distinguish-1
  concept: euclids-algorithm
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the greatest common divisor answer the question?
  groups:
    Yes, the greatest common divisor:
    - The largest square tile for a floor
    - Reducing a fraction in one step
    - The largest number of equal bags for 40 apples and 24 pears
    No, the smallest common multiple:
    - Two buses leave together. When do they do so again?
    - The common denominator for adding two fractions
  reference_answer: Cutting into equal parts asks for a divisor. Waiting until two rhythms meet asks for a multiple.
  difficulty: 3
- key: euclids-algorithm-transfer-1
  concept: euclids-algorithm
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: One light flashes every 84 seconds and another every 60 seconds. They have just flashed together. After
    how many seconds do they do so again? Use $\gcd(84, 60) = 12$.
  answer: 420
  tolerance: 0
  unit: seconds
  reference_answer: 'The smallest common multiple is the product divided by the greatest common divisor: $84 \cdot
    60 \div 12 = 420$.'
  difficulty: 4
- key: modular-inverses-distinguish-1
  concept: modular-inverses
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: On a clock with 12 hours, what does the equation $4x \equiv 8$ have?
  options:
  - text: Several solutions, and 2 is one of them
    correct: true
  - text: Only the solution $x = 2$, because you may divide by 4
    note: 'Try $x = 5$: $4 \cdot 5 = 20 \equiv 8$. Dividing is not allowed, since 4 has no inverse mod 12.'
  - text: No solution, because 4 has no inverse mod 12
    note: Without an inverse there can be none or several. Here $x = 2$ clearly works.
  reference_answer: The solutions are 2, 5, 8 and 11. Without an inverse, different numbers can have the same result.
  difficulty: 3
- key: modular-inverses-transfer-1
  concept: modular-inverses
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A simple random generator starts at 0 and always adds 9 mod 24. How many different numbers does it produce
    before it repeats?
  answer: 8
  tolerance: 0
  unit: numbers
  reference_answer: '$\gcd(9, 24) = 3$, so it only reaches multiples of 3: $24 \div 3 = 8$. With a step that shares
    no divisor with 24, such as 7, it would reach all 24.'
  difficulty: 4
---

## Keep the remainder {#euclids-algorithm}
<!-- locator: Idea 1 -->
<!-- concept: euclids-algorithm -->
<!-- level: beginner -->

A floor is 48 by 18. You want to cover it with square tiles, all of the same size, without cutting any. How large can the tiles be?

The side of a tile must divide both 48 and 18. The largest such number is their **greatest common divisor**.

Try to lay squares of 18. Two fit along the 48, and a strip of 12 by 18 is left. A tile that fits the whole floor must also fit this strip. So forget the floor and look at the strip: 18 and 12.

One square of 12 fits, and 12 by 6 is left. Now 6 goes into 12 exactly. So the largest tile has the side 6.

Each time, **the remainder takes the place of the larger number**. You never have to look for divisors.

<!-- level: intermediate -->

The **greatest common divisor** $\gcd(a, b)$ is the largest whole number that divides both. Euclid described how to find it about 2,300 years ago:

- $\gcd(a, 0) = a$
- $\gcd(a, b) = \gcd(b, a \bmod b)$ for $b > 0$

So $\gcd(48, 18) = \gcd(18, 12) = \gcd(12, 6) = \gcd(6, 0) = 6$.

Why may you do this? Write $a = qb + r$. Whatever divides $a$ and $b$ also divides $r = a - qb$. And whatever divides $b$ and $r$ also divides $a$. So both pairs have the same common divisors.

```python
def gcd(a, b):
    while b > 0:
        a, b = b, a % b
    return a
```

If $\gcd(a, b) = 1$, the numbers share no divisor above 1. They need not be primes: $\gcd(8, 9) = 1$.

<!-- level: advanced -->

How fast is it? After two steps, the larger number has shrunk to less than half. So for numbers with $k$ binary digits, about $2k$ steps are enough. Testing all possible divisors would take up to $2^k$. For numbers with hundreds of digits, that is the difference between a moment and never.

The slowest pairs are neighbours in the list 1, 2, 3, 5, 8, 13, 21 of the [staircase](concept:recurrences). There, almost every division gives the quotient 1, so the numbers shrink as slowly as they can.

The steps give more than the divisor. Read backwards, they write it as a combination of the two numbers: $6 = 18 - 12$ and $12 = 48 - 2 \cdot 18$, so $6 = 3 \cdot 18 - 1 \cdot 48$. Such a combination $\gcd(a, b) = sa + tb$ always exists. It is the key to undoing a multiplication on a clock.


## Can you go back? {#modular-inverses}
<!-- locator: Idea 2 -->
<!-- concept: modular-inverses -->
<!-- level: beginner -->

Take a clock with 7 hours, numbered 0 to 6. Think of a number and multiply it by 3. Can somebody find your number from the result?

Yes. They multiply by 5. Why 5? Because 3 × 5 = 15, and 15 is 1 on this clock. So multiplying by 3 and then by 5 is the same as multiplying by 1. Your number is back.

The 5 is called the **inverse** of 3. It does what dividing by 3 would do.

Now take a clock with 6 hours. Times 3 turns 0 into 0, 2 into 6, which is 0 again, and 4 into 12, which is 0 too. If the result is 0, nobody can tell where you began. Here 3 has no inverse.

The difference: 3 and 6 share the divisor 3. The numbers 3 and 7 share nothing.

<!-- level: intermediate -->

$b$ is the **inverse** of $a$ mod $n$ if $a \cdot b \equiv 1 \pmod n$. It exists exactly when $\gcd(a, n) = 1$.

With an inverse you can solve equations. $3x \equiv 2 \pmod 7$: the inverse of 3 is 5, so $x \equiv 5 \cdot 2 = 10 \equiv 3$. Check: $3 \cdot 3 = 9 \equiv 2$.

To find an inverse, read Euclid's algorithm backwards. For 3 mod 40: $40 = 13 \cdot 3 + 1$, so $1 = 40 - 13 \cdot 3$. On the clock with 40 hours the 40 vanishes, and $-13 \cdot 3 \equiv 1$. So the inverse is $-13 \equiv 27$. Check: $3 \cdot 27 = 81 = 2 \cdot 40 + 1$.

If $a$ and $n$ share a divisor $d > 1$, all multiples of $a$ stay on multiples of $d$, and never reach 1.

<!-- level: advanced -->

If $p$ is a prime, every number from 1 to $p - 1$ has an inverse mod $p$. Then you can add, subtract, multiply and divide, just as with fractions. Such a system is called a field. Codes that repair scratched discs and damaged QR codes calculate in finite fields.

The proof uses the [pigeonhole principle](concept:pigeonhole-principle) in a neat way. Let $\gcd(a, n) = 1$, and look at $0a, 1a, 2a, \dots, (n-1)a$ mod $n$. No two of them are equal: if $ia \equiv ja$, then $n$ divides $(i - j)a$, and since it shares nothing with $a$, it divides $i - j$. So $n$ different results fill $n$ places, and one of them is 1.

In Python, `pow(3, -1, 40)` returns 27. If there is no inverse, it raises an error, and that is a good reason to use it instead of a loop of your own.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on number theory.
- [Euclid's Elements, book 7](https://mathcs.clarku.edu/~djoyce/elements/bookVII/bookVII.html), online edition by David Joyce: propositions 1 and 2 are this algorithm.
