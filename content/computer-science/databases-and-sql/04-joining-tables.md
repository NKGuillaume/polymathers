---
slug: joining-tables
title: Joining tables
objectives:
- Join two tables on a key
- Keep rows that have no partner, and count them right
concepts:
- inner-joins
- outer-joins
exercises:
- key: inner-joins-recall-1
  concept: inner-joins
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the `ON` part of a join say?
  options:
  - text: Which rows of the two tables belong together
    correct: true
  - text: Which columns the result is going to show
    note: That is the job of `SELECT`.
  - text: Which of the two tables is read at first
    note: The database decides this by itself.
  reference_answer: 'In most cases: the foreign key here equals the primary key there.'
  difficulty: 1
- key: inner-joins-recall-2
  concept: inner-joins
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A customer has three orders. How often is the customer in the join of customers and orders?
  options:
  - text: Three times
    correct: true
  - text: Once, as there is one customer
    note: There is one result row for each *pair* that matches.
  - text: Four times, one for each row involved
    note: The customer's row is paired with each order. It does not get a line of its own.
  reference_answer: One row for each matching pair.
  difficulty: 1
- key: inner-joins-apply-1
  concept: inner-joins
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You join `customers` with `orders`, and forget the condition. There are 4 customers and 5 orders. How
    many rows come back?
  answer: 20
  tolerance: 0
  reference_answer: Without a condition, each customer is paired with each order.
  difficulty: 2
- key: outer-joins-recall-1
  concept: outer-joins
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a left join do with a left row that has no partner?
  options:
  - text: It keeps it, with NULL on the right
    correct: true
  - text: It drops it, as an inner join does
    note: Keeping it is the whole point of a left join.
  - text: It fills in values from the row above
    note: Nothing is invented. The fields are NULL.
  reference_answer: Every row of the left table is in the result at least once.
  difficulty: 1
- key: outer-joins-recall-2
  concept: outer-joins
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You want to see products that have never been ordered. Which kind of query helps?
  options:
  - text: A left join, keeping rows with a NULL order
    correct: true
  - text: An inner join of the products and the orders
    note: This shows just the products that *were* ordered.
  - text: A count of all the rows in the table of orders
    note: This gives one number, and no product.
  reference_answer: Start from all products, and look for the empty partners.
  difficulty: 1
- key: outer-joins-apply-1
  concept: outer-joins
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In a left join from customers to orders, you add `WHERE o.quantity > 1`. What happens to customers without
    orders?
  options:
  - text: They disappear from the result
    correct: true
  - text: They stay, with a quantity of 0
    note: Their quantity is NULL, not 0.
  - text: They stay, with a quantity of NULL
    note: '"NULL > 1" is unknown, and `WHERE` drops the row.'
  reference_answer: To keep them, move the condition into `ON`.
  difficulty: 2
- key: outer-joins-connect-1
  concept: outer-joins
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A report should show every shop with its total sales, also shops that sold nothing. Which combination
    is right?
  options:
  - text: Shops left join sales, grouped by shop
    correct: true
  - text: Sales left join shops, grouped by shop
    note: This keeps all sales. A shop with no sale still does not appear.
  - text: Shops inner join sales, grouped by shop
    note: The shops without sales have no partner, and are dropped.
  reference_answer: The table that must be complete goes on the left. Turn a NULL total into 0 with `COALESCE`.
  difficulty: 3
- key: inner-joins-do-1
  concept: inner-joins
  kind: check
  dimension: application
  format: blanks
  prompt: Each order holds the key of a customer. Fill the gaps to show each order's number with the name of its
    customer.
  code: true
  text: |-
    SELECT o.id, c.{{name}}
    FROM orders AS o
    {{JOIN}} customers AS c
    ON c.id = o.{{customer_id}};
  decoys:
  - WHERE
  - product_id
  - quantity
  reference_answer: The foreign key in the order has to equal the primary key of the customer.
  difficulty: 2
- key: inner-joins-do-2
  concept: inner-joins
  kind: check
  dimension: application
  format: sort
  prompt: '`customers` has Ana, Ben and Dev. `orders` has two orders by Ana and one by Ben. How often does each
    name appear in an inner join?'
  groups:
    Twice:
    - Ana
    Once:
    - Ben
    Never:
    - Dev
  reference_answer: One row per matching pair. With no partner, there is no row.
  difficulty: 2
