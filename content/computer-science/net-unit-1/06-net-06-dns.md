---
slug: net-06-dns
title: DNS lookup
objectives:
- What does DNS turn a name into?
- What if the name has no record?
concepts:
- net-dns
exercises:
- key: trace
  concept: net-dns
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Ask DNS
  - Get an address
  - Then connect
  reference_answer: Ask DNS → Get an address → Then connect
  difficulty: 2
- key: measure
  concept: net-dns
  kind: check
  dimension: application
  format: numeric
  prompt: "A name with no record. How many addresses?"
  answer: 0
  tolerance: 0
  reference_answer: "No record, no address."
  difficulty: 2
- key: repair
  concept: net-dns
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "DNS turns the name into an address"
  difficulty: 2
  format: fix
  lines:
  - "The name connects you"
  - "DNS turns the name into an address"
  - The rule still needs a check
  wrong: 0
  fix: "DNS turns the name into an address"
  decoys:
  - "DNS is the server"
  replies:
  - piece: "DNS is the server"
    note: "An AI says the name connects you. Which step fails?"
- key: decision
  concept: net-dns
  kind: check
  dimension: application
  prompt: "What does DNS return?"
  reference_answer: "an address"
  difficulty: 2
  format: blanks
  text: "The answer is {{an address}}."
  decoys:
  - "a page"
  replies:
  - piece: "a page"
    note: "An AI says the name connects you. Which step fails?"
- key: new-case
  concept: net-dns
  kind: check
  dimension: application
  format: numeric
  prompt: "One name, one record. How many addresses?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-trace
  concept: net-dns
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The site opens by number but not by name. What failed?"
  reference_answer: "DNS"
  difficulty: 2
  options:
  - text: "DNS"
    correct: true
  - text: "The server"
    note: "An AI says the name connects you. Which step fails?"
- key: another-measure
  concept: net-dns
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A name with no record. How many addresses?"
  answer: 0
  tolerance: 0
  reference_answer: "No record, no address."
  difficulty: 2
- key: another-repair
  concept: net-dns
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One name, one record. How many addresses?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-decision
  concept: net-dns
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One name, one record. How many addresses?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-new-case
  concept: net-dns
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One name, one record. How many addresses?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: count
  concept: net-dns
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Addresses for a name with no record?"
  reference_answer: "No record, no address."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: net-dns
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which test splits name from server?"
  reference_answer: "By number skips DNS."
  difficulty: 2
  format: choice
  options:
  - text: "Open it by number"
    correct: true
  - text: "Restart your laptop"
    note: "By number skips DNS."
- key: elsewhere
  concept: net-dns
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One name, one record. How many addresses?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: first
  concept: net-dns
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A name points at an old address. Who is wrong?"
  reference_answer: "The name resolved to the wrong place."
  difficulty: 2
  format: choice
  options:
  - text: "DNS"
    correct: true
  - text: "The page"
    note: "The name resolved to the wrong place."
- key: sequence
  concept: net-dns
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Ask DNS
  - Get an address
  - Then connect
  reference_answer: Ask DNS → Get an address → Then connect
  difficulty: 2
  stage: apply
---

## DNS lookup {#prediction}
<!-- locator: DNS lookup -->
<!-- concept: net-dns -->
<!-- short -->

An AI says typing a name connects you. What happens first?

### Try it
An AI says typing a name connects you. What happens first?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-dns -->
<!-- short -->

DNS turns a name into an address. No record means no address, so nothing to connect to.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-dns -->
<!-- short -->

**An AI says the name connects you. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Name to address. No record, no connection.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which test splits a naming problem from a server problem?

## DNS lookup {#read}
<!-- locator: Full text -->

**An AI says typing a name connects you. What happens first?** DNS turns a name into an address. No record means no address, so nothing to connect to.

1. Ask DNS
2. Get an address
3. Then connect

**A name with no record. How many addresses?** No record, no address.

Name to address. No record, no connection.

**What does DNS return?** an address

### Compare the outcomes
The name did not connect you. DNS had to turn it into an address first.

**Watch for this mistake.** An AI says the name connects you. Which step fails?

**Think back.** Which test splits a naming problem from a server problem?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
