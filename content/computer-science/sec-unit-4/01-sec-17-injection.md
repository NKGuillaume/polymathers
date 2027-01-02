---
slug: sec-17-injection
title: Injection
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
  prompt: Build the steps for handling a search term.
  items:
  - Take the search term as data
  - Keep it out of the command text
  - Pass it as a separate value
  - Check that the term cannot change the command
  reference_answer: Take the search term as data → Keep it out of the command text → Pass it as a separate value → Check that the term cannot change the command
  difficulty: 2
  decoys:
  - Place the term into the command text
  replies:
  - piece: Place the term into the command text
    note: Then the attacker writes the command.
- key: measure
  concept: injection
  kind: check
  dimension: application
  format: numeric
  prompt: "User input is placed into a SQL query. How many of those queries can the attacker change?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: repair
  concept: injection
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "User input is just data, so it can go in the command"
  - "Treat input as data, not as instructions"
  - The rule still needs a test
  wrong: 0
  fix: "Treat input as data, not as instructions"
  decoys:
  - "Escape only quotes"
  replies:
  - piece: "Escape only quotes"
    note: Escaping is easy to get wrong. Separate the value.
  reference_answer: "Treat input as data, not as instructions"
  difficulty: 2
- key: decision
  concept: injection
  kind: check
  dimension: application
  format: blanks
  prompt: "What should user input never become?"
  reference_answer: "part of the command"
  difficulty: 2
  text: "User input should never become {{part of the command}}."
  decoys:
  - "a separate value"
  replies:
  - piece: "a separate value"
    note: A separate value is the safe move.
- key: new-case
  concept: injection
  kind: check
  dimension: application
  format: numeric
  prompt: "A second field is placed into a shell command. How many of those commands can the attacker change?"
  answer: 1
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: another-trace
  concept: injection
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A search term contains a quote and a drop command. What can the attacker do?"
  reference_answer: "Write the command"
  difficulty: 2
  options:
  - text: "Write the command"
    correct: true
  - text: "Only fill a form"
    note: "The term became instructions."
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
  prompt: "User input became a command. What was treated as instructions?"
  reference_answer: "The input"
  options:
  - text: "The input"
    correct: true
  - text: "The page title"
    note: "The title was not the input."
  difficulty: 2
- key: elsewhere
  concept: injection
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new path puts input into a command. How many of those commands stay unchanged?"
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
  prompt: "A query did something unexpected. What do you look for first?"
  reference_answer: "Whether input became part of the command"
  options:
  - text: "Whether input became part of the command"
    correct: true
  - text: "The query length"
    note: "Length is not the problem."
  difficulty: 2
- key: recall
  concept: injection
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Treat input as data, not as instructions."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Injection {#prediction}
<!-- locator: Injection -->
<!-- concept: injection -->
<!-- short -->

An AI says user input is just data. What is the move?

### Try it
An AI says user input is just data. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: injection -->
<!-- short -->

Treat input as data, not as instructions, or the attacker writes the command.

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
If input is part of the command, the attacker writes the command.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Injection {#read}
<!-- locator: Full text -->

**An AI says user input is just data. What is the move?** Treat input as data, not as instructions, or the attacker writes the command.

1. Take the search term as data
2. Keep it out of the command text
3. Pass it as a separate value
4. Check that the term cannot change the command

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can this input change what the command does?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
