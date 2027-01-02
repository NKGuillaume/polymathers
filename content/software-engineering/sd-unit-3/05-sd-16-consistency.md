---
slug: sd-16-consistency
title: Consistency
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- consistency
exercises:
- key: trace
  concept: consistency
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for naming a new method.
  items:
  - Find the existing name for this idea
  - Use that name
  - Change the old name only if it is wrong
  - Check that a reader can predict the next name
  reference_answer: Find the existing name for this idea → Use that name → Change the old name only if it is wrong → Check that a reader can predict the next name
  difficulty: 2
  decoys:
  - Invent a new name for the same idea
  replies:
  - piece: Invent a new name for the same idea
    note: Then the reader must learn two names.
- key: measure
  concept: consistency
  kind: check
  dimension: application
  format: numeric
  prompt: "The same idea has three names in one module. How many names should it have?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: repair
  concept: consistency
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Each place can choose its own name"
  - "Use the same name for the same idea"
  - The rule still needs a test
  wrong: 0
  fix: "Use the same name for the same idea"
  decoys:
  - "Rename everything to be unique"
  replies:
  - piece: "Rename everything to be unique"
    note: Unique names hide the sameness.
  reference_answer: "Use the same name for the same idea"
  difficulty: 2
- key: decision
  concept: consistency
  kind: check
  dimension: application
  format: blanks
  prompt: "What should two places call the same idea?"
  reference_answer: "the same name"
  difficulty: 2
  text: "Two places should use {{the same name}} for the same idea."
  decoys:
  - "different names"
  replies:
  - piece: "different names"
    note: Different names force the reader to translate.
- key: new-case
  concept: consistency
  kind: check
  dimension: application
  format: numeric
  prompt: "A second module uses one name for an idea. How many names must a reader learn?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-trace
  concept: consistency
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A reader cannot predict the next method's name. What is missing?"
  reference_answer: "Consistency"
  difficulty: 2
  options:
  - text: "Consistency"
    correct: true
  - text: "More comments"
    note: "Comments do not make the next name predictable."
- key: another-measure
  concept: consistency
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
  concept: consistency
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
  concept: consistency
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
  concept: consistency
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
  concept: consistency
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "The same concept has two names. What should change?"
  reference_answer: "Use one name"
  options:
  - text: "Use one name"
    correct: true
  - text: "Add a glossary"
    note: "A glossary does not fix the code."
  difficulty: 2
- key: elsewhere
  concept: consistency
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new module uses the existing name. How many new names does a reader learn?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: consistency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Code is hard to follow. What do you look for first?"
  reference_answer: "Whether the same idea has different names"
  options:
  - text: "Whether the same idea has different names"
    correct: true
  - text: "Whether there are comments"
    note: "Comments do not unify names."
  difficulty: 2
- key: recall
  concept: consistency
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Use the same name for the same idea."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Consistency {#prediction}
<!-- locator: Consistency -->
<!-- concept: consistency -->
<!-- short -->

An AI says each place can name things its own way. What is the move?

### Try it
An AI says each place can name things its own way. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: consistency -->
<!-- short -->

Use the same names and patterns so a reader can predict the next place.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: consistency -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A reader who knows one place can predict the next.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Consistency {#read}
<!-- locator: Full text -->

**An AI says each place can name things its own way. What is the move?** Use the same names and patterns so a reader can predict the next place.

1. Find the existing name for this idea
2. Use that name
3. Change the old name only if it is wrong
4. Check that a reader can predict the next name

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can a reader predict the next name?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
