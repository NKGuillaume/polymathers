---
slug: numbers-that-run-out
title: Numbers that run out
objectives:
- Work out what happens at the edge of an integer type
- Explain why a sum of decimals depends on the order
concepts:
- fixed-width-integers
- floating-point-rounding
exercises:
- key: fixed-width-integers-recall-1
  concept: fixed-width-integers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the range of a signed 8-bit integer in two's complement?
  options:
  - text: $-128$ to $127$
    correct: true
  - text: $-127$ to $127$
    note: There is one more negative number, since zero takes a place among the others.
  - text: $0$ to $255$
    note: That is the unsigned range.
  reference_answer: 'There are 256 patterns: 128 negative ones, zero, and 127 positive ones.'
  difficulty: 1
- key: fixed-width-integers-recall-2
  concept: fixed-width-integers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In C, what does the language say about overflow of a signed `int`?
  options:
  - text: The behaviour is undefined
    correct: true
  - text: It always wraps to a negative number
    note: Many machines would do that, but the compiler need not keep to it.
  - text: The program always stops with an error
    note: Usually nothing is reported at all.
  reference_answer: A correct C program makes sure that it does not happen. For unsigned types, wrapping is defined.
  difficulty: 1
- key: fixed-width-integers-apply-1
  concept: fixed-width-integers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A signed 8-bit value of 100 has 100 added to it, and only the lowest 8 bits of the result are kept. What
    value is stored?
  answer: -56
  tolerance: 0
  reference_answer: 200 is above 127. Take away 256, and you get $-56$.
  difficulty: 2
- key: floating-point-rounding-recall-1
  concept: floating-point-rounding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a 64-bit float keep of a number?
  options:
  - text: About 16 significant digits
    correct: true
  - text: Exactly 16 digits after the point
    note: The point can be anywhere. That is why it is said to float.
  - text: All digits, if there is memory left
    note: The size is fixed at 64 bits.
  reference_answer: It has 53 significant bits, whether the number is tiny or huge.
  difficulty: 1
- key: floating-point-rounding-recall-2
  concept: floating-point-rounding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does the gap between neighbouring floats change as numbers get larger?
  options:
  - text: It gets wider
    correct: true
  - text: It stays the same
    note: That is how integers behave.
  - text: It gets narrower
    note: The finest steps are close to zero.
  reference_answer: The number of significant bits is fixed, so the steps grow with the number.
  difficulty: 1
- key: floating-point-rounding-apply-1
  concept: floating-point-rounding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this program print?
    ```python
    x = 1e16
    print((x + 1) - x)
    ```
  options:
  - text: '`0.0`'
    correct: true
  - text: '`1.0`'
    note: This would be so with exact numbers. Here the 1 is lost in the first step.
  - text: '`2.0`'
    note: The gap is indeed 2 here, but the sum is rounded back down.
  reference_answer: $10^{16} + 1$ lies between two floats, and is rounded to $10^{16}$. The subtraction then leaves
    nothing.
  difficulty: 2
- key: floating-point-rounding-connect-1
  concept: floating-point-rounding
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program counts events by adding 1 to a 32-bit float, which has 24 significant bits. What happens at
    $2^{24} = 16777216$?
  options:
  - text: The count sticks there, while a 32-bit `int` would go on
    correct: true
  - text: The count wraps to a negative number, as with an `int`
    note: Floats do not wrap. They round.
  - text: The count is exact up to the same limit as in an `int`
    note: A 32-bit `int` is exact up to about 2.1 billion.
  reference_answer: $2^{24} + 1$ is rounded back to $2^{24}$, again and again. Integers fail at the edge of their
    range, floats lose small steps long before it.
  difficulty: 3
- key: fixed-width-integers-do-1
  concept: fixed-width-integers
  kind: check
  dimension: application
  format: sort
  prompt: The result is stored in a signed 8-bit integer. Does it fit?
  groups:
    Fits:
    - $100 + 27$
    - $-100 - 28$
    Overflows:
    - $100 + 28$
    - $-100 - 29$
  reference_answer: The range is $-128$ to $127$, so the edge is not the same on both sides.
  difficulty: 2
- key: fixed-width-integers-do-2
  concept: fixed-width-integers
  kind: check
  dimension: application
  format: blanks
  prompt: Read the 8-bit pattern 10000011 as a signed number.
  text: The top bit counts as {{-128}}. The other bits that are set add up to {{3}}. Together this gives {{-125}}.
  decoys:
  - '128'
  - '131'
  - '11'
  reference_answer: The last two places are worth 2 and 1. And $-128 + 3 = -125$.
  difficulty: 2
