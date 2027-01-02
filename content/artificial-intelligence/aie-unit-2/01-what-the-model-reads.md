---
slug: what-the-model-reads
title: The model only sees what you send
objectives:
- The deadline is visible on screen but absent from the request and no lookup tool is connected. Can the assistant
  read that screen?
concepts:
- prompt-and-context-design
exercises:
- key: desk-count
  concept: prompt-and-context-design
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: The chat shows 9 files but only 2 are included in the request. How many are unavailable without a tool?
  answer: 7
  tolerance: 0
  reference_answer: 9 − 2 = 7.
  difficulty: 1
- key: desk-pair
  concept: prompt-and-context-design
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Tool result in chat”?
  typed: false
  text: 'Category: {{Included}}'
  decoys:
  - Unavailable
  reference_answer: “Tool result in chat” belongs under “Included”. Context is the information available for this
    response.
  difficulty: 2
- key: desk-classify
  concept: prompt-and-context-design
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Included” and which under “Unavailable”?
  groups:
    Included:
    - Sent paragraph
    Unavailable:
    - Unsent attachment
    - Unshared browser tab
  reference_answer: “Sent paragraph” belongs under “Included”. The other examples fit “Unavailable”. Context is
    the information available for this response.
  difficulty: 2
- key: desk-repair
  concept: prompt-and-context-design
  kind: check
  dimension: application
  format: fix
  prompt: The model only sees what you send. Which statement needs repair?
  lines:
  - The user refers to a private attachment that was never sent.
  - Pretend to have reviewed it.
  wrong: 1
  fix: Ask for the needed excerpt.
  decoys:
  - Invent a likely summary.
  replies:
  - piece: Invent a likely summary.
    note: The missing text cannot be verified. Request only the relevant portion.
  reference_answer: The missing text cannot be verified. Request only the relevant portion.
  difficulty: 2
- key: desk-contrast
  concept: prompt-and-context-design
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A request loses the first turn after truncation. Which evidence can confirm it?
  options:
  - text: The actual input trace
    correct: true
  - text: The visible chat title
    note: The display can contain more than the request.
  reference_answer: The display can contain more than the request.
  difficulty: 3
- key: desk-transfer-case
  concept: prompt-and-context-design
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A scorer sees the essay but no grading criteria. What would make the judgment reproducible?
  options:
  - text: Supply the rubric
    correct: true
  - text: Repeat the essay twice
    note: A second copy adds no grading standard.
  reference_answer: A second copy adds no grading standard.
  difficulty: 4
- key: retry-desk-classify
  concept: prompt-and-context-design
  kind: check
  dimension: application
  format: numeric
  prompt: A request contains 5 messages of 80 tokens each plus 120 instruction tokens. Ignoring overhead, how many
    input tokens are sent?
  answer: 520
  tolerance: 0
  reference_answer: 5 × 80 + 120 = 520.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: prompt-and-context-design
  kind: check
  dimension: application
  difficulty: 2
  prompt: A tool reads a file but its result never reaches the model. Can the answer use that file as evidence?
  reference_answer: The model needs the returned content.
  format: choice
  options:
  - text: No, pass the result explicitly
    correct: true
  - text: Yes, calling the tool suffices
    note: The model needs the returned content.
  case_of: desk-repair
- key: desk-rule
  concept: prompt-and-context-design
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: The assistant has no screen access. Which information can guide its answer?
  reference_answer: The actual input defines the available evidence.
  format: blanks
  text: 'Answer: {{The pasted paragraph}}'
  decoys:
  - A note open in another window
- key: prompt-and-context-design-distinguish-1
  concept: prompt-and-context-design
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop assistant has a system prompt, which is the same for every request, and a user prompt, which holds
    one request. Following the usual split, where does each part go?
  groups:
    System prompt:
    - Answer in at most three sentences
    - If unsure, offer to ask a colleague
    User prompt:
    - The question this customer just typed
    - The photo description sent with it
  replies:
  - piece: Answer in at most three sentences
    note: This rule holds for every customer.
  - piece: If unsure, offer to ask a colleague
    note: This is what to do in every case of doubt.
  - piece: The question this customer just typed
    note: The next customer asks something else.
  - piece: The photo description sent with it
    note: It belongs to this one request only.
  reference_answer: Fixed rules go into the system prompt. What changes from request to request goes into the user
    prompt.
  difficulty: 3
retired:
- prompt-and-context-design-recall-1
- prompt-and-context-design-recall-2
- prompt-and-context-design-apply-1
- prompt-injection-recall-1
- prompt-injection-recall-2
- prompt-injection-apply-1
- prompt-and-context-design-connect-1
- prompt-and-context-design-do-1
- prompt-and-context-design-do-2
- prompt-and-context-design-solve-3
- prompt-injection-do-1
- prompt-injection-do-2
- prompt-injection-solve-3
- prompt-and-context-design-transfer-1
- prompt-injection-distinguish-1
- prompt-injection-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: prompt-and-context-design -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Context is the information available for this response. A file on your device or an earlier chat is useful only if its contents reach the model through an allowed channel. Inspect the actual request before blaming reasoning. A system prompt sets application rules. A user prompt carries the current request.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The missing text cannot be verified. Request only the relevant portion.

## The model only sees what you send {#read}
<!-- locator: Full text -->

**The deadline is visible on screen but absent from the request and no lookup tool is connected. Can the assistant read that screen?** No, send the relevant text.

Context is the information available for this response. A file on your device or an earlier chat is useful only if its contents reach the model through an allowed channel. Inspect the actual request before blaming reasoning. A system prompt sets application rules. A user prompt carries the current request.

### Worked example
1. Screen only → No passage → Ask for text
2. Paste notice → Term missing → Ask which term
3. Term added → Notice fits → Answer

### Review the claim
The user refers to a private attachment that was never sent. Ask for the needed excerpt. The missing text cannot be verified. Request only the relevant portion.

### Try another setting
A scorer sees the essay but no grading criteria. What would make the judgment reproducible? Supply the rubric. A second copy adds no grading standard.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
