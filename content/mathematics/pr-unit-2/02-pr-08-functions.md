---
slug: pr-08-functions
title: Functions
objectives:
- What must a function do with each input?
- When is a rule not a function?
concepts:
- pr-functions
exercises:
- key: trace
  concept: pr-functions
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the inputs
  - Name the output of each
  - Check each input has exactly one
  reference_answer: Name the inputs → Name the output of each → Check each input has exactly one
  difficulty: 2
- key: measure
  concept: pr-functions
  kind: check
  dimension: application
  format: numeric
  prompt: "Student A maps to 80 and 90. Is it a function? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Two outputs for one input."
  difficulty: 2
- key: repair
  concept: pr-functions
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Each input gets exactly one output"
  difficulty: 2
  format: fix
  lines:
  - "Two outputs are allowed"
  - "Each input gets exactly one output"
  - The rule still needs a check
  wrong: 0
  fix: "Each input gets exactly one output"
  decoys:
  - "A function can skip inputs"
  replies:
  - piece: "A function can skip inputs"
    note: "An AI allows two outputs for one input. Which step fails?"
- key: decision
  concept: pr-functions
  kind: check
  dimension: application
  prompt: "What makes a rule a function?"
  reference_answer: "exactly one output per input"
  difficulty: 2
  format: blanks
  text: "The answer is {{exactly one output per input}}."
  decoys:
  - "any number of outputs"
  replies:
  - piece: "any number of outputs"
    note: "An AI allows two outputs for one input. Which step fails?"
- key: new-case
  concept: pr-functions
  kind: check
  dimension: application
  format: numeric
  prompt: "Each of 3 students maps to one grade. Is it a function? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each input has one output."
  difficulty: 2
- key: another-trace
  concept: pr-functions
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A file name maps to two files. Which rule is broken?"
  reference_answer: "Exactly one output per input"
  difficulty: 2
  options:
  - text: "Exactly one output per input"
    correct: true
  - text: "Inputs must be numbers"
    note: "An AI allows two outputs for one input. Which step fails?"
- key: another-measure
  concept: pr-functions
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Student A maps to 80 and 90. Is it a function? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Two outputs for one input."
  difficulty: 2
- key: another-repair
  concept: pr-functions
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Each of 3 students maps to one grade. Is it a function? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each input has one output."
  difficulty: 2
- key: another-decision
  concept: pr-functions
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Each of 3 students maps to one grade. Is it a function? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each input has one output."
  difficulty: 2
- key: another-new-case
  concept: pr-functions
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Each of 3 students maps to one grade. Is it a function? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each input has one output."
  difficulty: 2
- key: count
  concept: pr-functions
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Student A maps to 80 and 90. Is it a function? 0 for no."
  reference_answer: "Two outputs for one input."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: pr-functions
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which rule is a function?"
  reference_answer: "A function does not fork."
  difficulty: 2
  format: choice
  options:
  - text: "One output per input"
    correct: true
  - text: "Two outputs for one input"
    note: "A function does not fork."
- key: elsewhere
  concept: pr-functions
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Each of 3 students maps to one grade. Is it a function? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each input has one output."
  difficulty: 2
- key: first
  concept: pr-functions
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Each seat number maps to one guest. Is that a function? 1 for yes."
  reference_answer: "One output per input."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "One output per input."
- key: sequence
  concept: pr-functions
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the inputs
  - Name the output of each
  - Check each input has exactly one
  reference_answer: Name the inputs → Name the output of each → Check each input has exactly one
  difficulty: 2
  stage: apply
---

## Functions {#prediction}
<!-- locator: Functions -->
<!-- concept: pr-functions -->
<!-- short -->

An AI maps one student to two grades. Is that a function?

### Try it
An AI maps one student to two grades. Is that a function?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: pr-functions -->
<!-- short -->

A function sends each input to exactly one output. Two outputs for one input is not a function.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: pr-functions -->
<!-- short -->

**An AI allows two outputs for one input. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Exactly one output per input. A missing input is also not a function on that set.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would make this rule a function?

## Functions {#read}
<!-- locator: Full text -->

**An AI maps one student to two grades. Is that a function?** A function sends each input to exactly one output. Two outputs for one input is not a function.

1. Name the inputs
2. Name the output of each
3. Check each input has exactly one

**Student A maps to 80 and 90. Is it a function? Answer 0 for no.** Two outputs for one input.

Exactly one output per input. A missing input is also not a function on that set.

**What makes a rule a function?** exactly one output per input

### Compare the outcomes
One student, two grades. That fork is why it is not a function.

**Watch for this mistake.** An AI allows two outputs for one input. Which step fails?

**Think back.** What would make this rule a function?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
