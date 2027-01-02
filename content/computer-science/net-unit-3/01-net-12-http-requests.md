---
slug: net-12-http-requests
title: HTTP requests
objectives:
- What is a request made of?
- Which part names the action?
concepts:
- net-http-req
exercises:
- key: trace
  concept: net-http-req
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the method
  - Name the path
  - Add the headers
  reference_answer: Name the method → Name the path → Add the headers
  difficulty: 2
- key: measure
  concept: net-http-req
  kind: check
  dimension: application
  format: numeric
  prompt: "How many parts in a request, of method path and headers?"
  answer: 3
  tolerance: 0
  reference_answer: "Three."
  difficulty: 2
- key: repair
  concept: net-http-req
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A request is method, path, and headers"
  difficulty: 2
  format: fix
  lines:
  - "A request is a URL"
  - "A request is method, path, and headers"
  - The rule still needs a check
  wrong: 0
  fix: "A request is method, path, and headers"
  decoys:
  - "The path is the method"
  replies:
  - piece: "The path is the method"
    note: "An AI says a request is a URL. Which step fails?"
- key: decision
  concept: net-http-req
  kind: check
  dimension: application
  prompt: "What names the action?"
  reference_answer: "the method"
  difficulty: 2
  format: blanks
  text: "The answer is {{the method}}."
  decoys:
  - "the path"
  replies:
  - piece: "the path"
    note: "An AI says a request is a URL. Which step fails?"
- key: new-case
  concept: net-http-req
  kind: check
  dimension: application
  format: numeric
  prompt: "GET and POST to the same path. How many different actions?"
  answer: 2
  tolerance: 0
  reference_answer: "Two methods."
  difficulty: 2
- key: another-trace
  concept: net-http-req
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A store adds an item to a cart. Which part says it is a write?"
  reference_answer: "The method"
  difficulty: 2
  options:
  - text: "The method"
    correct: true
  - text: "The path"
    note: "An AI says a request is a URL. Which step fails?"
- key: another-measure
  concept: net-http-req
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many parts in a request, of method path and headers?"
  answer: 3
  tolerance: 0
  reference_answer: "Three."
  difficulty: 2
- key: another-repair
  concept: net-http-req
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. GET and POST to the same path. How many different actions?"
  answer: 2
  tolerance: 0
  reference_answer: "Two methods."
  difficulty: 2
- key: another-decision
  concept: net-http-req
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. GET and POST to the same path. How many different actions?"
  answer: 2
  tolerance: 0
  reference_answer: "Two methods."
  difficulty: 2
- key: another-new-case
  concept: net-http-req
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "GET and POST to the same path. How many different actions?"
  answer: 2
  tolerance: 0
  reference_answer: "Two methods."
  difficulty: 2
- key: count
  concept: net-http-req
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Parts in a request?"
  reference_answer: "Three."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: net-http-req
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which names the action?"
  reference_answer: "GET reads. POST writes."
  difficulty: 2
  format: choice
  options:
  - text: "The method"
    correct: true
  - text: "The path"
    note: "GET reads. POST writes."
- key: elsewhere
  concept: net-http-req
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. GET and POST to the same path. How many different actions?"
  answer: 2
  tolerance: 0
  reference_answer: "Two methods."
  difficulty: 2
- key: first
  concept: net-http-req
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Two requests, same path, one GET and one POST. What differs?"
  reference_answer: "The path is shared."
  difficulty: 2
  format: choice
  options:
  - text: "The method"
    correct: true
  - text: "The path"
    note: "The path is shared."
- key: sequence
  concept: net-http-req
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the method
  - Name the path
  - Add the headers
  reference_answer: Name the method → Name the path → Add the headers
  difficulty: 2
  stage: apply
---

## HTTP requests {#prediction}
<!-- locator: HTTP requests -->
<!-- concept: net-http-req -->
<!-- short -->

An AI says a request is a URL. What else is in it?

### Try it
An AI says a request is a URL. What else is in it?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-http-req -->
<!-- short -->

A request is a method, a path, and headers. The method names the action. The path names the thing.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-http-req -->
<!-- short -->

**An AI says a request is a URL. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Method, path, headers. A URL is not the whole request.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which part says this is a read and not a write?

## HTTP requests {#read}
<!-- locator: Full text -->

**An AI says a request is a URL. What else is in it?** A request is a method, a path, and headers. The method names the action. The path names the thing.

1. Name the method
2. Name the path
3. Add the headers

**How many parts in a request, of method path and headers?** Three.

Method, path, headers. A URL is not the whole request.

**What names the action?** the method

### Compare the outcomes
A URL hid the method. The method is the action.

**Watch for this mistake.** An AI says a request is a URL. Which step fails?

**Think back.** Which part says this is a read and not a write?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
