---
slug: aie-13-inference-speed-and-cost
title: Speed and cost
objectives:
- An assistant feels fast at first but takes a minute to finish. Which measurement captures the wait for the entire
  answer?
concepts:
- inference-speed-and-cost
exercises:
- key: desk-measure
  concept: inference-speed-and-cost
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: For 400 input and 200 output tokens at 1 and 3 credits per hundred respectively, how many credits are
    due?
  answer: 10
  tolerance: 0
  reference_answer: 4 × 1 + 2 × 3 = 10.
  difficulty: 2
- key: desk-pair
  concept: inference-speed-and-cost
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Total waiting time”?
  typed: false
  text: 'Category: {{Latency}}'
  decoys:
  - Usage
  reference_answer: “Total waiting time” belongs under “Latency”. Separate the delay before the first token from
    the time needed to generate the rest.
  difficulty: 2
- key: desk-classify
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Latency” and which under “Usage”?
  groups:
    Latency:
    - Seconds to first word
    Usage:
    - Input token count
    - Output token count
  reference_answer: “Seconds to first word” belongs under “Latency”. The other examples fit “Usage”. Separate the
    delay before the first token from the time needed to generate the rest.
  difficulty: 2
- key: desk-repair
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: fix
  prompt: Speed and cost. Which statement needs repair?
  lines:
  - Bill all tokens at the input price.
  - Input costs 1 credit per hundred tokens. Output costs 3 per hundred.
  wrong: 0
  fix: Price each direction separately.
  decoys:
  - Bill only the output tokens.
  replies:
  - piece: Bill only the output tokens.
    note: Both directions contribute, with different rates.
  reference_answer: Both directions contribute, with different rates.
  difficulty: 2
- key: desk-contrast
  concept: inference-speed-and-cost
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Which measurement reveals a slow final paragraph?
  options:
  - text: Time until the last word
    correct: true
  - text: Time until the first word
    note: The last word includes the entire generation delay.
  reference_answer: The last word includes the entire generation delay.
  difficulty: 3
- key: desk-transfer-case
  concept: inference-speed-and-cost
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A voice assistant starts quickly but speaks too long. What directly reduces the listening time at a fixed
    speaking rate?
  options:
  - text: Shorten the spoken answer
    correct: true
  - text: Speed up the initial lookup
    note: The lookup happens before speech starts.
  reference_answer: The lookup happens before speech starts.
  difficulty: 4
- key: retry-desk-classify
  concept: inference-speed-and-cost
  kind: check
  dimension: recall
  format: numeric
  prompt: An answer generates 80 tokens at a steady 20 tokens per second after setup. How many seconds of generation?
  answer: 4
  tolerance: 0
  reference_answer: 80 ÷ 20 = 4.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  difficulty: 2
  prompt: An output shrinks from 100 to 60 billed tokens. What percentage of output tokens was saved?
  reference_answer: Forty out of one hundred were removed.
  format: numeric
  answer: 40
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: inference-speed-and-cost
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A stream begins instantly. Is the total waiting time necessarily short?
  reference_answer: The remaining output can take much longer.
  format: blanks
  text: 'Answer: {{No}}'
  decoys:
  - 'Yes'
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: inference-speed-and-cost -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Separate the delay before the first token from the time needed to generate the rest. For cost, price input and output separately. Shortening output can reduce cost even if the lookup delay stays fixed. Compare only answers that still pass the quality checks.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Both directions contribute, with different rates.

## Speed and cost {#read}
<!-- locator: Full text -->

**An assistant feels fast at first but takes a minute to finish. Which measurement captures the wait for the entire answer?** Time to completion.

Separate the delay before the first token from the time needed to generate the rest. For cost, price input and output separately. Shortening output can reduce cost even if the lookup delay stays fixed. Compare only answers that still pass the quality checks.

### Worked example
1. Setup → 1 second → First token
2. 20 more → 10 per second → 3 s total
3. 50 more → 10 per second → 6 s total

### Review the claim
Input costs 1 credit per hundred tokens. Output costs 3 per hundred. Price each direction separately. Both directions contribute, with different rates.

### Try another setting
A voice assistant starts quickly but speaks too long. What directly reduces the listening time at a fixed speaking rate? Shorten the spoken answer. The lookup happens before speech starts.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
