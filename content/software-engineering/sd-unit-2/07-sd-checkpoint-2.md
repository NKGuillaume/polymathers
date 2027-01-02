---
slug: sd-checkpoint-2
title: "Checkpoint: Unit 2"
objectives:
- Can you use the unit without the lesson name?
concepts:
- information-hiding
- layers
- general-interfaces
- pass-through
- abstractions
exercises:
- key: field-01
  concept: layers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A class only renames methods from the class below. What does that class hide?"
  reference_answer: "Nothing"
  options:
  - text: "Nothing"
    correct: true
  - text: "The storage format"
    note: "That does not address the decision."
  difficulty: 2
- key: field-02
  concept: general-interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An options object supports three formats and the product uses one. What is unused?"
  reference_answer: "Two of the formats"
  options:
  - text: "Two of the formats"
    correct: true
  - text: "The one format in use"
    note: "That does not address the decision."
  difficulty: 2
- key: field-03
  concept: layers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The page rejects dates the database would accept. Which side is missing the rule the other side uses?"
  reference_answer: "Next to the rule"
  options:
  - text: "Next to the rule"
    correct: true
  - text: "Stay in the page"
    note: "That does not address the decision."
  difficulty: 2
- key: field-04
  concept: pass-through
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A function body is one call with the same arguments. What does the function add?"
  reference_answer: "Nothing"
  options:
  - text: "Nothing"
    correct: true
  - text: "A hidden decision"
    note: "That does not address the decision."
  difficulty: 2
- key: field-05
  concept: abstractions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A wrapper exposes every field of the thing it wraps. Is the wrapper simpler than what it hides?"
  reference_answer: "No"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "That does not address the decision."
  difficulty: 2
- key: field-inc
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A storage choice was visible to three callers and a format change broke all three. What should have stayed inside the module?"
  reference_answer: "Nothing"
  options:
  - text: "Nothing"
    correct: true
  - text: "A hidden storage decision"
    note: "That does not address the decision."
  difficulty: 2
---

## Checkpoint: Unit 2 {#prediction}
<!-- locator: Checkpoint -->
<!-- concept: layers -->
<!-- short -->

A change is harder than it should be. Which decision is in the wrong place?

### Try it
A change is harder than it should be. Which decision is in the wrong place?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: layers -->
<!-- short -->

Name the decision, count the places it lives, and move it to the place that should own it.

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: layers -->
<!-- short -->

Which check fails first if the claim is false?

## Checkpoint: Unit 2 {#read}
<!-- locator: Full text -->

A decision in one place needs one edit. A decision in many places needs many.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What would change your mind about where this decision belongs?
