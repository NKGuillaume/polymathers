---
slug: sd-07-layers
title: Layers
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
  prompt: Build the steps for judging a layer.
  items:
  - Name what the layer hides from the layer above
  - Name what a caller must still know
  - Remove the layer if it hides nothing
  - Keep the layer if a change below stays below
  reference_answer: Name what the layer hides from the layer above → Name what a caller must still know → Remove the layer if it hides nothing → Keep the layer if a change below stays below
  difficulty: 2
  decoys:
  - Add a layer that only forwards
  replies:
  - piece: Add a layer that only forwards
    note: A forwarding layer hides nothing.
- key: measure
  concept: layers
  kind: check
  dimension: application
  format: numeric
  prompt: "A layer only forwards calls. How many decisions does it hide?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: layers
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "More layers always help"
  - "A layer should hide something"
  - The rule still needs a test
  wrong: 0
  fix: "A layer should hide something"
  decoys:
  - "Add a layer for every class"
  replies:
  - piece: "Add a layer for every class"
    note: A class is not a hidden decision.
  reference_answer: "A layer should hide something"
  difficulty: 2
- key: decision
  concept: layers
  kind: check
  dimension: application
  format: blanks
  prompt: "When is a layer worth keeping?"
  reference_answer: "when it hides a decision"
  difficulty: 2
  text: "Keep a layer {{when it hides a decision}}."
  decoys:
  - "when it only forwards"
  replies:
  - piece: "when it only forwards"
    note: Forwarding hides nothing.
- key: new-case
  concept: layers
  kind: check
  dimension: application
  format: numeric
  prompt: "A second layer hides the storage format. How many callers must know the format?"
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
  prompt: "A layer's only method calls the same method below. What does it hide?"
  reference_answer: "Nothing"
  difficulty: 2
  options:
  - text: "Nothing"
    correct: true
  - text: "The format"
    note: "It only forwards."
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
  prompt: "Removing a layer changed no caller. What did the layer hide?"
  reference_answer: "Nothing"
  options:
  - text: "Nothing"
    correct: true
  - text: "A storage decision"
    note: "If it hid something, callers would notice."
  difficulty: 2
- key: elsewhere
  concept: layers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new layer only renames a method. How many decisions does it hide?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: layers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A design has many layers. What do you look for first?"
  reference_answer: "What each layer hides"
  options:
  - text: "What each layer hides"
    correct: true
  - text: "How many layers there are"
    note: "Count is not hiding."
  difficulty: 2
- key: recall
  concept: layers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A layer should hide something."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Layers {#prediction}
<!-- locator: Layers -->
<!-- concept: layers -->
<!-- short -->

An AI says more layers always help. What is the move?

### Try it
An AI says more layers always help. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: layers -->
<!-- short -->

A layer should hide something. A layer that only forwards is a cost.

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
A layer that hides nothing is only a cost.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Layers {#read}
<!-- locator: Full text -->

**An AI says more layers always help. What is the move?** A layer should hide something. A layer that only forwards is a cost.

1. Name what the layer hides from the layer above
2. Name what a caller must still know
3. Remove the layer if it hides nothing
4. Keep the layer if a change below stays below

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** What does this layer hide?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
