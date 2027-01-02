---
slug: ct-12-bias
title: Confirmation bias
objectives:
- You suspect remote work hurts output. What should you actively look for?
concepts:
- ct-bias
exercises:
- key: ct-recall
  concept: ct-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Set a rejection rule early” belong?
  typed: false
  text: Choose {{Tests a belief}}.
  decoys:
  - Protects a belief
  reference_answer: “Set a rejection rule early” belongs under “Tests a belief”. Confirmation bias favors evidence
    that fits an existing belief. Decide what would count against it before searching and apply the same standards
    to both sides.
  difficulty: 2
- key: ct-apply
  concept: ct-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Read only supporters”.
  typed: false
  text: Choose {{Protects a belief}}.
  decoys:
  - Tests a belief
  reference_answer: “Read only supporters” belongs under “Protects a belief”. Confirmation bias favors evidence
    that fits an existing belief. Decide what would count against it before searching and apply the same standards
    to both sides.
  difficulty: 1
- key: ct-groups
  concept: ct-bias
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Tests a belief:
    - Search for exceptions
    Protects a belief:
    - Discard inconvenient cases
  reference_answer: “Search for exceptions” belongs under “Tests a belief”. “Discard inconvenient cases” belongs
    under “Protects a belief”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-bias
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - The ranking is unbiased.
  - A team removes low ratings only for its preferred design.
  wrong: 0
  fix: Apply one exclusion rule.
  decoys:
  - Remove all rival praise.
  replies:
  - piece: Remove all rival praise.
    note: Unequal filtering changes which evidence survives.
  reference_answer: Unequal filtering changes which evidence survives.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-bias
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Our survey represents all riders.
  - We invited only people who praised the route.
  - Every respondent liked it.
  wrong: 0
  fix: Our responses describe selected supporters.
  decoys:
  - Collecting more praise will fix the sample.
  reference_answer: The invitation rule systematically leaves out opposing experiences.
  replies:
  - piece: Collecting more praise will fix the sample.
    note: The invitation rule systematically leaves out opposing experiences.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-bias
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Only fans were invited to the poll.
  - This tells us what critics think.
  wrong: 1
  fix: Critics were left out.
  decoys:
  - All critics agree with fans.
  reference_answer: The group of interest had no chance to respond.
  replies:
  - piece: All critics agree with fans.
    note: The group of interest had no chance to respond.
  stage: apply
- key: ct-contrast
  concept: ct-bias
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A critic gives a weak counterexample. Must you accept it to avoid bias?
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: Use the same quality threshold for supporting and opposing evidence.
  reference_answer: Use the same quality threshold for supporting and opposing evidence.
  difficulty: 3
- key: ct-transfer
  concept: ct-bias
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A hiring panel reads names before scoring. Which change tests whether expectations affect scores?
  options:
  - text: Compare blind and named scoring on the same work
    correct: true
  - text: Interview more panelists about fairness
    note: Holding work constant makes a change in judgment easier to detect.
  reference_answer: Holding work constant makes a change in judgment easier to detect.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-bias -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Confirmation bias {#idea}
<!-- locator: Rule -->
<!-- short -->

Confirmation bias favors evidence that fits an existing belief. Decide what would count against it before searching and apply the same standards to both sides.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Unequal filtering changes which evidence survives.

## Confirmation bias {#read}
<!-- locator: Full text -->

**You suspect remote work hurts output. What should you actively look for?** Comparable teams that improved.

Confirmation bias favors evidence that fits an existing belief. Decide what would count against it before searching and apply the same standards to both sides.

- Failures only → Five examples → One-sided
- All teams → Five of fifty → Base rate
- Matched teams → Similar rates → Revise

**What can we conclude?** A team removes low ratings only for its preferred design. Apply one exclusion rule. Unequal filtering changes which evidence survives.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fallacies](https://plato.stanford.edu/entries/fallacies/)
