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
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: Traffic may have doubled as well.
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
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Which field helps link logs without storing customer content?
  reference_answer: An identifier can correlate events without copying the payload.
  difficulty: 2
  format: choice
  options:
  - text: A request ID
    correct: true
  - text: The entire message body
    note: An identifier can correlate events without copying the payload.
  case_of: repair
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

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: systems-observability -->
<!-- short -->

Metrics summarize counts, rates and durations over time. Logs describe individual events with timestamps and identifiers. Compare rates using matching windows and inspect examples before blaming a change.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-observability -->
<!-- short -->

**Errors climb after a deploy. Which evidence locates the first failing operation?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Compare errors per request and check version-specific logs. Traffic may have doubled as well.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
An identifier can correlate events without copying the payload.

**Check your result.** Errors rise from 10 in 100 to 15 in 300. New error percentage? 5. Fifteen divided by 300 equals five percent.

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

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
