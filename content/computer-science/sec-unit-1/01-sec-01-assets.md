---
slug: sec-01-assets
title: Assets and attackers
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
  prompt: Build the steps for protecting a customer list.
  items:
  - Name the customer list as the asset
  - Name who can read or change it
  - Name the check that blocks them
  - Name what still works if the check fails
  reference_answer: Name the customer list as the asset → Name who can read or change it → Name the check that blocks them → Name what still works if the check fails
  difficulty: 2
  decoys:
  - Skip the check and log later
  replies:
  - piece: Skip the check and log later
    note: A log does not stop the read or the change.
- key: measure
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A file holds 500 customer emails. How many should an unauthenticated caller see?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: security-assets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Anyone with the URL can download the list"
  - "Only an authenticated caller with the right role can read the list"
  - The rule still needs a test
  wrong: 0
  fix: "Only an authenticated caller with the right role can read the list"
  decoys:
  - "Log every download and continue"
  replies:
  - piece: "Log every download and continue"
    note: Logging does not stop the download.
  reference_answer: "Only an authenticated caller with the right role can read the list"
  difficulty: 2
- key: decision
  concept: security-assets
  kind: check
  dimension: application
  format: blanks
  prompt: "Where does the access check for the customer list belong?"
  reference_answer: "before the list is returned"
  difficulty: 2
  text: "The access check belongs {{before the list is returned}}."
  decoys:
  - "after the list is returned"
  replies:
  - piece: "after the list is returned"
    note: Then the list is already gone.
- key: new-case
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second caller can only read. How many customer emails should they see without a role?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: security-assets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A request asks for the full customer list. What do you check first?"
  reference_answer: "Whether this caller may read the list"
  difficulty: 2
  options:
  - text: "Whether this caller may read the list"
    correct: true
  - text: "The page title"
    note: "The title is not the asset."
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
  prompt: "An attacker can change one field in a customer record. What fails first?"
  reference_answer: "The integrity check on that field"
  options:
  - text: "The integrity check on that field"
    correct: true
  - text: "The welcome message"
    note: "The message is not a check."
  difficulty: 2
- key: elsewhere
  concept: security-assets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. The token is missing. How many customer lists are returned?"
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
  prompt: "Something sensitive moved. What do you look for first?"
  reference_answer: "Who could read the customer list"
  options:
  - text: "Who could read the customer list"
    correct: true
  - text: "The file size"
    note: "Size is not the secret."
  difficulty: 2
- key: recall
  concept: security-assets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A check that runs after the list is returned is too late."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Assets and attackers {#prediction}
<!-- locator: Assets and attackers -->
<!-- concept: security-assets -->
<!-- short -->

An AI says security is only about passwords. What is the move?

### Try it
An AI says security is only about passwords. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: security-assets -->
<!-- short -->

Name the asset, name who wants it, and name what they can do.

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
A check that runs before the list is returned stops the read. A check after it only records what already left.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Assets and attackers {#read}
<!-- locator: Full text -->

**An AI says security is only about passwords. What is the move?** Name the asset, name who wants it, and name what they can do.

1. Name the customer list as the asset
2. Name who can read or change it
3. Name the check that blocks them
4. Name what still works if the check fails

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Who can read the customer list, and who can change a record?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
