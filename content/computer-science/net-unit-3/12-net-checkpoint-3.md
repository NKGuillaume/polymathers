---
slug: net-checkpoint-3
title: "Checkpoint: An online store"
objectives:
- Can you use the unit without the lesson name?
concepts:
- net-http-req
- net-http-res
- net-http-cache
- net-http2
- net-cdn
- net-lb
- net-ws
- net-json
- net-api
- net-fetch
exercises:
- key: field-01
  concept: net-http-req
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Saving a basket and reading a basket use the same path. Which field marks the save as a write?"
  options:
  - text: "The method"
    correct: true
  - text: "The path"
    note: "The path is shared."
  reference_answer: "The method"
  difficulty: 2
- key: field-02
  concept: net-http-res
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A product page comes back with status 404. What happened to that product?"
  options:
  - text: "Not found"
    correct: true
  - text: "The server crashed"
    note: "404 is not found."
  reference_answer: "Not found"
  difficulty: 2
- key: field-03
  concept: net-http-cache
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A price change went out an hour ago and one shopper still sees the old price. What are they holding?"
  options:
  - text: "A fresh cached copy"
    correct: true
  - text: "The new page"
    note: "Fresh means not fetched again."
  reference_answer: "A fresh cached copy"
  difficulty: 2
- key: field-04
  concept: net-http2
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Twenty product images load on one connection. What did the newer HTTP save?"
  options:
  - text: "Connections"
    correct: true
  - text: "The server's work"
    note: "Many requests, one connection."
  reference_answer: "Connections"
  difficulty: 2
- key: field-05
  concept: net-cdn
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Photos load fast from a nearby city and checkout is slow from another continent. Which is the copy?"
  options:
  - text: "The photos"
    correct: true
  - text: "The checkout"
    note: "The copy is what is close."
  reference_answer: "The photos"
  difficulty: 2
- key: field-06
  concept: net-lb
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Checkout runs on four machines and one has failed its health check. How many should still receive orders?"
  options:
  - text: "3"
    correct: true
  - text: "4"
    note: "Skip the down one."
  reference_answer: "3"
  difficulty: 2
- key: field-07
  concept: net-ws
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A stock count changes and an open cart updates with no new request. What carried it?"
  options:
  - text: "An open socket"
    correct: true
  - text: "A fresh page load"
    note: "Either side can send on an open socket."
  reference_answer: "An open socket"
  difficulty: 2
- key: field-08
  concept: net-json
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'The cart page receives `{"items": [{"sku": "A1", "qty": 2}, {"sku": "B7", "qty": 5}]}`. What is `cart.items[1].qty`?'
  reference_answer: Position 1 is the second article.
  difficulty: 2
  answer: 5
  tolerance: 0
- key: field-09
  concept: net-api
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Checkout was interrupted, and the browser has no idea what got through. What may it repeat without a second
    thought?
  reference_answer: An end state can be set twice. A payment adds up.
  difficulty: 2
  groups:
    Repeat:
    - Reading the delivery options
    - Setting the address to “Main St 5”
    Ask the store first:
    - Paying 40 euros
    - Creating a new order
- key: field-10
  concept: net-fetch
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The store page asks for reviews (250 ms), stock (150 ms) and similar articles (400 ms), all at the same
    moment. How many ms until the last one is in?
  reference_answer: They overlap, so the slowest decides.
  difficulty: 2
  answer: 400
  tolerance: 0
  unit: ms
---

## An online store {#brief}
<!-- locator: An online store -->
<!-- concept: net-http-req -->
<!-- short -->

**An online store**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
