---
slug: db-20-isolation
title: Isolation levels
objectives:
- What does a level allow?
- What does a stricter level cost?
concepts:
- db-levels
exercises:
- key: trace
  concept: db-levels
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the problems you will accept
  - Pick the level
  - Pay the waits
  reference_answer: Name the problems you will accept → Pick the level → Pay the waits
  difficulty: 2
- key: measure
  concept: db-levels
  kind: check
  dimension: application
  format: numeric
  prompt: "A level that forbids dirty reads. Does it allow them? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Forbid means no."
  difficulty: 2
- key: repair
  concept: db-levels
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Stricter means more waiting"
  difficulty: 2
  format: fix
  lines:
  - "Strictest is free"
  - "Stricter means more waiting"
  - The rule still needs a check
  wrong: 0
  fix: "Stricter means more waiting"
  decoys:
  - "A level is a performance setting"
  replies:
  - piece: "A level is a performance setting"
    note: "An AI says strictest is free. Which step fails?"
- key: decision
  concept: db-levels
  kind: check
  dimension: application
  prompt: "What does a stricter level cost?"
  reference_answer: "more waiting"
  difficulty: 2
  format: blanks
  text: "The answer is {{more waiting}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says strictest is free. Which step fails?"
- key: new-case
  concept: db-levels
  kind: check
  dimension: application
  format: numeric
  prompt: "A level that allows lost updates. Can one write vanish? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Allowed means it can."
  difficulty: 2
- key: another-trace
  concept: db-levels
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Concert tickets must not be sold twice. Which level do you want?"
  reference_answer: "One that forbids lost updates"
  difficulty: 2
  options:
  - text: "One that forbids lost updates"
    correct: true
  - text: "The loosest"
    note: "An AI says strictest is free. Which step fails?"
- key: another-measure
  concept: db-levels
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A level that forbids dirty reads. Does it allow them? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Forbid means no."
  difficulty: 2
- key: another-repair
  concept: db-levels
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A level that allows lost updates. Can one write vanish? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Allowed means it can."
  difficulty: 2
- key: another-decision
  concept: db-levels
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A level that allows lost updates. Can one write vanish? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Allowed means it can."
  difficulty: 2
- key: another-new-case
  concept: db-levels
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A level that allows lost updates. Can one write vanish? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Allowed means it can."
  difficulty: 2
- key: count
  concept: db-levels
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Forbid dirty reads. Allowed? 0 for no."
  reference_answer: "Forbid means no."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: db-levels
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which costs more waiting?"
  reference_answer: "Stricter waits more."
  difficulty: 2
  format: choice
  options:
  - text: "A stricter level"
    correct: true
  - text: "The loosest"
    note: "Stricter waits more."
- key: elsewhere
  concept: db-levels
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A level that allows lost updates. Can one write vanish? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Allowed means it can."
  difficulty: 2
- key: first
  concept: db-levels
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You allow dirty reads to go faster. What can a reader see?"
  reference_answer: "That is the trade."
  difficulty: 2
  format: choice
  options:
  - text: "A write that gets undone"
    correct: true
  - text: "Only committed writes"
    note: "That is the trade."
- key: sequence
  concept: db-levels
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the problems you will accept
  - Pick the level
  - Pay the waits
  reference_answer: Name the problems you will accept → Pick the level → Pay the waits
  difficulty: 2
  stage: apply
---

## Isolation levels {#prediction}
<!-- locator: Isolation levels -->
<!-- concept: db-levels -->
<!-- short -->

An AI says the strictest level is always right. What does it cost?

### Try it
An AI says the strictest level is always right. What does it cost?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-levels -->
<!-- short -->

A level says which problems a transaction is willing to see. Stricter means fewer problems and more waiting.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-levels -->
<!-- short -->

**An AI says strictest is free. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Fewer problems, more waiting. Strictest is not free.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which level lets a dirty read, and which forbids it?

## Isolation levels {#read}
<!-- locator: Full text -->

**An AI says the strictest level is always right. What does it cost?** A level says which problems a transaction is willing to see. Stricter means fewer problems and more waiting.

1. Name the problems you will accept
2. Pick the level
3. Pay the waits

**A level that forbids dirty reads. Does it allow them? Answer 0 for no.** Forbid means no.

Fewer problems, more waiting. Strictest is not free.

**What does a stricter level cost?** more waiting

### Compare the outcomes
Always strictest ignored the waits. The level is the trade.

**Watch for this mistake.** An AI says strictest is free. Which step fails?

**Think back.** Which level lets a dirty read, and which forbids it?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
