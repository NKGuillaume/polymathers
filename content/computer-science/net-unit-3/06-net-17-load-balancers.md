---
slug: net-17-load-balancers
title: Load balancers
objectives:
- What does a balancer spread?
- What if one server is down?
concepts:
- net-lb
exercises:
- key: trace
  concept: net-lb
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Receive the request
  - Pick a live server
  - Hand it on
  reference_answer: Receive the request → Pick a live server → Hand it on
  difficulty: 2
- key: measure
  concept: net-lb
  kind: check
  dimension: application
  format: numeric
  prompt: "Three servers, one down. How many can take a request?"
  answer: 2
  tolerance: 0
  reference_answer: "Two live."
  difficulty: 2
- key: repair
  concept: net-lb
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A balancer spreads them"
  difficulty: 2
  format: fix
  lines:
  - "One server handles all"
  - "A balancer spreads them"
  - The rule still needs a check
  wrong: 0
  fix: "A balancer spreads them"
  decoys:
  - "A down server still gets requests"
  replies:
  - piece: "A down server still gets requests"
    note: "An AI says one server handles all. Which step fails?"
- key: decision
  concept: net-lb
  kind: check
  dimension: application
  prompt: "What does a balancer do?"
  reference_answer: "spreads requests"
  difficulty: 2
  format: blanks
  text: "The answer is {{spreads requests}}."
  decoys:
  - "writes the page"
  replies:
  - piece: "writes the page"
    note: "An AI says one server handles all. Which step fails?"
- key: new-case
  concept: net-lb
  kind: check
  dimension: application
  format: numeric
  prompt: "All three down. How many can take a request?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: net-lb
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A store has four servers and one is down. How many should get checkout requests?"
  reference_answer: "3"
  difficulty: 2
  options:
  - text: "3"
    correct: true
  - text: "4"
    note: "An AI says one server handles all. Which step fails?"
- key: another-measure
  concept: net-lb
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three servers, one down. How many can take a request?"
  answer: 2
  tolerance: 0
  reference_answer: "Two live."
  difficulty: 2
- key: another-repair
  concept: net-lb
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. All three down. How many can take a request?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-decision
  concept: net-lb
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. All three down. How many can take a request?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-new-case
  concept: net-lb
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "All three down. How many can take a request?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: count
  concept: net-lb
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Live servers of three with one down?"
  reference_answer: "Two live."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: net-lb
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which gets no requests?"
  reference_answer: "Skip the down one."
  difficulty: 2
  format: choice
  options:
  - text: "A down server"
    correct: true
  - text: "A live server"
    note: "Skip the down one."
- key: elsewhere
  concept: net-lb
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. All three down. How many can take a request?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: net-lb
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Two servers, equal spread, 100 requests. How many does each get?"
  reference_answer: "Spread means split."
  difficulty: 2
  format: choice
  options:
  - text: "50"
    correct: true
  - text: "100"
    note: "Spread means split."
- key: sequence
  concept: net-lb
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Receive the request
  - Pick a live server
  - Hand it on
  reference_answer: Receive the request → Pick a live server → Hand it on
  difficulty: 2
  stage: apply
---

## Load balancers {#prediction}
<!-- locator: Load balancers -->
<!-- concept: net-lb -->
<!-- short -->

An AI says one server handles every visitor. What spreads them?

### Try it
An AI says one server handles every visitor. What spreads them?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-lb -->
<!-- short -->

A load balancer spreads requests across servers. A down server should get none.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-lb -->
<!-- short -->

**An AI says one server handles all. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Spread, and skip the down one.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What happens to a request if every server is down?

## Load balancers {#read}
<!-- locator: Full text -->

**An AI says one server handles every visitor. What spreads them?** A load balancer spreads requests across servers. A down server should get none.

1. Receive the request
2. Pick a live server
3. Hand it on

**Three servers, one down. How many can take a request?** Two live.

Spread, and skip the down one.

**What does a balancer do?** spreads requests

### Compare the outcomes
One server was the old picture. The balancer is the split.

**Watch for this mistake.** An AI says one server handles all. Which step fails?

**Think back.** What happens to a request if every server is down?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
