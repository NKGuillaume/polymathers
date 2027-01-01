---
slug: dsa-07-stacks-and-queues
title: Stacks and queues
objectives:
- A kitchen wants the oldest unserved ticket. Which rule fits?
- A queue holds A then B. After serving A and adding C, who is next?
concepts:
- stacks
exercises:
- key: trace
  concept: stacks
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Enqueue ticket 4
  - Enqueue ticket 9 behind it
  - Serve 4 and leave 9
  reference_answer: Enqueue ticket 4 → Enqueue ticket 9 behind it → Serve 4 and leave 9
  difficulty: 2
- key: measure
  concept: stacks
  kind: check
  dimension: application
  format: numeric
  prompt: Push 4, 9 and 2 onto a stack in that order. Pop twice. What comes out second?
  answer: 9
  tolerance: 0
  reference_answer: Two leaves first, exposing nine.
  difficulty: 2
- key: repair
  concept: stacks
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A steady stream of pushes can bury the oldest item forever.
  difficulty: 2
  format: fix
  lines:
  - A queue removes from the front and adds at the back
  - Use a stack to guarantee the oldest ticket goes first
  - Compare a waiting line with undoing the latest edit
  wrong: 1
  fix: Take the front of a FIFO queue
  decoys:
  - Serve the newest arrival whenever the line grows
  replies:
  - piece: Serve the newest arrival whenever the line grows
    note: A steady stream of pushes can bury the oldest item forever.
- key: decision
  concept: stacks
  kind: check
  dimension: application
  prompt: A queue holds A then B. After serving A and adding C, who is next?
  reference_answer: B was already waiting.
  difficulty: 2
  format: blanks
  text: My decision is {{B}}.
  decoys:
  - C
  replies:
  - piece: C
    note: B was already waiting.
- key: new-case
  concept: stacks
  kind: check
  dimension: application
  prompt: Undo edits numbered 2, 5 and 8 in reverse time. Which edit is undone first?
  reference_answer: The latest edit sits on top.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
- key: another-trace
  concept: stacks
  kind: check
  dimension: application
  prompt: A kitchen wants the oldest unserved ticket. Which rule fits?
  reference_answer: New tickets must wait behind older ones.
  difficulty: 2
  format: choice
  options:
  - text: Last in, first out
    note: New tickets must wait behind older ones.
  - text: First in, first out
    correct: true
  case_of: trace
- key: another-measure
  concept: stacks
  kind: check
  dimension: application
  prompt: A queue receives 8 then 3. Serve once and add 6. Which number is next?
  reference_answer: Three was waiting before six.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: stacks
  kind: check
  dimension: application
  prompt: A queue holds A then B. After serving A and adding C, who is next?
  reference_answer: B was already waiting.
  difficulty: 2
  format: choice
  options:
  - text: B
    correct: true
  - text: C
    note: B was already waiting.
  case_of: repair
- key: another-decision
  concept: stacks
  kind: check
  dimension: application
  prompt: Push 4, 9 and 2 onto a stack in that order. Pop twice. What comes out second?
  reference_answer: Two leaves first, exposing nine.
  difficulty: 2
  format: numeric
  answer: 9
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: stacks
  kind: check
  dimension: application
  prompt: A printer queues pages 2, 5 and 7. It prints one and moves the rest in service order onto an empty
    stack. What page is on top?
  reference_answer: Five enters first and seven is placed above it.
  difficulty: 3
  format: numeric
  answer: 7
  tolerance: 0
  case_of: new-case
- key: count
  concept: stacks
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A queue receives 8 then 3. Serve once and add 6. Which number is next?
  reference_answer: Three was waiting before six.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{3}}
- key: reason
  concept: stacks
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A queue holds A then B. After serving A and adding C, who is next?
  reference_answer: B was already waiting.
  difficulty: 3
  format: choice
  options:
  - text: B
    correct: true
  - text: C
    note: B was already waiting.
- key: elsewhere
  concept: stacks
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A printer queues pages 2, 5 and 7. It prints one and moves the rest in service order onto an empty
    stack. What page is on top?
  reference_answer: Five enters first and seven is placed above it.
  difficulty: 3
  format: numeric
  answer: 7
  tolerance: 0
- key: first
  concept: stacks
  kind: end_check
  stage: apply
  dimension: application
  prompt: A kitchen wants the oldest unserved ticket. Which rule fits?
  reference_answer: New tickets must wait behind older ones.
  difficulty: 2
  format: choice
  options:
  - text: Last in, first out
    note: New tickets must wait behind older ones.
  - text: First in, first out
    correct: true
- key: sequence
  concept: stacks
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Enqueue ticket 4
  - Enqueue ticket 9 behind it
  - Serve 4 and leave 9
  reference_answer: Enqueue ticket 4 → Enqueue ticket 9 behind it → Serve 4 and leave 9
  difficulty: 2
  stage: apply
---

## Stacks and queues {#prediction}
<!-- locator: Stacks and queues -->
<!-- concept: stacks -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: stacks -->
<!-- short -->

A queue removes from the front and adds at the back. A stack adds and removes at the same end. Compare a waiting line with undoing the latest edit.

### A closer look
<!-- figure: 3 -->

### A closer look
<!-- figure: 4 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: stacks -->
<!-- short -->

**A kitchen wants the oldest unserved ticket. Which rule fits?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Take the front of a FIFO queue. A steady stream of pushes can bury the oldest item forever.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
B was already waiting.

**Check your result.** Undo edits numbered 2, 5 and 8 in reverse time. Which edit is undone first? 8. The latest edit sits on top.

## Stacks and queues {#read}
<!-- locator: Full text -->

**A kitchen wants the oldest unserved ticket. Which rule fits?** New tickets must wait behind older ones.

A queue removes from the front and adds at the back. A stack adds and removes at the same end. Compare a waiting line with undoing the latest edit.

1. Enqueue ticket 4
2. Enqueue ticket 9 behind it
3. Serve 4 and leave 9

**Push 4, 9 and 2 onto a stack in that order. Pop twice. What comes out second?** Two leaves first, exposing nine.

Take the front of a FIFO queue. A steady stream of pushes can bury the oldest item forever.

**A queue holds A then B. After serving A and adding C, who is next?** B was already waiting.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
