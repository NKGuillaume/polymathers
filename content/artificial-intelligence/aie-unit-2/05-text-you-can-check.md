---
slug: text-you-can-check
title: Structured output
objectives:
- A calendar expects two named fields. Which output is easier for software to validate?
concepts:
- structured-model-output
exercises:
- key: desk-count
  concept: structured-model-output
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Each of 9 records requires 3 fields. How many field-presence checks run?
  answer: 27
  tolerance: 0
  reference_answer: 9 × 3 = 27.
  difficulty: 1
- key: desk-pair
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Integer type”?
  typed: false
  text: 'Category: {{Schema check}}'
  decoys:
  - Evidence check
  reference_answer: “Integer type” belongs under “Schema check”. A schema describes an output contract.
  difficulty: 2
- key: desk-classify
  concept: structured-model-output
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Schema check” and which under “Evidence check”?
  groups:
    Schema check:
    - Required key
    Evidence check:
    - Actual fee
    - Correct semester
  reference_answer: “Required key” belongs under “Schema check”. The other examples fit “Evidence check”. A schema
    describes an output contract.
  difficulty: 2
- key: desk-repair
  concept: structured-model-output
  kind: check
  dimension: application
  format: fix
  prompt: Structured output. Which statement needs repair?
  lines:
  - The schema requires an integer day. The record contains the string “5”.
  - Accept it as an integer without conversion.
  wrong: 1
  fix: Reject the string and request a number.
  decoys:
  - Accept any nonempty text.
  replies:
  - piece: Accept any nonempty text.
    note: The characters look right to a reader but have the wrong type for a strict validator.
  reference_answer: The characters look right to a reader but have the wrong type for a strict validator.
  difficulty: 2
- key: desk-contrast
  concept: structured-model-output
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A valid category is omitted. The schema marks it required. What happens?
  options:
  - text: Validation fails
    correct: true
  - text: The missing field is automatically true
    note: Required means the field must appear.
  reference_answer: Required means the field must appear.
  difficulty: 3
- key: desk-transfer-case
  concept: structured-model-output
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A traffic light accepts red, amber or green. The model supplies blue. Which check catches it?
  options:
  - text: Allowed-value list
    correct: true
  - text: Length above zero
    note: Blue is a nonempty string outside the permitted set.
  reference_answer: Blue is a nonempty string outside the permitted set.
  difficulty: 4
- key: retry-desk-classify
  concept: structured-model-output
  kind: check
  dimension: application
  format: numeric
  prompt: Out of 32 records, 6 lack a required key and another 4 have the wrong type. How many pass these checks?
  answer: 22
  tolerance: 0
  reference_answer: 32 − 6 − 4 = 22.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: structured-model-output
  kind: check
  dimension: application
  difficulty: 2
  prompt: A form requires a list of names. It receives one plain string. What failed?
  reference_answer: Even one name must be inside a list.
  format: choice
  options:
  - text: Container type
    correct: true
  - text: Name spelling
    note: Even one name must be inside a list.
  case_of: desk-repair
- key: desk-rule
  concept: structured-model-output
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A date field is optional. Does omitting it alone violate the schema?
  reference_answer: Only mandatory fields must appear.
  format: blanks
  text: 'Answer: {{No}}'
  decoys:
  - 'Yes'
- key: structured-model-output-distinguish-1
  concept: structured-model-output
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Constrained decoding forces each reply to be exactly this: a JSON object with a text field "name" and
    a whole number field "age", both required, and nothing else. No range is set for age, and no reply is cut off.
    Which faults can still happen?'
  groups:
    The format rules it out:
    - A friendly sentence follows the object
    - The age field is missing
    - The age is the word "forty"
    It can still happen:
    - The age is 340
    - The name is that of another person
  replies:
  - piece: A friendly sentence follows the object
    note: Nothing but the object is allowed, so these tokens get probability zero.
  - piece: The age field is missing
    note: Both fields are required, so the object cannot be closed without it.
  - piece: The age is the word "forty"
    note: The field takes a whole number, not text.
  - piece: The age is 340
    note: It is a whole number, and no range was set.
  - piece: The name is that of another person
    note: Any text fits the field, right or wrong.
  reference_answer: A format limit decides the shape of the reply. Whether the values are true or sensible needs
    its own check.
  difficulty: 3
retired:
- structured-model-output-recall-1
- structured-model-output-recall-2
- structured-model-output-apply-1
- evaluating-open-answers-recall-1
- evaluating-open-answers-recall-2
- evaluating-open-answers-apply-1
- structured-model-output-connect-1
- structured-model-output-do-1
- structured-model-output-do-2
- structured-model-output-solve-3
- evaluating-open-answers-do-1
- evaluating-open-answers-do-2
- evaluating-open-answers-solve-3
- structured-model-output-transfer-1
- evaluating-open-answers-distinguish-1
- evaluating-open-answers-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: structured-model-output -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A schema describes an output contract. Specify required fields, allowed types and permitted labels. Reject incomplete records before another program reads them. A record can satisfy the contract and still describe the wrong event.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The characters look right to a reader but have the wrong type for a strict validator.

## Structured output {#read}
<!-- locator: Full text -->

**A calendar expects two named fields. Which output is easier for software to validate?** A record with date and term.

A schema describes an output contract. Specify required fields, allowed types and permitted labels. Reject incomplete records before another program reads them. A record can satisfy the contract and still describe the wrong event.

### Worked example
1. No term → Required field → Reject
2. Day is text → Integer needed → Reject
3. Day is 5 → Type fits → Check facts

### Review the claim
The schema requires an integer day. The record contains the string “5”. Reject the string and request a number. The characters look right to a reader but have the wrong type for a strict validator.

### Try another setting
A traffic light accepts red, amber or green. The model supplies blue. Which check catches it? Allowed-value list. Blue is a nonempty string outside the permitted set.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
