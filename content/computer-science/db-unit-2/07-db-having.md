---
slug: db-having
title: 'HAVING: filter the groups'
objectives:
- Decide whether a condition is about a row or about a group
- Repair a query that filters too early
concepts:
- db-having
exercises:
- key: row-or-group
  concept: db-having
  kind: check
  dimension: application
  format: sort
  groups:
    WHERE:
    - The order is from March
    - The price is over 50
    HAVING:
    - The city has more than 10 orders
    - The city’s orders add up to over 1,000
  replies:
  - piece: The price is over 50
    note: Each order has its own price, so you can check it row by row.
  - piece: The city’s orders add up to over 1,000
    note: No single order knows the total.
  prompt: A table has one row per order, with city, day and price. You want one line per city. Where does each condition
    go?
  reference_answer: Can you check it on a single order? Then it’s a `WHERE`.
  difficulty: 2
- key: row-or-group-2
  concept: db-having
  kind: check
  dimension: application
  format: sort
  groups:
    WHERE:
    - The listener is Ana
    - The play was before noon
    HAVING:
    - The song was played at least 100 times
    - Its plays last 3 minutes on average
  replies:
  - piece: The play was before noon
    note: Each play has its own time.
  - piece: Its plays last 3 minutes on average
    note: An average needs all the plays of the song.
  prompt: A music app has one row per play, with song, listener and minute. You want one line per song. Where does
    each condition go?
  reference_answer: Can you check it on a single play? Then it’s a `WHERE`.
  difficulty: 2
  case_of: row-or-group
- key: build-the-groups
  concept: db-having
  kind: check
  dimension: application
  format: order
  items:
  - SELECT city, COUNT(*)
  - FROM learners
  - WHERE points >= 50
  - GROUP BY city
  - HAVING COUNT(*) >= 2;
  decoys:
  - WHERE COUNT(*) >= 2
  replies:
  - piece: WHERE COUNT(*) >= 2
    note: At this point there are no groups, so there’s nothing to count.
  prompt: 'Build the query: cities with at least 2 learners who have 50 points or more. One line isn’t needed.'
  reference_answer: Drop the rows, build the groups, drop the groups.
  difficulty: 2
  code: true
- key: build-the-groups-2
  concept: db-having
  kind: check
  dimension: application
  format: order
  items:
  - SELECT artist, COUNT(*)
  - FROM songs
  - WHERE year > 2020
  - GROUP BY artist
  - HAVING COUNT(*) > 5;
  decoys:
  - HAVING year > 2020
  replies:
  - piece: HAVING year > 2020
    note: An artist has many years. This is about a single song, so it goes in `WHERE`.
  prompt: 'Build the query: artists with more than 5 songs from after 2020. One line isn’t needed.'
  reference_answer: Old songs go first. Then the artists are counted.
  difficulty: 2
  case_of: build-the-groups
  code: true
- key: the-filter-that-came-too-early
  concept: db-having
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT product, SUM(pieces)
  - FROM sales
  - GROUP BY product
  - WHERE SUM(pieces) >= 3
  - ORDER BY product;
  solved:
  - Ask what the faulty line wants to know. Does one row know it?
  - A total exists only after `GROUP BY`.
  - 'Smaller case: sales of 2 and 2. Each one is under 3, but together they make 4.'
  parts:
  - kind: line
    ask: Tap the line that fails.
    right: 4
    miss: Which line uses a number that only a finished group has?
    isLog: true
    reply: The sum doesn’t exist before the groups do, and `WHERE` can’t follow `GROUP BY`.
  - kind: fix
    ask: Repair it.
    text: '{{HAVING SUM(pieces)}} >= 3'
    tiles:
    - t: WHERE pieces
      note: That looks at single sales. And it’s still in the wrong place.
    - t: HAVING pieces
      note: Which sale of the group? It has to be the total.
    reply: The groups are finished, so the total can be checked.
  - kind: number
    ask: 'Sales: lamp 1, desk 1, lamp 2, chair 2, desk 1. How many products are listed now?'
    right: 1
    slips:
    - t: 0
      note: Add up the lamps.
    - t: 3
      note: Only products with a total of 3 or more.
    reply: 'Lamp: 1 + 2 = 3. Desk and chair have 2 each.'
  prompt: This should list each product that sold at least 3 pieces **in total**. It stops with an error.
  reference_answer: Totals are checked with `HAVING`.
  difficulty: 2
- key: the-filter-that-came-too-early-2
  concept: db-having
  kind: check
  dimension: application
  format: steps
  code:
  - SELECT driver, SUM(km)
  - FROM trips
  - WHERE SUM(km) > 100
  - GROUP BY driver;
  solved:
  - Ask what the faulty line wants to know. Does one row know it?
  - A total exists only after `GROUP BY`.
  - 'Smaller case: sales of 2 and 2. Each one is under 3, but together they make 4.'
  parts:
  - kind: line
    ask: Tap the line that fails.
    right: 3
    miss: Which line uses a number that only a finished group has?
    isLog: true
    reply: Before `GROUP BY` there is no total.
  - kind: fix
    ask: Repair it. The line moves below `GROUP BY`.
    text: '{{HAVING SUM(km)}} > 100'
    tiles:
    - t: WHERE km
      note: That drops short trips, and short trips count toward the total.
    - t: HAVING km
      note: Which trip of the driver? It has to be the total.
    reply: The groups are finished, so the total can be checked.
  - kind: number
    ask: 'Trips: Ida 60, Jon 90, Ida 50, Kim 30, Kim 40. How many drivers are listed now?'
    right: 1
    slips:
    - t: 0
      note: Add up Ida’s trips.
    - t: 2
      note: Kim has 70, and Jon has 90.
    reply: 'Ida: 60 + 50 = 110.'
  prompt: This should list each driver who drove more than 100 km **in total**. It stops with an error.
  reference_answer: Totals are checked with `HAVING`, after `GROUP BY`.
  difficulty: 2
  case_of: the-filter-that-came-too-early
