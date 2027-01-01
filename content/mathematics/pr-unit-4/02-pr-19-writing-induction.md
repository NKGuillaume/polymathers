---
slug: pr-19-writing-induction
title: Writing an induction proof
objectives:
- What four pieces does the write-up need?
- Where do you say the step is used?
concepts:
- writing-induction
exercises:
- key: trace
  concept: writing-induction
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the claim
  - Write the base
  - Use the hypothesis in the step
  reference_answer: Name the claim → Write the base → Use the hypothesis in the step
  difficulty: 2
- key: measure
  concept: writing-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "A proof names the hypothesis and uses it once. How many uses is the minimum?"
  answer: 1
  tolerance: 0
  reference_answer: "It must be used at least once."
  difficulty: 2
- key: repair
  concept: writing-induction
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The hypothesis must be used"
  difficulty: 2
  format: fix
  lines:
  - "Naming the hypothesis is enough"
  - "The hypothesis must be used"
  - The rule still needs a check
  wrong: 0
  fix: "The hypothesis must be used"
  decoys:
  - "The base can be skipped"
  replies:
  - piece: "The base can be skipped"
    note: "An AI names the hypothesis and never uses it. Which step fails?"
- key: decision
  concept: writing-induction
  kind: check
  dimension: application
  prompt: "What must the step do?"
  reference_answer: "use the hypothesis"
  difficulty: 2
  format: blanks
  text: "The answer is {{use the hypothesis}}."
  decoys:
  - "repeat the base"
  replies:
  - piece: "repeat the base"
    note: "An AI names the hypothesis and never uses it. Which step fails?"
- key: new-case
  concept: writing-induction
  kind: check
  dimension: application
  format: numeric
  prompt: "Claim, base, step, and one use. How many pieces is that?"
  answer: 4
  tolerance: 0
  reference_answer: "Four pieces."
  difficulty: 2
- key: another-trace
  concept: writing-induction
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A write-up has a base and a step that never mentions the hypothesis. Which piece is missing?"
  reference_answer: "The use of the hypothesis"
  difficulty: 2
  options:
  - text: "The use of the hypothesis"
    correct: true
  - text: "The base"
    note: "An AI names the hypothesis and never uses it. Which step fails?"
- key: another-measure
  concept: writing-induction
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A proof names the hypothesis and uses it once. How many uses is the minimum?"
  answer: 1
  tolerance: 0
  reference_answer: "It must be used at least once."
  difficulty: 2
- key: another-repair
  concept: writing-induction
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Claim, base, step, and one use. How many pieces is that?"
  answer: 4
  tolerance: 0
  reference_answer: "Four pieces."
  difficulty: 2
- key: another-decision
  concept: writing-induction
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Claim, base, step, and one use. How many pieces is that?"
  answer: 4
  tolerance: 0
  reference_answer: "Four pieces."
  difficulty: 2
- key: another-new-case
  concept: writing-induction
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Claim, base, step, and one use. How many pieces is that?"
  answer: 4
  tolerance: 0
  reference_answer: "Four pieces."
  difficulty: 2
- key: count
  concept: writing-induction
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Minimum uses of the hypothesis?"
  reference_answer: "It must be used at least once."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: writing-induction
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which write-up is complete?"
  reference_answer: "The use is the point of the step."
  difficulty: 2
  format: choice
  options:
  - text: "Claim, base, step, and a use"
    correct: true
  - text: "Base only"
    note: "The use is the point of the step."
- key: elsewhere
  concept: writing-induction
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Claim, base, step, and one use. How many pieces is that?"
  answer: 4
  tolerance: 0
  reference_answer: "Four pieces."
  difficulty: 2
- key: first
  concept: writing-induction
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You write the claim and the base. Which two pieces remain?"
  reference_answer: "Four pieces, two done."
  difficulty: 2
  format: choice
  options:
  - text: "The step and its use of the hypothesis"
    correct: true
  - text: "Another base"
    note: "Four pieces, two done."
- key: sequence
  concept: writing-induction
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the claim
  - Write the base
  - Use the hypothesis in the step
  reference_answer: Name the claim → Write the base → Use the hypothesis in the step
  difficulty: 2
  stage: apply
---

## Writing an induction proof {#prediction}
<!-- locator: Writing an induction proof -->
<!-- concept: writing-induction -->
<!-- short -->

An AI writes a proof and never says where it uses the inductive hypothesis. What is missing?

### Try it
An AI writes a proof and never says where it uses the inductive hypothesis. What is missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: writing-induction -->
<!-- short -->

Name the claim, the base, the step, and the line where the hypothesis is used. A step that never uses it is not a step.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: writing-induction -->
<!-- short -->

**An AI names the hypothesis and never uses it. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The hypothesis must be used. Naming it is not the same as using it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which line would show the hypothesis was used?

## Writing an induction proof {#read}
<!-- locator: Full text -->

**An AI writes a proof and never says where it uses the inductive hypothesis. What is missing?** Name the claim, the base, the step, and the line where the hypothesis is used. A step that never uses it is not a step.

1. Name the claim
2. Write the base
3. Use the hypothesis in the step

**A proof names the hypothesis and uses it once. How many uses is the minimum?** It must be used at least once.

The hypothesis must be used. Naming it is not the same as using it.

**What must the step do?** use the hypothesis

### Compare the outcomes
A step that never uses the hypothesis proves nothing about the next case.

**Watch for this mistake.** An AI names the hypothesis and never uses it. Which step fails?

**Think back.** Which line would show the hypothesis was used?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
