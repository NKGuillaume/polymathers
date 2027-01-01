---
slug: systems-incident-5
title: 'Incident: A second wave'
objectives:
- What happens if this runs twice?
concepts:
- message-queues
exercises:
- key: case
  concept: message-queues
  kind: check
  dimension: application
  prompt: A wrong timeout setting makes every client retry together, and the site falls over again.
  reference_answer: Identical retry delays create correlated work before the original operations finish.
  difficulty: 2
  format: steps
  code:
  - Typical response time 250 ms
  - Client timeout 100 ms
  - All clients retry exactly 100 ms later
  - Traffic peaks repeat at the same interval
  solved:
  - A short timeout and synchronized retries amplify load
  - All clients retry exactly 100 ms later
  - Set a measured timeout and use jitter with a retry budget. If peaks persist without retries, inspect original
    demand.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - A short timeout and synchronized retries amplify load
    wrong:
    - t: Every client submitted a new independent request
      note: Identical retry delays create correlated work before the original operations finish.
    reply: Identical retry delays create correlated work before the original operations finish.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 3
    miss: Find a measurement that separates the two explanations.
    reply: All clients retry exactly 100 ms later
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Set a measured timeout and use jitter with a retry budget. If peaks persist without retries, inspect
      original demand.
    wrong:
    - t: Shorten the timeout further and keep delays identical.
      note: Identical retry delays create correlated work before the original operations finish.
    reply: Identical retry delays create correlated work before the original operations finish.
- key: second-look
  concept: message-queues
  kind: check
  dimension: application
  prompt: A 250 ms response exceeds a 100 ms timeout by how many ms?
  reference_answer: Subtract the deadline from the response time.
  difficulty: 2
  format: numeric
  answer: 150
  tolerance: 0
  case_of: case
- key: evidence
  concept: message-queues
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A 250 ms response exceeds a 100 ms timeout by how many ms?
  reference_answer: Subtract the deadline from the response time.
  difficulty: 2
  format: numeric
  answer: 150
  tolerance: 0
- key: postmortem
  concept: message-queues
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Identical retry delays create correlated work before the original operations finish.
  difficulty: 2
  format: choice
  options:
  - text: Set a measured timeout and use jitter with a retry budget. If peaks persist without retries, inspect
      original demand.
    correct: true
  - text: Shorten the timeout further and keep delays identical.
    note: Identical retry delays create correlated work before the original operations finish.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: message-queues -->
<!-- short -->

What happens if this runs twice?

Which part of the second wave came from customers and which from earlier attempts? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Identical retry delays create correlated work before the original operations finish. Set a measured timeout and use jitter with a retry budget. If peaks persist without retries, inspect original demand.

## A second wave {#read}
<!-- locator: Full text -->

A wrong timeout setting makes every client retry together, and the site falls over again.

Identical retry delays create correlated work before the original operations finish. Set a measured timeout and use jitter with a retry budget. If peaks persist without retries, inspect original demand.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
