---
slug: queries-and-rules
title: Queries inside, rules around
objectives:
- Use the result of one query in another
- Let the database refuse bad data
concepts:
- subqueries
- table-constraints
exercises:
- key: subqueries-recall-1
  concept: subqueries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In `WHERE price > (SELECT AVG(price) FROM products)`, what does the inner query give?
  options:
  - text: One value to compare with
    correct: true
  - text: A new table that is saved for later
    note: Nothing is saved. The value is used and forgotten.
  - text: A list of all products above average
    note: That is the result of the whole query.
  reference_answer: The average is worked out first, and each price is compared with it.
  difficulty: 1
- key: subqueries-recall-2
  concept: subqueries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is `WITH totals AS (...)` good for?
  options:
  - text: Giving a step of a query a readable name
    correct: true
  - text: Storing the result for all other queries
    note: The name exists only in this one query.
  - text: Making sure that the query runs faster
    note: It may or may not. The gain is that people can read it.
  reference_answer: Then the main query can use `totals` like a table.
  difficulty: 1
- key: subqueries-apply-1
  concept: subqueries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '`SELECT name FROM customers WHERE id NOT IN (SELECT customer_id FROM orders)` returns nothing, although
    some customers have no orders. What is the likely cause?'
  options:
  - text: An order has NULL as its customer
    correct: true
  - text: A customer has two different orders
    note: Duplicates in the list do no harm.
  - text: A customer has the same name as another
    note: The query compares ids, not names.
  reference_answer: With a NULL in the list, "not in" can never be true. Use `NOT EXISTS`.
  difficulty: 2
- key: table-constraints-recall-1
  concept: table-constraints
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens if an insert breaks a constraint?
  options:
  - text: The database refuses it with an error
    correct: true
  - text: The database repairs the value by itself
    note: It does not guess. It rejects the change.
  - text: The row is saved, and marked as doubtful
    note: Bad data does not get in at all.
  reference_answer: The row is not saved, and the program learns why.
  difficulty: 1
- key: table-constraints-recall-2
  concept: table-constraints
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `UNIQUE (row_no, seat_no)` forbid?
  options:
  - text: The same pair of values twice
    correct: true
  - text: The same row number twice
    note: Row 1 may have many seats.
  - text: The same seat number twice
    note: Seat 2 can exist in every row.
  reference_answer: The two columns only have to differ together.
  difficulty: 1
- key: table-constraints-apply-1
  concept: table-constraints
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two people choose the same user name in the same second. Both programs first check, and see that it is
    free. What prevents a double name?
  options:
  - text: A `UNIQUE` constraint on the name
    correct: true
  - text: A second check just before saving
    note: This makes the gap smaller, but does not close it.
  - text: A message that asks users to be quick
    note: Speed does not stop two requests from crossing.
  reference_answer: Only the database sees both inserts. It accepts one and refuses the other.
  difficulty: 2
