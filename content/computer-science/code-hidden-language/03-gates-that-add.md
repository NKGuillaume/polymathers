---
slug: gates-that-add
title: Gates that add
objectives:
- Say what each gate does, and build one gate from others
- Add binary numbers column by column, as a circuit does
concepts:
- logic-gate-circuits
- half-and-full-adders
exercises:
- key: logic-gate-circuits-recall-1
  concept: logic-gate-circuits
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a NAND gate give 0?
  options:
  - text: Only when both inputs are 1
    correct: true
  - text: Whenever at least one input is 0
    note: In these cases it gives 1.
  - text: Only when both inputs are 0
    note: Then AND gives 0, and NAND turns this into 1.
  reference_answer: NAND is the opposite of AND.
  difficulty: 1
- key: logic-gate-circuits-recall-2
  concept: logic-gate-circuits
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which gate gives 1 if exactly one of its two inputs is 1?
  options:
  - text: XOR
    correct: true
  - text: OR
    note: OR also gives 1 when both inputs are 1.
  - text: NAND
    note: NAND also gives 1 when both inputs are 0.
  reference_answer: 'The X stands for "exclusive": one or the other, and not both.'
  difficulty: 1
- key: logic-gate-circuits-apply-1
  concept: logic-gate-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You connect both inputs of a NAND gate to the same wire A. What comes out?
  options:
  - text: NOT A
    correct: true
  - text: A itself
    note: That would be the result of AND. NAND turns it round.
  - text: Always 1
    note: When A is 1, both inputs are 1, and NAND gives 0.
  reference_answer: If A is 1, the result is 0. If A is 0, the result is 1.
  difficulty: 2
- key: half-and-full-adders-recall-1
  concept: half-and-full-adders
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which gate gives the sum digit of a half adder?
  options:
  - text: XOR
    correct: true
  - text: AND
    note: AND gives the carry.
  - text: OR
    note: OR would write 1 for 1 + 1, but the right digit of 10 is 0.
  reference_answer: The sum digit is 1 if exactly one of the bits is 1.
  difficulty: 1
- key: half-and-full-adders-recall-2
  concept: half-and-full-adders
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: All three inputs of a full adder are 1. What does it give?
  options:
  - text: Sum 1, carry 1
    correct: true
  - text: Sum 0, carry 1
    note: That is 2. Three ones make 3.
  - text: Sum 1, carry 0
    note: That is 1. The other two ones are lost.
  reference_answer: 'Three is 11 in binary: write 1, and carry 1.'
  difficulty: 1
- key: half-and-full-adders-apply-1
  concept: half-and-full-adders
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chain of four full adders works out 1011 + 0110. How many of the four columns produce a carry of 1?
  answer: 3
  tolerance: 0
  unit: columns
  reference_answer: Only the rightmost column has no carry. The result is 10001, or 11 + 6 = 17.
  difficulty: 2
- key: half-and-full-adders-connect-1
  concept: half-and-full-adders
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You have a box with nothing but NAND gates. Can you build a full adder?
  options:
  - text: Yes, NAND can make XOR, AND and OR
    correct: true
  - text: No, the sum digit needs a genuine XOR gate
    note: An XOR can be made from four NAND gates.
  - text: Only a half adder, as nothing can make the OR
    note: Turn both inputs round before a NAND, and you have OR.
  reference_answer: A full adder needs XOR, AND and OR, and NAND is universal.
  difficulty: 3
- key: logic-gate-circuits-do-1
  concept: logic-gate-circuits
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the sentences.
  text: With the inputs 1 and 1, XOR gives {{0}}, while OR gives {{1}}. The gate with two inputs that always gives
    the opposite of AND is {{NAND}}.
  decoys:
  - NOR
  - '2'
  reference_answer: XOR wants exactly one 1. OR is content with both.
  difficulty: 2
- key: logic-gate-circuits-do-2
  concept: logic-gate-circuits
  kind: check
  dimension: application
  format: sort
  prompt: The inputs are 1 and 0. What does each gate give? (NOR is OR followed by NOT.)
  groups:
    Gives 1:
    - OR
    - XOR
    - NAND
    Gives 0:
    - AND
    - NOR
  reference_answer: NOR turns the 1 of the OR gate round. NAND turns the 0 of the AND gate round.
  difficulty: 2
