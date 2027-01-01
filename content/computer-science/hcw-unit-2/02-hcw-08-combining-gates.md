---
slug: hcw-08-combining-gates
title: Combining gates
objectives:
- How do you build a rule from gates?
- What does a missing gate change?
concepts:
- hcw-combining-gates
exercises:
- key: trace
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Write the cases that should be 1
  - Build them from AND OR and NOT
  - Check a case
  reference_answer: Write the cases that should be 1 → Build them from AND OR and NOT → Check a case
  difficulty: 2
- key: measure
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: numeric
  prompt: "A rule is 1 only when both inputs differ. Can AND, OR and NOT build it? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "XOR is AND, OR and NOT."
  difficulty: 2
- key: repair
  concept: hcw-combining-gates
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "AND, OR and NOT are enough"
  difficulty: 2
  format: fix
  lines:
  - "A fourth gate is required"
  - "AND, OR and NOT are enough"
  - The rule still needs a check
  wrong: 0
  fix: "AND, OR and NOT are enough"
  decoys:
  - "NOT cannot be used"
  replies:
  - piece: "NOT cannot be used"
    note: "An AI says the rule needs a fourth gate. Which step fails?"
- key: decision
  concept: hcw-combining-gates
  kind: check
  dimension: application
  prompt: "What can the three gates build?"
  reference_answer: "any rule on bits"
  difficulty: 2
  format: blanks
  text: "The answer is {{any rule on bits}}."
  decoys:
  - "only AND"
  replies:
  - piece: "only AND"
    note: "An AI says the rule needs a fourth gate. Which step fails?"
- key: new-case
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: numeric
  prompt: "Same question, smaller. Two inputs, output 1 only when both are 1. Buildable? Answer 1."
  answer: 1
  tolerance: 0
  reference_answer: "That is AND itself."
  difficulty: 2
- key: another-trace
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A lock opens only when the two switches disagree. Which set of gates can build it?"
  reference_answer: "AND, OR and NOT"
  difficulty: 2
  options:
  - text: "AND, OR and NOT"
    correct: true
  - text: "A new gate that must be invented"
    note: "An AI says the rule needs a fourth gate. Which step fails?"
- key: another-measure
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A rule is 1 only when both inputs differ. Can AND, OR and NOT build it? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "XOR is AND, OR and NOT."
  difficulty: 2
- key: another-repair
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Same question, smaller. Two inputs, output 1 only when both are 1. Buildable? Answer 1."
  answer: 1
  tolerance: 0
  reference_answer: "That is AND itself."
  difficulty: 2
- key: another-decision
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Same question, smaller. Two inputs, output 1 only when both are 1. Buildable? Answer 1."
  answer: 1
  tolerance: 0
  reference_answer: "That is AND itself."
  difficulty: 2
- key: another-new-case
  concept: hcw-combining-gates
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Same question, smaller. Two inputs, output 1 only when both are 1. Buildable? Answer 1."
  answer: 1
  tolerance: 0
  reference_answer: "That is AND itself."
  difficulty: 2
- key: count
  concept: hcw-combining-gates
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Can the three gates build XOR? 1 for yes."
  reference_answer: "XOR is AND, OR and NOT."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: hcw-combining-gates
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which set is enough?"
  reference_answer: "The three cover every rule."
  difficulty: 2
  format: choice
  options:
  - text: "AND, OR and NOT"
    correct: true
  - text: "AND alone"
    note: "The three cover every rule."
- key: elsewhere
  concept: hcw-combining-gates
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Same question, smaller. Two inputs, output 1 only when both are 1. Buildable? Answer 1."
  answer: 1
  tolerance: 0
  reference_answer: "That is AND itself."
  difficulty: 2
- key: first
  concept: hcw-combining-gates
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A light is on only when the switch is off. Which gates build that?"
  reference_answer: "NOT is the flip."
  difficulty: 2
  format: choice
  options:
  - text: "NOT"
    correct: true
  - text: "AND and OR only"
    note: "NOT is the flip."
- key: sequence
  concept: hcw-combining-gates
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write the cases that should be 1
  - Build them from AND OR and NOT
  - Check a case
  reference_answer: Write the cases that should be 1 → Build them from AND OR and NOT → Check a case
  difficulty: 2
  stage: apply
---

## Combining gates {#prediction}
<!-- locator: Combining gates -->
<!-- concept: hcw-combining-gates -->
<!-- short -->

An AI says a rule needs a new kind of gate. What can AND, OR and NOT already build?

### Try it
An AI says a rule needs a new kind of gate. What can AND, OR and NOT already build?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-combining-gates -->
<!-- short -->

Any rule on bits can be built from AND, OR and NOT. A missing gate changes which cases come out 1.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-combining-gates -->
<!-- short -->

**An AI says the rule needs a fourth gate. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The three gates are enough. A new gate is a convenience, not a need.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which case would flip if you dropped the NOT?

## Combining gates {#read}
<!-- locator: Full text -->

**An AI says a rule needs a new kind of gate. What can AND, OR and NOT already build?** Any rule on bits can be built from AND, OR and NOT. A missing gate changes which cases come out 1.

1. Write the cases that should be 1
2. Build them from AND OR and NOT
3. Check a case

**A rule is 1 only when both inputs differ. Can AND, OR and NOT build it? Answer 1 for yes.** XOR is AND, OR and NOT.

The three gates are enough. A new gate is a convenience, not a need.

**What can the three gates build?** any rule on bits

### Compare the outcomes
XOR looks new. It is AND, OR and NOT. No fourth gate is required.

**Watch for this mistake.** An AI says the rule needs a fourth gate. Which step fails?

**Think back.** Which case would flip if you dropped the NOT?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
