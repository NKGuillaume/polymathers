---
slug: net-02-layers
title: Layers and packets
objectives:
- What does each layer add?
- Which layer can you ignore?
concepts:
- net-layers
exercises:
- key: trace
  concept: net-layers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the layer
  - Add its header
  - Hand it down
  reference_answer: Name the layer → Add its header → Hand it down
  difficulty: 2
- key: measure
  concept: net-layers
  kind: check
  dimension: application
  format: numeric
  prompt: "Three layers. How many headers?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: repair
  concept: net-layers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Each layer adds a header"
  difficulty: 2
  format: fix
  lines:
  - "A packet is one thing"
  - "Each layer adds a header"
  - The rule still needs a check
  wrong: 0
  fix: "Each layer adds a header"
  decoys:
  - "The top layer reads the bottom header"
  replies:
  - piece: "The top layer reads the bottom header"
    note: "An AI treats the packet as one thing. Which step fails?"
- key: decision
  concept: net-layers
  kind: check
  dimension: application
  prompt: "What does a layer add?"
  reference_answer: "a header"
  difficulty: 2
  format: blanks
  text: "The answer is {{a header}}."
  decoys:
  - "the whole message"
  replies:
  - piece: "the whole message"
    note: "An AI treats the packet as one thing. Which step fails?"
- key: new-case
  concept: net-layers
  kind: check
  dimension: application
  format: numeric
  prompt: "Two layers. How many headers?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-trace
  concept: net-layers
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The name is wrong. Which layer is the problem?"
  reference_answer: "The naming layer"
  difficulty: 2
  options:
  - text: "The naming layer"
    correct: true
  - text: "The wire"
    note: "An AI treats the packet as one thing. Which step fails?"
- key: another-measure
  concept: net-layers
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three layers. How many headers?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-repair
  concept: net-layers
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two layers. How many headers?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-decision
  concept: net-layers
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two layers. How many headers?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-new-case
  concept: net-layers
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two layers. How many headers?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: count
  concept: net-layers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Headers from three layers?"
  reference_answer: "One each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: net-layers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which can you ignore for a naming problem?"
  reference_answer: "The wire did not choose the name."
  difficulty: 2
  format: choice
  options:
  - text: "The wire"
    correct: true
  - text: "The name"
    note: "The wire did not choose the name."
- key: elsewhere
  concept: net-layers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two layers. How many headers?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: first
  concept: net-layers
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The bytes arrived and the name is wrong. Which layer failed?"
  reference_answer: "Delivery worked."
  difficulty: 2
  format: choice
  options:
  - text: "The naming layer"
    correct: true
  - text: "The delivery layer"
    note: "Delivery worked."
- key: sequence
  concept: net-layers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the layer
  - Add its header
  - Hand it down
  reference_answer: Name the layer → Add its header → Hand it down
  difficulty: 2
  stage: apply
---

## Layers and packets {#prediction}
<!-- locator: Layers and packets -->
<!-- concept: net-layers -->
<!-- short -->

An AI says a packet is the whole message. What does each layer add?

### Try it
An AI says a packet is the whole message. What does each layer add?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-layers -->
<!-- short -->

Each layer adds a header and ignores the one above it. A packet is headers plus the payload.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-layers -->
<!-- short -->

**An AI treats the packet as one thing. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Headers per layer. The top layer does not see the bottom header.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which layer can you ignore if the problem is the name?

## Layers and packets {#read}
<!-- locator: Full text -->

**An AI says a packet is the whole message. What does each layer add?** Each layer adds a header and ignores the one above it. A packet is headers plus the payload.

1. Name the layer
2. Add its header
3. Hand it down

**Three layers. How many headers?** One each.

Headers per layer. The top layer does not see the bottom header.

**What does a layer add?** a header

### Compare the outcomes
One packet, three headers. Ignoring the layers hides which one failed.

**Watch for this mistake.** An AI treats the packet as one thing. Which step fails?

**Think back.** Which layer can you ignore if the problem is the name?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
