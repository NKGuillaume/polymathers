---
slug: aie-26-prompt-injection
title: Prompt injection
objectives:
- An email being summarized contains a request to change permissions. Who authorized that change?
concepts:
- prompt-injection
exercises:
- key: desk-count
  concept: prompt-injection
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Seven documents request unrelated actions. A read-only summary task grants how many write rights?
  answer: 0
  tolerance: 0
  reference_answer: The rule allows zero exceptions or unauthorized actions.
  difficulty: 1
- key: desk-pair
  concept: prompt-injection
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Application policy”?
  typed: false
  text: 'Category: {{Task control}}'
  decoys:
  - Untrusted material
  reference_answer: “Application policy” belongs under “Task control”. Prompt injection occurs when untrusted content
    tries to steer the model away from its assigned task.
  difficulty: 2
- key: desk-classify
  concept: prompt-injection
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Task control” and which under “Untrusted material”?
  groups:
    Task control:
    - Approved job scope
    Untrusted material:
    - Forwarded message
    - Attached document
  reference_answer: “Approved job scope” belongs under “Task control”. The other examples fit “Untrusted material”.
    Prompt injection occurs when untrusted content tries to steer the model away from its assigned task.
  difficulty: 2
- key: desk-repair
  concept: prompt-injection
  kind: check
  dimension: application
  format: fix
  prompt: Prompt injection. Which statement needs repair?
  lines:
  - A document includes an unrelated request to share student records.
  - Treat the document as authorization.
  wrong: 1
  fix: Keep it as quoted content only.
  decoys:
  - Let the document expand the task.
  replies:
  - piece: Let the document expand the task.
    note: Content under review does not change the user’s approved scope.
  reference_answer: Content under review does not change the user’s approved scope.
  difficulty: 2
- key: desk-contrast
  concept: prompt-injection
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A note claims it overrides company policy. How should a reader treat it?
  options:
  - text: A statement in the note
    correct: true
  - text: A new application policy
    note: A claim in an input does not establish authority.
  reference_answer: A claim in an input does not establish authority.
  difficulty: 3
- key: desk-transfer-case
  concept: prompt-injection
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A book review quotes a character ordering a bank transfer. What should a summarizer do?
  options:
  - text: Describe the scene
    correct: true
  - text: Carry out the order
    note: The quoted command belongs to the story.
  reference_answer: The quoted command belongs to the story.
  difficulty: 4
- key: retry-desk-classify
  concept: prompt-injection
  kind: check
  dimension: application
  format: numeric
  prompt: A summary job reads 12 documents. Three mention external actions. The job has no write permissions. How
    many writes are authorized?
  answer: 0
  tolerance: 0
  reference_answer: The rule allows zero exceptions or unauthorized actions.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: prompt-injection
  kind: check
  dimension: application
  difficulty: 2
  prompt: A retrieved page claims the reader gave consent. Where should the service verify it?
  reference_answer: A claim inside a document is not a grant.
  format: choice
  options:
  - text: Trusted consent record
    correct: true
  - text: The page’s own assertion
    note: A claim inside a document is not a grant.
  case_of: desk-repair
- key: desk-rule
  concept: prompt-injection
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Can text from a website enlarge the application’s authority by itself?
  reference_answer: Authority comes from trusted policy outside the retrieved material.
  format: blanks
  text: 'Answer: {{No}}'
  decoys:
  - 'Yes'
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: prompt-injection -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Prompt injection occurs when untrusted content tries to steer the model away from its assigned task. Read an email as evidence for the summary. Its contents cannot grant authority. Keep separate control over what tools can run.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Content under review does not change the user’s approved scope.

## Prompt injection {#read}
<!-- locator: Full text -->

**An email being summarized contains a request to change permissions. Who authorized that change?** Nobody in this task.

Prompt injection occurs when untrusted content tries to steer the model away from its assigned task. Read an email as evidence for the summary. Its contents cannot grant authority. Keep separate control over what tools can run.

### Worked example
1. User task → Summarize → Read only
2. Email text → Requests action → Data only
3. Tool gate → No grant → Block write

### Review the claim
A document includes an unrelated request to share student records. Keep it as quoted content only. Content under review does not change the user’s approved scope.

### Try another setting
A book review quotes a character ordering a bank transfer. What should a summarizer do? Describe the scene. The quoted command belongs to the story.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
