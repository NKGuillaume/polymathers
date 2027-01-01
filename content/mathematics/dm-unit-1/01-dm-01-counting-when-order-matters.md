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
  prompt: Build the steps in order.
  items:
  - List the steps in order
  - Count the options at each step
  - Multiply the shrinking list
  reference_answer: List the steps in order then Count the options at each step then Multiply the shrinking list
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
  prompt: Find the faulty line and replace it.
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
    note: That is the claim that fails.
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
    note: That is the claim that fails.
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
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - List the steps in order
  - Count the options at each step
  - Multiply the shrinking list
  reference_answer: List the steps in order then Count the options at each step then Multiply the shrinking list
  difficulty: 2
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
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Multiply the shrinking options"
  difficulty: 2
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
    note: That is the claim that fails.
- key: another-decision
  concept: arrangements
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "Which count is an arrangement?"
  reference_answer: "order matters"
  difficulty: 2
  text: "The answer is {{order matters}}."
  decoys:
  - "order does not matter"
  replies:
  - piece: "order does not matter"
    note: That is the claim that fails.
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
- key: first
  concept: arrangements
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. How many 2-letter codes from A B C with no repeat?"
  answer: 6
  tolerance: 0
  reference_answer: "3 times 2 is 6."
  difficulty: 2
- key: reason
  concept: arrangements
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which rule fits seating people in a row?"
  options:
  - text: "Multiply a shrinking list"
    correct: true
  - text: "Add the options"
    note: That is the claim that fails.
  reference_answer: "Multiply a shrinking list"
  difficulty: 2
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
- key: count
  concept: arrangements
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many ways to seat 3 people in a row?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{6}}"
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
  reference_answer: Follow the steps in order.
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
If order matters and nothing repeats, multiply a shrinking list of options. Three choices then two is six, not five.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Counting when order matters {#read}
<!-- locator: Full text -->

**An AI says 3 shirts and 2 hats make 5 outfits. What did it forget?** If order matters and nothing repeats, multiply a shrinking list of options. Three choices then two is six, not five.

An AI adds the options instead of multiplying. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
