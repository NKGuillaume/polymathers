---
slug: sd-11-abstractions
title: Choosing abstractions
objectives:
- What decision might leak here?
- Which layer should own it?
concepts:
- general-purpose-interfaces
exercises:
- key: trace
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: order
  prompt: Build the design steps in order.
  items:
  - Name the decision
  - Choose the layer
  - Hide it
  - Check callers
  reference_answer: Name the decision → Choose the layer → Hide it → Check callers
  difficulty: 2
  decoys:
  - Skip the check
  replies:
  - piece: Skip the check
    note: The check is what shows the leak is gone.
- key: measure
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: numeric
  prompt: "How many places must change for this one decision?"
  answer: 1
  tolerance: 0
  reference_answer: "One place, once the decision is hidden."
  difficulty: 2
- key: repair
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "The decision leaks to every caller"
  - "The decision stays inside the module"
  - The rule still needs a check
  wrong: 0
  fix: "The decision stays inside the module"
  decoys:
  - "Add a comment and leave the leak"
  replies:
  - piece: "Add a comment and leave the leak"
    note: A comment does not stop the next caller from depending on the decision.
  reference_answer: "The decision stays inside the module"
  difficulty: 2
- key: decision
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: blanks
  prompt: "Where does the decision belong?"
  reference_answer: "inside the module"
  difficulty: 2
  text: "The decision belongs {{inside the module}}."
  decoys:
  - "in every caller"
  replies:
  - piece: "in every caller"
    note: Then one change touches many places.
- key: new-case
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: numeric
  prompt: "A second caller appears. How many copies of the decision should exist?"
  answer: 1
  tolerance: 0
  reference_answer: "One, hidden behind the shared interface."
  difficulty: 2
- key: another-trace
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A small change touched five files. What do you check first?"
  reference_answer: "The shared decision"
  difficulty: 2
  options:
  - text: "The shared decision"
    correct: true
  - text: "The number of comments"
    note: Comments do not reduce the number of places that must change.
- key: another-measure
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "After hiding the decision, how many places must change?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-repair
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "After the repair, how many callers still see the decision?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-decision
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many places own the hard case?"
  answer: 1
  tolerance: 0
  reference_answer: "One module."
  difficulty: 2

- key: another-new-case
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A third caller appears. How many copies of the decision should exist?"
  answer: 1
  tolerance: 0
  reference_answer: "Still one."
  difficulty: 2
- key: reason
  concept: general-purpose-interfaces
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A module with three methods hides one decision. Is it deep?"
  reference_answer: "Yes, if the interface stays small"
  options:
  - text: "Yes, if the interface stays small"
    correct: true
  - text: "No, method count is not depth"
    note: "Depth is work hidden, not method count."
  difficulty: 2
- key: elsewhere
  concept: general-purpose-interfaces
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "After the decision is hidden, how many callers still see it?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: general-purpose-interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A change touched three files. What do you look for first?"
  reference_answer: "The shared decision"
  options:
  - text: "The shared decision"
    correct: true
  - text: "The file count"
    note: "The count is the symptom."
  difficulty: 2
- key: recall
  concept: general-purpose-interfaces
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A deep module hides work behind a small interface."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1

---


## Choosing abstractions {#prediction}
<!-- locator: Choosing abstractions -->
<!-- concept: general-purpose-interfaces -->
<!-- short -->

An AI says more detail in the interface is always safer. What is the design move?

### Try it
An AI says more detail in the interface is always safer. What is the design move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: general-purpose-interfaces -->
<!-- short -->

An abstraction hides what the caller can ignore and shows what the caller must know.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: general-purpose-interfaces -->
<!-- short -->

**An AI says the decision can leak. Which move fixes it?**

Test the claim against the smallest example you can construct. Which design hides more?

What would change your mind: a second caller that still needs the leaked detail, or a measurement that one change still touches many places.

<!-- task: repair -->

### Why the repair works
Hiding the decision means the next caller does not depend on it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which layer should own the decision, and what would a second caller still need to know?

## Choosing abstractions {#read}
<!-- locator: Full text -->

**An AI says more detail in the interface is always safer. What is the design move?** An abstraction hides what the caller can ignore and shows what the caller must know.

1. Name the decision
2. Choose the layer
3. Hide it
4. Check callers

**How many places must change?** One, once the decision is hidden.

### Compare the outcomes
A leaked decision forces every caller to change. A hidden decision changes in one place.

**Watch for this mistake.** Adding a comment does not hide the decision.

**Think back.** Which layer owns the hard case?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
