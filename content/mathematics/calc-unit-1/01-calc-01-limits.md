---
slug: calc-01-limits
title: Limits
objectives:
- What do you see as you zoom in on a point?
- Which value is the process heading toward?
concepts:
- limits
exercises:
- key: trace
  concept: limits
  kind: check
  dimension: application
  format: order
  prompt: Build the zoom steps in order.
  items:
  - Start with a wide view of the graph
  - Zoom in on the sharp corner
  - Check if the corner stays sharp
  reference_answer: Start with a wide view of the graph → Zoom in on the sharp corner → Check if the corner stays sharp
  difficulty: 2
- key: measure
  concept: limits
  kind: check
  dimension: application
  format: numeric
  prompt: As h gets closer to 0, what value does (3 + h)^2 - 9 over h approach?
  answer: 6
  tolerance: 0
  reference_answer: Expand and cancel; the limit is 6.
  difficulty: 2
- key: repair
  concept: limits
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Zooming does not remove a true corner.
  difficulty: 2
  format: fix
  lines:
  - A limit asks what value a process is heading toward
  - Zooming in on a corner makes it smooth
  - A true corner remains a corner under any zoom
  wrong: 1
  fix: Zooming does not remove a true corner
  decoys:
  - The function becomes continuous only after zoom
  replies:
  - piece: The function becomes continuous only after zoom
    note: Continuity is already true; the corner stays.
- key: decision
  concept: limits
  kind: check
  dimension: application
  prompt: What stays true when you zoom in on a sharp corner?
  reference_answer: A true corner remains a corner under any zoom.
  difficulty: 2
  format: blanks
  text: The corner {{stays sharp}}.
  decoys:
  - becomes a smooth slope
  replies:
  - piece: becomes a smooth slope
    note: Zooming does not remove a true corner.
- key: new-case
  concept: limits
  kind: check
  dimension: application
  prompt: As h approaches 0 from the positive side, what does (2 + h)^2 - 4 over h approach?
  reference_answer: Expand and cancel; the limit is 4.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: limits
  kind: check
  dimension: application
  prompt: What do you see as you zoom in on a point?
  reference_answer: A true corner remains a corner under any zoom.
  difficulty: 2
  format: choice
  options:
  - text: The corner stays sharp
    correct: true
  - text: The corner becomes a smooth slope
    note: Zooming does not remove a true corner.
  case_of: trace
- key: another-measure
  concept: limits
  kind: check
  dimension: application
  format: numeric
  prompt: As h gets closer to 0, what value does (4 + h)^2 - 16 over h approach?
  answer: 8
  tolerance: 0
  reference_answer: Expand and cancel; the limit is 8.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: limits
  kind: check
  dimension: application
  prompt: What stays true when you zoom in on a sharp corner?
  reference_answer: A true corner remains a corner under any zoom.
  difficulty: 2
  format: choice
  options:
  - text: The corner stays sharp
    correct: true
  - text: The corner becomes a smooth slope
    note: Zooming does not remove a true corner.
  case_of: repair
- key: another-decision
  concept: limits
  kind: check
  dimension: application
  format: numeric
  prompt: As h gets closer to 0, what value does (3 + h)^2 - 9 over h approach?
  answer: 6
  tolerance: 0
  reference_answer: Expand and cancel; the limit is 6.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: limits
  kind: check
  dimension: application
  prompt: As h approaches 0, what does 5h / h approach (for h not zero)?
  reference_answer: Cancel h; the limit is 5.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: new-case
- key: count
  concept: limits
  kind: end_check
  stage: recall
  dimension: recall
  prompt: As h gets closer to 0, what value does (3 + h)^2 - 9 over h approach?
  reference_answer: Expand and cancel; the limit is 6.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{6}}
- key: reason
  concept: limits
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What stays true when you zoom in on a sharp corner?
  reference_answer: A true corner remains a corner under any zoom.
  difficulty: 3
  format: choice
  options:
  - text: The corner stays sharp
    correct: true
  - text: The corner becomes a smooth slope
    note: Zooming does not remove a true corner.
- key: elsewhere
  concept: limits
  kind: end_check
  stage: transfer
  dimension: application
  prompt: As h approaches 0, what does 5h / h approach (for h not zero)?
  reference_answer: Cancel h; the limit is 5.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
- key: first
  concept: limits
  kind: end_check
  stage: apply
  dimension: application
  prompt: What do you see as you zoom in on a point?
  reference_answer: A true corner remains a corner under any zoom.
  difficulty: 2
  format: choice
  options:
  - text: The corner stays sharp
    correct: true
  - text: The corner becomes a smooth slope
    note: Zooming does not remove a true corner.
- key: sequence
  concept: limits
  kind: end_check
  dimension: application
  format: order
  prompt: Put the zoom steps in order.
  items:
  - Start with a wide view of the graph
  - Zoom in on the sharp corner
  - Check if the corner stays sharp
  reference_answer: Start with a wide view of the graph → Zoom in on the sharp corner → Check if the corner stays sharp
  difficulty: 2
  stage: apply
---

## Limits {#prediction}
<!-- locator: Limits -->
<!-- concept: limits -->
<!-- short -->

An AI says zooming in on a corner makes it smooth. What would you look for to test that?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: limits -->
<!-- short -->

A limit asks what value a process is heading toward, even if it never quite arrives. Zooming in shows whether behavior settles or a corner stays sharp.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: limits -->
<!-- short -->

**An AI says the slope at a corner is zero because the graph is continuous. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Zooming does not remove a true corner. A true corner remains a corner under any zoom.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
A corner that stays sharp under zoom has no single slope.

**Check your result.** As h approaches 0, what does 5h / h approach? 5. Cancel h; the limit is 5.

## Limits {#read}
<!-- locator: Full text -->

**What do you see as you zoom in on a point?** A true corner remains a corner under any zoom.

A limit asks what value a process is heading toward, even if it never quite arrives. Zooming in shows whether behavior settles or a corner stays sharp.

1. Start with a wide view of the graph
2. Zoom in on the sharp corner
3. Check if the corner stays sharp

**As h gets closer to 0, what value does (3 + h)^2 - 9 over h approach?** Expand and cancel; the limit is 6.

Zooming does not remove a true corner. A true corner remains a corner under any zoom.

**What stays true when you zoom in on a sharp corner?** A true corner remains a corner under any zoom.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
