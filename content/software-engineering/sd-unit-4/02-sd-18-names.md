---
slug: sd-18-names
title: Names
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- names
exercises:
- key: trace
  concept: names
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for naming a variable.
  items:
  - Name what the value represents
  - Use a word a reader would use for that thing
  - Add detail only if two things would otherwise share a name
  - Check that a reader can predict the use from the name
  reference_answer: Name what the value represents → Use a word a reader would use for that thing → Add detail only if two things would otherwise share a name → Check that a reader can predict the use from the name
  difficulty: 2
  decoys:
  - Use a single letter for a domain thing
  replies:
  - piece: Use a single letter for a domain thing
    note: A letter forces the reader into the implementation.
- key: measure
  concept: names
  kind: check
  dimension: application
  format: numeric
  prompt: "A variable named d holds a delivery date. How many readers can tell that from the name alone?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: names
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Short names are always clearer"
  - "A name should say what the thing is"
  - The rule still needs a test
  wrong: 0
  fix: "A name should say what the thing is"
  decoys:
  - "Use abbreviations to save space"
  replies:
  - piece: "Use abbreviations to save space"
    note: Abbreviations hide the meaning.
  reference_answer: "A name should say what the thing is"
  difficulty: 2
- key: decision
  concept: names
  kind: check
  dimension: application
  format: blanks
  prompt: "What should a name tell the reader?"
  reference_answer: "what the thing is"
  difficulty: 2
  text: "A name should say {{what the thing is}}."
  decoys:
  - "how it is stored"
  replies:
  - piece: "how it is stored"
    note: Storage is the implementation.
- key: new-case
  concept: names
  kind: check
  dimension: application
  format: numeric
  prompt: "A second variable is named deliveryDate. How many readers need the code to know what it holds?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: names
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A method is named process. What is missing?"
  reference_answer: "What it processes"
  difficulty: 2
  options:
  - text: "What it processes"
    correct: true
  - text: "Nothing"
    note: "Process does not say what happens."
- key: another-measure
  concept: names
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
  concept: names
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
  concept: names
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
  concept: names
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
  concept: names
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A reader must open the method to know what it does. What is weak?"
  reference_answer: "The name"
  options:
  - text: "The name"
    correct: true
  - text: "The length"
    note: "Length is not meaning."
  difficulty: 2
- key: elsewhere
  concept: names
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new method is named calculateTax. How many readers need the body to know its job?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: names
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A name is unclear. What do you look for first?"
  reference_answer: "Whether it says what the thing is"
  options:
  - text: "Whether it says what the thing is"
    correct: true
  - text: "Whether it is short"
    note: "Short is not clear."
  difficulty: 2
- key: recall
  concept: names
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A name should say what the thing is."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Names {#prediction}
<!-- locator: Names -->
<!-- concept: names -->
<!-- short -->

An AI says a short name is always clearer. What is the move?

### Try it
An AI says a short name is always clearer. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: names -->
<!-- short -->

A name should say what the thing is, precisely enough that a reader does not need the implementation.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: names -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A precise name lets the reader skip the implementation.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Names {#read}
<!-- locator: Full text -->

**An AI says a short name is always clearer. What is the move?** A name should say what the thing is, precisely enough that a reader does not need the implementation.

1. Name what the value represents
2. Use a word a reader would use for that thing
3. Add detail only if two things would otherwise share a name
4. Check that a reader can predict the use from the name

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Can a reader predict the use from this name?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
