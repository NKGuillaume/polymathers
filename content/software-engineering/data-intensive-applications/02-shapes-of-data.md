---
slug: shapes-of-data
title: Tables or documents
objectives:
- Choose between a relational and a document model for a given use
- Decide when to copy data and when to refer to it
concepts:
- relational-and-document-models
- normalisation
exercises:
- key: relational-and-document-models-recall-1
  concept: relational-and-document-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the document model do well?
  options:
  - text: It loads a whole nested record in one go
    correct: true
  - text: It answers questions that link many records
    note: That is the strength of joins in a relational database.
  - text: It makes sure that each fact is stored once
    note: Documents often hold copies.
  reference_answer: A record that is used as a whole is kept as a whole.
  difficulty: 1
- key: relational-and-document-models-recall-2
  concept: relational-and-document-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "schema-on-read" mean?
  options:
  - text: The code that reads the data assumes the structure
    correct: true
  - text: The data has no structure at all
    note: There is one. It is just not checked by the database.
  - text: The database checks the structure at each write
    note: That is schema-on-write.
  reference_answer: The schema has not gone away. It has moved into the reading code.
  difficulty: 1
- key: relational-and-document-models-apply-1
  concept: relational-and-document-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You are building a system for students, courses and who takes what. Which model fits best?
  options:
  - text: Relational, because students and courses link many-to-many
    correct: true
  - text: Document, with each course's students nested inside it
    note: Then listing one student's courses means searching all the courses.
  - text: Document, with a full copy of each course in each student
    note: A change to one course would touch hundreds of records.
  reference_answer: Many-to-many links are what joins are made for.
  difficulty: 2
- key: normalisation-recall-1
  concept: normalisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is normalised data?
  options:
  - text: Data in which each fact is stored in one place
    correct: true
  - text: Data that has been sorted by its key
    note: Sorting is about order, not about copies.
  - text: Data in which each record holds everything it needs
    note: That is denormalised.
  reference_answer: Other records refer to the fact by its id.
  difficulty: 1
- key: normalisation-recall-2
  concept: normalisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the cost of keeping copies of a fact?
  options:
  - text: Every change must reach all copies
    correct: true
  - text: Reading becomes slower
    note: Reading usually gets faster. That is why people make copies.
  - text: The fact cannot be changed any more
    note: It can, but in several places.
  reference_answer: If one copy is missed, the data contradicts itself.
  difficulty: 1
- key: normalisation-apply-1
  concept: normalisation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop's order table stores only a product id. Next month the product's price goes up. What goes wrong?
  options:
  - text: Old orders seem to have cost the new price
    correct: true
  - text: The old orders lose their product
    note: The id still points to it.
  - text: Nothing, because the data is normalised
    note: The price paid is a separate fact, and it was never stored.
  reference_answer: '"Price now" and "price when sold" are two facts. The order needs its own.'
  difficulty: 2
- key: relational-and-document-models-connect-1
  concept: relational-and-document-models
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Each post in a feed shows its author's name. Posts are read a million times for each time a name changes.
    Which design is reasonable?
  options:
  - text: Keep it in one table, with copies in the posts that a job updates
    correct: true
  - text: Keep the name only in the posts, with no other record of it
    note: Then nothing says which copy is right.
  - text: Never let anybody change their name
    note: This solves a storage problem by giving users a worse product.
  reference_answer: Copy for reading speed, but keep one system of record from which copies can be rebuilt.
  difficulty: 3
- key: relational-and-document-models-do-1
  concept: relational-and-document-models
  kind: check
  dimension: application
  format: sort
  prompt: Which model suits each case better?
  groups:
    Document:
    - A CV that is always shown as a whole
    - A form with nested answers
    Relational:
    - Students and the courses they take
    - Questions that link orders, products and customers
  reference_answer: Trees that are loaded whole suit documents. Many-to-many links suit tables.
  difficulty: 2
- key: relational-and-document-models-do-2
  concept: relational-and-document-models
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the comparison.
  text: Loading one document fetches everything {{at once}}. Relational data is put together with {{joins}}. The
    document model has a schema too, but it is checked when the data is {{read}}.
  decoys:
  - never
  - indexes
  - deleted
  reference_answer: The code that reads always expects some structure.
  difficulty: 2
