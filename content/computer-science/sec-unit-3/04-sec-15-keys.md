---
slug: sec-15-keys
title: Keys and rotation
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- secrets
exercises:
- key: trace
  concept: secrets
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for replacing a key.
  items:
  - Generate a new key
  - Start using the new key
  - Stop accepting the old key
  - Confirm the old key no longer works
  reference_answer: Generate a new key → Start using the new key → Stop accepting the old key → Confirm the old key no longer works
  difficulty: 2
  decoys:
  - Keep the old key forever
  replies:
  - piece: Keep the old key forever
    note: A copied key would work forever.
- key: measure
  concept: secrets
  kind: check
  dimension: application
  format: numeric
  prompt: "A key was copied. How many actions should the old key allow after rotation?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: secrets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "One key forever is fine"
  - "A key can be replaced, and the old one should stop working"
  - The rule still needs a test
  wrong: 0
  fix: "A key can be replaced, and the old one should stop working"
  decoys:
  - "Add a second key and keep both forever"
  replies:
  - piece: "Add a second key and keep both forever"
    note: The old key still works.
  reference_answer: "A key can be replaced, and the old one should stop working"
  difficulty: 2
- key: decision
  concept: secrets
  kind: check
  dimension: application
  format: blanks
  prompt: "What should happen to a copied key?"
  reference_answer: "it should stop working"
  difficulty: 2
  text: "A copied key {{should stop working}}."
  decoys:
  - "it should stay forever"
  replies:
  - piece: "it should stay forever"
    note: Then the copy never dies.
- key: new-case
  concept: secrets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second key was copied last month. How many actions should it allow after rotation?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: secrets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "An old key is presented after rotation. What should happen?"
  reference_answer: "Refuse"
  difficulty: 2
  options:
  - text: "Refuse"
    correct: true
  - text: "Accept"
    note: "The old key should be dead."
- key: another-measure
  concept: secrets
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
  concept: secrets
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
  concept: secrets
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
  concept: secrets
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
  concept: secrets
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A key was copied. What is the move?"
  reference_answer: "Rotate it so the old one stops working"
  options:
  - text: "Rotate it so the old one stops working"
    correct: true
  - text: "Keep using it"
    note: "Then the copy still works."
  difficulty: 2
- key: elsewhere
  concept: secrets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new key has no rotation plan. How many copied keys still work after a year?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: secrets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A key may have been copied. What do you look for first?"
  reference_answer: "Whether the old key still works"
  options:
  - text: "Whether the old key still works"
    correct: true
  - text: "The key's name"
    note: "The name is not the key."
  difficulty: 2
- key: recall
  concept: secrets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A replaced key should stop working."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Keys and rotation {#prediction}
<!-- locator: Keys and rotation -->
<!-- concept: secrets -->
<!-- short -->

An AI says one key forever is fine. What is the move?

### Try it
An AI says one key forever is fine. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: secrets -->
<!-- short -->

A key can be replaced, and the old one should stop working.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: secrets -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Rotation limits the window a copied key is useful.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Keys and rotation {#read}
<!-- locator: Full text -->

**An AI says one key forever is fine. What is the move?** A key can be replaced, and the old one should stop working.

1. Generate a new key
2. Start using the new key
3. Stop accepting the old key
4. Confirm the old key no longer works

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Does the old key still work?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
