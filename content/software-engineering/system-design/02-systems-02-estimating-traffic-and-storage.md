---
slug: systems-02-estimating-traffic-and-storage
title: Estimating traffic and storage
objectives:
- Between 100 and 900 reads per second are plausible. One server handles 400. Does one server cover both?
- Both estimates fit one server with headroom. What does the range alone justify?
concepts:
- capacity-estimates
exercises:
- key: trace
  concept: capacity-estimates
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Count 600 opens in a minute.
  items:
  - Count 600 opens in a minute
  - Divide by 60 to get 10 per second
  - Compare with a limit of 8 per second
  reference_answer: Count 600 opens in a minute → Divide by 60 to get 10 per second → Compare with a limit
    of 8 per second
  difficulty: 2
- key: measure
  concept: capacity-estimates
  kind: check
  dimension: application
  format: numeric
  prompt: Keep 8,000 bookings per day for 30 days. Each uses 2 KB. With two copies total and no overhead,
    how many decimal MB are needed?
  answer: 960
  tolerance: 0
  reference_answer: 8,000 × 30 × 2 KB × 2 copies gives 960,000 KB. Divide by 1,000.
  difficulty: 2
- key: repair
  concept: capacity-estimates
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Averages hide overload at the high end.
  difficulty: 2
  format: fix
  lines:
  - Estimate a low and high rate by dividing requests by seconds
  - Test both ends against measured capacity, allowing room for peaks and copies
  - Size for the midpoint of a 100 to 900 range
  wrong: 2
  fix: Check which end crosses the capacity limit
  decoys:
  - Plan from last month’s quietest hour
  replies:
  - piece: Plan from last month’s quietest hour
    note: Averages hide overload at the high end. A quiet hour hides the rush. Even two workers fall behind
      by ten requests each second during the burst.
- key: decision
  concept: capacity-estimates
  kind: check
  dimension: application
  prompt: Both estimates fit one server with headroom. What does the range alone justify?
  reference_answer: Availability is a separate requirement.
  difficulty: 2
  format: blanks
  text: My decision is {{Keep one for capacity planning}}.
  decoys:
  - Always split across two
  replies:
  - piece: Always split across two
    note: Availability is a separate requirement.
- key: new-case
  concept: capacity-estimates
  kind: check
  dimension: application
  prompt: For 300 seconds, arrivals hold at 70 per second. Two workers each handle 30 per second. Starting
    empty with no drops, how many requests are waiting at the end?
  reference_answer: The queue grows by ten requests each second for 300 seconds.
  difficulty: 2
  format: numeric
  answer: 3000
  tolerance: 0
- key: another-trace
  concept: capacity-estimates
  kind: check
  dimension: application
  prompt: Between 100 and 900 reads per second are plausible. One server handles 400. Does one server
    cover both?
  reference_answer: The high estimate needs at least three such servers.
  difficulty: 2
  format: choice
  options:
  - text: Both estimates
    note: The high estimate needs at least three such servers.
  - text: Only the low estimate
    correct: true
  case_of: trace
- key: another-measure
  concept: capacity-estimates
  kind: check
  dimension: application
  prompt: A peak of 9000 visits in 30 seconds averages how many visits per second?
  reference_answer: Divide visits by seconds.
  difficulty: 2
  format: numeric
  answer: 300
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: capacity-estimates
  prompt: A burst brings 85 requests per second to identical workers handling 30 each. With perfect sharing
    and no queue growth, how many workers are needed at minimum?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Two workers cover only 60. Three cover 90.
- key: another-decision
  concept: capacity-estimates
  kind: check
  dimension: application
  prompt: Store 500 links daily for 30 days at 2 KB each. Total decimal MB without copies?
  reference_answer: Fifteen thousand records use 30000 KB.
  difficulty: 2
  format: numeric
  answer: 30
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: capacity-estimates
  kind: check
  dimension: application
  prompt: A campaign expects 150 to 450 creates per minute for two hours. How many extra records does
    the high scenario add compared with the low one?
  reference_answer: Multiply 300 additional creates per minute by 120.
  difficulty: 3
  format: numeric
  answer: 36000
  tolerance: 0
  case_of: new-case
- key: count
  concept: capacity-estimates
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A peak of 9000 visits in 30 seconds averages how many visits per second?
  reference_answer: Divide visits by seconds.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{300}}