- key: relational-and-document-models-solve-3
  concept: relational-and-document-models
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A design for a library system. Find the weak choice and fix it.
  lines:
  - Each member is one record.
  - Each book is one record.
  - Each member holds full copies of the books they borrowed.
  - To see who has a book, look it up by its id.
  wrong: 2
  fix: A loans table links member ids to book ids.
  decoys:
  - Each book holds full copies of its members.
  - Members and books are kept in one single record.
  reference_answer: Loans are many-to-many. With copies, "who has this book?" means searching every member.
  difficulty: 2
- key: normalisation-do-1
  concept: normalisation
  kind: check
  dimension: application
  format: sort
  prompt: What does each design make easier?
  groups:
    One place for each fact:
    - Correcting a misspelt city name
    - Knowing which value is right
    Copies where they are read:
    - Showing a page without joins
    - Serving millions of reads
  reference_answer: One place is good for changes. Copies are good for reading.
  difficulty: 2
- key: normalisation-do-2
  concept: normalisation
  kind: check
  dimension: application
  format: order
  prompt: A cached copy of a name is used on many pages. Put a safe update in order.
  items:
  - Change the name in the system of record
  - Record that the copies are out of date
  - A background job rewrites the copies
  - Any missed copy can be rebuilt from the record
  reference_answer: The original comes first. The copies can always be derived from it.
  difficulty: 2
- key: normalisation-solve-3
  concept: normalisation
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Should this be a reference or its own copy?
  groups:
    Reference by id:
    - The author of a post
    - The customer's current email address
    Own copy:
    - The price on an old invoice
    - The delivery address used for a past order
  reference_answer: Facts about a past moment must not change when the present does.
  difficulty: 2
---

## Same facts, two shapes {#relational-and-document-models}
<!-- locator: Idea 1 -->
<!-- concept: relational-and-document-models -->
<!-- level: beginner -->

Think of a CV. You could keep it as one page with everything on it: name, jobs, schools. That is a **document**. To show the CV, take one page.

Or you could keep three card boxes: people, jobs and schools, with notes that link the cards. That is the **relational** way. To show one CV you gather cards. But a question such as "who went to this school?" is now easy.

Neither is better. Ask how the data will be used.

<!-- level: intermediate -->

The **document** model fits data that is a tree and is loaded as a whole: one-to-many, few links between records. Everything is in one place, which is called good **locality**.

The **relational** model fits many-to-one and many-to-many relationships. Joins let you ask questions you did not plan for.

"Schemaless" really means **schema-on-read**: the structure is not checked when writing, but the code that reads still expects one. A relational database has **schema-on-write**.

<!-- level: advanced -->

The two have moved closer. PostgreSQL and MySQL store and index JSON, and several document databases support joins. The choice is often per column and not per system.

If most of your queries follow chains of links of unknown length, as in "friends of friends of friends", a **graph** model expresses them more directly. SQL can do this with recursive common table expressions, but clumsily. Locality has a limit too: a document is usually loaded and rewritten as a whole, so very large or often changed documents perform badly.


## Write it once {#normalisation}
<!-- locator: Idea 2 -->
<!-- concept: normalisation -->
<!-- level: beginner -->

You write your friend's address in five notebooks. Then your friend moves. You update four, and forget one. Now two addresses are in circulation, and you do not know which is right.

The other way: write the address in *one* place, and in the rest write "see address book".

- One place: easy to change, one extra step to read.
- Many copies: quick to read, easy to get wrong.

<!-- level: intermediate -->

In **normalised** data each fact is stored once, and others refer to it by id. In **denormalised** data the fact is copied to where it is read.

An id has no meaning to people, so it never needs to change. A name does.

Denormalising is a trade: you do more work on each write to save work on each read. That pays when reads are far more common than writes, and when somebody is responsible for keeping the copies in step.

<!-- level: advanced -->

Treat copies as **derived data**, like an index or a cache: one system of record holds the truth, and everything else can be rebuilt from it. The trouble starts when two places both claim to be the original.

Not every copy is a denormalisation. An invoice should hold the price *at the time of sale*. If it only refers to the product, a later price change rewrites history. That is a different fact, "the price on that day", and deserves its own column.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on data models and query languages.
- [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html): tables and joins in practice.
