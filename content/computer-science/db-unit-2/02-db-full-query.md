---
slug: db-full-query
title: Write a full query
objectives:
- Turn a question into a query, clause by clause
- Find the clause that lets a wrong row through
concepts:
- db-query-clauses
exercises:
- key: which-clause
  concept: db-query-clauses
  kind: check
  dimension: application
  format: sort
  groups:
    SELECT:
    - Show only the titles
    - Also show the length
    WHERE:
    - Leave out songs from before 2000
    - Only songs by Mira
    ORDER BY:
    - Longest song first
  replies:
  - piece: Also show the length
    note: One more column. No row is added or removed.
  - piece: Only songs by Mira
    note: Some rows have to go, so it’s a condition.
  - piece: Longest song first
    note: The same songs, in another order.
  prompt: A table `songs` has columns for title, artist, year and length. Which clause does each wish change?
  reference_answer: '`SELECT` picks columns, `WHERE` picks rows, and `ORDER BY` only arranges them.'
  difficulty: 2
- key: which-clause-2
  concept: db-query-clauses
  kind: check
  dimension: application
  format: sort
  groups:
    SELECT:
    - Hide the price
    WHERE:
    - Only trips in Oslo
    - No trips under 5 euros
    ORDER BY:
    - Newest trip at the top
    - Drivers from A to Z
  replies:
  - piece: Hide the price
    note: A column leaves. Every trip stays.
  - piece: No trips under 5 euros
    note: It names a column, but what goes is rows.
  - piece: Drivers from A to Z
    note: Nobody is left out. They only change places.
  prompt: A table `trips` has columns for driver, city, start and price. Which clause does each wish change?
  reference_answer: 'Ask: is it about columns, about which rows, or about their order?'
  difficulty: 2
  case_of: which-clause
- key: build-the-query
  concept: db-query-clauses
  kind: check
  dimension: application
  format: order
  items:
  - SELECT name
  - FROM learners
  - WHERE city = 'Lagos'
  - ORDER BY points DESC
  - LIMIT 2;
  decoys:
  - ORDER BY points
  replies:
  - piece: ORDER BY points
    note: Without `DESC`, the smallest number comes first. You’d get the two weakest learners.
  prompt: 'Build the query: the names of the two learners in Lagos with the most points. One line isn’t needed.'
  reference_answer: Columns, table, condition, order, limit. `DESC` puts the largest first.
  difficulty: 2
  code: true
- key: build-the-query-2
  concept: db-query-clauses
  kind: check
  dimension: application
  format: order
  items:
  - SELECT title
  - FROM songs
  - WHERE artist = 'Mira'
  - ORDER BY year
  - LIMIT 1;
  decoys:
  - ORDER BY year DESC
  replies:
  - piece: ORDER BY year DESC
    note: That puts the newest song first.
  prompt: 'Build the query: the title of the oldest song by Mira. One line isn’t needed.'
  reference_answer: The oldest song has the smallest year, so plain `ORDER BY` is right here.
  difficulty: 2
  case_of: build-the-query
  code: true
- key: who-let-this-in
  concept: db-query-clauses
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT name, points
  - FROM learners
  - WHERE city = 'Lagos'
  - '  OR city = ''Oslo'''
  - '  AND points > 80'
  - ORDER BY points DESC;
  solved:
  - Take the row that shouldn’t be there. Check it against each condition by hand.
  - '`AND` is worked out before `OR`, just as × comes before +.'
  - 'Smaller case: `a OR b AND c` means `a OR (b AND c)`. So a row with a alone gets in.'
  parts:
  - kind: line
    ask: Ana needs only one of these lines to get in. Tap it.
    right: 3
    miss: Which single condition is true for Ana, 40 points, Lagos?
    isLog: true
    reply: Ana fits `city = 'Lagos'`, and that alone is enough here.
  - kind: fix
    ask: Repair it.
    text: WHERE {{(city = 'Lagos' OR city = 'Oslo')}} AND points > 80
    tiles:
    - t: city = 'Lagos' OR (city = 'Oslo')
      note: Brackets around one city change nothing. Ana still gets in.
    - t: (city = 'Lagos' AND city = 'Oslo')
      note: Nobody lives in both cities. You’d get an empty list.
    reply: Now the points count for both cities.
  - kind: number
    ask: 'The table: Ana, Lagos, 40. Ben, Oslo, 95. Cleo, Lagos, 90. Dev, Lagos, 60. Eli, Oslo, 70. How many rows
      come back now?'
    right: 2
    slips:
    - t: 4
      note: 'That’s how many the broken query gives: everybody in Lagos, and Ben.'
    - t: 1
      note: Check both cities.
    reply: Ben with 95 and Cleo with 90.
  prompt: You want learners from Lagos or Oslo, all with **over 80 points**. But Ana from Lagos shows up with 40
    points.
  reference_answer: Without brackets, the points only count for Oslo.
  difficulty: 2
