---
slug: sd-14-exceptions
title: Exceptions
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- exceptions
exercises:
- key: trace
  concept: exceptions
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for choosing how to report a failure.
  items:
  - Name the failure
  - Name whether it is part of normal use
  - Return a value if it is normal
  - Throw only if the caller cannot continue normally
  reference_answer: Name the failure → Name whether it is part of normal use → Return a value if it is normal → Throw only if the caller cannot continue normally
  difficulty: 2
  decoys:
  - Throw for every missing item
  replies:
  - piece: Throw for every missing item
    note: A missing item can be normal.
- key: measure
  concept: exceptions
  kind: check
  dimension: application
  format: numeric
  prompt: "A missing optional field throws. How many normal calls must catch that throw?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: repair
  concept: exceptions
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Throw for every failure"
  - "Throw only when the caller cannot continue normally"
  - The rule still needs a test
  wrong: 0
  fix: "Throw only when the caller cannot continue normally"
  decoys:
  - "Throw for expected cases"
  replies:
  - piece: "Throw for expected cases"
    note: Expected cases belong in the return value.
  reference_answer: "Throw only when the caller cannot continue normally"
  difficulty: 2
- key: decision
  concept: exceptions
  kind: check
  dimension: application
  format: blanks
  prompt: "When should you throw?"
  reference_answer: "when the caller cannot continue normally"
  difficulty: 2
  text: "Throw {{when the caller cannot continue normally}}."
  decoys:
  - "for every missing value"
  replies:
  - piece: "for every missing value"
    note: A missing value can be normal.
- key: new-case
  concept: exceptions
  kind: check
  dimension: application
  format: numeric
  prompt: "A second failure is rare and fatal. How many normal paths should catch it?"
  answer: 0
  tolerance: 0
  reference_answer: "None. It is not normal."
  difficulty: 2
- key: another-trace
  concept: exceptions
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Looking up a user who may not exist throws. What is better?"
  reference_answer: "Return a value that says not found"
  difficulty: 2
  options:
  - text: "Return a value that says not found"
    correct: true
  - text: "Throw"
    note: "Not found can be normal."
- key: another-measure
  concept: exceptions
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
  concept: exceptions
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
  concept: exceptions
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
  concept: exceptions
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
  concept: exceptions
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Every call is wrapped in a catch for a normal case. What is wrong?"
  reference_answer: "The case should be a return value"
  options:
  - text: "The case should be a return value"
    correct: true
  - text: "Nothing"
    note: "A normal case should not need a catch."
  difficulty: 2
- key: elsewhere
  concept: exceptions
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new lookup returns a value for not found. How many callers must catch?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: exceptions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Code is full of catch blocks. What do you look for first?"
  reference_answer: "Whether the cases are normal"
  options:
  - text: "Whether the cases are normal"
    correct: true
  - text: "Whether the exceptions have messages"
    note: "Messages do not make a case abnormal."
  difficulty: 2
- key: recall
  concept: exceptions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Throw only when the caller cannot continue normally."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Exceptions {#prediction}
<!-- locator: Exceptions -->
<!-- concept: exceptions -->
<!-- short -->

An AI says exceptions should be used for every failure. What is the move?

### Try it
An AI says exceptions should be used for every failure. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: exceptions -->
<!-- short -->

Use an exception for a case the caller cannot handle in the normal flow.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: exceptions -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Normal cases belong in the return value so callers handle them in the normal flow.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Exceptions {#read}
<!-- locator: Full text -->

**An AI says exceptions should be used for every failure. What is the move?** Use an exception for a case the caller cannot handle in the normal flow.

1. Name the failure
2. Name whether it is part of normal use
3. Return a value if it is normal
4. Throw only if the caller cannot continue normally

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Is this failure part of normal use?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
