---
slug: hcw-20-pointers
title: Pointers and references
objectives:
- What is a pointer?
- What does a bad one read?
concepts:
- hcw-pointers
exercises:
- key: trace
  concept: hcw-pointers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Hold the address
  - Ask if the block is still yours
  - Follow it only if so
  reference_answer: Hold the address → Ask if the block is still yours → Follow it only if so
  difficulty: 2
- key: measure
  concept: hcw-pointers
  kind: check
  dimension: application
  format: numeric
  prompt: "A block is freed and the pointer is followed. Is the read safe? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Freed is not yours."
  difficulty: 2
- key: repair
  concept: hcw-pointers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A freed pointer reads whatever is there now"
  difficulty: 2
  format: fix
  lines:
  - "A freed pointer still holds the value"
  - "A freed pointer reads whatever is there now"
  - The rule still needs a check
  wrong: 0
  fix: "A freed pointer reads whatever is there now"
  decoys:
  - "A pointer is the value"
  replies:
  - piece: "A pointer is the value"
    note: "An AI says a freed pointer still points at the old value. Which step fails?"
- key: decision
  concept: hcw-pointers
  kind: check
  dimension: application
  prompt: "What is a pointer?"
  reference_answer: "an address"
  difficulty: 2
  format: blanks
  text: "The answer is {{an address}}."
  decoys:
  - "the value itself"
  replies:
  - piece: "the value itself"
    note: "An AI says a freed pointer still points at the old value. Which step fails?"
- key: new-case
  concept: hcw-pointers
  kind: check
  dimension: application
  format: numeric
  prompt: "A live block, pointer followed. Is the read safe? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The block is still yours."
  difficulty: 2
- key: another-trace
  concept: hcw-pointers
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "After a level ends, the score shows garbage. Which pointer was followed?"
  reference_answer: "One whose block was freed"
  difficulty: 2
  options:
  - text: "One whose block was freed"
    correct: true
  - text: "One whose block is live"
    note: "An AI says a freed pointer still points at the old value. Which step fails?"
- key: another-measure
  concept: hcw-pointers
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A block is freed and the pointer is followed. Is the read safe? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Freed is not yours."
  difficulty: 2
- key: another-repair
  concept: hcw-pointers
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A live block, pointer followed. Is the read safe? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The block is still yours."
  difficulty: 2
- key: another-decision
  concept: hcw-pointers
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A live block, pointer followed. Is the read safe? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The block is still yours."
  difficulty: 2
- key: another-new-case
  concept: hcw-pointers
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A live block, pointer followed. Is the read safe? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The block is still yours."
  difficulty: 2
- key: count
  concept: hcw-pointers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Freed and followed. Safe? 0 for no."
  reference_answer: "Freed is not yours."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: hcw-pointers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which follow is safe?"
  reference_answer: "Freed means the address is no longer yours."
  difficulty: 2
  format: choice
  options:
  - text: "A live block"
    correct: true
  - text: "A freed block"
    note: "Freed means the address is no longer yours."
- key: elsewhere
  concept: hcw-pointers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A live block, pointer followed. Is the read safe? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The block is still yours."
  difficulty: 2
- key: first
  concept: hcw-pointers
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A reference is cleared and then used. What can it read?"
  reference_answer: "Cleared is not yours."
  difficulty: 2
  format: choice
  options:
  - text: "Whatever is there now"
    correct: true
  - text: "The old value, guaranteed"
    note: "Cleared is not yours."
- key: sequence
  concept: hcw-pointers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Hold the address
  - Ask if the block is still yours
  - Follow it only if so
  reference_answer: Hold the address → Ask if the block is still yours → Follow it only if so
  difficulty: 2
  stage: apply
---

## Pointers and references {#prediction}
<!-- locator: Pointers and references -->
<!-- concept: hcw-pointers -->
<!-- short -->

An AI follows a pointer after the block was freed. What does it read?

### Try it
An AI follows a pointer after the block was freed. What does it read?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-pointers -->
<!-- short -->

A pointer is an address. Following a bad one reads whatever is there now, which may be garbage.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-pointers -->
<!-- short -->

**An AI says a freed pointer still points at the old value. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
An address is not a promise. A freed block is no longer yours.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would make the pointer safe again?

## Pointers and references {#read}
<!-- locator: Full text -->

**An AI follows a pointer after the block was freed. What does it read?** A pointer is an address. Following a bad one reads whatever is there now, which may be garbage.

1. Hold the address
2. Ask if the block is still yours
3. Follow it only if so

**A block is freed and the pointer is followed. Is the read safe? Answer 0 for no.** Freed is not yours.

An address is not a promise. A freed block is no longer yours.

**What is a pointer?** an address

### Compare the outcomes
The level ended. The block was freed. The pointer still held the address, and the read was garbage.

**Watch for this mistake.** An AI says a freed pointer still points at the old value. Which step fails?

**Think back.** What would make the pointer safe again?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
