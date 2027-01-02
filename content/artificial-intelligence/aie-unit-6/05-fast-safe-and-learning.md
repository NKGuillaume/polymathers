---
slug: fast-safe-and-learning
title: After launch, keep testing
objectives:
- Overall accuracy is stable while errors triple for evening students. What should the dashboard show?
concepts:
- guardrails-and-feedback
exercises:
- key: desk-measure
  concept: guardrails-and-feedback
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: During a pilot 12 of 300 requests fail. What is the error rate in percent?
  answer: 4
  tolerance: 0
  reference_answer: 12 ÷ 300 × 100 = 4.
  difficulty: 2
- key: desk-pair
  concept: guardrails-and-feedback
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Failed sends per day”?
  typed: false
  text: 'Category: {{Signal}}'
  decoys:
  - Response
  reference_answer: “Failed sends per day” belongs under “Signal”. Monitoring compares current outcomes with a baseline.
  difficulty: 2
- key: desk-classify
  concept: guardrails-and-feedback
  kind: check
  dimension: application
  format: order
  prompt: Respond to a pilot that exceeds its agreed error limit.
  reference_answer: Measure the pilot error rate → Compare that rate with the limit → Pause the pilot after confirming
    the breach → Measure the affected group after rollback.
  difficulty: 2
  items:
  - Measure the pilot error rate
  - Compare that rate with the limit
  - Pause the pilot after confirming the breach
  - Measure the affected group after rollback
- key: desk-repair
  concept: guardrails-and-feedback
  kind: check
  dimension: application
  format: fix
  prompt: After launch, keep testing. Which statement needs repair?
  lines:
  - The release rule says pause above 2%. The current error rate is 3%.
  - Wait for the monthly average.
  wrong: 1
  fix: Pause and notify the release owner.
  decoys:
  - Raise the limit after seeing the result.
  replies:
  - piece: Raise the limit after seeing the result.
    note: A predeclared trigger is useful only if the team acts on it.
  reference_answer: A predeclared trigger is useful only if the team acts on it.
  difficulty: 2
- key: desk-contrast
  concept: guardrails-and-feedback
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two periods have twice as many errors but four times the traffic in the second. What happened to the error
    rate?
  options:
  - text: It halved
    correct: true
  - text: It doubled
    note: Divide each error count by its own traffic.
  reference_answer: Divide each error count by its own traffic.
  difficulty: 3
- key: desk-transfer-case
  concept: guardrails-and-feedback
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A delivery update hurts rural customers while city scores rise. Which comparison tests the rollback?
  options:
  - text: Rural failure rates before and after
    correct: true
  - text: Only the total number of orders
    note: Use the affected group and normalize by its volume.
  reference_answer: Use the affected group and normalize by its volume.
  difficulty: 4
- key: retry-desk-classify
  concept: guardrails-and-feedback
  kind: check
  dimension: recall
  format: numeric
  prompt: A service sees 15 failures in 500 requests. What percentage fail?
  answer: 3
  tolerance: 0
  reference_answer: 15 ÷ 500 × 100 = 3.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: guardrails-and-feedback
  kind: check
  dimension: application
  difficulty: 2
  prompt: A rollback reduces failures from 12 to 4 per hundred. How many fewer failures per hundred?
  reference_answer: Subtract four from twelve.
  format: numeric
  answer: 8
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: guardrails-and-feedback
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Why record traffic volume with each error count?
  reference_answer: Counts alone can rise simply because more people used the service.
  format: blanks
  text: 'Answer: {{To calculate a comparable rate}}'
  decoys:
  - To hide small groups
- key: guardrails-and-feedback-distinguish-1
  concept: guardrails-and-feedback
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Name what each part of a ticket system's assistant is.
  text: 'A check stops a reply that holds a card number: a {{guardrail}}. A chart shows the cost per day going up:
    {{monitoring}}. Users often ask the same thing again in new words: {{implicit}} feedback. A user clicks "this
    was wrong": {{explicit}} feedback.'
  decoys:
  - batching
  - cache
  replies:
  - piece: monitoring
    gap: 1
    note: Monitoring records what happened. This check prevents the reply from going out.
  - piece: guardrail
    gap: 2
    note: A chart stops nothing. It shows what is going on.
  - piece: explicit
    gap: 3
    note: The users did not give a verdict. You read it from what they did.
  - piece: implicit
    gap: 4
    note: Here the user states a verdict on purpose.
  reference_answer: A guardrail acts before harm is done. Monitoring records how the system runs. Feedback comes
    from what users say or do.
  difficulty: 3
retired:
- inference-speed-and-cost-recall-1
- inference-speed-and-cost-recall-2
- inference-speed-and-cost-apply-1
- guardrails-and-feedback-recall-1
- guardrails-and-feedback-recall-2
- guardrails-and-feedback-apply-1
- inference-speed-and-cost-connect-1
- inference-speed-and-cost-do-1
- inference-speed-and-cost-do-2
- inference-speed-and-cost-solve-3
- guardrails-and-feedback-do-1
- guardrails-and-feedback-do-2
- guardrails-and-feedback-solve-3
- inference-speed-and-cost-distinguish-1
- inference-speed-and-cost-transfer-1
- guardrails-and-feedback-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: guardrails-and-feedback -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Monitoring compares current outcomes with a baseline. Track rates with denominators by request type, including rare actions. Define a trigger, an owner and a reversible response before release. Recheck a rollback against fresh cases. A guardrail prevents an unsafe action. Feedback supplies new examples to test.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
A predeclared trigger is useful only if the team acts on it.

## After launch, keep testing {#read}
<!-- locator: Full text -->

**Overall accuracy is stable while errors triple for evening students. What should the dashboard show?** Error rates by group.

Monitoring compares current outcomes with a baseline. Track rates with denominators by request type, including rare actions. Define a trigger, an owner and a reversible response before release. Recheck a rollback against fresh cases. A guardrail prevents an unsafe action. Feedback supplies new examples to test.

### Worked example
1. Baseline → 1 in 100 → 1%
2. Pilot → 3 in 100 → 3%
3. Limit 2% → Above limit → Pause pilot

### Review the claim
The release rule says pause above 2%. The current error rate is 3%. Pause and notify the release owner. A predeclared trigger is useful only if the team acts on it.

### Try another setting
A delivery update hurts rural customers while city scores rise. Which comparison tests the rollback? Rural failure rates before and after. Use the affected group and normalize by its volume.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
