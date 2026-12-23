---
slug: asking-questions
title: Asking questions
objectives:
- Write a query with a condition, an order and a limit
- Handle missing values without losing rows by accident
concepts:
- select-and-where
- null-values
exercises:
- key: select-and-where-recall-1
  concept: select-and-where
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which part of a query picks the rows?
  options:
  - text: '`WHERE`'
    correct: true
  - text: '`SELECT`'
    note: This picks the columns.
  - text: '`ORDER BY`'
    note: This only sorts the rows that are left.
  reference_answer: '`WHERE` keeps the rows for which its condition is true.'
  difficulty: 1
- key: select-and-where-recall-2
  concept: select-and-where
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You want the three cheapest products. What do you need besides `LIMIT 3`?
  options:
  - text: '`ORDER BY price`'
    correct: true
  - text: '`WHERE price`'
    note: This is a filter. It does not put anything in order.
  - text: '`SELECT 3`'
    note: This would return the number 3 for each row.
  reference_answer: Without an order, `LIMIT` returns any three rows.
  difficulty: 1
- key: select-and-where-apply-1
  concept: select-and-where
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which rows does `WHERE city = 'Oslo' OR city = 'Lagos' AND age > 60` keep?
  options:
  - text: Everyone in Oslo, and those over 60 in Lagos
    correct: true
  - text: Only those over 60, from Oslo and from Lagos
    note: This would need brackets around the two cities.
  - text: Nobody, since a person cannot live in two cities
    note: '`OR` asks for one of the two, not for both.'
  reference_answer: '`AND` binds more strongly than `OR`, so the age only counts for Lagos.'
  difficulty: 2
- key: null-values-recall-1
  concept: null-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you find the customers without a city?
  options:
  - text: '`WHERE city IS NULL`'
    correct: true
  - text: '`WHERE city = NULL`'
    note: This is never true, so it finds nobody.
  - text: '`WHERE city = ''NULL''`'
    note: This looks for a city whose name is the text "NULL".
  reference_answer: '`IS NULL` is the only test that asks "is it missing?".'
  difficulty: 1
- key: null-values-recall-2
  concept: null-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `NULL = NULL` give in a query?
  options:
  - text: Unknown
    correct: true
  - text: 'True'
    note: Two missing values may be different. Nobody knows.
  - text: 'False'
    note: They might also be the same. The answer is open.
  reference_answer: Unknown is not true, so `WHERE` drops the row.
  difficulty: 1
- key: null-values-apply-1
  concept: null-values
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A table has 10 people. 4 are from Oslo, 5 from other cities, and 1 has no city. How many rows does `WHERE
    city <> 'Oslo'` return?
  answer: 5
  tolerance: 0
  reference_answer: The person without a city is not counted, since "NULL is not Oslo" is unknown.
  difficulty: 2
- key: null-values-connect-1
  concept: null-values
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'You split a customer list in two: `WHERE age < 30` and `WHERE age >= 30`. Together, the two lists are
    shorter than the table. Why?'
  options:
  - text: Rows with no age are in neither list
    correct: true
  - text: Rows with the age 30 are in neither list
    note: '`>=` includes 30, so they are in the second list.'
  - text: Rows with the same age are listed only once
    note: '`WHERE` does not remove duplicates.'
  reference_answer: For a NULL age, both conditions are unknown. Add a third list with `IS NULL`.
  difficulty: 3
- key: select-and-where-do-1
  concept: select-and-where
  kind: check
  dimension: application
  format: blanks
  prompt: The table `products` holds a lamp (30), a desk (120) and a chair (60). Fill the gaps to get the names
    of products under 100, the cheapest first.
  code: true
  text: |-
    {{SELECT}} name
    {{FROM}} products
    {{WHERE}} price < 100
    ORDER BY {{price}};
  decoys:
  - LIMIT
  - name
  - HAVING
  reference_answer: Columns, table, condition, order. The result is lamp, then chair.
  difficulty: 2
- key: select-and-where-do-2
  concept: select-and-where
  kind: check
  dimension: application
  format: order
  prompt: Put the lines in order to get the most expensive product under 100.
  code: true
  items:
  - SELECT name
  - FROM products
  - WHERE price < 100
  - ORDER BY price DESC
  - LIMIT 1;
  reference_answer: SQL fixes the order of the clauses. The sorting comes after the filter, and the limit is last.
  difficulty: 2
- key: select-and-where-solve-3
  concept: select-and-where
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should list the customers from Lagos, but it returns nothing. Find the line to fix.
  code: true
  lines:
  - SELECT name
  - FROM customers
  - WHERE name = 'Lagos'
  - ORDER BY name;
  wrong: 2
  fix: WHERE city = 'Lagos'
  decoys:
  - WHERE city = Lagos
  - WHERE 'city' = 'Lagos'
  reference_answer: The condition looked in the wrong column. Column names go without single quotes, and text values
    go inside them.
  difficulty: 2
