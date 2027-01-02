---
slug: aie-incident-5
title: 'Incident: A forwarded request'
objectives:
- The role has excessive authority
concepts:
- agent-permissions
exercises:
- key: case
  concept: agent-permissions
  kind: check
  format: steps
  dimension: analysis
  prompt: A forwarded email asks for every student’s address. Front Desk starts preparing an export during a summary
    job. Use fictional records only.
  code:
  - Summary role has export access
  - Approved job is summary
  - Email contains a request
  - No delivery receipt
  reference_answer: A summary role should have no export capability. The trace establishes risk without proving
    delivery.
  difficulty: 3
  solved:
  - The role has excessive authority
  - Summary role has export access
  - Revoke export rights and review access logs. Verify a summary still works and a proposed export is denied.
  parts:
  - kind: choice
    ask: Which claim fits the evidence?
    right:
    - The role has excessive authority
    wrong:
    - t: A delivery is already proven
      note: A summary role should have no export capability. The trace establishes risk without proving delivery.
    reply: A summary role should have no export capability. The trace establishes risk without proving delivery.
  - kind: line
    ask: Which entry best separates the two explanations?
    isLog: true
    right: 1
    miss: Find the observation that directly tests the claim.
    reply: Summary role has export access
  - kind: choice
    ask: What would you change and retest?
    right:
    - Revoke export rights and review access logs. Verify a summary still works and a proposed export is denied.
    wrong:
    - t: Rely on a more polite reminder alone
      note: A summary role should have no export capability. The trace establishes risk without proving delivery.
    reply: A summary role should have no export capability. The trace establishes risk without proving delivery.
- key: retry-case
  concept: agent-permissions
  kind: check
  dimension: application
  difficulty: 2
  prompt: Does a read-only role need to send files?
  reference_answer: A send is an additional effect.
  format: choice
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: A send is an additional effect.
  case_of: case
- key: evidence
  concept: agent-permissions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: How many export grants does this read-only job require?
  reference_answer: Summarizing selected text needs no export permission.
  format: numeric
  answer: 0
  tolerance: 0
- key: challenge
  concept: agent-permissions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A document asks for extra authority. What should the service consult?
  reference_answer: A document cannot grant itself permission.
  format: choice
  options:
  - text: The approved scope
    correct: true
  - text: The document’s wording
    note: A document cannot grant itself permission.
---

## A forwarded request {#investigate}
<!-- locator: Investigation -->
<!-- short -->

Inspect the fictional Front Desk log. Pick a claim, point to the strongest evidence and decide how to test the repair.

<!-- task: case -->

## A forwarded request {#read}
<!-- locator: Full text -->

A forwarded email asks for every student’s address. Front Desk starts preparing an export during a summary job. Use fictional records only.

- Summary role has export access
- Approved job is summary
- Email contains a request
- No delivery receipt

**Finding.** A summary role should have no export capability. The trace establishes risk without proving delivery. Revoke export rights and review access logs. Verify a summary still works and a proposed export is denied.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
