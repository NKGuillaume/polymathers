---
slug: aie-08-instructions
title: Instructions, task, rules and format
objectives:
- “Help with registration” repeatedly produces essays. What most directly constrains the answer length?
concepts:
- ai-instructions
exercises:
- key: desk-count
  concept: ai-instructions
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Of 24 prompts, 18 specify a fallback. How many leave it unstated?
  answer: 6
  tolerance: 0
  reference_answer: 24 − 18 = 6.
  difficulty: 1
- key: desk-pair
  concept: ai-instructions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Ask for missing term”?
  typed: false
  text: 'Category: {{Behavior rule}}'
  decoys:
  - Output shape
  reference_answer: “Ask for missing term” belongs under “Behavior rule”. A prompt can name the job, the rules and
    the output format.
  difficulty: 2
- key: desk-classify
  concept: ai-instructions
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Behavior rule” and which under “Output shape”?
  groups:
    Behavior rule:
    - Use supplied facts
    Output shape:
    - One sentence
    - Two named fields
  reference_answer: “Use supplied facts” belongs under “Behavior rule”. The other examples fit “Output shape”. A
    prompt can name the job, the rules and the output format.
  difficulty: 2
- key: desk-repair
  concept: ai-instructions
  kind: check
  dimension: application
  format: fix
  prompt: Instructions, task, rules and format. Which statement needs repair?
  lines:
  - When no source exists, guess a date.
  - A prompt requires a source for each date.
  wrong: 0
  fix: If unsupported, request the notice.
  decoys:
  - Give a date without a link.
  replies:
  - piece: Give a date without a link.
    note: The missing-evidence branch must honor the same rule.
  reference_answer: The missing-evidence branch must honor the same rule.
  difficulty: 2
- key: desk-contrast
  concept: ai-instructions
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A user asks for a summary without a language preference. Which rule removes the ambiguity?
  options:
  - text: Use the language of the request
    correct: true
  - text: Be concise
    note: A length instruction leaves language undecided.
  reference_answer: A length instruction leaves language undecided.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-instructions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A recipe bot must avoid guessing quantities. What belongs in its instructions?
  options:
  - text: Ask when the amount is absent
    correct: true
  - text: Use a typical portion silently
    note: An explicit fallback makes the omission testable.
  reference_answer: An explicit fallback makes the omission testable.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-instructions
  kind: check
  dimension: application
  format: numeric
  prompt: A checklist requires task, evidence rule, missing-data behavior and output format. The prompt specifies
    only task and format. How many elements are missing?
  answer: 2
  tolerance: 0
  reference_answer: 4 − 2 = 2.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-instructions
  kind: check
  dimension: application
  difficulty: 2
  prompt: A support answer must be short and cite the rule. Which instruction is easier to score?
  reference_answer: Both limits are observable.
  format: choice
  options:
  - text: At most 40 words and one policy link
    correct: true
  - text: Keep it pretty short and convincing
    note: Both limits are observable.
  case_of: desk-repair
- key: desk-rule
  concept: ai-instructions
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: “Use only the supplied passage” serves which purpose?
  reference_answer: It specifies permitted information, leaving length undecided.
  format: blanks
  text: 'Answer: {{Evidence constraint}}'
  decoys:
  - Word limit
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-instructions -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A prompt can name the job, the rules and the output format. Make a missing fact a branch with an explicit response. For example, extract a deadline from the notice and return one date, or ask for the term if several dates qualify.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The missing-evidence branch must honor the same rule.

## Instructions, task, rules and format {#read}
<!-- locator: Full text -->

**“Help with registration” repeatedly produces essays. What most directly constrains the answer length?** Specify one sentence.

A prompt can name the job, the rules and the output format. Make a missing fact a branch with an explicit response. For example, extract a deadline from the notice and return one date, or ask for the term if several dates qualify.

### Worked example
1. Task only → Find deadline → Many styles
2. Add rule → Term unclear → Clarify
3. Add format → One match → One date

### Review the claim
A prompt requires a source for each date. If unsupported, request the notice. The missing-evidence branch must honor the same rule.

### Try another setting
A recipe bot must avoid guessing quantities. What belongs in its instructions? Ask when the amount is absent. An explicit fallback makes the omission testable.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
