---
slug: dm-15-ranking-growth-rates
title: Ranking growth rates
objectives:
- What happens to the work when the input doubles?
- Which cost grows fastest?
concepts:
- growth-rates
exercises:
- key: trace
  concept: growth-rates
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Name what doubling does to each cost
  - Compare those changes
  - Rank the fastest grower last
  reference_answer: Name what doubling does to each cost then Compare those changes then Rank the fastest grower last
  difficulty: 2
- key: measure
  concept: growth-rates
  kind: check
  dimension: application
  format: numeric
  prompt: "A nested loop does 4 steps on 2 items. About how many on 4 items?"
  answer: 16
  tolerance: 0
  reference_answer: "Doubling squares a nested loop, so about 16."
  difficulty: 2
- key: repair
  concept: growth-rates
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Rank by what doubling does"
  difficulty: 2
  format: fix
  lines:
  - "Rank by one small input"
  - "Rank by what doubling does"
  - The rule still needs a check
  wrong: 0
  fix: "Rank by what doubling does"
  decoys:
  - "Rank by the name of the loop"
  replies:
  - piece: "Rank by the name of the loop"
    note: That is the claim that fails.
- key: decision
  concept: growth-rates
  kind: check
  dimension: application
  prompt: "Which cost grows fastest?"
  reference_answer: "the nested loop"
  difficulty: 2
  format: blanks
  text: "The answer is {{the nested loop}}."
  decoys:
  - "the constant"
  replies:
  - piece: "the constant"
    note: That is the claim that fails.
- key: new-case
  concept: growth-rates
  kind: check
  dimension: application
  format: numeric
  prompt: "Linear cost is 5 on 5 items. About how many on 10?"
  answer: 10
  tolerance: 0
  reference_answer: "Doubling doubles a linear cost."
  difficulty: 2
- key: another-trace
  concept: growth-rates
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Name what doubling does to each cost
  - Compare those changes
  - Rank the fastest grower last
  reference_answer: Name what doubling does to each cost then Compare those changes then Rank the fastest grower last
  difficulty: 2
- key: another-measure
  concept: growth-rates
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A nested loop does 4 steps on 2 items. About how many on 4 items?"
  answer: 16
  tolerance: 0
  reference_answer: "Doubling squares a nested loop, so about 16."
  difficulty: 2
- key: another-repair
  concept: growth-rates
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Rank by what doubling does"
  difficulty: 2
  lines:
  - "Rank by one small input"
  - "Rank by what doubling does"
  - The rule still needs a check
  wrong: 0
  fix: "Rank by what doubling does"
  decoys:
  - "Rank by the name of the loop"
  replies:
  - piece: "Rank by the name of the loop"
    note: That is the claim that fails.
- key: another-decision
  concept: growth-rates
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "Which cost grows fastest?"
  reference_answer: "the nested loop"
  difficulty: 2
  text: "The answer is {{the nested loop}}."
  decoys:
  - "the constant"
  replies:
  - piece: "the constant"
    note: That is the claim that fails.
- key: another-new-case
  concept: growth-rates
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Linear cost is 5 on 5 items. About how many on 10?"
  answer: 10
  tolerance: 0
  reference_answer: "Doubling doubles a linear cost."
  difficulty: 2
- key: first
  concept: growth-rates
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Linear cost is 5 on 5 items. About how many on 10?"
  answer: 10
  tolerance: 0
  reference_answer: "Doubling doubles a linear cost."
  difficulty: 2
- key: reason
  concept: growth-rates
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which ranking is right?"
  options:
  - text: "Nested grows faster than linear"
    correct: true
  - text: "They grow the same"
    note: That is the claim that fails.
  reference_answer: "Nested grows faster than linear"
  difficulty: 2
- key: elsewhere
  concept: growth-rates
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Linear cost is 5 on 5 items. About how many on 10?"
  answer: 10
  tolerance: 0
  reference_answer: "Doubling doubles a linear cost."
  difficulty: 2
- key: count
  concept: growth-rates
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "A nested loop does 4 steps on 2 items. About how many on 4 items?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{16}}"
- key: sequence
  concept: growth-rates
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name what doubling does to each cost
  - Compare those changes
  - Rank the fastest grower last
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Ranking growth rates {#prediction}
<!-- locator: Ranking growth rates -->
<!-- concept: growth-rates -->
<!-- short -->

An AI says a nested loop and a single loop grow the same way. What happens to each when the input doubles?

### Try it
An AI says a nested loop and a single loop grow the same way. What happens to each when the input doubles?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: growth-rates -->
<!-- short -->

When the input doubles, a constant stays put, a linear cost doubles, and a nested loop roughly quadruples. Rank by what doubling does.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: growth-rates -->
<!-- short -->

**An AI ranks by the cost on one small input. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
When the input doubles, a constant stays put, a linear cost doubles, and a nested loop roughly quadruples. Rank by what doubling does.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Ranking growth rates {#read}
<!-- locator: Full text -->

**An AI says a nested loop and a single loop grow the same way. What happens to each when the input doubles?** When the input doubles, a constant stays put, a linear cost doubles, and a nested loop roughly quadruples. Rank by what doubling does.

An AI ranks by the cost on one small input. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
