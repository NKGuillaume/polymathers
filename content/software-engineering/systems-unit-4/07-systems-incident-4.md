---
slug: systems-incident-4
title: 'Incident: An edit disappears'
objectives:
- What can two copies disagree about?
concepts:
- sql-or-nosql
exercises:
- key: case
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: Someone edits their link, refreshes and sees the old one.
  reference_answer: The follower is one change behind and later catches up.
  difficulty: 2
  format: steps
  code:
  - Writer acknowledges version 19
  - Refresh reads replica B at version 18
  - Replica B receives 19 two seconds later
  - Primary remains at 19
  solved:
  - A reader reached a lagging replica
  - Refresh reads replica B at version 18
  - Require at least version 19 on refresh. If the UI still shows 18 after a verified 19 response, inspect
    client state.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - A reader reached a lagging replica
    wrong:
    - t: The primary deleted the edit
      note: The follower is one change behind and later catches up.
    reply: The follower is one change behind and later catches up.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 2
    miss: Find a measurement that separates the two explanations.
    reply: Refresh reads replica B at version 18
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Require at least version 19 on refresh. If the UI still shows 18 after a verified 19 response, inspect
      client state.
    wrong:
    - t: Repeat the write on every refresh.
      note: The follower is one change behind and later catches up.
    reply: The follower is one change behind and later catches up.
- key: second-look
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: A refresh requests version 65 and reaches version 62. How many sequential revisions behind?
  reference_answer: Three updates are missing.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: case
- key: evidence
  concept: sql-or-nosql
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A refresh requests version 65 and reaches version 62. How many sequential revisions behind?
  reference_answer: Three updates are missing.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: postmortem
  concept: sql-or-nosql
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: The follower is one change behind and later catches up.
  difficulty: 2
  format: choice
  options:
  - text: Require at least version 19 on refresh. If the UI still shows 18 after a verified 19 response, inspect
      client state.
    correct: true
  - text: Repeat the write on every refresh.
    note: The follower is one change behind and later catches up.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: sql-or-nosql -->
<!-- short -->

What can two copies disagree about?

Where would you look for evidence that a successful edit is still present? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
The follower is one change behind and later catches up. Require at least version 19 on refresh. If the UI still shows 18 after a verified 19 response, inspect client state.

## An edit disappears {#read}
<!-- locator: Full text -->

Someone edits their link, refreshes and sees the old one.

The follower is one change behind and later catches up. Require at least version 19 on refresh. If the UI still shows 18 after a verified 19 response, inspect client state.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
