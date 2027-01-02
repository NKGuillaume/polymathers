---
slug: db-null
title: 'NULL: missing values'
objectives:
- Predict which rows a condition drops because a value is missing
- Choose between 0 and NULL when you store a fact
concepts:
- db-null
exercises:
- key: is-dev-in-it
  concept: db-null
  kind: check
  dimension: application
  format: sort
  groups:
    Dev is in it:
    - '`WHERE city IS NULL`'
    - '`WHERE city <> ''Oslo'' OR city IS NULL`'
    Dev is missing:
    - '`WHERE city <> ''Oslo''`'
    - '`WHERE city = NULL`'
    - '`WHERE city = ''Lagos''`'
  replies:
  - piece: '`WHERE city <> ''Oslo''`'
    note: Is Dev’s city different from Oslo? Nobody knows, so the row is dropped.
  - piece: '`WHERE city = NULL`'
    note: Even this is unknown. Only `IS NULL` asks “is it missing?”
  prompt: Ana is from Lagos, Ben is from Oslo, and Dev left the city blank. Is Dev in the result?
  reference_answer: Comparing with a missing value gives “unknown”, and `WHERE` keeps only what is true.
  difficulty: 2
- key: is-dev-in-it-2
  concept: db-null
  kind: check
  dimension: application
  format: sort
  groups:
    It’s in it:
    - '`WHERE returned IS NULL`'
    - '`WHERE title = ''Dune'' OR returned IS NULL`'
    It’s missing:
    - '`WHERE returned > ''2026-01-01''`'
    - '`WHERE returned <= ''2026-01-01''`'
    - '`WHERE returned <> NULL`'
  replies:
  - piece: '`WHERE returned <= ''2026-01-01''`'
    note: It isn’t after that date, but it isn’t before it either.
  - piece: '`WHERE returned <> NULL`'
    note: Any comparison with NULL is unknown. The test is `IS NOT NULL`.
  prompt: A book has no return date yet, so `returned` is NULL. Is the book in the result?
  reference_answer: 'Before or after a date: with no date, both are unknown.'
  difficulty: 2
  case_of: is-dev-in-it
- key: two-lists-that-miss-someone
  concept: db-null
  kind: check
  dimension: application
  format: steps
  code:
  - 'list 1: WHERE age < 30'
  - 'list 2: WHERE age >= 30'
  solved:
  - Add up the two lists and compare with the whole table.
  - Who fits neither condition?
  - 'Smaller case: 3 people aged 20, 40 and unknown. Under 30: 1. 30 or over: 1. One person is in neither list.'
  parts:
  - kind: number
    ask: How many learners are in neither list?
    right: 5
    slips:
    - t: 0
      note: 18 and 27 make 45, not 50.
    - t: 45
      note: That’s how many are in one of the lists.
    reply: 50 − 18 − 27 = 5.
  - kind: choice
    ask: Who are they?
    right:
    - Learners whose age is missing
    wrong:
    - t: Learners who are exactly 30
      note: '`>=` includes 30.'
    - t: Learners who share an age with somebody else
      note: '`WHERE` never removes doubles.'
    reply: For them, both conditions are unknown.
  - kind: fix
    ask: Write the condition for a third list that holds exactly these people.
    text: WHERE age {{IS NULL}}
    tiles:
    - t: = NULL
      note: Unknown for everyone, so the list stays empty.
    - t: = 0
      note: Nobody said they’re 0 years old.
    reply: Now the three lists add up to 50.
  prompt: A report splits 50 learners by age into two lists. The first has 18 people, the second 27.
  reference_answer: 18 + 27 + 5 = 50. The 5 have no age.
  difficulty: 2