- key: having-recall-1
  concept: db-having
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the rule.
  reference_answer: Rows before, groups after.
  difficulty: 1
  text: '`WHERE` drops single {{rows}} before the groups are built. `HAVING` drops whole {{groups}} after they’re
    {{built}}.'
  decoys:
  - columns
  - tables
  - sorted
- key: having-recall-2
  concept: db-having
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  prompt: A query uses all of these. Put them in the order in which they take effect.
  reference_answer: Each step works on what the one before it left.
  difficulty: 1
  items:
  - '`FROM` takes the table'
  - '`WHERE` drops rows'
  - '`GROUP BY` builds groups'
  - '`HAVING` drops groups'
  - '`ORDER BY` sorts what is left'
- key: having-apply-1
  concept: db-having
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A table has one row per visit: Graz 8 visits, Linz 3, Wien 12, Steyr 5. How many rows does `GROUP BY
    city HAVING COUNT(*) > 5` give?'
  reference_answer: Graz with 8 and Wien with 12. Steyr has exactly 5, and that isn’t more than 5.
  difficulty: 2
  answer: 2
  tolerance: 0
  unit: rows
- key: having-apply-2
  concept: db-having
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Find the email addresses that signed up more than once. Two lines aren’t needed.
  reference_answer: One group per address. Keep those with more than one row.
  difficulty: 2
  code: true
  items:
  - SELECT email, COUNT(*)
  - FROM signups
  - GROUP BY email
  - HAVING COUNT(*) > 1;
  decoys:
  - WHERE COUNT(*) > 1
  - GROUP BY id
  replies:
  - piece: WHERE COUNT(*) > 1
    note: '`WHERE` acts before there are any groups.'
  - piece: GROUP BY id
    note: Every sign-up has its own id, so each group would hold one row.
- key: having-distinguish-1
  concept: db-having
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Both queries have `GROUP BY city`. A has `WHERE price > 50`. B has `HAVING SUM(price) > 50`. A city has
    three orders of 20 each. Which one lists it?
  reference_answer: A asks about each order, B about the total of 60.
  difficulty: 3
  options:
  - text: Only B
    correct: true
  - text: Only A
    note: No order there costs more than 50, so A drops all three.
  - text: Both
    note: A looks at single orders. Is one of them over 50?
  - text: Neither
    note: Add the three orders up.
- key: having-transfer-1
  concept: db-having
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A school gives a prize to classes where at least 20 pupils read a book of over 200 pages. A helper first
    drops all classes with fewer than 20 pupils, and then the thin books. Why can a wrong class win?
  reference_answer: Drop the rows that don’t count first. Then count, and only then judge the group.
  difficulty: 3
  options:
  - text: The 20 were counted before the thin books went
    correct: true
  - text: Small classes should have had a chance, too
    note: They can’t reach 20 readers, so dropping them does no harm.
  - text: The pages should have been added up for each class
    note: The rule is about single books over 200 pages.
---

## Two filters, two moments {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: db-having -->
<!-- short -->

<!-- figure: 1 -->

### Count them
<!-- figure: 2 -->

### A word for groups
<!-- figure: 3 -->

<!-- task: row-or-group -->

<!-- task: build-the-groups -->

## Too early {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: db-having -->
<!-- short -->

### No Oslo, please
<!-- figure: 4 -->

<!-- task: the-filter-that-came-too-early -->

### Tell a friend
First decide who counts. Then count. Then decide which groups you want to see.

Next puzzle: you join learners to their lessons, and suddenly somebody’s points are **doubled**. Who copied them?

## Before and after the groups {#full-1}
<!-- locator: Full text -->

`GROUP BY` puts rows with the same value together and gives one result row per group. There are two moments to filter.

```sql
SELECT city, COUNT(*)
FROM learners
WHERE points >= 50
GROUP BY city
HAVING COUNT(*) >= 2;
```

`WHERE` runs first and looks at single rows. It can’t use `COUNT` or `SUM`, since nothing has been counted yet. `HAVING` runs after the grouping and looks at whole groups.

Every column in `SELECT` has to be in `GROUP BY` or inside a function such as `COUNT`. “The name of the learner in Lagos” makes no sense when there are two of them.

## The same words, another question {#full-2}
<!-- locator: Full text -->

Moving a condition can change what you ask. `WHERE price > 50` keeps orders that are large on their own. `HAVING SUM(price) > 50` keeps cities whose orders are large together. Both run, and both look plausible.

So before you write the clause, finish the sentence: “I want to keep the ... that ...”. If the first gap says “orders”, it’s `WHERE`. If it says “cities”, it’s `HAVING`.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Aggregate Functions](https://www.postgresql.org/docs/current/tutorial-agg.html) in the PostgreSQL tutorial: `GROUP BY` and `HAVING` on weather data.
