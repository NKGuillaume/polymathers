---
slug: sec-11-passwords
title: Passwords and storage
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- secrets
exercises:
- key: trace
  concept: secrets
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for storing a password.
  items:
  - Take the password the user typed
  - Compute a slow hash with a salt
  - Store the hash, not the password
  - On login, hash the attempt and compare
  reference_answer: Take the password the user typed → Compute a slow hash with a salt → Store the hash, not the password → On login, hash the attempt and compare
  difficulty: 2
  decoys:
  - Store the password as typed
  replies:
  - piece: Store the password as typed
    note: A stolen file is then the password.
- key: measure
  concept: secrets
  kind: check
  dimension: application
  format: numeric
  prompt: "The database stores the password as typed. How many stolen files equal the password?"
  answer: 1
  tolerance: 0
  reference_answer: "One. The file is the password."
  difficulty: 2
- key: repair
  concept: secrets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Store the password as the user typed it"
  - "Store a slow hash, not the password"
  - The rule still needs a test
  wrong: 0
  fix: "Store a slow hash, not the password"
  decoys:
  - "Store the password in reverse"
  replies:
  - piece: "Store the password in reverse"
    note: Reversing is not a hash.
  reference_answer: "Store a slow hash, not the password"
  difficulty: 2
- key: decision
  concept: secrets
  kind: check
  dimension: application
  format: blanks
  prompt: "What should the database store?"
  reference_answer: "a slow hash"
  difficulty: 2
  text: "The database should store {{a slow hash}}."
  decoys:
  - "the password as typed"
  replies:
  - piece: "the password as typed"
    note: Then a stolen file is the password.
- key: new-case
  concept: secrets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second password is stored as a fast hash with no salt. How many identical passwords share the same hash?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: another-trace
  concept: secrets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A stolen database has the password in plain text. What should it have held?"
  reference_answer: "A slow hash"
  difficulty: 2
  options:
  - text: "A slow hash"
    correct: true
  - text: "The password"
    note: "The password is what was stolen."
- key: another-measure
  concept: secrets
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
  concept: secrets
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
  concept: secrets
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
  concept: secrets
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
  concept: secrets
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Two users have the same password and the same hash. What is missing?"
  reference_answer: "A salt"
  options:
  - text: "A salt"
    correct: true
  - text: "A longer password"
    note: "The same password should not share a hash."
  difficulty: 2
- key: elsewhere
  concept: secrets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new store keeps passwords as typed. How many of those files are the password if stolen?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: secrets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A password store was copied. What do you look for first?"
  reference_answer: "Whether it held hashes or passwords"
  options:
  - text: "Whether it held hashes or passwords"
    correct: true
  - text: "The file name"
    note: "The name is not the content."
  difficulty: 2
- key: recall
  concept: secrets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Store a slow hash, not the password."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Passwords and storage {#prediction}
<!-- locator: Passwords and storage -->
<!-- concept: secrets -->
<!-- short -->

An AI says store the password as the user typed it. What is the move?

### Try it
An AI says store the password as the user typed it. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: secrets -->
<!-- short -->

Store a slow hash, not the password, so a stolen file is not the password.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: secrets -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A stolen hash is not the password. A stolen password is.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Passwords and storage {#read}
<!-- locator: Full text -->

**An AI says store the password as the user typed it. What is the move?** Store a slow hash, not the password, so a stolen file is not the password.

1. Take the password the user typed
2. Compute a slow hash with a salt
3. Store the hash, not the password
4. On login, hash the attempt and compare

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** If this file is stolen, is the password in it?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