- key: table-constraints-connect-1
  concept: table-constraints
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A list of e-mail addresses to exclude is used with `NOT IN`, and one NULL in it makes the whole result
    empty. Which constraint would have stopped this?
  options:
  - text: '`NOT NULL` on the address column'
    correct: true
  - text: '`UNIQUE` on the address column'
    note: One NULL, or even several, are normally allowed by `UNIQUE`.
  - text: '`CHECK (address <> '''')` on it'
    note: For NULL this check is unknown, and unknown passes.
  reference_answer: The mistake is stopped at the door, and not found weeks later in a query.
  difficulty: 3
- key: subqueries-do-1
  concept: subqueries
  kind: check
  dimension: application
  format: blanks
  prompt: The prices are 30, 120 and 60. Fill the gaps to find the product with the highest price.
  code: true
  text: |-
    SELECT name FROM products
    WHERE {{price}} = (
    SELECT {{MAX}}(price) {{FROM}} products
    );
  decoys:
  - name
  - MIN
  - COUNT
  reference_answer: The inner query gives 120. The outer one finds the product that has this price.
  difficulty: 2
- key: subqueries-do-2
  concept: subqueries
  kind: check
  dimension: application
  format: order
  prompt: '"Which products cost more than the average?" Put the steps in order.'
  items:
  - Read all the prices
  - Work out the average
  - Compare each price with the average
  - Show the names of those above it
  reference_answer: The inner question has to be answered before the outer one can start.
  difficulty: 2
- key: subqueries-solve-3
  concept: subqueries
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'This gives a name to a first step, and then uses it. Fill the gaps to list the customers who ordered
    at least 3 pieces in total: Ana and Ben.'
  code: true
  text: |-
    {{WITH}} totals AS (
    SELECT customer_id, SUM(quantity) AS n
    FROM orders GROUP BY customer_id
    )
    SELECT c.name FROM customers AS c
    JOIN {{totals}} AS t ON t.customer_id = c.id
    WHERE t.{{n}} >= 3
    ORDER BY c.id;
  decoys:
  - HAVING
  - orders
  - id
  reference_answer: The first step adds up the pieces for each customer. The main query uses it like a table.
  difficulty: 3
- key: table-constraints-do-1
  concept: table-constraints
  kind: check
  dimension: application
  format: sort
  prompt: A table of concert tickets has rules. Which constraint fits each rule?
  groups:
    NOT NULL:
    - Every ticket has a price
    - Every ticket has a date
    UNIQUE:
    - No two tickets have the same code
    CHECK (...):
    - The price is not below zero
    - The row is between 1 and 40
  reference_answer: A value must exist, must not repeat, or must meet a condition.
  difficulty: 2
- key: table-constraints-do-2
  concept: table-constraints
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps. The table must refuse a missing name, a repeated nickname, and a negative age. A nickname
    may be missing.
  code: true
  text: |-
    CREATE TABLE players (
    name TEXT {{NOT NULL}},
    nickname TEXT {{UNIQUE}},
    age INTEGER {{CHECK}} (age >= 0)
    );
  decoys:
  - ORDER BY
  - WHERE
  - HAVING
  reference_answer: Each constraint is written behind the column that it guards.
  difficulty: 2
- key: table-constraints-solve-3
  concept: table-constraints
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: No seat may be sold twice, but different people may buy seats for the same show. The second insert here
    is refused by mistake. Find the line to fix.
  code: true
  lines:
  - CREATE TABLE tickets (show_id INTEGER, seat INTEGER,
  - UNIQUE (show_id));
  - INSERT INTO tickets VALUES (7, 1);
  - INSERT INTO tickets VALUES (7, 2);
  - SELECT COUNT(*) FROM tickets;
  wrong: 1
  fix: UNIQUE (show_id, seat));
  decoys:
  - UNIQUE (show_id), UNIQUE (seat));
  - CHECK (show_id = seat));
  reference_answer: Only the *pair* of show and seat must be unique. A show alone may appear many times.
  difficulty: 3
- key: subqueries-distinguish-1
  concept: subqueries
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: |-
    Ana has 3 orders, Ben has 1, and Cleo has none. How many rows does this return?

    ```sql
    SELECT name FROM customers
    WHERE id IN
    (SELECT customer_id FROM orders);
    ```
  answer: 2
  tolerance: 0
  unit: rows
  reference_answer: A subquery in `IN` only answers yes or no for each customer, so Ana and Ben appear once each.
    A join would give one row per order, 4 rows.
  difficulty: 3
- key: subqueries-transfer-1
  concept: subqueries
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: |-
    A quiz app has these scores. Red team: 2, 4 and 12. Blue team: 40, 50 and 90. How many players does this list?

    ```sql
    SELECT name FROM players AS p
    WHERE score > (
    SELECT AVG(score) FROM players
    WHERE team = p.team
    );
    ```
  answer: 2
  tolerance: 0
  unit: players
  reference_answer: The inner query runs for each player's own team. The averages are 6 and 60, so only the 12 and
    the 90 are above their team.
  difficulty: 3
- key: table-constraints-distinguish-1
  concept: table-constraints
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: |-
    The table `users` is empty. Is each row accepted or refused?

    ```sql
    CREATE TABLE users (
    name TEXT NOT NULL,
    age INTEGER CHECK (age >= 0),
    code TEXT UNIQUE
    );
    ```
  groups:
    Accepted:
    - '`(''Ana'', NULL, NULL)`'
    - '`('''', 30, ''x1'')`'
    Refused:
    - '`(NULL, 30, ''x2'')`'
    - '`(''Ben'', -1, ''x3'')`'
  replies:
  - piece: '`(''Ana'', NULL, NULL)`'
    note: The name is there. For a NULL age the check is unknown, which passes, and `UNIQUE` allows NULL.
  - piece: '`('''', 30, ''x1'')`'
    note: Empty text is not NULL, so `NOT NULL` is satisfied.
  - piece: '`(NULL, 30, ''x2'')`'
    note: The name is NULL, which `NOT NULL` forbids.
  - piece: '`(''Ben'', -1, ''x3'')`'
    note: -1 >= 0 is false, so the check refuses the row.
  reference_answer: Only `NOT NULL` objects to a missing value. A check that gives "unknown" passes, and empty text
    is a value.
  difficulty: 3
- key: table-constraints-transfer-1
  concept: table-constraints
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: In a voting app, each member may vote once in each poll, and may vote in many polls. An answer is 1, 2
    or 3. Fill the gaps.
  code: true
  text: |-
    CREATE TABLE votes (
    poll INTEGER NOT NULL,
    member INTEGER NOT NULL,
    answer INTEGER NOT NULL
    CHECK (answer {{BETWEEN}} 1 AND 3),
    {{UNIQUE}} ({{poll, member}})
    );
  decoys:
  - member
  - IN
  - CHECK
  replies:
  - piece: member
    note: Unique on the member alone would allow one vote ever, not one in each poll.
  - piece: IN
    note: '`IN` needs a list in brackets, such as `IN (1, 2, 3)`.'
  - piece: CHECK
    note: A check looks at one row. It cannot see that the same vote exists in another row.
  reference_answer: The pair of poll and member must be unique, and the check limits the answer.
  difficulty: 3
---

## First this, then that {#subqueries}
<!-- locator: Idea 1 -->
<!-- concept: subqueries -->
<!-- level: beginner -->

"Which products cost more than the average?"

You cannot answer this in one go. First you work out the average. It is 70. Then you look for products above 70.

A **subquery** is the first step, written inside the second. The inner question is answered first, and its answer is put into the outer one.

The good part: tomorrow the prices are different. You need not change the 70 by hand. The inner question is asked again each time.

<!-- level: intermediate -->

The products are a lamp (30), a desk (120) and a chair (60).

```sql
SELECT name FROM products
WHERE price > (SELECT AVG(price) FROM products);
```

The inner query gives 70, so the result is the desk.

A subquery can also give a list, for `IN`. This finds the customers with an order of two or more pieces, Ana and Ben:

```sql
SELECT name FROM customers
WHERE id IN (SELECT customer_id FROM orders WHERE quantity >= 2);
```

Long queries are easier to read with a **common table expression**. `WITH big AS (...)` gives a subquery a name, and you then use `big` like a table.

<!-- level: advanced -->

A **correlated** subquery refers to the outer row, for example in `WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`. It reads as "for each customer, is there an order?". Planners often turn it into a join, so it need not be slow.

A classic trap is `NOT IN` with a list that contains NULL. "2 is not in (1, NULL)" is unknown, since the NULL might be 2. So the query returns no rows at all, and no error. `NOT EXISTS` does not have this problem, and is the safer habit.

A subquery that is used as a single value must return at most one row. PostgreSQL stops with an error if there are more. SQLite quietly takes the first.


## A guard at the door {#table-constraints}
<!-- locator: Idea 2 -->
<!-- concept: table-constraints -->
<!-- level: beginner -->

A club has one rule: no entry without a ticket. You could ask every guest to be honest. Or you put a guard at the door.

A program can check its data: the price must not be negative. But there is a second program, and a script from last year, and a person who types in changes by hand. Will all of them check?

A **constraint** is a guard inside the database. Whoever comes, by whatever way, the rule is the same. Bad data does not get in.

<!-- level: intermediate -->

Common constraints:

- `NOT NULL`: a value is required.
- `UNIQUE`: no two rows have the same value.
- `CHECK (...)`: a condition of your own.
- `PRIMARY KEY` and `REFERENCES`: the keys you know.

```sql
CREATE TABLE seats (
    row_no INTEGER NOT NULL,
    seat_no INTEGER NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0),
    UNIQUE (row_no, seat_no)
);
INSERT INTO seats VALUES (1, 1, 40);
INSERT INTO seats VALUES (1, 2, 40);
```

A third insert of row 1, seat 2 would fail, since that *pair* exists already. The rejected statement changes nothing.

<!-- level: advanced -->

Checks in the program are still useful: they give friendly messages and save a round trip. But only the database can guarantee uniqueness when two requests arrive at once. "Look whether the name is free, then insert" has a gap between its two steps. Insert, and handle the error.

A `CHECK` passes if its condition is true *or unknown*. So `CHECK (price >= 0)` lets NULL through unless you add `NOT NULL`.

Constraints have a price. Each write is checked, and adding one to a large live table may lock it while old rows are checked. That is a reason to plan them, not to leave them out.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html), in the PostgreSQL manual.
- [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html), in the PostgreSQL manual.
