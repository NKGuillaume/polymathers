---
slug: bits-and-powers
title: Stencils and squares
objectives:
- Read and change single bits with a mask
- Compute a large power with a handful of multiplications
concepts:
- bit-masks
- square-and-multiply
exercises:
- key: bit-masks-recall-1
  concept: bit-masks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which expression switches bit 3 of `x` on and leaves the others alone?
  options:
  - text: '`x | (1 << 3)`'
    correct: true
  - text: '`x & (1 << 3)`'
    note: This keeps only bit 3 and clears all the others.
  - text: '`x + (1 << 3)`'
    note: If the bit is already on, adding carries over into the next place.
  reference_answer: OR with a mask sets the bit, whether or not it was set before.
  difficulty: 1
- key: bit-masks-recall-2
  concept: bit-masks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: |-
    What does this program print?
    ```python
    print(13 & 6)
    ```
  options:
  - text: '4'
    correct: true
  - text: '15'
    note: This is `13 | 6`, all the bits that are on in either number.
  - text: '19'
    note: This is the sum. AND does not add.
  reference_answer: '`1101` and `0110` share only the bit worth 4.'
  difficulty: 1
- key: bit-masks-apply-1
  concept: bit-masks
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this program print?
    ```python
    x = 40
    while x & (x - 1):
        x = x & (x - 1)
    print(x)
    ```
  options:
  - text: '32'
    correct: true
  - text: '8'
    note: 40 is 32 + 8. The loop removes the *lowest* 1, and that is the 8.
  - text: '0'
    note: The loop stops when only one bit is left.
  reference_answer: 40 is `101000`. Without its lowest 1 it is `100000`, which is 32.
  difficulty: 2
- key: square-and-multiply-recall-1
  concept: square-and-multiply
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What tells you which squares to multiply together?
  options:
  - text: The binary digits of the exponent
    correct: true
  - text: The prime factors of the exponent
    note: These can lead to other short ways, but this method uses binary digits.
  - text: The binary digits of the base number
    note: The base is only squared. Its digits do not matter.
  reference_answer: 13 is 8 + 4 + 1, so you need the powers 8, 4 and 1.
  difficulty: 1
- key: square-and-multiply-recall-2
  concept: square-and-multiply
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many multiplications take you from $x$ to $x^{16}$ if you only square?
  answer: 4
  tolerance: 0
  unit: multiplications
  reference_answer: $x^2$, $x^4$, $x^8$, $x^{16}$.
  difficulty: 1
- key: square-and-multiply-apply-1
  concept: square-and-multiply
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: How many multiplications does $x^{11}$ need with this method, leaving out multiplications by 1 and unused
    squarings?
  answer: 5
  tolerance: 0
  unit: multiplications
  reference_answer: '11 is `1011`: 3 squarings for $x^2$, $x^4$ and $x^8$, then $x^8 \cdot x^2 \cdot x$ takes 2
    more.'
  difficulty: 2
- key: square-and-multiply-connect-1
  concept: square-and-multiply
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In the program for fast powers, which line could replace `if n % 2 == 1:`?
  options:
  - text: '`if n & 1:`'
    correct: true
  - text: '`if n | 1:`'
    note: '`n | 1` is never 0, so the condition would always be true.'
  - text: '`if n ^ 1:`'
    note: This is 0 only for `n` equal to 1, so it would multiply at the wrong times.
  reference_answer: The mask 1 shows the last binary digit, which is 1 for odd numbers.
  difficulty: 3
- key: bit-masks-do-1
  concept: bit-masks
  kind: check
  dimension: application
  format: blanks
  prompt: Start each time with x = 0b1010. Complete the results.
  code: true
  text: |-
    x | 0b0001  gives  {{0b1011}}
    x & 0b0010  gives  {{0b0010}}
    x ^ 0b1111  gives  {{0b0101}}
  decoys:
  - '0b1000'
  - '0b1111'
  - '0b0000'
  reference_answer: OR switches on, AND keeps what is in both, and XOR turns over.
  difficulty: 2
- key: bit-masks-do-2
  concept: bit-masks
  kind: check
  dimension: application
  format: sort
  prompt: Which operator does the job?
  groups:
    AND:
    - Find out whether one bit is on
    - Keep the lowest 4 bits, and clear the rest
    OR:
    - Make sure that a bit is on, whatever it was
    XOR:
    - Turn a bit over, from on to off or from off to on
  reference_answer: Read with AND, set with OR, flip with XOR.
  difficulty: 2
- key: bit-masks-solve-3
  concept: bit-masks
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The guest does not want olives after all. Find the wrong line and fix it.
  code: true
  lines:
  - CHEESE, OLIVES, HAM = 1, 2, 4
  - pizza = CHEESE + OLIVES
  - pizza = pizza & OLIVES
  - 'print(pizza)  # only the cheese is left'
  wrong: 2
  fix: pizza = pizza & ~OLIVES
  decoys:
  - pizza = pizza ^ HAM
  - pizza = pizza & HAM
  reference_answer: The mask for "all but olives" is ~OLIVES. With & OLIVES, only the olives would stay.
  difficulty: 2
- key: square-and-multiply-do-1
  concept: square-and-multiply
  kind: check
  dimension: application
  format: blanks
  prompt: Compute $x^{20}$ by squaring and multiplying.
  text: 20 in binary is {{10100}}. You need {{4}} squarings to reach the power 16, and then {{1}} more multiplication.
  decoys:
  - '10010'
  - '19'
  - '3'
  reference_answer: $x^{16} \cdot x^4 = x^{20}$. That is 5 multiplications in place of 19.
  difficulty: 2
