---
slug: dm-23-boolean-logic
title: Boolean logic
objectives:
- When is a combined claim true?
- What does a truth table leave out?
concepts:
- boolean-logic
exercises:
- key: trace
  concept: boolean-logic
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Name each part
  - Combine with and or or
  - Check the case you have
  reference_answer: Name each part then Combine with and or or then Check the case you have
  difficulty: 2
- key: measure
  concept: boolean-logic
  kind: check
  dimension: application
  format: numeric
  prompt: "Key fails, alarm is off, rule is key or alarm-off. Open? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Or is true when one part is true."
  difficulty: 2
- key: repair
  concept: boolean-logic
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Or means at least one is true"
  difficulty: 2
  format: fix
  lines:
  - "Or means both must be true"
  - "Or means at least one is true"
  - The rule still needs a check
  wrong: 0
  fix: "Or means at least one is true"
  decoys:
  - "And means either is enough"
  replies:
  - piece: "And means either is enough"
    note: That is the claim that fails.
- key: decision
  concept: boolean-logic
  kind: check
  dimension: application
  prompt: "What makes an or true?"
  reference_answer: "at least one part"
  difficulty: 2
  format: blanks
  text: "The answer is {{at least one part}}."
  decoys:
  - "both parts"
  replies:
  - piece: "both parts"
    note: That is the claim that fails.
- key: new-case
  concept: boolean-logic
  kind: check
  dimension: application
  format: numeric
  prompt: "Both parts true. And? Answer 1 for true."
  answer: 1
  tolerance: 0
  reference_answer: "And is true only when both are."
  difficulty: 2
- key: another-trace
  concept: boolean-logic
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Name each part
  - Combine with and or or
  - Check the case you have
  reference_answer: Name each part then Combine with and or or then Check the case you have
  difficulty: 2
- key: another-measure
  concept: boolean-logic
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Key fails, alarm is off, rule is key or alarm-off. Open? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Or is true when one part is true."
  difficulty: 2
- key: another-repair
  concept: boolean-logic
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Or means at least one is true"
  difficulty: 2
  lines:
  - "Or means both must be true"
  - "Or means at least one is true"
  - The rule still needs a check
  wrong: 0
  fix: "Or means at least one is true"
  decoys:
  - "And means either is enough"
  replies:
  - piece: "And means either is enough"
    note: That is the claim that fails.
- key: another-decision
  concept: boolean-logic
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What makes an or true?"
  reference_answer: "at least one part"
  difficulty: 2
  text: "The answer is {{at least one part}}."
  decoys:
  - "both parts"
  replies:
  - piece: "both parts"
    note: That is the claim that fails.
- key: another-new-case
  concept: boolean-logic
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Both parts true. And? Answer 1 for true."
  answer: 1
  tolerance: 0
  reference_answer: "And is true only when both are."
  difficulty: 2
- key: first
  concept: boolean-logic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Both parts true. And? Answer 1 for true."
  answer: 1
  tolerance: 0
  reference_answer: "And is true only when both are."
  difficulty: 2
- key: reason
  concept: boolean-logic
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which word needs both parts?"
  options:
  - text: "And"
    correct: true
  - text: "Or"
    note: That is the claim that fails.
  reference_answer: "And"
  difficulty: 2
- key: elsewhere
  concept: boolean-logic
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Both parts true. And? Answer 1 for true."
  answer: 1
  tolerance: 0
  reference_answer: "And is true only when both are."
  difficulty: 2
- key: count
  concept: boolean-logic
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Key fails, alarm is off, rule is key or alarm-off. Open? Answer 1 for yes."
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: sequence
  concept: boolean-logic
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name each part
  - Combine with and or or
  - Check the case you have
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Boolean logic {#prediction}
<!-- locator: Boolean logic -->
<!-- concept: boolean-logic -->
<!-- short -->

An AI says the form is open if the key works or the alarm is off. The alarm is off and the key fails. Is the form open?

### Try it
An AI says the form is open if the key works or the alarm is off. The alarm is off and the key fails. Is the form open?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: boolean-logic -->
<!-- short -->

And is true only when both parts are. Or is true when at least one is. A truth table lists every case so you can see which combination you actually have.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: boolean-logic -->
<!-- short -->

**An AI treats or as both-must-be-true. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
And is true only when both parts are. Or is true when at least one is. A truth table lists every case so you can see which combination you actually have.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Boolean logic {#read}
<!-- locator: Full text -->

**An AI says the form is open if the key works or the alarm is off. The alarm is off and the key fails. Is the form open?** And is true only when both parts are. Or is true when at least one is. A truth table lists every case so you can see which combination you actually have.

An AI treats or as both-must-be-true. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
