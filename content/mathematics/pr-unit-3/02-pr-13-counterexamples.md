---
slug: pr-13-counterexamples
title: Counterexamples
objectives:
- Which single example would sink this claim?
- How many do you need?
concepts:
- counterexamples
exercises:
- key: trace
  concept: counterexamples
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the claim
  - Find one failing case
  - Stop
  reference_answer: Name the claim → Find one failing case → Stop
  difficulty: 2
- key: measure
  concept: counterexamples
  kind: check
  dimension: application
  format: numeric
  prompt: "Claim is every list sorts. Empty list fails. Is the claim dead? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One failure ends for-all."
  difficulty: 2
- key: repair
  concept: counterexamples
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "One counterexample ends it"
  difficulty: 2
  format: fix
  lines:
  - "More random tests settle a for-all"
  - "One counterexample ends it"
  - The rule still needs a check
  wrong: 0
  fix: "One counterexample ends it"
  decoys:
  - "A counterexample needs many cases"
  replies:
  - piece: "A counterexample needs many cases"
    note: "An AI says more random tests would settle it. Which step fails?"
- key: decision
  concept: counterexamples
  kind: check
  dimension: application
  prompt: "How many failures end a for-all?"
  reference_answer: "one"
  difficulty: 2
  format: blanks
  text: "The answer is {{one}}."
  decoys:
  - "a thousand"
  replies:
  - piece: "a thousand"
    note: "An AI says more random tests would settle it. Which step fails?"
- key: new-case
  concept: counterexamples
  kind: check
  dimension: application
  format: numeric
  prompt: "Claim is every number is positive. You have negative 1. Dead? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One counterexample."
  difficulty: 2
- key: another-trace
  concept: counterexamples
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "An AI tested 1000 lists. Which test is harder?"
  reference_answer: "An empty list and a list with repeats"
  difficulty: 2
  options:
  - text: "An empty list and a list with repeats"
    correct: true
  - text: "Another 1000 random lists"
    note: "An AI says more random tests would settle it. Which step fails?"
- key: another-measure
  concept: counterexamples
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Claim is every list sorts. Empty list fails. Is the claim dead? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One failure ends for-all."
  difficulty: 2
- key: another-repair
  concept: counterexamples
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Claim is every number is positive. You have negative 1. Dead? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One counterexample."
  difficulty: 2
- key: another-decision
  concept: counterexamples
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Claim is every number is positive. You have negative 1. Dead? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One counterexample."
  difficulty: 2
- key: another-new-case
  concept: counterexamples
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Claim is every number is positive. You have negative 1. Dead? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One counterexample."
  difficulty: 2
- key: count
  concept: counterexamples
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Empty list fails. Is the claim dead? 1 for yes."
  reference_answer: "One failure ends for-all."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: counterexamples
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which ends a for-all?"
  reference_answer: "One failure is enough."
  difficulty: 2
  format: choice
  options:
  - text: "One counterexample"
    correct: true
  - text: "A thousand passes"
    note: "One failure is enough."
- key: elsewhere
  concept: counterexamples
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Claim is every number is positive. You have negative 1. Dead? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One counterexample."
  difficulty: 2
- key: first
  concept: counterexamples
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The claim is every form accepts zero. Zero crashes. Is the claim dead? 1 for yes."
  reference_answer: "One crash ends it."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "One crash ends it."
- key: sequence
  concept: counterexamples
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the claim
  - Find one failing case
  - Stop
  reference_answer: Name the claim → Find one failing case → Stop
  difficulty: 2
  stage: apply
---

## Counterexamples {#prediction}
<!-- locator: Counterexamples -->
<!-- concept: counterexamples -->
<!-- short -->

An AI proves a sort by testing 1000 random lists. What would test the claim harder?

### Try it
An AI proves a sort by testing 1000 random lists. What would test the claim harder?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: counterexamples -->
<!-- short -->

One example where the claim fails ends it. An empty list or a list with repeats can sink a claim that random lists never touch.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: counterexamples -->
<!-- short -->

**An AI says more random tests would settle it. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
One counterexample is enough. A thousand passing cases do not prove a for-all.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What single input would you try first?

## Counterexamples {#read}
<!-- locator: Full text -->

**An AI proves a sort by testing 1000 random lists. What would test the claim harder?** One example where the claim fails ends it. An empty list or a list with repeats can sink a claim that random lists never touch.

1. Name the claim
2. Find one failing case
3. Stop

**Claim is every list sorts. Empty list fails. Is the claim dead? Answer 1 for yes.** One failure ends for-all.

One counterexample is enough. A thousand passing cases do not prove a for-all.

**How many failures end a for-all?** one

### Compare the outcomes
1000 passing lists do not prove every list. One empty list can end the claim.

**Watch for this mistake.** An AI says more random tests would settle it. Which step fails?

**Think back.** What single input would you try first?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
