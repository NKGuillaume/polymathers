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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Count the arrangements
  - Count the orders of one group
  - Divide
  reference_answer: Count the arrangements → Count the orders of one group → Divide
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI forgets to divide. Which step fails?"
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
    note: "An AI forgets to divide. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "Guests pick 3 toppings from 6. Order on the pizza does not matter. Which count fits?"
  reference_answer: "Divide the arrangements by the orders of a group"
  difficulty: 2
  options:
  - text: "Divide the arrangements by the orders of a group"
    correct: true
  - text: "Keep every order as a different pizza"
    note: "An AI forgets to divide. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many ways to choose 2 of 5?"
  answer: 10
  tolerance: 0
  reference_answer: "5 times 4 over 2 is 10."
  difficulty: 2
- key: another-decision
  concept: selections
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many ways to choose 2 of 5?"
  answer: 10
  tolerance: 0
  reference_answer: "5 times 4 over 2 is 10."
  difficulty: 2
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
- key: count
  concept: selections
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many ways to choose 2 of 4 toppings?"
  reference_answer: "4 times 3 over 2 is 6."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{6}}"
- key: reason
  concept: selections
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which rule fits choosing a committee?"
  reference_answer: "A committee is the same in any order."
  difficulty: 2
  format: choice
  options:
  - text: "Divide arrangements by orders"
    correct: true
  - text: "Keep every order"
    note: "A committee is the same in any order."
- key: elsewhere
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
- key: first
  concept: selections
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A pizza chooses 2 of 4 toppings. How many different pizzas?"
  reference_answer: "Order on the pizza does not make a new pizza."
  difficulty: 2
  format: choice
  options:
  - text: "6"
    correct: true
  - text: "12"
    note: "Order on the pizza does not make a new pizza."
- key: sequence
  concept: selections
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Count the arrangements
  - Count the orders of one group
  - Divide
  reference_answer: Count the arrangements → Count the orders of one group → Divide
  difficulty: 2
  stage: apply
---

## Combinations {#prediction}
<!-- locator: Combinations -->
<!-- concept: selections -->
<!-- short -->

An AI counts every order of a pizza topping set as a different pizza. What should it divide by?

### Try it
An AI counts every order of a pizza topping set as a different pizza. What should it divide by?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: selections -->
<!-- short -->

If order does not matter, count the arrangements, then divide by the number of orders of each group.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: selections -->
<!-- short -->

**An AI forgets to divide. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Divide by the orders of one group. Leaving the arrangements counts seats, not toppings.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you skip dividing by if the topping order on the pizza did matter?

## Combinations {#read}
<!-- locator: Full text -->

**An AI counts every order of a pizza topping set as a different pizza. What should it divide by?** If order does not matter, count the arrangements, then divide by the number of orders of each group.

1. Count the arrangements
2. Count the orders of one group
3. Divide

**How many ways to choose 2 of 4 toppings?** 4 times 3 over 2 is 6.

Divide by the orders of one group. Leaving the arrangements counts seats, not toppings.

**Which count is a combination?** order does not matter

### Compare the outcomes
ABCD as a committee is the same as DCBA. Counting both is the mistake the division removes.

**Watch for this mistake.** An AI forgets to divide. Which step fails?

**Think back.** What would you skip dividing by if the topping order on the pizza did matter?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
