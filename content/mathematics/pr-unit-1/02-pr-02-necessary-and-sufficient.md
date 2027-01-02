---
slug: pr-02-necessary-and-sufficient
title: Necessary and sufficient
objectives:
- Is this enough, or only required?
- What is missing from a necessary condition?
concepts:
- necessary-sufficient
exercises:
- key: trace
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the condition
  - Ask if it is enough
  - Ask if it is required
  reference_answer: Name the condition → Ask if it is enough → Ask if it is required
  difficulty: 2
- key: measure
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: numeric
  prompt: "Tests pass, review fails, both are required. Can you ship? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A required check that failed blocks the ship."
  difficulty: 2
- key: repair
  concept: necessary-sufficient
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Required means needed, not enough"
  difficulty: 2
  format: fix
  lines:
  - "Required means enough"
  - "Required means needed, not enough"
  - The rule still needs a check
  wrong: 0
  fix: "Required means needed, not enough"
  decoys:
  - "Enough means optional"
  replies:
  - piece: "Enough means optional"
    note: "An AI treats a required check as enough. Which step fails?"
- key: decision
  concept: necessary-sufficient
  kind: check
  dimension: application
  prompt: "What does sufficient mean?"
  reference_answer: "enough by itself"
  difficulty: 2
  format: blanks
  text: "The answer is {{enough by itself}}."
  decoys:
  - "only required"
  replies:
  - piece: "only required"
    note: "An AI treats a required check as enough. Which step fails?"
- key: new-case
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: numeric
  prompt: "Badge and pin are both required. Badge is present, pin is not. Can you enter? 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The missing pin blocks entry."
  difficulty: 2
- key: another-trace
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Passing the tests is required to ship. Is it enough by itself?"
  reference_answer: "No, it is only necessary"
  difficulty: 2
  options:
  - text: "No, it is only necessary"
    correct: true
  - text: "Yes, it is sufficient"
    note: "An AI treats a required check as enough. Which step fails?"
- key: another-measure
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Tests pass, review fails, both are required. Can you ship? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A required check that failed blocks the ship."
  difficulty: 2
- key: another-repair
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Badge and pin are both required. Badge is present, pin is not. Can you enter? 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The missing pin blocks entry."
  difficulty: 2
- key: another-decision
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Badge and pin are both required. Badge is present, pin is not. Can you enter? 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The missing pin blocks entry."
  difficulty: 2
- key: another-new-case
  concept: necessary-sufficient
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Badge and pin are both required. Badge is present, pin is not. Can you enter? 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The missing pin blocks entry."
  difficulty: 2
- key: count
  concept: necessary-sufficient
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Tests pass, review fails. Can you ship? 0 for no."
  reference_answer: "A required check that failed blocks the ship."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: necessary-sufficient
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which word means enough by itself?"
  reference_answer: "Necessary is required. Sufficient is enough."
  difficulty: 2
  format: choice
  options:
  - text: "Sufficient"
    correct: true
  - text: "Necessary"
    note: "Necessary is required. Sufficient is enough."
- key: elsewhere
  concept: necessary-sufficient
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Badge and pin are both required. Badge is present, pin is not. Can you enter? 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The missing pin blocks entry."
  difficulty: 2
- key: first
  concept: necessary-sufficient
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A door needs a badge and a pin. You have the badge. Can you enter? 0 for no."
  reference_answer: "The badge is necessary. It is not enough."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "1"
    note: "The badge is necessary. It is not enough."
- key: sequence
  concept: necessary-sufficient
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the condition
  - Ask if it is enough
  - Ask if it is required
  reference_answer: Name the condition → Ask if it is enough → Ask if it is required
  difficulty: 2
  stage: apply
---

## Necessary and sufficient {#prediction}
<!-- locator: Necessary and sufficient -->
<!-- concept: necessary-sufficient -->
<!-- short -->

An AI says passing the tests is enough to ship. The tests are required, but the review is too. What did it confuse?

### Try it
An AI says passing the tests is enough to ship. The tests are required, but the review is too. What did it confuse?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: necessary-sufficient -->
<!-- short -->

Sufficient means enough by itself. Necessary means required, but maybe not enough. Passing tests can be necessary without being sufficient.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: necessary-sufficient -->
<!-- short -->

**An AI treats a required check as enough. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A necessary condition can still leave the result unforced.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What extra check would make the tests sufficient?

## Necessary and sufficient {#read}
<!-- locator: Full text -->

**An AI says passing the tests is enough to ship. The tests are required, but the review is too. What did it confuse?** Sufficient means enough by itself. Necessary means required, but maybe not enough. Passing tests can be necessary without being sufficient.

1. Name the condition
2. Ask if it is enough
3. Ask if it is required

**Tests pass, review fails, both are required. Can you ship? Answer 0 for no.** A required check that failed blocks the ship.

A necessary condition can still leave the result unforced.

**What does sufficient mean?** enough by itself

### Compare the outcomes
Tests passing is required. Shipping still needs the review. The AI shipped on tests alone.

**Watch for this mistake.** An AI treats a required check as enough. Which step fails?

**Think back.** What extra check would make the tests sufficient?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
