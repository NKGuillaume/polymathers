---
slug: dm-26-np-problems
title: 'NP: easy to check'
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
  prompt: Build the steps in order.
  items:
  - Name the check
  - Name the search
  - Keep the check
  reference_answer: Name the check then Name the search then Keep the check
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
  prompt: Find the faulty line and replace it.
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
    note: That is the claim that fails.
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
    note: That is the claim that fails.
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
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Name the check
  - Name the search
  - Keep the check
  reference_answer: Name the check then Name the search then Keep the check
  difficulty: 2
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
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Check the timetable you were given"
  difficulty: 2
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
    note: That is the claim that fails.
- key: another-decision
  concept: np-problems
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What do you keep?"
  reference_answer: "the check"
  difficulty: 2
  text: "The answer is {{the check}}."
  decoys:
  - "the search"
  replies:
  - piece: "the search"
    note: That is the claim that fails.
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
- key: first
  concept: np-problems
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. A proposed seating has no neighbor clash. Is that a check? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Verifying a proposal is a check."
  difficulty: 2
- key: reason
  concept: np-problems
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which work do you keep?"
  options:
  - text: "Checking a proposal"
    correct: true
  - text: "Searching for the best"
    note: That is the claim that fails.
  reference_answer: "Checking a proposal"
  difficulty: 2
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
- key: count
  concept: np-problems
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Checking one timetable for clashes is quick. Answer 1 if the check is the part to keep."
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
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
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## NP: easy to check {#prediction}
<!-- locator: NP: easy to check -->
<!-- concept: np-problems -->
<!-- short -->

An AI hands you a timetable for 300 students. Which part is quick to check: no clashes, or no shorter timetable?

### Try it
An AI hands you a timetable for 300 students. Which part is quick to check: no clashes, or no shorter timetable?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: np-problems -->
<!-- short -->

If an answer is easy to check but hard to find, hand over the finding and keep the checking. No student has two exams at once is a check. No shorter timetable exists is a search.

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
If an answer is easy to check but hard to find, hand over the finding and keep the checking. No student has two exams at once is a check. No shorter timetable exists is a search.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## NP: easy to check {#read}
<!-- locator: Full text -->

**An AI hands you a timetable for 300 students. Which part is quick to check: no clashes, or no shorter timetable?** If an answer is easy to check but hard to find, hand over the finding and keep the checking. No student has two exams at once is a check. No shorter timetable exists is a search.

An AI asks you to prove no shorter timetable exists. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
