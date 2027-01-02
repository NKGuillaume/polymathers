---
slug: sec-08-authz
title: Authorization
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- authorization
exercises:
- key: trace
  concept: authorization
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for checking whether a user may delete.
  items:
  - Confirm the user is authenticated
  - Name the action they ask for
  - Check whether this user may do that action
  - Refuse if they may not
  reference_answer: Confirm the user is authenticated → Name the action they ask for → Check whether this user may do that action → Refuse if they may not
  difficulty: 2
  decoys:
  - Allow every action because they are logged in
  replies:
  - piece: Allow every action because they are logged in
    note: Login is not permission.
- key: measure
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  prompt: "A logged-in user asks to delete another user's data. How many deletes should succeed without a role?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: authorization
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Logged in means you can do anything"
  - "Check whether this user may do this action"
  - The rule still needs a test
  wrong: 0
  fix: "Check whether this user may do this action"
  decoys:
  - "Allow deletes for every logged-in user"
  replies:
  - piece: "Allow deletes for every logged-in user"
    note: Login is not the delete right.
  reference_answer: "Check whether this user may do this action"
  difficulty: 2
- key: decision
  concept: authorization
  kind: check
  dimension: application
  format: blanks
  prompt: "What does authorization check?"
  reference_answer: "whether this user may do this action"
  difficulty: 2
  text: "Authorization checks {{whether this user may do this action}}."
  decoys:
  - "whether the user is logged in"
  replies:
  - piece: "whether the user is logged in"
    note: That is authentication.
- key: new-case
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  prompt: "A second logged-in user asks to change settings they do not own. How many of those changes should succeed?"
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
  prompt: "A logged-in user asks to delete. What is still missing?"
  reference_answer: "An authorization check"
  difficulty: 2
  options:
  - text: "An authorization check"
    correct: true
  - text: "Another login"
    note: "They are already logged in."
- key: another-measure
  concept: authorization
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
  concept: authorization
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
  concept: authorization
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
  prompt: "A user is logged in and asks to delete. What fails first if they may not?"
  reference_answer: "The authorization check"
  options:
  - text: "The authorization check"
    correct: true
  - text: "The login check"
    note: "The login already passed."
  difficulty: 2
- key: elsewhere
  concept: authorization
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path lets any logged-in user delete. How many of those deletes should succeed for a user without the role?"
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
  prompt: "A delete happened. What do you look for first?"
  reference_answer: "Whether this user was allowed to delete"
  options:
  - text: "Whether this user was allowed to delete"
    correct: true
  - text: "Whether they were logged in"
    note: "Login is not the delete right."
  difficulty: 2
- key: recall
  concept: authorization
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Being logged in does not mean you may do every action."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Authorization {#prediction}
<!-- locator: Authorization -->
<!-- concept: authorization -->
<!-- short -->

An AI says being logged in means you can do anything. What is the move?

### Try it
An AI says being logged in means you can do anything. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: authorization -->
<!-- short -->

Authorization checks whether this user may do this action.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: authorization -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Authorization is a separate check from authentication.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Authorization {#read}
<!-- locator: Full text -->

**An AI says being logged in means you can do anything. What is the move?** Authorization checks whether this user may do this action.

1. Confirm the user is authenticated
2. Name the action they ask for
3. Check whether this user may do that action
4. Refuse if they may not

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Was this user allowed to do this action?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
