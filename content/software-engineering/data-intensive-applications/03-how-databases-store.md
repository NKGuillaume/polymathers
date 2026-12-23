---
slug: how-databases-store
title: Inside a storage engine
objectives:
- Explain why adding to a log makes writing fast
- Say what an index speeds up and what it slows down
concepts:
- log-structured-storage
- b-tree-indexes
exercises:
- key: log-structured-storage-recall-1
  concept: log-structured-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is adding to the end of a file fast?
  options:
  - text: The disk writes one block after another
    correct: true
  - text: The file is always held in memory
    note: The log is on disk. That is what saves it from a crash.
  - text: Nothing has to be written until later
    note: The log is written at once.
  reference_answer: Writing in sequence avoids searching for the old value.
  difficulty: 1
- key: log-structured-storage-recall-2
  concept: log-structured-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does compaction do?
  options:
  - text: It merges files and keeps only the latest versions
    correct: true
  - text: It squeezes text so that it takes less space
    note: That is compression. The two can be used together.
  - text: It moves files to another machine
    note: That would be replication or rebalancing.
  reference_answer: Without it, old versions would pile up for ever.
  difficulty: 1
- key: log-structured-storage-apply-1
  concept: log-structured-storage
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In an LSM-tree, a key was deleted, but an old file still holds its value. Why does a read not return it?
  options:
  - text: A newer file holds a tombstone for that key
    correct: true
  - text: The old file was changed when the key was deleted
    note: Files are never changed after they are written.
  - text: Reads begin with the oldest file
    note: They begin with the newest.
  reference_answer: The read meets the marker first and stops there.
  difficulty: 2
- key: b-tree-indexes-recall-1
  concept: b-tree-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does adding an index usually do?
  options:
  - text: Faster reads and slower writes
    correct: true
  - text: Makes both reads and writes faster
    note: Every write must also update the index.
  - text: Changes the results of the queries
    note: Results stay the same. Only the way to them changes.
  reference_answer: An index is extra data that has to be kept up to date.
  difficulty: 1
- key: b-tree-indexes-recall-2
  concept: b-tree-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can a B-tree find one key among billions in a few steps?
  options:
  - text: Each page narrows the search to one child in hundreds
    correct: true
  - text: It keeps all the keys in memory
    note: Most of the pages are on disk.
  - text: It checks the keys one after another, very quickly
    note: That would be a scan of everything.
  reference_answer: The number of steps grows with the logarithm of the size.
  difficulty: 1
- key: b-tree-indexes-apply-1
  concept: b-tree-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A table has an index on (city, age). Which query does it help least?
  options:
  - text: Everybody aged 30
    correct: true
  - text: Everybody who lives in Oslo
    note: City comes first in the index, so all of Oslo lies together.
  - text: Everybody in Oslo aged 30
    note: This uses both columns, in order.
  reference_answer: People aged 30 are spread over all the cities in the index.
  difficulty: 2
- key: b-tree-indexes-connect-1
  concept: b-tree-indexes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A sensor service takes in 200,000 readings a second and is rarely asked for one. Which engine is the natural
    first choice?
  options:
  - text: An LSM-tree, which writes in sequence
    correct: true
  - text: A B-tree with an index on every column
    note: Each write would have to change a page in every index.
  - text: No storage engine, only memory
    note: A restart would then lose everything.
  reference_answer: Heavy writing and little reading is the case that log-structured storage was made for.
  difficulty: 3
- key: log-structured-storage-do-1
  concept: log-structured-storage
  kind: check
  dimension: application
  format: order
  prompt: Follow a write through an LSM-tree.
  items:
  - It is added to a log on disk and to a sorted table in memory
  - The table in memory fills up
  - It is written to disk as a sorted file
  - Later, compaction merges it with other files
  reference_answer: The log guards against a crash. Sorted files make merging cheap.
  difficulty: 2
- key: log-structured-storage-do-2
  concept: log-structured-storage
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the description of deleting a key.
  text: Files are {{never changed}} once written. So a delete adds a marker called a {{tombstone}}. The old value
    is really removed during {{compaction}}.
  decoys:
  - always sorted
  - bookmark
  - reading
  reference_answer: Until then, the newer marker hides the older value.
  difficulty: 2
