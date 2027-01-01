---
slug: calc-26-compound-interest
title: Compound interest
objectives:
- How does compounding change the growth?
- Which formula is the continuous limit?
concepts:
- compound-interest
exercises:
- key: trace
  concept: compound-interest
  kind: check
  dimension: application
  format: order
  prompt: Build compound interest in order.
  items:
  - Start with principal P
  - Multiply by (1 + r/n) each period
  - After nt periods get P (1 + r/n)^(nt)
  reference_answer: Start with principal P → Multiply by (1 + r/n) each period → After nt periods get P (1 + r/n)^(nt)
  difficulty: 2
- key: measure
  concept: compound-interest
  kind: check
  dimension: application
  format: numeric
  prompt: P=100, r=0.1, n=1, t=1. Final amount?
  answer: 110
  tolerance: 0
  reference_answer: 100 * 1.1 = 110.
  difficulty: 2
- key: repair
  concept: compound-interest
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: More frequent compounding approaches P e^(rt).
  difficulty: 2
  format: fix
  lines:
  - Discrete compounding is P (1 + r/n)^(nt)
  - Continuous limit is P e^(rt)
  - More compounding always lowers the final amount
  wrong: 3
  fix: Continuous limit is P e^(rt)
  decoys:
  - Compounding decreases the total
  replies:
  - piece: Compounding decreases the total
    note: More frequent compounding increases the total toward the continuous limit.
- key: decision
  concept: compound-interest
  kind: check
  dimension: application
  prompt: Which formula is the continuous limit?
  reference_answer: P e^(rt).
  difficulty: 2
  format: blanks
  text: {{P e^(rt)}}.
  decoys:
  - P (1 + r)
  replies:
  - piece: P (1 + r)
    note: That is annual compounding.
- key: new-case
  concept: compound-interest
  kind: check
  dimension: application
  prompt: P=100, r=0.1, continuous, t=1. Approximate final amount? (e^0.1 ≈ 1.105)
  reference_answer: About 110.5.
  difficulty: 2
  format: numeric
  answer: 110.5
  tolerance: 0.1
- key: another-trace
  concept: compound-interest
  kind: check
  dimension: application
  prompt: How does compounding change the growth?
  reference_answer: More frequent compounding increases the final amount toward P e^(rt).
  difficulty: 2
  format: choice
  options:
  - text: Increases toward the continuous limit
    correct: true
  - text: Decreases the final amount
    note: More compounding increases the total.
  case_of: trace
- key: another-measure
  concept: compound-interest
  kind: check
  dimension: application
  format: numeric
  prompt: P=200, r=0.05, n=1, t=1. Final amount?
  answer: 210
  tolerance: 0
  reference_answer: 200 * 1.05 = 210.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: compound-interest
  kind: check
  dimension: application
  prompt: Which formula is the continuous limit?
  reference_answer: P e^(rt).
  difficulty: 2
  format: choice
  options:
  - text: P e^(rt)
    correct: true
  - text: P (1 + r)
    note: That is annual compounding.
  case_of: repair
- key: another-decision
  concept: compound-interest
  kind: check
  dimension: application
  format: numeric
  prompt: P=100, r=0.1, n=1, t=1. Final amount?
  answer: 110
  tolerance: 0
  reference_answer: 100 * 1.1 = 110.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: compound-interest
  kind: check
  dimension: application
  prompt: Continuous compounding for one year at 10% on 100. Rough final amount?
  reference_answer: About 110.5.
  difficulty: 2
  format: numeric
  answer: 110.5
  tolerance: 0.1
  case_of: new-case
- key: count
  concept: compound-interest
  kind: end_check
  stage: recall
  dimension: recall
  prompt: P=100, r=0.1, n=1, t=1. Final amount?
  reference_answer: 100 * 1.1 = 110.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{110}}
- key: reason
  concept: compound-interest
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which formula is the continuous limit?
  reference_answer: P e^(rt).
  difficulty: 3
  format: choice
  options:
  - text: P e^(rt)
    correct: true
  - text: P (1 + r)
    note: That is annual compounding.
- key: elsewhere
  concept: compound-interest
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Continuous compounding for one year at 10% on 100. Rough final amount?
  reference_answer: About 110.5.
  difficulty: 3
  format: numeric
  answer: 110.5
  tolerance: 0.1
- key: first
  concept: compound-interest
  kind: end_check
  stage: apply
  dimension: application
  prompt: How does compounding change the growth?
  reference_answer: More frequent compounding increases the final amount toward P e^(rt).
  difficulty: 2
  format: choice
  options:
  - text: Increases toward the continuous limit
    correct: true
  - text: Decreases the final amount
    note: More compounding increases the total.
- key: sequence
  concept: compound-interest
  kind: end_check
  dimension: application
  format: order
  prompt: Put compound interest in order.
  items:
  - Start with principal P
  - Multiply by (1 + r/n) each period
  - After nt periods get P (1 + r/n)^(nt)
  reference_answer: Start with principal P → Multiply by (1 + r/n) each period → After nt periods get P (1 + r/n)^(nt)
  difficulty: 2
  stage: apply
---

## Compound interest {#prediction}
<!-- locator: Compound interest -->
<!-- concept: compound-interest -->
<!-- short -->

How does compounding change the growth?

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: compound-interest -->
<!-- short -->

Discrete compounding is P (1 + r/n)^(nt). As n grows, this approaches the continuous limit P e^(rt).

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: compound-interest -->
<!-- short -->

**An AI says more compounding lowers the final amount. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Continuous limit is P e^(rt). More frequent compounding increases the total toward that limit.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
More frequent compounding approaches P e^(rt).

**Check your result.** Continuous compounding for one year at 10% on 100. Rough final amount? About 110.5. 100 * e^0.1 ≈ 110.5.

## Compound interest {#read}
<!-- locator: Full text -->

**How does compounding change the growth?** More frequent compounding increases the final amount toward P e^(rt).

Discrete compounding is P (1 + r/n)^(nt). As n grows, this approaches the continuous limit P e^(rt).

1. Start with principal P
2. Multiply by (1 + r/n) each period
3. After nt periods get P (1 + r/n)^(nt)

**P=100, r=0.1, n=1, t=1. Final amount?** 100 * 1.1 = 110.

Continuous limit is P e^(rt). More frequent compounding increases the total toward that limit.

**Which formula is the continuous limit?** P e^(rt).

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
