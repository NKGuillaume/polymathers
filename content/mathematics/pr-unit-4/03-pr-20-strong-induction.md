---
slug: pr-20-strong-induction
title: Strong induction
objectives:
- When do you need every earlier case?
- What does strong induction assume?
concepts:
- strong-induction
exercises:
- key: trace
  concept: strong-induction
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the earlier cases
  - Assume all of them
  - Prove the next
  reference_answer: List the earlier cases → Assume all of them → Prove the next
  difficulty: 2
- key: measure
  concept: strong-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "To prove case 5 you need cases 1 through 4. How many earlier cases?"
  answer: 4
  tolerance: 0
  reference_answer: "All four."
  difficulty: 2
- key: repair
  concept: strong-induction
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Assume every earlier case"
  difficulty: 2
  format: fix
  lines:
  - "Assume only the previous case"
  - "Assume every earlier case"
  - The rule still needs a check
  wrong: 0
  fix: "Assume every earlier case"
  decoys:
  - "Assume nothing"
  replies:
  - piece: "Assume nothing"
    note: "An AI assumes only the previous case. Which step fails?"
- key: decision
  concept: strong-induction
  kind: check
  dimension: application
  prompt: "What does strong induction assume?"
  reference_answer: "every earlier case"
  difficulty: 2
  format: blanks
  text: "The answer is {{every earlier case}}."
  decoys:
  - "only the previous"
  replies:
  - piece: "only the previous"
    note: "An AI assumes only the previous case. Which step fails?"
- key: new-case
  concept: strong-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "To prove case 3 you need 1 and 2. How many earlier?"
  answer: 2
  tolerance: 0
  reference_answer: "Both."
  difficulty: 2
- key: another-trace
  concept: strong-induction
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A proof about a number needs every smaller one. Which induction fits?"
  reference_answer: "Strong induction"
  difficulty: 2
  options:
  - text: "Strong induction"
    correct: true
  - text: "Ordinary induction"
    note: "An AI assumes only the previous case. Which step fails?"
- key: another-measure
  concept: strong-induction
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. To prove case 5 you need cases 1 through 4. How many earlier cases?"
  answer: 4
  tolerance: 0
  reference_answer: "All four."
  difficulty: 2
- key: another-repair
  concept: strong-induction
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. To prove case 3 you need 1 and 2. How many earlier?"
  answer: 2
  tolerance: 0
  reference_answer: "Both."
  difficulty: 2
- key: another-decision
  concept: strong-induction
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. To prove case 3 you need 1 and 2. How many earlier?"
  answer: 2
  tolerance: 0
  reference_answer: "Both."
  difficulty: 2
- key: another-new-case
  concept: strong-induction
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "To prove case 3 you need 1 and 2. How many earlier?"
  answer: 2
  tolerance: 0
  reference_answer: "Both."
  difficulty: 2
- key: count
  concept: strong-induction
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many earlier cases for case 5?"
  reference_answer: "All four."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{4}}"
- key: reason
  concept: strong-induction
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which assumption is strong induction?"
  reference_answer: "Strong means all earlier."
  difficulty: 2
  format: choice
  options:
  - text: "Every earlier case"
    correct: true
  - text: "Only the one before"
    note: "Strong means all earlier."
- key: elsewhere
  concept: strong-induction
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. To prove case 3 you need 1 and 2. How many earlier?"
  answer: 2
  tolerance: 0
  reference_answer: "Both."
  difficulty: 2
- key: first
  concept: strong-induction
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Breaking 6 into parts needs every split below 6. Which induction fits?"
  reference_answer: "Ordinary only has the one before."
  difficulty: 2
  format: choice
  options:
  - text: "Strong"
    correct: true
  - text: "Ordinary"
    note: "Ordinary only has the one before."
- key: sequence
  concept: strong-induction
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the earlier cases
  - Assume all of them
  - Prove the next
  reference_answer: List the earlier cases → Assume all of them → Prove the next
  difficulty: 2
  stage: apply
---

## Strong induction {#prediction}
<!-- locator: Strong induction -->
<!-- concept: strong-induction -->
<!-- short -->

An AI proves a claim about a number by using only the one before it. The proof needs all smaller cases. What is missing?

### Try it
An AI proves a claim about a number by using only the one before it. The proof needs all smaller cases. What is missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: strong-induction -->
<!-- short -->

Strong induction assumes every earlier case, not only the one before, then proves the next.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: strong-induction -->
<!-- short -->

**An AI assumes only the previous case. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
If the step needs more than the previous case, ordinary induction is not enough.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which claim would ordinary induction fail to carry?

## Strong induction {#read}
<!-- locator: Full text -->

**An AI proves a claim about a number by using only the one before it. The proof needs all smaller cases. What is missing?** Strong induction assumes every earlier case, not only the one before, then proves the next.

1. List the earlier cases
2. Assume all of them
3. Prove the next

**To prove case 5 you need cases 1 through 4. How many earlier cases?** All four.

If the step needs more than the previous case, ordinary induction is not enough.

**What does strong induction assume?** every earlier case

### Compare the outcomes
The step uses case 2 and case 3 to reach case 5. Ordinary induction never assumed case 2.

**Watch for this mistake.** An AI assumes only the previous case. Which step fails?

**Think back.** Which claim would ordinary induction fail to carry?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
