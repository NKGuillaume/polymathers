---
slug: net-11-latency
title: Latency and bandwidth
objectives:
- Which is the wait?
- Which is how much fits?
concepts:
- net-latency
exercises:
- key: trace
  concept: net-latency
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Measure the wait
  - Measure how much fits
  - Blame the one that is wrong
  reference_answer: Measure the wait → Measure how much fits → Blame the one that is wrong
  difficulty: 2
- key: measure
  concept: net-latency
  kind: check
  dimension: application
  format: numeric
  prompt: "A tiny page takes 2 seconds to start. Is that latency? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The wait is the start."
  difficulty: 2
- key: repair
  concept: net-latency
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Slow can be the wait"
  difficulty: 2
  format: fix
  lines:
  - "Slow means a thin pipe"
  - "Slow can be the wait"
  - The rule still needs a check
  wrong: 0
  fix: "Slow can be the wait"
  decoys:
  - "Bandwidth is the wait"
  replies:
  - piece: "Bandwidth is the wait"
    note: "An AI blames the pipe. Which step fails?"
- key: decision
  concept: net-latency
  kind: check
  dimension: application
  prompt: "What is latency?"
  reference_answer: "the wait"
  difficulty: 2
  format: blanks
  text: "The answer is {{the wait}}."
  decoys:
  - "how much fits"
  replies:
  - piece: "how much fits"
    note: "An AI blames the pipe. Which step fails?"
- key: new-case
  concept: net-latency
  kind: check
  dimension: application
  format: numeric
  prompt: "A huge file is slow and the wait is tiny. Is that bandwidth? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Width, not wait."
  difficulty: 2
- key: another-trace
  concept: net-latency
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A page opens fine at home and freezes halfway on hotel Wi-Fi. Which changed?"
  reference_answer: "The path, so the wait or the width"
  difficulty: 2
  options:
  - text: "The path, so the wait or the width"
    correct: true
  - text: "The page"
    note: "An AI blames the pipe. Which step fails?"
- key: another-measure
  concept: net-latency
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A tiny page takes 2 seconds to start. Is that latency? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The wait is the start."
  difficulty: 2
- key: another-repair
  concept: net-latency
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A huge file is slow and the wait is tiny. Is that bandwidth? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Width, not wait."
  difficulty: 2
- key: another-decision
  concept: net-latency
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A huge file is slow and the wait is tiny. Is that bandwidth? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Width, not wait."
  difficulty: 2
- key: another-new-case
  concept: net-latency
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A huge file is slow and the wait is tiny. Is that bandwidth? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Width, not wait."
  difficulty: 2
- key: count
  concept: net-latency
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Tiny page, slow start. Latency? 1 for yes."
  reference_answer: "The wait is the start."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-latency
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is how much fits?"
  reference_answer: "Bandwidth is the width."
  difficulty: 2
  format: choice
  options:
  - text: "Bandwidth"
    correct: true
  - text: "Latency"
    note: "Bandwidth is the width."
- key: elsewhere
  concept: net-latency
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A huge file is slow and the wait is tiny. Is that bandwidth? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Width, not wait."
  difficulty: 2
- key: first
  concept: net-latency
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Hotel Wi-Fi adds a second before anything arrives. What grew?"
  reference_answer: "The wait grew."
  difficulty: 2
  format: choice
  options:
  - text: "Latency"
    correct: true
  - text: "The page"
    note: "The wait grew."
- key: sequence
  concept: net-latency
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Measure the wait
  - Measure how much fits
  - Blame the one that is wrong
  reference_answer: Measure the wait → Measure how much fits → Blame the one that is wrong
  difficulty: 2
  stage: apply
---

## Latency and bandwidth {#prediction}
<!-- locator: Latency and bandwidth -->
<!-- concept: net-latency -->
<!-- short -->

An AI says a slow page is a thin pipe. What else could it be?

### Try it
An AI says a slow page is a thin pipe. What else could it be?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-latency -->
<!-- short -->

Latency is the wait. Bandwidth is how much fits at once. A page can be slow from waiting, not from a thin pipe.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-latency -->
<!-- short -->

**An AI blames the pipe. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Wait or width. A small page on a long wait is latency.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which fix helps a long wait, and which helps a thin pipe?

## Latency and bandwidth {#read}
<!-- locator: Full text -->

**An AI says a slow page is a thin pipe. What else could it be?** Latency is the wait. Bandwidth is how much fits at once. A page can be slow from waiting, not from a thin pipe.

1. Measure the wait
2. Measure how much fits
3. Blame the one that is wrong

**A tiny page takes 2 seconds to start. Is that latency? Answer 1 for yes.** The wait is the start.

Wait or width. A small page on a long wait is latency.

**What is latency?** the wait

### Compare the outcomes
Thin pipe was one cause. A long wait is the other. Measure both.

**Watch for this mistake.** An AI blames the pipe. Which step fails?

**Think back.** Which fix helps a long wait, and which helps a thin pipe?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
