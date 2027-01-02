---
slug: sd-02-deep-modules
title: Deep modules
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- deep-modules
exercises:
- key: trace
  concept: deep-modules
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for judging a module's depth.
  items:
  - Name what a caller must know to use it
  - Name what the module hides inside
  - Compare the interface size to the hidden work
  - Prefer the module that hides more behind less
  reference_answer: Name what a caller must know to use it → Name what the module hides inside → Compare the interface size to the hidden work → Prefer the module that hides more behind less
  difficulty: 2
  decoys:
  - Count only the lines inside
  replies:
  - piece: Count only the lines inside
    note: Lines inside are not the interface.
- key: measure
  concept: deep-modules
  kind: check
  dimension: application
  format: numeric
  prompt: "A module has a one-method interface and hides a complex parser. How many parser details must a caller know?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: deep-modules
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "A module should expose its implementation"
  - "A deep module hides complexity behind a simple interface"
  - The rule still needs a test
  wrong: 0
  fix: "A deep module hides complexity behind a simple interface"
  decoys:
  - "Make the interface match the implementation"
  replies:
  - piece: "Make the interface match the implementation"
    note: Then the caller must know the implementation.
  reference_answer: "A deep module hides complexity behind a simple interface"
  difficulty: 2
- key: decision
  concept: deep-modules
  kind: check
  dimension: application
  format: blanks
  prompt: "What makes a module deep?"
  reference_answer: "a simple interface over complex work"
  difficulty: 2
  text: "A deep module has {{a simple interface over complex work}}."
  decoys:
  - "a large interface"
  replies:
  - piece: "a large interface"
    note: A large interface is shallow.
- key: new-case
  concept: deep-modules
  kind: check
  dimension: application
  format: numeric
  prompt: "A second module exposes every internal step. How many of those steps must a caller understand?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: another-trace
  concept: deep-modules
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A caller must know the internal data structure to use a module. What is the module?"
  reference_answer: "Shallow"
  difficulty: 2
  options:
  - text: "Shallow"
    correct: true
  - text: "Deep"
    note: "A deep module hides that structure."
- key: another-measure
  concept: deep-modules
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
  concept: deep-modules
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
  concept: deep-modules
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
  concept: deep-modules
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
  concept: deep-modules
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A module's interface is as complex as its implementation. What is missing?"
  reference_answer: "Hidden complexity"
  options:
  - text: "Hidden complexity"
    correct: true
  - text: "More methods"
    note: "More methods make it shallower."
  difficulty: 2
- key: elsewhere
  concept: deep-modules
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new module hides its parser. How many parser rules must a caller know?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: deep-modules
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A module is hard to use. What do you look for first?"
  reference_answer: "How much of the inside the caller must know"
  options:
  - text: "How much of the inside the caller must know"
    correct: true
  - text: "How many lines it has"
    note: "Lines are not the interface."
  difficulty: 2
- key: recall
  concept: deep-modules
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A deep module has a simple interface and hides complexity."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Deep modules {#prediction}
<!-- locator: Deep modules -->
<!-- concept: deep-modules -->
<!-- short -->

An AI says a module should be small inside and out. What is the move?

### Try it
An AI says a module should be small inside and out. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: deep-modules -->
<!-- short -->

A deep module has a simple interface and hides a complex implementation.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: deep-modules -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
The caller depends on the interface, not the inside.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Deep modules {#read}
<!-- locator: Full text -->

**An AI says a module should be small inside and out. What is the move?** A deep module has a simple interface and hides a complex implementation.

1. Name what a caller must know to use it
2. Name what the module hides inside
3. Compare the interface size to the hidden work
4. Prefer the module that hides more behind less

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** How much must a caller know to use this module?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
