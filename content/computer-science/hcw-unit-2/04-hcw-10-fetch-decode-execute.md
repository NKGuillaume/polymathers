---
slug: hcw-10-fetch-decode-execute
title: Fetch, decode, execute
objectives:
- What does the processor do between two instructions?
- Which step comes first?
concepts:
- hcw-fetch-decode
exercises:
- key: trace
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Fetch the instruction
  - Decode it
  - Execute it
  reference_answer: Fetch the instruction → Decode it → Execute it
  difficulty: 2
- key: measure
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: numeric
  prompt: "How many steps does one instruction take in this cycle?"
  answer: 3
  tolerance: 0
  reference_answer: "Fetch, decode, execute."
  difficulty: 2
- key: repair
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "One instruction at a time"
  difficulty: 2
  format: fix
  lines:
  - "Run the whole program at once"
  - "One instruction at a time"
  - The rule still needs a check
  wrong: 0
  fix: "One instruction at a time"
  decoys:
  - "Decode comes first"
  replies:
  - piece: "Decode comes first"
    note: "An AI skips decode. Which step fails?"
- key: decision
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  prompt: "What comes after fetch?"
  reference_answer: "decode"
  difficulty: 2
  format: blanks
  text: "The answer is {{decode}}."
  decoys:
  - "the next fetch"
  replies:
  - piece: "the next fetch"
    note: "An AI skips decode. Which step fails?"
- key: new-case
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: numeric
  prompt: "Two instructions. How many fetch steps?"
  answer: 2
  tolerance: 0
  reference_answer: "One fetch each."
  difficulty: 2
- key: another-trace
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A game adds a score. Which step reads the add instruction?"
  reference_answer: "Fetch"
  difficulty: 2
  options:
  - text: "Fetch"
    correct: true
  - text: "Execute first"
    note: "An AI skips decode. Which step fails?"
- key: another-measure
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many steps does one instruction take in this cycle?"
  answer: 3
  tolerance: 0
  reference_answer: "Fetch, decode, execute."
  difficulty: 2
- key: another-repair
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two instructions. How many fetch steps?"
  answer: 2
  tolerance: 0
  reference_answer: "One fetch each."
  difficulty: 2
- key: another-decision
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two instructions. How many fetch steps?"
  answer: 2
  tolerance: 0
  reference_answer: "One fetch each."
  difficulty: 2
- key: another-new-case
  concept: hcw-fetch-decode
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two instructions. How many fetch steps?"
  answer: 2
  tolerance: 0
  reference_answer: "One fetch each."
  difficulty: 2
- key: count
  concept: hcw-fetch-decode
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many steps per instruction?"
  reference_answer: "Fetch, decode, execute."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: hcw-fetch-decode
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which order is right?"
  reference_answer: "Decode needs the fetched bits."
  difficulty: 2
  format: choice
  options:
  - text: "Fetch, decode, execute"
    correct: true
  - text: "Execute, fetch, decode"
    note: "Decode needs the fetched bits."
- key: elsewhere
  concept: hcw-fetch-decode
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two instructions. How many fetch steps?"
  answer: 2
  tolerance: 0
  reference_answer: "One fetch each."
  difficulty: 2
- key: first
  concept: hcw-fetch-decode
  kind: end_check
  stage: apply
  dimension: application
  prompt: "An older phone rejects an instruction. Which step found it illegal?"
  reference_answer: "Decode is where the meaning is checked."
  difficulty: 2
  format: choice
  options:
  - text: "Decode"
    correct: true
  - text: "Fetch"
    note: "Decode is where the meaning is checked."
- key: sequence
  concept: hcw-fetch-decode
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Fetch the instruction
  - Decode it
  - Execute it
  reference_answer: Fetch the instruction → Decode it → Execute it
  difficulty: 2
  stage: apply
---

## Fetch, decode, execute {#prediction}
<!-- locator: Fetch, decode, execute -->
<!-- concept: hcw-fetch-decode -->
<!-- short -->

An AI says the processor runs a whole program in one step. What does it do for each instruction?

### Try it
An AI says the processor runs a whole program in one step. What does it do for each instruction?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-fetch-decode -->
<!-- short -->

Fetch the instruction, decode what it means, execute it, then the next. One instruction at a time.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-fetch-decode -->
<!-- short -->

**An AI skips decode. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Three steps per instruction. The program is a list, not one action.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What is in the processor between fetch and execute?

## Fetch, decode, execute {#read}
<!-- locator: Full text -->

**An AI says the processor runs a whole program in one step. What does it do for each instruction?** Fetch the instruction, decode what it means, execute it, then the next. One instruction at a time.

1. Fetch the instruction
2. Decode it
3. Execute it

**How many steps does one instruction take in this cycle?** Fetch, decode, execute.

Three steps per instruction. The program is a list, not one action.

**What comes after fetch?** decode

### Compare the outcomes
Skipping decode means executing bits you have not read. The cycle is fetch, then decode, then execute.

**Watch for this mistake.** An AI skips decode. Which step fails?

**Think back.** What is in the processor between fetch and execute?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
