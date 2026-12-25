---
slug: fast-and-safe
title: Fast and safe
objectives:
- Read whether a query scans a table or uses an index
- Pass user input to a query in a safe way
concepts:
- query-plans
- sql-injection
exercises:
- key: query-plans-recall-1
  concept: query-plans
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a query plan show?
  options:
  - text: How the database will find the rows
    correct: true
  - text: Which rows the query has returned
    note: That is the result, not the plan.
  - text: When the query is going to be run
    note: A plan is a route, not a timetable.
  reference_answer: It lists the steps, such as a scan of a table or a search in an index.
  difficulty: 1
- key: query-plans-recall-2
  concept: query-plans
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `SCAN orders` in a plan mean?
  options:
  - text: Every row of the table is read
    correct: true
  - text: The table is checked for viruses
    note: In a plan, the word only means reading through.
  - text: Only one row of the table is read
    note: That would be a search by a key.
  reference_answer: This is fine for a small table, and costly for a large one if you need only a few rows.
  difficulty: 1
- key: query-plans-apply-1
  concept: query-plans
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A lookup by `email` among 5 million users is slow, and the plan says `SCAN users`. What should you try
    first?
  options:
  - text: An index on the column `email`
    correct: true
  - text: An index on each of the columns
    note: Each index slows down writes, and only one of them helps here.
  - text: A `LIMIT 1` at the end of the query
    note: It may stop early at times, but an address at the end, or a missing one, still needs a full read.
  reference_answer: With the index, the plan becomes a search that needs only a few steps.
  difficulty: 2
- key: sql-injection-recall-1
  concept: sql-injection
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What causes SQL injection?
  options:
  - text: User input is joined into the SQL text
    correct: true
  - text: User input is too long for the column
    note: This gives an error or a cut, but does not run foreign code.
  - text: User input is saved without a password
    note: Passwords have nothing to do with how a query is built.
  reference_answer: The database cannot tell which part came from the programmer.
  difficulty: 1
- key: sql-injection-recall-2
  concept: sql-injection
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a placeholder such as `?` do?
  options:
  - text: It keeps the value apart from the SQL
    correct: true
  - text: It guesses the value if it is missing
    note: The value must be passed. Nothing is guessed.
  - text: It hides the value with encryption
    note: Nothing is encrypted. The value is just never read as code.
  reference_answer: Whatever the text contains, it is only compared as text.
  difficulty: 1
- key: sql-injection-apply-1
  concept: sql-injection
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A page lets users pick the column to sort by, and `ORDER BY ?` does not work as hoped. What is the safe
    way?
  options:
  - text: Accept only names from a fixed list
    correct: true
  - text: Join the chosen name into the query
    note: This opens the door to injection again.
  - text: Remove all quotes from the chosen name
    note: An attack on this spot needs no quotes at all.
  reference_answer: Placeholders are for values. For names, check against a list that you wrote yourself.
  difficulty: 2
- key: sql-injection-connect-1
  concept: sql-injection
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A colleague says: "I join strings because the plan is better with the real value." What is the best answer?'
  options:
  - text: Keep the placeholder, and study the plan
    correct: true
  - text: Join the strings, as speed is what counts
    note: A leak of all the data costs far more than a slow query.
  - text: Drop the index, so both plans are the same
    note: This makes both of them slow, and does not make either one safe.
  reference_answer: Safety is not up for trade. If the plan is poor, look at the indexes and the statistics.
  difficulty: 3
- key: query-plans-do-1
  concept: query-plans
  kind: check
  dimension: application
  format: sort
  prompt: What does each line of a plan tell you?
  groups:
    Reads the whole table:
    - '`SCAN orders`'
    - '`SCAN customers`'
    Goes straight to a few rows:
    - '`SEARCH orders USING INDEX orders_customer (customer_id=?)`'
    - '`SEARCH customers USING INTEGER PRIMARY KEY (rowid=?)`'
  reference_answer: In SQLite's plans, SCAN reads everything, and SEARCH uses a key to jump.
  difficulty: 2
- key: query-plans-do-2
  concept: query-plans
  kind: check
  dimension: application
  format: order
  prompt: A page is slow. Put a sensible repair in order.
  items:
  - Find the query that takes the time
  - Look at its plan
  - Add an index that fits its condition
  - Look at the plan and the time again
  reference_answer: Look first, change one thing, and check that it helped.
  difficulty: 2
