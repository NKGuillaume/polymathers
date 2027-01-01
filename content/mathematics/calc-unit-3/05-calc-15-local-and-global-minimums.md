---
slug: calc-15-local-and-global-minimums
title: Local and global minimums
objectives:
- You found a low point. What would show there is a lower one?
- Which minimum is only local?
concepts:
- local-global-minimums
exercises:
- key: trace
  concept: local-global-minimums
  kind: check
  dimension: application
  format: order
  prompt: Build the check for a lower point in order.
  items:
  - Note the loss at the found point
  - Sample other starting points
  - Compare the final losses
  reference_answer: Note the loss at the found point → Sample other starting points → Compare the final losses
  difficulty: 2
- key: measure
  concept: local-global-minimums
  kind: check
  dimension: application
  format: numeric
  prompt: Found loss 4. Another run ends at 2. Is the first global? (0 = no)
  answer: 0
  tolerance: 0
  reference_answer: A lower loss exists, so not global.
  difficulty: 2
- key: repair
  concept: local-global-minimums
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: A local minimum need not be global.
  difficulty: 2
  format: fix
  lines:
  - Gradient is zero at a local minimum
  - Every local minimum is the global minimum
  - Other basins can be lower
  wrong: 2
  fix: A local minimum need not be global
  decoys:
  - One run is enough
  replies:
  - piece: One run is enough
    note: Different starts can find lower points.
- key: decision
  concept: local-global-minimums
  kind: check
  dimension: application
  prompt: What would show there is a lower point?
  reference_answer: A run that ends with a lower loss.
  difficulty: 2
  format: blanks
  text: A run that ends with a {{lower loss}}.
  decoys:
  - higher loss
  replies:
  - piece: higher loss
    note: Higher does not prove a better point exists.
- key: new-case
  concept: local-global-minimums
  kind: check
  dimension: application
  prompt: Three runs end at losses 5, 5, 5. Is it proven global? (0 = no)
  reference_answer: No; other starts might be lower.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
- key: another-trace
  concept: local-global-minimums
  kind: check
  dimension: application
  prompt: You found a low point. What would show there is a lower one?
  reference_answer: A different start that ends lower.
  difficulty: 2
  format: choice
  options:
  - text: A different start that ends lower
    correct: true
  - text: The gradient is zero
    note: Zero gradient only shows a critical point.
  case_of: trace
- key: another-measure
  concept: local-global-minimums
  kind: check
  dimension: application
  format: numeric
  prompt: Found loss 1. All other runs are higher. Is it the best found so far? (1 = yes)
  answer: 1
  tolerance: 0
  reference_answer: Yes, among the runs tried.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: local-global-minimums
  kind: check
  dimension: application
  prompt: What would show there is a lower point?
  reference_answer: A run that ends with a lower loss.
  difficulty: 2
  format: choice
  options:
  - text: A run that ends with a lower loss
    correct: true
  - text: The gradient is zero
    note: Zero gradient only shows a critical point.
  case_of: repair
- key: another-decision
  concept: local-global-minimums
  kind: check
  dimension: application
  format: numeric
  prompt: Found loss 4. Another run ends at 2. Is the first global? (0 = no)
  answer: 0
  tolerance: 0
  reference_answer: A lower loss exists, so not global.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: local-global-minimums
  kind: check
  dimension: application
  prompt: One basin ends at 3, another at 7. Which is better?
  reference_answer: The basin that ends at 3.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: local-global-minimums
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Found loss 4. Another run ends at 2. Is the first global? (0 = no)
  reference_answer: A lower loss exists, so not global.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{0}}
- key: reason
  concept: local-global-minimums
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What would show there is a lower point?
  reference_answer: A run that ends with a lower loss.
  difficulty: 3
  format: choice
  options:
  - text: A run that ends with a lower loss
    correct: true
  - text: The gradient is zero
    note: Zero gradient only shows a critical point.
- key: elsewhere
  concept: local-global-minimums
  kind: end_check
  stage: transfer
  dimension: application
  prompt: One basin ends at 3, another at 7. Which is better?
  reference_answer: The basin that ends at 3.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: local-global-minimums
  kind: end_check
  stage: apply
  dimension: application
  prompt: You found a low point. What would show there is a lower one?
  reference_answer: A different start that ends lower.
  difficulty: 2
  format: choice
  options:
  - text: A different start that ends lower
    correct: true
  - text: The gradient is zero
    note: Zero gradient only shows a critical point.
- key: sequence
  concept: local-global-minimums
  kind: end_check
  dimension: application
  format: order
  prompt: Put the check for a lower point in order.
  items:
  - Note the loss at the found point
  - Sample other starting points
  - Compare the final losses
  reference_answer: Note the loss at the found point → Sample other starting points → Compare the final losses
  difficulty: 2
  stage: apply
---

## Local and global minimums {#prediction}
<!-- locator: Local and global minimums -->
<!-- concept: local-global-minimums -->
<!-- short -->

You found a low point. What would show there is a lower one?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: local-global-minimums -->
<!-- short -->

A local minimum is the lowest in a neighborhood. A global minimum is the lowest anywhere. Different starts can land in different basins.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: local-global-minimums -->
<!-- short -->

**An AI says the critical point it found is the global minimum. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A local minimum need not be global. Different starts can find lower points.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Try other starting points before calling it the best.

**Check your result.** One basin ends at 3, another at 7. Which is better? 3. The basin that ends at 3.

## Local and global minimums {#read}
<!-- locator: Full text -->

**You found a low point. What would show there is a lower one?** A different start that ends lower.

A local minimum is the lowest in a neighborhood. A global minimum is the lowest anywhere. Different starts can land in different basins.

1. Note the loss at the found point
2. Sample other starting points
3. Compare the final losses

**Found loss 4. Another run ends at 2. Is the first global?** A lower loss exists, so not global.

A local minimum need not be global. Different starts can find lower points.

**What would show there is a lower point?** A run that ends with a lower loss.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
