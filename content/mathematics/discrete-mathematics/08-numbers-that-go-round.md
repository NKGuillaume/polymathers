---
slug: numbers-that-go-round
title: Numbers that go round
objectives:
- Find the remainder of a division, also for negative numbers
- Keep numbers small while you add and multiply
concepts:
- remainders
- modular-arithmetic
exercises:
- key: remainders-recall-1
  concept: remainders
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $38 \bmod 7$?
  answer: 3
  tolerance: 0
  reference_answer: $38 = 5 \cdot 7 + 3$.
  difficulty: 1
- key: remainders-recall-2
  concept: remainders
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which number has the same remainder as 12 when you divide by 5?
  options:
  - text: '27'
    correct: true
  - text: '20'
    note: 20 has the remainder 0, and 12 has the remainder 2.
  - text: '21'
    note: 21 has the remainder 1.
  reference_answer: $27 - 12 = 15$ is a multiple of 5. Both have the remainder 2.
  difficulty: 1
- key: remainders-apply-1
  concept: remainders
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Today is Thursday. Which day is it in 100 days?
  options:
  - text: Saturday
    correct: true
  - text: Friday
    note: One day later would be the remainder 1. But $100 = 14 \cdot 7 + 2$.
  - text: Thursday
    note: This is so after 98 days, a multiple of 7.
  reference_answer: $100 \bmod 7 = 2$. Two days after Thursday is Saturday.
  difficulty: 2
- key: remainders-apply-2
  concept: remainders
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A game has 6 players, numbered 0 to 5, in a circle. It is the turn of player 2, and then the direction
    changes: 4 places *back*. Whose turn is it? Give the number of the player.'
  answer: 4
  tolerance: 0
  reference_answer: $2 - 4 = -2$, and $-2 \bmod 6 = 4$. Going back 4 of 6 places is the same as going forward 2.
  difficulty: 2
- key: modular-arithmetic-recall-1
  concept: modular-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You need only the remainder of $a \cdot b$ when dividing by $n$. What may you do first?
  options:
  - text: Replace $a$ and $b$ by their remainders
    correct: true
  - text: Divide both $a$ and $b$ by $n$, and round each result
    note: This gives the numbers of rounds, and these are what you can throw away.
  - text: Nothing, since the product has to be calculated in full
    note: The full rounds in $a$ and $b$ give only full rounds in the product.
  reference_answer: Every part of the product that contains a full round is a multiple of $n$.
  difficulty: 1
- key: modular-arithmetic-recall-2
  concept: modular-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $(9 + 8) \bmod 12$?
  answer: 5
  tolerance: 0
  reference_answer: $9 + 8 = 17$, and $17 - 12 = 5$. Eight hours after 9 o'clock it is 5 o'clock.
  difficulty: 1
- key: modular-arithmetic-apply-1
  concept: modular-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A card number ends with a check digit. It is chosen so that the sum of all digits is a multiple of 10.
    The other digits are 4, 7, 1, 9 and 6. What is the check digit?
  answer: 3
  tolerance: 0
  reference_answer: The sum is 27, which is 7 mod 10. 3 more makes 30. If one digit is mistyped, the sum is no longer
    a multiple of 10.
  difficulty: 2
- key: modular-arithmetic-apply-2
  concept: modular-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is the remainder of $1{,}001 \cdot 1{,}002 \cdot 1{,}003$ when you divide by 1,000?
  answer: 6
  tolerance: 0
  reference_answer: The remainders are 1, 2 and 3, and $1 \cdot 2 \cdot 3 = 6$.
  difficulty: 2
- key: modular-arithmetic-connect-1
  concept: modular-arithmetic
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: You may choose any whole numbers. How many do you need so that two of them surely differ by a multiple
    of 7?
  answer: 8
  tolerance: 0
  unit: numbers
  reference_answer: Two numbers differ by a multiple of 7 exactly when they have the same remainder. There are 7
    remainders, so by the pigeonhole principle 8 numbers are enough. The numbers 0 to 6 show that 7 are not.
  difficulty: 3
- key: remainders-do-1
  concept: remainders
  kind: check
  dimension: application
  format: sort
  prompt: Which remainder is left when you divide by 4?
  groups:
    Remainder 0:
    - '12'
    - '40'
    Remainder 1:
    - '13'
    - '5'
    Remainder 3:
    - '7'
    - '23'
  reference_answer: $23 = 5 \cdot 4 + 3$. Numbers in the same group differ by a multiple of 4.
  difficulty: 2