- key: query-plans-solve-3
  concept: query-plans
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Orders are often looked up by customer. Fill the gaps to create a fitting index.
  code: true
  text: |-
    CREATE {{INDEX}} orders_by_customer
    {{ON}} orders ({{customer_id}});
  decoys:
  - TABLE
  - FROM
  - quantity
  reference_answer: The index is built on the column that the condition uses.
  difficulty: 3
- key: sql-injection-do-1
  concept: sql-injection
  kind: check
  dimension: application
  format: sort
  prompt: A program looks up a user by name. Is the way safe?
  groups:
    Safe:
    - '`execute("... WHERE name = ?", (name,))`'
    Not safe:
    - '`execute("... WHERE name = ''" + name + "''")`'
    - '`execute(f"... WHERE name = ''{name}''")`'
  reference_answer: Whenever the input becomes part of the SQL text, it can change what the query does.
  difficulty: 2
- key: sql-injection-do-2
  concept: sql-injection
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the reasoning.
  text: With a {{placeholder}}, the SQL is fixed first, and the input is sent as {{data}}. So a quote in the input
    {{cannot}} end the text early.
  decoys:
  - password
  - code
  - will
  reference_answer: The two never mix, whatever the user types.
  difficulty: 2
- key: sql-injection-solve-3
  concept: sql-injection
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A user types a strange name, and the program shows all the users. It should print an empty list. Find
    the line to fix.
  code: true
  lines:
  - import sqlite3
  - db = sqlite3.connect(":memory:")
  - db.execute("CREATE TABLE users (name TEXT)")
  - db.execute("INSERT INTO users VALUES ('Ana'), ('Ben')")
  - name = "x' OR '1'='1"
  - rows = db.execute("SELECT * FROM users WHERE name = '" + name + "'")
  - print(rows.fetchall())
  wrong: 5
  fix: rows = db.execute("SELECT * FROM users WHERE name = ?", (name,))
  decoys:
  - rows = db.execute(f"SELECT * FROM users WHERE name = '{name}'")
  - rows = db.execute("SELECT * FROM users WHERE name = '?'", (name,))
  reference_answer: With the placeholder, the whole odd text is just a name, and nobody has it. An f-string only
    joins the text in another way, and quotes around the `?` turn it into plain text.
  difficulty: 3
- key: query-plans-distinguish-1
  concept: query-plans
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A table has the columns `city`, `name` and `notes`, and one index on `(city, name)`. With which conditions
    after `WHERE` can the database search with it, and not scan?
  groups:
    Search:
    - '`city = ''Oslo''`'
    - '`city = ''Oslo'' AND name = ''Ana''`'
    Scan:
    - '`name = ''Ana''`'
    - '`lower(city) = ''oslo''`'
  replies:
  - piece: '`city = ''Oslo''`'
    note: The first column of the index is enough to jump.
  - piece: '`city = ''Oslo'' AND name = ''Ana''`'
    note: Both columns of the index are given.
  - piece: '`name = ''Ana''`'
    note: The names are sorted only within each city, so there is no single place to jump to.
  - piece: '`lower(city) = ''oslo''`'
    note: The index holds the city as stored, not the result of `lower`.
  reference_answer: The index is sorted by city first, then by name. It helps when the condition gives the city
    itself.
  difficulty: 3
- key: query-plans-transfer-1
  concept: query-plans
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A weather station saves thousands of readings a minute. The table is read once a month, for a report that
    uses every row. What about indexes?
  options:
  - text: 'Add none for this: they only slow saving'
    correct: true
  - text: Index each column, so the report is fast
    note: The report needs every row, so there is nothing to jump over.
  - text: Index each column, as unused ones are free
    note: Every insert has to update every index, used or not.
  - text: Add one on the value, so saving is faster
    note: An index never makes an insert faster. It is one more thing to write.
  reference_answer: An index pays off when reads pick out a few rows. Here the report reads everything, and every
    index would slow each insert.
  difficulty: 3
- key: sql-injection-distinguish-1
  concept: sql-injection
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is this an opening for SQL injection?
  groups:
    SQL injection:
    - A search box text is glued into the SQL
    - A number from a web address is joined in
    Not SQL injection:
    - A thief guesses a weak password
    - '`?` saves a comment containing `DROP TABLE`'
  replies:
  - piece: A search box text is glued into the SQL
    note: The text can end a quote and add SQL of its own.
  - piece: A number from a web address is joined in
    note: A number field can carry words such as `OR 1=1`.
  - piece: A thief guesses a weak password
    note: This is a real attack, but the SQL is not changed.
  - piece: '`?` saves a comment containing `DROP TABLE`'
    note: With a placeholder, the words are only stored as text.
  reference_answer: It is injection when outside input can become part of the SQL text. Frightening words that are
    sent as data are harmless.
  difficulty: 3
