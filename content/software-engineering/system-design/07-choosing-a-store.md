---
slug: choosing-a-store
title: Choosing a store
objectives:
- Choose a kind of database from the questions it has to answer
- Split a database by subject, and decide when an extra copy pays
concepts:
- sql-or-nosql
- federation-and-denormalisation
exercises:
- key: sql-or-nosql-recall-1
  concept: sql-or-nosql
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should you look at first when you choose a database?
  options:
  - text: The questions that the app will ask
    correct: true
  - text: The number of people in your company
    note: The data does not care how many colleagues you have.
  - text: The year in which the product came out
    note: New or old says nothing about how it fits.
  reference_answer: The access pattern decides which kind fits.
  difficulty: 1
- key: sql-or-nosql-recall-2
  concept: sql-or-nosql
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which family fits log-in sessions that are always looked up by their id?
  options:
  - text: Key-value
    correct: true
  - text: Graph
    note: It is for following links. A session has none to follow.
  - text: Wide-column
    note: It would work, but it is built for huge, sorted groups of rows.
  reference_answer: One known key gives one value, which is the simplest kind of lookup.
  difficulty: 1
- key: sql-or-nosql-apply-1
  concept: sql-or-nosql
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop takes 200 orders a minute. Each order changes the stock and the payment together. The owner wants
    new kinds of report later. What fits?
  options:
  - text: A relational database
    correct: true
  - text: A key-value store
    note: Reports would have to read every value, and nothing links stock and payment.
  - text: A wide-column store
    note: 200 orders a minute are few, and each new report would need a new table.
  reference_answer: Transactions, unplanned questions and a small load all point to a relational database.
  difficulty: 2
- key: federation-and-denormalisation-recall-1
  concept: federation-and-denormalisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does federation split a database?
  options:
  - text: By subject, such as users and products
    correct: true
  - text: By rows, such as users A to M and N to Z
    note: That is partitioning.
  - text: By age, such as old rows and new rows
    note: That is archiving, also a split of rows.
  reference_answer: Each part has its own tables and its own load.
  difficulty: 1
- key: federation-and-denormalisation-recall-2
  concept: federation-and-denormalisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you trade in denormalisation?
  options:
  - text: More work for each write, less for each read
    correct: true
  - text: More work for each read, less for each write
    note: It is the other way round.
  - text: More safety for the data, less speed for both
    note: A second copy can be wrong, so it does not add safety.
  reference_answer: It pays when reads are far more frequent than writes.
  difficulty: 1
- key: federation-and-denormalisation-apply-1
  concept: federation-and-denormalisation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page shows a count that takes 30 ms to compute. A stored count takes 1 ms. The page is read 100 times
    a second. How much database work do you save each second, if you ignore the writes?
  answer: 2900
  tolerance: 0
  unit: ms
  reference_answer: That is 2.9 seconds of work in each second, which would keep about three processor cores busy.
  difficulty: 2
- key: federation-and-denormalisation-connect-1
  concept: federation-and-denormalisation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Orders and products now live in separate relational databases. The order list shows 50 product names,
    and makes 50 extra calls for them. What helps most?
  options:
  - text: Store the product's name with each order line
    correct: true
  - text: Move all the orders into a graph database
    note: The names would still be in another database.
  - text: Give the products database a second leader
    note: The list would still make 50 calls.
  reference_answer: The join is no longer possible, so a copy of the one fact that is needed takes its place.
  difficulty: 3
- key: sql-or-nosql-do-1
  concept: sql-or-nosql
  kind: check
  dimension: application
  format: sort
  prompt: Which family fits the main question best?
  groups:
    Key-value:
    - Get the basket for this session id
    Wide-column:
    - Get the last hour of device 7, out of billions of readings
    Graph:
    - Find everybody linked to Ana, over any number of steps
  reference_answer: The question decides, and not the topic of the data.
  difficulty: 2
- key: sql-or-nosql-do-2
  concept: sql-or-nosql
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps.
  text: A key-value store finds one basket by its {{id}} in one step. To find all baskets with a red hat, it must
    {{read every basket}}. A relational database can do this quickly with {{an index}}.
  decoys:
  - colour
  - guess the key
  - a backup
  reference_answer: A store is quick for the questions it was built for, and slow for the rest.
  difficulty: 2
- key: sql-or-nosql-solve-3
  concept: sql-or-nosql
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Four decisions for a new site. Find the one that does not fit, and fix it.
  lines:
  - 'Orders and payments: relational, as they change together.'
  - 'Sessions: key-value, as the id is always known.'
  - 'Links between people, any number of steps: key-value, as it is quick.'
  - 'Product pages: document, as each is read as a whole.'
  wrong: 2
  fix: 'Links between people, any number of steps: graph, as it follows links.'
  decoys:
  - 'Links between people, any number of steps: wide-column, as it takes many writes.'
  - 'Links between people, any number of steps: document, as a person is one record.'
  reference_answer: Following links to any depth is what a graph database is made for.
  difficulty: 2
- key: federation-and-denormalisation-do-1
  concept: federation-and-denormalisation
  kind: check
  dimension: application
  format: sort
  prompt: Federation or denormalisation?
  groups:
    Federation:
    - The forum moves to a database of its own
    - Users and products each get their own leader
    Denormalisation:
    - Each post stores its number of likes
    - Each order line keeps the product's name
  reference_answer: The first moves tables apart. The second keeps a fact twice.
  difficulty: 2
