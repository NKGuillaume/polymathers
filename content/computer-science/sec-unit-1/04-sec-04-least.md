---
slug: sec-04-least
title: Least privilege
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- least-privilege
exercises:
- key: trace
  concept: least-privilege
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for giving a report job its rights.
  items:
  - Name the job the part does
  - Name the rights that job needs
  - Remove every other right
  - Check that the job still works
  reference_answer: Name the job the part does → Name the rights that job needs → Remove every other right → Check that the job still works
  difficulty: 2
  decoys:
  - Give the report job delete rights
  replies:
  - piece: Give the report job delete rights
    note: The report job does not need to delete.
- key: measure
  concept: least-privilege
  kind: check
  dimension: application
  format: numeric
  prompt: "A report job needs to read. How many delete rights should it have?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: least-privilege
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "The report job can also delete accounts"
  - "The report job can only read the report data"
  - The rule still needs a test
  wrong: 0
  fix: "The report job can only read the report data"
  decoys:
  - "Give every job admin rights"
  replies:
  - piece: "Give every job admin rights"
    note: Admin rights are more than the job needs.
  reference_answer: "The report job can only read the report data"
  difficulty: 2
- key: decision
  concept: least-privilege
  kind: check
  dimension: application
  format: blanks
  prompt: "What rights does the report job keep?"
  reference_answer: "only the read right"
  difficulty: 2
  text: "The report job keeps {{only the read right}}."
  decoys:
  - "every right"
  replies:
  - piece: "every right"
    note: Every right is more than the job needs.
- key: new-case
  concept: least-privilege
  kind: check
  dimension: application
  format: numeric
  prompt: "A second job only sends email. How many database delete rights should it have?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: least-privilege
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A job can delete accounts but only needs to read. What is extra?"
  reference_answer: "The delete right"
  difficulty: 2
  options:
  - text: "The delete right"
    correct: true
  - text: "The read right"
    note: "The read right is the one it needs."
- key: another-measure
  concept: least-privilege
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
  concept: least-privilege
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
  concept: least-privilege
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
  concept: least-privilege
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
  concept: least-privilege
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A backup job can also change user passwords. What is extra?"
  reference_answer: "The password change right"
  options:
  - text: "The password change right"
    correct: true
  - text: "The backup read right"
    note: "The backup needs the read."
  difficulty: 2
- key: elsewhere
  concept: least-privilege
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new job only lists files. How many write rights should it have?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: least-privilege
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A job has many rights. What do you look for first?"
  reference_answer: "Which rights the job does not need"
  options:
  - text: "Which rights the job does not need"
    correct: true
  - text: "The job's name"
    note: "The name is not a right."
  difficulty: 2
- key: recall
  concept: least-privilege
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A job should have only the rights its work needs."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Least privilege {#prediction}
<!-- locator: Least privilege -->
<!-- concept: least-privilege -->
<!-- short -->

An AI says more access is safer. What is the move?

### Try it
An AI says more access is safer. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: least-privilege -->
<!-- short -->

Give each part only the access it needs for its job.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: least-privilege -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Extra rights are extra ways an attacker can use the job.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Least privilege {#read}
<!-- locator: Full text -->

**An AI says more access is safer. What is the move?** Give each part only the access it needs for its job.

1. Name the job the part does
2. Name the rights that job needs
3. Remove every other right
4. Check that the job still works

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Which rights does this job not need?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
