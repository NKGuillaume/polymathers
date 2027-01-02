---
slug: ct-11-comparison
title: Missing comparisons
objectives:
- A club had 30 complaints and another had 12. Which has the higher complaint rate?
concepts:
- ct-comparison
exercises:
- key: ct-recall
  concept: ct-comparison
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “7 per 100 orders” belong?
  typed: false
  text: Choose {{Has a denominator}}.
  decoys:
  - Raw count
  reference_answer: “7 per 100 orders” belongs under “Has a denominator”. A count needs a denominator to become
    a rate. A change needs a baseline. To claim an intervention helped, compare with a similar group without it.
  difficulty: 2
- key: ct-apply
  concept: ct-comparison
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “12 missing parcels”.
  typed: false
  text: Choose {{Raw count}}.
  decoys:
  - Has a denominator
  reference_answer: “12 missing parcels” belongs under “Raw count”. A count needs a denominator to become a rate.
    A change needs a baseline. To claim an intervention helped, compare with a similar group without it.
  difficulty: 1
- key: ct-groups
  concept: ct-comparison
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Has a denominator:
    - 3 in 10 visitors
    Raw count:
    - 30 late trips
  reference_answer: “3 in 10 visitors” belongs under “Has a denominator”. “30 late trips” belongs under “Raw count”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-comparison
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - A class gained 5 points after tutoring. A comparable untreated class gained 4.
  - Tutoring added all five.
  wrong: 1
  fix: The gains differ by one.
  decoys:
  - Tutoring added nine.
  replies:
  - piece: Tutoring added nine.
    note: Subtract the comparison gain. Even that difference may reflect other factors.
  reference_answer: Subtract the comparison gain. Even that difference may reflect other factors.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-comparison
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Team A recorded eight mistakes.
  - Its error rate exceeds team B’s.
  - Team B recorded four mistakes.
  wrong: 1
  fix: Compare the number of attempts too.
  decoys:
  - Team A is twice as error-prone.
  reference_answer: Eight mistakes in a thousand attempts would be a lower rate than four in ten.
  replies:
  - piece: Team A is twice as error-prone.
    note: Eight mistakes in a thousand attempts would be a lower rate than four in ten.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-comparison
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Route A has the higher cancellation rate.
  - A lost six trips and B lost four.
  wrong: 0
  fix: Compare scheduled trip counts.
  decoys:
  - A must be less reliable.
  reference_answer: Six cancellations out of 600 would beat four out of ten.
  replies:
  - piece: A must be less reliable.
    note: Six cancellations out of 600 would beat four out of ten.
  stage: apply
- key: ct-contrast
  concept: ct-comparison
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A team fixed 60 bugs this month and 30 last month. What measures the fraction fixed?
  options:
  - text: Bugs eligible for repair each month
    correct: true
  - text: Number of meetings
    note: The pool of available bugs supplies the denominator.
  reference_answer: The pool of available bugs supplies the denominator.
  difficulty: 3
- key: ct-transfer
  concept: ct-comparison
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Two ads get 80 and 100 clicks on 400 and 1000 views respectively. Which converts views to clicks better?
  options:
  - text: The first
    correct: true
  - text: The second
    note: 20% exceeds 10% even though the second has more clicks.
  reference_answer: 20% exceeds 10% even though the second has more clicks.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-comparison -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Missing comparisons {#idea}
<!-- locator: Rule -->
<!-- short -->

A count needs a denominator to become a rate. A change needs a baseline. To claim an intervention helped, compare with a similar group without it.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Subtract the comparison gain. Even that difference may reflect other factors.

## Missing comparisons {#read}
<!-- locator: Full text -->

**A club had 30 complaints and another had 12. Which has the higher complaint rate?** Need membership counts.

A count needs a denominator to become a rate. A change needs a baseline. To claim an intervention helped, compare with a similar group without it.

- 30 of 300 → One in ten → 10%
- 12 of 60 → One in five → 20%
- Compare rates → Smaller count → Higher rate

**What can we conclude?** A class gained 5 points after tutoring. A comparable untreated class gained 4. The gains differ by one. Subtract the comparison gain. Even that difference may reflect other factors.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fallacies](https://plato.stanford.edu/entries/fallacies/)
