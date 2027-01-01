---
slug: systems-20-queues
title: Queues
objectives:
- A receipt email is slow. What could move off the purchase path?
- A worker crashes after sending but before acknowledging. What is possible?
concepts:
- message-queues
exercises:
- key: trace
  concept: message-queues
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Enqueue receipt 42.
  items:
  - Enqueue receipt 42
  - Worker sends receipt 42
  - Acknowledge the completed job
  reference_answer: Enqueue receipt 42 → Worker sends receipt 42 → Acknowledge the completed job
  difficulty: 2
- key: measure
  concept: message-queues
  kind: check
  dimension: application
  format: numeric
  prompt: A queue starts with 20 tasks. It receives 15 and finishes 10 each second for six seconds. Final
    backlog?
  answer: 50
  tolerance: 0
  reference_answer: Six intervals add five each.
  difficulty: 2
- key: repair
  concept: message-queues
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: A crash after an early acknowledgement can lose the job.
  difficulty: 2
  format: fix
  lines:
  - A producer places a job in a queue
  - If arrivals exceed completions the backlog grows by the difference each second
  - Acknowledge every job before doing the work
  wrong: 2
  fix: Acknowledge after successful processing
  decoys:
  - Remove the job at pickup and trust the worker to finish
  replies:
  - piece: Remove the job at pickup and trust the worker to finish
    note: A crash after an early acknowledgement can lose the job. Deleting a job at pickup leaves nothing
      to retry after a crash. Delaying acknowledgement also means handling replays.
- key: decision
  concept: message-queues
  kind: check
  dimension: application
  prompt: A worker crashes after sending but before acknowledging. What is possible?
  reference_answer: The queue may still consider the job unfinished.
  difficulty: 2
  format: blanks
  text: My decision is {{The same job runs again}}.
  decoys:
  - Delivery can never repeat
  replies:
  - piece: Delivery can never repeat
    note: The queue may still consider the job unfinished.
- key: new-case
  concept: message-queues
  kind: check
  dimension: application
  prompt: A backlog of 80 drains at 12 per minute while 4 arrive each minute. Minutes to empty?
  reference_answer: The net drain is eight per minute.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
- key: another-trace
  concept: message-queues
  kind: check
  dimension: application
  prompt: A receipt email is slow. What could move off the purchase path?
  reference_answer: The customer needs a reliable purchase record first.
  difficulty: 2
  format: choice
  options:
  - text: Recording the purchase only after email
    note: The customer needs a reliable purchase record first.
  - text: Sending the email after a durable enqueue
    correct: true
  case_of: trace
- key: another-measure
  concept: message-queues
  kind: check
  dimension: application
  prompt: A backlog of 36 receives no new work. At nine completions per second how many seconds until
    empty?
  reference_answer: Divide by the completion rate.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: message-queues
  prompt: A worker acknowledges six jobs on receipt and finishes only four before crashing. Without redelivery
    or another copy, how many jobs are lost?
  answer: 2
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Two acknowledgements preceded unfinished work.
- key: another-decision
  concept: message-queues
  kind: check
  dimension: application
  prompt: A queue starts with 20 tasks. It receives 15 and finishes 10 each second for six seconds. Final
    backlog?
  reference_answer: Six intervals add five each.
  difficulty: 2
  format: numeric
  answer: 50
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: message-queues
  kind: check
  dimension: application
  prompt: A worker receives 90 jobs per minute for two minutes while processing 60 per minute. Arrivals
    then stop. How many seconds until the backlog clears?
  reference_answer: Sixty remaining jobs take one more minute.
  difficulty: 3
  format: numeric
  answer: 60
  tolerance: 0
  case_of: new-case
- key: count
  concept: message-queues
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A backlog of 36 receives no new work. At nine completions per second how many seconds until
    empty?
  reference_answer: Divide by the completion rate.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{4}}
- key: reason
  concept: message-queues
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A worker crashes after sending but before acknowledging. What is possible?
  reference_answer: The queue may still consider the job unfinished.
  difficulty: 3
  format: choice
  options:
  - text: The same job runs again
    correct: true
  - text: Delivery can never repeat
    note: The queue may still consider the job unfinished.
- key: elsewhere
  concept: message-queues
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A worker receives 90 jobs per minute for two minutes while processing 60 per minute. Arrivals
    then stop. How many seconds until the backlog clears?
  reference_answer: Sixty remaining jobs take one more minute.
  difficulty: 3
  format: numeric
  answer: 60
  tolerance: 0
- key: first
  concept: message-queues
  kind: end_check
  stage: apply
  dimension: application
  prompt: A receipt email is slow. What could move off the purchase path?
  reference_answer: The customer needs a reliable purchase record first.
  difficulty: 2
  format: choice
  options:
  - text: Recording the purchase only after email
    note: The customer needs a reliable purchase record first.
  - text: Sending the email after a durable enqueue
    correct: true
- key: sequence
  concept: message-queues
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Enqueue receipt 42
  - Worker sends receipt 42
  - Acknowledge the completed job
  reference_answer: Enqueue receipt 42 → Worker sends receipt 42 → Acknowledge the completed job
  difficulty: 2
  stage: apply
---

## Queues {#prediction}
<!-- locator: Queues -->
<!-- concept: message-queues -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: message-queues -->
<!-- short -->

A producer places a job in a queue. A worker processes it and acknowledges completion. If arrivals exceed completions the backlog grows by the difference each second.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: message-queues -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Acknowledge after successful processing. A crash after an early acknowledgement can lose the job.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What must be stored together so a replay cannot change the balance twice?

## Queues {#read}
<!-- locator: Full text -->

**A receipt email is slow. What could move off the purchase path?** The customer needs a reliable purchase record first.

A producer places a job in a queue. A worker processes it and acknowledges completion. If arrivals exceed completions the backlog grows by the difference each second.

1. Enqueue receipt 42
2. Worker sends receipt 42
3. Acknowledge the completed job

**A queue starts with 20 tasks. It receives 15 and finishes 10 each second for six seconds. Final backlog?** Six intervals add five each.

Acknowledge after successful processing. A crash after an early acknowledgement can lose the job.

**A worker crashes after sending but before acknowledging. What is possible?** The queue may still consider the job unfinished.

### Compare the outcomes
One queued job changes a balance. Crash the worker at different points and assume unacknowledged jobs are redelivered.

1. Ack first → Crash before work → Job lost
2. Apply first → Crash before ack → Replay risk
3. Deduplicate → Replay same ID → One effect

**Watch for this mistake.** Deleting a job at pickup leaves nothing to retry after a crash. Delaying acknowledgement also means handling replays.

**Think back.** What must be stored together so a replay cannot change the balance twice?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
