---
slug: ct-08-dilemma
title: False choices
objectives:
- Either ban phones or let them interrupt every lesson. What is missing?
concepts:
- ct-dilemma
exercises:
- key: ct-recall
  concept: ct-dilemma
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Vote count zero or positive” belong?
  typed: false
  text: Choose {{Two exhaustive outcomes}}.
  decoys:
  - Other options exist
  reference_answer: “Vote count zero or positive” belongs under “Two exhaustive outcomes”. A false choice hides
    a feasible alternative. Check constraints before objecting. Some questions really do have only two possible
    outcomes.
  difficulty: 2
- key: ct-apply
  concept: ct-dilemma
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Work full time or never work”.
  typed: false
  text: Choose {{Other options exist}}.
  decoys:
  - Two exhaustive outcomes
  reference_answer: “Work full time or never work” belongs under “Other options exist”. A false choice hides a feasible
    alternative. Check constraints before objecting. Some questions really do have only two possible outcomes.
  difficulty: 1
- key: ct-groups
  concept: ct-dilemma
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Two exhaustive outcomes:
    - Integer even or odd
    Other options exist:
    - Buy new or own nothing
  reference_answer: “Integer even or odd” belongs under “Two exhaustive outcomes”. “Buy new or own nothing” belongs
    under “Other options exist”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-dilemma
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - A team could release now or cancel forever.
  - Those are the only choices.
  wrong: 1
  fix: A pilot could be tried.
  decoys:
  - A pilot always succeeds.
  replies:
  - piece: A pilot always succeeds.
    note: A smaller release is a third option when the scope can change.
  reference_answer: A smaller release is a third option when the scope can change.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-dilemma
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - We must build a garage or lose all customers.
  - Parking fills up by noon.
  - The mall also owns an empty lot nearby.
  wrong: 0
  fix: Using the nearby lot is another option.
  decoys:
  - Only a garage could increase parking.
  reference_answer: An available lot creates a third possibility worth evaluating.
  replies:
  - piece: Only a garage could increase parking.
    note: An available lot creates a third possibility worth evaluating.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-dilemma
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - We must walk or stay home.
  - A bus also connects the two stops.
  wrong: 0
  fix: We could also ride.
  decoys:
  - Walking is the only way.
  reference_answer: An available third route defeats the forced choice.
  replies:
  - piece: Walking is the only way.
    note: An available third route defeats the forced choice.
  stage: apply
- key: ct-contrast
  concept: ct-dilemma
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Which fact rules out postponing a vote?
  options:
  - text: A binding deadline today
    correct: true
  - text: A preference for speed
    note: A real constraint can remove an otherwise feasible option.
  reference_answer: A real constraint can remove an otherwise feasible option.
  difficulty: 3
- key: ct-transfer
  concept: ct-dilemma
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A manager says hire ten people or do nothing. Which evidence tests a middle option?
  options:
  - text: Workload covered by two temporary staff
    correct: true
  - text: The cost of ten permanent hires
    note: A partial solution challenges the claimed choice directly.
  reference_answer: A partial solution challenges the claimed choice directly.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-dilemma -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## False choices {#idea}
<!-- locator: Rule -->
<!-- short -->

A false choice hides a feasible alternative. Check constraints before objecting. Some questions really do have only two possible outcomes.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
A smaller release is a third option when the scope can change.

## False choices {#read}
<!-- locator: Full text -->

**Either ban phones or let them interrupt every lesson. What is missing?** A silent mode rule.

A false choice hides a feasible alternative. Check constraints before objecting. Some questions really do have only two possible outcomes.

- Unrestricted → Alerts sound → Interruptions
- Silent mode → Messages wait → Middle option
- Ban → No devices → Less access

**What can we conclude?** A team could release now or cancel forever. A pilot could be tried. A smaller release is a third option when the scope can change.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fallacies](https://plato.stanford.edu/entries/fallacies/)
