---
slug: net-04-routing
title: Routing
objectives:
- What does a router choose?
- What is a next hop?
concepts:
- net-routing
exercises:
- key: trace
  concept: net-routing
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the address
  - Choose the next hop
  - Hand it on
  reference_answer: Read the address → Choose the next hop → Hand it on
  difficulty: 2
- key: measure
  concept: net-routing
  kind: check
  dimension: application
  format: numeric
  prompt: "Three hops. How many routers chose?"
  answer: 3
  tolerance: 0
  reference_answer: "One choice each."
  difficulty: 2
- key: repair
  concept: net-routing
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Each router chooses the next hop"
  difficulty: 2
  format: fix
  lines:
  - "A packet travels in one jump"
  - "Each router chooses the next hop"
  - The rule still needs a check
  wrong: 0
  fix: "Each router chooses the next hop"
  decoys:
  - "A router knows the whole path"
  replies:
  - piece: "A router knows the whole path"
    note: "An AI says one jump. Which step fails?"
- key: decision
  concept: net-routing
  kind: check
  dimension: application
  prompt: "What does a router choose?"
  reference_answer: "the next hop"
  difficulty: 2
  format: blanks
  text: "The answer is {{the next hop}}."
  decoys:
  - "the page"
  replies:
  - piece: "the page"
    note: "An AI says one jump. Which step fails?"
- key: new-case
  concept: net-routing
  kind: check
  dimension: application
  format: numeric
  prompt: "No closer neighbor. Can the packet proceed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Nowhere to hand it."
  difficulty: 2
- key: another-trace
  concept: net-routing
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A call crosses three networks. How many next-hop choices?"
  reference_answer: "3"
  difficulty: 2
  options:
  - text: "3"
    correct: true
  - text: "1"
    note: "An AI says one jump. Which step fails?"
- key: another-measure
  concept: net-routing
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three hops. How many routers chose?"
  answer: 3
  tolerance: 0
  reference_answer: "One choice each."
  difficulty: 2
- key: another-repair
  concept: net-routing
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. No closer neighbor. Can the packet proceed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Nowhere to hand it."
  difficulty: 2
- key: another-decision
  concept: net-routing
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. No closer neighbor. Can the packet proceed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Nowhere to hand it."
  difficulty: 2
- key: another-new-case
  concept: net-routing
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "No closer neighbor. Can the packet proceed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Nowhere to hand it."
  difficulty: 2
- key: count
  concept: net-routing
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Routers that chose in three hops?"
  reference_answer: "One choice each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: net-routing
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which does a router know?"
  reference_answer: "It hands to a neighbor."
  difficulty: 2
  format: choice
  options:
  - text: "A neighbor"
    correct: true
  - text: "The whole path"
    note: "It hands to a neighbor."
- key: elsewhere
  concept: net-routing
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. No closer neighbor. Can the packet proceed? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Nowhere to hand it."
  difficulty: 2
- key: first
  concept: net-routing
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The next hop is down. What happens to the packet?"
  reference_answer: "No hop, no progress."
  difficulty: 2
  format: choice
  options:
  - text: "It cannot take that hop"
    correct: true
  - text: "It arrives anyway"
    note: "No hop, no progress."
- key: sequence
  concept: net-routing
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the address
  - Choose the next hop
  - Hand it on
  reference_answer: Read the address → Choose the next hop → Hand it on
  difficulty: 2
  stage: apply
---

## Routing {#prediction}
<!-- locator: Routing -->
<!-- concept: net-routing -->
<!-- short -->

An AI says a packet travels in one jump. What does each router do?

### Try it
An AI says a packet travels in one jump. What does each router do?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-routing -->
<!-- short -->

Routing is choosing the next hop toward an address. Each router knows a neighbor, not the whole path.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-routing -->
<!-- short -->

**An AI says one jump. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Next hop, not the whole path.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What happens if no neighbor is closer?

## Routing {#read}
<!-- locator: Full text -->

**An AI says a packet travels in one jump. What does each router do?** Routing is choosing the next hop toward an address. Each router knows a neighbor, not the whole path.

1. Read the address
2. Choose the next hop
3. Hand it on

**Three hops. How many routers chose?** One choice each.

Next hop, not the whole path.

**What does a router choose?** the next hop

### Compare the outcomes
One jump would need one router that knows everything. Each knows a neighbor.

**Watch for this mistake.** An AI says one jump. Which step fails?

**Think back.** What happens if no neighbor is closer?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
