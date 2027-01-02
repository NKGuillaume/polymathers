---
slug: net-16-cdns
title: CDNs
objectives:
- What does a CDN keep close?
- What is still far?
concepts:
- net-cdn
exercises:
- key: trace
  concept: net-cdn
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Keep a copy near the visitor
  - Serve the copy
  - The original stays where it is
  reference_answer: Keep a copy near the visitor → Serve the copy → The original stays where it is
  difficulty: 2
- key: measure
  concept: net-cdn
  kind: check
  dimension: application
  format: numeric
  prompt: "A visitor in one city, a copy in that city. How far is the copy?"
  answer: 0
  tolerance: 0
  reference_answer: "Close. Answer 0 hops of distance."
  difficulty: 2
- key: repair
  concept: net-cdn
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A copy is close"
  difficulty: 2
  format: fix
  lines:
  - "The server moved"
  - "A copy is close"
  - The rule still needs a check
  wrong: 0
  fix: "A copy is close"
  decoys:
  - "A CDN is the original server"
  replies:
  - piece: "A CDN is the original server"
    note: "An AI says the server moved. Which step fails?"
- key: decision
  concept: net-cdn
  kind: check
  dimension: application
  prompt: "What does a CDN keep close?"
  reference_answer: "copies"
  difficulty: 2
  format: blanks
  text: "The answer is {{copies}}."
  decoys:
  - "the original server"
  replies:
  - piece: "the original server"
    note: "An AI says the server moved. Which step fails?"
- key: new-case
  concept: net-cdn
  kind: check
  dimension: application
  format: numeric
  prompt: "The original is on another continent. Is the copy still close? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The copy is local."
  difficulty: 2
- key: another-trace
  concept: net-cdn
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A store's images load fast and its checkout is slow. Which is on the CDN?"
  reference_answer: "The images"
  difficulty: 2
  options:
  - text: "The images"
    correct: true
  - text: "The checkout"
    note: "An AI says the server moved. Which step fails?"
- key: another-measure
  concept: net-cdn
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A visitor in one city, a copy in that city. How far is the copy?"
  answer: 0
  tolerance: 0
  reference_answer: "Close. Answer 0 hops of distance."
  difficulty: 2
- key: another-repair
  concept: net-cdn
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. The original is on another continent. Is the copy still close? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The copy is local."
  difficulty: 2
- key: another-decision
  concept: net-cdn
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. The original is on another continent. Is the copy still close? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The copy is local."
  difficulty: 2
- key: another-new-case
  concept: net-cdn
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "The original is on another continent. Is the copy still close? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The copy is local."
  difficulty: 2
- key: count
  concept: net-cdn
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Is a local copy close? 1 for yes."
  reference_answer: "Close. Answer 0 hops of distance."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-cdn
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is close?"
  reference_answer: "The copy is what moved near you."
  difficulty: 2
  format: choice
  options:
  - text: "The copy"
    correct: true
  - text: "The original server"
    note: "The copy is what moved near you."
- key: elsewhere
  concept: net-cdn
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. The original is on another continent. Is the copy still close? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The copy is local."
  difficulty: 2
- key: first
  concept: net-cdn
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A typo is fixed on the original. Who might still show the old image?"
  reference_answer: "The copy has its own life."
  difficulty: 2
  format: choice
  options:
  - text: "The CDN copy"
    correct: true
  - text: "Nobody"
    note: "The copy has its own life."
- key: sequence
  concept: net-cdn
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Keep a copy near the visitor
  - Serve the copy
  - The original stays where it is
  reference_answer: Keep a copy near the visitor → Serve the copy → The original stays where it is
  difficulty: 2
  stage: apply
---

## CDNs {#prediction}
<!-- locator: CDNs -->
<!-- concept: net-cdn -->
<!-- short -->

An AI says a CDN makes the server closer. What is actually closer?

### Try it
An AI says a CDN makes the server closer. What is actually closer?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-cdn -->
<!-- short -->

A CDN keeps copies close to visitors. The original server can still be far. A copy is what is close.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-cdn -->
<!-- short -->

**An AI says the server moved. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Copies close. The original can be far.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What is not on the CDN?

## CDNs {#read}
<!-- locator: Full text -->

**An AI says a CDN makes the server closer. What is actually closer?** A CDN keeps copies close to visitors. The original server can still be far. A copy is what is close.

1. Keep a copy near the visitor
2. Serve the copy
3. The original stays where it is

**A visitor in one city, a copy in that city. How far is the copy?** Close. Answer 0 hops of distance.

Copies close. The original can be far.

**What does a CDN keep close?** copies

### Compare the outcomes
The server did not move. A copy did.

**Watch for this mistake.** An AI says the server moved. Which step fails?

**Think back.** What is not on the CDN?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
