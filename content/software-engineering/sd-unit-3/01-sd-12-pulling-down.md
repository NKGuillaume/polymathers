---
slug: sd-12-pulling-down
title: Pulling complexity down
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- pulling-complexity-down
exercises:
- key: trace
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for moving complexity.
  items:
  - Name the complexity callers currently see
  - Move that complexity inside the module
  - Give callers a simpler call
  - Check that callers no longer see the complexity
  reference_answer: Name the complexity callers currently see → Move that complexity inside the module → Give callers a simpler call → Check that callers no longer see the complexity
  difficulty: 2
  decoys:
  - Leave the complexity in every caller
  replies:
  - piece: Leave the complexity in every caller
    note: Then every caller carries it.
- key: measure
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: numeric
  prompt: "Error handling lives in eight callers. How many callers must know the error rules?"
  answer: 8
  tolerance: 0
  reference_answer: "Eight, until it moves inside."
  difficulty: 2
- key: repair
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Leave complexity where you found it"
  - "Pull complexity into the module"
  - The rule still needs a test
  wrong: 0
  fix: "Pull complexity into the module"
  decoys:
  - "Document the complexity for callers"
  replies:
  - piece: "Document the complexity for callers"
    note: Documentation does not remove it from callers.
  reference_answer: "Pull complexity into the module"
  difficulty: 2
- key: decision
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: blanks
  prompt: "Where should complexity live?"
  reference_answer: "inside the module"
  difficulty: 2
  text: "Complexity should live {{inside the module}}."
  decoys:
  - "in every caller"
  replies:
  - piece: "in every caller"
    note: Then every caller carries it.
- key: new-case
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: numeric
  prompt: "A second complexity is pulled inside. How many callers still see it?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Callers each handle the same error. Where should that handling move?"
  reference_answer: "Inside the module"
  difficulty: 2
  options:
  - text: "Inside the module"
    correct: true
  - text: "Stay in the callers"
    note: "Then every caller keeps it."
- key: another-measure
  concept: pulling-complexity-down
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
  concept: pulling-complexity-down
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
  concept: pulling-complexity-down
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
  concept: pulling-complexity-down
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
  concept: pulling-complexity-down
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Every caller has the same ten lines. What should happen to those lines?"
  reference_answer: "Move them inside the module"
  options:
  - text: "Move them inside the module"
    correct: true
  - text: "Copy them again"
    note: "Another copy adds a place."
  difficulty: 2
- key: elsewhere
  concept: pulling-complexity-down
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new module hides the error rules. How many callers still have those rules?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: pulling-complexity-down
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The same code appears in many callers. What do you look for first?"
  reference_answer: "Whether it can move inside a module"
  options:
  - text: "Whether it can move inside a module"
    correct: true
  - text: "Whether the lines are correct"
    note: "Correct lines can still be in the wrong place."
  difficulty: 2
- key: recall
  concept: pulling-complexity-down
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Pull complexity into the module so callers see less."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Pulling complexity down {#prediction}
<!-- locator: Pulling complexity down -->
<!-- concept: pulling-complexity-down -->
<!-- short -->

An AI says complexity should stay where it was found. What is the move?

### Try it
An AI says complexity should stay where it was found. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: pulling-complexity-down -->
<!-- short -->

Pull complexity into the module so callers see less of it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: pulling-complexity-down -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
One place inside is easier to change than many callers.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Pulling complexity down {#read}
<!-- locator: Full text -->

**An AI says complexity should stay where it was found. What is the move?** Pull complexity into the module so callers see less of it.

1. Name the complexity callers currently see
2. Move that complexity inside the module
3. Give callers a simpler call
4. Check that callers no longer see the complexity

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can this complexity move inside?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
