---
slug: systems-26-logs-and-metrics
title: Logs and metrics
objectives:
- Errors climb after a deploy. Which evidence locates the first failing operation?
- Which field helps link logs without storing customer content?
concepts:
- systems-observability
exercises:
- key: trace
  concept: systems-observability
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. See a spike in failed redirects.
  items:
  - See a spike in failed redirects
  - Filter logs to that minute
  - Compare failing versions with healthy ones
  reference_answer: See a spike in failed redirects → Filter logs to that minute → Compare failing versions
    with healthy ones
  difficulty: 2
- key: measure
  concept: systems-observability
  kind: check
  dimension: application
  format: numeric
  prompt: There are 36 errors in 1200 attempts. Error percentage?
  answer: 3
  tolerance: 0
  reference_answer: Divide 36 by 1200 and multiply by 100.
  difficulty: 2
- key: repair
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Traffic may have doubled as well.
  difficulty: 2
  format: fix
  lines:
  - Metrics summarize counts, rates and durations over time
  - Compare rates using matching windows and inspect examples before blaming a change
  - Blame a release because raw errors doubled
  wrong: 2
  fix: Compare errors per request and check version-specific logs
  decoys:
  - Count total log lines regardless of traffic
  replies:
  - piece: Count total log lines regardless of traffic
    note: Traffic may have doubled as well. A single request can emit many log lines. Use failed requests
      over comparable total requests and check the version mix.
- key: decision
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Which field helps link logs without storing customer content?
  reference_answer: An identifier can correlate events without copying the payload.
  difficulty: 2
  format: blanks
  text: My decision is {{A request ID}}.
  decoys:
  - The entire message body
  replies:
  - piece: The entire message body
    note: An identifier can correlate events without copying the payload.
- key: new-case
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Errors rise from 10 in 100 to 15 in 300. New error percentage?
  reference_answer: Fifteen divided by 300 equals five percent.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: another-trace
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Errors climb after a deploy. Which evidence locates the first failing operation?
  reference_answer: A volume graph lacks per-event details.
  difficulty: 2
  format: choice
  options:
  - text: A correlated error log with operation and time
    correct: true
  - text: The total request count alone
    note: A volume graph lacks per-event details.
  case_of: trace
- key: another-measure
  concept: systems-observability
  kind: check
  dimension: application
  prompt: A dashboard shows 18 errors among 600 requests. Percentage?
  reference_answer: Three in every hundred requests failed.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-observability
  prompt: A release sees 45 failed requests among 1500 attempts. What percentage fail? Enter a whole percent.
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Divide 45 by 1500 and multiply by 100.
- key: another-decision
  concept: systems-observability
  kind: check
  dimension: application
  prompt: There are 36 errors in 1200 attempts. Error percentage?
  reference_answer: Divide 36 by 1200 and multiply by 100.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-observability
  kind: check
  dimension: application
  prompt: A deployment serves 900 old-version requests with nine errors and 100 new-version requests with
    five errors. How many times as high is the new error rate?
  reference_answer: Compare five percent with one percent.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-observability
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A dashboard shows 18 errors among 600 requests. Percentage?
  reference_answer: Three in every hundred requests failed.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{3}}
- key: reason
  concept: systems-observability
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which field helps link logs without storing customer content?
  reference_answer: An identifier can correlate events without copying the payload.
  difficulty: 3
  format: choice
  options:
  - text: A request ID
    correct: true
  - text: The entire message body
    note: An identifier can correlate events without copying the payload.
- key: elsewhere
  concept: systems-observability
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A deployment serves 900 old-version requests with nine errors and 100 new-version requests with
    five errors. How many times as high is the new error rate?
  reference_answer: Compare five percent with one percent.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
- key: first
  concept: systems-observability
  kind: end_check
  stage: apply
  dimension: application
  prompt: Errors climb after a deploy. Which evidence locates the first failing operation?
  reference_answer: A volume graph lacks per-event details.
  difficulty: 2
  format: choice
  options:
  - text: A correlated error log with operation and time
    correct: true
  - text: The total request count alone
    note: A volume graph lacks per-event details.
- key: sequence
  concept: systems-observability
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - See a spike in failed redirects
  - Filter logs to that minute
  - Compare failing versions with healthy ones
  reference_answer: See a spike in failed redirects → Filter logs to that minute → Compare failing versions
    with healthy ones
  difficulty: 2
  stage: apply
---

## Logs and metrics {#prediction}
<!-- locator: Logs and metrics -->
<!-- concept: systems-observability -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-observability -->
<!-- short -->

Metrics summarize counts, rates and durations over time. Logs describe individual events with timestamps and identifiers. Compare rates using matching windows and inspect examples before blaming a change.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-observability -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Compare errors per request and check version-specific logs. Traffic may have doubled as well.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What might an unchanged global error rate hide about one region?

## Logs and metrics {#read}
<!-- locator: Full text -->

**Errors climb after a deploy. Which evidence locates the first failing operation?** A volume graph lacks per-event details.

Metrics summarize counts, rates and durations over time. Logs describe individual events with timestamps and identifiers. Compare rates using matching windows and inspect examples before blaming a change.

1. See a spike in failed redirects
2. Filter logs to that minute
3. Compare failing versions with healthy ones

**There are 36 errors in 1200 attempts. Error percentage?** Divide 36 by 1200 and multiply by 100.

Compare errors per request and check version-specific logs. Traffic may have doubled as well.

**Which field helps link logs without storing customer content?** An identifier can correlate events without copying the payload.

### Compare the outcomes
Compare failed requests with total traffic over equal windows. Does doubling the error count always mean reliability fell?

1. Baseline → 10 of 1000 → 1% fail
2. Busier → 20 of 2000 → 1% fail
3. Same traffic → 20 of 1000 → 2% fail

**Watch for this mistake.** A single request can emit many log lines. Use failed requests over comparable total requests and check the version mix.

**Think back.** What might an unchanged global error rate hide about one region?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