- key: who-let-this-in-2
  concept: db-query-clauses
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT street, rent
  - FROM flats
  - WHERE city = 'York'
  - '  OR city = ''Leeds'''
  - '  AND rent < 900'
  - ORDER BY rent;
  solved:
  - Take the row that shouldn’t be there. Check it against each condition by hand.
  - '`AND` is worked out before `OR`, just as × comes before +.'
  - 'Smaller case: `a OR b AND c` means `a OR (b AND c)`. So a row with a alone gets in.'
  parts:
  - kind: line
    ask: The flat needs only one of these lines to get in. Tap it.
    right: 3
    miss: Which single condition is true for a flat in York at 1400?
    isLog: true
    reply: The flat fits `city = 'York'`, and that alone is enough here.
  - kind: fix
    ask: Repair it.
    text: WHERE {{(city = 'York' OR city = 'Leeds')}} AND rent < 900
    tiles:
    - t: city = 'York' OR (city = 'Leeds')
      note: Brackets around one city change nothing.
    - t: (city = 'York' AND city = 'Leeds')
      note: No flat is in both cities.
    reply: Now the rent counts for both cities.
  - kind: number
    ask: 'The table: York 1400, York 850, Leeds 700, Leeds 950, Hull 600. How many rows come back now?'
    right: 2
    slips:
    - t: 3
      note: 'That’s the broken query: both York flats, and one in Leeds.'
    - t: 4
      note: Hull isn’t on the list, and two flats are too expensive.
    reply: York 850 and Leeds 700.
  prompt: You want flats in York or Leeds, all **under 900**. An expensive flat in York shows up with a rent of
    1400.
  reference_answer: '`AND` binds first, so the rent counted only for Leeds.'
  difficulty: 2
  case_of: who-let-this-in
- key: clauses-recall-1
  concept: db-query-clauses
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Each gap is one part of a query. Fill them in.
  reference_answer: Rows, order, cut.
  difficulty: 1
  text: '`{{WHERE}}` decides which rows stay, `{{ORDER BY}}` puts them in order, and `{{LIMIT}}` cuts the list off.'
  decoys:
  - FROM
  - SELECT
- key: clauses-recall-2
  concept: db-query-clauses
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A table has 40 rows, and 12 of them fit the `WHERE`. The query ends with `LIMIT 20`. How many rows come
    back?
  reference_answer: '`LIMIT` is an upper bound. Only 12 rows are left to show.'
  difficulty: 1
  answer: 12
  tolerance: 0
  unit: rows
- key: clauses-apply-1
  concept: db-query-clauses
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A shop wants its three cheapest lamps. Build the query. One line isn’t needed.
  reference_answer: Keep the lamps, sort by price, stop after three.
  difficulty: 2
  code: true
  items:
  - SELECT name, price
  - FROM products
  - WHERE kind = 'lamp'
  - ORDER BY price
  - LIMIT 3;
  decoys:
  - WHERE name = 'kind'
  replies:
  - piece: WHERE name = 'kind'
    note: That looks for a product called “kind”.