- key: inner-joins-solve-3
  concept: inner-joins
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This should show what was ordered: lamp, desk, chair and lamp. But it pairs the wrong rows. Find the
    line to fix.'
  code: true
  lines:
  - SELECT o.id, p.name
  - FROM orders AS o
  - JOIN products AS p
  - ON p.id = o.id
  - ORDER BY o.id;
  wrong: 3
  fix: ON p.id = o.product_id
  decoys:
  - ON p.id = o.customer_id
  - ON p.id = o.quantity
  reference_answer: Order 3 is not about product 3 just because the numbers are equal. The link is the foreign key.
  difficulty: 3
- key: outer-joins-do-1
  concept: outer-joins
  kind: check
  dimension: application
  format: order
  prompt: Put the lines in order to find the customers who have no orders.
  code: true
  items:
  - SELECT c.name
  - FROM customers AS c
  - LEFT JOIN orders AS o
  - ON o.customer_id = c.id
  - WHERE o.id IS NULL;
  reference_answer: Keep all the customers, look for a partner, and then keep only the rows where none was found.
  difficulty: 2
- key: outer-joins-do-2
  concept: outer-joins
  kind: check
  dimension: application
  format: sort
  prompt: A bakery has customers with and without orders. Which join do you need?
  groups:
    Inner join:
    - Print a label for each order, with the name
    - List the customers who bought bread
    Left join:
    - List all customers with the number of orders, also 0
    - Find customers who never ordered
  reference_answer: As soon as "none" is a possible answer, the rows without a partner have to stay.
  difficulty: 2
- key: outer-joins-solve-3
  concept: outer-joins
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Dev has no orders, so Dev's number should be 0. The query says 1. Find the line to fix.
  code: true
  lines:
  - SELECT c.name,
  - COUNT(*) AS n
  - FROM customers AS c
  - LEFT JOIN orders AS o ON o.customer_id = c.id
  - GROUP BY c.id, c.name
  - ORDER BY c.id;
  wrong: 1
  fix: COUNT(o.id) AS n
  decoys:
  - COUNT(c.id) AS n
  - SUM(o.id) AS n
  reference_answer: The left join keeps one row for Dev, with NULL in all the order columns. `COUNT(o.id)` skips
    that NULL.
  difficulty: 3
- key: inner-joins-distinguish-1
  concept: inner-joins
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: |-
    `books` has 4 books with the ids 1 to 4. `loans` has 5 rows. Their `book_id` values are 1, 1, 1, 3 and NULL. How many rows does this return?

    ```sql
    SELECT * FROM books AS b
    JOIN loans AS l ON l.book_id = b.id;
    ```
  answer: 4
  tolerance: 0
  unit: rows
  reference_answer: 'Only matching pairs count: three loans of book 1 and one of book 3. A left join would also
    keep books 2 and 4, and a join with no condition would give every pair.'
  difficulty: 3
- key: inner-joins-transfer-1
  concept: inner-joins
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A flight has two airports. Fill the gaps so that the query shows `AB1`, then Oslo (where it starts), then
    Lagos (where it lands).
  code: true
  text: |-
    CREATE TABLE airports (id INTEGER, city TEXT);
    CREATE TABLE flights
    (code TEXT, from_id INTEGER, to_id INTEGER);
    INSERT INTO airports VALUES
    (1, 'Lagos'), (2, 'Oslo');
    INSERT INTO flights VALUES ('AB1', 2, 1);
    SELECT f.code, a.city, b.city
    FROM flights AS f
    JOIN airports AS a ON a.id = f.{{from_id}}
    {{JOIN}} airports AS b ON b.id = f.{{to_id}};
  decoys:
  - id
  - code
  - WHERE
  replies:
  - piece: id
    note: '`flights` has no `id`. Its links to the airports are `from_id` and `to_id`.'
  - piece: code
    note: '`code` is the name of the flight. It is not the number of an airport.'
  - piece: WHERE
    note: '`WHERE` cannot bring a second copy of the table into the query.'
  reference_answer: One table can be joined twice, under two names, once for each foreign key.
  difficulty: 3
- key: outer-joins-distinguish-1
  concept: outer-joins
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: |-
    There are 4 rooms. Room 1 has bookings for 5, 6 and 1 guests, room 2 has one for 1 guest, and rooms 3 and 4 have none. How many rows does this return?

    ```sql
    SELECT * FROM rooms AS r
    LEFT JOIN bookings AS b
    ON b.room_id = r.id AND b.guests > 3;
    ```
  answer: 5
  tolerance: 0
  unit: rows
  reference_answer: 'The condition in `ON` only decides which bookings match. Room 1 has two matches, and rooms
    2, 3 and 4 stay with NULL: 5 rows. In `WHERE`, only 2 rows would be left.'
  difficulty: 3
