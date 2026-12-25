---
slug: totals-and-groups
title: Totals and groups
objectives:
- Count and add up rows, and know what is skipped
- Tell when to filter with WHERE and when with HAVING
concepts:
- aggregate-functions
- group-by-having
exercises:
- key: aggregate-functions-recall-1
  concept: aggregate-functions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `COUNT(*)` count?
  options:
  - text: All the rows
    correct: true
  - text: All the columns
    note: The star does not stand for columns here.
  - text: All the rows with no NULL
    note: It counts every row, even one full of NULLs.
  reference_answer: 'For values that are not missing, count one column: `COUNT(city)`.'
  difficulty: 1
- key: aggregate-functions-recall-2
  concept: aggregate-functions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does `AVG(age)` treat a row with no age?
  options:
  - text: It leaves the row out
    correct: true
  - text: It takes the age as 0
    note: That would pull the average down for no reason.
  - text: It gives an error message
    note: Aggregates simply skip NULL.
  reference_answer: The sum is divided by the number of known values.
  difficulty: 1
- key: aggregate-functions-apply-1
  concept: aggregate-functions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A column holds 10, 20, NULL and 30. What does `AVG` of this column give?
  answer: 20
  tolerance: 0
  reference_answer: 60 divided by the three known values. Dividing by 4 would treat the NULL as a zero.
  difficulty: 2
- key: group-by-having-recall-1
  concept: group-by-having
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A table has customers from 6 different cities, and each one has a city. How many rows does `GROUP BY city`
    give?
  options:
  - text: '6'
    correct: true
  - text: '1'
    note: One row is what you get from an aggregate without `GROUP BY`.
  - text: One per customer
    note: The customers of one city are put together into one row.
  reference_answer: One result row per group.
  difficulty: 1
- key: group-by-having-recall-2
  concept: group-by-having
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the difference between `WHERE` and `HAVING`?
  options:
  - text: '`WHERE` filters rows, `HAVING` filters groups'
    correct: true
  - text: '`WHERE` is for text, `HAVING` is for numbers'
    note: Both take any kind of condition.
  - text: '`WHERE` is the older name for `HAVING`'
    note: Both exist, and work at different moments.
  reference_answer: One acts before the grouping, the other after it.
  difficulty: 1
- key: group-by-having-apply-1
  concept: group-by-having
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You want the cities with more than 100 *adult* customers. Where do the two conditions go?
  options:
  - text: '`age >= 18` in `WHERE`, the count in `HAVING`'
    correct: true
  - text: the count in `WHERE`, `age >= 18` in `HAVING`
    note: The count does not exist until the groups are made.
  - text: both of the conditions go in `WHERE`
    note: '`WHERE COUNT(*) > 100` is an error.'
  reference_answer: The age belongs to a row, and the count to a group.
  difficulty: 2
- key: group-by-having-connect-1
  concept: group-by-having
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A report lists the average order per city. Half of the orders have no amount yet (NULL). What do you add
    so that readers can judge the figures?
  options:
  - text: '`COUNT(amount)` for each city'
    correct: true
  - text: '`COUNT(*)` for the whole table'
    note: This counts orders without an amount too, and says nothing about each city.
  - text: '`HAVING AVG(amount) > 0`'
    note: This drops cities. It does not show how solid a figure is.
  reference_answer: It shows how many known amounts each average rests on.
  difficulty: 3
- key: aggregate-functions-do-1
  concept: aggregate-functions
  kind: check
  dimension: application
  format: blanks
  prompt: The table `products` holds the prices 30, 120 and 60. Fill the gaps so that the query gives 3, 210 and
    120.
  code: true
  text: |-
    SELECT {{COUNT}}(*), {{SUM}}(price), {{MAX}}(price)
    FROM products;
  decoys:
  - AVG
  - MIN
  - ADD
  reference_answer: How many rows, all prices added up, and the largest price.
  difficulty: 2
- key: aggregate-functions-do-2
  concept: aggregate-functions
  kind: check
  dimension: application
  format: sort
  prompt: A column `score` holds 5, NULL and 7. What does each expression give?
  groups:
    '3':
    - '`COUNT(*)`'
    '2':
    - '`COUNT(score)`'
    '12':
    - '`SUM(score)`'
  reference_answer: '`COUNT(*)` counts rows. The other two skip the missing value.'
  difficulty: 2
