---
slug: systems-incident-2
title: 'Incident: Vanishing logins'
objectives:
- Which server remembers something it shouldn’t?
concepts:
- systems-scaling
exercises:
- key: case
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: A second server goes in, and people keep getting logged out.
  reference_answer: Other processes cannot read A’s private memory.
  difficulty: 2
  format: steps
  code:
  - A creates session 72 in process memory
  - A reads 72 successfully
  - B reports 72 absent on the next request
  - Browser sends the same session ID
  solved:
  - The login lives on one machine
  - A creates session 72 in process memory
  - Move session data to a shared store and alternate servers. If failures persist with identical shared reads,
    inspect validation.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The login lives on one machine
    wrong:
    - t: The browser loses the identifier
      note: Other processes cannot read A’s private memory.
    reply: Other processes cannot read A’s private memory.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 1
    miss: Find a measurement that separates the two explanations.
    reply: A creates session 72 in process memory
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Move session data to a shared store and alternate servers. If failures persist with identical shared
      reads, inspect validation.
    wrong:
    - t: Force every user back to A indefinitely.
      note: Other processes cannot read A’s private memory.
    reply: Other processes cannot read A’s private memory.
- key: second-look
  concept: systems-scaling
  kind: check
  dimension: application
  prompt: A private session lives on only one of four equally likely servers. Percent of requests that succeed?
  reference_answer: Only one destination can resolve it.
  difficulty: 2
  format: numeric
  answer: 25
  tolerance: 0
  case_of: case
- key: evidence
  concept: systems-scaling
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A private session lives on only one of four equally likely servers. Percent of requests that succeed?
  reference_answer: Only one destination can resolve it.
  difficulty: 2
  format: numeric
  answer: 25
  tolerance: 0
- key: postmortem
  concept: systems-scaling
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Other processes cannot read A’s private memory.
  difficulty: 2
  format: choice
  options:
  - text: Move session data to a shared store and alternate servers. If failures persist with identical shared
      reads, inspect validation.
    correct: true
  - text: Force every user back to A indefinitely.
    note: Other processes cannot read A’s private memory.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: systems-scaling -->
<!-- short -->

Which server remembers something it shouldn’t?

Which observation would distinguish an expired session from a change of worker? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Other processes cannot read A’s private memory. Move session data to a shared store and alternate servers. If failures persist with identical shared reads, inspect validation.

## Vanishing logins {#read}
<!-- locator: Full text -->

A second server goes in, and people keep getting logged out.

Other processes cannot read A’s private memory. Move session data to a shared store and alternate servers. If failures persist with identical shared reads, inspect validation.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
