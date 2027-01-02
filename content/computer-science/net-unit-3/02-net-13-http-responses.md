---
slug: net-13-http-responses
title: HTTP responses and status codes
objectives:
- What does a status code say?
- Which code means not found?
concepts:
- net-http-res
exercises:
- key: trace
  concept: net-http-res
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the code
  - Read the headers
  - Read the body
  reference_answer: Read the code → Read the headers → Read the body
  difficulty: 2
- key: measure
  concept: net-http-res
  kind: check
  dimension: application
  format: numeric
  prompt: "What is the not-found code?"
  answer: 404
  tolerance: 0
  reference_answer: "404 is not found."
  difficulty: 2
- key: repair
  concept: net-http-res
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A response is code, headers, and body"
  difficulty: 2
  format: fix
  lines:
  - "A response is the page"
  - "A response is code, headers, and body"
  - The rule still needs a check
  wrong: 0
  fix: "A response is code, headers, and body"
  decoys:
  - "200 means not found"
  replies:
  - piece: "200 means not found"
    note: "An AI says a response is the page. Which step fails?"
- key: decision
  concept: net-http-res
  kind: check
  dimension: application
  prompt: "What does 404 mean?"
  reference_answer: "not found"
  difficulty: 2
  format: blanks
  text: "The answer is {{not found}}."
  decoys:
  - "server failed"
  replies:
  - piece: "server failed"
    note: "An AI says a response is the page. Which step fails?"
- key: new-case
  concept: net-http-res
  kind: check
  dimension: application
  format: numeric
  prompt: "What is the server-error code?"
  answer: 500
  tolerance: 0
  reference_answer: "500 is the server."
  difficulty: 2
- key: another-trace
  concept: net-http-res
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A store returns 404 for a missing item. What does that say?"
  reference_answer: "Not found"
  difficulty: 2
  options:
  - text: "Not found"
    correct: true
  - text: "The server crashed"
    note: "An AI says a response is the page. Which step fails?"
- key: another-measure
  concept: net-http-res
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. What is the not-found code?"
  answer: 404
  tolerance: 0
  reference_answer: "404 is not found."
  difficulty: 2
- key: another-repair
  concept: net-http-res
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. What is the server-error code?"
  answer: 500
  tolerance: 0
  reference_answer: "500 is the server."
  difficulty: 2
- key: another-decision
  concept: net-http-res
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. What is the server-error code?"
  answer: 500
  tolerance: 0
  reference_answer: "500 is the server."
  difficulty: 2
- key: another-new-case
  concept: net-http-res
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "What is the server-error code?"
  answer: 500
  tolerance: 0
  reference_answer: "500 is the server."
  difficulty: 2
- key: count
  concept: net-http-res
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Not-found code?"
  reference_answer: "404 is not found."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{404}}"
- key: reason
  concept: net-http-res
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which code is a server failure?"
  reference_answer: "500 is the server."
  difficulty: 2
  format: choice
  options:
  - text: "500"
    correct: true
  - text: "404"
    note: "500 is the server."
- key: elsewhere
  concept: net-http-res
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. What is the server-error code?"
  answer: 500
  tolerance: 0
  reference_answer: "500 is the server."
  difficulty: 2
- key: first
  concept: net-http-res
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A login returns 401. What does that say?"
  reference_answer: "401 is not allowed."
  difficulty: 2
  format: choice
  options:
  - text: "Not allowed"
    correct: true
  - text: "Not found"
    note: "401 is not allowed."
- key: sequence
  concept: net-http-res
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the code
  - Read the headers
  - Read the body
  reference_answer: Read the code → Read the headers → Read the body
  difficulty: 2
  stage: apply
---

## HTTP responses and status codes {#prediction}
<!-- locator: HTTP responses and status codes -->
<!-- concept: net-http-res -->
<!-- short -->

An AI says a response is the page. What else is in it?

### Try it
An AI says a response is the page. What else is in it?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-http-res -->
<!-- short -->

A response is a status code, headers, and a body. The code says what happened. 404 means not found.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-http-res -->
<!-- short -->

**An AI says a response is the page. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Code, headers, body. The page is the body.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which code means the server failed, and which means you asked wrong?

## HTTP responses and status codes {#read}
<!-- locator: Full text -->

**An AI says a response is the page. What else is in it?** A response is a status code, headers, and a body. The code says what happened. 404 means not found.

1. Read the code
2. Read the headers
3. Read the body

**What is the not-found code?** 404 is not found.

Code, headers, body. The page is the body.

**What does 404 mean?** not found

### Compare the outcomes
The page was the body. The code said what happened.

**Watch for this mistake.** An AI says a response is the page. Which step fails?

**Think back.** Which code means the server failed, and which means you asked wrong?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
