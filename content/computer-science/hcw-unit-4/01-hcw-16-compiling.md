---
slug: hcw-16-compiling
title: Compiling and interpreting
objectives:
- When is the translation done?
- What does each let you change?
concepts:
- hcw-compiling
exercises:
- key: trace
  concept: hcw-compiling
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name when the translation happens
  - Name what is stored
  - Run
  reference_answer: Name when the translation happens → Name what is stored → Run
  difficulty: 2
- key: measure
  concept: hcw-compiling
  kind: check
  dimension: application
  format: numeric
  prompt: "A compiler translates before running. Answer 1 if that is ahead of time."
  answer: 1
  tolerance: 0
  reference_answer: "Ahead of time."
  difficulty: 2
- key: repair
  concept: hcw-compiling
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Compiler ahead, interpreter as it runs"
  difficulty: 2
  format: fix
  lines:
  - "They translate at the same time"
  - "Compiler ahead, interpreter as it runs"
  - The rule still needs a check
  wrong: 0
  fix: "Compiler ahead, interpreter as it runs"
  decoys:
  - "An interpreter translates first"
  replies:
  - piece: "An interpreter translates first"
    note: "An AI says they translate at the same time. Which step fails?"
- key: decision
  concept: hcw-compiling
  kind: check
  dimension: application
  prompt: "When does an interpreter translate?"
  reference_answer: "as it runs"
  difficulty: 2
  format: blanks
  text: "The answer is {{as it runs}}."
  decoys:
  - "ahead of time"
  replies:
  - piece: "ahead of time"
    note: "An AI says they translate at the same time. Which step fails?"
- key: new-case
  concept: hcw-compiling
  kind: check
  dimension: application
  format: numeric
  prompt: "How many translation passes does a compiler do before the run, at least?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one, ahead of time."
  difficulty: 2
- key: another-trace
  concept: hcw-compiling
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A script is edited and run again with no build step. Which is it?"
  reference_answer: "Interpreted"
  difficulty: 2
  options:
  - text: "Interpreted"
    correct: true
  - text: "Compiled"
    note: "An AI says they translate at the same time. Which step fails?"
- key: another-measure
  concept: hcw-compiling
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A compiler translates before running. Answer 1 if that is ahead of time."
  answer: 1
  tolerance: 0
  reference_answer: "Ahead of time."
  difficulty: 2
- key: another-repair
  concept: hcw-compiling
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many translation passes does a compiler do before the run, at least?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one, ahead of time."
  difficulty: 2
- key: another-decision
  concept: hcw-compiling
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many translation passes does a compiler do before the run, at least?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one, ahead of time."
  difficulty: 2
- key: another-new-case
  concept: hcw-compiling
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many translation passes does a compiler do before the run, at least?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one, ahead of time."
  difficulty: 2
- key: count
  concept: hcw-compiling
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Compiler ahead of time? 1 for yes."
  reference_answer: "Ahead of time."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: hcw-compiling
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which translates as it runs?"
  reference_answer: "The interpreter pays per run."
  difficulty: 2
  format: choice
  options:
  - text: "An interpreter"
    correct: true
  - text: "A compiler"
    note: "The interpreter pays per run."
- key: elsewhere
  concept: hcw-compiling
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many translation passes does a compiler do before the run, at least?"
  answer: 1
  tolerance: 0
  reference_answer: "At least one, ahead of time."
  difficulty: 2
- key: first
  concept: hcw-compiling
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A game is built once and shipped as bits. Which is that?"
  reference_answer: "Ahead of time."
  difficulty: 2
  format: choice
  options:
  - text: "Compiled"
    correct: true
  - text: "Interpreted"
    note: "Ahead of time."
- key: sequence
  concept: hcw-compiling
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name when the translation happens
  - Name what is stored
  - Run
  reference_answer: Name when the translation happens → Name what is stored → Run
  difficulty: 2
  stage: apply
---

## Compiling and interpreting {#prediction}
<!-- locator: Compiling and interpreting -->
<!-- concept: hcw-compiling -->
<!-- short -->

An AI says a compiled program and an interpreted one run the same way. When is each translated?

### Try it
An AI says a compiled program and an interpreted one run the same way. When is each translated?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-compiling -->
<!-- short -->

A compiler translates ahead of time. An interpreter translates as it runs. One pays up front. One pays per run.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-compiling -->
<!-- short -->

**An AI says they translate at the same time. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Ahead of time, or as it runs. That is the split.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which one can you edit and run again without a separate build?

## Compiling and interpreting {#read}
<!-- locator: Full text -->

**An AI says a compiled program and an interpreted one run the same way. When is each translated?** A compiler translates ahead of time. An interpreter translates as it runs. One pays up front. One pays per run.

1. Name when the translation happens
2. Name what is stored
3. Run

**A compiler translates before running. Answer 1 if that is ahead of time.** Ahead of time.

Ahead of time, or as it runs. That is the split.

**When does an interpreter translate?** as it runs

### Compare the outcomes
Same language, different moment. Compiled is before. Interpreted is during.

**Watch for this mistake.** An AI says they translate at the same time. Which step fails?

**Think back.** Which one can you edit and run again without a separate build?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
