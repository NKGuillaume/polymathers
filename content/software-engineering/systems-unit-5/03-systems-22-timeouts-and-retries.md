---
slug: systems-22-timeouts-and-retries
title: Timeouts and retries
objectives:
- An operation times out at 100 ms. Did the server definitely stop?
- Which response normally calls for changing the input first?
concepts:
- systems-retry-budget
exercises:
- key: trace
  concept: systems-retry-budget
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Stop waiting after 100 ms.
  items:
  - Stop waiting after 100 ms
  - Wait a random bounded delay
  - Retry within the remaining budget
  reference_answer: Stop waiting after 100 ms → Wait a random bounded delay → Retry within the remaining
    budget
  difficulty: 2
- key: measure
  concept: systems-retry-budget
  kind: check
  dimension: application
  format: numeric
  prompt: Three attempts take 100 ms each. Pauses are 20 and 40 ms. Total elapsed ms?
  answer: 360
  tolerance: 0
  reference_answer: Add 300 of work to 60 of waiting.
  difficulty: 2
- key: repair
  concept: systems-retry-budget
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Synchronized retries create another peak.
  difficulty: 2
  format: fix
  lines:
  - A timeout bounds waiting for one attempt
  - Retry every client at exactly the same instant
  - Increase delays and add random jitter to spread clients out, and check that repeating the operation
    is safe
  wrong: 1
  fix: Stagger retries randomly and cap the attempts
  decoys:
  - Double each client’s delay on the same shared schedule
  replies:
  - piece: Double each client’s delay on the same shared schedule
    note: Synchronized retries create another peak. Doubling identical delays moves a spike in time. A
      random delay spreads starts but cannot guarantee equal groups.
- key: decision
  concept: systems-retry-budget
  kind: check
  dimension: application
  prompt: Which response normally calls for changing the input first?
  reference_answer: Waiting alone cannot repair malformed data.
  difficulty: 2
  format: blanks
  text: My decision is {{A malformed request error}}.
  decoys:
  - A temporary unavailable response
  replies:
  - piece: A temporary unavailable response
    note: Waiting alone cannot repair malformed data.
- key: new-case
  concept: systems-retry-budget
  kind: check
  dimension: application
  prompt: A service allows two retries after the first call. Fifty callers exhaust their budgets. Total
    attempts?
  reference_answer: Each makes three attempts.
  difficulty: 2
  format: numeric
  answer: 150
  tolerance: 0
- key: another-trace
  concept: systems-retry-budget
  kind: check
  dimension: application
  prompt: An operation times out at 100 ms. Did the server definitely stop?
  reference_answer: The caller stopped waiting and may not know what happened.
  difficulty: 2
  format: choice
  options:
  - text: It must have cancelled the write
    note: The caller stopped waiting and may not know what happened.
  - text: It may still finish
    correct: true
  case_of: trace
- key: another-measure
  concept: systems-retry-budget
  kind: check
  dimension: application
  prompt: A 400 ms deadline has spent 170 ms waiting and 80 ms backing off. Remaining ms?
  reference_answer: Subtract both costs.
  difficulty: 2
  format: numeric
  answer: 150
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-retry-budget
  prompt: Forty clients each make an initial call and up to two retries. If every attempt fails and budgets
    permit all retries, how many calls occur?
  answer: 120
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Each client makes three attempts.
- key: another-decision
  concept: systems-retry-budget
  kind: check
  dimension: application
  prompt: Three attempts take 100 ms each. Pauses are 20 and 40 ms. Total elapsed ms?
  reference_answer: Add 300 of work to 60 of waiting.
  difficulty: 2
  format: numeric
  answer: 360
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-retry-budget
  kind: check
  dimension: application
  prompt: A 900 ms deadline covers two 300 ms attempts and a 100 ms pause. How many ms remain for a final
    attempt without further waiting?
  reference_answer: Subtract 700 from the total deadline.
  difficulty: 3
  format: numeric
  answer: 200
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-retry-budget
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A 400 ms deadline has spent 170 ms waiting and 80 ms backing off. Remaining ms?
  reference_answer: Subtract both costs.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{150}}
- key: reason
  concept: systems-retry-budget
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which response normally calls for changing the input first?
  reference_answer: Waiting alone cannot repair malformed data.
  difficulty: 3
  format: choice
  options:
  - text: A malformed request error
    correct: true
  - text: A temporary unavailable response
    note: Waiting alone cannot repair malformed data.
- key: elsewhere
  concept: systems-retry-budget
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A 900 ms deadline covers two 300 ms attempts and a 100 ms pause. How many ms remain for a final
    attempt without further waiting?
  reference_answer: Subtract 700 from the total deadline.
  difficulty: 3
  format: numeric
  answer: 200
  tolerance: 0
- key: first
  concept: systems-retry-budget
  kind: end_check
  stage: apply
  dimension: application
  prompt: An operation times out at 100 ms. Did the server definitely stop?
  reference_answer: The caller stopped waiting and may not know what happened.
  difficulty: 2
  format: choice
  options:
  - text: It must have cancelled the write
    note: The caller stopped waiting and may not know what happened.
  - text: It may still finish
    correct: true
- key: sequence
  concept: systems-retry-budget
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Stop waiting after 100 ms
  - Wait a random bounded delay
  - Retry within the remaining budget
  reference_answer: Stop waiting after 100 ms → Wait a random bounded delay → Retry within the remaining
    budget
  difficulty: 2
  stage: apply
---

## Timeouts and retries {#prediction}
<!-- locator: Timeouts and retries -->
<!-- concept: systems-retry-budget -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-retry-budget -->
<!-- short -->

A timeout bounds waiting for one attempt. Retry transient failures within a total deadline and an attempt limit. Increase delays and add random jitter to spread clients out, and check that repeating the operation is safe.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-retry-budget -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Stagger retries randomly and cap the attempts. Synchronized retries create another peak.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When should the caller give up even if another attempt remains?

## Timeouts and retries {#read}
<!-- locator: Full text -->

**An operation times out at 100 ms. Did the server definitely stop?** The caller stopped waiting and may not know what happened.

A timeout bounds waiting for one attempt. Retry transient failures within a total deadline and an attempt limit. Increase delays and add random jitter to spread clients out, and check that repeating the operation is safe.

1. Stop waiting after 100 ms
2. Wait a random bounded delay
3. Retry within the remaining budget

**Three attempts take 100 ms each. Pauses are 20 and 40 ms. Total elapsed ms?** Add 300 of work to 60 of waiting.

Stagger retries randomly and cap the attempts. Synchronized retries create another peak.

**Which response normally calls for changing the input first?** Waiting alone cannot repair malformed data.

### Compare the outcomes
One hundred clients time out together. Compare retry starts when every failed request retries once.

1. Fixed 1 s → All wait 1 s → 100 together
2. Fixed 2 s → All wait 2 s → 100 together
3. Example spread → 10 equal groups → 10 per slot

**Watch for this mistake.** Doubling identical delays moves a spike in time. A random delay spreads starts but cannot guarantee equal groups.

**Think back.** When should the caller give up even if another attempt remains?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
