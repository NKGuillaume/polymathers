---
slug: sd-06-change-amplification
title: Change amplification
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- change-amplification
exercises:
- key: trace
  concept: change-amplification
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for measuring change amplification.
  items:
  - Name the decision that changed
  - Count the places that embed that decision
  - Name the place that should own it
  - Move the decision so the next change is one edit
  reference_answer: Name the decision that changed → Count the places that embed that decision → Name the place that should own it → Move the decision so the next change is one edit
  difficulty: 2
  decoys:
  - Leave the decision in every caller
  replies:
  - piece: Leave the decision in every caller
    note: Then every change touches every caller.
- key: measure
  concept: change-amplification
  kind: check
  dimension: application
  format: numeric
  prompt: "A status code is checked in eight places. How many places must change to add a new code?"
  answer: 8
  tolerance: 0
  reference_answer: "Eight."
  difficulty: 2
- key: repair
  concept: change-amplification
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "One change should touch many files"
  - "One decision change should be one edit"
  - The rule still needs a test
  wrong: 0
  fix: "One decision change should be one edit"
  decoys:
  - "Copy the check to be safe"
  replies:
  - piece: "Copy the check to be safe"
    note: The copy is the amplification.
  reference_answer: "One decision change should be one edit"
  difficulty: 2
- key: decision
  concept: change-amplification
  kind: check
  dimension: application
  format: blanks
  prompt: "What is change amplification?"
  reference_answer: "one decision forcing many edits"
  difficulty: 2
  text: "Change amplification is {{one decision forcing many edits}}."
  decoys:
  - "one edit for one decision"
  replies:
  - piece: "one edit for one decision"
    note: That is the goal.
- key: new-case
  concept: change-amplification
  kind: check
  dimension: application
  format: numeric
  prompt: "A second code is checked in one place. How many places must change to add a value?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-trace
  concept: change-amplification
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Adding a status required edits in six files. What is that?"
  reference_answer: "Change amplification"
  difficulty: 2
  options:
  - text: "Change amplification"
    correct: true
  - text: "A deep module"
    note: "A deep module would need one edit."
- key: another-measure
  concept: change-amplification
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
  concept: change-amplification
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
  concept: change-amplification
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
  concept: change-amplification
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
  concept: change-amplification
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "One rule change touched four modules. What was copied?"
  reference_answer: "The rule"
  options:
  - text: "The rule"
    correct: true
  - text: "The module name"
    note: "The name is not the rule."
  difficulty: 2
- key: elsewhere
  concept: change-amplification
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new rule lives in one function. How many places change to update it?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: change-amplification
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A small change took many edits. What do you look for first?"
  reference_answer: "How many places embed the decision"
  options:
  - text: "How many places embed the decision"
    correct: true
  - text: "How many tests exist"
    note: "Tests are not the copies."
  difficulty: 2
- key: recall
  concept: change-amplification
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Change amplification is one decision forcing many edits."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Change amplification {#prediction}
<!-- locator: Change amplification -->
<!-- concept: change-amplification -->
<!-- short -->

An AI says one change should touch many files. What is the move?

### Try it
An AI says one change should touch many files. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: change-amplification -->
<!-- short -->

Change amplification is when one decision change forces many edits.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: change-amplification -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A decision in one place needs one edit.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Change amplification {#read}
<!-- locator: Full text -->

**An AI says one change should touch many files. What is the move?** Change amplification is when one decision change forces many edits.

1. Name the decision that changed
2. Count the places that embed that decision
3. Name the place that should own it
4. Move the decision so the next change is one edit

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** How many places embed this decision?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
