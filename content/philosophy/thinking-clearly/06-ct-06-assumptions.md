---
slug: ct-06-assumptions
title: Hidden assumptions
objectives:
- A cheaper train ticket makes the whole trip cheaper. What might overturn that conclusion?
concepts:
- ct-assumptions
exercises:
- key: ct-recall
  concept: ct-assumptions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Required shipping” belong?
  typed: false
  text: Choose {{Can erase a discount}}.
  decoys:
  - Cannot change the bill alone
  reference_answer: “Required shipping” belongs under “Can erase a discount”. A hidden assumption connects a reason
    to a conclusion. Negate the proposed bridge. If the conclusion loses its support, you found a dependency.
  difficulty: 2
- key: ct-apply
  concept: ct-assumptions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “A new product photo”.
  typed: false
  text: Choose {{Cannot change the bill alone}}.
  decoys:
  - Can erase a discount
  reference_answer: “A new product photo” belongs under “Cannot change the bill alone”. A hidden assumption connects
    a reason to a conclusion. Negate the proposed bridge. If the conclusion loses its support, you found a dependency.
  difficulty: 1
- key: ct-groups
  concept: ct-assumptions
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Can erase a discount:
    - A new service fee
    Cannot change the bill alone:
    - A different logo
  reference_answer: “A new service fee” belongs under “Can erase a discount”. “A different logo” belongs under “Cannot
    change the bill alone”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-assumptions
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - It must load faster.
  - A smaller file needs less storage.
  wrong: 0
  fix: Compare decoding time too.
  decoys:
  - It must load slower.
  replies:
  - piece: It must load slower.
    note: Extra processing can exceed the time saved on transfer.
  reference_answer: Extra processing can exceed the time saved on transfer.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-assumptions
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The new route is two miles shorter.
  - Shorter routes always take less time.
  - We have yet to measure the traffic.
  wrong: 1
  fix: Travel time also depends on traffic.
  decoys:
  - The new route must be slower.
  reference_answer: A single slow intersection could erase the distance advantage.
  replies:
  - piece: The new route must be slower.
    note: A single slow intersection could erase the distance advantage.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-assumptions
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - The cheaper printer always costs less overall.
  - It costs less to buy.
  wrong: 0
  fix: Compare ink costs too.
  decoys:
  - Both cost the same to run.
  reference_answer: Purchase price omits future costs.
  replies:
  - piece: Both cost the same to run.
    note: Purchase price omits future costs.
  stage: apply
- key: ct-contrast
  concept: ct-assumptions
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A store extends hours to grow sales. What must be true for this to add sales?
  options:
  - text: Some purchases would otherwise be lost
    correct: true
  - text: Every current shopper comes later
    note: Shifting existing purchases to another hour adds no sales.
  reference_answer: Shifting existing purchases to another hour adds no sales.
  difficulty: 3
- key: ct-transfer
  concept: ct-assumptions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: An app saves a minute per use but needs an hour of setup. How many uses break even?
  options:
  - text: '60'
    correct: true
  - text: '59'
    note: Sixty minutes saved exactly offset the setup hour.
  reference_answer: Sixty minutes saved exactly offset the setup hour.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-assumptions -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Hidden assumptions {#idea}
<!-- locator: Rule -->
<!-- short -->

A hidden assumption connects a reason to a conclusion. Negate the proposed bridge. If the conclusion loses its support, you found a dependency.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Extra processing can exceed the time saved on transfer.

## Hidden assumptions {#read}
<!-- locator: Full text -->

**A cheaper train ticket makes the whole trip cheaper. What might overturn that conclusion?** A costly ride to the station.

A hidden assumption connects a reason to a conclusion. Negate the proposed bridge. If the conclusion loses its support, you found a dependency.

- Save 8 on fare → No other costs → Save 8
- Save 8 on fare → Transfer costs 8 → Tie
- Save 8 on fare → Transfer costs 12 → Lose 4

**What can we conclude?** A smaller file needs less storage. Compare decoding time too. Extra processing can exceed the time saved on transfer.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Validity and soundness](https://iep.utm.edu/val-snd/)
