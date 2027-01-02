---
slug: db-19-lost-updates
title: Lost updates and dirty reads
objectives:
- Which write vanishes?
- Which read sees an undone write?
concepts:
- db-isolation
exercises:
- key: trace
  concept: db-isolation
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Both read the old value
  - Both write
  - One write overwrites the other
  reference_answer: Both read the old value → Both write → One write overwrites the other
  difficulty: 2
- key: measure
  concept: db-isolation
  kind: check
  dimension: application
  format: numeric
  prompt: "Two devices both read 2 lessons and both write 3. What is stored?"
  answer: 3
  tolerance: 0
  reference_answer: "One update vanished."
  difficulty: 2
- key: repair
  concept: db-isolation
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "One write can vanish"
  difficulty: 2
  format: fix
  lines:
  - "Both saves land"
  - "One write can vanish"
  - The rule still needs a check
  wrong: 0
  fix: "One write can vanish"
  decoys:
  - "A dirty read sees a committed write"
  replies:
  - piece: "A dirty read sees a committed write"
    note: "An AI says both save. Which step fails?"
- key: decision
  concept: db-isolation
  kind: check
  dimension: application
  prompt: "What is a lost update?"
  reference_answer: "a write that vanishes"
  difficulty: 2
  format: blanks
  text: "The answer is {{a write that vanishes}}."
  decoys:
  - "a slow write"
  replies:
  - piece: "a slow write"
    note: "An AI says both save. Which step fails?"
- key: new-case
  concept: db-isolation
  kind: check
  dimension: application
  format: numeric
  prompt: "A write is undone and another transaction read it. Was that read dirty? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It saw an undone write."
  difficulty: 2
- key: another-trace
  concept: db-isolation
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A learner finishes two lessons on two devices and one update vanishes. What was lost?"
  reference_answer: "One write"
  difficulty: 2
  options:
  - text: "One write"
    correct: true
  - text: "Nothing"
    note: "An AI says both save. Which step fails?"
- key: another-measure
  concept: db-isolation
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two devices both read 2 lessons and both write 3. What is stored?"
  answer: 3
  tolerance: 0
  reference_answer: "One update vanished."
  difficulty: 2
- key: another-repair
  concept: db-isolation
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A write is undone and another transaction read it. Was that read dirty? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It saw an undone write."
  difficulty: 2
- key: another-decision
  concept: db-isolation
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A write is undone and another transaction read it. Was that read dirty? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It saw an undone write."
  difficulty: 2
- key: another-new-case
  concept: db-isolation
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A write is undone and another transaction read it. Was that read dirty? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It saw an undone write."
  difficulty: 2
- key: count
  concept: db-isolation
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Stored after both write 3 from 2?"
  reference_answer: "One update vanished."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: db-isolation
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which sees an undone write?"
  reference_answer: "Undone means it should not have been seen."
  difficulty: 2
  format: choice
  options:
  - text: "A dirty read"
    correct: true
  - text: "A read after commit"
    note: "Undone means it should not have been seen."
- key: elsewhere
  concept: db-isolation
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A write is undone and another transaction read it. Was that read dirty? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It saw an undone write."
  difficulty: 2
- key: first
  concept: db-isolation
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Two clerks sell the last seat. Both read 1 and both write 0. What is stored?"
  reference_answer: "One sale vanished."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "minus 1"
    note: "One sale vanished."
- key: sequence
  concept: db-isolation
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Both read the old value
  - Both write
  - One write overwrites the other
  reference_answer: Both read the old value → Both write → One write overwrites the other
  difficulty: 2
  stage: apply
---

## Lost updates and dirty reads {#prediction}
<!-- locator: Lost updates and dirty reads -->
<!-- concept: db-isolation -->
<!-- short -->

An AI says two devices finishing two lessons both save. When does one vanish?

### Try it
An AI says two devices finishing two lessons both save. When does one vanish?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-isolation -->
<!-- short -->

A lost update is two writes where one vanishes. A dirty read sees a write that was undone.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-isolation -->
<!-- short -->

**An AI says both save. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
One write wins, one vanishes. A dirty read sees what was rolled back.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would stop the lost update?

## Lost updates and dirty reads {#read}
<!-- locator: Full text -->

**An AI says two devices finishing two lessons both save. When does one vanish?** A lost update is two writes where one vanishes. A dirty read sees a write that was undone.

1. Both read the old value
2. Both write
3. One write overwrites the other

**Two devices both read 2 lessons and both write 3. What is stored?** One update vanished.

One write wins, one vanishes. A dirty read sees what was rolled back.

**What is a lost update?** a write that vanishes

### Compare the outcomes
Both save assumed an order. With none, one write vanishes.

**Watch for this mistake.** An AI says both save. Which step fails?

**Think back.** What would stop the lost update?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
