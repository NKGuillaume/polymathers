---
slug: db-15-multicol
title: Multi-column indexes
objectives:
- Which column order helps?
- Which filter cannot use it?
concepts:
- db-multicol
exercises:
- key: trace
  concept: db-multicol
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the index order
  - Match from the left
  - A later column alone cannot
  reference_answer: Read the index order → Match from the left → A later column alone cannot
  difficulty: 2
- key: measure
  concept: db-multicol
  kind: check
  dimension: application
  format: numeric
  prompt: "Index on (team, name). Filter on team. Can it use the index? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Team is the left column."
  difficulty: 2
- key: repair
  concept: db-multicol
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Only from the left"
  difficulty: 2
  format: fix
  lines:
  - "Any column helps"
  - "Only from the left"
  - The rule still needs a check
  wrong: 0
  fix: "Only from the left"
  decoys:
  - "Name alone uses (team, name)"
  replies:
  - piece: "Name alone uses (team, name)"
    note: "An AI says any column in the index helps. Which step fails?"
- key: decision
  concept: db-multicol
  kind: check
  dimension: application
  prompt: "Which filter can use (team, name)?"
  reference_answer: "team, or team and name"
  difficulty: 2
  format: blanks
  text: "The answer is {{team, or team and name}}."
  decoys:
  - "name alone"
  replies:
  - piece: "name alone"
    note: "An AI says any column in the index helps. Which step fails?"
- key: new-case
  concept: db-multicol
  kind: check
  dimension: application
  format: numeric
  prompt: "Filter on name alone. Can it use (team, name)? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Name is not the left column."
  difficulty: 2
- key: another-trace
  concept: db-multicol
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A shop indexes (artist, title). A search is by title only. Does the index help?"
  reference_answer: "No"
  difficulty: 2
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "An AI says any column in the index helps. Which step fails?"
- key: another-measure
  concept: db-multicol
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Index on (team, name). Filter on team. Can it use the index? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Team is the left column."
  difficulty: 2
- key: another-repair
  concept: db-multicol
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Filter on name alone. Can it use (team, name)? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Name is not the left column."
  difficulty: 2
- key: another-decision
  concept: db-multicol
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Filter on name alone. Can it use (team, name)? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Name is not the left column."
  difficulty: 2
- key: another-new-case
  concept: db-multicol
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Filter on name alone. Can it use (team, name)? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Name is not the left column."
  difficulty: 2
- key: count
  concept: db-multicol
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Filter on team. Uses (team, name)? 1 for yes."
  reference_answer: "Team is the left column."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: db-multicol
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which filter uses (artist, title)?"
  reference_answer: "From the left."
  difficulty: 2
  format: choice
  options:
  - text: "Artist, or artist and title"
    correct: true
  - text: "Title alone"
    note: "From the left."
- key: elsewhere
  concept: db-multicol
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Filter on name alone. Can it use (team, name)? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Name is not the left column."
  difficulty: 2
- key: first
  concept: db-multicol
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You filter by title then artist. Which index order matches?"
  reference_answer: "Left column first."
  difficulty: 2
  format: choice
  options:
  - text: "(title, artist)"
    correct: true
  - text: "(artist, title)"
    note: "Left column first."
- key: sequence
  concept: db-multicol
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the index order
  - Match from the left
  - A later column alone cannot
  reference_answer: Read the index order → Match from the left → A later column alone cannot
  difficulty: 2
  stage: apply
---

## Multi-column indexes {#prediction}
<!-- locator: Multi-column indexes -->
<!-- concept: db-multicol -->
<!-- short -->

An AI says an index on (team, name) helps a filter on name alone. Does it?

### Try it
An AI says an index on (team, name) helps a filter on name alone. Does it?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-multicol -->
<!-- short -->

A multi-column index helps a query that filters the columns in order, from the left. Name alone skips the left column.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-multicol -->
<!-- short -->

**An AI says any column in the index helps. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
From the left. Name alone cannot use (team, name).

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which filter can use (team, name)?

## Multi-column indexes {#read}
<!-- locator: Full text -->

**An AI says an index on (team, name) helps a filter on name alone. Does it?** A multi-column index helps a query that filters the columns in order, from the left. Name alone skips the left column.

1. Read the index order
2. Match from the left
3. A later column alone cannot

**Index on (team, name). Filter on team. Can it use the index? Answer 1 for yes.** Team is the left column.

From the left. Name alone cannot use (team, name).

**Which filter can use (team, name)?** team, or team and name

### Compare the outcomes
Any column was wrong. The left column is the one that counts.

**Watch for this mistake.** An AI says any column in the index helps. Which step fails?

**Think back.** Which filter can use (team, name)?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
