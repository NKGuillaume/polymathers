---
slug: net-01-life-of-a-request
title: The life of a request
objectives:
- What happens between a click and a page?
- Which step can fail on its own?
concepts:
- net-request
exercises:
- key: trace
  concept: net-request
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Look up the name
  - Route to the address
  - Connect
  - Read the reply
  reference_answer: Look up the name → Route to the address → Connect → Read the reply
  difficulty: 2
- key: measure
  concept: net-request
  kind: check
  dimension: application
  format: numeric
  prompt: "How many steps in this life of a request?"
  answer: 4
  tolerance: 0
  reference_answer: "Lookup, route, connect, reply."
  difficulty: 2
- key: repair
  concept: net-request
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A request is lookup, route, connect, reply"
  difficulty: 2
  format: fix
  lines:
  - "A request is one step"
  - "A request is lookup, route, connect, reply"
  - The rule still needs a check
  wrong: 0
  fix: "A request is lookup, route, connect, reply"
  decoys:
  - "The reply is the lookup"
  replies:
  - piece: "The reply is the lookup"
    note: "An AI calls it one step. Which step fails?"
- key: decision
  concept: net-request
  kind: check
  dimension: application
  prompt: "What comes first?"
  reference_answer: "the name lookup"
  difficulty: 2
  format: blanks
  text: "The answer is {{the name lookup}}."
  decoys:
  - "the reply"
  replies:
  - piece: "the reply"
    note: "An AI calls it one step. Which step fails?"
- key: new-case
  concept: net-request
  kind: check
  dimension: application
  format: numeric
  prompt: "Name has no address. How many of the later steps run?"
  answer: 0
  tolerance: 0
  reference_answer: "There is nowhere to route."
  difficulty: 2
- key: another-trace
  concept: net-request
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A click does nothing. Which step would you check first?"
  reference_answer: "The name lookup"
  difficulty: 2
  options:
  - text: "The name lookup"
    correct: true
  - text: "The page layout"
    note: "An AI calls it one step. Which step fails?"
- key: another-measure
  concept: net-request
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many steps in this life of a request?"
  answer: 4
  tolerance: 0
  reference_answer: "Lookup, route, connect, reply."
  difficulty: 2
- key: another-repair
  concept: net-request
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Name has no address. How many of the later steps run?"
  answer: 0
  tolerance: 0
  reference_answer: "There is nowhere to route."
  difficulty: 2
- key: another-decision
  concept: net-request
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Name has no address. How many of the later steps run?"
  answer: 0
  tolerance: 0
  reference_answer: "There is nowhere to route."
  difficulty: 2
- key: another-new-case
  concept: net-request
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Name has no address. How many of the later steps run?"
  answer: 0
  tolerance: 0
  reference_answer: "There is nowhere to route."
  difficulty: 2
- key: count
  concept: net-request
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Steps in a request?"
  reference_answer: "Lookup, route, connect, reply."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{4}}"
- key: reason
  concept: net-request
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which step turns a name into somewhere to go?"
  reference_answer: "No address, no route."
  difficulty: 2
  format: choice
  options:
  - text: "The lookup"
    correct: true
  - text: "The reply"
    note: "No address, no route."
- key: elsewhere
  concept: net-request
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Name has no address. How many of the later steps run?"
  answer: 0
  tolerance: 0
  reference_answer: "There is nowhere to route."
  difficulty: 2
- key: first
  concept: net-request
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The address is known and the route works, but nothing connects. Which step failed?"
  reference_answer: "The lookup already worked."
  difficulty: 2
  format: choice
  options:
  - text: "The connection"
    correct: true
  - text: "The lookup"
    note: "The lookup already worked."
- key: sequence
  concept: net-request
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Look up the name
  - Route to the address
  - Connect
  - Read the reply
  reference_answer: Look up the name → Route to the address → Connect → Read the reply
  difficulty: 2
  stage: apply
---

## The life of a request {#prediction}
<!-- locator: The life of a request -->
<!-- concept: net-request -->
<!-- short -->

An AI says a request is one step. What are the steps?

### Try it
An AI says a request is one step. What are the steps?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-request -->
<!-- short -->

A request is a name lookup, a route, a connection, and a reply. Any one of those can fail alone.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-request -->
<!-- short -->

**An AI calls it one step. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Four steps. One failure does not mean all four failed.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which step fails if the name has no address?

## The life of a request {#read}
<!-- locator: Full text -->

**An AI says a request is one step. What are the steps?** A request is a name lookup, a route, a connection, and a reply. Any one of those can fail alone.

1. Look up the name
2. Route to the address
3. Connect

**How many steps in this life of a request?** Lookup, route, connect, reply.

Four steps. One failure does not mean all four failed.

**What comes first?** the name lookup

### Compare the outcomes
One step hides which of the four failed. Name them.

**Watch for this mistake.** An AI calls it one step. Which step fails?

**Think back.** Which step fails if the name has no address?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
