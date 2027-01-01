---
slug: pr-01-if-then
title: If-then
objectives:
- When is if-then false?
- What does the claim actually say?
concepts:
- if-then
exercises:
- key: trace
  concept: if-then
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the start
  - Name the end
  - Check only the true-start case
  reference_answer: Name the start → Name the end → Check only the true-start case
  difficulty: 2
- key: measure
  concept: if-then
  kind: check
  dimension: application
  format: numeric
  prompt: "Key works and form is closed. Is if-then false? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "True start and false end is the one failing case."
  difficulty: 2
- key: repair
  concept: if-then
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Only a true start can break the claim"
  difficulty: 2
  format: fix
  lines:
  - "A false start forces a false end"
  - "Only a true start can break the claim"
  - The rule still needs a check
  wrong: 0
  fix: "Only a true start can break the claim"
  decoys:
  - "If-then is always true"
  replies:
  - piece: "If-then is always true"
    note: "An AI says a false start forces a false end. Which step fails?"
- key: decision
  concept: if-then
  kind: check
  dimension: application
  prompt: "When is if-then false?"
  reference_answer: "true start and false end"
  difficulty: 2
  format: blanks
  text: "The answer is {{true start and false end}}."
  decoys:
  - "false start"
  replies:
  - piece: "false start"
    note: "An AI says a false start forces a false end. Which step fails?"
- key: new-case
  concept: if-then
  kind: check
  dimension: application
  format: numeric
  prompt: "Key fails and form is open. Is if-then false? Answer 1 for yes, 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A false start leaves the claim intact."
  difficulty: 2
- key: another-trace
  concept: if-then
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The rule is if the tests pass then ship. Tests fail. Which claim still holds?"
  reference_answer: "The if-then is not broken"
  difficulty: 2
  options:
  - text: "The if-then is not broken"
    correct: true
  - text: "The if-then is false"
    note: "An AI says a false start forces a false end. Which step fails?"
- key: another-measure
  concept: if-then
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Key works and form is closed. Is if-then false? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "True start and false end is the one failing case."
  difficulty: 2
- key: another-repair
  concept: if-then
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Key fails and form is open. Is if-then false? Answer 1 for yes, 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A false start leaves the claim intact."
  difficulty: 2
- key: another-decision
  concept: if-then
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Key fails and form is open. Is if-then false? Answer 1 for yes, 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A false start leaves the claim intact."
  difficulty: 2
- key: another-new-case
  concept: if-then
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Key fails and form is open. Is if-then false? Answer 1 for yes, 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A false start leaves the claim intact."
  difficulty: 2
- key: count
  concept: if-then
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Key works and form closed. Is if-then false? 1 for yes."
  reference_answer: "True start and false end is the one failing case."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: if-then
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which case breaks if-then?"
  reference_answer: "Only one case breaks it."
  difficulty: 2
  format: choice
  options:
  - text: "True start, false end"
    correct: true
  - text: "False start"
    note: "Only one case breaks it."
- key: elsewhere
  concept: if-then
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Key fails and form is open. Is if-then false? Answer 1 for yes, 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A false start leaves the claim intact."
  difficulty: 2
- key: first
  concept: if-then
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A gate opens if the badge scans. The badge does not scan. Which is right?"
  reference_answer: "A false start does not break the rule."
  difficulty: 2
  format: choice
  options:
  - text: "The rule is not broken"
    correct: true
  - text: "The rule is false"
    note: "A false start does not break the rule."
- key: sequence
  concept: if-then
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the start
  - Name the end
  - Check only the true-start case
  reference_answer: Name the start → Name the end → Check only the true-start case
  difficulty: 2
  stage: apply
---

## If-then {#prediction}
<!-- locator: If-then -->
<!-- concept: if-then -->
<!-- short -->

An AI says the form is open if the key works. The key fails. Is the form forced closed?

### Try it
An AI says the form is open if the key works. The key fails. Is the form forced closed?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: if-then -->
<!-- short -->

If P then Q is false only when P is true and Q is false. When P is false, the claim says nothing about Q.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: if-then -->
<!-- short -->

**An AI says a false start forces a false end. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A false start does not force a false end. The claim only binds when P is true.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which case would make if-then false?

## If-then {#read}
<!-- locator: Full text -->

**An AI says the form is open if the key works. The key fails. Is the form forced closed?** If P then Q is false only when P is true and Q is false. When P is false, the claim says nothing about Q.

1. Name the start
2. Name the end
3. Check only the true-start case

**Key works and form is closed. Is if-then false? Answer 1 for yes.** True start and false end is the one failing case.

A false start does not force a false end. The claim only binds when P is true.

**When is if-then false?** true start and false end

### Compare the outcomes
Key fails, form open. The if-then still holds. It only fails when the key works and the form stays closed.

**Watch for this mistake.** An AI says a false start forces a false end. Which step fails?

**Think back.** Which case would make if-then false?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