- key: fixed-width-integers-solve-3
  concept: fixed-width-integers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 30 days are to be turned into milliseconds. The result is about 2.6 billion, but a 32-bit integer ends
    at about 2.1 billion. Find the line that overflows, and fix it.
  code: true
  lines:
  - int32_t days = 30;
  - int32_t ms = days * 24 * 60 * 60 * 1000;
  - save(ms);
  wrong: 1
  fix: int64_t ms = (int64_t)days * 24 * 60 * 60 * 1000;
  decoys:
  - int64_t ms = days * 24 * 60 * 60 * 1000;
  - int32_t ms = (int64_t)days * 24 * 60 * 60 * 1000;
  reference_answer: Both the calculation and the variable have to be 64 bits wide. A wide variable alone does not
    help, as the product was then already calculated in 32 bits.
  difficulty: 2
- key: floating-point-rounding-do-1
  concept: floating-point-rounding
  kind: check
  dimension: application
  format: sort
  prompt: Can a 64-bit float store this number exactly?
  groups:
    Exactly:
    - '0.5'
    - '0.75'
    - '3.0'
    Only rounded:
    - '0.1'
    - '0.3'
    - '1.1'
  reference_answer: Halves, quarters and so on are exact. Tenths are not.
  difficulty: 2
- key: floating-point-rounding-do-2
  concept: floating-point-rounding
  kind: check
  dimension: application
  format: blanks
  prompt: In Python, neighbouring floats are 2 apart just above 2 to the power of 53. Complete the results.
  code: true
  text: |-
    big = 2.0 ** 53
    big + 1 == big   gives  {{True}}
    big + 2 == big   gives  {{False}}
  decoys:
  - an error
  - None
  reference_answer: Adding 1 leads to a place between two floats, and it is rounded back. Adding 2 reaches the next
    float.
  difficulty: 2
- key: floating-point-rounding-solve-3
  concept: floating-point-rounding
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This program should print "full", but it prints nothing. Find the line and fix it.
  code: true
  lines:
  - import math
  - total = 0.0
  - 'for _ in range(10):'
  - '    total += 0.1'
  - 'if total == 1.0:'
  - '    print("full")'
  wrong: 4
  fix: 'if math.isclose(total, 1.0):'
  decoys:
  - 'if total >= 1.0:'
  - 'if int(total) == 1:'
  reference_answer: The total is 0.9999999999999999. That is below 1.0, and int() cuts it down to 0.
  difficulty: 2
