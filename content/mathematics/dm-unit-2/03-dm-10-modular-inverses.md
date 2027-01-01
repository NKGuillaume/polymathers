---
slug: dm-10-modular-inverses
title: Modular inverses
objectives:
- When can a modular step be undone?
- What number undoes a multiply modulo n?
concepts:
- modular-inverses
exercises:
- key: trace
  concept: modular-inverses
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Check the number shares no divisor with n
  - Find the inverse
  - Multiply and confirm you get 1
  reference_answer: Check the number shares no divisor with n then Find the inverse then Multiply and confirm you get 1
  difficulty: 2
- key: measure
  concept: modular-inverses
  kind: check
  dimension: application
  format: numeric
  prompt: "What times 3 is 1 modulo 10?"
  answer: 7
  tolerance: 0
  reference_answer: "3 times 7 is 21, which is 1 modulo 10."
  difficulty: 2
- key: repair
  concept: modular-inverses
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Only numbers coprime to n have one"
  difficulty: 2
  format: fix
  lines:
  - "Every number has an inverse"
  - "Only numbers coprime to n have one"
  - The rule still needs a check
  wrong: 0
  fix: "Only numbers coprime to n have one"
  decoys:
  - "The inverse is always n minus 1"
  replies:
  - piece: "The inverse is always n minus 1"
    note: That is the claim that fails.
- key: decision
  concept: modular-inverses
  kind: check
  dimension: application
  prompt: "When can the step be undone?"
  reference_answer: "the number is coprime to n"
  difficulty: 2
  format: blanks
  text: "The answer is {{the number is coprime to n}}."
  decoys:
  - "the number is even"
  replies:
  - piece: "the number is even"
    note: That is the claim that fails.
- key: new-case
  concept: modular-inverses
  kind: check
  dimension: application
  format: numeric
  prompt: "What times 3 is 1 modulo 7?"
  answer: 5
  tolerance: 0
  reference_answer: "3 times 5 is 15, which is 1 modulo 7."
  difficulty: 2
- key: another-trace
  concept: modular-inverses
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Check the number shares no divisor with n
  - Find the inverse
  - Multiply and confirm you get 1
  reference_answer: Check the number shares no divisor with n then Find the inverse then Multiply and confirm you get 1
  difficulty: 2
- key: another-measure
  concept: modular-inverses
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. What times 3 is 1 modulo 10?"
  answer: 7
  tolerance: 0
  reference_answer: "3 times 7 is 21, which is 1 modulo 10."
  difficulty: 2
- key: another-repair
  concept: modular-inverses
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Only numbers coprime to n have one"
  difficulty: 2
  lines:
  - "Every number has an inverse"
  - "Only numbers coprime to n have one"
  - The rule still needs a check
  wrong: 0
  fix: "Only numbers coprime to n have one"
  decoys:
  - "The inverse is always n minus 1"
  replies:
  - piece: "The inverse is always n minus 1"
    note: That is the claim that fails.
- key: another-decision
  concept: modular-inverses
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "When can the step be undone?"
  reference_answer: "the number is coprime to n"
  difficulty: 2
  text: "The answer is {{the number is coprime to n}}."
  decoys:
  - "the number is even"
  replies:
  - piece: "the number is even"
    note: That is the claim that fails.
- key: another-new-case
  concept: modular-inverses
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "What times 3 is 1 modulo 7?"
  answer: 5
  tolerance: 0
  reference_answer: "3 times 5 is 15, which is 1 modulo 7."
  difficulty: 2
- key: first
  concept: modular-inverses
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. What times 3 is 1 modulo 7?"
  answer: 5
  tolerance: 0
  reference_answer: "3 times 5 is 15, which is 1 modulo 7."
  difficulty: 2
- key: reason
  concept: modular-inverses
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which number can be undone modulo 10?"
  options:
  - text: "A number coprime to 10"
    correct: true
  - text: "A number sharing a factor with 10"
    note: That is the claim that fails.
  reference_answer: "A number coprime to 10"
  difficulty: 2
- key: elsewhere
  concept: modular-inverses
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. What times 3 is 1 modulo 7?"
  answer: 5
  tolerance: 0
  reference_answer: "3 times 5 is 15, which is 1 modulo 7."
  difficulty: 2
- key: count
  concept: modular-inverses
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "What times 3 is 1 modulo 10?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{7}}"
- key: sequence
  concept: modular-inverses
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Check the number shares no divisor with n
  - Find the inverse
  - Multiply and confirm you get 1
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Modular inverses {#prediction}
<!-- locator: Modular inverses -->
<!-- concept: modular-inverses -->
<!-- short -->

An AI multiplies by 3 modulo 10 and says it cannot get back. What number undoes that?

### Try it
An AI multiplies by 3 modulo 10 and says it cannot get back. What number undoes that?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: modular-inverses -->
<!-- short -->

A number has an inverse modulo n when it shares no divisor with n other than 1. Multiplying by the inverse returns 1.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: modular-inverses -->
<!-- short -->

**An AI says every number has an inverse. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A number has an inverse modulo n when it shares no divisor with n other than 1. Multiplying by the inverse returns 1.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Modular inverses {#read}
<!-- locator: Full text -->

**An AI multiplies by 3 modulo 10 and says it cannot get back. What number undoes that?** A number has an inverse modulo n when it shares no divisor with n other than 1. Multiplying by the inverse returns 1.

An AI says every number has an inverse. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
