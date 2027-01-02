---
slug: net-21-finding-the-layer
title: Finding the layer that fails
objectives:
- Which test splits the causes in half?
- What would each result mean?
concepts:
- net-layer-fail
exercises:
- key: trace
  concept: net-layer-fail
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the remaining causes
  - Pick the test that splits them
  - Read which half remains
  reference_answer: List the remaining causes → Pick the test that splits them → Read which half remains
  difficulty: 2
- key: measure
  concept: net-layer-fail
  kind: check
  dimension: application
  format: numeric
  prompt: "Two causes left. A test that splits them leaves how many?"
  answer: 1
  tolerance: 0
  reference_answer: "One half."
  difficulty: 2
- key: repair
  concept: net-layer-fail
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Test the layer that splits the causes"
  difficulty: 2
  format: fix
  lines:
  - "Restart everything"
  - "Test the layer that splits the causes"
  - The rule still needs a check
  wrong: 0
  fix: "Test the layer that splits the causes"
  decoys:
  - "Test a layer you already ruled out"
  replies:
  - piece: "Test a layer you already ruled out"
    note: "An AI restarts everything. Which step fails?"
- key: decision
  concept: net-layer-fail
  kind: check
  dimension: application
  prompt: "What does a splitting test do?"
  reference_answer: "removes half the causes"
  difficulty: 2
  format: blanks
  text: "The answer is {{removes half the causes}}."
  decoys:
  - "restarts the server"
  replies:
  - piece: "restarts the server"
    note: "An AI restarts everything. Which step fails?"
- key: new-case
  concept: net-layer-fail
  kind: check
  dimension: application
  format: numeric
  prompt: "Opens by number, fails by name. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The number worked."
  difficulty: 2
- key: another-trace
  concept: net-layer-fail
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A bank site fails by name and works by number. What failed?"
  reference_answer: "The name lookup"
  difficulty: 2
  options:
  - text: "The name lookup"
    correct: true
  - text: "The server"
    note: "An AI restarts everything. Which step fails?"
- key: another-measure
  concept: net-layer-fail
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two causes left. A test that splits them leaves how many?"
  answer: 1
  tolerance: 0
  reference_answer: "One half."
  difficulty: 2
- key: another-repair
  concept: net-layer-fail
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Opens by number, fails by name. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The number worked."
  difficulty: 2
- key: another-decision
  concept: net-layer-fail
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Opens by number, fails by name. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The number worked."
  difficulty: 2
- key: another-new-case
  concept: net-layer-fail
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Opens by number, fails by name. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The number worked."
  difficulty: 2
- key: count
  concept: net-layer-fail
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Causes left after a split of two?"
  reference_answer: "One half."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-layer-fail
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which test splits name from server?"
  reference_answer: "By number skips the name."
  difficulty: 2
  format: choice
  options:
  - text: "Open by number"
    correct: true
  - text: "Restart the laptop"
    note: "By number skips the name."
- key: elsewhere
  concept: net-layer-fail
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Opens by number, fails by name. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The number worked."
  difficulty: 2
- key: first
  concept: net-layer-fail
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The number works and the name does not. What remains?"
  reference_answer: "The server already answered."
  difficulty: 2
  format: choice
  options:
  - text: "The name"
    correct: true
  - text: "The server"
    note: "The server already answered."
- key: sequence
  concept: net-layer-fail
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the remaining causes
  - Pick the test that splits them
  - Read which half remains
  reference_answer: List the remaining causes → Pick the test that splits them → Read which half remains
  difficulty: 2
  stage: apply
---

## Finding the layer that fails {#prediction}
<!-- locator: Finding the layer that fails -->
<!-- concept: net-layer-fail -->
<!-- short -->

An AI says restart everything. Which test splits the causes in half?

### Try it
An AI says restart everything. Which test splits the causes in half?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-layer-fail -->
<!-- short -->

Test the layer that splits the remaining causes in half. A result on one side removes the other half.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-layer-fail -->
<!-- short -->

**An AI restarts everything. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Split in half. Do not restart everything.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
The site opens by number and not by name. What does that remove?

## Finding the layer that fails {#read}
<!-- locator: Full text -->

**An AI says restart everything. Which test splits the causes in half?** Test the layer that splits the remaining causes in half. A result on one side removes the other half.

1. List the remaining causes
2. Pick the test that splits them
3. Read which half remains

**Two causes left. A test that splits them leaves how many?** One half.

Split in half. Do not restart everything.

**What does a splitting test do?** removes half the causes

### Compare the outcomes
Restarting tests nothing. A split removes half.

**Watch for this mistake.** An AI restarts everything. Which step fails?

**Think back.** The site opens by number and not by name. What does that remove?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