- key: two-lists-that-miss-someone-2
  concept: db-null
  kind: check
  dimension: application
  format: steps
  code:
  - 'good: WHERE stars >= 4'
  - 'bad:  WHERE stars < 4'
  solved:
  - Add up the two lists and compare with the whole table.
  - Who fits neither condition?
  - 'Smaller case: 3 people aged 20, 40 and unknown. Under 30: 1. 30 or over: 1. One person is in neither list.'
  parts:
  - kind: number
    ask: How many orders are in neither list?
    right: 45
    slips:
    - t: 0
      note: 120 and 35 make 155, not 200.
    - t: 155
      note: That’s how many are in one of the lists.
    reply: 200 − 120 − 35 = 45.
  - kind: choice
    ask: Which orders are they?
    right:
    - Orders nobody has rated
    wrong:
    - t: Orders with exactly 4 stars
      note: '`>=` includes 4.'
    - t: Orders that were rated twice
      note: Each order has one rating column.
    reply: No rating, so both conditions are unknown.
  - kind: fix
    ask: The shop wants the unrated orders in the “bad” list, too. Complete the condition.
    text: WHERE stars < 4 OR stars {{IS NULL}}
    tiles:
    - t: = NULL
      note: Unknown for every order, so nothing is added.
    - t: < 0
      note: No order has fewer than 0 stars.
    reply: 35 + 45 = 80 orders.
  prompt: A shop splits 200 orders by rating into two lists. “Good” has 120 orders, “bad” has 35.
  reference_answer: 120 + 35 + 45 = 200. The 45 have no rating.
  difficulty: 2
  case_of: two-lists-that-miss-someone
- key: what-gets-counted
  concept: db-null
  kind: check
  dimension: application
  format: steps
  solved:
  - '`COUNT(*)` counts rows. `COUNT(points)` counts rows where points isn’t missing.'
  - An average leaves missing values out. It doesn’t treat them as 0.
  - 'Smaller case: 10 and NULL. Two rows, one known value, average 10.'
  parts:
  - kind: number
    ask: What does `COUNT(*)` give?
    right: 4
    slips:
    - t: 3
      note: That’s `COUNT(points)`. The star counts rows, whatever is in them.
    reply: Four rows.
  - kind: number
    ask: What does `COUNT(points)` give?
    right: 3
    slips:
    - t: 4
      note: One of the values is missing.
    - t: 60
      note: That’s the sum. Count the values.
    reply: Three known values.
  - kind: number
    ask: What does `AVG(points)` give?
    right: 20
    slips:
    - t: 15
      note: That divides by 4, as if the missing value were 0.
    reply: 60 ÷ 3 = 20.
  prompt: The column `points` holds 10, 20, NULL and 30.
  reference_answer: 'Rows: 4. Known values: 3. Their average: 20.'
  difficulty: 2
- key: what-gets-counted-2
  concept: db-null
  kind: check
  dimension: application
  format: steps
  solved:
  - '`COUNT(*)` counts rows. `COUNT(points)` counts rows where points isn’t missing.'
  - An average leaves missing values out. It doesn’t treat them as 0.
  - 'Smaller case: 10 and NULL. Two rows, one known value, average 10.'
  parts:
  - kind: number
    ask: What does `COUNT(*)` give?
    right: 5
    slips:
    - t: 3
      note: That’s `COUNT(hours)`. The star counts rows.
    reply: Five rows.
  - kind: number
    ask: What does `COUNT(hours)` give?
    right: 3
    slips:
    - t: 5
      note: Two answers are missing.
    - t: 21
      note: That’s the sum.
    reply: Three known values.
  - kind: number
    ask: What does `AVG(hours)` give?
    right: 7
    slips:
    - t: 4.2
      note: That divides by 5, as if two people never slept.
    reply: 21 ÷ 3 = 7.
  prompt: Five people were asked how many hours they sleep. The column `hours` holds 6, NULL, 8, NULL and 7.
  reference_answer: 'Rows: 5. Known values: 3. Their average: 7.'
  difficulty: 2
  case_of: what-gets-counted
- key: null-recall-1
  concept: db-null
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A colleague writes `WHERE phone = NULL` and gets no rows. Finish your explanation.
  reference_answer: Unknown isn’t true, so every row is dropped.
  difficulty: 1
  text: A comparison with a missing value is neither true nor false, but {{unknown}}. `WHERE` keeps only rows where
    the condition is {{true}}. To find missing values, write {{IS NULL}}.
  decoys:
  - 'false'
  - zero
  - = 0
- key: null-recall-2
  concept: db-null
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A column holds 4, NULL, 8 and NULL. What does `AVG` of this column give?
  reference_answer: 12 ÷ 2 = 6. The two missing values don’t count.
  difficulty: 1
  answer: 6
  tolerance: 0
