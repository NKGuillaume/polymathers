---
slug: hcw-19-the-heap
title: The heap
objectives:
- What outlives the call that made it?
- Where does that live?
concepts:
- hcw-heap
exercises:
- key: trace
  concept: hcw-heap
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Ask if it must outlive the call
  - Put it on the heap if so
  - Free it when done
  reference_answer: Ask if it must outlive the call → Put it on the heap if so → Free it when done
  difficulty: 2
- key: measure
  concept: hcw-heap
  kind: check
  dimension: application
  format: numeric
  prompt: "A frame is popped. Is its stack data still valid? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The frame is gone."
  difficulty: 2
- key: repair
  concept: hcw-heap
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The heap outlives the call"
  difficulty: 2
  format: fix
  lines:
  - "The stack outlives the call"
  - "The heap outlives the call"
  - The rule still needs a check
  wrong: 0
  fix: "The heap outlives the call"
  decoys:
  - "The heap dies on return"
  replies:
  - piece: "The heap dies on return"
    note: "An AI keeps a lasting score on the stack. Which step fails?"
- key: decision
  concept: hcw-heap
  kind: check
  dimension: application
  prompt: "What outlives the call?"
  reference_answer: "the heap"
  difficulty: 2
  format: blanks
  text: "The answer is {{the heap}}."
  decoys:
  - "the stack frame"
  replies:
  - piece: "the stack frame"
    note: "An AI keeps a lasting score on the stack. Which step fails?"
- key: new-case
  concept: hcw-heap
  kind: check
  dimension: application
  format: numeric
  prompt: "A heap block is freed. Is it still yours? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Freed is not yours."
  difficulty: 2
- key: another-trace
  concept: hcw-heap
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A level score must survive the function that computed it. Where does it go?"
  reference_answer: "The heap"
  difficulty: 2
  options:
  - text: "The heap"
    correct: true
  - text: "The stack"
    note: "An AI keeps a lasting score on the stack. Which step fails?"
- key: another-measure
  concept: hcw-heap
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A frame is popped. Is its stack data still valid? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The frame is gone."
  difficulty: 2
- key: another-repair
  concept: hcw-heap
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A heap block is freed. Is it still yours? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Freed is not yours."
  difficulty: 2
- key: another-decision
  concept: hcw-heap
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A heap block is freed. Is it still yours? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Freed is not yours."
  difficulty: 2
- key: another-new-case
  concept: hcw-heap
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A heap block is freed. Is it still yours? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Freed is not yours."
  difficulty: 2
- key: count
  concept: hcw-heap
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Is popped stack data still valid? 0 for no."
  reference_answer: "The frame is gone."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: hcw-heap
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which store outlives the call?"
  reference_answer: "The frame dies on return."
  difficulty: 2
  format: choice
  options:
  - text: "The heap"
    correct: true
  - text: "The stack"
    note: "The frame dies on return."
- key: elsewhere
  concept: hcw-heap
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A heap block is freed. Is it still yours? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Freed is not yours."
  difficulty: 2
- key: first
  concept: hcw-heap
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A name is built in a function and returned. Where must it live?"
  reference_answer: "The caller still needs it."
  difficulty: 2
  format: choice
  options:
  - text: "The heap"
    correct: true
  - text: "The stack"
    note: "The caller still needs it."
- key: sequence
  concept: hcw-heap
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Ask if it must outlive the call
  - Put it on the heap if so
  - Free it when done
  reference_answer: Ask if it must outlive the call → Put it on the heap if so → Free it when done
  difficulty: 2
  stage: apply
---

## The heap {#prediction}
<!-- locator: The heap -->
<!-- concept: hcw-heap -->
<!-- short -->

An AI puts a score that must survive the function on the stack. What happens when the function returns?

### Try it
An AI puts a score that must survive the function on the stack. What happens when the function returns?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-heap -->
<!-- short -->

The heap holds data that outlives the call that made it. The stack frame is gone on return.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-heap -->
<!-- short -->

**An AI keeps a lasting score on the stack. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Outlives the call means the heap. The stack dies with the frame.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which data can live on the stack, and which must not?

## The heap {#read}
<!-- locator: Full text -->

**An AI puts a score that must survive the function on the stack. What happens when the function returns?** The heap holds data that outlives the call that made it. The stack frame is gone on return.

1. Ask if it must outlive the call
2. Put it on the heap if so
3. Free it when done

**A frame is popped. Is its stack data still valid? Answer 0 for no.** The frame is gone.

Outlives the call means the heap. The stack dies with the frame.

**What outlives the call?** the heap

### Compare the outcomes
The score was on the stack. The function returned. The frame is gone, and so is the score.

**Watch for this mistake.** An AI keeps a lasting score on the stack. Which step fails?

**Think back.** Which data can live on the stack, and which must not?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
