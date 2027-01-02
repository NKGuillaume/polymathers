---
slug: aie-25-building-on-foundation-models
title: The simplest version that passes
objectives:
- A student selects a department from three known choices. Every choice maps to one fixed address. What is simplest
  to verify?
concepts:
- building-on-foundation-models
exercises:
- key: desk-count
  concept: building-on-foundation-models
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: From 90 tasks, 60 can use a direct lookup. How many need another approach?
  answer: 30
  tolerance: 0
  reference_answer: 90 − 60 = 30.
  difficulty: 1
- key: desk-pair
  concept: building-on-foundation-models
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Route by code”?
  typed: false
  text: 'Category: {{Fixed process}}'
  decoys:
  - Human decision
  reference_answer: “Route by code” belongs under “Fixed process”. Start with the simplest process that meets the
    requirements.
  difficulty: 2
- key: desk-classify
  concept: building-on-foundation-models
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Fixed process” and which under “Human decision”?
  groups:
    Fixed process:
    - Compute total
    Human decision:
    - Resolve appeal
    - Approve exception
  reference_answer: “Compute total” belongs under “Fixed process”. The other examples fit “Human decision”. Start
    with the simplest process that meets the requirements.
  difficulty: 2
- key: desk-repair
  concept: building-on-foundation-models
  kind: check
  dimension: application
  format: fix
  prompt: The simplest version that passes. Which statement needs repair?
  lines:
  - A fee waiver requires a dean’s judgment.
  - Let a form grant every request.
  wrong: 1
  fix: Use a form to collect facts for the dean.
  decoys:
  - Let an agent invent approval criteria.
  replies:
  - piece: Let an agent invent approval criteria.
    note: The form can gather evidence without taking over the decision.
  reference_answer: The form can gather evidence without taking over the decision.
  difficulty: 2
- key: desk-contrast
  concept: building-on-foundation-models
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A job must choose the next tool based on changing observations. What could justify an agent trial?
  options:
  - text: A measured benefit over a fixed workflow
    correct: true
  - text: A more impressive demo alone
    note: Compare outcomes with the simpler baseline.
  reference_answer: Compare outcomes with the simpler baseline.
  difficulty: 3
- key: desk-transfer-case
  concept: building-on-foundation-models
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A calculator must total line items exactly. What should perform the sum?
  options:
  - text: Deterministic arithmetic
    correct: true
  - text: A free-form model answer
    note: Known arithmetic has a direct testable implementation.
  reference_answer: Known arithmetic has a direct testable implementation.
  difficulty: 4
- key: retry-desk-classify
  concept: building-on-foundation-models
  kind: check
  dimension: application
  format: numeric
  prompt: Of 120 tickets, 75 follow fixed rules and 15 others require a person. How many remain for a language-model
    trial?
  answer: 30
  tolerance: 0
  reference_answer: 120 − 75 − 15 = 30.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: building-on-foundation-models
  kind: check
  dimension: application
  difficulty: 2
  prompt: A fixed form solves 100% of the task within budget. Which new evidence could justify added complexity?
  reference_answer: A new capability can justify testing a different approach.
  format: choice
  options:
  - text: A newly required task the form cannot handle
    correct: true
  - text: A preference for more moving parts
    note: A new capability can justify testing a different approach.
  case_of: desk-repair
- key: desk-rule
  concept: building-on-foundation-models
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What is the baseline for an agent proposal?
  reference_answer: A useful comparison addresses the same job and limits.
  format: blanks
  text: 'Answer: {{The simplest working alternative}}'
  decoys:
  - An unrelated benchmark winner
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: building-on-foundation-models -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Start with the simplest process that meets the requirements. Fixed mappings suit forms. Variable wording can justify a model. A changing sequence of tool calls may justify an agent. Reserve contested or high-impact judgments for an accountable person. A foundation model is trained broadly and can be adapted for a new job without starting from scratch.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The form can gather evidence without taking over the decision.

## The simplest version that passes {#read}
<!-- locator: Full text -->

**A student selects a department from three known choices. Every choice maps to one fixed address. What is simplest to verify?** A form and lookup table.

Start with the simplest process that meets the requirements. Fixed mappings suit forms. Variable wording can justify a model. A changing sequence of tool calls may justify an agent. Reserve contested or high-impact judgments for an accountable person. A foundation model is trained broadly and can be adapted for a new job without starting from scratch.

### Worked example
1. Fixed choice → Known mapping → Form
2. Free text → Classify → Test a model
3. Appeal → Judgment → Human review

### Review the claim
A fee waiver requires a dean’s judgment. Use a form to collect facts for the dean. The form can gather evidence without taking over the decision.

### Try another setting
A calculator must total line items exactly. What should perform the sum? Deterministic arithmetic. Known arithmetic has a direct testable implementation.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