- key: aggregate-functions-solve-3
  concept: aggregate-functions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The table `customers` has 4 rows. Ana and Cleo live in Lagos, Ben in Oslo, and Dev has no city. The query
    should give the number of different cities, which is 2. Find the line to fix.
  code: true
  lines:
  - SELECT
  - COUNT(city)
  - FROM customers;
  wrong: 1
  fix: COUNT(DISTINCT city)
  decoys:
  - COUNT(*)
  - DISTINCT COUNT(city)
  reference_answer: '`COUNT(city)` counts Lagos twice, and gives 3. `DISTINCT` has to be inside the brackets, so
    that repeats are removed before the counting.'
  difficulty: 3
- key: group-by-having-do-1
  concept: group-by-having
  kind: check
  dimension: application
  format: order
  prompt: Put the lines in order to list the cities with at least two customers. Customers without a city are left
    out.
  code: true
  items:
  - SELECT city, COUNT(*)
  - FROM customers
  - WHERE city IS NOT NULL
  - GROUP BY city
  - HAVING COUNT(*) >= 2;
  reference_answer: First filter the rows, then make the groups, then filter the groups.
  difficulty: 2
- key: group-by-having-do-2
  concept: group-by-having
  kind: check
  dimension: application
  format: sort
  prompt: Does the condition belong in `WHERE` or in `HAVING`?
  groups:
    WHERE:
    - The customer is from Oslo
    - The order was made in 2024
    HAVING:
    - The city has more than 10 customers
    - The average order of the group is over 50
  reference_answer: Ask whether you can check it on a single row. If so, it is a `WHERE`.
  difficulty: 2
- key: group-by-having-solve-3
  concept: group-by-having
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should show each product that sold at least 3 pieces in total, but it stops with an error. Find the
    line to fix.
  code: true
  lines:
  - SELECT product_id, SUM(quantity)
  - FROM orders
  - GROUP BY product_id
  - WHERE SUM(quantity) >= 3
  - ORDER BY product_id;
  wrong: 3
  fix: HAVING SUM(quantity) >= 3
  decoys:
  - HAVING quantity >= 3
  - WHERE quantity >= 3
  reference_answer: A sum exists only after the grouping, so the filter has to be a `HAVING`. (`HAVING quantity`
    would look at a single order, not at the total.)
  difficulty: 3
- key: aggregate-functions-distinguish-1
  concept: aggregate-functions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A table `sales` has one row per sale. The column `pieces` holds 4, 1 and 5. What does each give?
  text: |-
    COUNT(pieces) gives {{3}}
    SUM(pieces) gives {{10}}
    MAX(pieces) gives {{5}}
  decoys:
  - '4'
  - '1'
  replies:
  - piece: '4'
    note: 4 is the value in the first row. No function here asks for the first row.
  - piece: '1'
    note: 1 is the smallest value, which `MIN` would give.
  reference_answer: '`COUNT` says how many values there are. `SUM` adds them, and `MAX` picks the largest one.'
  difficulty: 3
- key: aggregate-functions-transfer-1
  concept: aggregate-functions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: An app store shows one average rating. Version 1 of an app has 2 ratings that average 5. Version 2 has
    8 ratings that average 3. What is the average over all the ratings?
  answer: 3.4
  tolerance: 0.001
  reference_answer: 'Add up all the stars first: $2 \times 5 + 8 \times 3 = 34$, and $34 / 10 = 3.4$. The mean of
    the two averages, 4, gives too much weight to 2 ratings.'
  difficulty: 3
- key: group-by-having-distinguish-1
  concept: group-by-having
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A music app has one row per song. Which clause does each wish need?
  groups:
    GROUP BY:
    - One line per genre, with its song count
    - Total play time for each artist
    ORDER BY:
    - Longest song first
    - All songs from A to Z
    HAVING:
    - Only artists with more than 5 songs
  replies:
  - piece: One line per genre, with its song count
    note: Many songs become one line.
  - piece: Total play time for each artist
    note: Each artist's songs are added into one figure.
  - piece: Longest song first
    note: Every song keeps its own line. Only the order changes.
  - piece: All songs from A to Z
    note: 'Sorting is not grouping: no rows are put together.'
  - piece: Only artists with more than 5 songs
    note: It tests the size of a group, after the groups are made.
  reference_answer: '`GROUP BY` puts rows together, `ORDER BY` only arranges them, and `HAVING` drops whole groups.'
  difficulty: 3
