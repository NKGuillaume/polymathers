---
slug: systems-05-scaling-up-and-scaling-out
title: Scaling up and scaling out
objectives:
- A worker is at its memory limit and the job cannot be split. Which change helps directly?
- App CPUs are idle but the disk is full. What needs attention?
concepts:
- systems-scaling
exercises:
- key: trace
  concept: systems-scaling
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Measure one worker at 80 jobs per minute.
  items:
  - Measure one worker at 80 jobs per minute
  - Add a matching worker
  - Test whether the pair reaches 160
  reference_answer: Measure one worker at 80 jobs per minute → Add a matching worker → Test whether the
    pair reaches 160
  difficulty: 2
- key: measure
  concept: systems-scaling
  kind: check
  dimension: application
  format: numeric
  prompt: Four workers can each process 70 writes per second. The database handles 200. Maximum sustained
    writes per second?
  answer: 200
  tolerance: 0
  reference_answer: The smaller stage limits throughput.
  difficulty: 2
- key: repair
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Every write still crosses that stage.
  difficulty: 2
  format: fix
  lines:
  - Scaling up gives one machine more resources
  - Check the shared bottleneck before assuming capacities add
  - Assume four app servers quadruple all throughput
  wrong: 2
  fix: Measure the shared database ceiling
  decoys:
  - Extrapolate from CPU count alone
  replies:
  - piece: Extrapolate from CPU count alone
    note: Every write still crosses that stage. CPU count describes one stage. Once the database is full,
      adding idle capacity upstream cannot complete more writes.
- key: decision
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: App CPUs are idle but the disk is full. What needs attention?
  reference_answer: The limiting resource is storage.
  difficulty: 2
  format: blanks
  text: My decision is {{Storage capacity}}.
  decoys:
  - More app replicas
  replies:
  - piece: More app replicas
    note: The limiting resource is storage.
- key: new-case
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: A service needs 410 jobs per minute at 100 per worker. Minimum workers?
  reference_answer: Four leave ten jobs unfinished.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: another-trace
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: A worker is at its memory limit and the job cannot be split. Which change helps directly?
  reference_answer: The job still has to fit on one machine.
  difficulty: 2
  format: choice
  options:
  - text: Add idle workers
    note: The job still has to fit on one machine.
  - text: Give the worker more RAM
    correct: true
  case_of: trace
- key: another-measure
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: Five independent processors each deliver 25 jobs per minute. With no other limits, jobs per
    minute?
  reference_answer: Multiply five by 25.
  difficulty: 2
  format: numeric
  answer: 125
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-scaling
  prompt: A render needs 48 GB in one process. Each node has 32 GB and memory cannot be pooled. How many
    extra GB must the chosen node gain to run it?
  answer: 16
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Subtract 32 from 48. Adding more separate nodes leaves the single-process limit unchanged.
- key: another-decision
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: Four workers can each process 70 writes per second. The database handles 200. Maximum sustained
    writes per second?
  reference_answer: The smaller stage limits throughput.
  difficulty: 2
  format: numeric
  answer: 200
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: Two upload nodes sustain 90 uploads each per minute. Shared storage accepts only 200. How much
    extra throughput per minute can a third equivalent node add?
  reference_answer: Only 20 remain before the shared bottleneck.
  difficulty: 3
  format: numeric
  answer: 20
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-scaling
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Five independent processors each deliver 25 jobs per minute. With no other limits, jobs per
    minute?
  reference_answer: Multiply five by 25.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{125}}
- key: reason
  concept: systems-scaling
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: App CPUs are idle but the disk is full. What needs attention?
  reference_answer: The limiting resource is storage.
  difficulty: 3
  format: choice
  options:
  - text: More app replicas
    note: The limiting resource is storage.
  - text: Storage capacity
    correct: true
- key: elsewhere
  concept: systems-scaling
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Two upload nodes sustain 90 uploads each per minute. Shared storage accepts only 200. How much
    extra throughput per minute can a third equivalent node add?
  reference_answer: Only 20 remain before the shared bottleneck.
  difficulty: 3
  format: numeric
  answer: 20
  tolerance: 0
- key: first
  concept: systems-scaling
  kind: end_check
  stage: apply
  dimension: application
  prompt: A worker is at its memory limit and the job cannot be split. Which change helps directly?
  reference_answer: The job still has to fit on one machine.
  difficulty: 2
  format: choice
  options:
  - text: Add idle workers
    note: The job still has to fit on one machine.
  - text: Give the worker more RAM
    correct: true
- key: sequence
  concept: systems-scaling
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Measure one worker at 80 jobs per minute
  - Add a matching worker
  - Test whether the pair reaches 160
  reference_answer: Measure one worker at 80 jobs per minute → Add a matching worker → Test whether the
    pair reaches 160
  difficulty: 2
  stage: apply
---

## Scaling up and scaling out {#prediction}
<!-- locator: Scaling up and scaling out -->
<!-- concept: systems-scaling -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-scaling -->
<!-- short -->

Scaling up gives one machine more resources. Scaling out adds machines and distributes independent work. Check the shared bottleneck before assuming capacities add.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-scaling -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Measure the shared database ceiling. Every write still crosses that stage.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you measure to distinguish saturated workers from a saturated database?

## Scaling up and scaling out {#read}
<!-- locator: Full text -->

**A worker is at its memory limit and the job cannot be split. Which change helps directly?** The job still has to fit on one machine.

Scaling up gives one machine more resources. Scaling out adds machines and distributes independent work. Check the shared bottleneck before assuming capacities add.

1. Measure one worker at 80 jobs per minute
2. Add a matching worker
3. Test whether the pair reaches 160

**Four workers can each process 70 writes per second. The database handles 200. Maximum sustained writes per second?** The smaller stage limits throughput.

Measure the shared database ceiling. Every write still crosses that stage.

**App CPUs are idle but the disk is full. What needs attention?** The limiting resource is storage.

### Compare the outcomes
Each worker can handle 80 writes per second. All writes share a database capped at 150 per second. Predict maximum throughput.

1. 1 worker → 80 offered → 80/s
2. 2 workers → 160 offered → 150/s
3. 4 workers → 320 offered → 150/s

**Watch for this mistake.** CPU count describes one stage. Once the database is full, adding idle capacity upstream cannot complete more writes.

**Think back.** What would you measure to distinguish saturated workers from a saturated database?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