- key: remainders-do-2
  concept: remainders
  kind: check
  dimension: application
  format: blanks
  prompt: It is 22 o'clock on a clock with 24 hours. What time is it 30 hours later?
  text: |-
    22 + 30 = {{52}}
    24 fits into it {{2}} times, which makes 48.
    What is left over is {{4}}, so it is 4 o'clock.
  decoys:
  - '6'
  - '54'
  - '3'
  reference_answer: $52 = 2 \cdot 24 + 4$.
  difficulty: 2
- key: modular-arithmetic-do-1
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: blanks
  prompt: What is the last digit of 123 · 457?
  text: |-
    You need the remainder when you divide by {{10}}.
    The last digits are 3 and {{7}}.
    Their product is {{21}}, so the last digit is {{1}}.
  decoys:
  - '100'
  - '5'
  - '2'
  reference_answer: The full product is 56,211. You did not need it.
  difficulty: 2
- key: modular-arithmetic-do-2
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: fix
  prompt: What is 25 · 38 mod 6? Find the wrong line and fix it.
  lines:
  - 25 = 4 · 6 + 1, so 25 becomes 1
  - 38 = 6 · 6 + 2, so 38 becomes 6
  - Multiply the two remainders
  - Take the remainder of the result once more
  wrong: 1
  fix: 38 = 6 · 6 + 2, so 38 becomes 2
  decoys:
  - 38 = 6 · 6 + 2, so 38 becomes 36
  - 38 = 6 · 6 + 2, so 38 becomes 0
  reference_answer: Keep what is left over, and not the number of rounds. The result is $1 \cdot 2 = 2$.
  difficulty: 2
- key: remainders-distinguish-1
  concept: remainders
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: You divide 50 photos among pages with 8 photos each. Which question does $50 \bmod 8$ answer?
  options:
  - text: How many photos are on the last page, which is not full?
    correct: true
  - text: How many pages are full, if you fill one after the other?
    note: That is the quotient, 6.
  - text: How many pages do you need, so that every photo has a place?
    note: 'These are 7: the 6 full ones and one more.'
  reference_answer: $50 = 6 \cdot 8 + 2$. The quotient counts the full pages, and the remainder is the 2 photos
    that are left.
  difficulty: 3
- key: remainders-transfer-1
  concept: remainders
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A light repeats: green for 30 seconds, yellow for 5 and red for 25. It turns green at second 0. How many
    seconds after second 1,000 does it turn green again?'
  answer: 20
  tolerance: 0
  unit: seconds
  reference_answer: One round takes 60 seconds. $1{,}000 \bmod 60 = 40$, so the light is 40 seconds into its round,
    and 20 seconds are left.
  difficulty: 4
- key: modular-arithmetic-distinguish-1
  concept: modular-arithmetic
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want the result mod 10. Is this step allowed?
  groups:
    Allowed:
    - Replace 23 + 58 by 3 + 8
    - Replace 23 · 58 by 3 · 8
    - Replace $23^5$ by $3^5$
    Not allowed:
    - Replace $3^{25}$ by $3^5$
    - Conclude from $2a \equiv 2b$ that $a \equiv b$
  reference_answer: You may reduce what is added or multiplied. Reducing an exponent or cancelling a factor needs
    extra conditions.
  difficulty: 3
- key: modular-arithmetic-transfer-1
  concept: modular-arithmetic
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A check digit is chosen so that the sum of all digits is a multiple of 10. Which mistake does it *not*
    notice?
  options:
  - text: Two digits are swapped
    correct: true
  - text: One digit is typed wrong
    note: Then the sum changes by 1 to 9, and it is no longer a multiple of 10.
  - text: One digit other than 0 is left out
    note: The sum then changes by this digit, which is between 1 and 9.
  reference_answer: The order of the digits does not change a sum. Real systems therefore multiply the digits by
    different weights. The numbers of books use 1 and 3 in turn, which catches most swaps of neighbours.
  difficulty: 4
---

## What is left over {#remainders}
<!-- locator: Idea 1 -->
<!-- concept: remainders -->
<!-- level: beginner -->

It is 10 o'clock. What time is it in 5 hours? Not 15 o'clock, on a clock with 12 hours, but 3 o'clock. You went once round, and 3 is left over.

What is left over when you divide is the **remainder**. 15 divided by 12 is 1, remainder 3.

Weeks work in the same way. If today is Monday, then in 7, 14 or 70 days it is Monday again. In 16 days it is Wednesday, because 16 is 2 weeks and 2 days.

