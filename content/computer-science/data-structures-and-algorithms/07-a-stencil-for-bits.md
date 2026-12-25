---
slug: a-stencil-for-bits
title: A stencil for bits
objectives:
- Read and change single bits with a mask
- Count through all the subsets of a few things
concepts:
- bit-masks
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
- key: bit-masks-connect-1
  concept: bit-masks
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: Each number `m` from 0 to 15 stands for one set of four things. How many of these sets pass the test `m
    & 0b0101 == 0b0101`?
  answer: 4
  tolerance: 0
  unit: sets
  reference_answer: The mask asks for things 0 and 2. The other two may be in or out, so there are $2 \cdot 2 =
    4$ sets.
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
- key: bit-masks-distinguish-1
  concept: bit-masks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Some lines can safely run twice. Does running each line twice leave `x` as running it once would?
  code: true
  groups:
    Same as once:
    - x = x | 4
    - x = x & ~4
    Differs from once:
    - x = x ^ 4
    - x = x + 4
  replies:
  - piece: x = x | 4
    note: The bit is already on the second time, and OR leaves it on.
  - piece: x = x & ~4
    note: The bit is already off the second time, and it stays off.
  - piece: x = x ^ 4
    note: XOR turns the bit over. The second run turns it back.
  - piece: x = x + 4
    note: '`+` knows nothing about bits being set already. The second run adds another 4.'
  reference_answer: OR switches a bit on and AND with `~` switches it off, and both stay that way. XOR turns the
    bit back on the second run, and `+` adds again.
  difficulty: 3
- key: bit-masks-transfer-1
  concept: bit-masks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A file system stores permissions as bits: read is 4, write is 2, run is 1. The file starts as read only.
    Fill the gaps to check whether it may be run, then switch write on, then switch read off. The program should
    print `False`, then `6`, then `2`.'
  code: true
  text: |-
    READ, WRITE, RUN = 4, 2, 1
    mode = READ
    print(mode & {{RUN}} != 0)
    mode = mode | {{WRITE}}
    print(mode)
    mode = mode & {{~READ}}
    print(mode)
  decoys:
  - READ
  - ~WRITE
  - -READ
  replies:
  - piece: READ
    note: This is the mask of the read bit. Here you need to ask about running, or to switch writing on.
  - piece: ~WRITE
    note: A turned-round mask holds every bit but one. It does not pick out the write bit.
  - piece: -READ
    note: A minus sign is not the same as `~`. `-4` still has the read bit set.
  reference_answer: AND with the mask tests a bit, OR switches it on, and AND with the turned-round mask switches
    it off.
  difficulty: 3
---

## One hole in a card {#bit-masks}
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


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Bitwise operations on integers](https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types), the Python documentation.
