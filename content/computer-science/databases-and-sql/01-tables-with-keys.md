---
slug: tables-with-keys
title: Tables with keys
objectives:
- Say what a row, a column and a type are
- Link two tables with a key
concepts:
- tables-and-rows
- primary-and-foreign-keys
exercises:
- key: tables-and-rows-recall-1
  concept: tables-and-rows
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does one row of a `customers` table stand for?
  options:
  - text: One customer
    correct: true
  - text: One fact about all the customers
    note: That is a column, such as the city.
  - text: One question about the customers
    note: A question is a query. It reads rows.
  reference_answer: One row is one thing, and the columns are the facts about it.
  difficulty: 1
- key: tables-and-rows-recall-2
  concept: tables-and-rows
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `DELETE FROM books` do, with no `WHERE`?
  options:
  - text: It deletes every row in the table
    correct: true
  - text: It deletes only the first row
    note: Nothing limits it to one row.
  - text: It stops with an error message
    note: It is valid SQL, and that is the danger.
  reference_answer: The condition decides which rows are affected. No condition means all of them.
  difficulty: 1
- key: tables-and-rows-apply-1
  concept: tables-and-rows
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A school table has the columns `name`, `subject1`, `subject2` and `subject3`. A pupil now takes a fourth
    subject. What is the better design?
  options:
  - text: A second table with one row per pupil and subject
    correct: true
  - text: A new column `subject4` in the same table
    note: It works until the fifth subject, and "who takes maths?" must look into every column.
  - text: One column with all the subjects in a long text
    note: The database can then no longer count or check single subjects.
  reference_answer: Things of which there can be any number belong in rows, not in columns.
  difficulty: 2
- key: primary-and-foreign-keys-recall-1
  concept: primary-and-foreign-keys
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which column makes the best primary key for customers?
  options:
  - text: A number that we assign ourselves
    correct: true
  - text: The surname of each customer
    note: Two customers can share it, and people change their names.
  - text: The city where each one lives
    note: Many customers live in one city.
  reference_answer: A key must be unique and should never have to change.
  difficulty: 1
- key: primary-and-foreign-keys-recall-2
  concept: primary-and-foreign-keys
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a foreign key hold?
  options:
  - text: The key of a row in another table
    correct: true
  - text: A password for another database
    note: '"Key" here means an identifier, not a secret.'
  - text: A copy of a whole row elsewhere
    note: It holds only the key. The facts stay in one place.
  reference_answer: 'It is a pointer: look up that row for the rest.'
  difficulty: 1
- key: primary-and-foreign-keys-apply-1
  concept: primary-and-foreign-keys
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Each city has many shops, and each shop is in one city. Where does the foreign key go?
  options:
  - text: In `shops`, as a column `city_id`
    correct: true
  - text: In `cities`, as a column `shop_id`
    note: A city would then be able to name only one shop.
  - text: In both tables, to be on the safe side
    note: The two could contradict each other. One is enough.
  reference_answer: The key goes on the "many" side, where there is exactly one value per row.
  difficulty: 2
- key: primary-and-foreign-keys-connect-1
  concept: primary-and-foreign-keys
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A table of orders repeats the customer's name and city in every row. Ana moves. What goes wrong, and what
    is the cure?
  options:
  - text: The rows can disagree; store a key instead
    correct: true
  - text: The table gets too wide; use shorter names
    note: Width is not the problem. The same fact is stored many times.
  - text: The orders are lost; delete and enter them again
    note: Nothing is lost. But some rows may show the old city.
  reference_answer: One row for Ana, and Ana's key in each order. Then a move changes one row.
  difficulty: 3
- key: tables-and-rows-do-1
  concept: tables-and-rows
  kind: check
  dimension: application
  format: blanks
  prompt: Build a table for pets, and add one. The query at the end should give Rex.
  code: true
  text: |-
    CREATE {{TABLE}} pets (name {{TEXT}}, age INTEGER);
    INSERT INTO pets (name, age) {{VALUES}} ('Rex', 4);
    SELECT name FROM pets;
  decoys:
  - FROM
  - SELECT
  - INSERT
  reference_answer: '`CREATE TABLE` lists the columns with their types. `VALUES` then gives one value for each column.'
  difficulty: 2
- key: tables-and-rows-do-2
  concept: tables-and-rows
  kind: check
  dimension: application
  format: sort
  prompt: A table `films` has one row per film. Is it a row or a column?
  groups:
    Row:
    - The film "Rain", from 2019, 95 minutes long
    - The film "Salt", from 2021, 110 minutes long
    Column:
    - The title
    - The year
    - The length in minutes
  reference_answer: A row is one whole film. A column is one fact that every film has.
  difficulty: 2
