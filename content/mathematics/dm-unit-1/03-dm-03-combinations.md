---
slug: dm-03-combinations
title: Combinations
objectives:
- When does order not matter?
- How do you turn arrangements into selections?
concepts:
- selections
exercises:
- key: trace
  concept: selections
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Count the arrangements
  - Count the orders of one group
  - Divide
  reference_answer: Count the arrangements then Count the orders of one group then Divide
  difficulty: 2
- key: measure
  concept: selections
  kind: check
  dimension: application
  format: numeric
  prompt: "How many ways to choose 2 of 4 toppings?"
  answer: 6
  tolerance: 0
  reference_answer: "4 times 3 over 2 is 6."
  difficulty: 2
- key: repair
  concept: selections
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Divide by the orders of each group"
  difficulty: 2
  format: fix
  lines:
  - "Leave the arrangements as the answer"
  - "Divide by the orders of each group"
  - The rule still needs a check
  wrong: 0
  fix: "Divide by the orders of each group"
  decoys:
  - "Multiply by the orders again"
  replies:
  - piece: "Multiply by the orders again"
    note: That is the claim that fails.
- key: decision
  concept: selections
  kind: check
  dimension: application
  prompt: "Which count is a combination?"
  reference_answer: "order does not matter"
  difficulty: 2
  format: blanks
  text: "The answer is {{order does not matter}}."
  decoys:
  - "order matters"
  replies:
  - piece: "order matters"
    note: That is the claim that fails.
- key: new-case
  concept: selections
  kind: check
  dimension: application
  format: numeric
  prompt: "How many ways to choose 2 of 5?"
  answer: 10
  tolerance: 0
  reference_answer: "5 times 4 over 2 is 10."
  difficulty: 2
- key: another-trace
  concept: selections
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Count the arrangements
  - Count the orders of one group
  - Divide
  reference_answer: Count the arrangements then Count the orders of one group then Divide
  difficulty: 2
- key: another-measure
  concept: selections
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many ways to choose 2 of 4 toppings?"
  answer: 6
  tolerance: 0
  reference_answer: "4 times 3 over 2 is 6."
  difficulty: 2
- key: another-repair
  concept: selections
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Divide by the orders of each group"
  difficulty: 2
  lines:
  - "Leave the arrangements as the answer"
  - "Divide by the orders of each group"
  - The rule still needs a check
  wrong: 0
  fix: "Divide by the orders of each group"
  decoys:
  - "Multiply by the orders again"
  replies:
  - piece: "Multiply by the orders again"
    note: That is the claim that fails.
- key: another-decision
  concept: selections
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "Which count is a combination?"
  reference_answer: "order does not matter"
  difficulty: 2
  text: "The answer is {{order does not matter}}."
  decoys:
  - "order matters"
  replies:
  - piece: "order matters"
    note: That is the claim that fails.
- key: another-new-case
  concept: selections
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many ways to choose 2 of 5?"
  answer: 10
  tolerance: 0
  reference_answer: "5 times 4 over 2 is 10."
  difficulty: 2
- key: end-apply
  concept: selections
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. How many ways to choose 2 of 5?"
  answer: 10
  tolerance: 0
  reference_answer: "5 times 4 over 2 is 10."
  difficulty: 2
- key: end-distinguish
  concept: selections
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which rule fits choosing a committee?"
  options:
  - text: "Divide arrangements by orders"
    correct: true
  - text: "Keep every order"
    note: That is the claim that fails.
  reference_answer: "Divide arrangements by orders"
  difficulty: 2
- key: end-transfer
  concept: selections
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many ways to choose 2 of 5?"
  answer: 10
  tolerance: 0
  reference_answer: "5 times 4 over 2 is 10."
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: selections -->
<!-- short -->

An AI counts every order of a pizza topping set as a different pizza. What should it divide by?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: selections -->
<!-- short -->

If order does not matter, count the arrangements, then divide by the number of orders of each group.

### Follow the steps
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: selections -->
<!-- short -->

**An AI forgets to divide. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: selections -->

If order does not matter, count the arrangements, then divide by the number of orders of each group.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: selections -->

When would this rule fail on a case the lesson did not show?
