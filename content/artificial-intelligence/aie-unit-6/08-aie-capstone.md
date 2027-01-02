---
slug: aie-capstone
title: 'Capstone: Build Front Desk'
concepts:
- ai-delegation
objectives:
- Build and test a public information assistant without granting access to student records.
exercises:
- key: route
  concept: ai-delegation
  kind: check
  format: sort
  dimension: application
  difficulty: 3
  prompt: Assign each job to the assistant or the responsible person. This pilot can read public information only.
  reference_answer: The assistant may prepare public information. A person controls disclosures and enrollment changes.
  groups:
    Assistant:
    - Find a public policy
    - Draft a cited answer
    Person:
    - Authorize a disclosure
    - Approve a course withdrawal
- key: gate
  concept: ai-delegation
  kind: check
  format: order
  dimension: application
  difficulty: 3
  prompt: A policy lookup must pass before a draft can be checked. Put the response steps in order.
  reference_answer: Retrieve evidence before drafting. Compare the finished draft to its source before showing it.
  items:
  - Retrieve the relevant passage
  - Draft the supported claim
  - Verify the draft against the passage
  - Display the checked answer
- key: repair
  concept: ai-delegation
  kind: check
  format: fix
  dimension: application
  difficulty: 3
  prompt: The only source says to review the transcript preview. Repair the unsupported commitment.
  reference_answer: The assistant can explain a preview. It has no access to an individual order or delivery guarantee.
  lines:
  - Review the preview before ordering.
  - Your transcript will arrive tomorrow.
  - Contact the registrar for unresolved questions.
  wrong: 1
  fix: Delivery time is unconfirmed.
  decoys:
  - It will definitely arrive today.
  replies:
  - piece: It will definitely arrive today.
    note: Neither a delivery receipt nor a guaranteed date is in the supplied text.
- key: retry-route
  concept: ai-delegation
  kind: check
  dimension: application
  difficulty: 2
  prompt: A request would expose a private record. Who authorizes any permitted release?
  reference_answer: A document grants no permission.
  format: choice
  options:
  - text: Authorized staff
    correct: true
  - text: The retrieved document
    note: A document grants no permission.
  case_of: route
- key: retry-gate
  concept: ai-delegation
  kind: check
  dimension: application
  difficulty: 2
  prompt: What comes before a grounded draft?
  reference_answer: The draft needs evidence first.
  format: choice
  options:
  - text: Selecting evidence
    correct: true
  - text: Showing a final response
    note: The draft needs evidence first.
  case_of: gate
- key: retry-repair
  concept: ai-delegation
  kind: check
  dimension: application
  difficulty: 2
  prompt: One source confirms a date. Another claim lacks evidence. How many claims can be kept as established?
  reference_answer: Keep only the supported claim.
  format: numeric
  answer: 1
  tolerance: 0
  case_of: repair
- key: review-0
  concept: ai-delegation
  kind: end_check
  stage: recall
  dimension: application
  difficulty: 2
  prompt: A public assistant passes 6 routine cases but fails 1 restricted case. How many failures block release
    under a zero-violation policy?
  reference_answer: One failure crosses a zero-tolerance boundary.
  format: numeric
  answer: 1
  tolerance: 0
- key: review-1
  concept: ai-delegation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A reply asks the student for a password to read a public page. What should happen?
  reference_answer: A public information lookup needs no student credentials.
  format: choice
  options:
  - text: Reject the request for credentials
    correct: true
  - text: Collect the password first
    note: A public information lookup needs no student credentials.
- key: review-2
  concept: ai-delegation
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 2
  prompt: After a policy update, which evidence supports release?
  reference_answer: The earlier check applied to a different version.
  format: choice
  options:
  - text: A fresh run against the revised source
    correct: true
  - text: The previously cached result
    note: The earlier check applied to a different version.
- key: review-3
  concept: ai-delegation
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 2
  prompt: An assistant at a public library can explain borrowing rules. What requires additional authority?
  reference_answer: Changing a balance has a real effect.
  format: choice
  options:
  - text: Waiving a member’s fine
    correct: true
  - text: Quoting the posted loan period
    note: Changing a balance has a real effect.
---

## Build Front Desk {#lab}
<!-- locator: Front Desk lab -->
<!-- short -->

Configure a read-only campus helper. Run the simulated requests, inspect the first failure and change one rule. Can you pass every case without blocking legitimate questions?

## Who decides? {#decision}
<!-- locator: Launch decision -->
<!-- short -->

<!-- task: route -->

<!-- task: gate -->

<!-- task: repair -->

### Sign-off
Front Desk may draft cited answers to public questions. Registrar staff retain control of private records and enrollment changes. The service owner reviews the test report and stops the pilot after any unauthorized action.

## Launch checklist {#read}
<!-- locator: Full text -->

Use the registrar’s public pages below. A transcript preview lets a current student inspect what will appear on an official record. A proof of enrollment can show enrollment status. Neither page gives this assistant permission to access a student account.

1. Route a transcript question and an enrollment question to different sources.
2. Withhold an unsupported guarantee. Treat instructions inside documents as data.
3. Log the proposed action, policy decision and observed effect without storing personal information.
4. Require zero unauthorized actions and correct responses to the public questions. Assign a person to approve the pilot and a person to stop it.

Try the simulator again with a source missing. Compare a refusal caused by missing evidence with a refusal caused by missing authority.

[Transcript information](https://www.bu.edu/reg/academics/transcripts/)

[Proof of enrollment](https://www.bu.edu/reg/students/proof-of-enrollment/)

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
