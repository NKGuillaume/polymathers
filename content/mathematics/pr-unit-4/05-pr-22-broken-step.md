---
slug: pr-22-broken-step
title: Finding the broken step
objectives:
- Where does the proof first fail?
- What would a supported step look like?
concepts:
- broken-step
exercises:
- key: trace
  concept: broken-step
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read each line
  - Find the first that does not follow
  - Mark it
  reference_answer: Read each line → Find the first that does not follow → Mark it
  difficulty: 2
- key: measure
  concept: broken-step
  kind: check
  dimension: application
  format: numeric
  prompt: "Line 3 does not follow. Lines 4 and 5 do. Which line is the fault?"
  answer: 3
  tolerance: 0
  reference_answer: "The first gap is the fault."
  difficulty: 2
- key: repair
  concept: broken-step
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Mark the first unsupported line"
  difficulty: 2
  format: fix
  lines:
  - "Repair the last line"
  - "Mark the first unsupported line"
  - The rule still needs a check
  wrong: 0
  fix: "Mark the first unsupported line"
  decoys:
  - "Every line is equal"
  replies:
  - piece: "Every line is equal"
    note: "An AI repairs a later line and leaves the gap. Which step fails?"
- key: decision
  concept: broken-step
  kind: check
  dimension: application
  prompt: "Where is the fault?"
  reference_answer: "the first unsupported line"
  difficulty: 2
  format: blanks
  text: "The answer is {{the first unsupported line}}."
  decoys:
  - "the last line"
  replies:
  - piece: "the last line"
    note: "An AI repairs a later line and leaves the gap. Which step fails?"
- key: new-case
  concept: broken-step
  kind: check
  dimension: application
  format: numeric
  prompt: "Line 2 does not follow. Which line is the fault?"
  answer: 2
  tolerance: 0
  reference_answer: "The first gap."
  difficulty: 2
- key: another-trace
  concept: broken-step
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "An AI proof jumps from even to square even with no reason. Which line is the fault?"
  reference_answer: "The jump"
  difficulty: 2
  options:
  - text: "The jump"
    correct: true
  - text: "The last line"
    note: "An AI repairs a later line and leaves the gap. Which step fails?"
- key: another-measure
  concept: broken-step
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Line 3 does not follow. Lines 4 and 5 do. Which line is the fault?"
  answer: 3
  tolerance: 0
  reference_answer: "The first gap is the fault."
  difficulty: 2
- key: another-repair
  concept: broken-step
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Line 2 does not follow. Which line is the fault?"
  answer: 2
  tolerance: 0
  reference_answer: "The first gap."
  difficulty: 2
- key: another-decision
  concept: broken-step
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Line 2 does not follow. Which line is the fault?"
  answer: 2
  tolerance: 0
  reference_answer: "The first gap."
  difficulty: 2
- key: another-new-case
  concept: broken-step
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Line 2 does not follow. Which line is the fault?"
  answer: 2
  tolerance: 0
  reference_answer: "The first gap."
  difficulty: 2
- key: count
  concept: broken-step
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Which line is the fault if line 3 is the first gap?"
  reference_answer: "The first gap is the fault."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: broken-step
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which line do you mark?"
  reference_answer: "The first gap is the fault."
  difficulty: 2
  format: choice
  options:
  - text: "The first that does not follow"
    correct: true
  - text: "The last"
    note: "The first gap is the fault."
- key: elsewhere
  concept: broken-step
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Line 2 does not follow. Which line is the fault?"
  answer: 2
  tolerance: 0
  reference_answer: "The first gap."
  difficulty: 2
- key: first
  concept: broken-step
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A proof of a sort is fine until the line that handles repeats. Which line is the fault?"
  reference_answer: "The first gap."
  difficulty: 2
  format: choice
  options:
  - text: "The repeats line"
    correct: true
  - text: "The closing line"
    note: "The first gap."
- key: sequence
  concept: broken-step
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read each line
  - Find the first that does not follow
  - Mark it
  reference_answer: Read each line → Find the first that does not follow → Mark it
  difficulty: 2
  stage: apply
---

## Finding the broken step {#prediction}
<!-- locator: Finding the broken step -->
<!-- concept: broken-step -->
<!-- short -->

An AI wrote a proof. One line does not follow from the lines before it. Which line is the fault?

### Try it
An AI wrote a proof. One line does not follow from the lines before it. Which line is the fault?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: broken-step -->
<!-- short -->

A proof fails at the first step that does not follow. Later lines may be fine. The first gap is the fault.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: broken-step -->
<!-- short -->

**An AI repairs a later line and leaves the gap. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Mark the first unsupported line. Repairing a later line leaves the gap.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would make that line follow?

## Finding the broken step {#read}
<!-- locator: Full text -->

**An AI wrote a proof. One line does not follow from the lines before it. Which line is the fault?** A proof fails at the first step that does not follow. Later lines may be fine. The first gap is the fault.

1. Read each line
2. Find the first that does not follow
3. Mark it

**Line 3 does not follow. Lines 4 and 5 do. Which line is the fault?** The first gap is the fault.

Mark the first unsupported line. Repairing a later line leaves the gap.

**Where is the fault?** the first unsupported line

### Compare the outcomes
Lines 4 and 5 follow. Line 3 does not. Repairing line 5 leaves the hole.

**Watch for this mistake.** An AI repairs a later line and leaves the gap. Which step fails?

**Think back.** What would make that line follow?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
