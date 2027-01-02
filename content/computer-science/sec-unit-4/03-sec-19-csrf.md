---
slug: sec-19-csrf
title: Cross-site requests
objectives:
- What can an attacker do here?
- Which check would catch it?
concepts:
- authorization
exercises:
- key: trace
  concept: authorization
  kind: check
  dimension: application
  format: order
  prompt: Build the security steps in order.
  items:
  - Name the asset
  - Name the attacker
  - Name the check
  - Name what still works
  reference_answer: Name the asset → Name the attacker → Name the check → Name what still works
  difficulty: 2
  decoys:
  - Skip the check
  replies:
  - piece: Skip the check
    note: The check is what shows the attack failed.
- key: measure
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  prompt: "How many places must the secret stay out of?"
  answer: 1
  tolerance: 0
  reference_answer: "At least the places the attacker can read."
  difficulty: 2
- key: repair
  concept: authorization
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "The check is optional"
  - "The check runs before the action"
  - The rule still needs a test
  wrong: 0
  fix: "The check runs before the action"
  decoys:
  - "Log the failure and continue"
  replies:
  - piece: "Log the failure and continue"
    note: Logging does not stop the action.
  reference_answer: "The check runs before the action"
  difficulty: 2
- key: decision
  concept: authorization
  kind: check
  dimension: application
  format: blanks
  prompt: "Where does the check belong?"
  reference_answer: "before the action"
  difficulty: 2
  text: "The check belongs {{before the action}}."
  decoys:
  - "after the action"
  replies:
  - piece: "after the action"
    note: Then the action already happened.
- key: new-case
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  prompt: "A second attacker can only read. How many secrets should they see?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: authorization
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A request arrives with a changed field. What do you check first?"
  reference_answer: "The integrity check"
  difficulty: 2
  options:
  - text: "The integrity check"
    correct: true
  - text: "The page title"
    note: "The title is not what the attacker changed."
- key: another-measure
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "After the fix, how many unchecked paths remain?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-repair
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "After the repair, how many secrets does a read-only attacker see?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-decision
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many places run the check?"
  answer: 1
  tolerance: 0
  reference_answer: "One, before the action."
  difficulty: 2
- key: another-new-case
  concept: authorization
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
  concept: authorization
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "An attacker can change one field. What fails first?"
  reference_answer: "The integrity check"
  options:
  - text: "The integrity check"
    correct: true
  - text: "The welcome message"
    note: "The message is not a check."
  difficulty: 2
- key: elsewhere
  concept: authorization
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. The token is missing. How many protected actions run?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: authorization
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Something sensitive moved. What do you look for first?"
  reference_answer: "Who could read it"
  options:
  - text: "Who could read it"
    correct: true
  - text: "The file size"
    note: "Size is not the secret."
  difficulty: 2
- key: recall
  concept: authorization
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

## Cross-site requests {#prediction}
<!-- locator: Cross-site requests -->
<!-- concept: authorization -->
<!-- short -->

An AI says a logged-in browser only sends requests the user meant. What is the security move?

### Try it
An AI says a logged-in browser only sends requests the user meant. What is the security move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: authorization -->
<!-- short -->

Check that the request came from your page, not from another site.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: authorization -->
<!-- short -->

**An AI says the check can wait. Which move fixes it?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a path that skips the check and still stays safe, or a measurement that the secret stayed hidden.

<!-- task: repair -->

### Why the repair works
A check that runs before the action stops the action. A check after it only records what already happened.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can an attacker still do if it fails?

## Cross-site requests {#read}
<!-- locator: Full text -->

**An AI says a logged-in browser only sends requests the user meant. What is the security move?** Check that the request came from your page, not from another site.

1. Name the asset
2. Name the attacker
3. Name the check
4. Name what still works

**How many unchecked paths remain?** None, once every path runs the check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Who can read the secret, and who can change the message?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