So the remainder forgets how often you went round, and keeps only where you stopped. When you need the number of rounds as well, as for "how many hours did I work?", the remainder is not enough.

<!-- level: intermediate -->

Divide a whole number $a$ by a positive whole number $n$. Then

$$a = q \cdot n + r, \quad 0 \leq r < n$$

$r$ is the **remainder**, written $a \bmod n$, and in many languages `a % n`. So $17 \bmod 5 = 2$, since $17 = 3 \cdot 5 + 2$.

Two numbers with the same remainder are **congruent**: $17 \equiv 2 \pmod 5$. This holds exactly when their difference is a multiple of $n$.

A [hash table](concept:hash-tables) with 8 boxes puts the key number 77 into box $77 \bmod 8 = 5$. The remainder always names a box that exists.

Take care with negative numbers. $-3 \bmod 7 = 4$, because $-3 = -1 \cdot 7 + 4$: three days before day 0 is day 4. Python answers 4, but C and JavaScript answer $-3$.

<!-- level: advanced -->

Being congruent is an equivalence: it sorts all whole numbers into $n$ classes, one for each remainder. On a clock with 5 hours, the class of 2 is $\dots, -8, -3, 2, 7, 12, \dots$. Calculating "mod $n$" means calculating with these classes, and the numbers 0 to $n - 1$ are only their names.

The two answers for $-3$ come from two ways to round the quotient. Python rounds down, to $-1$, and C cuts off the part behind the point, which gives 0. Both satisfy $a = qn + r$, but only the first keeps $r$ in the range 0 to $n - 1$. If an index can become negative, `((a % n) + n) % n` is safe in both kinds of languages.

Computers calculate mod $2^{32}$ or mod $2^{64}$ without being asked. A counter with 32 bits jumps from $4{,}294{,}967{,}295$ back to 0. It behaves like the clock in a car that has counted all its kilometres.


## Throw away the rounds early {#modular-arithmetic}
<!-- locator: Idea 2 -->
<!-- concept: modular-arithmetic -->
<!-- level: beginner -->

What is the last digit of 37 × 48? You could multiply: 1,776, so it is 6. But only the last digits matter: 7 × 8 = 56, and the last digit is 6.

The last digit is the remainder when you divide by 10. And with remainders you may **shorten early**: replace each number by its remainder, then calculate, then take the remainder again.

It works for plus as well. What time is it 50 hours after 9 o'clock, on a clock with 12 hours? 50 is 4 rounds and 2 hours. So 9 + 2 = 11 o'clock.

Why is this allowed? Full rounds stay full rounds. Whether you drop them at the start or at the end, you stop at the same place.

It works for plus, minus and times. It does **not** work for dividing.

<!-- level: intermediate -->

If you want only the remainder of a result, you may reduce at any time:

- $(a + b) \bmod n = ((a \bmod n) + (b \bmod n)) \bmod n$
- $(a \cdot b) \bmod n = ((a \bmod n) \cdot (b \bmod n)) \bmod n$

Why? Write $a = qn + r$ and $b = pn + s$. In $ab$ every part except $rs$ contains the factor $n$, so only $rs$ matters.

An example: $37 \cdot 48 \cdot 59 \bmod 10$. $7 \cdot 8 = 56$, so 6. $6 \cdot 9 = 54$, so the result is 4. No number was larger than 56.

Dividing is different. $2 \cdot 1$ and $2 \cdot 4$ are both 2 mod 6, but you may not cancel the 2, since 1 and 4 are not the same mod 6.

<!-- level: advanced -->

Reducing early is what makes some programs possible. A hash of a long text treats its letters as digits of a huge number. If the program reduces after every letter, all numbers stay small enough for one machine word.

```python
def text_hash(text, n):
    h = 0
    for letter in text:
        h = (h * 31 + ord(letter)) % n
    return h
```

An old trick has the same reason. A number is divisible by 9 exactly when the sum of its digits is. Since $10 \equiv 1 \pmod 9$, every power of 10 is 1 as well, so each digit counts just once.

Exponents need care: they may **not** be reduced mod $n$. $2^5 = 32 \equiv 2 \pmod 5$, but if you replace the exponent 5 by 0, you get $2^0 = 1$. Exponents follow a clock of their own, and [public-key encryption](concept:public-key-encryption) uses it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on number theory.
- [Modular arithmetic](https://en.wikipedia.org/wiki/Modular_arithmetic) on Wikipedia, with many applications.
