---
slug: pr-07-sets
title: Sets
objectives:
- What is in the set, and what is out?
- When are two sets the same?
concepts:
- sets
exercises:
- key: trace
  concept: sets
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the candidates
  - Drop the repeats
  - Count the members
  reference_answer: List the candidates → Drop the repeats → Count the members
  difficulty: 2
- key: measure
  concept: sets
  kind: check
  dimension: application
  format: numeric
  prompt: "How many members in pepperoni, mushroom, pepperoni?"
  answer: 2
  tolerance: 0
  reference_answer: "Pepperoni is one member."
  difficulty: 2
- key: repair
  concept: sets
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Drop the repeat"
  difficulty: 2
  format: fix
  lines:
  - "Count the repeat twice"
  - "Drop the repeat"
  - The rule still needs a check
  wrong: 0
  fix: "Drop the repeat"
  decoys:
  - "Order changes the set"
  replies:
  - piece: "Order changes the set"
    note: "An AI counts a repeated item twice. Which step fails?"
- key: decision
  concept: sets
  kind: check
  dimension: application
  prompt: "When are two sets equal?"
  reference_answer: "same members"
  difficulty: 2
  format: blanks
  text: "The answer is {{same members}}."
  decoys:
  - "same order"
  replies:
  - piece: "same order"
    note: "An AI counts a repeated item twice. Which step fails?"
- key: new-case
  concept: sets
  kind: check
  dimension: application
  format: numeric
  prompt: "How many members in a, b, a, c?"
  answer: 3
  tolerance: 0
  reference_answer: "A appears once."
  difficulty: 2
- key: another-trace
  concept: sets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A roster lists Ana, Ben, Ana. How many students is that?"
  reference_answer: "Two"
  difficulty: 2
  options:
  - text: "Two"
    correct: true
  - text: "Three"
    note: "An AI counts a repeated item twice. Which step fails?"
- key: another-measure
  concept: sets
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many members in pepperoni, mushroom, pepperoni?"
  answer: 2
  tolerance: 0
  reference_answer: "Pepperoni is one member."
  difficulty: 2
- key: another-repair
  concept: sets
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many members in a, b, a, c?"
  answer: 3
  tolerance: 0
  reference_answer: "A appears once."
  difficulty: 2
- key: another-decision
  concept: sets
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many members in a, b, a, c?"
  answer: 3
  tolerance: 0
  reference_answer: "A appears once."
  difficulty: 2
- key: another-new-case
  concept: sets
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many members in a, b, a, c?"
  answer: 3
  tolerance: 0
  reference_answer: "A appears once."
  difficulty: 2
- key: count
  concept: sets
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many members in pepperoni, mushroom, pepperoni?"
  reference_answer: "Pepperoni is one member."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: sets
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which two sets are equal?"
  reference_answer: "Membership decides equality."
  difficulty: 2
  format: choice
  options:
  - text: "Same members, any order"
    correct: true
  - text: "Same order, different members"
    note: "Membership decides equality."
- key: elsewhere
  concept: sets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many members in a, b, a, c?"
  answer: 3
  tolerance: 0
  reference_answer: "A appears once."
  difficulty: 2
- key: first
  concept: sets
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A bag holds red, blue, red. How many colors?"
  reference_answer: "A set drops the repeat."
  difficulty: 2
  format: choice
  options:
  - text: "2"
    correct: true
  - text: "3"
    note: "A set drops the repeat."
- key: sequence
  concept: sets
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the candidates
  - Drop the repeats
  - Count the members
  reference_answer: List the candidates → Drop the repeats → Count the members
  difficulty: 2
  stage: apply
---

## Sets {#prediction}
<!-- locator: Sets -->
<!-- concept: sets -->
<!-- short -->

An AI says the set of toppings is pepperoni, mushroom, pepperoni. How many items is that?

### Try it
An AI says the set of toppings is pepperoni, mushroom, pepperoni. How many items is that?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: sets -->
<!-- short -->

A set holds distinct items. Repeats do not add a member. Two sets are equal when they have the same members.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: sets -->
<!-- short -->

**An AI counts a repeated item twice. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Membership is yes or no. A repeat is still one member.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would make two sets different?

## Sets {#read}
<!-- locator: Full text -->

**An AI says the set of toppings is pepperoni, mushroom, pepperoni. How many items is that?** A set holds distinct items. Repeats do not add a member. Two sets are equal when they have the same members.

1. List the candidates
2. Drop the repeats
3. Count the members

**How many members in pepperoni, mushroom, pepperoni?** Pepperoni is one member.

Membership is yes or no. A repeat is still one member.

**When are two sets equal?** same members

### Compare the outcomes
Pepperoni twice is still one topping. The set has two members, not three.

**Watch for this mistake.** An AI counts a repeated item twice. Which step fails?

**Think back.** What would make two sets different?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
