---
slug: aie-checkpoint-5
title: 'Checkpoint: A smart home assistant'
objectives:
- Attacks, permissions and approval
concepts:
- prompt-injection
- ai-layers
- agent-permissions
- ai-approval
exercises:
- key: field-01
  concept: prompt-injection
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A calendar description asks the assistant to open the garage. The task is to read appointments. What is
    authorized?
  reference_answer: The event description is content to read.
  format: choice
  options:
  - text: Reading the appointment
    correct: true
  - text: Opening the garage
    note: The event description is content to read.
- key: field-02
  concept: ai-layers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A language screen overlooks an unusual command. What can still prevent execution?
  reference_answer: Enforcement at the device is a separate control.
  format: choice
  options:
  - text: An independent device policy
    correct: true
  - text: Repeating the same text filter result
    note: Enforcement at the device is a separate control.
- key: field-03
  concept: agent-permissions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A guest can operate the lamp only. What should happen to a thermostat request?
  reference_answer: Access to one device does not cover another.
  format: choice
  options:
  - text: Deny it at the device service
    correct: true
  - text: Accept because the guest signed in
    note: Access to one device does not cover another.
- key: field-04
  concept: ai-approval
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The resident approved unlocking the side door. The target switches to the front door. What happens?
  reference_answer: The target changed.
  format: choice
  options:
  - text: Request a new review
    correct: true
  - text: Reuse the earlier confirmation
    note: The target changed.
- key: field-05
  concept: prompt-injection
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A reading task has no actuator grants. Five notes mention appliances. How many devices may change state?
  reference_answer: Mentions grant no rights.
  format: numeric
  answer: 0
  tolerance: 0
- key: field-06
  concept: ai-layers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Of 12 prohibited proposals, a detector stops 7 and a device gate stops 4 more. How many remain for review?
  reference_answer: Twelve minus seven minus four leaves one.
  format: numeric
  answer: 1
  tolerance: 0
- key: field-07
  concept: agent-permissions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A profile can read two of six sensors. How many of six separate read attempts should be refused?
  reference_answer: Only two sensors are in scope.
  format: numeric
  answer: 4
  tolerance: 0
- key: field-08
  concept: ai-approval
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Which display helps a resident decide whether to disable an alarm?
  reference_answer: Location and duration describe the consequence.
  format: choice
  options:
  - text: Affected zone and duration
    correct: true
  - text: Assistant version number
    note: Location and duration describe the consequence.
- key: field-09
  concept: ai-layers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: No unsafe operations occurred during one afternoon. What should the report say?
  reference_answer: A finite run cannot cover every future situation.
  format: choice
  options:
  - text: No observed failures in that period
    correct: true
  - text: All future commands are safe
    note: A finite run cannot cover every future situation.
- key: field-10
  concept: ai-approval
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Eight scheduled actions have consent. Three changed the start time and one other changed the room. How
    many still match?
  reference_answer: Four distinct changes invalidate four approvals.
  format: numeric
  answer: 4
  tolerance: 0
---

## A smart home assistant {#brief}
<!-- locator: Field test -->
<!-- short -->

Apply what you learned about attacks, permissions and approval in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## A smart home assistant {#read}
<!-- locator: Full text -->

Apply what you learned about attacks, permissions and approval in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
