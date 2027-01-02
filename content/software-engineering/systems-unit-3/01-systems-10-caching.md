---
slug: systems-10-caching
title: Caching
objectives:
- A read spends 2 ms in the app and 90 ms fetching the same public destination. Which step offers the
  largest saving?
- Every request uses a unique key once. What should you expect?
concepts:
- caching
exercises:
- key: trace
  concept: caching
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Miss on code fox.
  items:
  - Miss on code fox
  - Read the source and fill fox
  - Serve the next fox from memory
  reference_answer: Miss on code fox → Read the source and fill fox → Serve the next fox from memory
  difficulty: 2
- key: measure
  concept: caching
  kind: check
  dimension: application
  format: numeric
  prompt: Eight hits cost 1 ms each and two misses cost 51 ms each. Average ms?
  answer: 11
  tolerance: 0
  reference_answer: Divide 110 by ten.
  difficulty: 2
- key: repair
  concept: caching
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Different users may have different permissions.
  difficulty: 2
  format: fix
  lines:
  - A cache stores reusable results close to readers
  - Cache every response under the same public key
  - Weight hit and miss times by their frequencies, including lookup overhead
  wrong: 1
  fix: Include every input that changes the allowed result
  decoys:
  - Key private responses only by page number
  replies:
  - piece: Key private responses only by page number
    note: Different users may have different permissions. Different audiences can request the same page
      number. Recheck authorization and include all relevant identity and permission scopes.
- key: decision
  concept: caching
  kind: check
  dimension: application
  prompt: Every request uses a unique key once. What should you expect?
  reference_answer: There is no second visit.
  difficulty: 2
  format: blanks
  text: My decision is {{Extra lookup cost with no reuse}}.
  decoys:
  - A near-perfect hit rate
  replies:
  - piece: A near-perfect hit rate
    note: There is no second visit.
- key: new-case
  concept: caching
  kind: check
  dimension: application
  prompt: Out of 500 requests, 425 hit. How many source reads if every miss loads once?
  reference_answer: Subtract hits from requests.
  difficulty: 2
  format: numeric
  answer: 75
  tolerance: 0
- key: another-trace
  concept: caching
  kind: check
  dimension: application
  prompt: A read spends 2 ms in the app and 90 ms fetching the same public destination. Which step offers
    the largest saving?
  reference_answer: Repeated storage reads dominate the delay.
  difficulty: 2
  format: choice
  options:
  - text: Reuse the destination
    correct: true
  - text: Remove one app calculation
    note: Repeated storage reads dominate the delay.
  case_of: trace
- key: another-measure
  concept: caching
  kind: check
  dimension: application
  prompt: In 40 reads there are four misses. Hit percentage?
  reference_answer: Thirty-six of 40 hit.
  difficulty: 2
  format: numeric
  answer: 90
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: caching
  prompt: Four users each request the same two private pages. With one cached result per user and page,
    how many distinct entries exist?
  answer: 8
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Include both identity and page.
- key: another-decision
  concept: caching
  kind: check
  dimension: application
  prompt: Eight hits cost 1 ms each and two misses cost 51 ms each. Average ms?
  reference_answer: Divide 110 by ten.
  difficulty: 2
  format: numeric
  answer: 11
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: caching
  kind: check
  dimension: application
  prompt: A source lookup takes 40 ms. A cache adds 2 ms per request and skips the source on 75 percent
    of requests. Average total ms?
  reference_answer: All requests pay two, and a quarter pay forty more.
  difficulty: 3
  format: numeric
  answer: 12
  tolerance: 0
  case_of: new-case
- key: count
  concept: caching
  kind: end_check
  stage: recall
  dimension: recall
  prompt: In 40 reads there are four misses. Hit percentage?
  reference_answer: Thirty-six of 40 hit.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{90}}
- key: reason
  concept: caching
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Every request uses a unique key once. What should you expect?
  reference_answer: There is no second visit.
  difficulty: 3
  format: choice
  options:
  - text: A near-perfect hit rate
    note: There is no second visit.
  - text: Extra lookup cost with no reuse
    correct: true
- key: elsewhere
  concept: caching
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A source lookup takes 40 ms. A cache adds 2 ms per request and skips the source on 75 percent
    of requests. Average total ms?
  reference_answer: All requests pay two, and a quarter pay forty more.
  difficulty: 3
  format: numeric
  answer: 12
  tolerance: 0
- key: first
  concept: caching
  kind: end_check
  stage: apply
  dimension: application
  prompt: A read spends 2 ms in the app and 90 ms fetching the same public destination. Which step offers
    the largest saving?
  reference_answer: Repeated storage reads dominate the delay.
  difficulty: 2
  format: choice
  options:
  - text: Reuse the destination
    correct: true
  - text: Remove one app calculation
    note: Repeated storage reads dominate the delay.
- key: sequence
  concept: caching
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Miss on code fox
  - Read the source and fill fox
  - Serve the next fox from memory
  reference_answer: Miss on code fox → Read the source and fill fox → Serve the next fox from memory
  difficulty: 2
  stage: apply
---

## Caching {#prediction}
<!-- locator: Caching -->
<!-- concept: caching -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: caching -->
<!-- short -->

A cache stores reusable results close to readers. On a miss, fetch the source and fill the cache. Weight hit and miss times by their frequencies, including lookup overhead.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: caching -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Include every input that changes the allowed result. Different users may have different permissions.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What must happen when a user loses permission after an entry is cached?

## Caching {#read}
<!-- locator: Full text -->

**A read spends 2 ms in the app and 90 ms fetching the same public destination. Which step offers the largest saving?** Repeated storage reads dominate the delay.

A cache stores reusable results close to readers. On a miss, fetch the source and fill the cache. Weight hit and miss times by their frequencies, including lookup overhead.

1. Miss on code fox
2. Read the source and fill fox
3. Serve the next fox from memory

**Eight hits cost 1 ms each and two misses cost 51 ms each. Average ms?** Divide 110 by ten.

Include every input that changes the allowed result. Different users may have different permissions.

**Every request uses a unique key once. What should you expect?** There is no second visit.

### Compare the outcomes
Two private dashboards share page number 1. Compare cache keys when Sam opens the page before Lee.

1. Sam, page 1 → Store as 1 → Sam’s data
2. Lee, page 1 → Read key 1 → Data leak
3. Lee, isolated → Read Lee + 1 → Own entry

**Watch for this mistake.** Different audiences can request the same page number. Recheck authorization and include all relevant identity and permission scopes.

**Think back.** What must happen when a user loses permission after an entry is cached?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
