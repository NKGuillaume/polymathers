---
slug: hcw-07-logic-gates
title: Logic gates
objectives:
- What does each gate need to output 1?
- Which gate flips a bit?
concepts:
- hcw-gates
exercises:
- key: trace
  concept: hcw-gates
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the inputs
  - Apply the gate
  - Read the output
  reference_answer: Name the inputs → Apply the gate → Read the output
  difficulty: 2
- key: measure
  concept: hcw-gates
  kind: check
  dimension: application
  format: numeric
  prompt: "AND of 1 and 0. What is the output?"
  answer: 0
  tolerance: 0
  reference_answer: "AND needs both."
  difficulty: 2
- key: repair
  concept: hcw-gates
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "AND means both"
  difficulty: 2
  format: fix
  lines:
  - "AND means either"
  - "AND means both"
  - The rule still needs a check
  wrong: 0
  fix: "AND means both"
  decoys:
  - "NOT means both"
  replies:
  - piece: "NOT means both"
    note: "An AI treats AND as either. Which step fails?"
- key: decision
  concept: hcw-gates
  kind: check
  dimension: application
  prompt: "What does OR need?"
  reference_answer: "one input"
  difficulty: 2
  format: blanks
  text: "The answer is {{one input}}."
  decoys:
  - "both inputs"
  replies:
  - piece: "both inputs"
    note: "An AI treats AND as either. Which step fails?"
- key: new-case
  concept: hcw-gates
  kind: check
  dimension: application
  format: numeric
  prompt: "OR of 1 and 0. What is the output?"
  answer: 1
  tolerance: 0
  reference_answer: "OR needs one."
  difficulty: 2
- key: another-trace
  concept: hcw-gates
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A door opens only if the key and the code are both present. Which gate is that?"
  reference_answer: "AND"
  difficulty: 2
  options:
  - text: "AND"
    correct: true
  - text: "OR"
    note: "An AI treats AND as either. Which step fails?"
- key: another-measure
  concept: hcw-gates
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. AND of 1 and 0. What is the output?"
  answer: 0
  tolerance: 0
  reference_answer: "AND needs both."
  difficulty: 2
- key: another-repair
  concept: hcw-gates
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. OR of 1 and 0. What is the output?"
  answer: 1
  tolerance: 0
  reference_answer: "OR needs one."
  difficulty: 2
- key: another-decision
  concept: hcw-gates
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. OR of 1 and 0. What is the output?"
  answer: 1
  tolerance: 0
  reference_answer: "OR needs one."
  difficulty: 2
- key: another-new-case
  concept: hcw-gates
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "OR of 1 and 0. What is the output?"
  answer: 1
  tolerance: 0
  reference_answer: "OR needs one."
  difficulty: 2
- key: count
  concept: hcw-gates
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "AND of 1 and 0?"
  reference_answer: "AND needs both."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: hcw-gates
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which gate flips a bit?"
  reference_answer: "NOT is the flip."
  difficulty: 2
  format: choice
  options:
  - text: "NOT"
    correct: true
  - text: "AND"
    note: "NOT is the flip."
- key: elsewhere
  concept: hcw-gates
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. OR of 1 and 0. What is the output?"
  answer: 1
  tolerance: 0
  reference_answer: "OR needs one."
  difficulty: 2
- key: first
  concept: hcw-gates
  kind: end_check
  stage: apply
  dimension: application
  prompt: "An alarm sounds if the door or the window opens. Which gate is that?"
  reference_answer: "OR needs one."
  difficulty: 2
  format: choice
  options:
  - text: "OR"
    correct: true
  - text: "AND"
    note: "OR needs one."
- key: sequence
  concept: hcw-gates
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the inputs
  - Apply the gate
  - Read the output
  reference_answer: Name the inputs → Apply the gate → Read the output
  difficulty: 2
  stage: apply
---

## Logic gates {#prediction}
<!-- locator: Logic gates -->
<!-- concept: hcw-gates -->
<!-- short -->

An AI says AND outputs 1 if either input is 1. Which gate is that?

### Try it
An AI says AND outputs 1 if either input is 1. Which gate is that?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-gates -->
<!-- short -->

AND needs both inputs. OR needs one. NOT flips its one input.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-gates -->
<!-- short -->

**An AI treats AND as either. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
AND is both. OR is either. The names are the rule.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which input pair makes AND 1 and OR 1?

## Logic gates {#read}
<!-- locator: Full text -->

**An AI says AND outputs 1 if either input is 1. Which gate is that?** AND needs both inputs. OR needs one. NOT flips its one input.

1. Name the inputs
2. Apply the gate
3. Read the output

**AND of 1 and 0. What is the output?** AND needs both.

AND is both. OR is either. The names are the rule.

**What does OR need?** one input

### Compare the outcomes
AND of 1 and 0 is 0. OR of the same pair is 1. That is the difference.

**Watch for this mistake.** An AI treats AND as either. Which step fails?

**Think back.** Which input pair makes AND 1 and OR 1?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
