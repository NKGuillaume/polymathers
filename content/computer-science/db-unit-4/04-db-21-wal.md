---
slug: db-21-wal
title: The write-ahead log
objectives:
- What is written first?
- What does a crash replay?
concepts:
- db-wal
exercises:
- key: trace
  concept: db-wal
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Write the log
  - Then the data
  - Replay the log after a crash
  reference_answer: Write the log → Then the data → Replay the log after a crash
  difficulty: 2
- key: measure
  concept: db-wal
  kind: check
  dimension: application
  format: numeric
  prompt: "A write reached the log and the crash hit before the data. Can it be replayed? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The log has it."
  difficulty: 2
- key: repair
  concept: db-wal
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The log is replayed"
  difficulty: 2
  format: fix
  lines:
  - "A crash loses committed writes"
  - "The log is replayed"
  - The rule still needs a check
  wrong: 0
  fix: "The log is replayed"
  decoys:
  - "The data is written first"
  replies:
  - piece: "The data is written first"
    note: "An AI says a crash loses committed writes. Which step fails?"
- key: decision
  concept: db-wal
  kind: check
  dimension: application
  prompt: "What is written first?"
  reference_answer: "the log"
  difficulty: 2
  format: blanks
  text: "The answer is {{the log}}."
  decoys:
  - "the data"
  replies:
  - piece: "the data"
    note: "An AI says a crash loses committed writes. Which step fails?"
- key: new-case
  concept: db-wal
  kind: check
  dimension: application
  format: numeric
  prompt: "A write never reached the log. Can it be replayed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No log, no replay."
  difficulty: 2
- key: another-trace
  concept: db-wal
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A ticket sale committed and the server crashed. Is the sale in the log?"
  reference_answer: "Yes"
  difficulty: 2
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "An AI says a crash loses committed writes. Which step fails?"
- key: another-measure
  concept: db-wal
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A write reached the log and the crash hit before the data. Can it be replayed? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The log has it."
  difficulty: 2
- key: another-repair
  concept: db-wal
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A write never reached the log. Can it be replayed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No log, no replay."
  difficulty: 2
- key: another-decision
  concept: db-wal
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A write never reached the log. Can it be replayed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No log, no replay."
  difficulty: 2
- key: another-new-case
  concept: db-wal
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A write never reached the log. Can it be replayed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No log, no replay."
  difficulty: 2
- key: count
  concept: db-wal
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Reached the log. Replayable? 1 for yes."
  reference_answer: "The log has it."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: db-wal
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which survives a crash?"
  reference_answer: "The log is the record."
  difficulty: 2
  format: choice
  options:
  - text: "A write that reached the log"
    correct: true
  - text: "A write that did not"
    note: "The log is the record."
- key: elsewhere
  concept: db-wal
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A write never reached the log. Can it be replayed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No log, no replay."
  difficulty: 2
- key: first
  concept: db-wal
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The data pages are half-written and the log is whole. What do you do?"
  reference_answer: "The log rebuilds the data."
  difficulty: 2
  format: choice
  options:
  - text: "Replay the log"
    correct: true
  - text: "Start empty"
    note: "The log rebuilds the data."
- key: sequence
  concept: db-wal
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write the log
  - Then the data
  - Replay the log after a crash
  reference_answer: Write the log → Then the data → Replay the log after a crash
  difficulty: 2
  stage: apply
---

## The write-ahead log {#prediction}
<!-- locator: The write-ahead log -->
<!-- concept: db-wal -->
<!-- short -->

An AI says a crash loses the last writes. What was written first?

### Try it
An AI says a crash loses the last writes. What was written first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-wal -->
<!-- short -->

The log is written before the data, so a crash can be replayed. The last committed writes survive.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-wal -->
<!-- short -->

**An AI says a crash loses committed writes. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Log first. Replay after a crash.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What is lost: a committed write, or one that never reached the log?

## The write-ahead log {#read}
<!-- locator: Full text -->

**An AI says a crash loses the last writes. What was written first?** The log is written before the data, so a crash can be replayed. The last committed writes survive.

1. Write the log
2. Then the data
3. Replay the log after a crash

**A write reached the log and the crash hit before the data. Can it be replayed? Answer 1 for yes.** The log has it.

Log first. Replay after a crash.

**What is written first?** the log

### Compare the outcomes
Lost committed writes assumed the data was the record. The log is.

**Watch for this mistake.** An AI says a crash loses committed writes. Which step fails?

**Think back.** What is lost: a committed write, or one that never reached the log?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
