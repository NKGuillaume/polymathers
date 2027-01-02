---
slug: net-05-ports
title: Ports and sockets
objectives:
- What does a port pick?
- What is a socket?
concepts:
- net-ports
exercises:
- key: trace
  concept: net-ports
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Find the machine
  - Pick the port
  - That pair is the socket
  reference_answer: Find the machine → Pick the port → That pair is the socket
  difficulty: 2
- key: measure
  concept: net-ports
  kind: check
  dimension: application
  format: numeric
  prompt: "One machine, two programs. How many ports?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: repair
  concept: net-ports
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "You also need a port"
  difficulty: 2
  format: fix
  lines:
  - "An address is enough"
  - "You also need a port"
  - The rule still needs a check
  wrong: 0
  fix: "You also need a port"
  decoys:
  - "A port is an address"
  replies:
  - piece: "A port is an address"
    note: "An AI says the address is enough. Which step fails?"
- key: decision
  concept: net-ports
  kind: check
  dimension: application
  prompt: "What does a port pick?"
  reference_answer: "the program"
  difficulty: 2
  format: blanks
  text: "The answer is {{the program}}."
  decoys:
  - "the machine"
  replies:
  - piece: "the machine"
    note: "An AI says the address is enough. Which step fails?"
- key: new-case
  concept: net-ports
  kind: check
  dimension: application
  format: numeric
  prompt: "Address plus port. How many parts in a socket?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: another-trace
  concept: net-ports
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A video call and a browser share a laptop. What tells them apart?"
  reference_answer: "The port"
  difficulty: 2
  options:
  - text: "The port"
    correct: true
  - text: "The address"
    note: "An AI says the address is enough. Which step fails?"
- key: another-measure
  concept: net-ports
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One machine, two programs. How many ports?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-repair
  concept: net-ports
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Address plus port. How many parts in a socket?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: another-decision
  concept: net-ports
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Address plus port. How many parts in a socket?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: another-new-case
  concept: net-ports
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Address plus port. How many parts in a socket?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: count
  concept: net-ports
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Ports for two programs?"
  reference_answer: "One each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: net-ports
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is a socket?"
  reference_answer: "The port picks the program."
  difficulty: 2
  format: choice
  options:
  - text: "Address plus port"
    correct: true
  - text: "Address alone"
    note: "The port picks the program."
- key: elsewhere
  concept: net-ports
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Address plus port. How many parts in a socket?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: first
  concept: net-ports
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Two calls, one machine. What differs?"
  reference_answer: "The address is shared."
  difficulty: 2
  format: choice
  options:
  - text: "The port"
    correct: true
  - text: "The address"
    note: "The address is shared."
- key: sequence
  concept: net-ports
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Find the machine
  - Pick the port
  - That pair is the socket
  reference_answer: Find the machine → Pick the port → That pair is the socket
  difficulty: 2
  stage: apply
---

## Ports and sockets {#prediction}
<!-- locator: Ports and sockets -->
<!-- concept: net-ports -->
<!-- short -->

An AI says an address is enough to reach a program. What else do you need?

### Try it
An AI says an address is enough to reach a program. What else do you need?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-ports -->
<!-- short -->

A port picks the program on the machine. A socket is the address plus the port.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-ports -->
<!-- short -->

**An AI says the address is enough. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Address finds the machine. Port finds the program.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Two programs, one machine. How do you tell them apart?

## Ports and sockets {#read}
<!-- locator: Full text -->

**An AI says an address is enough to reach a program. What else do you need?** A port picks the program on the machine. A socket is the address plus the port.

1. Find the machine
2. Pick the port
3. That pair is the socket

**One machine, two programs. How many ports?** One each.

Address finds the machine. Port finds the program.

**What does a port pick?** the program

### Compare the outcomes
Address alone reaches the machine and no program. The port is the rest.

**Watch for this mistake.** An AI says the address is enough. Which step fails?

**Think back.** Two programs, one machine. How do you tell them apart?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
