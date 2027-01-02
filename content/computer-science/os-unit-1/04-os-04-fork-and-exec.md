---
slug: os-04-fork-and-exec
title: Fork and exec
objectives:
- What does fork copy?
- What does exec replace?
concepts:
- os-fork
exercises:
- key: trace
  concept: os-fork
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Fork a copy
  - Exec the new program into it
  - The copy is gone
  reference_answer: Fork a copy → Exec the new program into it → The copy is gone
  difficulty: 2
- key: measure
  concept: os-fork
  kind: check
  dimension: application
  format: numeric
  prompt: "One fork. How many processes right after?"
  answer: 2
  tolerance: 0
  reference_answer: "The original and the copy."
  difficulty: 2
- key: repair
  concept: os-fork
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Fork then exec"
  difficulty: 2
  format: fix
  lines:
  - "Starting is one step"
  - "Fork then exec"
  - The rule still needs a check
  wrong: 0
  fix: "Fork then exec"
  decoys:
  - "Exec copies the process"
  replies:
  - piece: "Exec copies the process"
    note: "An AI starts a program in one step. Which step fails?"
- key: decision
  concept: os-fork
  kind: check
  dimension: application
  prompt: "What does fork do?"
  reference_answer: "copies a process"
  difficulty: 2
  format: blanks
  text: "The answer is {{copies a process}}."
  decoys:
  - "replaces a program"
  replies:
  - piece: "replaces a program"
    note: "An AI starts a program in one step. Which step fails?"
- key: new-case
  concept: os-fork
  kind: check
  dimension: application
  format: numeric
  prompt: "One fork, then one exec on the copy. How many processes still running?"
  answer: 2
  tolerance: 0
  reference_answer: "The original and the replaced copy."
  difficulty: 2
- key: another-trace
  concept: os-fork
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A shell starts a command. Which step makes the copy?"
  reference_answer: "Fork"
  difficulty: 2
  options:
  - text: "Fork"
    correct: true
  - text: "Exec"
    note: "An AI starts a program in one step. Which step fails?"
- key: another-measure
  concept: os-fork
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One fork. How many processes right after?"
  answer: 2
  tolerance: 0
  reference_answer: "The original and the copy."
  difficulty: 2
- key: another-repair
  concept: os-fork
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One fork, then one exec on the copy. How many processes still running?"
  answer: 2
  tolerance: 0
  reference_answer: "The original and the replaced copy."
  difficulty: 2
- key: another-decision
  concept: os-fork
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One fork, then one exec on the copy. How many processes still running?"
  answer: 2
  tolerance: 0
  reference_answer: "The original and the replaced copy."
  difficulty: 2
- key: another-new-case
  concept: os-fork
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One fork, then one exec on the copy. How many processes still running?"
  answer: 2
  tolerance: 0
  reference_answer: "The original and the replaced copy."
  difficulty: 2
- key: count
  concept: os-fork
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Processes right after one fork?"
  reference_answer: "The original and the copy."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: os-fork
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which step replaces the copy?"
  reference_answer: "Exec is the replacement."
  difficulty: 2
  format: choice
  options:
  - text: "Exec"
    correct: true
  - text: "Fork"
    note: "Exec is the replacement."
- key: elsewhere
  concept: os-fork
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One fork, then one exec on the copy. How many processes still running?"
  answer: 2
  tolerance: 0
  reference_answer: "The original and the replaced copy."
  difficulty: 2
- key: first
  concept: os-fork
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A server forks a worker and the worker execs a handler. What runs in the worker?"
  reference_answer: "Exec replaced the copy."
  difficulty: 2
  format: choice
  options:
  - text: "The handler"
    correct: true
  - text: "A second server"
    note: "Exec replaced the copy."
- key: sequence
  concept: os-fork
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Fork a copy
  - Exec the new program into it
  - The copy is gone
  reference_answer: Fork a copy → Exec the new program into it → The copy is gone
  difficulty: 2
  stage: apply
---

## Fork and exec {#prediction}
<!-- locator: Fork and exec -->
<!-- concept: os-fork -->
<!-- short -->

An AI says starting a program is one step. What are the two steps?

### Try it
An AI says starting a program is one step. What are the two steps?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-fork -->
<!-- short -->

Fork copies a process. Exec replaces that copy with a new program. Two steps, not one.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-fork -->
<!-- short -->

**An AI starts a program in one step. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Copy, then replace. The new program is the replacement.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What is left of the copy after exec?

## Fork and exec {#read}
<!-- locator: Full text -->

**An AI says starting a program is one step. What are the two steps?** Fork copies a process. Exec replaces that copy with a new program. Two steps, not one.

1. Fork a copy
2. Exec the new program into it
3. The copy is gone

**One fork. How many processes right after?** The original and the copy.

Copy, then replace. The new program is the replacement.

**What does fork do?** copies a process

### Compare the outcomes
One step would either copy or replace. Starting a program needs both.

**Watch for this mistake.** An AI starts a program in one step. Which step fails?

**Think back.** What is left of the copy after exec?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
