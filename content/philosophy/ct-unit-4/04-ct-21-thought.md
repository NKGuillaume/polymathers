---
slug: ct-21-thought
title: Thought experiments
objectives:
- Two identical essays receive different scores after author names change. Which variable did the test isolate?
concepts:
- ct-thought
exercises:
- key: ct-recall
  concept: ct-thought
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Same ticket with different labels” belong?
  typed: false
  text: Choose {{Controlled change}}.
  decoys:
  - Confounded change
  reference_answer: “Same ticket with different labels” belongs under “Controlled change”. A thought experiment
    changes one feature while holding the others fixed. State what your principle predicts, then test whether the
    imagined case exposes an exception. An imagined outcome cannot measure real prevalence.
  difficulty: 2
- key: ct-apply
  concept: ct-thought
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “New price and faster trip”.
  typed: false
  text: Choose {{Confounded change}}.
  decoys:
  - Controlled change
  reference_answer: “New price and faster trip” belongs under “Confounded change”. A thought experiment changes
    one feature while holding the others fixed. State what your principle predicts, then test whether the imagined
    case exposes an exception. An imagined outcome cannot measure real prevalence.
  difficulty: 1
- key: ct-groups
  concept: ct-thought
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Controlled change:
    - Same work with names swapped
    Confounded change:
    - New work and new name
  reference_answer: “Same work with names swapped” belongs under “Controlled change”. “New work and new name” belongs
    under “Confounded change”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-thought
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - Exceptions are common.
  - Imagine one exception to a fairness rule.
  wrong: 0
  fix: Check the rule’s scope.
  decoys:
  - Most people reject it.
  replies:
  - piece: Most people reject it.
    note: A possible counterexample tests a universal principle without telling us its frequency.
  reference_answer: A possible counterexample tests a universal principle without telling us its frequency.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-thought
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Imagine a cheaper ticket on a faster train.
  - The imagined riders prefer it.
  - This isolates the effect of price.
  wrong: 2
  fix: Hold speed fixed when comparing prices.
  decoys:
  - The preference can only reflect speed.
  reference_answer: Two attributes changed together. Either could influence the choice.
  replies:
  - piece: The preference can only reflect speed.
    note: Two attributes changed together. Either could influence the choice.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-thought
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Both size and color change.
  - The comparison isolates size.
  wrong: 1
  fix: Keep color fixed.
  decoys:
  - The comparison isolates color.
  reference_answer: Change one feature to test its effect.
  replies:
  - piece: The comparison isolates color.
    note: Change one feature to test its effect.
  stage: apply
- key: ct-contrast
  concept: ct-thought
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Which comparison isolates the effect of a fee?
  options:
  - text: Identical offers differing only in fee
    correct: true
  - text: A cheaper offer with faster service
    note: The second comparison changes two features.
  reference_answer: The second comparison changes two features.
  difficulty: 3
- key: ct-transfer
  concept: ct-thought
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A rule says no secret can ever be shared. What could a carefully chosen imagined exception establish?
  options:
  - text: The rule may need conditions
    correct: true
  - text: How often people break the rule
    note: A case can challenge necessity without providing a measured frequency.
  reference_answer: A case can challenge necessity without providing a measured frequency.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-thought -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Thought experiments {#idea}
<!-- locator: Rule -->
<!-- short -->

A thought experiment changes one feature while holding the others fixed. State what your principle predicts, then test whether the imagined case exposes an exception. An imagined outcome cannot measure real prevalence.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
A possible counterexample tests a universal principle without telling us its frequency.

## Thought experiments {#read}
<!-- locator: Full text -->

**Two identical essays receive different scores after author names change. Which variable did the test isolate?** The displayed name.

A thought experiment changes one feature while holding the others fixed. State what your principle predicts, then test whether the imagined case exposes an exception. An imagined outcome cannot measure real prevalence.

- Same essay → Name hidden → Baseline
- Same essay → Name shown → Compare
- New essay → Name shown → Two changes

**What can we conclude?** Imagine one exception to a fairness rule. Check the rule’s scope. A possible counterexample tests a universal principle without telling us its frequency.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Thought experiments](https://plato.stanford.edu/entries/thought-experiment/)
