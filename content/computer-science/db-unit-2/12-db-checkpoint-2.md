---
slug: db-checkpoint-2
title: "Checkpoint: A sports league"
objectives:
- Can you use the unit without the lesson name?
concepts:
- db-sql
- db-inner
- db-left
- db-group
- db-double
- db-window
- db-query-clauses
- db-null
- db-having
- db-subquery
exercises:
- key: field-01
  concept: db-sql
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A standings page should show only the roster of the home side. What does the WHERE clause have to name?"
  options:
  - text: "The team"
    correct: true
  - text: "The whole table"
    note: "The filter is the cut."
  reference_answer: "The team"
  difficulty: 2
- key: field-02
  concept: db-inner
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An unattached athlete has no club id. Does an inner join to clubs keep that athlete?"
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "No match, no row."
  reference_answer: "No"
  difficulty: 2
- key: field-03
  concept: db-left
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The report must list every athlete, even those with a blank club. Which join keeps them?"
  options:
  - text: "Left, with players on the left"
    correct: true
  - text: "Inner"
    note: "Left keeps every left row."
  reference_answer: "Left, with players on the left"
  difficulty: 2
- key: field-04
  concept: db-group
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You have one row per athlete and want a total per club. What collapses the athlete rows?"
  options:
  - text: "Grouping by team"
    correct: true
  - text: "A filter"
    note: "Grouping collapses."
  reference_answer: "Grouping by team"
  difficulty: 2
- key: field-05
  concept: db-double
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A player has two enrollments and a count of the join says 2. What was counted?"
  options:
  - text: "Joined rows"
    correct: true
  - text: "Distinct players"
    note: "A join can multiply."
  reference_answer: "Joined rows"
  difficulty: 2
- key: field-06
  concept: db-window
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You want every athlete's own row and a rank beside it. What computes the rank without collapsing?"
  options:
  - text: "A window"
    correct: true
  - text: "A group"
    note: "A window does not collapse."
  reference_answer: "A window"
  difficulty: 2
- key: field-07
  concept: db-query-clauses
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: The league’s page needs the three sides with the most goals in group B. Build it. One line isn’t needed.
  reference_answer: Filter the group, sort, then cut.
  difficulty: 2
  code: true
  items:
  - SELECT side, goals
  - FROM standings
  - WHERE pool = 'B'
  - ORDER BY goals DESC
  - LIMIT 3;
  decoys:
  - ORDER BY goals
  replies:
  - piece: ORDER BY goals
    note: Without `DESC`, the sides with the fewest goals come first.
- key: field-08
  concept: db-null
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 24 matches are on the schedule. 9 ended with a home win, 8 without one, and 7 haven’t been played, so
    their `winner` is NULL. How many rows come back for `winner <> 'home'`?
  reference_answer: For the 7 open matches the comparison is unknown.
  difficulty: 2
  answer: 8
  tolerance: 0
  unit: rows
- key: field-09
  concept: db-having
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Referees with more than five red cards in total should be listed. The statement is refused. Repair it.
  reference_answer: Totals exist only after the grouping.
  difficulty: 2
  code: true
  lines:
  - SELECT referee, SUM(red)
  - FROM matches
  - GROUP BY referee
  - WHERE SUM(red) > 5;
  wrong: 3
  fix: HAVING SUM(red) > 5;
  decoys:
  - HAVING red > 5;
  - ORDER BY SUM(red) > 5;
  replies:
  - piece: HAVING red > 5;
    note: One match rarely has that many. The total counts.
  - piece: ORDER BY SUM(red) > 5;
    note: That sorts and drops nobody.
- key: field-10
  concept: db-subquery
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Five strikers scored 2, 4, 6, 8 and 20 times. The coach lists those with `goals > (SELECT AVG(goals) FROM
    strikers)`. How many names appear?
  reference_answer: The average is 40 ÷ 5 = 8. Only 20 is above it, since 8 isn’t more than 8.
  difficulty: 2
  answer: 1
  tolerance: 0
---

## A sports league {#brief}
<!-- locator: A sports league -->
<!-- concept: db-sql -->
<!-- short -->

**A sports league**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
