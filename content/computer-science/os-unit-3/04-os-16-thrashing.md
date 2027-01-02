---
slug: os-16-thrashing
title: Swapping and thrashing
objectives:
- Which reading shows page faults are the cause?
- What is the processor doing?
concepts:
- os-thrashing
exercises:
- key: trace
  concept: os-thrashing
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the processor
  - Read the disk
  - Blame the busy one
  reference_answer: Read the processor → Read the disk → Blame the busy one
  difficulty: 2
- key: measure
  concept: os-thrashing
  kind: check
  dimension: application
  format: numeric
  prompt: "Processor 10% busy, disk 100%. Is the processor the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The disk is the busy one."
  difficulty: 2
- key: repair
  concept: os-thrashing
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The disk is the cause"
  difficulty: 2
  format: fix
  lines:
  - "A faster processor fixes it"
  - "The disk is the cause"
  - The rule still needs a check
  wrong: 0
  fix: "The disk is the cause"
  decoys:
  - "Thrashing is a fast processor"
  replies:
  - piece: "Thrashing is a fast processor"
    note: "An AI blames the processor. Which step fails?"
- key: decision
  concept: os-thrashing
  kind: check
  dimension: application
  prompt: "What is thrashing?"
  reference_answer: "so many faults the processor waits"
  difficulty: 2
  format: blanks
  text: "The answer is {{so many faults the processor waits}}."
  decoys:
  - "a busy processor"
  replies:
  - piece: "a busy processor"
    note: "An AI blames the processor. Which step fails?"
- key: new-case
  concept: os-thrashing
  kind: check
  dimension: application
  format: numeric
  prompt: "Processor 95% busy, disk 5%. Could the processor be the cause? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Now the processor is the busy one."
  difficulty: 2
- key: another-trace
  concept: os-thrashing
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A server crawls and the processor sits idle. What is it waiting on?"
  reference_answer: "The disk, for pages"
  difficulty: 2
  options:
  - text: "The disk, for pages"
    correct: true
  - text: "A faster processor"
    note: "An AI blames the processor. Which step fails?"
- key: another-measure
  concept: os-thrashing
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Processor 10% busy, disk 100%. Is the processor the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The disk is the busy one."
  difficulty: 2
- key: another-repair
  concept: os-thrashing
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Processor 95% busy, disk 5%. Could the processor be the cause? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Now the processor is the busy one."
  difficulty: 2
- key: another-decision
  concept: os-thrashing
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Processor 95% busy, disk 5%. Could the processor be the cause? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Now the processor is the busy one."
  difficulty: 2
- key: another-new-case
  concept: os-thrashing
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Processor 95% busy, disk 5%. Could the processor be the cause? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Now the processor is the busy one."
  difficulty: 2
- key: count
  concept: os-thrashing
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Is the processor the cause at 10%? 0 for no."
  reference_answer: "The disk is the busy one."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: os-thrashing
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which reading rules out the processor?"
  reference_answer: "Idle cannot be the cause."
  difficulty: 2
  format: choice
  options:
  - text: "It is 10% busy"
    correct: true
  - text: "It is 95% busy"
    note: "Idle cannot be the cause."
- key: elsewhere
  concept: os-thrashing
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Processor 95% busy, disk 5%. Could the processor be the cause? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Now the processor is the busy one."
  difficulty: 2
- key: first
  concept: os-thrashing
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Disk 100%, processor 10%. What would you add?"
  reference_answer: "The faults are the wait."
  difficulty: 2
  format: choice
  options:
  - text: "Memory, to stop the faults"
    correct: true
  - text: "A faster processor"
    note: "The faults are the wait."
- key: sequence
  concept: os-thrashing
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the processor
  - Read the disk
  - Blame the busy one
  reference_answer: Read the processor → Read the disk → Blame the busy one
  difficulty: 2
  stage: apply
---

## Swapping and thrashing {#prediction}
<!-- locator: Swapping and thrashing -->
<!-- concept: os-thrashing -->
<!-- short -->

An AI says the server is slow because it needs a faster processor. The processor is 10% busy and the disk is 100% busy. Which part has no support?

### Try it
An AI says the server is slow because it needs a faster processor. The processor is 10% busy and the disk is 100% busy. Which part has no support?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-thrashing -->
<!-- short -->

Thrashing is so many page faults that the processor sits idle waiting on disk. A faster processor does nothing for a disk that is already full.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-thrashing -->
<!-- short -->

**An AI blames the processor. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Idle processor, busy disk. The claim needs a busy processor.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which reading would support a faster processor?

## Swapping and thrashing {#read}
<!-- locator: Full text -->

**An AI says the server is slow because it needs a faster processor. The processor is 10% busy and the disk is 100% busy. Which part has no support?** Thrashing is so many page faults that the processor sits idle waiting on disk. A faster processor does nothing for a disk that is already full.

1. Read the processor
2. Read the disk
3. Blame the busy one

**Processor 10% busy, disk 100%. Is the processor the cause? Answer 0 for no.** The disk is the busy one.

Idle processor, busy disk. The claim needs a busy processor.

**What is thrashing?** so many faults the processor waits

### Compare the outcomes
Faster processor has no support. The processor is idle. The disk is not.

**Watch for this mistake.** An AI blames the processor. Which step fails?

**Think back.** Which reading would support a faster processor?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