- key: logic-gate-circuits-solve-3
  concept: logic-gate-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should work out a OR b with nothing but NAND. Find the wrong line and fix it.
  code: true
  lines:
  - 'def or_gate(a, b):'
  - '    not_a = nand(a, a)'
  - '    not_b = nand(b, b)'
  - '    return nand(a, b)'
  wrong: 3
  fix: '    return nand(not_a, not_b)'
  decoys:
  - '    return nand(not_a, b)'
  - '    return nand(a, not_a)'
  reference_answer: The result is 0 only if not_a and not_b are both 1, that is, if a and b are both 0.
  difficulty: 2
- key: half-and-full-adders-do-1
  concept: half-and-full-adders
  kind: check
  dimension: application
  format: blanks
  prompt: Add 0111 and 0101 in binary.
  text: In the right column, 1 plus 1 makes two, so write {{0}} and carry {{1}}. When all the columns are done,
    the result is {{1100}}.
  decoys:
  - '1010'
  - '1110'
  - '2'
  reference_answer: $7 + 5 = 12$, and 12 is 1100.
  difficulty: 2
- key: half-and-full-adders-do-2
  concept: half-and-full-adders
  kind: check
  dimension: application
  format: sort
  prompt: These are the three inputs of a full adder. What is its carry output?
  groups:
    Carry 1:
    - 1, 1, 0
    - 1, 0, 1
    - 1, 1, 1
    Carry 0:
    - 0, 0, 1
    - 1, 0, 0
  reference_answer: The carry is 1 if at least two inputs are 1.
  difficulty: 2
- key: half-and-full-adders-solve-3
  concept: half-and-full-adders
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A full adder in Python, for bits that are 0 or 1. The sign ^ means XOR, and & means AND. Find the wrong
    line and fix it.
  code: true
  lines:
  - 'def full_adder(a, b, c):'
  - '    half = a ^ b'
  - '    total = half ^ c'
  - '    carry = a & b'
  - '    return total, carry'
  wrong: 3
  fix: '    carry = a & b or half & c'
  decoys:
  - '    carry = a & b and half & c'
  - '    carry = a or b or c'
  reference_answer: A carry comes from a and b, or from their sum together with c. The old line misses 1 + 0 + 1.
  difficulty: 2
- key: logic-gate-circuits-distinguish-1
  concept: logic-gate-circuits
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Each row shows what one gate gives for the inputs 00, 01, 10 and 11, in that order. Name the gates.
  text: |-
    0 1 1 1  is  {{OR}}
    0 1 1 0  is  {{XOR}}
    1 1 1 0  is  {{NAND}}
    1 0 0 0  is  {{NOR}}
  decoys:
  - AND
  replies:
  - piece: AND
    note: AND gives 0 0 0 1.
  reference_answer: OR and XOR differ only for 1, 1. NAND is 0 only for 1, 1, and NOR is 1 only for 0, 0.
  difficulty: 3
- key: logic-gate-circuits-transfer-1
  concept: logic-gate-circuits
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A stairwell lamp has a switch at the bottom and one at the top. With both at 0 it is dark, and flipping
    either switch must always change the lamp. Which gate does this?
  options:
  - text: XOR
    correct: true
  - text: OR
    note: With both at 1 the lamp stays on, so going from 0, 1 to 1, 1 changes nothing.
  - text: AND
    note: From 0, 0, flipping one switch leaves the lamp dark.
  - text: NAND
    note: With both at 0 it is already on, and it should be dark.
  reference_answer: The lamp is on when exactly one switch is at 1, so every flip changes it.
  difficulty: 3
- key: half-and-full-adders-distinguish-1
  concept: half-and-full-adders
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What is the smallest adder that does each job?
  groups:
    Half adder:
    - The rightmost column of a long sum
    - Adding two single bits
    Full adder:
    - A column that receives a carry
    - Counting the 1s among three bits
  replies:
  - piece: The rightmost column of a long sum
    note: Nothing comes in from the right, so there are two inputs.
  - piece: Adding two single bits
    note: Two inputs, a sum and a carry.
  - piece: A column that receives a carry
    note: "It has two digits and the carry: three inputs."
  - piece: Counting the 1s among three bits
    note: Three inputs. Carry and sum together write the count, from 00 to 11.
  reference_answer: A half adder takes two bits, a full adder three.
  difficulty: 3
