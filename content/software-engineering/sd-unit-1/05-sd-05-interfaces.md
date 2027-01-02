---
slug: sd-05-interfaces
title: Interfaces
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- interfaces
exercises:
- key: trace
  concept: interfaces
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for designing an interface.
  items:
  - Name what the caller needs to accomplish
  - Name the smallest set of methods that does it
  - Hide everything else
  - Check that a caller can succeed without the inside
  reference_answer: Name what the caller needs to accomplish → Name the smallest set of methods that does it → Hide everything else → Check that a caller can succeed without the inside
  difficulty: 2
  decoys:
  - Expose every internal method
  replies:
  - piece: Expose every internal method
    note: Then the caller must know the inside.
- key: measure
  concept: interfaces
  kind: check
  dimension: application
  format: numeric
  prompt: "An interface has twelve methods and a caller needs two. How many methods are more than the caller needs?"
  answer: 10
  tolerance: 0
  reference_answer: "Ten."
  difficulty: 2
- key: repair
  concept: interfaces
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Expose every method the module has"
  - "Expose only what a caller needs"
  - The rule still needs a test
  wrong: 0
  fix: "Expose only what a caller needs"
  decoys:
  - "Add a method for every internal step"
  replies:
  - piece: "Add a method for every internal step"
    note: That makes the interface the implementation.
  reference_answer: "Expose only what a caller needs"
  difficulty: 2
- key: decision
  concept: interfaces
  kind: check
  dimension: application
  format: blanks
  prompt: "What belongs on the interface?"
  reference_answer: "only what the caller needs"
  difficulty: 2
  text: "The interface has {{only what the caller needs}}."
  decoys:
  - "every internal method"
  replies:
  - piece: "every internal method"
    note: That is the implementation.
- key: new-case
  concept: interfaces
  kind: check
  dimension: application
  format: numeric
  prompt: "A second interface exposes one method and hides the rest. How many internal steps must a caller know?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: interfaces
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A caller must call five methods in order to do one thing. What is wrong?"
  reference_answer: "The interface is doing the caller's job"
  difficulty: 2
  options:
  - text: "The interface is doing the caller's job"
    correct: true
  - text: "Nothing"
    note: "One thing should be one call."
- key: another-measure
  concept: interfaces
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
  concept: interfaces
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
  concept: interfaces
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
  concept: interfaces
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
  concept: interfaces
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A caller broke when an internal method changed. What was on the interface?"
  reference_answer: "An internal detail"
  options:
  - text: "An internal detail"
    correct: true
  - text: "Only what the caller needs"
    note: "What the caller needs should be stable."
  difficulty: 2
- key: elsewhere
  concept: interfaces
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new interface has one method for one job. How many internal steps does the caller see?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An interface is hard to use. What do you look for first?"
  reference_answer: "How many methods a caller must know"
  options:
  - text: "How many methods a caller must know"
    correct: true
  - text: "How many lines the module has"
    note: "Lines are not the interface."
  difficulty: 2
- key: recall
  concept: interfaces
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "An interface should expose only what a caller needs."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Interfaces {#prediction}
<!-- locator: Interfaces -->
<!-- concept: interfaces -->
<!-- short -->

An AI says an interface should expose everything the module can do. What is the move?

### Try it
An AI says an interface should expose everything the module can do. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: interfaces -->
<!-- short -->

An interface should be simple enough that a caller can use it without knowing the inside.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: interfaces -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A small interface hides the inside and stays stable.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Interfaces {#read}
<!-- locator: Full text -->

**An AI says an interface should expose everything the module can do. What is the move?** An interface should be simple enough that a caller can use it without knowing the inside.

1. Name what the caller needs to accomplish
2. Name the smallest set of methods that does it
3. Hide everything else
4. Check that a caller can succeed without the inside

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** How many methods must a caller know?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
