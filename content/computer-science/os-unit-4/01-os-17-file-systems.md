---
slug: os-17-file-systems
title: File systems
objectives:
- What does a name map to?
- What is really on disk?
concepts:
- os-filesystems
exercises:
- key: trace
  concept: os-filesystems
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Look up the name
  - Find the blocks
  - Read them
  reference_answer: Look up the name → Find the blocks → Read them
  difficulty: 2
- key: measure
  concept: os-filesystems
  kind: check
  dimension: application
  format: numeric
  prompt: "One name, one map. How many block lists does it point to?"
  answer: 1
  tolerance: 0
  reference_answer: "One name, one list."
  difficulty: 2
- key: repair
  concept: os-filesystems
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The name maps to blocks"
  difficulty: 2
  format: fix
  lines:
  - "The name is the bytes"
  - "The name maps to blocks"
  - The rule still needs a check
  wrong: 0
  fix: "The name maps to blocks"
  decoys:
  - "A file system is the program"
  replies:
  - piece: "A file system is the program"
    note: "An AI says the name is the bytes. Which step fails?"
- key: decision
  concept: os-filesystems
  kind: check
  dimension: application
  prompt: "What does a name map to?"
  reference_answer: "blocks on disk"
  difficulty: 2
  format: blanks
  text: "The answer is {{blocks on disk}}."
  decoys:
  - "the program"
  replies:
  - piece: "the program"
    note: "An AI says the name is the bytes. Which step fails?"
- key: new-case
  concept: os-filesystems
  kind: check
  dimension: application
  format: numeric
  prompt: "Two names for one list of blocks. How many copies of the bytes?"
  answer: 1
  tolerance: 0
  reference_answer: "Two names, one list."
  difficulty: 2
- key: another-trace
  concept: os-filesystems
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A photo app asks for a name. What does the file system return?"
  reference_answer: "The blocks that name maps to"
  difficulty: 2
  options:
  - text: "The blocks that name maps to"
    correct: true
  - text: "The name itself"
    note: "An AI says the name is the bytes. Which step fails?"
- key: another-measure
  concept: os-filesystems
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One name, one map. How many block lists does it point to?"
  answer: 1
  tolerance: 0
  reference_answer: "One name, one list."
  difficulty: 2
- key: another-repair
  concept: os-filesystems
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two names for one list of blocks. How many copies of the bytes?"
  answer: 1
  tolerance: 0
  reference_answer: "Two names, one list."
  difficulty: 2
- key: another-decision
  concept: os-filesystems
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two names for one list of blocks. How many copies of the bytes?"
  answer: 1
  tolerance: 0
  reference_answer: "Two names, one list."
  difficulty: 2
- key: another-new-case
  concept: os-filesystems
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two names for one list of blocks. How many copies of the bytes?"
  answer: 1
  tolerance: 0
  reference_answer: "Two names, one list."
  difficulty: 2
- key: count
  concept: os-filesystems
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Block lists for one name?"
  reference_answer: "One name, one list."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: os-filesystems
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is the map?"
  reference_answer: "The file system is the map."
  difficulty: 2
  format: choice
  options:
  - text: "Name to blocks"
    correct: true
  - text: "Name to the program"
    note: "The file system is the map."
- key: elsewhere
  concept: os-filesystems
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two names for one list of blocks. How many copies of the bytes?"
  answer: 1
  tolerance: 0
  reference_answer: "Two names, one list."
  difficulty: 2
- key: first
  concept: os-filesystems
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The map loses a name. Are the blocks necessarily gone?"
  reference_answer: "The bytes can outlive the name."
  difficulty: 2
  format: choice
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "The bytes can outlive the name."
- key: sequence
  concept: os-filesystems
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Look up the name
  - Find the blocks
  - Read them
  reference_answer: Look up the name → Find the blocks → Read them
  difficulty: 2
  stage: apply
---

## File systems {#prediction}
<!-- locator: File systems -->
<!-- concept: os-filesystems -->
<!-- short -->

An AI says a file is the bytes you see. What is the name actually mapped to?

### Try it
An AI says a file is the bytes you see. What is the name actually mapped to?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-filesystems -->
<!-- short -->

A file system is the map from a name to the blocks on disk. The name is not the bytes.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-filesystems -->
<!-- short -->

**An AI says the name is the bytes. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Name to blocks. The map is the file system.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What happens to the bytes if the map loses the name?

## File systems {#read}
<!-- locator: Full text -->

**An AI says a file is the bytes you see. What is the name actually mapped to?** A file system is the map from a name to the blocks on disk. The name is not the bytes.

1. Look up the name
2. Find the blocks
3. Read them

**One name, one map. How many block lists does it point to?** One name, one list.

Name to blocks. The map is the file system.

**What does a name map to?** blocks on disk

### Compare the outcomes
The name is not the bytes. The map is what makes the name mean those blocks.

**Watch for this mistake.** An AI says the name is the bytes. Which step fails?

**Think back.** What happens to the bytes if the map loses the name?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