- key: null-apply-1
  concept: db-null
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A gym has 80 members. 30 chose yoga, 38 chose another course, and 12 haven’t chosen. How many rows does
    `WHERE course <> 'yoga'` return?
  reference_answer: For the 12 without a course, the comparison is unknown.
  difficulty: 2
  answer: 38
  tolerance: 0
  unit: rows
- key: null-apply-2
  concept: db-null
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A teacher wants everybody who hasn’t passed, and that includes pupils without a grade yet. They are missing
    from the list. Repair the line. (1 to 4 is a pass, 5 isn’t.)
  reference_answer: A missing grade has to be asked for with `IS NULL`.
  difficulty: 2
  code: true
  lines:
  - SELECT name
  - FROM pupils
  - WHERE grade = 5
  - ORDER BY name;
  wrong: 2
  fix: WHERE grade = 5 OR grade IS NULL
  decoys:
  - WHERE grade = 5 OR grade = NULL
  - WHERE grade = 5 AND grade IS NULL
  replies:
  - piece: WHERE grade = 5 OR grade = NULL
    note: '`= NULL` is unknown for everybody, so nobody is added.'
  - piece: WHERE grade = 5 AND grade IS NULL
    note: No grade can be 5 and missing at once.
- key: null-distinguish-1
  concept: db-null
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop’s table has number columns. What should be stored in each case?
  reference_answer: 0 is a known amount. NULL says that nobody knows the amount.
  difficulty: 3
  groups:
    'NULL':
    - Nobody has counted the stock yet
    - The price is still being decided
    '0':
    - The shelf was counted and is empty
    - The sample is given away free
  replies:
  - piece: The shelf was counted and is empty
    note: Somebody looked, and the answer is none. That’s knowledge.
  - piece: The price is still being decided
    note: 0 would say that it’s free.
- key: null-transfer-1
  concept: db-null
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A city reports: “Average damage per storm: 2 million.” Out of 10 storms, 6 have no damage figure yet.
    What should the report say next to the average?'
  reference_answer: An average silently skips what’s missing. So say how many values it rests on.
  difficulty: 3
  options:
  - text: It rests on 4 of 10 storms
    correct: true
  - text: The true average is 0.8 million, counting the others as 0
    note: Not reported isn’t the same as no damage.
  - text: Nothing, since an average covers all the storms in the table
    note: It covers only the ones with a figure. Here that’s fewer than half.
---

## The learner who is nowhere {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: db-null -->
<!-- short -->

<!-- figure: 1 -->

### Ask about Dev
<!-- figure: 2 -->

### Neither yes nor no
<!-- figure: 3 -->

<!-- task: is-dev-in-it -->

<!-- task: two-lists-that-miss-someone -->

## Nothing, or not known? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: db-null -->
<!-- short -->

### Before the first test
<!-- figure: 4 -->

<!-- task: what-gets-counted -->

### Tell a friend
Missing isn’t zero, and it isn’t “different” either. If a list looks too short, look for the blanks.

Next puzzle: a table of orders holds only a customer’s number. How do you get the **name** next to it?

## True, false and unknown {#full-1}
<!-- locator: Full text -->

In a database, a field without a value is **NULL**. It means: not known, or not there.

A comparison with NULL is never true. `city = 'Oslo'` is unknown for a learner without a city, and so is `city <> 'Oslo'`. Even `NULL = NULL` is unknown, because two missing values may be different. `WHERE` keeps only the rows for which its condition is true, so unknown rows drop out without any message.

```sql
SELECT name
FROM learners
WHERE city <> 'Oslo'
   OR city IS NULL;
```

This finds everybody who isn’t known to live in Oslo.

When two lists should cover everybody, count them. If they don’t add up to the whole table, the rest has a NULL.

## Counting and averages {#full-2}
<!-- locator: Full text -->

`COUNT(*)` counts rows. `COUNT(city)` counts the rows where a city is stored. `SUM`, `AVG`, `MIN` and `MAX` skip missing values.

So an average can rest on far fewer rows than you think. Show `COUNT(points)` next to `AVG(points)`, and readers can judge it.

If you want a stand-in for a missing value, `COALESCE(nickname, name)` returns the first of its values that isn’t NULL.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Comparison Functions and Operators](https://www.postgresql.org/docs/current/functions-comparison.html) in the PostgreSQL manual: what NULL does in a comparison.
- [NULL Handling in SQLite](https://www.sqlite.org/nulls.html) compares several databases.
