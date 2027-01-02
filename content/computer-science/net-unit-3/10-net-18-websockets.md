---
slug: net-18-websockets
title: WebSockets
objectives:
- What stays open?
- Who can send without a new request?
concepts:
- net-ws
exercises:
- key: trace
  concept: net-ws
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Open the socket
  - Either side sends
  - No new request
  reference_answer: Open the socket → Either side sends → No new request
  difficulty: 2
- key: measure
  concept: net-ws
  kind: check
  dimension: application
  format: numeric
  prompt: "One socket, five updates. How many new requests?"
  answer: 0
  tolerance: 0
  reference_answer: "None. It stays open."
  difficulty: 2
- key: repair
  concept: net-ws
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The socket stays open"
  difficulty: 2
  format: fix
  lines:
  - "Every update is a new request"
  - "The socket stays open"
  - The rule still needs a check
  wrong: 0
  fix: "The socket stays open"
  decoys:
  - "Only the client can send"
  replies:
  - piece: "Only the client can send"
    note: "An AI says every update is a new request. Which step fails?"
- key: decision
  concept: net-ws
  kind: check
  dimension: application
  prompt: "Who can send on an open socket?"
  reference_answer: "either side"
  difficulty: 2
  format: blanks
  text: "The answer is {{either side}}."
  decoys:
  - "only the client"
  replies:
  - piece: "only the client"
    note: "An AI says every update is a new request. Which step fails?"
- key: new-case
  concept: net-ws
  kind: check
  dimension: application
  format: numeric
  prompt: "The socket closes. Can the server push? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Closed means no push."
  difficulty: 2
- key: another-trace
  concept: net-ws
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A store pushes a stock change to an open cart. What is that?"
  reference_answer: "A message on an open socket"
  difficulty: 2
  options:
  - text: "A message on an open socket"
    correct: true
  - text: "A new request"
    note: "An AI says every update is a new request. Which step fails?"
- key: another-measure
  concept: net-ws
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One socket, five updates. How many new requests?"
  answer: 0
  tolerance: 0
  reference_answer: "None. It stays open."
  difficulty: 2
- key: another-repair
  concept: net-ws
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. The socket closes. Can the server push? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Closed means no push."
  difficulty: 2
- key: another-decision
  concept: net-ws
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. The socket closes. Can the server push? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Closed means no push."
  difficulty: 2
- key: another-new-case
  concept: net-ws
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "The socket closes. Can the server push? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Closed means no push."
  difficulty: 2
- key: count
  concept: net-ws
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "New requests for five updates on one socket?"
  reference_answer: "None. It stays open."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: net-ws
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which stays open?"
  reference_answer: "A request ends."
  difficulty: 2
  format: choice
  options:
  - text: "A WebSocket"
    correct: true
  - text: "A normal request"
    note: "A request ends."
- key: elsewhere
  concept: net-ws
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. The socket closes. Can the server push? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Closed means no push."
  difficulty: 2
- key: first
  concept: net-ws
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The cart tab is closed. Can the server still push to it?"
  reference_answer: "Closed is closed."
  difficulty: 2
  format: choice
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "Closed is closed."
- key: sequence
  concept: net-ws
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Open the socket
  - Either side sends
  - No new request
  reference_answer: Open the socket → Either side sends → No new request
  difficulty: 2
  stage: apply
---

## WebSockets {#prediction}
<!-- locator: WebSockets -->
<!-- concept: net-ws -->
<!-- short -->

An AI says every update needs a new request. What stays open instead?

### Try it
An AI says every update needs a new request. What stays open instead?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-ws -->
<!-- short -->

A WebSocket stays open so either side can send without a new request.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-ws -->
<!-- short -->

**An AI says every update is a new request. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Open. Either side. No new request.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What closes it?

## WebSockets {#read}
<!-- locator: Full text -->

**An AI says every update needs a new request. What stays open instead?** A WebSocket stays open so either side can send without a new request.

1. Open the socket
2. Either side sends
3. No new request

**One socket, five updates. How many new requests?** None. It stays open.

Open. Either side. No new request.

**Who can send on an open socket?** either side

### Compare the outcomes
A new request each time was the old way. The socket stays open.

**Watch for this mistake.** An AI says every update is a new request. Which step fails?

**Think back.** What closes it?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