- key: reason
  concept: capacity-estimates
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Both estimates fit one server with headroom. What does the range alone justify?
  reference_answer: Availability is a separate requirement.
  difficulty: 3
  format: choice
  options:
  - text: Keep one for capacity planning
    correct: true
  - text: Always split across two
    note: Availability is a separate requirement.
- key: elsewhere
  concept: capacity-estimates
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A campaign expects 150 to 450 creates per minute for two hours. How many extra records does
    the high scenario add compared with the low one?
  reference_answer: Multiply 300 additional creates per minute by 120.
  difficulty: 3
  format: numeric
  answer: 36000
  tolerance: 0
- key: first
  concept: capacity-estimates
  kind: end_check
  stage: apply
  dimension: application
  prompt: Between 100 and 900 reads per second are plausible. One server handles 400. Does one server
    cover both?
  reference_answer: The high estimate needs at least three such servers.
  difficulty: 2
  format: choice
  options:
  - text: Both estimates
    note: The high estimate needs at least three such servers.
  - text: Only the low estimate
    correct: true
- key: sequence
  concept: capacity-estimates
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Count 600 opens in a minute
  - Divide by 60 to get 10 per second
  - Compare with a limit of 8 per second
  reference_answer: Count 600 opens in a minute → Divide by 60 to get 10 per second → Compare with a limit
    of 8 per second
  difficulty: 2
  stage: apply
- key: challenge
  concept: capacity-estimates
  kind: check
  dimension: application
  difficulty: 3
  prompt: Estimate both ends before choosing a design. A campaign may bring 6000 to 54000 visits in one
    minute, evenly spread. Each server handles 400 visits per second. Ignore redundancy.
  reference_answer: The range is 100 to 900 per second. One server covers the low estimate. Three are
    needed at the high end.
  format: sort
  groups:
    Low estimate:
    - 100 visits per second
    - One server suffices
    High estimate:
    - 900 visits per second
    - Three servers required
    Neither:
    - 4000 visits per second
    - Five servers required
- key: retry-challenge
  case_of: challenge
  concept: capacity-estimates
  kind: check
  dimension: application
  difficulty: 3
  prompt: A one-minute peak could double to 108000 visits. How many servers at 400 per second?
  reference_answer: 1800 per second divided by 400 requires five.
  format: numeric
  answer: 5
  tolerance: 0
---

## Estimating traffic and storage {#prediction}
<!-- locator: Estimating traffic and storage -->
<!-- concept: capacity-estimates -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: capacity-estimates -->
<!-- short -->

Estimate a low and high rate by dividing requests by seconds. Multiply writes by bytes per record and retention time to estimate storage. Test both ends against measured capacity, allowing room for peaks and copies.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: capacity-estimates -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Check which end crosses the capacity limit. Averages hide overload at the high end.

<!-- task: challenge -->

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which assumption about sharing work matters when you add a third worker?

## Estimating traffic and storage {#read}
<!-- locator: Full text -->

**Between 100 and 900 reads per second are plausible. One server handles 400. Does one server cover both?** The high estimate needs at least three such servers.

Estimate a low and high rate by dividing requests by seconds. Multiply writes by bytes per record and retention time to estimate storage. Test both ends against measured capacity, allowing room for peaks and copies.

1. Count 600 opens in a minute
2. Divide by 60 to get 10 per second
3. Compare with a limit of 8 per second

**Store 500 links daily for 30 days at 2 KB each. Total decimal MB without copies?** Fifteen thousand records use 30000 KB.

Check which end crosses the capacity limit. Averages hide overload at the high end.

**Both estimates fit one server with headroom. What does the range alone justify?** Availability is a separate requirement.

**Estimate both ends before choosing a design. A campaign may bring 6000 to 54000 visits in one minute, evenly spread. Each server handles 400 visits per second. Ignore redundancy.** The range is 100 to 900 per second. One server covers the low estimate. Three are needed at the high end.

### Compare the outcomes
Compare 36,000 bookings in an hour. A worker serves 25 per second. Predict the queue after 600 seconds, starting empty with even arrivals in each interval.

1. Steady, 1 worker → 10/s vs 25/s → 0 waiting
2. Burst, 1 worker → 60/s vs 25/s → 21,000 waiting
3. Burst, 2 workers → 60/s vs 50/s → 6,000 waiting
4. Burst, 3 workers → 60/s vs 75/s → 0 waiting
5. Burst, 4 workers → 60/s vs 100/s → 0 waiting

**Watch for this mistake.** A quiet hour hides the rush. Even two workers fall behind by ten requests each second during the burst.

**Think back.** Which assumption about sharing work matters when you add a third worker?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
