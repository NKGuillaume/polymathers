---
slug: hcw-11-machine-code
title: Machine code and assembly
objectives:
- What is the difference between bits and words?
- Which one does the processor run?
concepts:
- hcw-assembly
exercises:
- key: trace
  concept: hcw-assembly
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Write the instruction as a word
  - Encode it as bits
  - The processor runs the bits
  reference_answer: Write the instruction as a word → Encode it as bits → The processor runs the bits
  difficulty: 2
- key: measure
  concept: hcw-assembly
  kind: check
  dimension: application
  format: numeric
  prompt: "One assembly word becomes how many machine instructions here?"
  answer: 1
  tolerance: 0
  reference_answer: "One word, one instruction."
  difficulty: 2
- key: repair
  concept: hcw-assembly
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The processor runs the bits"
  difficulty: 2
  format: fix
  lines:
  - "The processor runs the words"
  - "The processor runs the bits"
  - The rule still needs a check
  wrong: 0
  fix: "The processor runs the bits"
  decoys:
  - "Assembly is a different program"
  replies:
  - piece: "Assembly is a different program"
    note: "An AI says the processor reads the words. Which step fails?"
- key: decision
  concept: hcw-assembly
  kind: check
  dimension: application
  prompt: "What does the processor run?"
  reference_answer: "the bits"
  difficulty: 2
  format: blanks
  text: "The answer is {{the bits}}."
  decoys:
  - "the words"
  replies:
  - piece: "the words"
    note: "An AI says the processor reads the words. Which step fails?"
- key: new-case
  concept: hcw-assembly
  kind: check
  dimension: application
  format: numeric
  prompt: "Two assembly lines. How many machine instructions?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-trace
  concept: hcw-assembly
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A game runs on a laptop and an older phone says illegal instruction. Which bits are the problem?"
  reference_answer: "Bits the phone cannot decode"
  difficulty: 2
  options:
  - text: "Bits the phone cannot decode"
    correct: true
  - text: "The assembly words"
    note: "An AI says the processor reads the words. Which step fails?"
- key: another-measure
  concept: hcw-assembly
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One assembly word becomes how many machine instructions here?"
  answer: 1
  tolerance: 0
  reference_answer: "One word, one instruction."
  difficulty: 2
- key: another-repair
  concept: hcw-assembly
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two assembly lines. How many machine instructions?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-decision
  concept: hcw-assembly
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two assembly lines. How many machine instructions?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-new-case
  concept: hcw-assembly
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two assembly lines. How many machine instructions?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: count
  concept: hcw-assembly
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "One word, how many instructions?"
  reference_answer: "One word, one instruction."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: hcw-assembly
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which does the processor run?"
  reference_answer: "The words are a writing of the bits."
  difficulty: 2
  format: choice
  options:
  - text: "Machine code bits"
    correct: true
  - text: "Assembly words"
    note: "The words are a writing of the bits."
- key: elsewhere
  concept: hcw-assembly
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two assembly lines. How many machine instructions?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: first
  concept: hcw-assembly
  kind: end_check
  stage: apply
  dimension: application
  prompt: "An add is written ADD. What runs?"
  reference_answer: "The processor never sees the letters."
  difficulty: 2
  format: choice
  options:
  - text: "The bits that ADD encodes"
    correct: true
  - text: "The letters A D D"
    note: "The processor never sees the letters."
- key: sequence
  concept: hcw-assembly
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write the instruction as a word
  - Encode it as bits
  - The processor runs the bits
  reference_answer: Write the instruction as a word → Encode it as bits → The processor runs the bits
  difficulty: 2
  stage: apply
---

## Machine code and assembly {#prediction}
<!-- locator: Machine code and assembly -->
<!-- concept: hcw-assembly -->
<!-- short -->

An AI says the processor runs the assembly words. What does it actually run?

### Try it
An AI says the processor runs the assembly words. What does it actually run?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-assembly -->
<!-- short -->

Machine code is bits. Assembly is the same instructions written as words. The processor runs the bits.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-assembly -->
<!-- short -->

**An AI says the processor reads the words. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The words are for people. The bits are for the processor.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would an older processor do with bits it has no decode for?

## Machine code and assembly {#read}
<!-- locator: Full text -->

**An AI says the processor runs the assembly words. What does it actually run?** Machine code is bits. Assembly is the same instructions written as words. The processor runs the bits.

1. Write the instruction as a word
2. Encode it as bits
3. The processor runs the bits

**One assembly word becomes how many machine instructions here?** One word, one instruction.

The words are for people. The bits are for the processor.

**What does the processor run?** the bits

### Compare the outcomes
ADD is a word. The processor runs the bits that word stands for.

**Watch for this mistake.** An AI says the processor reads the words. Which step fails?

**Think back.** What would an older processor do with bits it has no decode for?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
