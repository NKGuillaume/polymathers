---
slug: calc-incident-5
title: 'Incident: Nine billion users by June'
objectives:
- What assumption does the growth forecast make?
- What would show the rule has stopped fitting?
concepts:
- growth-limits
exercises:
- key: case
  concept: growth-limits
  kind: check
  dimension: application
  format: steps
  reference_answer: The forecast assumes unlimited room. A population or market ceiling makes 9 billion impossible.
  difficulty: 2
  prompt: A growth forecast says the app will have 9 billion users by June.
  code:
  - Current users are 2 million
  - Recent monthly growth looks exponential
  - Forecast extends the same rate to June
  - Result is 9 billion users
  solved:
  - The rule assumes unlimited room
  - World population is about 8 billion
  - The forecast has left the model
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The rule assumes unlimited room
    wrong:
    - t: The computer rounded the rate
      note: Rounding does not create billions of extra users.
    reply: Pure exponential growth has no ceiling.
  - kind: line
    isLog: true
    ask: Which reading shows the rule has stopped fitting?
    right: 4
    miss: Look for a result past a real ceiling.
    reply: Result is 9 billion users
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that the addressable market really is larger than 9 billion
    wrong:
    - t: A prettier chart of the same curve
      note: A chart does not remove a ceiling.
    reply: A real ceiling is what the rule ignored.

- key: end-case
  concept: growth-limits
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The forecast says 9 billion users. Which assumption has failed?
  options:
  - text: Unlimited room
    correct: true
  - text: The chart used the wrong color
    note: Color does not create users.
  reference_answer: The rule assumed no ceiling.
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: growth-limits -->
<!-- short -->

The forecast says 9 billion users by June. What would make that number impossible?

## The diagnosis {#principle}
<!-- locator: The diagnosis -->
<!-- concept: growth-limits -->
<!-- short -->

The curve was fitted on recent growth and extended. The extension assumes the same rate can continue without a ceiling. A population or a market has one. Once the forecast passes that ceiling, the rule has stopped fitting.

<!-- task: case -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: growth-limits -->

A forecast that passes a real ceiling has left the model. Name the ceiling before you extend the curve.
