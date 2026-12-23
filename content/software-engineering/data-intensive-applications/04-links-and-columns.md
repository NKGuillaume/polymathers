---
slug: links-and-columns
title: Links and columns
objectives:
- Recognise data that is mostly about links
- Explain why reports run faster on columns than on rows
concepts:
- graph-data-models
- column-oriented-storage
exercises:
- key: graph-data-models-recall-1
  concept: graph-data-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the two building blocks of a graph?
  options:
  - text: Vertices and edges
    correct: true
  - text: Rows and columns
    note: These are the parts of a table.
  - text: Keys and documents
    note: These belong to a document store.
  reference_answer: Things are vertices, and the links between them are edges.
  difficulty: 1
- key: graph-data-models-recall-2
  concept: graph-data-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which question is hard to write with a fixed number of joins?
  options:
  - text: All the parts inside a machine, at any depth
    correct: true
  - text: The supplier of one given part
    note: One join is enough.
  - text: The number of parts that each supplier sells
    note: One join and a `GROUP BY` do it.
  reference_answer: Parts contain parts, and you do not know in advance how deep it goes.
  difficulty: 1
- key: graph-data-models-apply-1
  concept: graph-data-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An app stores invoices. Each is shown whole, with its own lines, and nothing links one to another. Is
    a graph database a good choice?
  options:
  - text: No, there are hardly any links to follow
    correct: true
  - text: Yes, because an invoice is related to its lines
    note: This is a small tree. A document or two tables fit well.
  - text: Yes, because graphs can store any data at all
    note: They can, but that does not make them the best fit.
  reference_answer: The benefit of a graph appears when queries walk along links.
  difficulty: 2
- key: column-oriented-storage-recall-1
  concept: column-oriented-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does column storage keep together on disk?
  options:
  - text: All values of one column
    correct: true
  - text: All values of one row
    note: That is row storage.
  - text: All rows that were added on the same day
    note: The time of writing plays no part in the idea.
  reference_answer: A query then reads only the columns that it needs.
  difficulty: 1
- key: column-oriented-storage-recall-2
  concept: column-oriented-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which task suits column storage?
  options:
  - text: The average price over 200 million sales
    correct: true
  - text: Changing the address of one customer
    note: This touches one row, so row storage suits it.
  - text: Showing one order with all its details
    note: All columns of one row are wanted here.
  reference_answer: 'Few columns, very many rows: that is analysis.'
  difficulty: 1
- key: column-oriented-storage-apply-1
  concept: column-oriented-storage
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A table takes up 1,000 GB and has 50 columns of equal size. A report uses 3 of them. How much does column
    storage read, without compression?
  answer: 60
  tolerance: 0
  unit: GB
  reference_answer: Each column takes 20 GB, and three of them 60 GB. Row storage would read all 1,000 GB.
  difficulty: 2
- key: column-oriented-storage-connect-1
  concept: column-oriented-storage
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A shop has three jobs: show one order, find everybody who was invited by a customer, directly or through
    others, and add up the sales of five years. Which order of stores fits them best?'
  options:
  - text: Rows, then a graph, then columns
    correct: true
  - text: Columns, then rows, then a graph
    note: One order needs all the columns of a single row.
  - text: A graph, then columns, then rows
    note: The sum needs a few columns of very many rows.
  reference_answer: One record as a whole, links to an unknown depth, and a sum over few columns.
  difficulty: 3
- key: graph-data-models-do-1
  concept: graph-data-models
  kind: check
  dimension: application
  format: sort
  prompt: A map of a railway is stored as a graph. What is what?
  groups:
    Vertex:
    - The station Ulm
    - The station Bern
    Edge:
    - The track from Ulm to Bern
    - The track from Bern to Rome
  reference_answer: Things are vertices. What connects two things is an edge.
  difficulty: 2
- key: graph-data-models-do-2
  concept: graph-data-models
  kind: check
  dimension: application
  format: blanks
  prompt: Rosa is a parent of Ivo, and Ivo is a parent of Mai. We look for all the descendants of Rosa.
  text: One step from Rosa leads to {{Ivo}}. Two steps lead to {{Mai}}. A search that stops after one step finds
    {{one}} of her two descendants.
  decoys:
  - both
  - none
  - Rosa
  reference_answer: Follow the edges until there are none left.
  difficulty: 2
- key: graph-data-models-solve-3
  concept: graph-data-models
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'The dictionary says which parts are inside which. Fill the gaps so that the program prints all parts
    of the bike: [''chain'', ''rim'', ''wheel''].'
  code: true
  text: |-
    inside = {"bike": ["wheel", "chain"], "wheel": ["rim"]}
    def parts(thing):
        found = []
        for p in inside.get(thing, []):
            found += [{{p}}] + {{parts}}(p)
        return {{found}}
    print(sorted(parts("bike")))
  decoys:
  - thing
  - inside
  - sorted
  reference_answer: Each part is added, and then the parts inside it. The function calls itself, so the depth need
    not be known.
  difficulty: 3
