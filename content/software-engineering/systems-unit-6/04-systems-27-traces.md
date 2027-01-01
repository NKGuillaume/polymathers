---
slug: systems-27-traces
title: Traces
objectives:
- Two parallel calls last 30 and 80 ms. How much time passes before both finish if they start together?
- Which optimization shortens a parallel wait of 100 and 20 ms?
concepts:
- request-tracing
exercises:
- key: trace
  concept: request-tracing
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Start both calls together.
  items:
  - Start both calls together
  - First finishes at 30 ms
  - Second finishes at 80 ms
  reference_answer: Start both calls together → First finishes at 30 ms → Second finishes at 80 ms
  difficulty: 2
- key: measure
  concept: request-tracing
  kind: check
  dimension: application
  format: numeric
  prompt: A 10 ms gateway step precedes parallel calls of 25 and 60 ms, then a 5 ms response. Total ms?
  answer: 75
  tolerance: 0
  reference_answer: Add ten, the longer branch and five.
  difficulty: 2
- key: repair
  concept: request-tracing
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Nested spans would be counted twice.
  difficulty: 2
  format: fix
  lines:
  - Sum every parent and child duration
  - A trace links spans of work for one request
  - A parent span already includes its nested work
  wrong: 0
  fix: Measure elapsed time along the critical path
  decoys:
  - Count parent and child time separately even when nested
  replies:
  - piece: Count parent and child time separately even when nested
    note: Nested spans would be counted twice. A parent span already includes its nested work. Draw intervals
      on one clock before adding durations.
- key: decision
  concept: request-tracing
  kind: check
  dimension: application
  prompt: Which optimization shortens a parallel wait of 100 and 20 ms?
  reference_answer: The slower required branch sets completion.
  difficulty: 2
  format: blanks
  text: My decision is {{Cut the 100 ms branch to 70}}.
  decoys:
  - Cut the 20 ms branch to 5
  replies:
  - piece: Cut the 20 ms branch to 5
    note: The slower required branch sets completion.
- key: new-case
  concept: request-tracing
  kind: check
  dimension: application
  prompt: A parent lasts 95 ms including one 70 ms child. How many ms fall outside that child?
  reference_answer: Subtract the nested duration.
  difficulty: 2
  format: numeric
  answer: 25
  tolerance: 0
- key: another-trace
  concept: request-tracing
  kind: check
  dimension: application
  prompt: Two parallel calls last 30 and 80 ms. How much time passes before both finish if they start
    together?
  reference_answer: Overlapping durations cannot simply be added.
  difficulty: 2
  format: choice
  options:
  - text: 80 ms
    correct: true
  - text: 110 ms
    note: Overlapping durations cannot simply be added.
  case_of: trace
- key: another-measure
  concept: request-tracing
  kind: check
  dimension: application
  prompt: Two required calls start together and take 42 and 65 ms. Elapsed ms until both finish?
  reference_answer: Wait for the longer call.
  difficulty: 2
  format: numeric
  answer: 65
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: request-tracing
  prompt: A 12 ms check precedes two parallel reads of 25 and 50 ms. A final merge takes 8 ms. What is
    the total in milliseconds?
  answer: 70
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Add 12, the longer branch of 50, and 8.
- key: another-decision
  concept: request-tracing
  kind: check
  dimension: application
  prompt: A 10 ms gateway step precedes parallel calls of 25 and 60 ms, then a 5 ms response. Total ms?
  reference_answer: Add ten, the longer branch and five.
  difficulty: 2
  format: numeric
  answer: 75
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: request-tracing
  kind: check
  dimension: application
  prompt: Two required branches take 90 and 80 ms. Reduce the slower one to 60. By how many ms does total
    parallel time fall?
  reference_answer: The other branch now limits completion at 80.
  difficulty: 3
  format: numeric
  answer: 10
  tolerance: 0
  case_of: new-case
- key: count
  concept: request-tracing
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Two required calls start together and take 42 and 65 ms. Elapsed ms until both finish?
  reference_answer: Wait for the longer call.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{65}}
- key: reason
  concept: request-tracing
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which optimization shortens a parallel wait of 100 and 20 ms?
  reference_answer: The slower required branch sets completion.
  difficulty: 3
  format: choice
  options:
  - text: Cut the 20 ms branch to 5
    note: The slower required branch sets completion.
  - text: Cut the 100 ms branch to 70
    correct: true
- key: elsewhere
  concept: request-tracing
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Two required branches take 90 and 80 ms. Reduce the slower one to 60. By how many ms does total
    parallel time fall?
  reference_answer: The other branch now limits completion at 80.
  difficulty: 3
  format: numeric
  answer: 10
  tolerance: 0
- key: first
  concept: request-tracing
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two parallel calls last 30 and 80 ms. How much time passes before both finish if they start
    together?
  reference_answer: Overlapping durations cannot simply be added.
  difficulty: 2
  format: choice
  options:
  - text: 80 ms
    correct: true
  - text: 110 ms
    note: Overlapping durations cannot simply be added.
- key: sequence
  concept: request-tracing
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start both calls together
  - First finishes at 30 ms
  - Second finishes at 80 ms
  reference_answer: Start both calls together → First finishes at 30 ms → Second finishes at 80 ms
  difficulty: 2
  stage: apply
---

## Traces {#prediction}
<!-- locator: Traces -->
<!-- concept: request-tracing -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: request-tracing -->
<!-- short -->

A trace links spans of work for one request. Follow the critical path through sequential steps and the slowest required parallel branch. A parent span already includes its nested work.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: request-tracing -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Measure elapsed time along the critical path. Nested spans would be counted twice.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which call would you shorten first if both began together?

## Traces {#read}
<!-- locator: Full text -->

**Two parallel calls last 30 and 80 ms. How much time passes before both finish if they start together?** Overlapping durations cannot simply be added.

A trace links spans of work for one request. Follow the critical path through sequential steps and the slowest required parallel branch. A parent span already includes its nested work.

1. Start both calls together
2. First finishes at 30 ms
3. Second finishes at 80 ms

**A 10 ms gateway step precedes parallel calls of 25 and 60 ms, then a 5 ms response. Total ms?** Add ten, the longer branch and five.

Measure elapsed time along the critical path. Nested spans would be counted twice.

**Which optimization shortens a parallel wait of 100 and 20 ms?** The slower required branch sets completion.

### Compare the outcomes
Calls A and B take 30 and 80 ms. Start A at zero and delay B. When have both finished?

1. B starts at 0 → B ends at 80 → 80 ms
2. B starts at 10 → B ends at 90 → 90 ms
3. B starts at 30 → B ends at 110 → 110 ms

**Watch for this mistake.** A parent span already includes its nested work. Draw intervals on one clock before adding durations.

**Think back.** Which call would you shorten first if both began together?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
