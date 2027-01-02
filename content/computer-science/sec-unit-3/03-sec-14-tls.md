---
slug: sec-14-tls
title: Transport protection
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- encryption
exercises:
- key: trace
  concept: encryption
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for sending a message across a network you do not control.
  items:
  - Name the path as untrusted
  - Encrypt the message before it leaves
  - Check integrity on arrival
  - Refuse if the check fails
  reference_answer: Name the path as untrusted → Encrypt the message before it leaves → Check integrity on arrival → Refuse if the check fails
  difficulty: 2
  decoys:
  - Trust the network path
  replies:
  - piece: Trust the network path
    note: The path is not yours.
- key: measure
  concept: encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "A message crosses a network you do not control, in plain text. How many people on the path can read it?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one."
  difficulty: 2
- key: repair
  concept: encryption
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "The network path is private"
  - "Protect the message on the path"
  - The rule still needs a test
  wrong: 0
  fix: "Protect the message on the path"
  decoys:
  - "Only encrypt on your own network"
  replies:
  - piece: "Only encrypt on your own network"
    note: The path leaves your network.
  reference_answer: "Protect the message on the path"
  difficulty: 2
- key: decision
  concept: encryption
  kind: check
  dimension: application
  format: blanks
  prompt: "What protects a message on a path you do not control?"
  reference_answer: "encryption on the path"
  difficulty: 2
  text: "Protect the message with {{encryption on the path}}."
  decoys:
  - "the network itself"
  replies:
  - piece: "the network itself"
    note: The network is not yours.
- key: new-case
  concept: encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "A second message crosses an untrusted path in plain text. How many people on the path can read it?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one."
  difficulty: 2
- key: another-trace
  concept: encryption
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A message leaves your network in plain text. What is missing?"
  reference_answer: "Encryption on the path"
  difficulty: 2
  options:
  - text: "Encryption on the path"
    correct: true
  - text: "A longer message"
    note: "Length does not protect it."
- key: another-measure
  concept: encryption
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
  concept: encryption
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
  concept: encryption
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
  concept: encryption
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
  concept: encryption
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Someone on the path read the message. What was missing?"
  reference_answer: "Encryption on the path"
  options:
  - text: "Encryption on the path"
    correct: true
  - text: "A private network"
    note: "You do not control the path."
  difficulty: 2
- key: elsewhere
  concept: encryption
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path sends plain text across the internet. How many of those messages are protected?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: encryption
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A message crossed a network. What do you look for first?"
  reference_answer: "Whether it was encrypted on the path"
  options:
  - text: "Whether it was encrypted on the path"
    correct: true
  - text: "The destination name"
    note: "The name is not protection."
  difficulty: 2
- key: recall
  concept: encryption
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Protect the message on the path, because the path is not yours."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Transport protection {#prediction}
<!-- locator: Transport protection -->
<!-- concept: encryption -->
<!-- short -->

An AI says the network path is private. What is the move?

### Try it
An AI says the network path is private. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: encryption -->
<!-- short -->

Protect the message on the path, because the path is not yours.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: encryption -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Anyone on the path can read or change an unprotected message.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Transport protection {#read}
<!-- locator: Full text -->

**An AI says the network path is private. What is the move?** Protect the message on the path, because the path is not yours.

1. Name the path as untrusted
2. Encrypt the message before it leaves
3. Check integrity on arrival
4. Refuse if the check fails

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Who else can see this message on the path?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
