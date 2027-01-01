---
slug: systems-25-circuit-breakers
title: Circuit breakers
objectives:
- A dependency is failing every call. What prevents each new request waiting for a timeout?
- A half-open probe fails. What protects the dependency?
concepts:
- circuit-breakers
exercises:
- key: trace
  concept: circuit-breakers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Reach the failure threshold
  - Open the circuit and wait
  - Allow one recovery probe
  reference_answer: Reach the failure threshold → Open the circuit and wait → Allow one recovery probe
  difficulty: 2
- key: measure
  concept: circuit-breakers
  kind: check
  dimension: application
  format: numeric
  prompt: A breaker opens on failure 4. Ten sequential calls arrive before recovery and all attempted calls
    fail. How many are blocked?
  answer: 6
  tolerance: 0
  reference_answer: Four reach the dependency first.
  difficulty: 2
- key: repair
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A fragile dependency can collapse under the whole backlog.
  difficulty: 2
  format: fix
  lines:
  - A closed circuit allows calls
  - Restore every caller the moment a timer expires
  - A half-open state admits limited probes before normal traffic resumes or the circuit opens again
  wrong: 1
  fix: Admit a small recovery probe first
  decoys:
  - Let the entire queue serve as the first probe
  replies:
  - piece: Let the entire queue serve as the first probe
    note: A fragile dependency can collapse under the whole backlog.
- key: decision
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: A half-open probe fails. What protects the dependency?
  reference_answer: The probe provided evidence of continued failure.
  difficulty: 2
  format: blanks
  text: My decision is {{Reopen and wait}}.
  decoys:
  - Immediately drain all waiting work
  replies:
  - piece: Immediately drain all waiting work
    note: The probe provided evidence of continued failure.
- key: new-case
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: An open circuit waits 30 seconds starting at second 18. Earliest probe second?
  reference_answer: Add the cooldown to the opening time.
  difficulty: 2
  format: numeric
  answer: 48
  tolerance: 0
- key: another-trace
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: A dependency is failing every call. What prevents each new request waiting for a timeout?
  reference_answer: Failing fast protects limited worker slots.
  difficulty: 2
  format: choice
  options:
  - text: Add another immediate retry
    note: Failing fast protects limited worker slots.
  - text: Temporarily stop calling it
    correct: true
  case_of: trace
- key: another-measure
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: The first two calls fail and open the circuit. Of eight calls in total before recovery, how many
    never reach the dependency?
  reference_answer: The circuit stops the remaining six.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: A half-open probe fails. What protects the dependency?
  reference_answer: The probe provided evidence of continued failure.
  difficulty: 2
  format: choice
  options:
  - text: Immediately drain all waiting work
    note: The probe provided evidence of continued failure.
  - text: Reopen and wait
    correct: true
  case_of: repair
- key: another-decision
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: A breaker opens on failure 4. Ten sequential calls arrive before recovery and all attempted calls
    fail. How many are blocked?
  reference_answer: Four reach the dependency first.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: circuit-breakers
  kind: check
  dimension: application
  prompt: A circuit opens at second 20 for 15 seconds. Its first probe fails and triggers another full wait.
    Assuming an instant probe, at what second can it probe again?
  reference_answer: The first trial is at 35 and the next at 50.
  difficulty: 3
  format: numeric
  answer: 50
  tolerance: 0
  case_of: new-case
- key: count
  concept: circuit-breakers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: The first two calls fail and open the circuit. Of eight calls in total before recovery, how many
    never reach the dependency?
  reference_answer: The circuit stops the remaining six.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{6}}
- key: reason
  concept: circuit-breakers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A half-open probe fails. What protects the dependency?
  reference_answer: The probe provided evidence of continued failure.
  difficulty: 3
  format: choice
  options:
  - text: Immediately drain all waiting work
    note: The probe provided evidence of continued failure.
  - text: Reopen and wait
    correct: true
- key: elsewhere
  concept: circuit-breakers
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A circuit opens at second 20 for 15 seconds. Its first probe fails and triggers another full wait.
    Assuming an instant probe, at what second can it probe again?
  reference_answer: The first trial is at 35 and the next at 50.
  difficulty: 3
  format: numeric
  answer: 50
  tolerance: 0
- key: first
  concept: circuit-breakers
  kind: end_check
  stage: apply
  dimension: application
  prompt: A dependency is failing every call. What prevents each new request waiting for a timeout?
  reference_answer: Failing fast protects limited worker slots.
  difficulty: 2
  format: choice
  options:
  - text: Add another immediate retry
    note: Failing fast protects limited worker slots.
  - text: Temporarily stop calling it
    correct: true
- key: sequence
  concept: circuit-breakers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Reach the failure threshold
  - Open the circuit and wait
  - Allow one recovery probe
  reference_answer: Reach the failure threshold → Open the circuit and wait → Allow one recovery probe
  difficulty: 2
  stage: apply
---

## Circuit breakers {#prediction}
<!-- locator: Circuit breakers -->
<!-- concept: circuit-breakers -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: circuit-breakers -->
<!-- short -->

A closed circuit allows calls. After enough failures it opens and fails fast. A half-open state admits limited probes before normal traffic resumes or the circuit opens again.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: circuit-breakers -->
<!-- short -->

**A dependency is failing every call. What prevents each new request waiting for a timeout?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Admit a small recovery probe first. A fragile dependency can collapse under the whole backlog.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
The probe provided evidence of continued failure.

**Check your result.** An open circuit waits 30 seconds starting at second 18. Earliest probe second? 48. Add the cooldown to the opening time.

## Circuit breakers {#read}
<!-- locator: Full text -->

**A dependency is failing every call. What prevents each new request waiting for a timeout?** Failing fast protects limited worker slots.

A closed circuit allows calls. After enough failures it opens and fails fast. A half-open state admits limited probes before normal traffic resumes or the circuit opens again.

1. Reach the failure threshold
2. Open the circuit and wait
3. Allow one recovery probe

**A breaker opens on failure 4. Ten sequential calls arrive before recovery and all attempted calls fail. How many are blocked?** Four reach the dependency first.

Admit a small recovery probe first. A fragile dependency can collapse under the whole backlog.

**A half-open probe fails. What protects the dependency?** The probe provided evidence of continued failure.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