- key: square-and-multiply-do-2
  concept: square-and-multiply
  kind: check
  dimension: application
  format: order
  prompt: The function power(3, 5) keeps three values. Put the states in order.
  code: true
  items:
  - result = 1    x = 3     n = 5
  - result = 3    x = 9     n = 2
  - result = 3    x = 81    n = 1
  - result = 243  x = 6561  n = 0
  reference_answer: n is halved in each round. When n is odd, x is multiplied into the result first.
  difficulty: 2
- key: square-and-multiply-solve-3
  concept: square-and-multiply
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return x to the power n. Find the wrong line and fix it.
  code: true
  lines:
  - 'def power(x, n):'
  - '    result = 1'
  - '    while n > 0:'
  - '        if n % 2 == 1:'
  - '            result *= x'
  - '        x *= 2'
  - '        n //= 2'
  - '    return result'
  wrong: 5
  fix: '        x *= x'
  decoys:
  - '        x *= n'
  - '        x *= result'
  reference_answer: Halving n has to be balanced by squaring x, so that result times x to the power n stays the
    same.
  difficulty: 2
---

## A stencil for bits {#bit-masks}
<!-- locator: Idea 1 -->
<!-- concept: bit-masks -->
<!-- level: beginner -->

Think of a row of light switches. Each is on (1) or off (0). The whole row fits into one number.

A pizza order, for example: cheese is worth 1, olives 2, ham 4, onions 8. Cheese and ham together make 5, or `0101` in binary.

Now you want to look at one switch only. Lay a card with one hole over the row. All the others are covered, and you see just that one. The card is called a **mask**.

With other cards you can switch a light on, off, or over, and never touch its neighbours.

<!-- level: intermediate -->

A mask for bit number $k$ is `1 << k`, a 1 moved $k$ places to the left. Counting starts at 0, on the right.

- **Read**: `x & mask` keeps only the bits that are 1 in both numbers.
- **Switch on**: `x | mask`
- **Switch over**: `x ^ mask`
- **Switch off**: `x & ~mask`, where `~` turns every bit round.

```python
CHEESE, OLIVES, HAM, ONIONS = 1, 2, 4, 8
pizza = CHEESE | HAM       # 0101 = 5
pizza = pizza | ONIONS     # 1101 = 13
pizza = pizza & ~CHEESE    # 1100 = 12
print(pizza & OLIVES)      # 0, no olives
```

A set of $n$ things is one number from 0 to $2^n - 1$, so a simple count passes through all the subsets.

<!-- level: advanced -->

Some tricks work on all the bits at once. Subtracting 1 turns the lowest 1 into 0, and the zeros below it into ones. So `x & (x - 1)` removes the lowest 1: from 12 (`1100`) it makes 8 (`1000`). If the result is 0 and `x` is above 0, then `x` was a power of two.

Mind the order of operations. In Python `x & 1 == 0` means `(x & 1) == 0`. In C it means `x & (1 == 0)`, a well-known trap. Brackets are safe in both.

Python's integers have no fixed width, so `~5` is `-6`. In languages with fixed sizes, a shift that is too long can lose bits or even be undefined.

Masks are compact and fast, but `pizza & 4` tells a reader little. Names help, and often a plain set of words is the better choice.


## Leaping instead of walking {#square-and-multiply}
<!-- locator: Idea 2 -->
<!-- concept: square-and-multiply -->
<!-- level: beginner -->

What is 3 to the power 8? The long way: 3 times 3 times 3 ... with 7 multiplications.

The short way: square, and square again.

- 3 times 3 is 9. That is 3 to the power 2.
- 9 times 9 is 81. Power 4.
- 81 times 81 is 6561. Power 8.

Three multiplications, and not seven!

And for the power 13? Well, 13 is 8 + 4 + 1. So take the results for 8, 4 and 1, and multiply them: 6561 times 81 times 3 is 1,594,323. That is five multiplications in place of twelve.

<!-- level: intermediate -->

Which squares do you need? The binary digits of the exponent tell you: 13 is `1101`, so 8, 4 and 1.

```python
def power(x, n):
    result = 1
    while n > 0:
        if n % 2 == 1:
            result *= x
        x *= x
        n //= 2
    return result
```

The invariant: `result` times `x` to the power `n` never changes. At the start it is the power you want. At the end `n` is 0, so `result` is the answer.

If $n$ has $b$ binary digits, and $k$ of them are ones, you need $b - 1$ squarings and $k - 1$ further multiplications. For $n = 1000$ (`1111101000`) that is $9 + 5 = 14$, and not 999. (The short program above makes two more that it could do without: one by 1, and a last squaring.)

<!-- level: advanced -->

The method is quick, but not always the shortest. For the power 27 (`11011`) it needs $4 + 3 = 7$ multiplications. But 27 is 3 times 3 times 3: cube, cube, and cube again, with 2 multiplications each. That makes 6. No simple rule is known that gives the shortest way for every exponent.

Counting multiplications is fair only if each costs the same. With long whole numbers the later ones are far more expensive, since the numbers double in length with each squaring.

In cryptography only a remainder is wanted, and one takes it after every step, so the numbers stay small. Python does this with `pow(x, n, m)`. There, the simple loop has a weakness: its running time depends on the ones in the exponent, and so it can give away a secret.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Bitwise operations on integers](https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types), the Python documentation.
- [Exponentiation by squaring](https://en.wikipedia.org/wiki/Exponentiation_by_squaring), Wikipedia.
