---
slug: hcw-18-call-stack
title: The call stack
objectives:
- What does a call push?
- What does a return pop?
concepts:
- hcw-call-stack
exercises:
- key: trace
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Push a frame
  - Run the call
  - Pop the frame
  reference_answer: Push a frame → Run the call → Pop the frame
  difficulty: 2
- key: measure
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: numeric
  prompt: "Three nested calls. How many frames are on the stack?"
  answer: 3
  tolerance: 0
  reference_answer: "One frame per call."
  difficulty: 2
- key: repair
  concept: hcw-call-stack
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Return to the caller"
  difficulty: 2
  format: fix
  lines:
  - "Return to the start"
  - "Return to the caller"
  - The rule still needs a check
  wrong: 0
  fix: "Return to the caller"
  decoys:
  - "The stack holds the result only"
  replies:
  - piece: "The stack holds the result only"
    note: "An AI returns to the start. Which step fails?"
- key: decision
  concept: hcw-call-stack
  kind: check
  dimension: application
  prompt: "What does a call push?"
  reference_answer: "a frame"
  difficulty: 2
  format: blanks
  text: "The answer is {{a frame}}."
  decoys:
  - "the whole program"
  replies:
  - piece: "the whole program"
    note: "An AI returns to the start. Which step fails?"
- key: new-case
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: numeric
  prompt: "One call. How many frames?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-trace
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A function calls itself twice and has not returned. How many frames?"
  reference_answer: "3"
  difficulty: 2
  options:
  - text: "3"
    correct: true
  - text: "1"
    note: "An AI returns to the start. Which step fails?"
- key: another-measure
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three nested calls. How many frames are on the stack?"
  answer: 3
  tolerance: 0
  reference_answer: "One frame per call."
  difficulty: 2
- key: another-repair
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One call. How many frames?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-decision
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One call. How many frames?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-new-case
  concept: hcw-call-stack
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One call. How many frames?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: count
  concept: hcw-call-stack
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Three nested calls. Frames?"
  reference_answer: "One frame per call."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: hcw-call-stack
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Where does a return go?"
  reference_answer: "The frame says who called."
  difficulty: 2
  format: choice
  options:
  - text: "To the caller"
    correct: true
  - text: "To the start"
    note: "The frame says who called."
- key: elsewhere
  concept: hcw-call-stack
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One call. How many frames?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: first
  concept: hcw-call-stack
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Main calls draw, draw calls blit. How many frames?"
  reference_answer: "One per call."
  difficulty: 2
  format: choice
  options:
  - text: "3"
    correct: true
  - text: "1"
    note: "One per call."
- key: sequence
  concept: hcw-call-stack
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Push a frame
  - Run the call
  - Pop the frame
  reference_answer: Push a frame → Run the call → Pop the frame
  difficulty: 2
  stage: apply
---

## The call stack {#prediction}
<!-- locator: The call stack -->
<!-- concept: hcw-call-stack -->
<!-- short -->

An AI says a return jumps to the start of the program. Where does it actually go?

### Try it
An AI says a return jumps to the start of the program. Where does it actually go?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-call-stack -->
<!-- short -->

Each call pushes a frame. A return pops it and goes back to the caller. The stack is the memory of who called whom.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-call-stack -->
<!-- short -->

**An AI returns to the start. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Push on call, pop on return. The return goes to the caller, not the start.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What is left on the stack after the outermost return?

## The call stack {#read}
<!-- locator: Full text -->

**An AI says a return jumps to the start of the program. Where does it actually go?** Each call pushes a frame. A return pops it and goes back to the caller. The stack is the memory of who called whom.

1. Push a frame
2. Run the call
3. Pop the frame

**Three nested calls. How many frames are on the stack?** One frame per call.

Push on call, pop on return. The return goes to the caller, not the start.

**What does a call push?** a frame

### Compare the outcomes
Returning to the start forgets the caller. The frame is who to return to.

**Watch for this mistake.** An AI returns to the start. Which step fails?

**Think back.** What is left on the stack after the outermost return?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
