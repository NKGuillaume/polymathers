---
slug: calc-26-where-a-growth-rule-stops-fitting
title: Where a growth rule stops fitting
objectives:
- What assumption does pure exponential growth make?
- What observation would show that the rule has stopped fitting?
concepts:
- growth-limits
exercises:
- key: trace
  concept: growth-limits
  kind: check
  dimension: application
  format: order
  prompt: Build the steps that test whether exponential growth still fits.
  items:
  - Write the assumption the rule needs
  - Name a ceiling the real system has
  - Ask what the data would look like once the ceiling matters
  reference_answer: Name the unlimited-room assumption, name a real ceiling, predict the bend in the data.
  difficulty: 2
- key: measure
  concept: growth-limits
  kind: check
  dimension: application
  format: numeric
  prompt: A market has 1000 possible users. The forecast says 2000 by next month. How many above the ceiling is that forecast?
  answer: 1000
  tolerance: 0
  reference_answer: 2000 minus 1000 is 1000 above the market size.
  difficulty: 2
- key: repair
  concept: growth-limits
  kind: check
  dimension: application
  prompt: Find the faulty claim and replace it.
  reference_answer: Exponential growth assumes no ceiling. A market has one.
  difficulty: 2
  format: fix
  lines:
  - Pure exponential growth assumes unlimited room
  - A market of a fixed size has no ceiling
  - Once the ceiling matters the curve bends
  wrong: 1
  fix: A market of a fixed size has a ceiling
  decoys:
  - A market of a fixed size has no ceiling
  replies:
  - piece: A market of a fixed size has no ceiling
    note: Fixed size is the ceiling.
- key: decision
  concept: growth-limits
  kind: check
  dimension: application
  prompt: Which observation shows the exponential rule has stopped fitting?
  reference_answer: The log plot bends downward as the amount approaches a known ceiling.
  difficulty: 2
  format: blanks
  text: The log plot {{bends downward near a known ceiling}}.
  decoys:
  - stays perfectly straight past the market size
  replies:
  - piece: stays perfectly straight past the market size
    note: A straight log plot past a real ceiling is the claim failing, not confirming.
- key: new-case
  concept: growth-limits
  kind: check
  dimension: application
  format: numeric
  prompt: Forecast says 9 billion users. World population is about 8 billion. How many billion above a hard population ceiling?
  answer: 1
  tolerance: 0
  reference_answer: 9 minus 8 is 1 billion above a population ceiling.
  difficulty: 2

- key: end-check
  concept: growth-limits
  kind: end_check
  stage: apply
  dimension: application
  prompt: What does pure exponential growth assume?
  format: choice
  options:
  - text: Unlimited room
    correct: true
  - text: A fixed market size
    note: Fixed size is a ceiling.
  reference_answer: Pure exponential growth assumes no ceiling.
  difficulty: 2
- key: growth-limits-contrast
  concept: growth-limits
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 3
  prompt: Which pattern contradicts a constant positive relative growth rate?
  reference_answer: A fixed gain on twice the amount halves the relative rate.
  format: choice
  options:
  - text: The amount doubles while the absolute gain per hour stays fixed
    correct: true
  - text: The amount and its gain per hour both double
    note: A fixed gain on twice the amount halves the relative rate.
- key: growth-limits-field
  concept: growth-limits
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 3
  prompt: A hall has 250 seats and 235 distinct confirmed bookings. How many of 40 additional bookings
    cannot fit?
  reference_answer: Only 15 more fit. Subtract 15 from 40.
  format: numeric
  answer: 25.0
  tolerance: 0
- key: growth-limits-practice
  concept: growth-limits
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An island has 800 residents. If 620 already use a service, how many residents remain available
    to join?
  reference_answer: Subtract current users from the population.
  format: numeric
  answer: 180.0
  tolerance: 0
- key: growth-limits-revisit
  concept: growth-limits
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A model triples 60 customers in a month. With a hard cap of 150, by how many customers does
    the prediction exceed the cap?
  reference_answer: The prediction is 180 and the cap is 150.
  format: numeric
  answer: 30.0
  tolerance: 0
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: growth-limits -->
<!-- short -->

An AI says the app will have 9 billion users by June. What assumption is that forecast making?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: growth-limits -->
<!-- short -->

Pure exponential growth assumes unlimited room. A market, a population, or a resource has a ceiling. When the amount approaches that ceiling, the rate must slow and the log plot bends. The rule has stopped fitting when the forecast exceeds a real limit or the data bend.

### Follow the rule
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: growth-limits -->
<!-- short -->

**An AI writes: the market is a fixed size, so there is no ceiling. Which word fails?**

Fixed size is the ceiling. The forecast cannot pass it without leaving the model.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: growth-limits -->

A growth rule is a claim about the world, not a formula that must continue. The test is whether the assumption still holds. Name the ceiling, then ask whether the next data point is still consistent with unlimited room.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: growth-limits -->

What would you hand to an AI to check, and what ceiling would you keep for a person to set?
