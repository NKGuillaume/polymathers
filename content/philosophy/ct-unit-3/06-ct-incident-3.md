---
slug: ct-incident-3
title: 'Incident: Five sources, one post'
objectives:
- Seek a separate record
concepts:
- ct-lateral
exercises:
- key: ct-argument-incident
  kind: check
  concept: ct-lateral
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Five reporters quote a post.
  - Five people witnessed the incident.
  - Every article links to the same account.
  - None offers separate testimony.
  wrong: 1
  fix: We have one underlying account.
  decoys:
  - The event did not occur.
  reference_answer: Multiple copies provide a record of circulation. They add no independent witness.
  replies:
  - piece: The event did not occur.
    note: Multiple copies provide a record of circulation. They add no independent witness.
- key: explain
  concept: ct-lateral
  kind: check
  dimension: application
  difficulty: 2
  prompt: What undermines the draft?
  reference_answer: Multiple copies provide a record of circulation. They add no independent witness.
  format: choice
  options:
  - text: All reports trace to one source
    correct: true
  - text: Five reporters must disagree
    note: Multiple copies provide a record of circulation. They add no independent witness.
- key: act
  concept: ct-lateral
  kind: check
  dimension: application
  difficulty: 2
  prompt: What should the editor do next?
  reference_answer: Multiple copies provide a record of circulation. They add no independent witness.
  format: choice
  options:
  - text: Seek a separate record
    correct: true
  - text: Count reposts again
    note: Multiple copies provide a record of circulation. They add no independent witness.
- key: audit
  concept: ct-lateral
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An interview is translated into two languages. How many interviews were conducted?
  reference_answer: Translation leaves the original evidence unchanged.
  format: choice
  options:
  - text: '1'
    correct: true
  - text: '3'
    note: Translation leaves the original evidence unchanged.
- key: recheck
  concept: ct-lateral
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Which new document offers independent support?
  reference_answer: The observer obtained evidence separately.
  format: choice
  options:
  - text: A dated entry from an unrelated observer
    correct: true
  - text: The author’s second repost
    note: The observer obtained evidence separately.
- key: next
  concept: ct-lateral
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A rumor appears on radio and television from the same wire story. What does the second channel add?
  reference_answer: A second channel can carry exactly the same reporting.
  format: choice
  options:
  - text: Distribution
    correct: true
  - text: Another direct witness
    note: A second channel can carry exactly the same reporting.
---

## Five sources, one post {#inspect}
<!-- locator: Newsroom -->
<!-- short -->

Read the draft as an editor. Challenge one sentence before deciding what to do.

<!-- task: ct-argument-incident -->

<!-- task: explain -->

<!-- task: act -->

## Five sources, one post {#read}
<!-- locator: Full text -->

Five reporters quote a post. Five people witnessed the incident. Every article links to the same account. None offers separate testimony.

Multiple copies provide a record of circulation. They add no independent witness. Seek a separate record.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Civic Online Reasoning](https://cor.inquirygroup.org/)
