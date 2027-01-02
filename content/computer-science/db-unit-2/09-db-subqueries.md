---
slug: db-subqueries
title: Subqueries
objectives:
- Split a question into an inner and an outer query
- Tell a subquery that gives one value from one that gives a list
concepts:
- db-subquery
exercises:
- key: inside-first
  concept: db-subquery
  kind: check
  dimension: application
  format: order
  items:
  - Read all the prices
  - Work out their average
  - Compare each price with it
  - Show the names of those above it
  decoys: []
  replies:
  - piece: Compare each price with it
    before: Work out their average
    note: Compare it with what? The average isn’t known yet.
  prompt: “Which products cost more than the average?” Put the steps in order.
  reference_answer: The inner question has to be answered before the outer one can use it.
  difficulty: 2
- key: inside-first-2
  concept: db-subquery
  kind: check
  dimension: application
  format: order
  items:
  - Find Kim’s row
  - Read Kim’s height
  - Compare each pupil with it
  - Show the names of the taller ones
  decoys: []
  replies:
  - piece: Compare each pupil with it
    before: Read Kim’s height
    note: Compare with what? You don’t know the height yet.
  prompt: “Which pupils are taller than Kim?” Put the steps in order.
  reference_answer: First the one number you need, then the comparison.
  difficulty: 2
  case_of: inside-first