- key: sql-injection-transfer-1
  concept: sql-injection
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: |-
    A ticket page reads `id` from the web address. The table holds 40 tickets, with the ids 1 to 40. Someone sends `7 OR 1=1` as the id. How many tickets come back?

    ```python
    sql = "SELECT * FROM tickets WHERE id = "
    rows = db.execute(sql + ticket_id)
    ```
  answer: 40
  tolerance: 0
  unit: tickets
  reference_answer: The condition becomes `id = 7 OR 1=1`, which is true for every row. No quote was needed, since
    the value was never inside quotes.
  difficulty: 3
---

## Ask for the route first {#query-plans}
<!-- locator: Idea 1 -->
<!-- concept: query-plans -->
<!-- level: beginner -->

A map app shows you the route *before* you drive. You see "42 km on small roads", and you think again.

A database can do the same. It has many ways to answer a question. It might read a whole table, row by row. Or it might use an **index**, like the index at the back of a book, and go straight to the right page.

Put a few words before your query, and the database shows its route, the **query plan**. If it says "I read all 5 million rows" for one customer, you know what to repair.

<!-- level: intermediate -->

In SQLite you write `EXPLAIN QUERY PLAN` before the query. In PostgreSQL it is `EXPLAIN`.

For `SELECT * FROM orders WHERE customer_id = 2`, SQLite first shows:

`SCAN orders`

A **scan** reads every row. Now add an index:

```sql
CREATE INDEX orders_customer ON orders (customer_id);
```

The plan changes to:

`SEARCH orders USING INDEX orders_customer (customer_id=?)`

A **search** jumps to the matching rows. Good candidates for an index are columns that you often filter or join on.

<!-- level: advanced -->

The planner estimates costs from **statistics** about the data. If it expects most of the rows to match, a scan is the right choice, as jumping around costs more than reading straight through. If statistics are out of date, the choice can be bad. In PostgreSQL, `EXPLAIN ANALYZE` *runs* the query and shows estimates beside real numbers. A large gap between them is the first thing to look for. Take care: it really executes an `UPDATE` too.

An index on `(city, name)` helps with `city` alone or with both, but hardly with `name` alone. And a function around the column, as in `WHERE lower(name) = 'ana'`, cannot use a plain index on `name`. For this you need an index on the expression.


## Data must stay data {#sql-injection}
<!-- locator: Idea 2 -->
<!-- concept: sql-injection -->
<!-- level: beginner -->

A clerk reads forms aloud to a machine. The machine does what it hears. One guest writes in the field for the name: "Ana. Also, open the safe."

The clerk reads it out. The machine opens the safe.

The mistake was to mix the *order* and the *guest's text*. A database can be tricked in the same way, if a program glues user text into a query. This is **SQL injection**.

The cure: hand over the text separately, in an envelope. The machine then knows: whatever is inside, it is only a name.

<!-- level: intermediate -->

Never build SQL by joining strings. Here the input ends the text early and adds a condition that is always true:

```python
name = "x' OR '1'='1"
query = "SELECT * FROM users WHERE name = '" + name + "'"
print(query)  # SELECT * FROM users WHERE name = 'x' OR '1'='1'
```

This returns every user. Use a **placeholder** instead:

`db.execute("SELECT * FROM users WHERE name = ?", (name,))`

The query is fixed first, and the value is sent separately. It is only ever compared as text, so the odd input finds nobody. The sign depends on the library: `?`, `%s` or `$1`.

<!-- level: advanced -->

Placeholders stand for *values*, not for names of tables or columns, nor for words like `DESC`. If a user can choose the sort column, compare the input with a fixed list of allowed names.

Escaping quotes by hand is not a safe replacement. It is easy to forget once, and the rules differ between systems. Libraries that build queries for you usually use placeholders, but nearly all have a "raw" function that does not.

Add a second line of defence: the program's database account should have only the rights that it needs. A report page that can only read cannot drop a table, whatever the input is. Stored text is not automatically safe either. If it is glued into a later query, it can strike then.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Explain Query Plan](https://www.sqlite.org/eqp.html), in the SQLite documentation.
- [SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html), an OWASP cheat sheet.
