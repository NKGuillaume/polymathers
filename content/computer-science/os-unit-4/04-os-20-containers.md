---
slug: os-20-containers
title: Containers
objectives:
- What does the program see?
- What is really there?
concepts:
- os-containers
exercises:
- key: trace
  concept: os-containers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Give it a view of files
  - Share the kernel
  - Lose the view on stop unless mounted
  reference_answer: Give it a view of files → Share the kernel → Lose the view on stop unless mounted
  difficulty: 2
- key: measure
  concept: os-containers
  kind: check
  dimension: application
  format: numeric
  prompt: "A container stops with no mount. How many of its files survive?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: os-containers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A container is a process with its own view"
  difficulty: 2
  format: fix
  lines:
  - "A container is a machine"
  - "A container is a process with its own view"
  - The rule still needs a check
  wrong: 0
  fix: "A container is a process with its own view"
  decoys:
  - "A container has its own kernel"
  replies:
  - piece: "A container has its own kernel"
    note: "An AI says a container is a machine. Which step fails?"
- key: decision
  concept: os-containers
  kind: check
  dimension: application
  prompt: "What does a container share?"
  reference_answer: "the kernel"
  difficulty: 2
  format: blanks
  text: "The answer is {{the kernel}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says a container is a machine. Which step fails?"
- key: new-case
  concept: os-containers
  kind: check
  dimension: application
  format: numeric
  prompt: "A mount is added. How many of those mounted files survive a restart?"
  answer: 1
  tolerance: 0
  reference_answer: "The mount is outside."
  difficulty: 2
- key: another-trace
  concept: os-containers
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A chat server restarts in a fresh container and yesterday's messages are gone. What was missing?"
  reference_answer: "A mount for the messages"
  difficulty: 2
  options:
  - text: "A mount for the messages"
    correct: true
  - text: "A faster kernel"
    note: "An AI says a container is a machine. Which step fails?"
- key: another-measure
  concept: os-containers
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A container stops with no mount. How many of its files survive?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-repair
  concept: os-containers
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A mount is added. How many of those mounted files survive a restart?"
  answer: 1
  tolerance: 0
  reference_answer: "The mount is outside."
  difficulty: 2
- key: another-decision
  concept: os-containers
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A mount is added. How many of those mounted files survive a restart?"
  answer: 1
  tolerance: 0
  reference_answer: "The mount is outside."
  difficulty: 2
- key: another-new-case
  concept: os-containers
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A mount is added. How many of those mounted files survive a restart?"
  answer: 1
  tolerance: 0
  reference_answer: "The mount is outside."
  difficulty: 2
- key: count
  concept: os-containers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Files surviving with no mount?"
  reference_answer: "None."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: os-containers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is a container?"
  reference_answer: "It shares the kernel."
  difficulty: 2
  format: choice
  options:
  - text: "A process with its own view"
    correct: true
  - text: "A separate machine"
    note: "It shares the kernel."
- key: elsewhere
  concept: os-containers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A mount is added. How many of those mounted files survive a restart?"
  answer: 1
  tolerance: 0
  reference_answer: "The mount is outside."
  difficulty: 2
- key: first
  concept: os-containers
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Messages live only in the container. It restarts. Where are they?"
  reference_answer: "No mount, no survival."
  difficulty: 2
  format: choice
  options:
  - text: "Gone"
    correct: true
  - text: "On the mount"
    note: "No mount, no survival."
- key: sequence
  concept: os-containers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Give it a view of files
  - Share the kernel
  - Lose the view on stop unless mounted
  reference_answer: Give it a view of files → Share the kernel → Lose the view on stop unless mounted
  difficulty: 2
  stage: apply
---

## Containers {#prediction}
<!-- locator: Containers -->
<!-- concept: os-containers -->
<!-- short -->

An AI says a container is a virtual machine. What does it actually share?

### Try it
An AI says a container is a virtual machine. What does it actually share?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-containers -->
<!-- short -->

A container is a process with its own view of files and the network. It shares the kernel. Its disk is gone when it stops, unless you mount one.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-containers -->
<!-- short -->

**An AI says a container is a machine. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Own view, shared kernel. Not a machine.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What survives a restart if nothing is mounted?

## Containers {#read}
<!-- locator: Full text -->

**An AI says a container is a virtual machine. What does it actually share?** A container is a process with its own view of files and the network. It shares the kernel. Its disk is gone when it stops, unless you mount one.

1. Give it a view of files
2. Share the kernel
3. Lose the view on stop unless mounted

**A container stops with no mount. How many of its files survive?** None.

Own view, shared kernel. Not a machine.

**What does a container share?** the kernel

### Compare the outcomes
A machine would keep its disk. A container keeps only what you mounted.

**Watch for this mistake.** An AI says a container is a machine. Which step fails?

**Think back.** What survives a restart if nothing is mounted?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
