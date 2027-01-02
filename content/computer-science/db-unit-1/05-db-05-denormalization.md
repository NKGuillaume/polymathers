---
slug: db-05-denormalization
title: Denormalization
objectives:
- When is a copy worth it?
- What risk do you accept?
concepts:
- db-denormal
exercises:
- key: trace
  concept: db-denormal
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the read you want in one place
  - Copy the fact
  - Accept the stale risk
  reference_answer: Name the read you want in one place → Copy the fact → Accept the stale risk
  difficulty: 2
- key: measure
  concept: db-denormal
  kind: check
  dimension: application
  format: numeric
  prompt: "A copy for a fast read. Is it on purpose? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "On purpose."
  difficulty: 2
- key: repair
  concept: db-denormal
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Copy on purpose for a read"
  difficulty: 2
  format: fix
  lines:
  - "Never copy a fact"
  - "Copy on purpose for a read"
  - The rule still needs a check
  wrong: 0
  fix: "Copy on purpose for a read"
  decoys:
  - "A copy cannot go stale"
  replies:
  - piece: "A copy cannot go stale"
    note: "An AI says never copy. Which step fails?"
- key: decision
  concept: db-denormal
  kind: check
  dimension: application
  prompt: "What risk do you accept?"
  reference_answer: "a stale copy"
  difficulty: 2
  format: blanks
  text: "The answer is {{a stale copy}}."
  decoys:
  - "none"
  replies:
  - piece: "none"
    note: "An AI says never copy. Which step fails?"
- key: new-case
  concept: db-denormal
  kind: check
  dimension: application
  format: numeric
  prompt: "The original changes and you forget the copy. Is the copy stale? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Forgotten means stale."
  difficulty: 2
- key: another-trace
  concept: db-denormal
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A clinic copies a pet's name onto each visit for a fast list. What must change with a rename?"
  reference_answer: "The copy"
  difficulty: 2
  options:
  - text: "The copy"
    correct: true
  - text: "Nothing"
    note: "An AI says never copy. Which step fails?"
- key: another-measure
  concept: db-denormal
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A copy for a fast read. Is it on purpose? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "On purpose."
  difficulty: 2
- key: another-repair
  concept: db-denormal
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. The original changes and you forget the copy. Is the copy stale? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Forgotten means stale."
  difficulty: 2
- key: another-decision
  concept: db-denormal
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. The original changes and you forget the copy. Is the copy stale? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Forgotten means stale."
  difficulty: 2
- key: another-new-case
  concept: db-denormal
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "The original changes and you forget the copy. Is the copy stale? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Forgotten means stale."
  difficulty: 2
- key: count
  concept: db-denormal
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "On purpose? 1 for yes."
  reference_answer: "On purpose."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: db-denormal
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is the risk?"
  reference_answer: "The copy can lag."
  difficulty: 2
  format: choice
  options:
  - text: "A stale copy"
    correct: true
  - text: "A slower read"
    note: "The copy can lag."
- key: elsewhere
  concept: db-denormal
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. The original changes and you forget the copy. Is the copy stale? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Forgotten means stale."
  difficulty: 2
- key: first
  concept: db-denormal
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You copy a total onto a row. The source rows change. What is the total?"
  reference_answer: "A copy is not live."
  difficulty: 2
  format: choice
  options:
  - text: "Stale, until you update it"
    correct: true
  - text: "Always right"
    note: "A copy is not live."
- key: sequence
  concept: db-denormal
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the read you want in one place
  - Copy the fact
  - Accept the stale risk
  reference_answer: Name the read you want in one place → Copy the fact → Accept the stale risk
  difficulty: 2
  stage: apply
---

## Denormalization {#prediction}
<!-- locator: Denormalization -->
<!-- concept: db-denormal -->
<!-- short -->

An AI says you should never copy a fact. When would you?

### Try it
An AI says you should never copy a fact. When would you?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-denormal -->
<!-- short -->

Copy a fact on purpose when reading it in one place is worth the risk of a stale copy.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-denormal -->
<!-- short -->

**An AI says never copy. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
On purpose, for a read. The risk is staleness.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What must you update when the original changes?

## Denormalization {#read}
<!-- locator: Full text -->

**An AI says you should never copy a fact. When would you?** Copy a fact on purpose when reading it in one place is worth the risk of a stale copy.

1. Name the read you want in one place
2. Copy the fact
3. Accept the stale risk

**A copy for a fast read. Is it on purpose? Answer 1 for yes.** On purpose.

On purpose, for a read. The risk is staleness.

**What risk do you accept?** a stale copy

### Compare the outcomes
Never was too strong. A copy is a choice, and staleness is the cost.

**Watch for this mistake.** An AI says never copy. Which step fails?

**Think back.** What must you update when the original changes?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