- key: outer-joins-transfer-1
  concept: outer-joins
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A gym report should show every class with its sign ups in week 12, also classes with 0. Yoga had sign
    ups only in week 11, Box never had any, and both are missing. Fix the line.
  code: true
  lines:
  - SELECT c.name, COUNT(s.id)
  - FROM classes AS c
  - LEFT JOIN signups AS s ON s.class_id = c.id
  - WHERE s.week = 12
  - GROUP BY c.id, c.name;
  wrong: 3
  fix: AND s.week = 12
  decoys:
  - WHERE s.week = 12 OR s.week IS NULL
  - WHERE s.week = 12 OR s.week = NULL
  replies:
  - piece: WHERE s.week = 12 OR s.week IS NULL
    note: 'This brings back Box, but not Yoga: Yoga has a sign up row, and its week is 11.'
  - piece: WHERE s.week = 12 OR s.week = NULL
    note: '`= NULL` is never true, so nothing changes.'
  reference_answer: '`WHERE` removes rows after the join. As part of `ON`, the week only decides which sign ups
    count, and every class stays.'
  difficulty: 3
---

## Matching two lists {#inner-joins}
<!-- locator: Idea 1 -->
<!-- concept: inner-joins -->
<!-- level: beginner -->

You have two lists. One says: "Order 3 is from customer 2." The other says: "Customer 2 is Ben."

You put a finger on the 2 in the first list, and look for 2 in the second. Now you can say: "Order 3 is from Ben."

Doing this for the whole list is a **join**.

What about a customer with no order? In the simplest kind of join, that customer does not appear. There is nothing to put beside the name.

<!-- level: intermediate -->

A **join** pairs rows for which the condition after `ON` holds. Usually it compares a foreign key with a primary key.

`customers` has Ana (1), Ben (2), Cleo (3) and Dev (4). `orders` has four rows, for the customers 1, 1, 2 and 3.

```sql
SELECT c.name, o.id
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
ORDER BY o.id;
```

This gives Ana 1, Ana 2, Ben 3 and Cleo 4. Ana appears twice, because of the two orders. Dev has none, and is missing.

`JOIN` alone means `INNER JOIN`. The short names `c` and `o` are **aliases**.

<!-- level: advanced -->

Think of a join as all possible pairs, filtered by the condition. If you forget the condition, you really do get all pairs: 1,000 customers and 10,000 orders make 10 million rows.

So the number of rows can go up or down. Joining on a unique key gives at most one partner for each row on the other side. Joining on anything else can multiply rows, and with them every `SUM`.

Databases do not build all the pairs. They pick a method: a **nested loop** with an index for few rows, a **hash join** for large unsorted inputs, or a **merge join** when both sides are sorted.


## Keep those without a partner {#outer-joins}
<!-- locator: Idea 2 -->
<!-- concept: outer-joins -->
<!-- level: beginner -->

A teacher has a class list and a pile of homework. They want to know who handed in what.

If they only go through the pile, they never see the pupils who gave nothing. So they go through the *class list*, and write beside each name what was handed in. For some pupils that field stays blank.

A **left join** works like the second way. Everyone on the first list stays. If nothing matches, the other fields are blank.

And now a new question is easy: whose field is blank?

<!-- level: intermediate -->

`LEFT JOIN` keeps all rows of the left table, the one before the word `JOIN`. Without a partner, the right columns are NULL.

Ana has two orders, Ben and Cleo one each, and Dev none:

```sql
SELECT c.name, COUNT(o.id) AS n
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
```

This gives Ana 2, Ben 1, Cleo 1, Dev 0. With `COUNT(*)`, Dev would get 1, since there *is* a row for Dev, full of NULLs.

To find customers with no orders, add `WHERE o.id IS NULL` to a left join.

<!-- level: advanced -->

The most common mistake is a condition on the right table in `WHERE`. `WHERE o.quantity > 1` drops the rows with NULL, so the left join silently becomes an inner join. If the condition is about *which partners count*, put it in `ON`:

`LEFT JOIN orders o ON o.customer_id = c.id AND o.quantity > 1`

Now every customer stays, and only large orders are matched.

`RIGHT JOIN` is the mirror image, and `FULL JOIN` keeps the lonely rows of both sides. A full join is a good tool for comparing two lists that should be the same.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Joins Between Tables](https://www.postgresql.org/docs/current/tutorial-join.html), in the PostgreSQL tutorial.
- [Table Expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html), in the PostgreSQL manual.
