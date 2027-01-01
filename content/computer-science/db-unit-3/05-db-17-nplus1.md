---
slug: db-17-nplus1
title: The N+1 problem
objectives:
- How many trips?
- What would one trip do?
concepts:
- db-nplus1
exercises:
- key: trace
  concept: db-nplus1
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Query the list
  - Query once per row
  - That is N+1
  reference_answer: Query the list → Query once per row → That is N+1
  difficulty: 2
- key: measure
  concept: db-nplus1
  kind: check
  dimension: application
  format: numeric
  prompt: "1000 learners, one query each after the list. How many trips?"
  answer: 1001
  tolerance: 0
  reference_answer: "1 plus 1000."
  difficulty: 2
- key: repair
  concept: db-nplus1
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "One per row is N+1"
  difficulty: 2
  format: fix
  lines:
  - "A list takes one query"
  - "One per row is N+1"
  - The rule still needs a check
  wrong: 0
  fix: "One per row is N+1"
  decoys:
  - "A join makes more trips"
  replies:
  - piece: "A join makes more trips"
    note: "An AI says one query. Which step fails?"
- key: decision
  concept: db-nplus1
  kind: check
  dimension: application
  prompt: "What would one trip be?"
  reference_answer: "a join"
  difficulty: 2
  format: blanks
  text: "The answer is {{a join}}."
  decoys:
  - "one query per row"
  replies:
  - piece: "one query per row"
    note: "An AI says one query. Which step fails?"
- key: new-case
  concept: db-nplus1
  kind: check
  dimension: application
  format: numeric
  prompt: "10 rows, N+1. How many trips?"
  answer: 11
  tolerance: 0
  reference_answer: "1 plus 10."
  difficulty: 2
- key: another-trace
  concept: db-nplus1
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A dashboard shows 1000 learners and makes 1001 trips. What is the extra 1000?"
  reference_answer: "One per learner"
  difficulty: 2
  options:
  - text: "One per learner"
    correct: true
  - text: "The list"
    note: "An AI says one query. Which step fails?"
- key: another-measure
  concept: db-nplus1
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 1000 learners, one query each after the list. How many trips?"
  answer: 1001
  tolerance: 0
  reference_answer: "1 plus 1000."
  difficulty: 2
- key: another-repair
  concept: db-nplus1
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. 10 rows, N+1. How many trips?"
  answer: 11
  tolerance: 0
  reference_answer: "1 plus 10."
  difficulty: 2
- key: another-decision
  concept: db-nplus1
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. 10 rows, N+1. How many trips?"
  answer: 11
  tolerance: 0
  reference_answer: "1 plus 10."
  difficulty: 2
- key: another-new-case
  concept: db-nplus1
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "10 rows, N+1. How many trips?"
  answer: 11
  tolerance: 0
  reference_answer: "1 plus 10."
  difficulty: 2
- key: count
  concept: db-nplus1
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Trips for 1000 with N+1?"
  reference_answer: "1 plus 1000."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1001}}"
- key: reason
  concept: db-nplus1
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is one trip?"
  reference_answer: "The join is the fix."
  difficulty: 2
  format: choice
  options:
  - text: "A join that brings the rows"
    correct: true
  - text: "One query per row"
    note: "The join is the fix."
- key: elsewhere
  concept: db-nplus1
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 10 rows, N+1. How many trips?"
  answer: 11
  tolerance: 0
  reference_answer: "1 plus 10."
  difficulty: 2
- key: first
  concept: db-nplus1
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You have 50 teams and query each team's players separately. How many trips?"
  reference_answer: "1 plus 50."
  difficulty: 2
  format: choice
  options:
  - text: "51"
    correct: true
  - text: "1"
    note: "1 plus 50."
- key: sequence
  concept: db-nplus1
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Query the list
  - Query once per row
  - That is N+1
  reference_answer: Query the list → Query once per row → That is N+1
  difficulty: 2
  stage: apply
---

## The N+1 problem {#prediction}
<!-- locator: The N+1 problem -->
<!-- concept: db-nplus1 -->
<!-- short -->

An AI says a list of 1000 learners takes one query. The dashboard makes 1001. What happened?

### Try it
An AI says a list of 1000 learners takes one query. The dashboard makes 1001. What happened?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-nplus1 -->
<!-- short -->

One query for the list, then one per row, is N+1 trips. One query with a join would be one trip.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-nplus1 -->
<!-- short -->

**An AI says one query. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
1 plus N. A join makes it one.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
1000 learners. How many trips is N+1?

## The N+1 problem {#read}
<!-- locator: Full text -->

**An AI says a list of 1000 learners takes one query. The dashboard makes 1001. What happened?** One query for the list, then one per row, is N+1 trips. One query with a join would be one trip.

1. Query the list
2. Query once per row
3. That is N+1

**1000 learners, one query each after the list. How many trips?** 1 plus 1000.

1 plus N. A join makes it one.

**What would one trip be?** a join

### Compare the outcomes
One query was the list. The thousand after it were the N.

**Watch for this mistake.** An AI says one query. Which step fails?

**Think back.** 1000 learners. How many trips is N+1?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
