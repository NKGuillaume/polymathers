---
slug: systems-04-designing-an-api-optional
title: Designing an API (optional)
objectives:
- Two customers request the same unique alias. What belongs in the API contract?
- A required destination is missing. What should happen first?
concepts:
- api-contracts
exercises:
- key: trace
  concept: api-contracts
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Submit alias red
  - Detect an existing owner
  - Return conflict without replacing red
  reference_answer: Submit alias red → Detect an existing owner → Return conflict without replacing red
  difficulty: 2
- key: measure
  concept: api-contracts
  kind: check
  dimension: application
  format: numeric
  prompt: A stable list has 43 links. With pages of 10 how many requests fetch all links?
  answer: 5
  tolerance: 0
  reference_answer: The last page contains three.
  difficulty: 2
- key: repair
  concept: api-contracts
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Existing clients must retain their original destination.
  difficulty: 2
  format: fix
  lines:
  - Specify the method, resource, required fields, success response and errors
  - Silently replace a taken alias
  - For a list, a cursor identifies where a subsequent page resumes
  wrong: 1
  fix: Reject the conflicting creation with 409
  decoys:
  - Reuse the taken name for both owners
  replies:
  - piece: Reuse the taken name for both owners
    note: Existing clients must retain their original destination.
- key: decision
  concept: api-contracts
  kind: check
  dimension: application
  prompt: A required destination is missing. What should happen first?
  reference_answer: A missing required field violates the input contract.
  difficulty: 2
  format: blanks
  text: My decision is {{Reject the invalid request}}.
  decoys:
  - Create an empty redirect
  replies:
  - piece: Create an empty redirect
    note: A missing required field violates the input contract.
- key: new-case
  concept: api-contracts
  kind: check
  dimension: application
  prompt: A cursor follows item 20 of 26. With room for 10 how many items come next?
  reference_answer: Only six remain.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: another-trace
  concept: api-contracts
  kind: check
  dimension: application
  prompt: Two customers request the same unique alias. What belongs in the API contract?
  reference_answer: Clients need a predictable outcome for duplicate names.
  difficulty: 2
  format: choice
  options:
  - text: The conflict response
    correct: true
  - text: The server’s disk model
    note: Clients need a predictable outcome for duplicate names.
  case_of: trace
- key: another-measure
  concept: api-contracts
  kind: check
  dimension: application
  prompt: A response includes 25 of 73 records. How many remain?
  reference_answer: Subtract the returned page.
  difficulty: 2
  format: numeric
  answer: 48
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: api-contracts
  kind: check
  dimension: application
  prompt: A required destination is missing. What should happen first?
  reference_answer: A missing required field violates the input contract.
  difficulty: 2
  format: choice
  options:
  - text: Reject the invalid request
    correct: true
  - text: Create an empty redirect
    note: A missing required field violates the input contract.
  case_of: repair
- key: another-decision
  concept: api-contracts
  kind: check
  dimension: application
  prompt: A stable list has 43 links. With pages of 10 how many requests fetch all links?
  reference_answer: The last page contains three.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: api-contracts
  kind: check
  dimension: application
  prompt: A gallery requests up to 12 items per page. After four full pages of a 53-item list, how many items
    appear on the final page?
  reference_answer: Subtract 48 from 53.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
  case_of: new-case
- key: count
  concept: api-contracts
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A response includes 25 of 73 records. How many remain?
  reference_answer: Subtract the returned page.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{48}}
- key: reason
  concept: api-contracts
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A required destination is missing. What should happen first?
  reference_answer: A missing required field violates the input contract.
  difficulty: 3
  format: choice
  options:
  - text: Reject the invalid request
    correct: true
  - text: Create an empty redirect
    note: A missing required field violates the input contract.
- key: elsewhere
  concept: api-contracts
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A gallery requests up to 12 items per page. After four full pages of a 53-item list, how many items
    appear on the final page?
  reference_answer: Subtract 48 from 53.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
- key: first
  concept: api-contracts
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two customers request the same unique alias. What belongs in the API contract?
  reference_answer: Clients need a predictable outcome for duplicate names.
  difficulty: 2
  format: choice
  options:
  - text: The conflict response
    correct: true
  - text: The server’s disk model
    note: Clients need a predictable outcome for duplicate names.
- key: sequence
  concept: api-contracts
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Submit alias red
  - Detect an existing owner
  - Return conflict without replacing red
  reference_answer: Submit alias red → Detect an existing owner → Return conflict without replacing red
  difficulty: 2
  stage: apply
---

## Designing an API (optional) {#prediction}
<!-- locator: Designing an API (optional) -->
<!-- concept: api-contracts -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: api-contracts -->
<!-- short -->

Specify the method, resource, required fields, success response and errors. Validate input before writing. For a list, a cursor identifies where a subsequent page resumes.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: api-contracts -->
<!-- short -->

**Two customers request the same unique alias. What belongs in the API contract?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Reject the conflicting creation with 409. Existing clients must retain their original destination.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
A missing required field violates the input contract.

**Check your result.** A cursor follows item 20 of 26. With room for 10 how many items come next? 6. Only six remain.

## Designing an API (optional) {#read}
<!-- locator: Full text -->

**Two customers request the same unique alias. What belongs in the API contract?** Clients need a predictable outcome for duplicate names.

Specify the method, resource, required fields, success response and errors. Validate input before writing. For a list, a cursor identifies where a subsequent page resumes.

1. Submit alias red
2. Detect an existing owner
3. Return conflict without replacing red

**A stable list has 43 links. With pages of 10 how many requests fetch all links?** The last page contains three.

Reject the conflicting creation with 409. Existing clients must retain their original destination.

**A required destination is missing. What should happen first?** A missing required field violates the input contract.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
