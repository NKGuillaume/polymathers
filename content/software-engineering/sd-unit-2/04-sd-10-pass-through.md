---
slug: sd-10-pass-through
title: Pass-through methods
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- pass-through
exercises:
- key: trace
  concept: pass-through
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for judging a method.
  items:
  - Name what the method does
  - Name what it adds beyond the call it makes
  - Remove it if it adds nothing
  - Keep it if it hides a decision
  reference_answer: Name what the method does → Name what it adds beyond the call it makes → Remove it if it adds nothing → Keep it if it hides a decision
  difficulty: 2
  decoys:
  - Keep a method that only forwards
  replies:
  - piece: Keep a method that only forwards
    note: Forwarding adds a place to change for no benefit.
- key: measure
  concept: pass-through
  kind: check
  dimension: application
  format: numeric
  prompt: "A method only calls another method with the same arguments. How many decisions does it add?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: pass-through
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "A pass-through method is useful"
  - "A pass-through method adds no value"
  - The rule still needs a test
  wrong: 0
  fix: "A pass-through method adds no value"
  decoys:
  - "Add a pass-through for layering"
  replies:
  - piece: "Add a pass-through for layering"
    note: Layering is not a decision.
  reference_answer: "A pass-through method adds no value"
  difficulty: 2
- key: decision
  concept: pass-through
  kind: check
  dimension: application
  format: blanks
  prompt: "What should happen to a method that only forwards?"
  reference_answer: "remove it or give it a job"
  difficulty: 2
  text: "A method that only forwards should be {{removed or given a job}}."
  decoys:
  - "kept for layering"
  replies:
  - piece: "kept for layering"
    note: Layering without a job is a cost.
- key: new-case
  concept: pass-through
  kind: check
  dimension: application
  format: numeric
  prompt: "A second method translates an error and then calls. How many decisions does the translation add?"
  answer: 1
  tolerance: 0
  reference_answer: "One. The translation is a job."
  difficulty: 2
- key: another-trace
  concept: pass-through
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A method's body is one call with the same arguments. What is it?"
  reference_answer: "A pass-through"
  difficulty: 2
  options:
  - text: "A pass-through"
    correct: true
  - text: "A deep module"
    note: "It hides nothing."
- key: another-measure
  concept: pass-through
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "After the fix, how many of the bad paths remain?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-repair
  concept: pass-through
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "After the repair, how many callers still see the secret or the decision?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-decision
  concept: pass-through
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many places still skip the check?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-new-case
  concept: pass-through
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A third path appears. How many of them skip the check?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: reason
  concept: pass-through
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Removing a method changed nothing. What did the method add?"
  reference_answer: "Nothing"
  options:
  - text: "Nothing"
    correct: true
  - text: "A hidden decision"
    note: "A hidden decision would have mattered."
  difficulty: 2
- key: elsewhere
  concept: pass-through
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new method only forwards. How many callers benefit from it?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: pass-through
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A method looks thin. What do you look for first?"
  reference_answer: "Whether it adds anything beyond the call"
  options:
  - text: "Whether it adds anything beyond the call"
    correct: true
  - text: "Whether it has a comment"
    note: "A comment is not a job."
  difficulty: 2
- key: recall
  concept: pass-through
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A pass-through method adds no value."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Pass-through methods {#prediction}
<!-- locator: Pass-through methods -->
<!-- concept: pass-through -->
<!-- short -->

An AI says a method that only calls another method is useful. What is the move?

### Try it
An AI says a method that only calls another method is useful. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: pass-through -->
<!-- short -->

A pass-through method adds no value. Remove it or give it a job.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: pass-through -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
If it only forwards, callers can call the next method.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Pass-through methods {#read}
<!-- locator: Full text -->

**An AI says a method that only calls another method is useful. What is the move?** A pass-through method adds no value. Remove it or give it a job.

1. Name what the method does
2. Name what it adds beyond the call it makes
3. Remove it if it adds nothing
4. Keep it if it hides a decision

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** What does this method add?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
