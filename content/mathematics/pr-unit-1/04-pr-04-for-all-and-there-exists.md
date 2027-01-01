---
slug: pr-04-for-all-and-there-exists
title: For all and there exists
objectives:
- What does for all actually claim?
- What does there exists actually claim?
concepts:
- quantifiers
exercises:
- key: trace
  concept: quantifiers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the quantifier
  - Find one case
  - Match the case to the claim
  reference_answer: Read the quantifier → Find one case → Match the case to the claim
  difficulty: 2
- key: measure
  concept: quantifiers
  kind: check
  dimension: application
  format: numeric
  prompt: "Every student passed, and one failed. Does for-all hold? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "One failure ends for-all."
  difficulty: 2
- key: repair
  concept: quantifiers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "One failure ends for-all"
  difficulty: 2
  format: fix
  lines:
  - "One failure does not touch for-all"
  - "One failure ends for-all"
  - The rule still needs a check
  wrong: 0
  fix: "One failure ends for-all"
  decoys:
  - "One example ends there-exists"
  replies:
  - piece: "One example ends there-exists"
    note: "An AI says one failure does not touch a for-all. Which step fails?"
- key: decision
  concept: quantifiers
  kind: check
  dimension: application
  prompt: "What proves there-exists?"
  reference_answer: "one example"
  difficulty: 2
  format: blanks
  text: "The answer is {{one example}}."
  decoys:
  - "every example"
  replies:
  - piece: "every example"
    note: "An AI says one failure does not touch a for-all. Which step fails?"
- key: new-case
  concept: quantifiers
  kind: check
  dimension: application
  format: numeric
  prompt: "There exists a student who scored 100. You found one. Does it hold? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One example proves there-exists."
  difficulty: 2
- key: another-trace
  concept: quantifiers
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The report says every database has a backup. You find one with none. Which claim is dead?"
  reference_answer: "The for-all"
  difficulty: 2
  options:
  - text: "The for-all"
    correct: true
  - text: "The there-exists"
    note: "An AI says one failure does not touch a for-all. Which step fails?"
- key: another-measure
  concept: quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Every student passed, and one failed. Does for-all hold? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "One failure ends for-all."
  difficulty: 2
- key: another-repair
  concept: quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. There exists a student who scored 100. You found one. Does it hold? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One example proves there-exists."
  difficulty: 2
- key: another-decision
  concept: quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. There exists a student who scored 100. You found one. Does it hold? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One example proves there-exists."
  difficulty: 2
- key: another-new-case
  concept: quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "There exists a student who scored 100. You found one. Does it hold? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One example proves there-exists."
  difficulty: 2
- key: count
  concept: quantifiers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Every student passed, one failed. Does for-all hold? 0 for no."
  reference_answer: "One failure ends for-all."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: quantifiers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which quantifier dies on one failure?"
  reference_answer: "For-all needs every case."
  difficulty: 2
  format: choice
  options:
  - text: "For all"
    correct: true
  - text: "There exists"
    note: "For-all needs every case."
- key: elsewhere
  concept: quantifiers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. There exists a student who scored 100. You found one. Does it hold? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "One example proves there-exists."
  difficulty: 2
- key: first
  concept: quantifiers
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Someone claims a student scored 100. You find one. Does the claim hold? 1 for yes."
  reference_answer: "One example is enough for there-exists."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "One example is enough for there-exists."
- key: sequence
  concept: quantifiers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the quantifier
  - Find one case
  - Match the case to the claim
  reference_answer: Read the quantifier → Find one case → Match the case to the claim
  difficulty: 2
  stage: apply
---

## For all and there exists {#prediction}
<!-- locator: For all and there exists -->
<!-- concept: quantifiers -->
<!-- short -->

An AI says every student passed. You find one who failed. What does that do to the claim?

### Try it
An AI says every student passed. You find one who failed. What does that do to the claim?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: quantifiers -->
<!-- short -->

For all says every case. One failure ends it. There exists says at least one case. One example proves it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: quantifiers -->
<!-- short -->

**An AI says one failure does not touch a for-all. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
One counterexample ends a for-all. One example proves a there-exists.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which claim survives one failure?

## For all and there exists {#read}
<!-- locator: Full text -->

**An AI says every student passed. You find one who failed. What does that do to the claim?** For all says every case. One failure ends it. There exists says at least one case. One example proves it.

1. Read the quantifier
2. Find one case
3. Match the case to the claim

**Every student passed, and one failed. Does for-all hold? Answer 0 for no.** One failure ends for-all.

One counterexample ends a for-all. One example proves a there-exists.

**What proves there-exists?** one example

### Compare the outcomes
Every student passed. One failed. The for-all is dead. A there-exists would have survived.

**Watch for this mistake.** An AI says one failure does not touch a for-all. Which step fails?

**Think back.** Which claim survives one failure?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
