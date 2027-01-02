---
slug: sec-18-xss
title: Cross-site scripting
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- injection
exercises:
- key: trace
  concept: injection
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for showing a user comment.
  items:
  - Take the comment as data
  - Escape anything that would run as code
  - Place the escaped comment in the page
  - Check that the comment does not run
  reference_answer: Take the comment as data → Escape anything that would run as code → Place the escaped comment in the page → Check that the comment does not run
  difficulty: 2
  decoys:
  - Include the comment as typed
  replies:
  - piece: Include the comment as typed
    note: Then the comment can run as code.
- key: measure
  concept: injection
  kind: check
  dimension: application
  format: numeric
  prompt: "A page includes a comment that contains a script tag. How many of those pages run the script?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them, if not escaped."
  difficulty: 2
- key: repair
  concept: injection
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "A page can safely include whatever the user typed"
  - "Escape or reject content that would run as code"
  - The rule still needs a test
  wrong: 0
  fix: "Escape or reject content that would run as code"
  decoys:
  - "Only remove spaces"
  replies:
  - piece: "Only remove spaces"
    note: Spaces are not the problem.
  reference_answer: "Escape or reject content that would run as code"
  difficulty: 2
- key: decision
  concept: injection
  kind: check
  dimension: application
  format: blanks
  prompt: "What should happen to content that would run as code?"
  reference_answer: "escape or reject it"
  difficulty: 2
  text: "Content that would run as code should be {{escaped or rejected}}."
  decoys:
  - "included as typed"
  replies:
  - piece: "included as typed"
    note: Then it runs.
- key: new-case
  concept: injection
  kind: check
  dimension: application
  format: numeric
  prompt: "A second comment contains a script. How many of those should run in the browser?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: injection
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A comment contains a script tag. What is missing?"
  reference_answer: "Escaping"
  difficulty: 2
  options:
  - text: "Escaping"
    correct: true
  - text: "A longer page"
    note: "Length does not stop the script."
- key: another-measure
  concept: injection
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
  concept: injection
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
  concept: injection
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
  concept: injection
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
  concept: injection
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A page ran what the user typed. What was missing?"
  reference_answer: "Escaping"
  options:
  - text: "Escaping"
    correct: true
  - text: "A title"
    note: "The title is not a check."
  difficulty: 2
- key: elsewhere
  concept: injection
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new page includes comments as typed. How many script comments run?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: injection
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A page shows user content. What do you look for first?"
  reference_answer: "Whether it was escaped"
  options:
  - text: "Whether it was escaped"
    correct: true
  - text: "The page length"
    note: "Length is not escaping."
  difficulty: 2
- key: recall
  concept: injection
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Escape content that would run as code in the browser."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Cross-site scripting {#prediction}
<!-- locator: Cross-site scripting -->
<!-- concept: injection -->
<!-- short -->

An AI says a page can safely include whatever the user typed. What is the move?

### Try it
An AI says a page can safely include whatever the user typed. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: injection -->
<!-- short -->

Escape or reject content that would run as code in the browser.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: injection -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
Escaped content is shown, not run.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Cross-site scripting {#read}
<!-- locator: Full text -->

**An AI says a page can safely include whatever the user typed. What is the move?** Escape or reject content that would run as code in the browser.

1. Take the comment as data
2. Escape anything that would run as code
3. Place the escaped comment in the page
4. Check that the comment does not run

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can this comment run as code?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