- key: log-structured-storage-solve-3
  concept: log-structured-storage
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A read looks for a key. In what order are the places searched?
  items:
  - The sorted table in memory
  - The newest file on disk
  - The older files on disk
  reference_answer: The newest version counts, so start with the newest place and stop at the first hit.
  difficulty: 2
- key: b-tree-indexes-do-1
  concept: b-tree-indexes
  kind: check
  dimension: application
  format: sort
  prompt: What happens when you add an index on "email"?
  groups:
    Gets faster:
    - Finding a user by email
    Gets slower:
    - Adding a new user
    - Changing a user's email
    Stays the same:
    - Finding a user by age
  reference_answer: The index has to be updated on every change to that column, and helps only searches that use
    it.
  difficulty: 2
- key: b-tree-indexes-do-2
  concept: b-tree-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the picture of a B-tree.
  text: Keys are kept {{sorted}} in pages of fixed size. A lookup starts at the {{root}} and goes down to a {{leaf}}.
    Before a page is changed, the change is written to a {{write-ahead log}}.
  decoys:
  - shuffled
  - stream
  reference_answer: The log lets the database repair a page that was half-written during a crash.
  difficulty: 2
- key: b-tree-indexes-solve-3
  concept: b-tree-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A table has one index, on (last name, first name). Does it help?
  groups:
    Helps:
    - Last name is Ng
    - Last name is Ng and first name is Ann
    - Last name begins with N
    Does not help:
    - First name is Ann
  reference_answer: The index is sorted by last name first, like a phone book.
  difficulty: 2
---

## Just add it to the end {#log-structured-storage}
<!-- locator: Idea 1 -->
<!-- concept: log-structured-storage -->
<!-- level: beginner -->

The quickest way to take a note is to write it on the next free line. You never search for the old note to rub it out. If something changes, write the new version below. The latest one counts.

Reading is harder: you must find the latest version. And the notebook gets long. So from time to time you copy out only the latest notes, and throw the old book away.

Many databases work just like this.

<!-- level: intermediate -->

A **log** is a file that you only add to. Adding at the end is quick on every kind of disk.

An **LSM-tree** (log-structured merge-tree) goes like this:

1. A write goes into a sorted table in memory (the **memtable**), and into a log on disk in case of a crash.
2. When it is full, it is written out as a sorted file (an **SSTable**).
3. A read looks in the memtable, then in the newest file, then in older ones.
4. In the background, **compaction** merges files and drops old versions.

To delete, write a marker called a **tombstone**.

<!-- level: advanced -->

Merging sorted files is cheap, as in mergesort: read them side by side and never load them whole. Since the files are sorted, an index needs only one key per block.

Looking for a key that does not exist is the worst case, because every file must be checked. A **Bloom filter** per file answers "surely not here" from memory. It can give false alarms, but never misses a key that is present.

The hidden cost is **write amplification**: each value is rewritten in several compactions. If compaction cannot keep up with the writes, files pile up and reads slow down.


## The index at the back of the book {#b-tree-indexes}
<!-- locator: Idea 2 -->
<!-- concept: b-tree-indexes -->
<!-- level: beginner -->

To find "photosynthesis" in a textbook, you do not read every page. You use the index at the back: words in order, each with a page number.

An index is *extra*. The book is complete without it. It costs paper, and if the book changes, the index must be changed as well.

A database index is the same bargain: finding gets much faster, and each change gets a little slower.

<!-- level: intermediate -->

A **B-tree** keeps keys sorted in **pages** of fixed size, often 4 to 16 kB. Each page points to child pages for smaller ranges of keys. A lookup goes from the root to a leaf. With 500 children per page, four levels are enough for tens of billions of keys.

An update changes a page **in place**. To survive a crash half-way, the change is first written to a **write-ahead log**.

- B-tree: steady reads, good for ranges
- LSM-tree: usually higher write throughput

<!-- level: advanced -->

An index on (last name, first name) is sorted by last name first. It serves "last name = Ng", and "last name = Ng and first name = Ann". It does not help with "first name = Ann" alone, just as a phone book does not.

If the index holds every column a query needs, the table is not touched at all. This is a **covering index**. And an index is of no use if the query would return a large share of the table: many jumps to single rows cost more than one scan. The query planner decides this from statistics, so old statistics lead to bad plans.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on storage and retrieval.
- [Use The Index, Luke](https://use-the-index-luke.com/) by Markus Winand: a free guide to database indexes.
