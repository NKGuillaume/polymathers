---
slug: systems-incident-1
title: 'Incident: A month in an hour'
objectives:
- What would change if you were off by ten times?
concepts:
- system-requirements
exercises:
- key: case
  concept: system-requirements
  kind: check
  dimension: application
  prompt: One link gets a million clicks in an hour. The plan was built for a million a month.
  reference_answer: The same count in a much shorter window creates a very different rate.
  difficulty: 2
  format: steps
  code:
  - 'Plan: 1 million opens per 30 days'
  - 'Observed: 1 million opens in one hour'
  - 'Measured capacity: 30 opens per second'
  - Storage still half empty
  solved:
  - Peak demand exceeds the planned rate
  - 'Observed: 1 million opens in one hour'
  - Replay the peak with more serving capacity. If queues persist below the measured limit, inspect the downstream
    path.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Peak demand exceeds the planned rate
    wrong:
    - t: The disk has filled
      note: The same count in a much shorter window creates a very different rate.
    reply: The same count in a much shorter window creates a very different rate.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 2
    miss: Find a measurement that separates the two explanations.
    reply: 'Observed: 1 million opens in one hour'
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Replay the peak with more serving capacity. If queues persist below the measured limit, inspect the
      downstream path.
    wrong:
    - t: Increase disk size without measuring request rates.
      note: The same count in a much shorter window creates a very different rate.
    reply: The same count in a much shorter window creates a very different rate.
- key: second-look
  concept: system-requirements
  kind: check
  dimension: application
  prompt: How many hours are in the 30-day planning window?
  reference_answer: Multiply 30 days by 24 hours.
  difficulty: 2
  format: numeric
  answer: 720
  tolerance: 0
  case_of: case
- key: evidence
  concept: system-requirements
  kind: end_check
  stage: recall
  dimension: recall
  prompt: How many hours are in the 30-day planning window?
  reference_answer: Multiply 30 days by 24 hours.
  difficulty: 2
  format: numeric
  answer: 720
  tolerance: 0
- key: postmortem
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: The same count in a much shorter window creates a very different rate.
  difficulty: 2
  format: choice
  options:
  - text: Replay the peak with more serving capacity. If queues persist below the measured limit, inspect
      the downstream path.
    correct: true
  - text: Increase disk size without measuring request rates.
    note: The same count in a much shorter window creates a very different rate.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: system-requirements -->
<!-- short -->

What would change if you were off by ten times?

Which time window did the original capacity estimate overlook? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
The same count in a much shorter window creates a very different rate. Replay the peak with more serving capacity. If queues persist below the measured limit, inspect the downstream path.

## A month in an hour {#read}
<!-- locator: Full text -->

One link gets a million clicks in an hour. The plan was built for a million a month.

The same count in a much shorter window creates a very different rate. Replay the peak with more serving capacity. If queues persist below the measured limit, inspect the downstream path.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