- key: tables-and-rows-solve-3
  concept: tables-and-rows
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Only the lamp should cost 35 now, but both products do. Find the line to fix.
  code: true
  lines:
  - CREATE TABLE goods (name TEXT, price INTEGER);
  - INSERT INTO goods VALUES ('lamp', 30), ('desk', 120);
  - UPDATE goods SET price = 35;
  - SELECT name, price FROM goods;
  wrong: 2
  fix: UPDATE goods SET price = 35 WHERE name = 'lamp';
  decoys:
  - UPDATE goods SET price = 35 WHERE price = 120;
  - UPDATE goods SET price = 35 LIMIT lamp;
  reference_answer: Without a `WHERE`, an update changes every row of the table.
  difficulty: 2
- key: primary-and-foreign-keys-do-1
  concept: primary-and-foreign-keys
  kind: check
  dimension: application
  format: blanks
  prompt: Each song belongs to one album. Fill the gaps so that the two tables are linked.
  code: true
  text: |-
    CREATE TABLE albums (id INTEGER {{PRIMARY KEY}}, title TEXT);
    CREATE TABLE songs (
    id INTEGER PRIMARY KEY,
    title TEXT,
    {{album_id}} INTEGER REFERENCES {{albums}}(id)
    );
    SELECT title FROM songs WHERE album_id = 1;
  decoys:
  - FOREIGN TABLE
  - song_id
  - songs
  reference_answer: 'The song points to its album: the column holds an album''s key, and `REFERENCES` names the
    table where that key lives.'
  difficulty: 2
- key: primary-and-foreign-keys-do-2
  concept: primary-and-foreign-keys
  kind: check
  dimension: application
  format: sort
  prompt: A school has pupils, teachers and classes. Each class has one teacher, and many pupils take many classes.
    Where does each fact go?
  groups:
    Table of classes:
    - The room of the class
    - The key of the class's teacher
    Table of teachers:
    - The teacher's name
    Table of enrolments:
    - One pupil's key with one class's key
  reference_answer: 'One teacher per class: a key in the class. Many to many: a table of its own, with one row per
    pair.'
  difficulty: 2
- key: primary-and-foreign-keys-solve-3
  concept: primary-and-foreign-keys
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A design for a library. Find the line that will cause trouble, and fix it.
  lines:
  - Each member has a number that the library gives out.
  - Each loan holds the number of the member.
  - Each loan also holds the member's address.
  - Each loan holds the date on which the book is due.
  wrong: 2
  fix: Each member's address is held in the table of members.
  decoys:
  - Each loan also holds the member's old addresses.
  - Each loan holds the address in capital letters.
  reference_answer: If the member moves, every old loan would have to be changed. With the key in the loan, the
    address is found in one place.
  difficulty: 3
- key: tables-and-rows-distinguish-1
  concept: tables-and-rows
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A library's table `books` has one row for each physical book. Does the change need a new row or a new
    column?
  groups:
    New row:
    - A new book arrives
    - A second copy arrives, tracked by itself
    New column:
    - Staff want to note each book's shelf
    - Record the language of every book
  replies:
  - piece: A new book arrives
    note: It is one more book, with the same facts as the others.
  - piece: Staff want to note each book's shelf
    note: The shelf is a fact that every book has, so each row gets one more field.
  - piece: A second copy arrives, tracked by itself
    note: A copy is a physical book of its own, even if its title is already listed.
  - piece: Record the language of every book
    note: No book is added. Every existing row learns one more thing.
  reference_answer: A new thing of the same sort is a row. A new fact about all the things is a column.
  difficulty: 3
- key: tables-and-rows-transfer-1
  concept: tables-and-rows
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: |-
    A bike hire shop keeps one row for each bike, and its table holds 6 bikes, among them `B2` and `B5`. These statements run. How many rows are there now?

    ```sql
    INSERT INTO bikes (code, station)
    VALUES ('B7', 'Park'), ('B8', 'Pier');
    UPDATE bikes SET station = 'Pier'
    WHERE code = 'B5';
    DELETE FROM bikes WHERE code = 'B2';
    ```
  answer: 7
  tolerance: 0
  unit: rows
  reference_answer: 6 rows, 2 added, 1 removed. The `UPDATE` changes a field of a row that is already there.
  difficulty: 3
- key: primary-and-foreign-keys-distinguish-1
  concept: primary-and-foreign-keys
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: In a clinic, `doctors.id` and `patients.id` are primary keys, and `patients.doctor_id` is a foreign key
    to `doctors.id`. One statement is wrong. Fix it.
  lines:
  - No two doctors may share an `id`.
  - No two patients may share an `id`.
  - Each `doctor_id` given must exist in `doctors`.
  - So no two patients may share a `doctor_id`.
  wrong: 3
  fix: So many patients may share a `doctor_id`.
  decoys:
  - So each `doctor_id` must equal the patient's `id`.
  - So each doctor may have only one patient.
  replies:
  - piece: So each `doctor_id` must equal the patient's `id`.
    note: The foreign key points into `doctors`. It has nothing to do with the patient's own number.
  - piece: So each doctor may have only one patient.
    note: That is the same limit in other words. A foreign key alone does not set it.
  reference_answer: 'A primary key must be different in every row. A foreign key may repeat: many patients, one
    doctor.'
  difficulty: 3
