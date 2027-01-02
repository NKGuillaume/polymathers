---
slug: sec-05-fail
title: Fail closed
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- fail-closed
exercises:
- key: trace
  concept: fail-closed
  kind: check
  dimension: application
  format: order
  prompt: Build the steps when the check service is down.
  items:
  - Try the check
  - See that the check cannot say yes
  - Refuse the action
  - Record that the action did not run
  reference_answer: Try the check → See that the check cannot say yes → Refuse the action → Record that the action did not run
  difficulty: 2
  decoys:
  - Run the action and log the failure
  replies:
  - piece: Run the action and log the failure
    note: Then the action already happened.
- key: measure
  concept: fail-closed
  kind: check
  dimension: application
  format: numeric
  prompt: "The check service is down. How many protected actions should run?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: fail-closed
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "If the check is down, continue and log"
  - "If the check cannot say yes, the action does not run"
  - The rule still needs a test
  wrong: 0
  fix: "If the check cannot say yes, the action does not run"
  decoys:
  - "Retry forever and then continue"
  replies:
  - piece: "Retry forever and then continue"
    note: Continuing still lets the action run.
  reference_answer: "If the check cannot say yes, the action does not run"
  difficulty: 2
- key: decision
  concept: fail-closed
  kind: check
  dimension: application
  format: blanks
  prompt: "What happens when the check cannot say yes?"
  reference_answer: "the action does not run"
  difficulty: 2
  text: "When the check cannot say yes, {{the action does not run}}."
  decoys:
  - "the action runs and is logged"
  replies:
  - piece: "the action runs and is logged"
    note: Then the action already happened.
- key: new-case
  concept: fail-closed
  kind: check
  dimension: application
  format: numeric
  prompt: "A second check times out. How many of those actions should run?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: fail-closed
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The check service returns an error. What should the action do?"
  reference_answer: "Not run"
  difficulty: 2
  options:
  - text: "Not run"
    correct: true
  - text: "Run and log"
    note: "Logging does not stop the action."
- key: another-measure
  concept: fail-closed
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
  concept: fail-closed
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
  concept: fail-closed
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
  concept: fail-closed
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
  concept: fail-closed
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "The check is unreachable. What is the safe move?"
  reference_answer: "Refuse the action"
  options:
  - text: "Refuse the action"
    correct: true
  - text: "Allow the action"
    note: "Allowing is fail open."
  difficulty: 2
- key: elsewhere
  concept: fail-closed
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path has no check configured. How many of its actions should run?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: fail-closed
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A check failed. What do you look for first?"
  reference_answer: "Whether the action still ran"
  options:
  - text: "Whether the action still ran"
    correct: true
  - text: "The log line color"
    note: "Color is not the action."
  difficulty: 2
- key: recall
  concept: fail-closed
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "If the check cannot say yes, the action does not run."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Fail closed {#prediction}
<!-- locator: Fail closed -->
<!-- concept: fail-closed -->
<!-- short -->

An AI says if the check fails, continue anyway. What is the move?

### Try it
An AI says if the check fails, continue anyway. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: fail-closed -->
<!-- short -->

If the check cannot say yes, the action does not run.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: fail-closed -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Fail closed means the default is no.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Fail closed {#read}
<!-- locator: Full text -->

**An AI says if the check fails, continue anyway. What is the move?** If the check cannot say yes, the action does not run.

1. Try the check
2. See that the check cannot say yes
3. Refuse the action
4. Record that the action did not run

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Did the action run when the check could not say yes?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
