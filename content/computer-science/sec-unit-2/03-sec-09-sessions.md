---
slug: sec-09-sessions
title: Sessions and tokens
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
  prompt: Build the steps for a session token.
  items:
  - Issue a token after the secret check
  - Set a time when the token stops working
  - Check the token on each request
  - Refuse when the token is expired or revoked
  reference_answer: Issue a token after the secret check → Set a time when the token stops working → Check the token on each request → Refuse when the token is expired or revoked
  difficulty: 2
  decoys:
  - Let the token work forever
  replies:
  - piece: Let the token work forever
    note: A stolen token would work forever.
- key: measure
  concept: authentication
  kind: check
  dimension: application
  format: numeric
  prompt: "A token from last year is presented. How many protected actions should it allow?"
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
  - "Sessions last forever"
  - "A session ends, and a stolen token should stop working"
  - The rule still needs a test
  wrong: 0
  fix: "A session ends, and a stolen token should stop working"
  decoys:
  - "Only expire tokens after a year"
  replies:
  - piece: "Only expire tokens after a year"
    note: A year is still a long window for a stolen token.
  reference_answer: "A session ends, and a stolen token should stop working"
  difficulty: 2
- key: decision
  concept: authentication
  kind: check
  dimension: application
  format: blanks
  prompt: "What should happen to an old token?"
  reference_answer: "it should stop working"
  difficulty: 2
  text: "An old token {{should stop working}}."
  decoys:
  - "it should work forever"
  replies:
  - piece: "it should work forever"
    note: Then a stolen token never dies.
- key: new-case
  concept: authentication
  kind: check
  dimension: application
  format: numeric
  prompt: "A second token was copied. How many actions should it allow after revocation?"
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
  prompt: "A token from last year arrives. What should happen?"
  reference_answer: "Refuse the request"
  difficulty: 2
  options:
  - text: "Refuse the request"
    correct: true
  - text: "Allow it"
    note: "The token is expired."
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
  prompt: "A user changes their password. What should happen to the old session?"
  reference_answer: "It should stop working"
  options:
  - text: "It should stop working"
    correct: true
  - text: "It should stay valid"
    note: "Then the thief stays logged in."
  difficulty: 2
- key: elsewhere
  concept: authentication
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path issues tokens with no expiry. How many of those tokens should still work after a year?"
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
  prompt: "A request arrives with a token. What do you look for first?"
  reference_answer: "Whether the token is still valid"
  options:
  - text: "Whether the token is still valid"
    correct: true
  - text: "The token length"
    note: "Length is not expiry."
  difficulty: 2
- key: recall
  concept: authentication
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A stolen token should stop working."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Sessions and tokens {#prediction}
<!-- locator: Sessions and tokens -->
<!-- concept: authentication -->
<!-- short -->

An AI says a session lasts forever. What is the move?

### Try it
An AI says a session lasts forever. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: authentication -->
<!-- short -->

A session ends, and a stolen token should stop working.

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
Expiry and revocation limit the window a stolen token is useful.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Sessions and tokens {#read}
<!-- locator: Full text -->

**An AI says a session lasts forever. What is the move?** A session ends, and a stolen token should stop working.

1. Issue a token after the secret check
2. Set a time when the token stops working
3. Check the token on each request
4. Refuse when the token is expired or revoked

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** When does this token stop working?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