- key: column-oriented-storage-do-1
  concept: column-oriented-storage
  kind: check
  dimension: application
  format: sort
  prompt: Row storage or column storage?
  groups:
    Rows:
    - Load the profile of user 81
    - Save a new order
    Columns:
    - Total sales for each month since 2015
    - The average age of 9 million customers
  reference_answer: One whole record suits rows. One or two facts about very many records suit columns.
  difficulty: 2
- key: column-oriented-storage-do-2
  concept: column-oriented-storage
  kind: check
  dimension: application
  format: blanks
  prompt: 'A column holds these values, one after the other: 4 4 4 9 9 4. Write it as runs.'
  text: The number 4 comes {{three}} times, then 9 comes {{twice}}, then 4 comes {{once}}.
  decoys:
  - four times
  - six times
  - never
  reference_answer: A run ends as soon as the value changes. So the last 4 starts a new run. Sorting first would
    give longer runs.
  difficulty: 2
- key: column-oriented-storage-solve-3
  concept: column-oriented-storage
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'The table is stored by column. The program should print the whole second row: (''Ben'', 41). Find the
    line to fix.'
  code: true
  lines:
  - names = ["Ana", "Ben", "Cy"]
  - ages = [35, 41, 28]
  - row = 1
  - print((names[row], sorted(ages)[row]))
  wrong: 3
  fix: print((names[row], ages[row]))
  decoys:
  - print((sorted(names)[row], sorted(ages)[row]))
  - print((names[row], ages[0]))
  reference_answer: Values belong together because they have the same position. Sorting one column by itself destroys
    this.
  difficulty: 3
---

## Dots and arrows {#graph-data-models}
<!-- locator: Idea 1 -->
<!-- concept: graph-data-models -->
<!-- level: beginner -->

Draw your family on paper. Each person is a dot. Each "is a parent of" is an arrow.

Now ask: "Who are all the descendants of my great-grandmother?" Put your finger on her dot. Follow the arrows, and then the next arrows, until there are none left.

You did not know beforehand how many steps it would take. That is no trouble on paper, because the arrows are there to follow.

Some data is like this: the links matter more than the things. Roads, friends and web pages are examples.

<!-- level: intermediate -->

A **graph** has **vertices** (the things) and **edges** (the links). In a **property graph**, both can carry details, and each edge has a label such as `PARENT_OF`.

A query describes a pattern. In the Cypher language, `*1..` means "one step or more":

```
MATCH (a {name: 'Rosa'})-[:PARENT_OF*1..]->(d)
RETURN d.name
```

Tables can hold a graph too: one table of vertices and one of edges. But each step is a join, and here the number of joins is not known in advance. SQL solves this with a **recursive query**, `WITH RECURSIVE`, which is longer to write.

<!-- level: advanced -->

Another form is the **triple**: subject, predicate, object, as in (Rosa, parent of, Ivo). It is used by RDF stores and queried with SPARQL. The two forms can express much the same things.

A graph needs no fixed plan of what may be linked to what, so it is easy to add a new kind of edge. The price: nothing stops a wrong edge either, unless you add rules.

Do not choose a graph database merely because your data has relations. All data has. The sign to look for is a question that follows links to a *varying* depth. For two or three known steps, joins in a relational database do well.


## Read only what you need {#column-oriented-storage}
<!-- locator: Idea 2 -->
<!-- concept: column-oriented-storage -->
<!-- level: beginner -->

A school keeps one card for each pupil: name, address, birthday, shoe size, and fifty more facts. "What is the average shoe size?" You have to pick up every card, only to read one small number on it.

Now imagine a second set of lists: one sheet with only the names, one with only the shoe sizes. You take a single sheet, and add up.

But when a new pupil arrives, you must write on every sheet.

Cards are good for looking up *one pupil*. Sheets are good for questions about *everybody*.

<!-- level: intermediate -->

Two kinds of work differ:

- **Transactions** (OLTP): read or change a few rows, found by key.
- **Analysis** (OLAP): read a few columns of very many rows, and add them up.

**Row storage** keeps each row together. **Column storage** keeps each column together, with all columns in the same row order, so that the 5th value in each belongs to the 5th row.

A table has 100 columns of equal size, and a report uses 4. Column storage reads 4% of the data.

Columns also **compress** well, because similar values stand side by side. **Run-length encoding** turns 7 7 7 7 2 2 into "7 four times, 2 twice".

<!-- level: advanced -->

Sorting the rows makes long runs, at least in the first sort column. But the *whole rows* must be sorted, not each column on its own, or nobody could tell which values belong together.

Writing is the weak side. Putting one row into the middle of compressed, sorted columns would mean rewriting them. So new rows are first collected in memory and then merged in bulk, just as in log-structured storage.

Companies often copy data from the running systems into a separate **data warehouse**. Then a heavy report cannot slow down the shop. The copy is a little older, which is fine for most reports.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapters on data models, and on storage and retrieval.
- [What is a graph database?](https://neo4j.com/docs/getting-started/graph-database/) in the Neo4j documentation.
- [Why DuckDB](https://duckdb.org/why_duckdb): the reasons behind a database made for analysis.
