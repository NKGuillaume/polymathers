---
slug: ct-09-equivocation
title: Words that change meaning
objectives:
- A free trial costs nothing. A free citizen makes choices. Is free doing the same work?
concepts:
- ct-equivocation
exercises:
- key: ct-recall
  concept: ct-equivocation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “No charge to download” belong?
  typed: false
  text: Choose {{Price}}.
  decoys:
  - Permission
  reference_answer: “No charge to download” belongs under “Price”. Equivocation uses one word in different senses
    as if they were interchangeable. Replace each use with its precise meaning and test the argument again.
  difficulty: 2
- key: ct-apply
  concept: ct-equivocation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Allowed to share”.
  typed: false
  text: Choose {{Permission}}.
  decoys:
  - Price
  reference_answer: “Allowed to share” belongs under “Permission”. Equivocation uses one word in different senses
    as if they were interchangeable. Replace each use with its precise meaning and test the argument again.
  difficulty: 1
- key: ct-groups
  concept: ct-equivocation
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Price:
    - No entry fee
    Permission:
    - Allowed to modify
  reference_answer: “No entry fee” belongs under “Price”. “Allowed to modify” belongs under “Permission”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-equivocation
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - Its impact must be large.
  - The result is statistically significant.
  wrong: 0
  fix: Check the effect size.
  decoys:
  - Its impact must be tiny.
  replies:
  - piece: Its impact must be tiny.
    note: Statistical evidence and practical size answer different questions.
  reference_answer: Statistical evidence and practical size answer different questions.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-equivocation
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The library is open to everyone.
  - Its records must therefore be open to everyone.
  - The entrance has no access gate.
  wrong: 1
  fix: Access to records is a separate question.
  decoys:
  - Every visitor may inspect all loans.
  reference_answer: Access to the building and access to a borrowing history are different permissions.
  replies:
  - piece: Every visitor may inspect all loans.
    note: Access to the building and access to a borrowing history are different permissions.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-equivocation
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - A feather is light in weight.
  - It must shine in the dark.
  wrong: 1
  fix: Its weight says nothing about brightness.
  decoys:
  - It must be white.
  reference_answer: Weight and brightness are different properties.
  replies:
  - piece: It must be white.
    note: Weight and brightness are different properties.
  stage: apply
- key: ct-contrast
  concept: ct-equivocation
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A light suitcase and a light shade share a word. When does that become a reasoning error?
  options:
  - text: When low weight is used to infer pale color
    correct: true
  - text: Whenever both appear in a sentence
    note: The inference depends on shifting meaning.
  reference_answer: The inference depends on shifting meaning.
  difficulty: 3
- key: ct-transfer
  concept: ct-equivocation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A public event is open to visitors. Does it follow that every photo taken there is public property?
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: Being open to attendance does not settle ownership of a photo.
  reference_answer: Being open to attendance does not settle ownership of a photo.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-equivocation -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Words that change meaning {#idea}
<!-- locator: Rule -->
<!-- short -->

Equivocation uses one word in different senses as if they were interchangeable. Replace each use with its precise meaning and test the argument again.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Statistical evidence and practical size answer different questions.

## Words that change meaning {#read}
<!-- locator: Full text -->

**A free trial costs nothing. A free citizen makes choices. Is free doing the same work?** No.

Equivocation uses one word in different senses as if they were interchangeable. Replace each use with its precise meaning and test the argument again.

- Free sample → No price → Cost
- Free person → Can choose → Agency
- Free time → No commitment → Availability

**What can we conclude?** The result is statistically significant. Check the effect size. Statistical evidence and practical size answer different questions.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fallacies](https://plato.stanford.edu/entries/fallacies/)
