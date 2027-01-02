---
slug: db-16-plans
title: Reading a query plan
objectives:
- What is a plan?
- Which line is the slow one?
concepts:
- db-plan
exercises:
- key: trace
  concept: db-plan
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the plan
  - Find the line that reads the most
  - Fix that line
  reference_answer: Read the plan → Find the line that reads the most → Fix that line
  difficulty: 2
- key: measure
  concept: db-plan
  kind: check
  dimension: application
  format: numeric
  prompt: "A plan shows a scan of 10000 rows. Is that the slow line? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The big read."
  difficulty: 2
- key: repair
  concept: db-plan
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Read the plan"
  difficulty: 2
  format: fix
  lines:
  - "A slow query needs a faster server"
  - "Read the plan"
  - The rule still needs a check
  wrong: 0
  fix: "Read the plan"
  decoys:
  - "A scan of 10 rows is the problem"
  replies:
  - piece: "A scan of 10 rows is the problem"
    note: "An AI buys a faster server. Which step fails?"
- key: decision
  concept: db-plan
  kind: check
  dimension: application
  prompt: "What is a plan?"
  reference_answer: "how the database runs the query"
  difficulty: 2
  format: blanks
  text: "The answer is {{how the database runs the query}}."
  decoys:
  - "the result"
  replies:
  - piece: "the result"
    note: "An AI buys a faster server. Which step fails?"
- key: new-case
  concept: db-plan
  kind: check
  dimension: application
  format: numeric
  prompt: "A plan shows an index lookup of 1 row. Is that the slow line? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "One row is cheap."
  difficulty: 2
- key: another-trace
  concept: db-plan
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A shop's search scans the whole catalog. What does the plan say?"
  reference_answer: "A full scan"
  difficulty: 2
  options:
  - text: "A full scan"
    correct: true
  - text: "An index lookup"
    note: "An AI buys a faster server. Which step fails?"
- key: another-measure
  concept: db-plan
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A plan shows a scan of 10000 rows. Is that the slow line? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The big read."
  difficulty: 2
- key: another-repair
  concept: db-plan
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A plan shows an index lookup of 1 row. Is that the slow line? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "One row is cheap."
  difficulty: 2
- key: another-decision
  concept: db-plan
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A plan shows an index lookup of 1 row. Is that the slow line? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "One row is cheap."
  difficulty: 2
- key: another-new-case
  concept: db-plan
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A plan shows an index lookup of 1 row. Is that the slow line? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "One row is cheap."
  difficulty: 2
- key: count
  concept: db-plan
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Scan of 10000. Slow line? 1 for yes."
  reference_answer: "The big read."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: db-plan
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which line would you fix?"
  reference_answer: "The big read is the cost."
  difficulty: 2
  format: choice
  options:
  - text: "A scan of the whole table"
    correct: true
  - text: "An index lookup of one row"
    note: "The big read is the cost."
- key: elsewhere
  concept: db-plan
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A plan shows an index lookup of 1 row. Is that the slow line? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "One row is cheap."
  difficulty: 2
- key: first
  concept: db-plan
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The plan uses an index and is still slow. What else could the plan show?"
  reference_answer: "The plan has more than one line."
  difficulty: 2
  format: choice
  options:
  - text: "A big sort, or a bad join"
    correct: true
  - text: "Nothing"
    note: "The plan has more than one line."
- key: sequence
  concept: db-plan
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the plan
  - Find the line that reads the most
  - Fix that line
  reference_answer: Read the plan → Find the line that reads the most → Fix that line
  difficulty: 2
  stage: apply
---

## Reading a query plan {#prediction}
<!-- locator: Reading a query plan -->
<!-- concept: db-plan -->
<!-- short -->

An AI says a slow query needs a faster server. What should you read first?

### Try it
An AI says a slow query needs a faster server. What should you read first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-plan -->
<!-- short -->

A plan is the database's choice of how to run a query. The slow line is the one that reads the most.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-plan -->
<!-- short -->

**An AI buys a faster server. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Read the plan. The slow line is the cause.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What does a full scan of a big table say?

## Reading a query plan {#read}
<!-- locator: Full text -->

**An AI says a slow query needs a faster server. What should you read first?** A plan is the database's choice of how to run a query. The slow line is the one that reads the most.

1. Read the plan
2. Find the line that reads the most
3. Fix that line

**A plan shows a scan of 10000 rows. Is that the slow line? Answer 1 for yes.** The big read.

Read the plan. The slow line is the cause.

**What is a plan?** how the database runs the query

### Compare the outcomes
A faster server guessed. The plan says where the time goes.

**Watch for this mistake.** An AI buys a faster server. Which step fails?

**Think back.** What does a full scan of a big table say?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
