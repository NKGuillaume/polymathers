---
slug: systems-checkpoint-1
title: 'Checkpoint: A pizza chain'
objectives:
- What would change if you were off by ten times?
concepts:
- system-requirements
- capacity-estimates
- rpc-and-rest
- api-contracts
exercises:
- key: field-01
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  prompt: A pizza chain offers pickup. Which decision changes who may collect an order?
  reference_answer: The delegate rule changes access checks.
  difficulty: 2
  format: choice
  options:
  - text: Whether a named delegate may collect it
    correct: true
  - text: The color of the receipt
    note: The delegate rule changes access checks.
- key: field-02
  concept: capacity-estimates
  kind: end_check
  stage: apply
  dimension: application
  prompt: A halftime offer receives 3600 orders in two minutes. Average orders per second?
  reference_answer: There are 120 seconds.
  difficulty: 2
  format: numeric
  answer: 30
  tolerance: 0
- key: field-03
  concept: rpc-and-rest
  kind: end_check
  stage: apply
  dimension: application
  prompt: A store tablet gets 404 for a pizza order. What can it infer?
  reference_answer: A status code is part of a reply.
  difficulty: 2
  format: choice
  options:
  - text: A responder reported the order missing
    correct: true
  - text: There was no response at all
    note: A status code is part of a reply.
- key: field-04
  concept: api-contracts
  kind: end_check
  stage: apply
  dimension: application
  prompt: A menu has 86 pizzas and returns 20 per page. Total calls for a complete list?
  reference_answer: Four full pages and six entries remain.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: field-05
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  prompt: Delivery must succeed within 30 minutes for 98 of 100 orders. How many may exceed 30 minutes in
    that sample?
  reference_answer: The requirement permits two late deliveries.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: field-06
  concept: capacity-estimates
  kind: end_check
  stage: apply
  dimension: application
  prompt: Archiving one month of pizza receipts uses 600 MB. A branch has 3 decimal GB free. How many whole
    months fit?
  reference_answer: Divide 3000 MB by 600.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: field-07
  concept: rpc-and-rest
  kind: end_check
  stage: apply
  dimension: application
  prompt: Twelve kiosks each fetch menu and stock once. Total calls?
  reference_answer: Two reads per kiosk.
  difficulty: 2
  format: numeric
  answer: 24
  tolerance: 0
- key: field-08
  concept: api-contracts
  kind: end_check
  stage: apply
  dimension: application
  prompt: A shop code is already registered. Which contract protects the first shop?
  reference_answer: A unique name must keep its original owner.
  difficulty: 2
  format: choice
  options:
  - text: Overwrite its menu
    note: A unique name must keep its original owner.
  - text: Report a conflict
    correct: true
- key: field-09
  concept: capacity-estimates
  kind: end_check
  stage: apply
  dimension: application
  prompt: The kitchen handles 25 tickets per minute. Forecasts range from 12 to 40. How far above capacity
    is the upper estimate per minute?
  reference_answer: Subtract 25 from 40.
  difficulty: 2
  format: numeric
  answer: 15
  tolerance: 0
- key: field-10
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which detail changes storage requirements most?
  reference_answer: Retention multiplies stored records.
  difficulty: 2
  format: choice
  options:
  - text: Keeping receipts for seven years
    correct: true
  - text: The wording on a button
    note: Retention multiplies stored records.
---

## A pizza chain {#brief}
<!-- locator: A pizza chain -->

<!-- short -->

**A pizza chain**

Size a pizza chain’s ordering service. Separate what customers must be able to do from the rate at which they need to do it.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What would change if you were off by ten times?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