- key: half-and-full-adders-transfer-1
  concept: half-and-full-adders
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Three judges each press a button (1) or not (0). The three bits go into a full adder. A green lamp should
    light if at least two judges press. What do you connect it to?
  options:
  - text: The carry output
    correct: true
  - text: The sum output
    note: The sum is 1 for one or three presses, and 0 for two.
  - text: The XOR of the first two inputs
    note: This is 1 when just one of those two judges presses.
  - text: The AND of the first two inputs
    note: This misses a pair that includes the third judge.
  reference_answer: The carry is worth two, so it is 1 exactly when two or three inputs are 1.
  difficulty: 3
---

## Switches that press switches {#logic-gate-circuits}
<!-- locator: Idea 1 -->
<!-- concept: logic-gate-circuits -->
<!-- level: beginner -->

A normal switch needs a finger. Now imagine a switch that is pressed by electricity. When a current arrives, it closes by itself.

This changes everything. One circuit can now operate the next one, and nobody has to touch it.

A small circuit made of such switches is called a **gate**. Bits go in, and one bit comes out:

- **AND**: 1 if both inputs are 1.
- **OR**: 1 if at least one input is 1.
- **NOT**: turns 0 into 1, and 1 into 0.

The output of one gate can be the input of another. So gates can be joined like building blocks.

<!-- level: intermediate -->

The electric switch was once a **relay**, later a vacuum tube, and is now a **transistor**. The logic is the same for all of them.

Three more gates have two inputs:

- **XOR** (exclusive or): 1 if exactly one input is 1.
- **NAND**: AND followed by NOT. It gives 0 only if both inputs are 1.
- **NOR**: OR followed by NOT. It gives 1 only if both inputs are 0.

NAND is **universal**: all the others can be made from it. Join both inputs, and you have NOT. Put that NOT behind a NAND, and you have AND. Turn both inputs round before a NAND, and you have OR.

<!-- level: advanced -->

NOR is universal too, while AND and OR alone are not: without some kind of NOT, turning an input on can never turn an output off.

Being universal does not mean that chips are built from NAND only. Designers use whole libraries of gates and let software choose among them. In the common CMOS technology a NAND takes four transistors, and an AND takes six, as it is a NAND with a NOT behind it.

A gate is also an ideal. Real signals are voltages, and a gate treats a range of them as 0 and another as 1. Each gate needs a short time to react, so a long chain of gates is slower than a short one.


## Carry the one {#half-and-full-adders}
<!-- locator: Idea 2 -->
<!-- concept: half-and-full-adders -->
<!-- level: beginner -->

Add two bits. There are only a few cases:

- 0 + 0 = 00
- 0 + 1 = 01
- 1 + 1 = 10 (this is binary for two)

Look at the right digit. It is 1 if exactly one of the bits is 1. That is an XOR gate!

Look at the left digit, the **carry**. It is 1 only if both bits are 1. That is an AND gate!

So two gates can add. For longer numbers, you place such adders in a row. Each one hands its carry to the neighbour on the left, just as you do on paper.

<!-- level: intermediate -->

A **half adder** has two inputs. Sum = A XOR B, and carry = A AND B.

In a longer sum, each column also receives a carry from the right. A **full adder** has three inputs. It is made of two half adders and an OR gate. Its sum is 1 if an odd number of inputs are 1, and its carry is 1 if at least two of them are 1.

Chain $n$ full adders, and you can add numbers of $n$ bits. This is a **ripple-carry adder**. Example:

```text
  0110   (6)
+ 0011   (3)
  ----
  1001   (9)
```

The second and the third column from the right produce a carry.

<!-- level: advanced -->

The name "ripple" points to the weakness. The leftmost column cannot be sure of its result until the carry has travelled through all the others. For 64 bits this is a long way, so real processors use designs such as **carry lookahead**, which work out carries in advance with more gates. More hardware buys less waiting.

One detail is pleasing: the OR gate in a full adder could just as well be an XOR. The two half adders never produce a carry at the same time, and the two gates differ only in that case.

An adder can be made to subtract too, with a suitable code for negative numbers. That code is a topic of its own.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Code, chapter 8 on relays and gates, and chapter 14 on adding with logic gates.
- [Dive into Systems: arithmetic and logic circuits](https://diveintosystems.org/book/C5-Arch/arithlogiccircs.html), a free online textbook.
