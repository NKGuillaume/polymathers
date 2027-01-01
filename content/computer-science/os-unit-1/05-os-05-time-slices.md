---
slug: os-05-time-slices
title: Time slices and context switches
objectives:
- How long does a process run before a switch?
- What does a switch save?
concepts:
- os-timeslice
exercises:
- key: trace
  concept: os-timeslice
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start the slice
  - Save the state at the end
  - Load the next process
  reference_answer: Start the slice → Save the state at the end → Load the next process
  difficulty: 2
- key: measure
  concept: os-timeslice
  kind: check
  dimension: application
  format: numeric
  prompt: "Two processes, one core. How many can run in one slice?"
  answer: 1
  tolerance: 0
  reference_answer: "One slice, one process."
  difficulty: 2
- key: repair
  concept: os-timeslice
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A slice ends and the kernel switches"
  difficulty: 2
  format: fix
  lines:
  - "A process runs to the end"
  - "A slice ends and the kernel switches"
  - The rule still needs a check
  wrong: 0
  fix: "A slice ends and the kernel switches"
  decoys:
  - "A switch keeps both running"
  replies:
  - piece: "A switch keeps both running"
    note: "An AI says a process runs to the end. Which step fails?"
- key: decision
  concept: os-timeslice
  kind: check
  dimension: application
  prompt: "What does a switch save?"
  reference_answer: "the process state"
  difficulty: 2
  format: blanks
  text: "The answer is {{the process state}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says a process runs to the end. Which step fails?"
- key: new-case
  concept: os-timeslice
  kind: check
  dimension: application
  format: numeric
  prompt: "Three processes, one core. How many are waiting during one slice?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: another-trace
  concept: os-timeslice
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A video and a download share one core. What ends the video's turn?"
  reference_answer: "Its time slice"
  difficulty: 2
  options:
  - text: "Its time slice"
    correct: true
  - text: "The video finishing"
    note: "An AI says a process runs to the end. Which step fails?"
- key: another-measure
  concept: os-timeslice
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two processes, one core. How many can run in one slice?"
  answer: 1
  tolerance: 0
  reference_answer: "One slice, one process."
  difficulty: 2
- key: another-repair
  concept: os-timeslice
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Three processes, one core. How many are waiting during one slice?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: another-decision
  concept: os-timeslice
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Three processes, one core. How many are waiting during one slice?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: another-new-case
  concept: os-timeslice
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Three processes, one core. How many are waiting during one slice?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: count
  concept: os-timeslice
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Running in one slice?"
  reference_answer: "One slice, one process."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: os-timeslice
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "What does a context switch save?"
  reference_answer: "Without the save, the process cannot resume."
  difficulty: 2
  format: choice
  options:
  - text: "The process state"
    correct: true
  - text: "Nothing"
    note: "Without the save, the process cannot resume."
- key: elsewhere
  concept: os-timeslice
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Three processes, one core. How many are waiting during one slice?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: first
  concept: os-timeslice
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A chat and a browser share a core. How many run during one slice?"
  reference_answer: "One slice, one process."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "2"
    note: "One slice, one process."
- key: sequence
  concept: os-timeslice
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start the slice
  - Save the state at the end
  - Load the next process
  reference_answer: Start the slice → Save the state at the end → Load the next process
  difficulty: 2
  stage: apply
---

## Time slices and context switches {#prediction}
<!-- locator: Time slices and context switches -->
<!-- concept: os-timeslice -->
<!-- short -->

An AI says a process runs until it finishes. What stops it sooner?

### Try it
An AI says a process runs until it finishes. What stops it sooner?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-timeslice -->
<!-- short -->

A time slice is the stretch a process may run before the kernel switches. A switch saves its state and loads another's.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-timeslice -->
<!-- short -->

**An AI says a process runs to the end. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The slice ends. The kernel switches. The process has not finished.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you lose if the switch did not save the state?

## Time slices and context switches {#read}
<!-- locator: Full text -->

**An AI says a process runs until it finishes. What stops it sooner?** A time slice is the stretch a process may run before the kernel switches. A switch saves its state and loads another's.

1. Start the slice
2. Save the state at the end
3. Load the next process

**Two processes, one core. How many can run in one slice?** One slice, one process.

The slice ends. The kernel switches. The process has not finished.

**What does a switch save?** the process state

### Compare the outcomes
Running to the end would starve the other. The slice is the stop.

**Watch for this mistake.** An AI says a process runs to the end. Which step fails?

**Think back.** What would you lose if the switch did not save the state?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
