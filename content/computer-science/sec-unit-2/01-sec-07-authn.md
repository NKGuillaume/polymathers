---
slug: sec-07-authn
title: Authentication
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- authentication
exercises:
- key: trace
  concept: authentication
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for checking who a user is.
  items:
  - Ask for a secret only the real user has
  - Check the secret
  - Issue a short-lived session if it matches
  - Refuse if it does not
  reference_answer: Ask for a secret only the real user has → Check the secret → Issue a short-lived session if it matches → Refuse if it does not
  difficulty: 2
  decoys:
  - Accept the name alone
  replies:
  - piece: Accept the name alone
    note: A name is not a secret.
- key: measure
  concept: authentication
  kind: check
  dimension: application
  format: numeric
  prompt: "A user types a name and no secret. How many sessions should start?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: authentication
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "A name is enough to log in"
  - "A secret the real user has is required"
  - The rule still needs a test
  wrong: 0
  fix: "A secret the real user has is required"
  decoys:
  - "Accept any long string"
  replies:
  - piece: "Accept any long string"
    note: Length is not a secret check.
  reference_answer: "A secret the real user has is required"
  difficulty: 2
- key: decision
  concept: authentication
  kind: check
  dimension: application
  format: blanks
  prompt: "What proves the user is who they claim?"
  reference_answer: "a secret others do not have"
  difficulty: 2
  text: "Authentication checks {{a secret others do not have}}."
  decoys:
  - "the user's name"
  replies:
  - piece: "the user's name"
    note: A name is public.
- key: new-case
  concept: authentication
  kind: check
  dimension: application
  format: numeric
  prompt: "A second user knows the name but not the secret. How many sessions should they get?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: authentication
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A login arrives with only a username. What is missing?"
  reference_answer: "The secret"
  difficulty: 2
  options:
  - text: "The secret"
    correct: true
  - text: "A longer name"
    note: "The name is not the proof."
- key: another-measure
  concept: authentication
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
  concept: authentication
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
  concept: authentication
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
  concept: authentication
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
  concept: authentication
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Someone logs in with a stolen name. What should stop them?"
  reference_answer: "The secret check"
  options:
  - text: "The secret check"
    correct: true
  - text: "The name length"
    note: "Name length is not a check."
  difficulty: 2
- key: elsewhere
  concept: authentication
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new login path accepts only a name. How many sessions should it start?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: authentication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A login succeeded. What do you look for first?"
  reference_answer: "Whether a secret was checked"
  options:
  - text: "Whether a secret was checked"
    correct: true
  - text: "The username spelling"
    note: "Spelling is not the proof."
  difficulty: 2
- key: recall
  concept: authentication
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Authentication checks a secret the real user has."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Authentication {#prediction}
<!-- locator: Authentication -->
<!-- concept: authentication -->
<!-- short -->

An AI says a name is enough to prove who you are. What is the move?

### Try it
An AI says a name is enough to prove who you are. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: authentication -->
<!-- short -->

Authentication checks a secret the real user has and others do not.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: authentication -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Without a secret, anyone who knows the name can log in.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Authentication {#read}
<!-- locator: Full text -->

**An AI says a name is enough to prove who you are. What is the move?** Authentication checks a secret the real user has and others do not.

1. Ask for a secret only the real user has
2. Check the secret
3. Issue a short-lived session if it matches
4. Refuse if it does not

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** What secret did this login check?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
