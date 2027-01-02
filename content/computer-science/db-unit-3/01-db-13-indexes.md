---
slug: db-13-indexes
title: Indexes
objectives:
- What does an index skip?
- What does it cost?
concepts:
- db-index
exercises:
- key: trace
  concept: db-index
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Build a sorted side list
  - Look up in it
  - Read only the matching rows
  reference_answer: Build a sorted side list → Look up in it → Read only the matching rows
  difficulty: 2
- key: measure
  concept: db-index
  kind: check
  dimension: application
  format: numeric
  prompt: "A table of 1000, an index finds 1. How many rows do you read?"
  answer: 1
  tolerance: 0
  reference_answer: "The match."
  difficulty: 2
- key: repair
  concept: db-index
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "An index skips the table"
  difficulty: 2
  format: fix
  lines:
  - "Every lookup reads the table"
  - "An index skips the table"
  - The rule still needs a check
  wrong: 0
  fix: "An index skips the table"
  decoys:
  - "An index is free"
  replies:
  - piece: "An index is free"
    note: "An AI says every lookup reads the table. Which step fails?"
- key: decision
  concept: db-index
  kind: check
  dimension: application
  prompt: "What does an index cost?"
  reference_answer: "space and slower writes"
  difficulty: 2
  format: blanks
  text: "The answer is {{space and slower writes}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says every lookup reads the table. Which step fails?"
- key: new-case
  concept: db-index
  kind: check
  dimension: application
  format: numeric
  prompt: "No index, looking for 1 of 1000. How many rows might you read?"
  answer: 1000
  tolerance: 0
  reference_answer: "The whole table."
  difficulty: 2
- key: another-trace
  concept: db-index
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A shop looks up records by title. What would an index on title skip?"
  reference_answer: "Reading every record"
  difficulty: 2
  options:
  - text: "Reading every record"
    correct: true
  - text: "Nothing"
    note: "An AI says every lookup reads the table. Which step fails?"
- key: another-measure
  concept: db-index
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A table of 1000, an index finds 1. How many rows do you read?"
  answer: 1
  tolerance: 0
  reference_answer: "The match."
  difficulty: 2
- key: another-repair
  concept: db-index
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. No index, looking for 1 of 1000. How many rows might you read?"
  answer: 1000
  tolerance: 0
  reference_answer: "The whole table."
  difficulty: 2
- key: another-decision
  concept: db-index
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. No index, looking for 1 of 1000. How many rows might you read?"
  answer: 1000
  tolerance: 0
  reference_answer: "The whole table."
  difficulty: 2
- key: another-new-case
  concept: db-index
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "No index, looking for 1 of 1000. How many rows might you read?"
  answer: 1000
  tolerance: 0
  reference_answer: "The whole table."
  difficulty: 2
- key: count
  concept: db-index
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Rows read with an index that finds 1?"
  reference_answer: "The match."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: db-index
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which lookup does an email index help?"
  reference_answer: "The index is on email."
  difficulty: 2
  format: choice
  options:
  - text: "Find by email"
    correct: true
  - text: "Find by birthday"
    note: "The index is on email."
- key: elsewhere
  concept: db-index
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. No index, looking for 1 of 1000. How many rows might you read?"
  answer: 1000
  tolerance: 0
  reference_answer: "The whole table."
  difficulty: 2
- key: first
  concept: db-index
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You add an index. Inserts get slower. What did you pay?"
  reference_answer: "The side list must be updated."
  difficulty: 2
  format: choice
  options:
  - text: "Write cost"
    correct: true
  - text: "Nothing"
    note: "The side list must be updated."
- key: sequence
  concept: db-index
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Build a sorted side list
  - Look up in it
  - Read only the matching rows
  reference_answer: Build a sorted side list → Look up in it → Read only the matching rows
  difficulty: 2
  stage: apply
---

## Indexes {#prediction}
<!-- locator: Indexes -->
<!-- concept: db-index -->
<!-- short -->

An AI says every lookup reads the whole table. What skips that?

### Try it
An AI says every lookup reads the whole table. What skips that?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-index -->
<!-- short -->

An index is a sorted side list that finds rows without reading the whole table. It costs space and slows writes.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-index -->
<!-- short -->

**An AI says every lookup reads the table. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A side list. Reads skip the table. Writes pay.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which lookup would an index on email help?

## Indexes {#read}
<!-- locator: Full text -->

**An AI says every lookup reads the whole table. What skips that?** An index is a sorted side list that finds rows without reading the whole table. It costs space and slows writes.

1. Build a sorted side list
2. Look up in it
3. Read only the matching rows

**A table of 1000, an index finds 1. How many rows do you read?** The match.

A side list. Reads skip the table. Writes pay.

**What does an index cost?** space and slower writes

### Compare the outcomes
Whole table was the no-index path. The side list is the skip.

**Watch for this mistake.** An AI says every lookup reads the table. Which step fails?

**Think back.** Which lookup would an index on email help?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
