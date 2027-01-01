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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name each part
  - Combine with and or or
  - Check the case you have
  reference_answer: Name each part → Combine with and or or → Check the case you have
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI treats or as both-must-be-true. Which step fails?"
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
    note: "An AI treats or as both-must-be-true. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "A guest sits only if they replied and they are on the list. Reply is missing. Which value is the and?"
  reference_answer: "False"
  difficulty: 2
  options:
  - text: "False"
    correct: true
  - text: "True"
    note: "An AI treats or as both-must-be-true. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. Both parts true. And? Answer 1 for true."
  answer: 1
  tolerance: 0
  reference_answer: "And is true only when both are."
  difficulty: 2
- key: another-decision
  concept: boolean-logic
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Both parts true. And? Answer 1 for true."
  answer: 1
  tolerance: 0
  reference_answer: "And is true only when both are."
  difficulty: 2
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
- key: count
  concept: boolean-logic
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Key fails, alarm off, rule is or. Open? 1 for yes."
  reference_answer: "Or is true when one part is true."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: boolean-logic
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which word needs both parts?"
  reference_answer: "And needs both. Or needs one."
  difficulty: 2
  format: choice
  options:
  - text: "And"
    correct: true
  - text: "Or"
    note: "And needs both. Or needs one."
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
- key: first
  concept: boolean-logic
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The door opens on key or alarm-off. Key fails, alarm is off. Does it open? 1 for yes."
  reference_answer: "Or is true on one true part."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "Or is true on one true part."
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
  reference_answer: Name each part → Combine with and or or → Check the case you have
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

And is true only when both parts are. Or is true when at least one is. A truth table lists every case.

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
Or means at least one. Treating or as both-must-be-true is the failure.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which case makes and false while or is true?

## Boolean logic {#read}
<!-- locator: Full text -->

**An AI says the form is open if the key works or the alarm is off. The alarm is off and the key fails. Is the form open?** And is true only when both parts are. Or is true when at least one is. A truth table lists every case.

1. Name each part
2. Combine with and or or
3. Check the case you have

**Key fails, alarm is off, rule is key or alarm-off. Open? Answer 1 for yes.** Or is true when one part is true.

Or means at least one. Treating or as both-must-be-true is the failure.

**What makes an or true?** at least one part

### Compare the outcomes
Alarm off, key fails, rule is or. The form is open. Treating or as and would close it.

**Watch for this mistake.** An AI treats or as both-must-be-true. Which step fails?

**Think back.** Which case makes and false while or is true?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
