---
slug: pr-26-halting-problem
title: The halting problem
objectives:
- What can no program decide?
- What do you keep, and what do you hand over?
concepts:
- halting-problem
exercises:
- key: trace
  concept: halting-problem
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the question
  - Separate one run from every program
  - Refuse the decider
  reference_answer: Name the question → Separate one run from every program → Refuse the decider
  difficulty: 2
- key: measure
  concept: halting-problem
  kind: check
  dimension: application
  format: numeric
  prompt: "Can a program decide halting for every program? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No such program exists."
  difficulty: 2
- key: repair
  concept: halting-problem
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "No program decides every case"
  difficulty: 2
  format: fix
  lines:
  - "A decider for every program exists"
  - "No program decides every case"
  - The rule still needs a check
  wrong: 0
  fix: "No program decides every case"
  decoys:
  - "Checking one run is impossible"
  replies:
  - piece: "Checking one run is impossible"
    note: "An AI claims a decider for every program. Which step fails?"
- key: decision
  concept: halting-problem
  kind: check
  dimension: application
  prompt: "What is impossible?"
  reference_answer: "deciding every program"
  difficulty: 2
  format: blanks
  text: "The answer is {{deciding every program}}."
  decoys:
  - "checking one run"
  replies:
  - piece: "checking one run"
    note: "An AI claims a decider for every program. Which step fails?"
- key: new-case
  concept: halting-problem
  kind: check
  dimension: application
  format: numeric
  prompt: "Can you watch one run and see if it stopped? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One run can be checked."
  difficulty: 2
- key: another-trace
  concept: halting-problem
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "An AI offers to decide whether every search stops. Which part do you refuse?"
  reference_answer: "The decider for every program"
  difficulty: 2
  options:
  - text: "The decider for every program"
    correct: true
  - text: "Checking one run you were given"
    note: "An AI claims a decider for every program. Which step fails?"
- key: another-measure
  concept: halting-problem
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Can a program decide halting for every program? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No such program exists."
  difficulty: 2
- key: another-repair
  concept: halting-problem
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Can you watch one run and see if it stopped? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One run can be checked."
  difficulty: 2
- key: another-decision
  concept: halting-problem
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Can you watch one run and see if it stopped? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One run can be checked."
  difficulty: 2
- key: another-new-case
  concept: halting-problem
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Can you watch one run and see if it stopped? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One run can be checked."
  difficulty: 2
- key: count
  concept: halting-problem
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Can a program decide every case? 0 for no."
  reference_answer: "No such program exists."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: halting-problem
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which claim is right?"
  reference_answer: "One run is checkable. Every program is not."
  difficulty: 2
  format: choice
  options:
  - text: "No program decides every case"
    correct: true
  - text: "A decider exists"
    note: "One run is checkable. Every program is not."
- key: elsewhere
  concept: halting-problem
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Can you watch one run and see if it stopped? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One run can be checked."
  difficulty: 2
- key: first
  concept: halting-problem
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Someone offers a tool that says, for any code, whether it stops. Which claim is that?"
  reference_answer: "No program decides every case."
  difficulty: 2
  format: choice
  options:
  - text: "A decider, which cannot exist"
    correct: true
  - text: "A check of one run"
    note: "No program decides every case."
- key: sequence
  concept: halting-problem
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the question
  - Separate one run from every program
  - Refuse the decider
  reference_answer: Name the question → Separate one run from every program → Refuse the decider
  difficulty: 2
  stage: apply
---

## The halting problem {#prediction}
<!-- locator: The halting problem -->
<!-- concept: halting-problem -->
<!-- short -->

An AI says it can tell, for every program, whether that program stops. What is wrong?

### Try it
An AI says it can tell, for every program, whether that program stops. What is wrong?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: halting-problem -->
<!-- short -->

No program can decide, for every program and input, whether that program stops. You can check a given run. You cannot decide all of them.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: halting-problem -->
<!-- short -->

**An AI claims a decider for every program. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Checking one run is possible. Deciding every program is not.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which question would you keep, and which would you refuse?

## The halting problem {#read}
<!-- locator: Full text -->

**An AI says it can tell, for every program, whether that program stops. What is wrong?** No program can decide, for every program and input, whether that program stops. You can check a given run. You cannot decide all of them.

1. Name the question
2. Separate one run from every program
3. Refuse the decider

**Can a program decide halting for every program? Answer 0 for no.** No such program exists.

Checking one run is possible. Deciding every program is not.

**What is impossible?** deciding every program

### Compare the outcomes
Watching one run is fine. A tool that decides every program cannot exist.

**Watch for this mistake.** An AI claims a decider for every program. Which step fails?

**Think back.** Which question would you keep, and which would you refuse?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
