---
slug: sd-09-different-layer
title: Different layer
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- layers
exercises:
- key: trace
  concept: layers
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for placing a check.
  items:
  - Name the information the check needs
  - Name the layer that has that information
  - Put the check in that layer
  - Remove the check from layers that lack the information
  reference_answer: Name the information the check needs → Name the layer that has that information → Put the check in that layer → Remove the check from layers that lack the information
  difficulty: 2
  decoys:
  - Put the check in the layer that noticed the problem
  replies:
  - piece: Put the check in the layer that noticed the problem
    note: That layer may not have the information.
- key: measure
  concept: layers
  kind: check
  dimension: application
  format: numeric
  prompt: "A validation needs the database and lives in the UI. How many places have the information?"
  answer: 1
  tolerance: 0
  reference_answer: "The database layer."
  difficulty: 2
- key: repair
  concept: layers
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Solve the problem where you noticed it"
  - "Solve the problem where the information is"
  - The rule still needs a test
  wrong: 0
  fix: "Solve the problem where the information is"
  decoys:
  - "Check in every layer"
  replies:
  - piece: "Check in every layer"
    note: Most layers lack the information.
  reference_answer: "Solve the problem where the information is"
  difficulty: 2
- key: decision
  concept: layers
  kind: check
  dimension: application
  format: blanks
  prompt: "Where should a check live?"
  reference_answer: "in the layer that has the information"
  difficulty: 2
  text: "A check lives {{in the layer that has the information}}."
  decoys:
  - "in the layer that noticed it"
  replies:
  - piece: "in the layer that noticed it"
    note: Noticing is not having the information.
- key: new-case
  concept: layers
  kind: check
  dimension: application
  format: numeric
  prompt: "A second check needs a user role and lives in the UI. How many UI layers have the role store?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: layers
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A check in the UI cannot see the database rule. Where should it move?"
  reference_answer: "To the layer with the rule"
  difficulty: 2
  options:
  - text: "To the layer with the rule"
    correct: true
  - text: "Stay in the UI"
    note: "The UI does not have the rule."
- key: another-measure
  concept: layers
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "After the fix, how many of the bad paths remain?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-repair
  concept: layers
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "After the repair, how many callers still see the secret or the decision?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-decision
  concept: layers
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many places still skip the check?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-new-case
  concept: layers
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A third path appears. How many of them skip the check?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: reason
  concept: layers
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A check keeps missing cases. What is it missing?"
  reference_answer: "The information, because it is in the wrong layer"
  options:
  - text: "The information, because it is in the wrong layer"
    correct: true
  - text: "More UI code"
    note: "More UI code does not add the information."
  difficulty: 2
- key: elsewhere
  concept: layers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new check lives next to the data it needs. How many cases can it see?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: first
  concept: layers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A check misses cases. What do you look for first?"
  reference_answer: "Whether it is in the layer with the information"
  options:
  - text: "Whether it is in the layer with the information"
    correct: true
  - text: "Whether the UI is correct"
    note: "The UI is not the data."
  difficulty: 2
- key: recall
  concept: layers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Put a check in the layer that has the information."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Different layer {#prediction}
<!-- locator: Different layer -->
<!-- concept: layers -->
<!-- short -->

An AI says a problem in one layer should be solved in that layer. What is the move?

### Try it
An AI says a problem in one layer should be solved in that layer. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: layers -->
<!-- short -->

Pull a problem to the layer that has the information to solve it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: layers -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A check without the information cannot be complete.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Different layer {#read}
<!-- locator: Full text -->

**An AI says a problem in one layer should be solved in that layer. What is the move?** Pull a problem to the layer that has the information to solve it.

1. Name the information the check needs
2. Name the layer that has that information
3. Put the check in that layer
4. Remove the check from layers that lack the information

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Does this layer have what the check needs?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
