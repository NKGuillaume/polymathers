---
slug: sec-06-audit
title: What to record
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- security-assets
exercises:
- key: trace
  concept: security-assets
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for recording an access.
  items:
  - Run the check
  - Allow or refuse the action
  - Record who asked and what happened
  - Keep the record where the attacker cannot change it
  reference_answer: Run the check → Allow or refuse the action → Record who asked and what happened → Keep the record where the attacker cannot change it
  difficulty: 2
  decoys:
  - Skip the check and only log
  replies:
  - piece: Skip the check and only log
    note: A log does not stop the action.
- key: measure
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A log line says the download happened. How many downloads did the log prevent?"
  answer: 0
  tolerance: 0
  reference_answer: "None. The log recorded it."
  difficulty: 2
- key: repair
  concept: security-assets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "The log is the check"
  - "The log records what the check decided"
  - The rule still needs a test
  wrong: 0
  fix: "The log records what the check decided"
  decoys:
  - "Log the action and skip the check"
  replies:
  - piece: "Log the action and skip the check"
    note: Then the action runs unchecked.
  reference_answer: "The log records what the check decided"
  difficulty: 2
- key: decision
  concept: security-assets
  kind: check
  dimension: application
  format: blanks
  prompt: "What does a log do?"
  reference_answer: "record what happened"
  difficulty: 2
  text: "A log {{records what happened}}."
  decoys:
  - "stops the action"
  replies:
  - piece: "stops the action"
    note: A log does not stop the action.
- key: new-case
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second log is written after the action. How many actions did that log prevent?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: security-assets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A log says a delete happened. Did the log stop the delete?"
  reference_answer: "No"
  difficulty: 2
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "The log recorded the delete."
- key: another-measure
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "An attacker changed a record and a log line exists. What did the log do?"
  reference_answer: "Recorded the change"
  options:
  - text: "Recorded the change"
    correct: true
  - text: "Prevented the change"
    note: "The change already happened."
  difficulty: 2
- key: elsewhere
  concept: security-assets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new action is only logged. How many of those actions were stopped by the log?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A log line appears. What do you look for first?"
  reference_answer: "Whether a check ran before the action"
  options:
  - text: "Whether a check ran before the action"
    correct: true
  - text: "The log file size"
    note: "Size is not a check."
  difficulty: 2
- key: recall
  concept: security-assets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A log records what happened. It does not stop it."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## What to record {#prediction}
<!-- locator: What to record -->
<!-- concept: security-assets -->
<!-- short -->

An AI says logs replace checks. What is the move?

### Try it
An AI says logs replace checks. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: security-assets -->
<!-- short -->

A log records what happened. It does not stop it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: security-assets -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
The check stops the action. The log remembers it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## What to record {#read}
<!-- locator: Full text -->

**An AI says logs replace checks. What is the move?** A log records what happened. It does not stop it.

1. Run the check
2. Allow or refuse the action
3. Record who asked and what happened
4. Keep the record where the attacker cannot change it

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Did a check run, or only a log line?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
