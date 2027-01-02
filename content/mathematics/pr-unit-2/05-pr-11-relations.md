---
slug: pr-11-relations
title: Relations and classes
objectives:
- When does a relation split a set into classes?
- Which property is missing?
concepts:
- equivalence-relations
exercises:
- key: trace
  concept: equivalence-relations
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Check reflexive
  - Check symmetric
  - Check transitive
  reference_answer: Check reflexive → Check symmetric → Check transitive
  difficulty: 2
- key: measure
  concept: equivalence-relations
  kind: check
  dimension: application
  format: numeric
  prompt: "Three students, same month, one class. How many classes is that?"
  answer: 1
  tolerance: 0
  reference_answer: "Same month means one class."
  difficulty: 2
- key: repair
  concept: equivalence-relations
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Equivalence classes do not overlap"
  difficulty: 2
  format: fix
  lines:
  - "Classes may overlap"
  - "Equivalence classes do not overlap"
  - The rule still needs a check
  wrong: 0
  fix: "Equivalence classes do not overlap"
  decoys:
  - "Reflexive is optional"
  replies:
  - piece: "Reflexive is optional"
    note: "An AI allows overlapping classes. Which step fails?"
- key: decision
  concept: equivalence-relations
  kind: check
  dimension: application
  prompt: "What splits the set?"
  reference_answer: "an equivalence relation"
  difficulty: 2
  format: blanks
  text: "The answer is {{an equivalence relation}}."
  decoys:
  - "any relation"
  replies:
  - piece: "any relation"
    note: "An AI allows overlapping classes. Which step fails?"
- key: new-case
  concept: equivalence-relations
  kind: check
  dimension: application
  format: numeric
  prompt: "Two months among four students. How many classes?"
  answer: 2
  tolerance: 0
  reference_answer: "One class per month."
  difficulty: 2
- key: another-trace
  concept: equivalence-relations
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Same-month groups students. Ana relates to Ben, Ben to Cai, Ana not to Cai. Which property fails?"
  reference_answer: "Transitive"
  difficulty: 2
  options:
  - text: "Transitive"
    correct: true
  - text: "Reflexive"
    note: "An AI allows overlapping classes. Which step fails?"
- key: another-measure
  concept: equivalence-relations
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three students, same month, one class. How many classes is that?"
  answer: 1
  tolerance: 0
  reference_answer: "Same month means one class."
  difficulty: 2
- key: another-repair
  concept: equivalence-relations
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two months among four students. How many classes?"
  answer: 2
  tolerance: 0
  reference_answer: "One class per month."
  difficulty: 2
- key: another-decision
  concept: equivalence-relations
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two months among four students. How many classes?"
  answer: 2
  tolerance: 0
  reference_answer: "One class per month."
  difficulty: 2
- key: another-new-case
  concept: equivalence-relations
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two months among four students. How many classes?"
  answer: 2
  tolerance: 0
  reference_answer: "One class per month."
  difficulty: 2
- key: count
  concept: equivalence-relations
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Three students, same month. How many classes?"
  reference_answer: "Same month means one class."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: equivalence-relations
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which relation splits cleanly?"
  reference_answer: "Equivalence classes do not overlap."
  difficulty: 2
  format: choice
  options:
  - text: "Equivalence"
    correct: true
  - text: "A relation that overlaps"
    note: "Equivalence classes do not overlap."
- key: elsewhere
  concept: equivalence-relations
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two months among four students. How many classes?"
  answer: 2
  tolerance: 0
  reference_answer: "One class per month."
  difficulty: 2
- key: first
  concept: equivalence-relations
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Files are grouped by size. Two sizes among five files. How many classes?"
  reference_answer: "One class per size."
  difficulty: 2
  format: choice
  options:
  - text: "2"
    correct: true
  - text: "5"
    note: "One class per size."
- key: sequence
  concept: equivalence-relations
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Check reflexive
  - Check symmetric
  - Check transitive
  reference_answer: Check reflexive → Check symmetric → Check transitive
  difficulty: 2
  stage: apply
---

## Relations and classes {#prediction}
<!-- locator: Relations and classes -->
<!-- concept: equivalence-relations -->
<!-- short -->

An AI groups students by same birthday month and says the groups may overlap. What property stops that?

### Try it
An AI groups students by same birthday month and says the groups may overlap. What property stops that?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: equivalence-relations -->
<!-- short -->

An equivalence relation is reflexive, symmetric and transitive. It splits the set into classes that do not overlap.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: equivalence-relations -->
<!-- short -->

**An AI allows overlapping classes. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Transitive plus symmetric forces the classes apart. Overlap would break one of them.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which property fails if Ana relates to Ben and Ben to Cai but Ana does not relate to Cai?

## Relations and classes {#read}
<!-- locator: Full text -->

**An AI groups students by same birthday month and says the groups may overlap. What property stops that?** An equivalence relation is reflexive, symmetric and transitive. It splits the set into classes that do not overlap.

1. Check reflexive
2. Check symmetric
3. Check transitive

**Three students, same month, one class. How many classes is that?** Same month means one class.

Transitive plus symmetric forces the classes apart. Overlap would break one of them.

**What splits the set?** an equivalence relation

### Compare the outcomes
Same month is an equivalence. The classes are the months, and they do not overlap.

**Watch for this mistake.** An AI allows overlapping classes. Which step fails?

**Think back.** Which property fails if Ana relates to Ben and Ben to Cai but Ana does not relate to Cai?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