- key: fixed-width-integers-distinguish-1
  concept: fixed-width-integers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: One byte holds the bits 11110000. Read it both ways.
  text: |-
    As unsigned: {{240}}
    As signed (two's complement): {{-16}}
  decoys:
  - '-112'
  - '-15'
  - '112'
  replies:
  - piece: '-112'
    note: This treats the top bit as a minus sign in front of 112. In two's complement it is worth -128.
  - piece: '-15'
    note: 'This only flips the bits. Two''s complement counts the top bit as -128: -128 + 112.'
  - piece: '112'
    note: This leaves the top bit out. It counts as 128 or as -128.
  reference_answer: The bits are the same. Unsigned, the top bit is worth 128. In two's complement it is worth -128.
  difficulty: 3
- key: fixed-width-integers-transfer-1
  concept: fixed-width-integers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A radio sensor numbers its messages in an unsigned 8-bit counter, which wraps round. The last message
    was number 250. What number does the 10th message after it get?
  answer: 4
  tolerance: 0
  reference_answer: $250 + 10 = 260$, and the counter keeps only what is left after taking away 256.
  difficulty: 3
- key: floating-point-rounding-distinguish-1
  concept: floating-point-rounding
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What is the cause? The last two use integers.
  groups:
    Float rounding:
    - '`0.1 + 0.2 == 0.3` is false'
    - '`1e16 + 1 == 1e16` is true'
    Integer overflow:
    - '8 bits kept: 127 + 1 gives -128'
    - '8 bits kept: 200 + 100 gives 44'
  replies:
  - piece: '`0.1 + 0.2 == 0.3` is false'
    note: None of the three tenths is stored exactly.
  - piece: '`1e16 + 1 == 1e16` is true'
    note: The 1 is smaller than the gap between floats there.
  - piece: '8 bits kept: 127 + 1 gives -128'
    note: 128 is above the signed range.
  - piece: '8 bits kept: 200 + 100 gives 44'
    note: 300 needs a ninth bit, which is dropped.
  reference_answer: A float rounds to the nearest value it has. A fixed-width integer is exact until the result
    needs more bits than there are.
  difficulty: 3
- key: floating-point-rounding-transfer-1
  concept: floating-point-rounding
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A game stores positions in metres as 32-bit floats. At 10,000,000 m, neighbouring floats are 1 m apart.
    A player there moves forward 0.25 m in each frame, and each result is rounded to a float. How many metres have
    they moved after 100 frames?
  answer: 0
  tolerance: 0
  unit: m
  reference_answer: Each sum lies much closer to the old position than to the next float, so it rounds back every
    time. The 25 m are lost.
  difficulty: 3
---

## A scoreboard with too few digits {#fixed-width-integers}
<!-- locator: Idea 1 -->
<!-- concept: fixed-width-integers -->
<!-- level: beginner -->

An old scoreboard has room for two digits. It shows 99. One more point, and it shows 00.

Nobody made an adding mistake. There was simply no place for the 1 of 100.

Numbers in a computer usually have a fixed number of places too. A small type may have room for 8 bits, a common one for 32.

So each type has a largest number. Add 1 to it, and the true answer does not fit. This is called **overflow**. Often no alarm rings, and the program carries on with a wrong number.

<!-- level: intermediate -->

With $n$ bits there are $2^n$ patterns. (Reminder: each binary place is worth twice the one on its right.)

- **Unsigned**, 8 bits: 0 to 255.
- **Signed**, 8 bits: $-128$ to $127$.

Signed numbers use **two's complement**: the top bit counts as a *negative* amount. In 8 bits the places are worth $-128, 64, 32, 16, 8, 4, 2, 1$. So `11111111` is $-128 + 127 = -1$.

If the result keeps only the lowest 8 bits, $127 + 1$ becomes $-128$: it **wraps round**.

A signed 32-bit integer ends at $2^{31} - 1 = 2147483647$. A clock that counts milliseconds in it runs out after less than 25 days.

<!-- level: advanced -->

What happens on overflow depends on the language. In C, unsigned arithmetic wraps by definition, but *signed* overflow is **undefined behaviour**: the compiler may assume that it never happens, and can remove a check such as `if (x + 1 < x)`. Java defines that `int` wraps. Rust stops the program in debug builds by default. Python's own integers grow as needed, but arrays in NumPy have fixed sizes.

C also mixes types in a surprising way: in `-1 < 0u` the $-1$ is converted to a huge unsigned number, so the comparison is false. And since the range is not symmetric, the smallest signed number has no positive partner. Test *before* the operation, or calculate in a wider type.


## A ruler with uneven marks {#floating-point-rounding}
<!-- locator: Idea 2 -->
<!-- concept: floating-point-rounding -->
<!-- level: beginner -->

Imagine a very long ruler. Near zero, the marks are as close as hairs. Further along, they are a millimetre apart. Far away, there is one mark per kilometre.

You may only write down lengths that lie exactly on a mark. Everything else moves to the nearest one.

Computers store decimals like this. Small numbers get very fine steps, and huge numbers get coarse ones.

Add one millimetre to a length far out, and you land on the same mark as before. The millimetre has vanished, without any message.

<!-- level: intermediate -->

A 64-bit float (a `double` in C, a `float` in Python) stores a sign, an exponent and 52 fraction bits, as in scientific notation with base 2. With the leading 1 that is not stored, this gives 53 significant bits: about 16 decimal digits, wherever the point is.

- **Exact**: sums of a few powers of two, such as 0.5 or 0.75, and whole numbers up to $2^{53}$.
- **Rounded**: 0.1, because it has no finite form in binary.

Every operation rounds its result again. So the order matters:

`(1e16 + 1) - 1e16` gives `0.0`

`(1e16 - 1e16) + 1` gives `1.0`

Around $10^{16}$, neighbouring floats are 2 apart.

<!-- level: advanced -->

The rules are set by the standard IEEE 754, so a single addition gives the same result on nearly all machines. Longer calculations can still differ, for instance if a compiler joins a multiplication and an addition into one step with one rounding.

Because addition is not associative, a compiler may not regroup a sum unless you allow it with an option such as `-ffast-math`.

Two errors deserve attention. **Absorption**: a small number is lost in a large one. **Cancellation**: subtracting two nearly equal numbers leaves mostly their old rounding errors. Better formulas help more than wider types. Python's `math.fsum` tracks the lost parts, and since version 3.12 the built-in `sum` is also more careful with floats.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Computer Systems: A Programmer's Perspective, chapter 2, on representing information. [The book's page](https://csapp.cs.cmu.edu/3e/home.html).
- [Floating-point arithmetic: issues and limitations](https://docs.python.org/3/tutorial/floatingpoint.html) in the official Python tutorial.
