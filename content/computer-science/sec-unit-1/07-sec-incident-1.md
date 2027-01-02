---
slug: sec-incident-1
title: Incident 1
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
  prompt: Build the steps after a check was skipped and a customer list left.
  items:
  - Name the list that left
  - Name who received it
  - Name the check that should have run first
  - Name what still needs to be done
  reference_answer: Name the list that left → Name who received it → Name the check that should have run first → Name what still needs to be done
  difficulty: 2
  decoys:
  - Only add a log line
  replies:
  - piece: Only add a log line
    note: The list already left.
- key: measure
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A check was skipped and the list left. How many lists did the later log prevent?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: security-assets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "The check can wait until after"
  - "The check runs before the list is returned"
  - The rule still needs a test
  wrong: 0
  fix: "The check runs before the list is returned"
  decoys:
  - "Log the failure and continue"
  replies:
  - piece: "Log the failure and continue"
    note: Then the list still leaves.
  reference_answer: "The check runs before the list is returned"
  difficulty: 2
- key: decision
  concept: security-assets
  kind: check
  dimension: application
  format: blanks
  prompt: "When should the check have run?"
  reference_answer: "before the list left"
  difficulty: 2
  text: "The check should have run {{before the list left}}."
  decoys:
  - "after the log line"
  replies:
  - piece: "after the log line"
    note: Then the list already left.
- key: new-case
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second path skipped the check. How many lists left on that path?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one."
  difficulty: 2
- key: another-trace
  concept: security-assets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A list left and a log line exists. What was missing?"
  reference_answer: "The check before the return"
  difficulty: 2
  options:
  - text: "The check before the return"
    correct: true
  - text: "A longer log"
    note: "The log did not stop the list."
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
  prompt: "A check was skipped and the action ran. What should have happened first?"
  reference_answer: "The check"
  options:
  - text: "The check"
    correct: true
  - text: "The log"
    note: "The log records. It does not stop."
  difficulty: 2
- key: elsewhere
  concept: security-assets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path has no check. How many of its actions are stopped?"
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
  prompt: "An action ran that should not have. What do you look for first?"
  reference_answer: "Whether a check ran before it"
  options:
  - text: "Whether a check ran before it"
    correct: true
  - text: "The log length"
    note: "Length is not a check."
  difficulty: 2
- key: recall
  concept: security-assets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A check that runs after the action is too late."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Incident 1 {#prediction}
<!-- locator: Incident 1 -->
<!-- concept: security-assets -->
<!-- short -->

An AI says the check can wait until after. What is the move?

### Try it
An AI says the check can wait until after. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: security-assets -->
<!-- short -->

Run the check before the action, or the action already happened.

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
The check has to run before the list leaves.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Incident 1 {#read}
<!-- locator: Full text -->

**An AI says the check can wait until after. What is the move?** Run the check before the action, or the action already happened.

1. Name the list that left
2. Name who received it
3. Name the check that should have run first
4. Name what still needs to be done

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Did the check run before the list left?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
