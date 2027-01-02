---
slug: sec-13-integrity
title: Integrity
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- integrity
exercises:
- key: trace
  concept: integrity
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for checking a message was not changed.
  items:
  - Compute a check value over the message
  - Send the message and the check value
  - Recompute the check value on arrival
  - Refuse if the values differ
  reference_answer: Compute a check value over the message → Send the message and the check value → Recompute the check value on arrival → Refuse if the values differ
  difficulty: 2
  decoys:
  - Accept the message because it arrived
  replies:
  - piece: Accept the message because it arrived
    note: Arrival does not mean unchanged.
- key: measure
  concept: integrity
  kind: check
  dimension: application
  format: numeric
  prompt: "One bit of the message changed and the check still passed. How many integrity checks worked?"
  answer: 0
  tolerance: 0
  reference_answer: "None. The check should have failed."
  difficulty: 2
- key: repair
  concept: integrity
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "If it arrives, it is unchanged"
  - "An integrity check fails if any bit changed"
  - The rule still needs a test
  wrong: 0
  fix: "An integrity check fails if any bit changed"
  decoys:
  - "Check only the length"
  replies:
  - piece: "Check only the length"
    note: Length can stay the same while bits change.
  reference_answer: "An integrity check fails if any bit changed"
  difficulty: 2
- key: decision
  concept: integrity
  kind: check
  dimension: application
  format: blanks
  prompt: "What does an integrity check catch?"
  reference_answer: "any changed bit"
  difficulty: 2
  text: "An integrity check catches {{any changed bit}}."
  decoys:
  - "only a missing message"
  replies:
  - piece: "only a missing message"
    note: A missing message is a different problem.
- key: new-case
  concept: integrity
  kind: check
  dimension: application
  format: numeric
  prompt: "A second message has one bit flipped. How many of those should pass the check?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: integrity
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A message arrives with one bit different. What should the check do?"
  reference_answer: "Fail"
  difficulty: 2
  options:
  - text: "Fail"
    correct: true
  - text: "Pass"
    note: "A changed bit should fail the check."
- key: another-measure
  concept: integrity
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
  concept: integrity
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
  concept: integrity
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
  concept: integrity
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
  concept: integrity
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A message was accepted after one bit changed. What failed?"
  reference_answer: "The integrity check"
  options:
  - text: "The integrity check"
    correct: true
  - text: "Nothing"
    note: "The check should have caught the change."
  difficulty: 2
- key: elsewhere
  concept: integrity
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path accepts messages with no check. How many changed messages does it catch?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: integrity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A message arrived. What do you look for first?"
  reference_answer: "Whether the integrity check passed"
  options:
  - text: "Whether the integrity check passed"
    correct: true
  - text: "The message length"
    note: "Length is not integrity."
  difficulty: 2
- key: recall
  concept: integrity
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "An integrity check fails if any bit of the message changed."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Integrity {#prediction}
<!-- locator: Integrity -->
<!-- concept: integrity -->
<!-- short -->

An AI says if it arrives, it is unchanged. What is the move?

### Try it
An AI says if it arrives, it is unchanged. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: integrity -->
<!-- short -->

An integrity check fails if any bit of the message changed.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: integrity -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
The check value only matches the original message.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Integrity {#read}
<!-- locator: Full text -->

**An AI says if it arrives, it is unchanged. What is the move?** An integrity check fails if any bit of the message changed.

1. Compute a check value over the message
2. Send the message and the check value
3. Recompute the check value on arrival
4. Refuse if the values differ

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Would this check catch a single flipped bit?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
