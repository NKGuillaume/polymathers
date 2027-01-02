---
slug: sd-13-errors-away
title: Defining errors away
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- errors
exercises:
- key: trace
  concept: errors
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for an error the module can handle.
  items:
  - Name the error
  - Name whether the module can resolve it
  - Handle it inside if it can
  - Expose it only if the caller must decide
  reference_answer: Name the error → Name whether the module can resolve it → Handle it inside if it can → Expose it only if the caller must decide
  difficulty: 2
  decoys:
  - Expose every error
  replies:
  - piece: Expose every error
    note: Then the caller handles errors the module could hide.
- key: measure
  concept: errors
  kind: check
  dimension: application
  format: numeric
  prompt: "A module can retry a timeout itself. How many callers must handle that timeout?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: errors
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Expose every error to the caller"
  - "Handle an error inside when the module can"
  - The rule still needs a test
  wrong: 0
  fix: "Handle an error inside when the module can"
  decoys:
  - "Return every error code"
  replies:
  - piece: "Return every error code"
    note: Most codes are the module's problem.
  reference_answer: "Handle an error inside when the module can"
  difficulty: 2
- key: decision
  concept: errors
  kind: check
  dimension: application
  format: blanks
  prompt: "When should an error stay inside?"
  reference_answer: "when the module can handle it"
  difficulty: 2
  text: "An error stays inside {{when the module can handle it}}."
  decoys:
  - "always"
  replies:
  - piece: "always"
    note: Some errors need a caller decision.
- key: new-case
  concept: errors
  kind: check
  dimension: application
  format: numeric
  prompt: "A second error needs the caller to choose. How many callers must see it?"
  answer: 1
  tolerance: 0
  reference_answer: "The ones that call."
  difficulty: 2
- key: another-trace
  concept: errors
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A module retries and succeeds. Should the caller have seen the failure?"
  reference_answer: "No"
  difficulty: 2
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "The module handled it."
- key: another-measure
  concept: errors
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
  concept: errors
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
  concept: errors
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
  concept: errors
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
  concept: errors
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Callers all retry the same way. What should change?"
  reference_answer: "The module should retry"
  options:
  - text: "The module should retry"
    correct: true
  - text: "Each caller should keep retrying"
    note: "That copies the decision."
  difficulty: 2
- key: elsewhere
  concept: errors
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new module handles its own timeouts. How many callers see those timeouts?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: errors
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An error reaches the caller. What do you look for first?"
  reference_answer: "Whether the module could have handled it"
  options:
  - text: "Whether the module could have handled it"
    correct: true
  - text: "Whether the error has a code"
    note: "A code is not a reason to expose it."
  difficulty: 2
- key: recall
  concept: errors
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Handle an error inside when the module can."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Defining errors away {#prediction}
<!-- locator: Defining errors away -->
<!-- concept: errors -->
<!-- short -->

An AI says every error should be exposed to the caller. What is the move?

### Try it
An AI says every error should be exposed to the caller. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: errors -->
<!-- short -->

Define an error away when the module can handle it without the caller.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: errors -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
An error the module handles is not the caller's problem.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Defining errors away {#read}
<!-- locator: Full text -->

**An AI says every error should be exposed to the caller. What is the move?** Define an error away when the module can handle it without the caller.

1. Name the error
2. Name whether the module can resolve it
3. Handle it inside if it can
4. Expose it only if the caller must decide

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can the module resolve this without the caller?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
