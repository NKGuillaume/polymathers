---
slug: sec-19-csrf
title: Cross-site requests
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
  prompt: Build the steps for accepting a state-changing request.
  items:
  - Confirm the user is logged in
  - Check that the request came from your page
  - Accept only if both checks pass
  - Refuse if the request came from another site
  reference_answer: Confirm the user is logged in → Check that the request came from your page → Accept only if both checks pass → Refuse if the request came from another site
  difficulty: 2
  decoys:
  - Accept because the user is logged in
  replies:
  - piece: Accept because the user is logged in
    note: Another site can send the request.
- key: measure
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  prompt: "Another site sends a request using the user's login. How many of those should succeed without a check?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them, if unchecked."
  difficulty: 2
- key: repair
  concept: authorization
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "A logged-in browser only sends requests the user meant"
  - "Check that the request came from your page"
  - The rule still needs a test
  wrong: 0
  fix: "Check that the request came from your page"
  decoys:
  - "Only check the login"
  replies:
  - piece: "Only check the login"
    note: The login is what the other site uses.
  reference_answer: "Check that the request came from your page"
  difficulty: 2
- key: decision
  concept: authorization
  kind: check
  dimension: application
  format: blanks
  prompt: "What must a state-changing request prove?"
  reference_answer: "that it came from your page"
  difficulty: 2
  text: "A state-changing request must prove {{that it came from your page}}."
  decoys:
  - "that the user is logged in"
  replies:
  - piece: "that the user is logged in"
    note: Login is not origin.
- key: new-case
  concept: authorization
  kind: check
  dimension: application
  format: numeric
  prompt: "A second site sends a delete using the user's cookie. How many of those should succeed?"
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
  prompt: "A request arrives from another site with the user's cookie. What is missing?"
  reference_answer: "A check that the request came from your page"
  difficulty: 2
  options:
  - text: "A check that the request came from your page"
    correct: true
  - text: "A new password"
    note: "The password is not the missing check."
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
  prompt: "A delete happened from another site. What was missing?"
  reference_answer: "An origin check"
  options:
  - text: "An origin check"
    correct: true
  - text: "A login"
    note: "The user was already logged in."
  difficulty: 2
- key: elsewhere
  concept: authorization
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path accepts any request with a cookie. How many cross-site deletes succeed?"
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
  prompt: "A state change happened. What do you look for first?"
  reference_answer: "Whether the request came from your page"
  options:
  - text: "Whether the request came from your page"
    correct: true
  - text: "The cookie name"
    note: "The cookie is not the origin."
  difficulty: 2
- key: recall
  concept: authorization
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Check that a state-changing request came from your page."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Cross-site requests {#prediction}
<!-- locator: Cross-site requests -->
<!-- concept: authorization -->
<!-- short -->

An AI says a logged-in browser only sends requests the user meant. What is the move?

### Try it
An AI says a logged-in browser only sends requests the user meant. What is the move?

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

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Another site can send a request the user did not mean.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Cross-site requests {#read}
<!-- locator: Full text -->

**An AI says a logged-in browser only sends requests the user meant. What is the move?** Check that the request came from your page, not from another site.

1. Confirm the user is logged in
2. Check that the request came from your page
3. Accept only if both checks pass
4. Refuse if the request came from another site

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Did this request come from your page?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