- key: federation-and-denormalisation-do-2
  concept: federation-and-denormalisation
  kind: check
  dimension: application
  format: blanks
  prompt: Each like is stored, and the post keeps a count as well. Fill the gaps so that the program prints 2 2.
  code: true
  text: |-
    likes = []
    post = {"like_count": 0}
    def like(user):
        likes.{{append}}(user)
        post["like_count"] {{+=}} {{1}}
    like("ana"); like("ben")
    print(len(likes), post["like_count"])
  decoys:
  - remove
  - -=
  - '0'
  reference_answer: Both places change in the same step, so they stay equal.
  difficulty: 2
- key: federation-and-denormalisation-solve-3
  concept: federation-and-denormalisation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A comment is deleted, but the stored count is not changed. The program should print 1 1. Find the line
    to fix.
  code: true
  lines:
  - comments = ["a", "b"]
  - count = 2
  - 'def delete(c):'
  - '    global count'
  - '    comments.remove(c)'
  - delete("a")
  - print(len(comments), count)
  wrong: 4
  fix: '    comments.remove(c); count -= 1'
  decoys:
  - '    comments.remove(c); count = 0'
  - '    count -= 1'
  reference_answer: Whoever changes the fact must change its copy too.
  difficulty: 3
---

## What will you ask it? {#sql-or-nosql}
<!-- locator: Idea 1 -->
<!-- concept: sql-or-nosql -->
<!-- level: beginner -->

At the theatre, you give your coat away and get a ticket with a number. Later, one look at the number, and you have your coat. Quick!

But ask, "Which coats are red?" Now somebody must look at them all.

A library is different. You can search by title, by author or by year. That takes more work to set up, but it can answer questions that nobody planned.

Neither is better. It depends on what you will ask. So before you choose where to keep your data, write down the questions.

<!-- level: intermediate -->

Begin with the **access pattern**: what is read and written, by which key, and how often. A **relational** (SQL) database is a good default, with transactions, joins and room for unplanned questions.

"NoSQL" covers four other families:

- **Key-value** (Redis): one value for one known key, such as a session.
- **Document** (MongoDB): a record that is read as a whole, such as a product page.
- **Wide-column** (Cassandra): very many writes, grouped by a key and sorted, such as sensor readings.
- **Graph** (Neo4j): links followed to any depth.

Example: 500,000 sensor readings a second, always asked as "the last hour of device 7", suit a wide-column store. At 50 a second, one PostgreSQL table is enough.

<!-- level: advanced -->

Older texts, the primer among them, say that most NoSQL stores have no real transactions. Check this for each product today. MongoDB and DynamoDB have both had transactions over several records since 2018. On the other side, PostgreSQL stores and indexes JSON, and databases such as Spanner and CockroachDB spread SQL tables over many machines. The label "NoSQL" tells you little. Ask about the access pattern, the transactions, and what happens when a machine fails.

In a wide-column store, you design one table for each question, and write the data several times. A new question may need a new table and a long copying job.

Do not confuse *wide-column* with *column-oriented* storage. The first groups the values of a row under a key. The second keeps one column of all rows together, for reports.

Each extra database has to be backed up, updated and understood by somebody at night. Two are often one too many.


## Split by subject, copy for speed {#federation-and-denormalisation}
<!-- locator: Idea 2 -->
<!-- concept: federation-and-denormalisation -->
<!-- level: beginner -->

A town library is full. People queue at the only desk.

One idea: give *music*, *maps* and *books* a house each. Every house has its own desk, so the queues are shorter. But if you want a book about a song, you must walk to two houses.

Another idea: hang up a list, "The ten most borrowed books". Nobody has to count any more. But somebody must correct the list each time a book goes out.

Both ideas make reading quicker. Both have a price, and you should know it before you start.

<!-- level: intermediate -->

**Federation** splits a database by subject: users, products, forum. Each part has its own load and its own leader. In return, you lose joins and simple transactions across the parts.

**Denormalisation** keeps an extra copy of a fact where it is read. Compute whether it pays. Say that a join takes 20 ms and reading a copy takes 2 ms, but each write then costs 10 ms where it was 2:

```python
reads, writes = 1000, 1
print(reads * 20 + writes * 2)  # 20002
print(reads * 2 + writes * 10)  # 2010
```

With 1,000 reads for each write, the database does a tenth of the work.

Change the fact and its copy in one transaction, or let the database keep the copy as a **materialised view**.

<!-- level: advanced -->

Try the cheaper steps first: an index, a cache, a follower for reads. Then split by subject. Partitioning, which splits the *rows* of one table, comes last, since it changes nearly every query.

Federation helps little if one table causes most of the load. That table stays just as busy in its new home.

A materialised view is not always current. In PostgreSQL it changes only when you run `REFRESH MATERIALIZED VIEW`. Some other databases can update theirs with each write, which makes the writes slower.

After a split, a copy may live in another database, and no transaction spans both. The usual way is to send each change as an event, and to accept that the copy is a moment late. Decide which database holds the truth, and never write to the copy directly.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Database](https://github.com/donnemartin/system-design-primer#database), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
- [Materialized views](https://www.postgresql.org/docs/current/rules-materializedviews.html), in the PostgreSQL documentation.