- key: group-by-having-transfer-1
  concept: group-by-having
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A newsletter table has one row per sign up, each with its own `id`. Build a query that finds the addresses
    that signed up more than once, from A to Z. Two lines are not needed.
  code: true
  items:
  - SELECT email, COUNT(*)
  - FROM signups
  - GROUP BY email
  - HAVING COUNT(*) > 1
  - ORDER BY email;
  decoys:
  - WHERE COUNT(*) > 1
  - GROUP BY id
  replies:
  - piece: WHERE COUNT(*) > 1
    note: '`WHERE` acts before there are any groups, so there is nothing to count yet.'
  - piece: GROUP BY id
    note: Every `id` is different, so each group would hold one row.
  reference_answer: Make one group per address, then keep the groups that have more than one row.
  difficulty: 3
---

## Many cards, one number {#aggregate-functions}
<!-- locator: Idea 1 -->
<!-- concept: aggregate-functions -->
<!-- level: beginner -->

"How many customers do we have?" You do not want to see all the cards. You want one number.

"What is the average age?" Again one number. But three cards have no age. Do you count them as zero? No, that would pull the average down. You leave them out.

A database does the same. It has small helpers that turn many rows into one value: count, sum, average, smallest and largest. They skip what is missing.

<!-- level: intermediate -->

The **aggregate functions** are `COUNT`, `SUM`, `AVG`, `MIN` and `MAX`.

The table `customers` has 4 rows, and one of them has no city:

```sql
SELECT COUNT(*), COUNT(city), COUNT(DISTINCT city) FROM customers;
```

This gives 4, 3 and 2:

- `COUNT(*)` counts rows.
- `COUNT(city)` counts rows where `city` is not NULL.
- `COUNT(DISTINCT city)` counts different values: Lagos and Oslo.

`AVG` also skips NULL. For the ages 20, 40 and NULL it gives 30, not 20.

<!-- level: advanced -->

With no rows at all, `COUNT` gives 0, but `SUM` gives NULL, not 0. Use `COALESCE(SUM(x), 0)` if a report needs a number.

An average of averages is usually wrong. If shop A sold 1 item at 10 and shop B 99 items at 20, the mean of the two shop averages is 15, but the average per item is 19.9. Add up first, and divide at the end.

Joins are another trap. If an order is joined to its three parcels, the order shows up three times, and so does its amount in `SUM`. Add up in the table where one row is one amount, and join afterwards.


## One pile per city {#group-by-having}
<!-- locator: Idea 2 -->
<!-- concept: group-by-having -->
<!-- level: beginner -->

"How many customers live in each city?" Now you make piles: one pile for Lagos, one for Oslo. Then you count each pile.

One pile gives one line in your answer.

Next question: "Only cities with at least two customers, please." You cannot check this while you deal out the cards. You have to finish the piles first, and then look at their size.

So there are two moments for a filter: *before* the piles are made (which cards?), and *after* (which piles?).

<!-- level: intermediate -->

`GROUP BY` makes the piles. `WHERE` filters rows before, `HAVING` filters groups after.

```sql
SELECT city, COUNT(*) AS n
FROM customers
WHERE city IS NOT NULL
GROUP BY city
HAVING COUNT(*) >= 2;
```

The result has one row: Lagos, 2.

Rule: each column in `SELECT` must either be in `GROUP BY` or be inside an aggregate function. "The name of the customer in Lagos" makes no sense if there are two of them.

<!-- level: advanced -->

If a condition could go in either place, use `WHERE`: rows that are dropped early need not be grouped.

Not all systems enforce the rule about columns. SQLite, and MySQL in some settings, accept a bare column and return its value from some row of the group. The query runs, and the answer is arbitrary. PostgreSQL reports an error, with one sensible exception: columns that depend on a primary key in the `GROUP BY`.

Groups collapse rows. If you want a total *and* every single row, use a **window function**: `SUM(price) OVER (PARTITION BY city)` adds the group's total to each row.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Aggregate Functions](https://www.postgresql.org/docs/current/tutorial-agg.html), in the PostgreSQL tutorial.
- [Built-in Aggregate Functions](https://www.sqlite.org/lang_aggfunc.html), in the SQLite documentation.
