---
slug: sec-20-dos
title: Denial of service
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- availability
exercises:
- key: trace
  concept: availability
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for bounding one caller's work.
  items:
  - Name the work one request can start
  - Set a bound on that work
  - Refuse or slow requests past the bound
  - Check that one caller cannot stop the rest
  reference_answer: Name the work one request can start → Set a bound on that work → Refuse or slow requests past the bound → Check that one caller cannot stop the rest
  difficulty: 2
  decoys:
  - Let one caller start unlimited work
  replies:
  - piece: Let one caller start unlimited work
    note: Then one caller can stop the rest.
- key: measure
  concept: availability
  kind: check
  dimension: application
  format: numeric
  prompt: "One caller can start unlimited work. How many other callers can that stop?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one, and possibly all."
  difficulty: 2
- key: repair
  concept: availability
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "More users always means more capacity"
  - "Bound the work one caller can cause"
  - The rule still needs a test
  wrong: 0
  fix: "Bound the work one caller can cause"
  decoys:
  - "Add servers only"
  replies:
  - piece: "Add servers only"
    note: Servers do not bound one caller.
  reference_answer: "Bound the work one caller can cause"
  difficulty: 2
- key: decision
  concept: availability
  kind: check
  dimension: application
  format: blanks
  prompt: "What limits one caller's impact?"
  reference_answer: "a bound on the work"
  difficulty: 2
  text: "Limit one caller with {{a bound on the work}}."
  decoys:
  - "more servers only"
  replies:
  - piece: "more servers only"
    note: Servers do not stop one caller from using all of them.
- key: new-case
  concept: availability
  kind: check
  dimension: application
  format: numeric
  prompt: "A second caller sends a million requests. How many of those should run past the bound?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: availability
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "One caller starts unlimited work. What is missing?"
  reference_answer: "A bound"
  difficulty: 2
  options:
  - text: "A bound"
    correct: true
  - text: "More servers only"
    note: "Servers do not bound the caller."
- key: another-measure
  concept: availability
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
  concept: availability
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
  concept: availability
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
  concept: availability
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
  concept: availability
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "The service stopped for everyone. What was missing?"
  reference_answer: "A bound on one caller's work"
  options:
  - text: "A bound on one caller's work"
    correct: true
  - text: "A longer timeout"
    note: "A timeout does not bound the work."
  difficulty: 2
- key: elsewhere
  concept: availability
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path has no bound. How many callers can stop the rest?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: availability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The service slowed for everyone. What do you look for first?"
  reference_answer: "Whether one caller could start unlimited work"
  options:
  - text: "Whether one caller could start unlimited work"
    correct: true
  - text: "The server count"
    note: "Count is not a bound."
  difficulty: 2
- key: recall
  concept: availability
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Bound the work one caller can cause."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Denial of service {#prediction}
<!-- locator: Denial of service -->
<!-- concept: availability -->
<!-- short -->

An AI says more users always means more capacity. What is the move?

### Try it
An AI says more users always means more capacity. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: availability -->
<!-- short -->

Bound the work one caller can cause, or one caller can stop the rest.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: availability -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Without a bound, one caller can use all the capacity.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Denial of service {#read}
<!-- locator: Full text -->

**An AI says more users always means more capacity. What is the move?** Bound the work one caller can cause, or one caller can stop the rest.

1. Name the work one request can start
2. Set a bound on that work
3. Refuse or slow requests past the bound
4. Check that one caller cannot stop the rest

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** How much work can one caller start?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
