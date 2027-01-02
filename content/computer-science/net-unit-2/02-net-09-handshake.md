---
slug: net-09-handshake
title: The TCP handshake
objectives:
- What do the three steps agree?
- What is missing if one is lost?
concepts:
- net-handshake
exercises:
- key: trace
  concept: net-handshake
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Ask to connect
  - Agree
  - Confirm, then send
  reference_answer: Ask to connect → Agree → Confirm, then send
  difficulty: 2
- key: measure
  concept: net-handshake
  kind: check
  dimension: application
  format: numeric
  prompt: "How many steps before data?"
  answer: 3
  tolerance: 0
  reference_answer: "Three."
  difficulty: 2
- key: repair
  concept: net-handshake
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Three steps agree first"
  difficulty: 2
  format: fix
  lines:
  - "Data goes first"
  - "Three steps agree first"
  - The rule still needs a check
  wrong: 0
  fix: "Three steps agree first"
  decoys:
  - "One step is enough"
  replies:
  - piece: "One step is enough"
    note: "An AI sends data first. Which step fails?"
- key: decision
  concept: net-handshake
  kind: check
  dimension: application
  prompt: "What do the steps agree?"
  reference_answer: "both sides can send"
  difficulty: 2
  format: blanks
  text: "The answer is {{both sides can send}}."
  decoys:
  - "the page text"
  replies:
  - piece: "the page text"
    note: "An AI sends data first. Which step fails?"
- key: new-case
  concept: net-handshake
  kind: check
  dimension: application
  format: numeric
  prompt: "Third step lost. Is the connection open? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No confirm, no open."
  difficulty: 2
- key: another-trace
  concept: net-handshake
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A game connects and the third step is lost. What never starts?"
  reference_answer: "The data"
  difficulty: 2
  options:
  - text: "The data"
    correct: true
  - text: "The first step"
    note: "An AI sends data first. Which step fails?"
- key: another-measure
  concept: net-handshake
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many steps before data?"
  answer: 3
  tolerance: 0
  reference_answer: "Three."
  difficulty: 2
- key: another-repair
  concept: net-handshake
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Third step lost. Is the connection open? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No confirm, no open."
  difficulty: 2
- key: another-decision
  concept: net-handshake
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Third step lost. Is the connection open? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No confirm, no open."
  difficulty: 2
- key: another-new-case
  concept: net-handshake
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Third step lost. Is the connection open? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No confirm, no open."
  difficulty: 2
- key: count
  concept: net-handshake
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Steps before data?"
  reference_answer: "Three."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: net-handshake
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which comes first?"
  reference_answer: "No agreement, no data."
  difficulty: 2
  format: choice
  options:
  - text: "The agreement"
    correct: true
  - text: "The data"
    note: "No agreement, no data."
- key: elsewhere
  concept: net-handshake
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Third step lost. Is the connection open? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No confirm, no open."
  difficulty: 2
- key: first
  concept: net-handshake
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Two steps succeed and the third is lost. Is it open?"
  reference_answer: "The confirm is the third."
  difficulty: 2
  format: choice
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "The confirm is the third."
- key: sequence
  concept: net-handshake
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Ask to connect
  - Agree
  - Confirm, then send
  reference_answer: Ask to connect → Agree → Confirm, then send
  difficulty: 2
  stage: apply
---

## The TCP handshake {#prediction}
<!-- locator: The TCP handshake -->
<!-- concept: net-handshake -->
<!-- short -->

An AI says TCP sends data on the first packet. What happens first?

### Try it
An AI says TCP sends data on the first packet. What happens first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-handshake -->
<!-- short -->

Three steps agree that both sides can send before any data. No agreement, no data.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-handshake -->
<!-- short -->

**An AI sends data first. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Agree first. Data second.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What is missing if the third step never arrives?

## The TCP handshake {#read}
<!-- locator: Full text -->

**An AI says TCP sends data on the first packet. What happens first?** Three steps agree that both sides can send before any data. No agreement, no data.

1. Ask to connect
2. Agree
3. Confirm, then send

**How many steps before data?** Three.

Agree first. Data second.

**What do the steps agree?** both sides can send

### Compare the outcomes
Data on the first packet skipped the agreement. Three steps come first.

**Watch for this mistake.** An AI sends data first. Which step fails?

**Think back.** What is missing if the third step never arrives?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
