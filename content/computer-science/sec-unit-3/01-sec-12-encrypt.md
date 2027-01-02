---
slug: sec-12-encrypt
title: Encryption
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
  prompt: Build the steps for protecting a file's contents.
  items:
  - Name the contents as the secret
  - Encrypt the contents with a key
  - Keep the key out of the file
  - Check that someone without the key cannot read the contents
  reference_answer: Name the contents as the secret → Encrypt the contents with a key → Keep the key out of the file → Check that someone without the key cannot read the contents
  difficulty: 2
  decoys:
  - Only hide the file name
  replies:
  - piece: Only hide the file name
    note: The contents are still readable.
- key: measure
  concept: encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "The file name is hidden but the contents are plain. How many people without the key can read the contents?"
  answer: 1
  tolerance: 0
  reference_answer: "Anyone who can open the file."
  difficulty: 2
- key: repair
  concept: encryption
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Hiding the file name encrypts it"
  - "Encryption means someone without the key cannot read the contents"
  - The rule still needs a test
  wrong: 0
  fix: "Encryption means someone without the key cannot read the contents"
  decoys:
  - "Rename the file to encrypt it"
  replies:
  - piece: "Rename the file to encrypt it"
    note: A name is not a key.
  reference_answer: "Encryption means someone without the key cannot read the contents"
  difficulty: 2
- key: decision
  concept: encryption
  kind: check
  dimension: application
  format: blanks
  prompt: "What does encryption protect?"
  reference_answer: "the contents"
  difficulty: 2
  text: "Encryption protects {{the contents}}."
  decoys:
  - "the file name"
  replies:
  - piece: "the file name"
    note: The name is not the secret.
- key: new-case
  concept: encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "A second file has plain contents. How many people without a key can read it?"
  answer: 1
  tolerance: 0
  reference_answer: "Anyone who can open it."
  difficulty: 2
- key: another-trace
  concept: encryption
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A file's name is hidden. Are the contents encrypted?"
  reference_answer: "No"
  difficulty: 2
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "The name is not the contents."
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
  prompt: "Someone without the key opens the file and reads it. What was missing?"
  reference_answer: "Encryption of the contents"
  options:
  - text: "Encryption of the contents"
    correct: true
  - text: "A longer file name"
    note: "The name does not hide the contents."
  difficulty: 2
- key: elsewhere
  concept: encryption
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new file has plain contents. How many people without a key can read it?"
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
  prompt: "A file was copied. What do you look for first?"
  reference_answer: "Whether the contents were encrypted"
  options:
  - text: "Whether the contents were encrypted"
    correct: true
  - text: "The file name"
    note: "The name is not the contents."
  difficulty: 2
- key: recall
  concept: encryption
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Encryption means someone without the key cannot read the contents."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Encryption {#prediction}
<!-- locator: Encryption -->
<!-- concept: encryption -->
<!-- short -->

An AI says hiding the file name is enough. What is the move?

### Try it
An AI says hiding the file name is enough. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: encryption -->
<!-- short -->

Encryption means someone without the key cannot read the contents.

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
Without the key, the contents stay unreadable.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Encryption {#read}
<!-- locator: Full text -->

**An AI says hiding the file name is enough. What is the move?** Encryption means someone without the key cannot read the contents.

1. Name the contents as the secret
2. Encrypt the contents with a key
3. Keep the key out of the file
4. Check that someone without the key cannot read the contents

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can someone without the key read this file?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
