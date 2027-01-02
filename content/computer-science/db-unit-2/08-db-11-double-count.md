---
slug: db-11-double-count
title: Joins that count rows twice
objectives:
- When does a join multiply rows?
- What does a count after that count?
concepts:
- db-double
exercises:
- key: trace
  concept: db-double
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Join
  - Notice one side matched many
  - Count distinct, or count before
  reference_answer: Join → Notice one side matched many → Count distinct, or count before
  difficulty: 2
- key: measure
  concept: db-double
  kind: check
  dimension: application
  format: numeric
  prompt: "One learner, three lessons. Rows after the join?"
  answer: 3
  tolerance: 0
  reference_answer: "Three."
  difficulty: 2
- key: repair
  concept: db-double
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A join can multiply rows"
  difficulty: 2
  format: fix
  lines:
  - "Count after the join"
  - "A join can multiply rows"
  - The rule still needs a check
  wrong: 0
  fix: "A join can multiply rows"
  decoys:
  - "Count distinct"
  replies:
  - piece: "Count distinct"
    note: "An AI counts after the join. Which step fails?"
- key: decision
  concept: db-double
  kind: check
  dimension: application
  prompt: "What does a count after a multiplying join count?"
  reference_answer: "the joined rows"
  difficulty: 2
  format: blanks
  text: "The answer is {{the joined rows}}."
  decoys:
  - "the learners"
  replies:
  - piece: "the learners"
    note: "An AI counts after the join. Which step fails?"
- key: new-case
  concept: db-double
  kind: check
  dimension: application
  format: numeric
  prompt: "Two learners, one lesson each. Rows after the join?"
  answer: 2
  tolerance: 0
  reference_answer: "No multiply."
  difficulty: 2
- key: another-trace
  concept: db-double
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "After a join, some learners' points are counted twice. What matched many?"
  reference_answer: "More than one row per learner"
  difficulty: 2
  options:
  - text: "More than one row per learner"
    correct: true
  - text: "One row"
    note: "An AI counts after the join. Which step fails?"
- key: another-measure
  concept: db-double
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One learner, three lessons. Rows after the join?"
  answer: 3
  tolerance: 0
  reference_answer: "Three."
  difficulty: 2
- key: another-repair
  concept: db-double
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two learners, one lesson each. Rows after the join?"
  answer: 2
  tolerance: 0
  reference_answer: "No multiply."
  difficulty: 2
- key: another-decision
  concept: db-double
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two learners, one lesson each. Rows after the join?"
  answer: 2
  tolerance: 0
  reference_answer: "No multiply."
  difficulty: 2
- key: another-new-case
  concept: db-double
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two learners, one lesson each. Rows after the join?"
  answer: 2
  tolerance: 0
  reference_answer: "No multiply."
  difficulty: 2
- key: count
  concept: db-double
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Rows from one learner and three lessons?"
  reference_answer: "Three."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: db-double
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which count is safe?"
  reference_answer: "Joined rows can be many per learner."
  difficulty: 2
  format: choice
  options:
  - text: "Count distinct learners"
    correct: true
  - text: "Count the joined rows"
    note: "Joined rows can be many per learner."
- key: elsewhere
  concept: db-double
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two learners, one lesson each. Rows after the join?"
  answer: 2
  tolerance: 0
  reference_answer: "No multiply."
  difficulty: 2
- key: first
  concept: db-double
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A learner has two enrollments. A count of the join counts them how many times?"
  reference_answer: "Two matches, two rows."
  difficulty: 2
  format: choice
  options:
  - text: "Twice"
    correct: true
  - text: "Once"
    note: "Two matches, two rows."
- key: sequence
  concept: db-double
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Join
  - Notice one side matched many
  - Count distinct, or count before
  reference_answer: Join → Notice one side matched many → Count distinct, or count before
  difficulty: 2
  stage: apply
---

## Joins that count rows twice {#prediction}
<!-- locator: Joins that count rows twice -->
<!-- concept: db-double -->
<!-- short -->

An AI counts rows after a join and says that is the number of learners. When is it too high?

### Try it
An AI counts rows after a join and says that is the number of learners. When is it too high?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-double -->
<!-- short -->

A join multiplies rows when one side matches many. Counting after that counts twice.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-double -->
<!-- short -->

**An AI counts after the join. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Many matches, many rows. Count before the join, or count distinct.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
One learner, three lessons. How many rows after the join?

## Joins that count rows twice {#read}
<!-- locator: Full text -->

**An AI counts rows after a join and says that is the number of learners. When is it too high?** A join multiplies rows when one side matches many. Counting after that counts twice.

1. Join
2. Notice one side matched many
3. Count distinct, or count before

**One learner, three lessons. Rows after the join?** Three.

Many matches, many rows. Count before the join, or count distinct.

**What does a count after a multiplying join count?** the joined rows

### Compare the outcomes
The count was of rows, not learners. The join made extra rows.

**Watch for this mistake.** An AI counts after the join. Which step fails?

**Think back.** One learner, three lessons. How many rows after the join?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
