---
slug: pr-03-truth-tables
title: Truth tables
objectives:
- Which cases make a combined claim true?
- What does a table leave out?
concepts:
- truth-tables
exercises:
- key: trace
  concept: truth-tables
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the parts
  - Fill every row
  - Mark the true rows
  reference_answer: List the parts → Fill every row → Mark the true rows
  difficulty: 2
- key: measure
  concept: truth-tables
  kind: check
  dimension: application
  format: numeric
  prompt: "One part true, one false. Is and true? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "And needs both."
  difficulty: 2
- key: repair
  concept: truth-tables
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Or needs at least one"
  difficulty: 2
  format: fix
  lines:
  - "Or needs both parts"
  - "Or needs at least one"
  - The rule still needs a check
  wrong: 0
  fix: "Or needs at least one"
  decoys:
  - "And needs one"
  replies:
  - piece: "And needs one"
    note: "An AI treats or as both-must-be-true. Which step fails?"
- key: decision
  concept: truth-tables
  kind: check
  dimension: application
  prompt: "What makes and true?"
  reference_answer: "both parts"
  difficulty: 2
  format: blanks
  text: "The answer is {{both parts}}."
  decoys:
  - "one part"
  replies:
  - piece: "one part"
    note: "An AI treats or as both-must-be-true. Which step fails?"
- key: new-case
  concept: truth-tables
  kind: check
  dimension: application
  format: numeric
  prompt: "Both parts true. Is and true? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "And is true when both are."
  difficulty: 2
- key: another-trace
  concept: truth-tables
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Key works, alarm is off, rule is key or alarm-off. Which value is the or?"
  reference_answer: "True"
  difficulty: 2
  options:
  - text: "True"
    correct: true
  - text: "False"
    note: "An AI treats or as both-must-be-true. Which step fails?"
- key: another-measure
  concept: truth-tables
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One part true, one false. Is and true? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "And needs both."
  difficulty: 2
- key: another-repair
  concept: truth-tables
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Both parts true. Is and true? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "And is true when both are."
  difficulty: 2
- key: another-decision
  concept: truth-tables
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Both parts true. Is and true? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "And is true when both are."
  difficulty: 2
- key: another-new-case
  concept: truth-tables
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Both parts true. Is and true? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "And is true when both are."
  difficulty: 2
- key: count
  concept: truth-tables
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "One true, one false. Is and true? 0 for no."
  reference_answer: "And needs both."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: truth-tables
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which word needs both?"
  reference_answer: "And needs both. Or needs one."
  difficulty: 2
  format: choice
  options:
  - text: "And"
    correct: true
  - text: "Or"
    note: "And needs both. Or needs one."
- key: elsewhere
  concept: truth-tables
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Both parts true. Is and true? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "And is true when both are."
  difficulty: 2
- key: first
  concept: truth-tables
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A form opens on key or alarm-off. Key fails, alarm is off. Does it open? 1 for yes."
  reference_answer: "Or is true on one true part."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "Or is true on one true part."
- key: sequence
  concept: truth-tables
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the parts
  - Fill every row
  - Mark the true rows
  reference_answer: List the parts → Fill every row → Mark the true rows
  difficulty: 2
  stage: apply
---

## Truth tables {#prediction}
<!-- locator: Truth tables -->
<!-- concept: truth-tables -->
<!-- short -->

An AI says and and or are the same. A table has one true and one false. What does the table show?

### Try it
An AI says and and or are the same. A table has one true and one false. What does the table show?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: truth-tables -->
<!-- short -->

And is true only when both parts are. Or is true when at least one is. A table lists every case.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: truth-tables -->
<!-- short -->

**An AI treats or as both-must-be-true. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The table separates and from or. One true part is enough for or, not for and.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which row makes and false while or is true?

## Truth tables {#read}
<!-- locator: Full text -->

**An AI says and and or are the same. A table has one true and one false. What does the table show?** And is true only when both parts are. Or is true when at least one is. A table lists every case.

1. List the parts
2. Fill every row
3. Mark the true rows

**One part true, one false. Is and true? Answer 0 for no.** And needs both.

The table separates and from or. One true part is enough for or, not for and.

**What makes and true?** both parts

### Compare the outcomes
One true and one false. And is false. Or is true. The table is the difference.

**Watch for this mistake.** An AI treats or as both-must-be-true. Which step fails?

**Think back.** Which row makes and false while or is true?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
