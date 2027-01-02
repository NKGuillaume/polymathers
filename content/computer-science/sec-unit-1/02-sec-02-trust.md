---
slug: sec-02-trust
title: Trust boundaries
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- trust-boundaries
exercises:
- key: trace
  concept: trust-boundaries
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for a request that crosses a trust boundary.
  items:
  - Name the boundary the request crosses
  - Name what the other side claims
  - Name the check you run on your side
  - Name what you do if the check fails
  reference_answer: Name the boundary the request crosses → Name what the other side claims → Name the check you run on your side → Name what you do if the check fails
  difficulty: 2
  decoys:
  - Trust the internal network
  replies:
  - piece: Trust the internal network
    note: Inside the network is not a check.
- key: measure
  concept: trust-boundaries
  kind: check
  dimension: application
  format: numeric
  prompt: "A request comes from inside the building with no token. How many protected actions should run?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: trust-boundaries
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Requests from inside the network are trusted"
  - "Every request is checked at the boundary"
  - The rule still needs a test
  wrong: 0
  fix: "Every request is checked at the boundary"
  decoys:
  - "Only check requests from outside"
  replies:
  - piece: "Only check requests from outside"
    note: An attacker can be inside.
  reference_answer: "Every request is checked at the boundary"
  difficulty: 2
- key: decision
  concept: trust-boundaries
  kind: check
  dimension: application
  format: blanks
  prompt: "Where does the trust check belong?"
  reference_answer: "at the boundary"
  difficulty: 2
  text: "The trust check belongs {{at the boundary}}."
  decoys:
  - "only at the front door"
  replies:
  - piece: "only at the front door"
    note: The front door is not the only boundary.
- key: new-case
  concept: trust-boundaries
  kind: check
  dimension: application
  format: numeric
  prompt: "A second service calls yours with no shared secret. How many of its requests should you accept?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: trust-boundaries
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A request arrives from a known internal host. What do you check first?"
  reference_answer: "The claim the request makes"
  difficulty: 2
  options:
  - text: "The claim the request makes"
    correct: true
  - text: "The host's room number"
    note: "Location is not a check."
- key: another-measure
  concept: trust-boundaries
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
  concept: trust-boundaries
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
  concept: trust-boundaries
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
  concept: trust-boundaries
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
  concept: trust-boundaries
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "An internal service sends a request with a changed user id. What fails first?"
  reference_answer: "The check at the boundary"
  options:
  - text: "The check at the boundary"
    correct: true
  - text: "The host name"
    note: "The host name is not a check."
  difficulty: 2
- key: elsewhere
  concept: trust-boundaries
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new internal caller appears with no secret. How many of its calls succeed?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: trust-boundaries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A request crossed a boundary. What do you look for first?"
  reference_answer: "What the other side claims"
  options:
  - text: "What the other side claims"
    correct: true
  - text: "The building name"
    note: "The building is not a claim."
  difficulty: 2
- key: recall
  concept: trust-boundaries
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A trust boundary is where you stop believing the other side."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Trust boundaries {#prediction}
<!-- locator: Trust boundaries -->
<!-- concept: trust-boundaries -->
<!-- short -->

An AI says everything inside the network is safe. What is the move?

### Try it
An AI says everything inside the network is safe. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: trust-boundaries -->
<!-- short -->

A trust boundary is where you stop believing the other side.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: trust-boundaries -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
You check at the boundary because the other side can lie.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Trust boundaries {#read}
<!-- locator: Full text -->

**An AI says everything inside the network is safe. What is the move?** A trust boundary is where you stop believing the other side.

1. Name the boundary the request crosses
2. Name what the other side claims
3. Name the check you run on your side
4. Name what you do if the check fails

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Where does the request stop being trusted?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