- key: one-value-or-a-list
  concept: db-subquery
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT name
  - FROM learners
  - WHERE id = (
  - '  SELECT learner_id FROM done'
  - );
  solved:
  - 'Read the inner query alone. What does it give: one value, or several?'
  - One value can be compared with `=`, `<` or `>`. A list needs `IN`.
  - 'Smaller case: “is 3 equal to (1, 3)?” makes no sense. “Is 3 in (1, 3)?” does.'
  parts:
  - kind: line
    ask: Tap the line that can’t work with several rows.
    right: 3
    miss: Which line compares?
    isLog: true
    reply: '`=` wants one value on each side.'
  - kind: fix
    ask: Repair it.
    text: WHERE id {{IN}} (
    tiles:
    - t: = ALL
      note: Then the id would have to equal every value in the list at once.
    - t: '>'
      note: A learner isn’t greater than a list.
    reply: 'Now it asks: is this id somewhere in the list?'
  - kind: number
    ask: Ana finished 3 lessons this week, Ben 1, Cleo none. How many rows come back?
    right: 2
    slips:
    - t: 4
      note: That’s the number of finished lessons. `IN` only asks yes or no for each learner.
    - t: 3
      note: Cleo isn’t in the list.
    reply: Ana once, Ben once.
  prompt: You want the names of learners who finished a lesson this week. The table `done` has one row per finished
    lesson. PostgreSQL stops with “more than one row returned by a subquery”.
  reference_answer: A list needs `IN`, and `IN` never doubles a row.
  difficulty: 2
- key: one-value-or-a-list-2
  concept: db-subquery
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT title
  - FROM books
  - WHERE id = (
  - '  SELECT book_id FROM loans'
  - );
  solved:
  - 'Read the inner query alone. What does it give: one value, or several?'
  - One value can be compared with `=`, `<` or `>`. A list needs `IN`.
  - 'Smaller case: “is 3 equal to (1, 3)?” makes no sense. “Is 3 in (1, 3)?” does.'
  parts:
  - kind: line
    ask: Tap the line that can’t work with several rows.
    right: 3
    miss: Which line compares?
    isLog: true
    reply: '`=` wants one value on each side.'
  - kind: fix
    ask: Repair it.
    text: WHERE id {{IN}} (
    tiles:
    - t: <
      note: A book’s number isn’t smaller than a list.
    - t: = ALL
      note: Then the id would have to equal every value in the list at once.
    reply: 'Now it asks: is this id somewhere in the list?'
  - kind: number
    ask: In May, Dune was lent out twice, Emma 4 times, and Ulysses never. How many rows come back?
    right: 2
    slips:
    - t: 6
      note: That’s the number of loans. `IN` only asks yes or no for each book.
    - t: 3
      note: Nobody borrowed Ulysses.
    reply: Dune once, Emma once.
  prompt: You want the titles of books that were lent out in May. The table `loans` has one row per loan. PostgreSQL
    stops with “more than one row returned by a subquery”.
  reference_answer: A list needs `IN`, and `IN` never doubles a row.
  difficulty: 2
  case_of: one-value-or-a-list
- key: fill-in-the-inner-answer
  concept: db-subquery
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT name FROM products
  - WHERE price > (
  - '  SELECT AVG(price) FROM products'
  - );
  solved:
  - Cover the outer query. Work out the inner one alone.
  - Write its result where the brackets are, and read the whole query again.
  - 'Smaller case: 10, 20 and 60. The average is 30, so only 60 is above it.'
  parts:
  - kind: number
    ask: What does the inner query give?
    right: 70
    slips:
    - t: 60
      note: That’s the middle price. Add them up and divide by 3.
    - t: 210
      note: That’s the sum.
    reply: 210 ÷ 3 = 70.
  - kind: number
    ask: How many products come back?
    right: 1
    slips:
    - t: 2
      note: The chair costs 60, and that’s below 70.
    reply: Only the desk.
  - kind: choice
    ask: Tomorrow the desk costs 90. What do you have to change in the query?
    right:
    - Nothing
    wrong:
    - t: The 70, which is now too high
      note: There is no 70 in the query. Look again.
    - t: The name of the table
      note: It’s the same table with a new price.
    reply: The inner query runs again every time. Now it gives 60.
  prompt: 'Prices: lamp 30, chair 60, desk 120.'
  reference_answer: Inner result 70, so only the desk is above it.
  difficulty: 2
- key: fill-in-the-inner-answer-2
  concept: db-subquery
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT name FROM runners
  - WHERE minutes < (
  - '  SELECT AVG(minutes) FROM runners'
  - );
  solved:
  - Cover the outer query. Work out the inner one alone.
  - Write its result where the brackets are, and read the whole query again.
  - 'Smaller case: 10, 20 and 60. The average is 30, so only 60 is above it.'
  parts:
  - kind: number
    ask: What does the inner query give?
    right: 25
    slips:
    - t: 24
      note: That’s halfway between the two in the middle. Add up all four and divide by 4.
    - t: 100
      note: That’s the sum.
    reply: 100 ÷ 4 = 25.
  - kind: number
    ask: How many runners come back?
    right: 2
    slips:
    - t: 1
      note: Two runners are under 25.
    - t: 3
      note: Jon needs 26 minutes, and that’s over 25.
    reply: Ida and Lea.
  - kind: choice
    ask: Tomorrow a fifth runner is added. What do you have to change in the query?
    right:
    - Nothing
    wrong:
    - t: The 25
      note: There is no 25 in the query. Look again.
    - t: The number of runners
      note: The query doesn’t name it. `AVG` counts them itself.
    reply: The inner query runs again every time.
  prompt: 'Runners and their minutes: Ida 20, Jon 26, Kim 32, Lea 22.'
  reference_answer: Inner result 25. Ida and Lea are faster.
  difficulty: 2
  case_of: fill-in-the-inner-answer
- key: sub-recall-1
  concept: db-subquery
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: Inner first, then the outer query uses the answer.
  difficulty: 1
  text: The query in brackets is answered {{first}}. If it gives one value, you can compare with `>` or `=`. If
    it gives a list, you need {{IN}}. Its result is {{not stored}}, so it’s worked out again next time.
  decoys:
  - last
  - saved
  - AND
- key: sub-recall-2
  concept: db-subquery
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: 'Ages: 10, 20, 30, 40. How many rows does `WHERE age > (SELECT AVG(age) FROM people)` give?'
  reference_answer: The average is 25, so 30 and 40 are above it.
  difficulty: 1
  answer: 2
  tolerance: 0
  unit: rows
- key: sub-apply-1
  concept: db-subquery
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The prices are 30, 120 and 60. Fill the gaps to get the name of the most expensive product.
  reference_answer: The inner query gives 120. The outer one finds the product that costs exactly that.
  difficulty: 2
  code: true
  text: "SELECT name FROM products\nWHERE {{price}} = (\n  SELECT {{MAX}}(price)\n  {{FROM}} products\n);"
  decoys:
  - name
  - MIN
  - WHERE
- key: sub-apply-2
  concept: db-subquery
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should list the learners above the average. The database refuses it. Find the wrong line and repair
    it.
  reference_answer: '`WHERE` looks at one row at a time. The average needs a query of its own.'
  difficulty: 2
  code: true
  lines:
  - SELECT name
  - FROM learners
  - WHERE points > AVG(points)
  - ORDER BY name;
  wrong: 2
  fix: WHERE points > (SELECT AVG(points) FROM learners)
  decoys:
  - HAVING points > AVG(points)
  - WHERE AVG(points) < points
  replies:
  - piece: HAVING points > AVG(points)
    note: There are no groups here, and you want single learners.
  - piece: WHERE AVG(points) < points
    note: The same thing turned around. `WHERE` still can’t work out an average.
- key: sub-distinguish-1
  concept: db-subquery
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: Ana has 3 orders, Ben has 1, Cleo has none. You list names with `WHERE id IN (SELECT customer_id FROM
    orders)`. A colleague uses an inner join of customers and orders. How many **more** rows does the join give?
  reference_answer: '`IN` gives Ana and Ben once each: 2 rows. The join gives one row per order: 4 rows.'
  difficulty: 3
  answer: 2
  tolerance: 0
  unit: rows
- key: sub-transfer-1
  concept: db-subquery
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'You ask for customers who are **not** in the list of blocked numbers: `WHERE id NOT IN (SELECT id FROM
    blocked)`. One row in `blocked` has no id (NULL). The result is empty. Why?'
  reference_answer: For every customer, “not equal to NULL” is unknown, so nobody passes. Leave the blanks out of
    the inner list with `WHERE id IS NOT NULL`.
  difficulty: 3
  options:
  - text: The missing id could be anybody’s
    correct: true
  - text: '`NOT IN` only works with text'
    note: It works with numbers, too. What does a comparison with NULL give?
  - text: All customers are blocked
    note: Only a few are. One of the entries is blank.
---

## A question inside a question {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: db-subquery -->
<!-- short -->

<!-- figure: 1 -->

### The average moves
<!-- figure: 2 -->

### Typed in or asked for
<!-- figure: 3 -->

<!-- task: inside-first -->

<!-- task: fill-in-the-inner-answer -->

## One answer or many {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: db-subquery -->
<!-- short -->

### Three ids
<!-- figure: 4 -->

<!-- task: one-value-or-a-list -->

### Tell a friend
If you’d have to look something up before you can answer, that look-up is the inner query.

Next puzzle: you want every learner’s row **and** the average next to it. Can one query keep both?

## How a subquery works {#full-1}
<!-- locator: Full text -->

Some questions need an answer before they can be asked. “Who is above the average?” needs the average.

```sql
SELECT name
FROM learners
WHERE points > (
  SELECT AVG(points)
  FROM learners
);
```

The query in brackets runs first and gives one value. The outer query compares each row with it. Nothing is stored, so the next run works it out again with the new data.

If the inner query gives a list, use `IN`. It asks for each row: is this value somewhere in the list? So each row appears once at most, even if its value is in the list many times. A join would repeat it.

## Traps, and a way to keep it readable {#full-2}
<!-- locator: Full text -->

**`NOT IN` and missing values.** If the inner list contains a NULL, `NOT IN` is never true, and you get no rows. Leave the missing values out, or use `NOT EXISTS`.

**Too many brackets.** You can give a step a name first and then use it like a table:

```sql
WITH totals AS (
  SELECT city, SUM(points) AS n
  FROM learners
  GROUP BY city
)
SELECT city FROM totals
WHERE n > 100;
```

The name `totals` exists only inside this one query.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html) in the PostgreSQL manual: `IN`, `NOT IN` and `EXISTS`.
- [WITH Queries](https://www.postgresql.org/docs/current/queries-with.html) shows how to name the steps of a long query.
