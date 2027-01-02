---
slug: sd-01-what-complexity-is
title: What makes software hard
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- software-complexity
exercises:
- key: trace
  concept: software-complexity
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for finding why a small change is hard.
  items:
  - Name the change you want to make
  - Count the places that must change with it
  - Name what you must understand to make the change
  - Name the place that should own the decision
  reference_answer: Name the change you want to make → Count the places that must change with it → Name what you must understand to make the change → Name the place that should own the decision
  difficulty: 2
  decoys:
  - Count the lines in the file
  replies:
  - piece: Count the lines in the file
    note: Length is not the number of places a change touches.
- key: measure
  concept: software-complexity
  kind: check
  dimension: application
  format: numeric
  prompt: "A one-line rule change touches five files. How many places own that rule?"
  answer: 5
  tolerance: 0
  reference_answer: "Five. The rule is copied."
  difficulty: 2
- key: repair
  concept: software-complexity
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Complexity is just a long file"
  - "Complexity is when one change forces many places to change"
  - The rule still needs a test
  wrong: 0
  fix: "Complexity is when one change forces many places to change"
  decoys:
  - "Split the file to remove complexity"
  replies:
  - piece: "Split the file to remove complexity"
    note: Splitting does not remove the shared decision.
  reference_answer: "Complexity is when one change forces many places to change"
  difficulty: 2
- key: decision
  concept: software-complexity
  kind: check
  dimension: application
  format: blanks
  prompt: "What makes a change hard?"
  reference_answer: "the number of places that must change"
  difficulty: 2
  text: "A change is hard when {{many places must change}}."
  decoys:
  - "the file is long"
  replies:
  - piece: "the file is long"
    note: Length is not the problem.
- key: new-case
  concept: software-complexity
  kind: check
  dimension: application
  format: numeric
  prompt: "A second rule lives in three modules. How many modules must change to update it?"
  answer: 3
  tolerance: 0
  reference_answer: "Three."
  difficulty: 2
- key: another-trace
  concept: software-complexity
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A small change touched five files. What do you check first?"
  reference_answer: "The shared decision"
  difficulty: 2
  options:
  - text: "The shared decision"
    correct: true
  - text: "The file lengths"
    note: "Length is not the shared decision."
- key: another-measure
  concept: software-complexity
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
  concept: software-complexity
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
  concept: software-complexity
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
  concept: software-complexity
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
  concept: software-complexity
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "One rule change required edits in four places. What is the complexity?"
  reference_answer: "The rule is copied"
  options:
  - text: "The rule is copied"
    correct: true
  - text: "The files are long"
    note: "Length is not the copy."
  difficulty: 2
- key: elsewhere
  concept: software-complexity
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new rule lives in one place. How many files must change to update it?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: first
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A change was harder than expected. What do you look for first?"
  reference_answer: "How many places own the decision"
  options:
  - text: "How many places own the decision"
    correct: true
  - text: "How many lines the file has"
    note: "Lines are not ownership."
  difficulty: 2
- key: recall
  concept: software-complexity
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Complexity is when one change forces many places to change."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## What makes software hard {#prediction}
<!-- locator: What makes software hard -->
<!-- concept: software-complexity -->
<!-- short -->

An AI says complexity is just a long file. What is the move?

### Try it
An AI says complexity is just a long file. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: software-complexity -->
<!-- short -->

Complexity is when a small change forces you to understand many places.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: software-complexity -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
If the decision lives in one place, one change is enough.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## What makes software hard {#read}
<!-- locator: Full text -->

**An AI says complexity is just a long file. What is the move?** Complexity is when a small change forces you to understand many places.

1. Name the change you want to make
2. Count the places that must change with it
3. Name what you must understand to make the change
4. Name the place that should own the decision

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** How many places must change for this one decision?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