- key: null-values-do-1
  concept: null-values
  kind: check
  dimension: application
  format: sort
  prompt: The table has Ana (Lagos), Ben (Oslo) and Dev (no city). Does Dev appear in the result?
  groups:
    'Yes':
    - '`WHERE city IS NULL`'
    - '`WHERE city <> ''Oslo'' OR city IS NULL`'
    'No':
    - '`WHERE city <> ''Oslo''`'
    - '`WHERE city = NULL`'
    - '`WHERE city = ''Lagos''`'
  reference_answer: Any comparison with a missing city gives "unknown". Only `IS NULL` finds it.
  difficulty: 2
- key: null-values-do-2
  concept: null-values
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps to list only the customers whose city is known.
  code: true
  text: |-
    SELECT name FROM customers
    WHERE city {{IS}} {{NOT}} {{NULL}};
  decoys:
  - '='
  - <>
  - EMPTY
  reference_answer: '`IS NOT NULL` asks: is there a value at all?'
  difficulty: 2
- key: null-values-solve-3
  concept: null-values
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The table has Ana (Lagos), Ben (Oslo), Cleo (Lagos) and Dev (no city). The query should list everyone
    who is not known to live in Oslo, so also Dev. Find the line to fix.
  code: true
  lines:
  - SELECT name
  - FROM customers
  - WHERE city <> 'Oslo'
  - ORDER BY name;
  wrong: 2
  fix: WHERE city <> 'Oslo' OR city IS NULL
  decoys:
  - WHERE city <> 'Oslo' OR city = NULL
  - WHERE city <> 'Oslo' AND city IS NULL
  reference_answer: For Dev, the comparison is unknown, so the row is dropped. It has to be asked for with `IS NULL`.
  difficulty: 3
---

## Which cards, and which fields? {#select-and-where}
<!-- locator: Idea 1 -->
<!-- concept: select-and-where -->
<!-- level: beginner -->

You ask a helper at the card box: "Give me the *names* of the customers who live in *Lagos*."

There are two parts in this. *Which cards?* Only those with the city Lagos. *Which fields?* Only the name.

A query says the same thing: SELECT name, FROM customers, WHERE city is Lagos.

You do not tell the database *how* to search. You only describe what you want. It finds a way by itself.

<!-- level: intermediate -->

Take a table `customers` with Ana (Lagos), Ben (Oslo) and Cleo (Lagos).

```sql
SELECT name
FROM customers
WHERE city = 'Lagos'
ORDER BY name DESC
LIMIT 1;
```

The result is Cleo. In words: take the table, keep the rows from Lagos, pick the name, sort from Z to A, and return one row.

- Text goes in single quotes: `'Lagos'`.
- Combine conditions with `AND`, `OR`, `NOT`. Use brackets when you mix `AND` and `OR`, since `AND` binds more strongly.
- `SELECT *` means all columns. It is handy for a look, but name the columns in a program.

<!-- level: advanced -->

The clauses are written in one order, but they take effect in another: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. This is why a name that you give to a column in `SELECT` may be used in `ORDER BY`, but in standard SQL not in `WHERE`.

A `LIMIT` without `ORDER BY` returns *some* rows, and not always the same ones. If two rows are equal in the sort column, their order is open too. Add a unique column, such as the id, as the last sort key.

SQL is **declarative**. The same query can be run in many ways, and the planner picks one that it expects to be cheap.


## Unknown is not empty {#null-values}
<!-- locator: Idea 2 -->
<!-- concept: null-values -->
<!-- level: beginner -->

On Dev's card, the field for the city is blank. We do not know where Dev lives.

Does Dev live in Oslo? You cannot say yes. Does Dev live *outside* Oslo? You cannot say yes to that either! The honest answer is: "I don't know."

In a database, a blank field is called **NULL**. It means: missing, unknown.

So a list of "all customers in Oslo" leaves Dev out. But a list of "all customers *not* in Oslo" leaves Dev out as well. Many people are caught by this.

<!-- level: intermediate -->

A comparison with NULL gives neither true nor false, but **unknown**. `WHERE` keeps only rows for which the condition is *true*.

The table holds Ana (Lagos), Ben (Oslo), Cleo (Lagos) and Dev (NULL):

```sql
SELECT name FROM customers WHERE city <> 'Oslo';
```

This gives Ana and Cleo, and not Dev. To include Dev, say so:

```sql
SELECT name FROM customers WHERE city <> 'Oslo' OR city IS NULL;
```

`city = NULL` is never true, not even for Dev. Always write `IS NULL` or `IS NOT NULL`. `COALESCE(city, 'unknown')` gives the first value that is not NULL.

<!-- level: advanced -->

This is **three-valued logic**. `unknown AND false` is false, `unknown OR true` is true, and `NOT unknown` is still unknown.

NULL is not zero and not the empty text. (Oracle is an exception, and treats an empty string as NULL.) Its behaviour is not consistent everywhere: comparisons do not treat two NULLs as equal, but `GROUP BY` and `DISTINCT` put them together. A `UNIQUE` column normally accepts several NULLs.

Many designers dislike NULL, since it can mean "unknown", "does not apply" or "not asked yet". Where the difference matters, use a column of its own for the reason. And where a value is always needed, forbid NULL.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Querying a Table](https://www.postgresql.org/docs/current/tutorial-select.html), in the PostgreSQL tutorial.
- [Comparison Functions and Operators](https://www.postgresql.org/docs/current/functions-comparison.html), in the PostgreSQL manual, for `IS NULL`.
