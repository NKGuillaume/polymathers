---
slug: sec-03-threats
title: Threats and goals
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- security-assets
exercises:
- key: trace
  concept: security-assets
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for naming what an attacker wants.
  items:
  - Name the asset
  - Name whether they want to read, change, or deny
  - Name the check that blocks that goal
  - Name what still works if they succeed
  reference_answer: Name the asset → Name whether they want to read, change, or deny → Name the check that blocks that goal → Name what still works if they succeed
  difficulty: 2
  decoys:
  - Assume every attacker wants the password
  replies:
  - piece: Assume every attacker wants the password
    note: Some want to change data, some want to stop the service.
- key: measure
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "An attacker can only deny service. How many secrets do they need to read?"
  answer: 0
  tolerance: 0
  reference_answer: "None. Denial does not require reading."
  difficulty: 2
- key: repair
  concept: security-assets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Every attacker wants the same secret"
  - "Name the goal: read, change, or deny"
  - The rule still needs a test
  wrong: 0
  fix: "Name the goal: read, change, or deny"
  decoys:
  - "Treat every request as a password theft"
  replies:
  - piece: "Treat every request as a password theft"
    note: A denial attack may not touch a password.
  reference_answer: "Name the goal: read, change, or deny"
  difficulty: 2
- key: decision
  concept: security-assets
  kind: check
  dimension: application
  format: blanks
  prompt: "What do you name before you pick a check?"
  reference_answer: "the attacker goal"
  difficulty: 2
  text: "You name {{the attacker goal}} before you pick a check."
  decoys:
  - "the file size"
  replies:
  - piece: "the file size"
    note: Size is not a goal.
- key: new-case
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second attacker wants to change one record. How many secrets must they read to do it?"
  answer: 0
  tolerance: 0
  reference_answer: "None. Changing does not require reading the secret."
  difficulty: 2
- key: another-trace
  concept: security-assets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A request tries to overwrite a record. What goal is this?"
  reference_answer: "Change"
  difficulty: 2
  options:
  - text: "Change"
    correct: true
  - text: "Read"
    note: "Overwriting is a change."
- key: another-measure
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "An attacker floods the service. What is their goal?"
  reference_answer: "Deny"
  options:
  - text: "Deny"
    correct: true
  - text: "Read a secret"
    note: "Flooding does not read a secret."
  difficulty: 2
- key: elsewhere
  concept: security-assets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new attacker wants only to change. How many secrets do they need?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Something failed. What do you look for first?"
  reference_answer: "Whether the attacker wanted to read, change, or deny"
  options:
  - text: "Whether the attacker wanted to read, change, or deny"
    correct: true
  - text: "The file name"
    note: "The name is not the goal."
  difficulty: 2
- key: recall
  concept: security-assets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Different attackers can want to read, change, or deny."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Threats and goals {#prediction}
<!-- locator: Threats and goals -->
<!-- concept: security-assets -->
<!-- short -->

An AI says every attacker wants the same thing. What is the move?

### Try it
An AI says every attacker wants the same thing. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: security-assets -->
<!-- short -->

Different attackers want different assets: read, change, or deny.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: security-assets -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Naming the goal tells you which check matters.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Threats and goals {#read}
<!-- locator: Full text -->

**An AI says every attacker wants the same thing. What is the move?** Different attackers want different assets: read, change, or deny.

1. Name the asset
2. Name whether they want to read, change, or deny
3. Name the check that blocks that goal
4. Name what still works if they succeed

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Did they want to read, change, or stop the service?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