- key: clauses-apply-2
  concept: db-query-clauses
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should list the clinic’s patients from Graz, but it returns nothing. Find the wrong line and repair
    it.
  reference_answer: The condition looked in the wrong column.
  difficulty: 2
  code: true
  lines:
  - SELECT name
  - FROM patients
  - WHERE name = 'Graz'
  - ORDER BY name;
  wrong: 2
  fix: WHERE city = 'Graz'
  decoys:
  - WHERE city = Graz
  - WHERE 'city' = 'Graz'
  replies:
  - piece: WHERE city = Graz
    note: Without quotes, Graz is read as the name of a column.
  - piece: WHERE 'city' = 'Graz'
    note: In single quotes, city is just a word, and that word isn’t Graz.
- key: clauses-distinguish-1
  concept: db-query-clauses
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A query lists the newest 10 orders. What happens to the result when you make each change?
  reference_answer: With a limit, the order decides who makes it into the list.
  difficulty: 3
  groups:
    Other rows may appear:
    - '`LIMIT 10` becomes `LIMIT 20`'
    - '`ORDER BY day DESC` becomes `ORDER BY day`'
    Same rows, other look:
    - '`SELECT id` becomes `SELECT id, price`'
  replies:
  - piece: '`ORDER BY day DESC` becomes `ORDER BY day`'
    note: Now the ten oldest orders are on top, and the limit keeps those.
- key: clauses-transfer-1
  concept: db-query-clauses
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A teacher asks an assistant for “the best five essays from class 7B”. The assistant takes the five best
    essays of the whole school, then crosses out those not from 7B. Two are left. What went wrong?
  reference_answer: Filter first, then cut. That’s why `LIMIT` works last.
  difficulty: 3
  options:
  - text: It cut the list before filtering it
    correct: true
  - text: It sorted the essays by grade in the wrong direction
    note: The five were the best of the school.
  - text: 7B handed in only two essays this year, so two is right
    note: Nothing says so. Better essays from other classes took the places.
---

## A question in five parts {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: db-query-clauses -->
<!-- short -->

<!-- figure: 1 -->

### Build it up
<!-- figure: 2 -->

### The whole query
<!-- figure: 3 -->

<!-- task: which-clause -->

<!-- task: build-the-query -->

## When a wrong row gets in {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: db-query-clauses -->
<!-- short -->

### No order given
<!-- figure: 4 -->

### An uninvited guest
With two conditions in a query, a row can slip in that nobody wanted. When that happens, check the row against each condition, one at a time.

<!-- task: who-let-this-in -->

### Tell a friend
Say what you want, not how to find it: which columns, which table, which rows, in what order, how many.

Next puzzle: one learner left the city **blank**. Is that learner in Lagos, outside Lagos, or neither?

## The five parts of a query {#full-1}
<!-- locator: Full text -->

A query describes the result you want. The database works out how to get it.

```sql
SELECT name
FROM learners
WHERE city = 'Lagos'
ORDER BY points DESC
LIMIT 2;
```

`SELECT` names the columns. `FROM` names the table. `WHERE` keeps the rows for which its condition is true. `ORDER BY` sorts them, smallest first unless you add `DESC`. `LIMIT` stops after a number of rows.

You write the clauses in this order, but they take effect in another: first `FROM`, then `WHERE`, then `SELECT`, `ORDER BY` and `LIMIT`.

Text goes in single quotes: `'Lagos'`. Column names don’t.

## Two traps {#full-2}
<!-- locator: Full text -->

**Mixing `AND` and `OR`.** `AND` is worked out first. `city = 'Lagos' OR city = 'Oslo' AND points > 80` keeps everybody from Lagos, whatever their points. Put brackets around the part that belongs together.

**A limit without an order.** The rows then come in whatever order is easiest for the database, and that can change from one day to the next. Two rows with the same number of points can also swap places. If that matters, sort by a second column, such as the id.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Querying a Table](https://www.postgresql.org/docs/current/tutorial-select.html) in the PostgreSQL tutorial: the same clauses, on weather data.
- [SELECT](https://www.sqlite.org/lang_select.html) in the SQLite documentation, with a diagram of the full form.
