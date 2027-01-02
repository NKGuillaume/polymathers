---
slug: sd-checkpoint-3
title: "Checkpoint: Unit 3"
objectives:
- Can you use the unit without the lesson name?
concepts:
- information-hiding
- pulling-complexity-down
- errors
- exceptions
- configuration
- consistency
exercises:
- key: field-01
  concept: pulling-complexity-down
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Eight handlers each contain the same retry loop. Where should that loop live?"
  reference_answer: "Inside the module they call"
  options:
  - text: "Inside the module they call"
    correct: true
  - text: "In each handler"
    note: "That does not address the decision."
  difficulty: 2
- key: field-02
  concept: errors
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A client can refresh an expired token itself. Should callers see the expiry?"
  reference_answer: "No"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "That does not address the decision."
  difficulty: 2
- key: field-03
  concept: exceptions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A shopper enters a code that is often absent. The lookup throws on absence. What result would keep the normal path free of a catch?"
  reference_answer: "A return value that says not found"
  options:
  - text: "A return value that says not found"
    correct: true
  - text: "Another exception type"
    note: "That does not address the decision."
  difficulty: 2
- key: field-04
  concept: configuration
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A flag has been true in every environment for a year. What should it become?"
  reference_answer: "A constant"
  options:
  - text: "A constant"
    correct: true
  - text: "Another setting"
    note: "That does not address the decision."
  difficulty: 2
- key: field-05
  concept: consistency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two modules call the same idea getUser and fetchPerson. What should a reader be able to do?"
  reference_answer: "Predict the next name"
  options:
  - text: "Predict the next name"
    correct: true
  - text: "Learn both names"
    note: "That does not address the decision."
  difficulty: 2
- key: field-inc
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An internal retry policy was documented for callers and half of them implemented it differently. What should callers not have been able to see?"
  reference_answer: "One endpoint kept the old rule"
  options:
  - text: "One endpoint kept the old rule"
    correct: true
  - text: "The endpoints loaded faster"
    note: "That does not address the decision."
  difficulty: 2
---

## Checkpoint: Unit 3 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: pulling-complexity-down -->
<!-- short -->

A change is harder than it should be. Which decision is in the wrong place?

### Try it
A change is harder than it should be. Which decision is in the wrong place?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: pulling-complexity-down -->
<!-- short -->

Name the decision, count the places it lives, and move it to the place that should own it.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: pulling-complexity-down -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 3 {#read}
<!-- locator: Full text -->

A decision in one place needs one edit. A decision in many places needs many.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about where this decision belongs?
