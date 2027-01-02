---
slug: dm-01-counting-when-order-matters
title: Counting when order matters
objectives:
- When does the order of choices change the count?
- How do you count arrangements without listing them?
concepts:
- arrangements
exercises:
- key: trace
  concept: arrangements
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the steps in order
  - Count the options at each step
  - Multiply the shrinking list
  reference_answer: List the steps in order → Count the options at each step → Multiply the shrinking list
  difficulty: 2
- key: measure
  concept: arrangements
  kind: check
  dimension: application
  format: numeric
  prompt: "How many ways to seat 3 people in a row?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 times 1 is 6."
  difficulty: 2
- key: repair
  concept: arrangements
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Multiply the shrinking options"
  difficulty: 2
  format: fix
  lines:
  - "Add the number of options"
  - "Multiply the shrinking options"
  - The rule still needs a check
  wrong: 0
  fix: "Multiply the shrinking options"
  decoys:
  - "Divide by the number of orders"
  replies:
  - piece: "Divide by the number of orders"
    note: "An AI adds the options instead of multiplying. Which step fails?"
- key: decision
  concept: arrangements
  kind: check
  dimension: application
  prompt: "Which count is an arrangement?"
  reference_answer: "order matters"
  difficulty: 2
  format: blanks
  text: "The answer is {{order matters}}."
  decoys:
  - "order does not matter"
  replies:
  - piece: "order does not matter"
    note: "An AI adds the options instead of multiplying. Which step fails?"
- key: new-case
  concept: arrangements
  kind: check
  dimension: application
  format: numeric
  prompt: "How many 2-letter codes from A B C with no repeat?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 is 6."
  difficulty: 2
- key: another-trace
  concept: arrangements
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Three people need a front, middle and back seat. Which count fits?"
  reference_answer: "Multiply 3 by 2 by 1"
  difficulty: 2
  options:
  - text: "Multiply 3 by 2 by 1"
    correct: true
  - text: "Add 3 and 2 and 1"
    note: "An AI adds the options instead of multiplying. Which step fails?"
- key: another-measure
  concept: arrangements
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many ways to seat 3 people in a row?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 times 1 is 6."
  difficulty: 2
- key: another-repair
  concept: arrangements
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many 2-letter codes from A B C with no repeat?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 is 6."
  difficulty: 2
- key: another-decision
  concept: arrangements
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many 2-letter codes from A B C with no repeat?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 is 6."
  difficulty: 2
- key: another-new-case
  concept: arrangements
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many 2-letter codes from A B C with no repeat?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 is 6."
  difficulty: 2
- key: count
  concept: arrangements
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many ways to seat 3 people in a row?"
  reference_answer: "3 times 2 times 1 is 6."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{6}}"
- key: reason
  concept: arrangements
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which rule fits seating people in a row?"
  reference_answer: "Order changes the count, so multiply."
  difficulty: 2
  format: choice
  options:
  - text: "Multiply a shrinking list"
    correct: true
  - text: "Add the options"
    note: "Order changes the count, so multiply."
- key: elsewhere
  concept: arrangements
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many 2-letter codes from A B C with no repeat?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 is 6."
  difficulty: 2
- key: first
  concept: arrangements
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A raffle draws first and second prize from 8 names. Which count fits?"
  reference_answer: "First and second are different seats."
  difficulty: 2
  format: choice
  options:
  - text: "Multiply 8 by 7"
    correct: true
  - text: "Add 8 and 7"
    note: "First and second are different seats."
- key: sequence
  concept: arrangements
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the steps in order
  - Count the options at each step
  - Multiply the shrinking list
  reference_answer: List the steps in order → Count the options at each step → Multiply the shrinking list
  difficulty: 2
  stage: apply
---

## Counting when order matters {#prediction}
<!-- locator: Counting when order matters -->
<!-- concept: arrangements -->
<!-- short -->

An AI says 3 shirts and 2 hats make 5 outfits. What did it forget?

### Try it
An AI says 3 shirts and 2 hats make 5 outfits. What did it forget?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: arrangements -->
<!-- short -->

If order matters and nothing repeats, multiply a shrinking list of options. Three choices then two is six, not five.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: arrangements -->
<!-- short -->

**An AI adds the options instead of multiplying. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Multiply the options at each step. Adding them counts the steps, not the outfits.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you divide by if the order of shirt and hat did not matter?

## Counting when order matters {#read}
<!-- locator: Full text -->

**An AI says 3 shirts and 2 hats make 5 outfits. What did it forget?** If order matters and nothing repeats, multiply a shrinking list of options. Three choices then two is six, not five.

1. List the steps in order
2. Count the options at each step
3. Multiply the shrinking list

**How many ways to seat 3 people in a row?** 3 times 2 times 1 is 6.

Multiply the options at each step. Adding them counts the steps, not the outfits.

**Which count is an arrangement?** order matters

### Compare the outcomes
Seat A B C as ABC, ACB, BAC, BCA, CAB, CBA. Adding 3 and 2 gives 5 and misses one order.

**Watch for this mistake.** An AI adds the options instead of multiplying. Which step fails?

**Think back.** What would you divide by if the order of shirt and hat did not matter?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
