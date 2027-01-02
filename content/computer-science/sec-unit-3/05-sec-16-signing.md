---
slug: sec-16-signing
title: Signing
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- integrity
exercises:
- key: trace
  concept: integrity
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for checking a signed message.
  items:
  - Name the key that should have signed it
  - Check the signature against the message
  - Accept only if the signature matches
  - Refuse if anyone else could have produced it
  reference_answer: Name the key that should have signed it → Check the signature against the message → Accept only if the signature matches → Refuse if anyone else could have produced it
  difficulty: 2
  decoys:
  - Accept because the name matches
  replies:
  - piece: Accept because the name matches
    note: A name is not a signature.
- key: measure
  concept: integrity
  kind: check
  dimension: application
  format: numeric
  prompt: "Anyone can attach your name to a message. How many of those messages have a valid signature?"
  answer: 0
  tolerance: 0
  reference_answer: "None, unless they hold the key."
  difficulty: 2
- key: repair
  concept: integrity
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Anyone can say the message is from you"
  - "A signature checks that the key holder produced the message"
  - The rule still needs a test
  wrong: 0
  fix: "A signature checks that the key holder produced the message"
  decoys:
  - "Check only the sender name"
  replies:
  - piece: "Check only the sender name"
    note: A name is not a signature.
  reference_answer: "A signature checks that the key holder produced the message"
  difficulty: 2
- key: decision
  concept: integrity
  kind: check
  dimension: application
  format: blanks
  prompt: "What does a signature check?"
  reference_answer: "that the key holder produced the message"
  difficulty: 2
  text: "A signature checks {{that the key holder produced the message}}."
  decoys:
  - "that the name matches"
  replies:
  - piece: "that the name matches"
    note: A name is not a key.
- key: new-case
  concept: integrity
  kind: check
  dimension: application
  format: numeric
  prompt: "A second message has your name but no signature. How many of those should you accept?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: integrity
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A message claims to be from you. What is missing?"
  reference_answer: "A signature check"
  difficulty: 2
  options:
  - text: "A signature check"
    correct: true
  - text: "A longer name"
    note: "The name is not proof."
- key: another-measure
  concept: integrity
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
  concept: integrity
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
  concept: integrity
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
  concept: integrity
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
  concept: integrity
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Someone attached your name to a message. What should fail?"
  reference_answer: "The signature check"
  options:
  - text: "The signature check"
    correct: true
  - text: "Nothing"
    note: "Without a signature, the name is just a claim."
  difficulty: 2
- key: elsewhere
  concept: integrity
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path accepts messages with only a name. How many of those are verified?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: integrity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A message claims a sender. What do you look for first?"
  reference_answer: "Whether a signature matches"
  options:
  - text: "Whether a signature matches"
    correct: true
  - text: "The sender name"
    note: "The name is the claim, not the proof."
  difficulty: 2
- key: recall
  concept: integrity
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A signature checks that the key holder produced the message."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Signing {#prediction}
<!-- locator: Signing -->
<!-- concept: integrity -->
<!-- short -->

An AI says anyone can say the message is from you. What is the move?

### Try it
An AI says anyone can say the message is from you. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: integrity -->
<!-- short -->

A signature checks that the holder of the key produced the message.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: integrity -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Without the key, no one else can produce a matching signature.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Signing {#read}
<!-- locator: Full text -->

**An AI says anyone can say the message is from you. What is the move?** A signature checks that the holder of the key produced the message.

1. Name the key that should have signed it
2. Check the signature against the message
3. Accept only if the signature matches
4. Refuse if anyone else could have produced it

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Could someone without the key have produced this message?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
