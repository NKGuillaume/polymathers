---
slug: sd-11-abstractions
title: Abstractions
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- abstractions
exercises:
- key: trace
  concept: abstractions
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for judging an abstraction.
  items:
  - Name what the caller sees
  - Name what is hidden
  - Check that the seen part is simpler than the hidden part
  - Simplify the seen part if it is not
  reference_answer: Name what the caller sees → Name what is hidden → Check that the seen part is simpler than the hidden part → Simplify the seen part if it is not
  difficulty: 2
  decoys:
  - Make the abstraction match every internal detail
  replies:
  - piece: Make the abstraction match every internal detail
    note: Then it hides nothing.
- key: measure
  concept: abstractions
  kind: check
  dimension: application
  format: numeric
  prompt: "An abstraction exposes every internal field. How many fields does it hide?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: abstractions
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "An abstraction should match the implementation"
  - "An abstraction should be simpler than what it hides"
  - The rule still needs a test
  wrong: 0
  fix: "An abstraction should be simpler than what it hides"
  decoys:
  - "Expose the fields for clarity"
  replies:
  - piece: "Expose the fields for clarity"
    note: Exposed fields are not hidden.
  reference_answer: "An abstraction should be simpler than what it hides"
  difficulty: 2
- key: decision
  concept: abstractions
  kind: check
  dimension: application
  format: blanks
  prompt: "What makes an abstraction useful?"
  reference_answer: "it is simpler than what it hides"
  difficulty: 2
  text: "An abstraction is useful when {{it is simpler than what it hides}}."
  decoys:
  - "it matches the implementation"
  replies:
  - piece: "it matches the implementation"
    note: Then it hides nothing.
- key: new-case
  concept: abstractions
  kind: check
  dimension: application
  format: numeric
  prompt: "A second abstraction hides a parser behind one method. How many parser rules does the caller see?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: abstractions
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A caller must know the internal structure to use an abstraction. What is wrong?"
  reference_answer: "The abstraction is not simpler"
  difficulty: 2
  options:
  - text: "The abstraction is not simpler"
    correct: true
  - text: "Nothing"
    note: "It should hide the structure."
- key: another-measure
  concept: abstractions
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
  concept: abstractions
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
  concept: abstractions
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
  concept: abstractions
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
  concept: abstractions
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "An abstraction is as hard as the thing it wraps. What is missing?"
  reference_answer: "Simplification"
  options:
  - text: "Simplification"
    correct: true
  - text: "More detail"
    note: "More detail makes it harder."
  difficulty: 2
- key: elsewhere
  concept: abstractions
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new abstraction hides five steps behind one call. How many steps does the caller manage?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: abstractions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An abstraction is hard to use. What do you look for first?"
  reference_answer: "Whether it is simpler than what it hides"
  options:
  - text: "Whether it is simpler than what it hides"
    correct: true
  - text: "Whether it has documentation"
    note: "Documentation does not simplify it."
  difficulty: 2
- key: recall
  concept: abstractions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "An abstraction should be simpler than what it hides."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Abstractions {#prediction}
<!-- locator: Abstractions -->
<!-- concept: abstractions -->
<!-- short -->

An AI says an abstraction should match the implementation. What is the move?

### Try it
An AI says an abstraction should match the implementation. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: abstractions -->
<!-- short -->

An abstraction should be simpler than the thing it hides.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: abstractions -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
If it is not simpler, the caller still carries the complexity.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Abstractions {#read}
<!-- locator: Full text -->

**An AI says an abstraction should match the implementation. What is the move?** An abstraction should be simpler than the thing it hides.

1. Name what the caller sees
2. Name what is hidden
3. Check that the seen part is simpler than the hidden part
4. Simplify the seen part if it is not

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Is this easier than the thing it hides?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
