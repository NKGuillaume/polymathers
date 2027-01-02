---
slug: sd-08-general-interfaces
title: General interfaces
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- general-interfaces
exercises:
- key: trace
  concept: general-interfaces
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for deciding how general an interface should be.
  items:
  - Name the use you have now
  - Name a second use you actually have
  - Generalize only for the second use
  - Keep it specific if there is no second use
  reference_answer: Name the use you have now → Name a second use you actually have → Generalize only for the second use → Keep it specific if there is no second use
  difficulty: 2
  decoys:
  - Generalize for a use you might have
  replies:
  - piece: Generalize for a use you might have
    note: A guessed use adds complexity you may never need.
- key: measure
  concept: general-interfaces
  kind: check
  dimension: application
  format: numeric
  prompt: "An interface is general for three uses and you have one. How many of those uses exist?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: repair
  concept: general-interfaces
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "A general interface is always better"
  - "Generalize only when you know a second use"
  - The rule still needs a test
  wrong: 0
  fix: "Generalize only when you know a second use"
  decoys:
  - "Add parameters for future uses"
  replies:
  - piece: "Add parameters for future uses"
    note: Future uses are guesses.
  reference_answer: "Generalize only when you know a second use"
  difficulty: 2
- key: decision
  concept: general-interfaces
  kind: check
  dimension: application
  format: blanks
  prompt: "When should an interface be general?"
  reference_answer: "when a second use exists"
  difficulty: 2
  text: "Make it general {{when a second use exists}}."
  decoys:
  - "always"
  replies:
  - piece: "always"
    note: A guessed generality is a cost.
- key: new-case
  concept: general-interfaces
  kind: check
  dimension: application
  format: numeric
  prompt: "A second interface serves two real callers. How many of those callers can use it?"
  answer: 2
  tolerance: 0
  reference_answer: "Two."
  difficulty: 2
- key: another-trace
  concept: general-interfaces
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "An interface has options for a use that does not exist. What is extra?"
  reference_answer: "The unused generality"
  difficulty: 2
  options:
  - text: "The unused generality"
    correct: true
  - text: "The current use"
    note: "The current use is real."
- key: another-measure
  concept: general-interfaces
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
  concept: general-interfaces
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
  concept: general-interfaces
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
  concept: general-interfaces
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
  concept: general-interfaces
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A general interface confused the only caller. What was missing?"
  reference_answer: "A specific interface for the real use"
  options:
  - text: "A specific interface for the real use"
    correct: true
  - text: "More options"
    note: "More options add confusion."
  difficulty: 2
- key: elsewhere
  concept: general-interfaces
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new interface is specific to one caller. How many guessed uses does it have?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: general-interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An interface is hard to use. What do you look for first?"
  reference_answer: "Whether it is general for uses that do not exist"
  options:
  - text: "Whether it is general for uses that do not exist"
    correct: true
  - text: "Whether it has many methods"
    note: "Method count is not the unused use."
  difficulty: 2
- key: recall
  concept: general-interfaces
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Generalize only when you know a second use."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## General interfaces {#prediction}
<!-- locator: General interfaces -->
<!-- concept: general-interfaces -->
<!-- short -->

An AI says a general interface is always better. What is the move?

### Try it
An AI says a general interface is always better. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: general-interfaces -->
<!-- short -->

Make an interface general only when you know a second use.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: general-interfaces -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A guessed generality is complexity without a caller.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## General interfaces {#read}
<!-- locator: Full text -->

**An AI says a general interface is always better. What is the move?** Make an interface general only when you know a second use.

1. Name the use you have now
2. Name a second use you actually have
3. Generalize only for the second use
4. Keep it specific if there is no second use

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Does a second use of this interface exist?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
