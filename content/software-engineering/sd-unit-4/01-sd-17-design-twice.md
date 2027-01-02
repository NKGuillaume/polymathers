---
slug: sd-17-design-twice
title: Design twice
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- design-twice
exercises:
- key: trace
  concept: design-twice
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for choosing a design.
  items:
  - Write the first design
  - Write a second design that solves the same problem
  - Compare which one hides more and changes less
  - Build the simpler one
  reference_answer: Write the first design → Write a second design that solves the same problem → Compare which one hides more and changes less → Build the simpler one
  difficulty: 2
  decoys:
  - Build the first idea
  replies:
  - piece: Build the first idea
    note: The first idea is rarely the simplest.
- key: measure
  concept: design-twice
  kind: check
  dimension: application
  format: numeric
  prompt: "You wrote one design. How many alternatives did you compare?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: design-twice
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Build the first design"
  - "Compare two designs before you build"
  - The rule still needs a test
  wrong: 0
  fix: "Compare two designs before you build"
  decoys:
  - "Add features to the first design"
  replies:
  - piece: "Add features to the first design"
    note: Features do not make it simpler.
  reference_answer: "Compare two designs before you build"
  difficulty: 2
- key: decision
  concept: design-twice
  kind: check
  dimension: application
  format: blanks
  prompt: "What should you do before building?"
  reference_answer: "compare two designs"
  difficulty: 2
  text: "Before building, {{compare two designs}}."
  decoys:
  - "build the first idea"
  replies:
  - piece: "build the first idea"
    note: The first idea is rarely the simplest.
- key: new-case
  concept: design-twice
  kind: check
  dimension: application
  format: numeric
  prompt: "A second problem has two designs and you pick the one with fewer exposed decisions. How many designs did you compare?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: another-trace
  concept: design-twice
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "You are about to build the first idea. What is missing?"
  reference_answer: "A second design to compare"
  difficulty: 2
  options:
  - text: "A second design to compare"
    correct: true
  - text: "More features"
    note: "Features are not a comparison."
- key: another-measure
  concept: design-twice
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
  concept: design-twice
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
  concept: design-twice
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
  concept: design-twice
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
  concept: design-twice
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "The built design was harder to change than a sketch you discarded. What was skipped?"
  reference_answer: "The comparison"
  options:
  - text: "The comparison"
    correct: true
  - text: "Nothing"
    note: "The comparison would have shown the simpler one."
  difficulty: 2
- key: elsewhere
  concept: design-twice
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new problem gets two sketches. How many designs are compared?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: first
  concept: design-twice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A design feels forced. What do you look for first?"
  reference_answer: "Whether a second design was compared"
  options:
  - text: "Whether a second design was compared"
    correct: true
  - text: "Whether it has enough classes"
    note: "Classes are not a comparison."
  difficulty: 2
- key: recall
  concept: design-twice
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Compare two designs before you build."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Design twice {#prediction}
<!-- locator: Design twice -->
<!-- concept: design-twice -->
<!-- short -->

An AI says the first design is the one to build. What is the move?

### Try it
An AI says the first design is the one to build. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: design-twice -->
<!-- short -->

Compare two designs before you build, because the first idea is rarely the simplest.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: design-twice -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
The second design often reveals a simpler place for the complexity.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Design twice {#read}
<!-- locator: Full text -->

**An AI says the first design is the one to build. What is the move?** Compare two designs before you build, because the first idea is rarely the simplest.

1. Write the first design
2. Write a second design that solves the same problem
3. Compare which one hides more and changes less
4. Build the simpler one

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** What would the other design hide?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
