---
slug: dm-26-np-problems
title: NP easy to check
objectives:
- Which part is quick to check?
- Which part is hard to find?
concepts:
- np-problems
exercises:
- key: trace
  concept: np-problems
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the check
  - Name the search
  - Keep the check
  reference_answer: Name the check → Name the search → Keep the check
  difficulty: 2
- key: measure
  concept: np-problems
  kind: check
  dimension: application
  format: numeric
  prompt: "Checking one timetable for clashes is quick. Answer 1 if the check is the part to keep."
  answer: 1
  tolerance: 0
  reference_answer: "Checking is cheap. Searching for the shortest is not."
  difficulty: 2
- key: repair
  concept: np-problems
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Check the timetable you were given"
  difficulty: 2
  format: fix
  lines:
  - "Prove no shorter timetable exists"
  - "Check the timetable you were given"
  - The rule still needs a check
  wrong: 0
  fix: "Check the timetable you were given"
  decoys:
  - "Trust the search"
  replies:
  - piece: "Trust the search"
    note: "An AI asks you to prove no shorter timetable exists. Which step fails?"
- key: decision
  concept: np-problems
  kind: check
  dimension: application
  prompt: "What do you keep?"
  reference_answer: "the check"
  difficulty: 2
  format: blanks
  text: "The answer is {{the check}}."
  decoys:
  - "the search"
  replies:
  - piece: "the search"
    note: "An AI asks you to prove no shorter timetable exists. Which step fails?"
- key: new-case
  concept: np-problems
  kind: check
  dimension: application
  format: numeric
  prompt: "A proposed seating has no neighbor clash. Is that a check? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Verifying a proposal is a check."
  difficulty: 2
- key: another-trace
  concept: np-problems
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A proposed seating has no linked pair together. Which part is the check you keep?"
  reference_answer: "Confirming the proposal has no clash"
  difficulty: 2
  options:
  - text: "Confirming the proposal has no clash"
    correct: true
  - text: "Proving no better seating exists"
    note: "An AI asks you to prove no shorter timetable exists. Which step fails?"
- key: another-measure
  concept: np-problems
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Checking one timetable for clashes is quick. Answer 1 if the check is the part to keep."
  answer: 1
  tolerance: 0
  reference_answer: "Checking is cheap. Searching for the shortest is not."
  difficulty: 2
- key: another-repair
  concept: np-problems
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A proposed seating has no neighbor clash. Is that a check? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Verifying a proposal is a check."
  difficulty: 2
- key: another-decision
  concept: np-problems
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A proposed seating has no neighbor clash. Is that a check? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Verifying a proposal is a check."
  difficulty: 2
- key: another-new-case
  concept: np-problems
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A proposed seating has no neighbor clash. Is that a check? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Verifying a proposal is a check."
  difficulty: 2
- key: count
  concept: np-problems
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Is checking a proposal the part to keep? 1 for yes."
  reference_answer: "Checking is cheap. Searching for the shortest is not."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: np-problems
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which work do you keep?"
  reference_answer: "Hand over the search. Keep the check."
  difficulty: 2
  format: choice
  options:
  - text: "Checking a proposal"
    correct: true
  - text: "Searching for the best"
    note: "Hand over the search. Keep the check."
- key: elsewhere
  concept: np-problems
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A proposed seating has no neighbor clash. Is that a check? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Verifying a proposal is a check."
  difficulty: 2
- key: first
  concept: np-problems
  kind: end_check
  stage: apply
  dimension: application
  prompt: "An AI offers an exam week. Which job stays with you?"
  reference_answer: "The clash check is cheap. The shortest-week search is not."
  difficulty: 2
  format: choice
  options:
  - text: "Confirm no student has two exams at once"
    correct: true
  - text: "Prove no shorter week exists"
    note: "The clash check is cheap. The shortest-week search is not."
- key: sequence
  concept: np-problems
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the check
  - Name the search
  - Keep the check
  reference_answer: Name the check → Name the search → Keep the check
  difficulty: 2
  stage: apply
---

## NP easy to check {#prediction}
<!-- locator: NP easy to check -->
<!-- concept: np-problems -->
<!-- short -->

An AI hands you a timetable for 300 students. Which part is quick to check: no clashes, or no shorter timetable?

### Try it
An AI hands you a timetable for 300 students. Which part is quick to check: no clashes, or no shorter timetable?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: np-problems -->
<!-- short -->

If an answer is easy to check but hard to find, hand over the finding and keep the checking.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: np-problems -->
<!-- short -->

**An AI asks you to prove no shorter timetable exists. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Keep the check. Proving no shorter timetable exists is the search.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you hand to an AI, and what would you keep?

## NP easy to check {#read}
<!-- locator: Full text -->

**An AI hands you a timetable for 300 students. Which part is quick to check: no clashes, or no shorter timetable?** If an answer is easy to check but hard to find, hand over the finding and keep the checking.

1. Name the check
2. Name the search
3. Keep the check

**Checking one timetable for clashes is quick. Answer 1 if the check is the part to keep.** Checking is cheap. Searching for the shortest is not.

Keep the check. Proving no shorter timetable exists is the search.

**What do you keep?** the check

### Compare the outcomes
No clashes is a check. No shorter timetable is a search. Keep the check.

**Watch for this mistake.** An AI asks you to prove no shorter timetable exists. Which step fails?

**Think back.** What would you hand to an AI, and what would you keep?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