- key: primary-and-foreign-keys-transfer-1
  concept: primary-and-foreign-keys
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A firm keeps everyone in one table, and each person's manager is in that table too. Fill the gaps. The
    query lists the people whose manager has the number 1.
  code: true
  text: |-
    CREATE TABLE staff (
    id INTEGER {{PRIMARY KEY}},
    name TEXT,
    manager_id INTEGER REFERENCES {{staff}}(id)
    );
    INSERT INTO staff VALUES
    (1, 'Ada', NULL), (2, 'Ben', 1),
    (3, 'Cleo', 1), (4, 'Dev', 2);
    SELECT name FROM staff
    WHERE {{manager_id}} = 1;
  decoys:
  - FOREIGN KEY
  - managers
  - id
  replies:
  - piece: FOREIGN KEY
    note: '`id` is the number that identifies this row. It does not point anywhere.'
  - piece: managers
    note: There is no such table. Managers are rows of `staff`.
  - piece: id
    note: '`id = 1` finds the person numbered 1, not the people who report to that person.'
  reference_answer: A foreign key may point into its own table. The row holds the number of another row in `staff`.
  difficulty: 3
---

## A card box with fixed fields {#tables-and-rows}
<!-- locator: Idea 1 -->
<!-- concept: tables-and-rows -->
<!-- level: beginner -->

A small shop keeps a box of cards, one for each customer. Every card has the same fields: name and city.

One card is one customer. If a customer moves, you change one card.

A **table** in a database is like this box. Each **row** is one card. Each **column** is one field.

You also say what each field may hold: text, a whole number, a date. This is the **type**. So nobody can put "blue" in the field for a price.

<!-- level: intermediate -->

You define a table with its columns and types, and then add rows. The language is **SQL**.

```sql
CREATE TABLE books (title TEXT, pages INTEGER);
INSERT INTO books (title, pages) VALUES ('Dune', 412);
INSERT INTO books (title, pages) VALUES ('Emma', 474);
SELECT title FROM books WHERE pages > 450;
```

This gives one row: Emma.

`UPDATE books SET pages = 480 WHERE title = 'Emma'` changes rows, and `DELETE FROM books WHERE title = 'Dune'` removes them. Without a `WHERE`, both of them act on *every* row.

A table has no built-in order. If the order matters, ask for it with `ORDER BY`.

<!-- level: advanced -->

Systems differ in how strict types are. PostgreSQL refuses text in an integer column. SQLite by default tries to convert it, and stores it as text if it cannot, unless the table is declared `STRICT`.

Choose types with care. Money in a floating-point column gives small rounding errors, so use an exact decimal type or whole cents. Store moments in time with a time zone, or in UTC.

A good test for a design is to finish the sentence "one row is one ...". If the answer needs an "or", there are probably two tables hiding in one.


## A number of your own {#primary-and-foreign-keys}
<!-- locator: Idea 2 -->
<!-- concept: primary-and-foreign-keys -->
<!-- level: beginner -->

Two customers are called Ana Diaz. Which one ordered the lamp?

Names repeat, and they change. So the shop gives every customer a number. Number 17 is one person, for ever.

This number is the **primary key**. No two rows have the same one.

On each order, the shop writes "customer 17". It does not copy the name and the city. A number that points to a row in another table is a **foreign key**. It says: look there for the rest.

<!-- level: intermediate -->

The primary key identifies a row: it is unique and never NULL. A foreign key column holds a value that exists as a key in another table.

```sql
CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE novels (
    id INTEGER PRIMARY KEY,
    title TEXT,
    author_id INTEGER REFERENCES authors(id)
);
```

One author can have many novels, so the foreign key goes on the "many" side: in `novels`.

For "many to many", such as pupils and courses, use a third table with two foreign keys: one row per pair.

<!-- level: advanced -->

A key with a meaning, such as a tax number or an e-mail address, is a **natural key**. A made-up number is a **surrogate key**. Natural keys look handy, but turn out to change, or to be missing, more often than planned.

The foreign key also protects the data: an order for customer 99 is refused if there is no such customer. What happens when a customer is deleted is up to you: refuse (the default), delete the orders too (`ON DELETE CASCADE`), or set the column to NULL.

Two traps: SQLite only checks foreign keys if you switch this on for each connection, and PostgreSQL does not create an index on the referencing column for you.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Creating a New Table](https://www.postgresql.org/docs/current/tutorial-table.html), in the PostgreSQL tutorial.
- [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html), in the PostgreSQL manual, for keys.
