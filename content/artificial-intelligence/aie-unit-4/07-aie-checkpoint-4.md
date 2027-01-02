---
slug: aie-checkpoint-4
title: 'Checkpoint: A travel booker'
objectives:
- Tools and agents
concepts:
- tool-using-agents
- ai-loop
- ai-stop
- ai-chain-risk
- building-on-foundation-models
exercises:
- key: field-01
  concept: tool-using-agents
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A flight tool returns a temporary hold. What may the assistant report?
  reference_answer: A hold can expire without payment.
  format: choice
  options:
  - text: A reservation is on hold
    correct: true
  - text: A paid ticket was issued
    note: A hold can expire without payment.
- key: field-02
  concept: ai-loop
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The hotel reports zero rooms. What is the next useful observation to request from the traveler?
  reference_answer: A new constraint can make a different search useful.
  format: choice
  options:
  - text: Whether nearby towns are acceptable
    correct: true
  - text: Whether to pretend the booking succeeded
    note: A new constraint can make a different search useful.
- key: field-03
  concept: ai-stop
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A purchase request times out. What should the booker consult before repeating it?
  reference_answer: The first purchase may already exist.
  format: choice
  options:
  - text: Booking status for that request
    correct: true
  - text: The marketing copy
    note: The first purchase may already exist.
- key: field-04
  concept: ai-chain-risk
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Of 100 journeys, 80 clear booking and half of those clear payment. How many complete both?
  reference_answer: Half of 80 is 40.
  format: numeric
  answer: 40
  tolerance: 0
- key: field-05
  concept: building-on-foundation-models
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A fare rule always adds exactly 8 credits per bag. Which implementation is easiest to verify?
  reference_answer: The rule is deterministic.
  format: choice
  options:
  - text: Multiply the count by 8
    correct: true
  - text: Ask an agent to estimate a total
    note: The rule is deterministic.
- key: field-06
  concept: tool-using-agents
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A travel service rejects 7 of 30 proposed actions before execution. How many are executed if all others
    run?
  reference_answer: Thirty minus seven leaves twenty-three.
  format: numeric
  answer: 23
  tolerance: 0
- key: field-07
  concept: ai-loop
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Each fare comparison takes two lookups. Four comparisons and one final booking require how many calls?
  reference_answer: Four pairs plus one booking make nine calls.
  format: numeric
  answer: 9
  tolerance: 0
- key: field-08
  concept: ai-stop
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A budget permits five total actions. Two searches and two status reads have occurred. How many remain?
  reference_answer: All four counts consume the same budget.
  format: numeric
  answer: 1
  tolerance: 0
- key: field-09
  concept: ai-chain-risk
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Two travel sites use one ticketing service. Why might both fail together?
  reference_answer: Common infrastructure creates dependence.
  format: choice
  options:
  - text: A shared service disruption
    correct: true
  - text: Different color schemes
    note: Common infrastructure creates dependence.
- key: field-10
  concept: building-on-foundation-models
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A customer disputes the fairness of a penalty and policy assigns discretion to a manager. Who resolves
    it?
  reference_answer: The decision requires accountable judgment.
  format: choice
  options:
  - text: The designated manager
    correct: true
  - text: An itinerary generator
    note: The decision requires accountable judgment.
---

## A travel booker {#brief}
<!-- locator: Field test -->
<!-- short -->

Apply what you learned about tools and agents in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## A travel booker {#read}
<!-- locator: Full text -->

Apply what you learned about tools and agents in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
