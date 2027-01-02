---
slug: sd-03-information-hiding
title: Information hiding
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- information-hiding
exercises:
- key: trace
  concept: information-hiding
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for hiding a storage decision.
  items:
  - Name the decision callers do not need
  - Move the decision inside the module
  - Give callers only the result they need
  - Check that a storage change does not touch callers
  reference_answer: Name the decision callers do not need → Move the decision inside the module → Give callers only the result they need → Check that a storage change does not touch callers
  difficulty: 2
  decoys:
  - Expose the storage format to callers
  replies:
  - piece: Expose the storage format to callers
    note: Then a format change touches every caller.
- key: measure
  concept: information-hiding
  kind: check
  dimension: application
  format: numeric
  prompt: "The storage format is hidden. How many callers must change if the format changes?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: information-hiding
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Callers should know the storage format"
  - "Hide the decision so a change stays inside the module"
  - The rule still needs a test
  wrong: 0
  fix: "Hide the decision so a change stays inside the module"
  decoys:
  - "Document the format for every caller"
  replies:
  - piece: "Document the format for every caller"
    note: Documentation does not stop the change from spreading.
  reference_answer: "Hide the decision so a change stays inside the module"
  difficulty: 2
- key: decision
  concept: information-hiding
  kind: check
  dimension: application
  format: blanks
  prompt: "Where should the storage decision live?"
  reference_answer: "inside the module"
  difficulty: 2
  text: "The storage decision lives {{inside the module}}."
  decoys:
  - "in every caller"
  replies:
  - piece: "in every caller"
    note: Then every caller must change.
- key: new-case
  concept: information-hiding
  kind: check
  dimension: application
  format: numeric
  prompt: "A second decision is exposed to four callers. How many callers must change if it changes?"
  answer: 4
  tolerance: 0
  reference_answer: "Four."
  difficulty: 2
- key: another-trace
  concept: information-hiding
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A format change required edits in three callers. What was exposed?"
  reference_answer: "The storage decision"
  difficulty: 2
  options:
  - text: "The storage decision"
    correct: true
  - text: "The module name"
    note: "The name is not the decision."
- key: another-measure
  concept: information-hiding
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
  concept: information-hiding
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
  concept: information-hiding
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
  concept: information-hiding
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
  concept: information-hiding
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Callers broke when the module changed its inside. What was missing?"
  reference_answer: "Information hiding"
  options:
  - text: "Information hiding"
    correct: true
  - text: "More comments"
    note: "Comments do not hide the decision."
  difficulty: 2
- key: elsewhere
  concept: information-hiding
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new module hides its format. How many callers change when the format changes?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A change spread to callers. What do you look for first?"
  reference_answer: "What decision the callers could see"
  options:
  - text: "What decision the callers could see"
    correct: true
  - text: "The module's line count"
    note: "Lines are not the leak."
  difficulty: 2
- key: recall
  concept: information-hiding
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Hide the decision so a change stays inside the module."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Information hiding {#prediction}
<!-- locator: Information hiding -->
<!-- concept: information-hiding -->
<!-- short -->

An AI says callers should see how the module works. What is the move?

### Try it
An AI says callers should see how the module works. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: information-hiding -->
<!-- short -->

Hide the decision so a change stays inside the module.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: information-hiding -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
If callers cannot see the decision, they cannot depend on it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Information hiding {#read}
<!-- locator: Full text -->

**An AI says callers should see how the module works. What is the move?** Hide the decision so a change stays inside the module.

1. Name the decision callers do not need
2. Move the decision inside the module
3. Give callers only the result they need
4. Check that a storage change does not touch callers

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can a caller see this decision?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
