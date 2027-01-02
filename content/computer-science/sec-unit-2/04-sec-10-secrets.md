---
slug: sec-10-secrets
title: Where secrets live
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
  prompt: Build the steps for placing a database password.
  items:
  - Put the password outside the source file
  - Give read access only to the part that connects
  - Keep it out of logs
  - Rotate it when it may have been copied
  reference_answer: Put the password outside the source file → Give read access only to the part that connects → Keep it out of logs → Rotate it when it may have been copied
  difficulty: 2
  decoys:
  - Put the password in the source file
  replies:
  - piece: Put the password in the source file
    note: Anyone with the code can read it.
- key: measure
  concept: secrets
  kind: check
  dimension: application
  format: numeric
  prompt: "The password is in the source file. How many people with the code can read it?"
  answer: 1
  tolerance: 0
  reference_answer: "At least everyone with the code."
  difficulty: 2
- key: repair
  concept: secrets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "The password is in the source file"
  - "The password lives outside the code"
  - The rule still needs a test
  wrong: 0
  fix: "The password lives outside the code"
  decoys:
  - "Put the password in a comment"
  replies:
  - piece: "Put the password in a comment"
    note: A comment is still in the code.
  reference_answer: "The password lives outside the code"
  difficulty: 2
- key: decision
  concept: secrets
  kind: check
  dimension: application
  format: blanks
  prompt: "Where does the database password live?"
  reference_answer: "outside the code"
  difficulty: 2
  text: "The password lives {{outside the code}}."
  decoys:
  - "in the source file"
  replies:
  - piece: "in the source file"
    note: Then anyone with the code can read it.
- key: new-case
  concept: secrets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second secret is in a log line. How many people with log access can read it?"
  answer: 1
  tolerance: 0
  reference_answer: "At least everyone with log access."
  difficulty: 2
- key: another-trace
  concept: secrets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A password appears in a source file. What is wrong?"
  reference_answer: "The secret is in the code"
  difficulty: 2
  options:
  - text: "The secret is in the code"
    correct: true
  - text: "Nothing"
    note: "Anyone with the code can read it."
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
  prompt: "A secret was printed in a log. Who can read it?"
  reference_answer: "Anyone with log access"
  options:
  - text: "Anyone with log access"
    correct: true
  - text: "Only the server"
    note: "Logs are readable by more than the server."
  difficulty: 2
- key: elsewhere
  concept: secrets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new secret is committed to the repository. How many people with repo access can read it?"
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
  prompt: "A secret moved. What do you look for first?"
  reference_answer: "Who can read the place it moved to"
  options:
  - text: "Who can read the place it moved to"
    correct: true
  - text: "The secret's length"
    note: "Length is not access."
  difficulty: 2
- key: recall
  concept: secrets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A secret should live outside the code."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Where secrets live {#prediction}
<!-- locator: Where secrets live -->
<!-- concept: secrets -->
<!-- short -->

An AI says put the password in the code. What is the move?

### Try it
An AI says put the password in the code. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: secrets -->
<!-- short -->

A secret lives outside the code, and only the part that needs it can read it.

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
Code is copied. A secret in the code is copied with it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Where secrets live {#read}
<!-- locator: Full text -->

**An AI says put the password in the code. What is the move?** A secret lives outside the code, and only the part that needs it can read it.

1. Put the password outside the source file
2. Give read access only to the part that connects
3. Keep it out of logs
4. Rotate it when it may have been copied

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Who can read the place this secret lives?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
