---
slug: splitting-data
title: Splitting the data
objectives:
- Choose a key to split data by
- Spot a hot spot and suggest a remedy
concepts:
- partitioning
- hot-spots
exercises:
- key: partitioning-recall-1
  concept: partitioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is partitioning for?
  options:
  - text: To spread data and load over machines
    correct: true
  - text: To keep a spare copy of everything
    note: That is replication.
  - text: To make single records smaller
    note: Records stay whole. Each one goes to some partition.
  reference_answer: Each machine holds and serves only a part.
  difficulty: 1
- key: partitioning-recall-2
  concept: partitioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you lose when you split by the hash of the key?
  options:
  - text: Quick queries over a range of keys
    correct: true
  - text: An even spread of the keys
    note: That is what hashing gives you.
  - text: The ability to look up a single key
    note: The hash tells you just where it is.
  reference_answer: Neighbouring keys end up in different places.
  difficulty: 1
- key: partitioning-apply-1
  concept: partitioning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A chat app mostly asks for "the latest 50 messages in this room". Which key fits?
  options:
  - text: Hash of the room, then time
    correct: true
  - text: Hash of the message id
    note: One room's messages would be scattered over all partitions.
  - text: Sorted by time alone
    note: All new messages would go to the same partition.
  reference_answer: One room lies together and in order, and rooms are spread out.
  difficulty: 2
- key: hot-spots-recall-1
  concept: hot-spots
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a hot spot?
  options:
  - text: A partition with far more load
    correct: true
  - text: A machine that has become too warm
    note: The word is about load, not about temperature.
  - text: The partition that holds the most data
    note: It is often another one that gets the most requests.
  reference_answer: It becomes the limit for the whole system.
  difficulty: 1
- key: hot-spots-recall-2
  concept: hot-spots
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does hashing not solve the problem of one extremely popular key?
  options:
  - text: The same key always goes to the same partition
    correct: true
  - text: Popular keys cannot be hashed
    note: They can, like any other.
  - text: Hashing puts all keys into one partition
    note: It spreads different keys well.
  reference_answer: Hashing spreads different keys. This is one key.
  difficulty: 1
- key: hot-spots-apply-1
  concept: hot-spots
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Log entries are split by date range, and one machine takes all the writes. What helps most?
  options:
  - text: Put the name of the source before the date in the key
    correct: true
  - text: Add more machines and keep the same key
    note: Today's range would still be on one of them.
  - text: Make the date more precise, down to the microsecond
    note: All of today's times still lie next to each other.
  reference_answer: Writes now spread over the sources, and each source stays sorted by date.
  difficulty: 2
- key: partitioning-connect-1
  concept: partitioning
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Ten partitions, each with 3 copies, serve a social network. One celebrity's profile gets half of all reads.
    What is the cheapest remedy?
  options:
  - text: A cache in front of that profile
    correct: true
  - text: Twice as many partitions
    note: The profile would still be on just one of them.
  - text: A switch from hash to range partitioning
    note: One key stays one key, whatever the scheme.
  reference_answer: The problem is one key that is read often. Serve it from memory and leave the rest alone.
  difficulty: 3
- key: partitioning-do-1
  concept: partitioning
  kind: check
  dimension: application
  format: sort
  prompt: Which way of splitting does each statement describe?
  groups:
    By key range:
    - Quick to read all keys from A to C
    - Popular ranges get crowded
    By hash:
    - Keys are spread evenly
    - A range query must ask every partition
  reference_answer: Order and even spread pull in opposite directions.
  difficulty: 2
- key: partitioning-do-2
  concept: partitioning
  kind: check
  dimension: application
  format: blanks
  prompt: Tell the two ideas apart.
  text: Replication keeps the {{same}} data on several machines. Partitioning puts {{different}} data on each one.
    Large systems usually use {{both}}.
  decoys:
  - newest
  - neither
  reference_answer: Each partition then has its own leader and followers.
  difficulty: 2
- key: partitioning-solve-3
  concept: partitioning
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a growing database. Find the costly choice and fix it.
  lines:
  - We start with 10 machines.
  - 'A key goes to machine: hash(key) mod number of machines.'
  - Partitions are shared out among the machines.
  - A new machine takes over some partitions.
  wrong: 1
  fix: A key goes to one of 1,000 fixed partitions, by hash.
  decoys:
  - A key goes to a machine picked at random.
  - All keys go to the first machine.
  reference_answer: With "mod 10", going to 11 machines moves almost every key. With fixed partitions, only a few
    whole partitions move.
  difficulty: 2
- key: hot-spots-do-1
  concept: hot-spots
  kind: check
  dimension: application
  format: sort
  prompt: Will this key create a hot spot for new writes, if data is split by key range?
  groups:
    Hot spot:
    - Time of the event
    - A number that counts up
    Spread out:
    - Sensor id, then time
    - User id, then time
  reference_answer: If new keys are always the largest, they all go to the last partition.
  difficulty: 2
- key: hot-spots-do-2
  concept: hot-spots
  kind: check
  dimension: application
  format: order
  prompt: One partition is far too busy. Put a sensible search for the cause in order.
  items:
  - Measure the load on each partition
  - Look for the keys that cause it
  - Decide whether it is one key or a whole range
  - Cache or split that key, or change the key design
  reference_answer: The remedy depends on the cause, so measure first.
  difficulty: 2
- key: hot-spots-solve-3
  concept: hot-spots
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A celebrity's key gets 100 times the normal number of writes.
  text: Add a random number from 0 to 99 to the key, so that writes go to {{100}} places. A read must then {{collect}}
    all the parts. Do this only for the {{few}} keys that need it.
  decoys:
  - '1'
  - skip
  - many
  reference_answer: Splitting a key makes writes cheap and reads dear.
  difficulty: 2
---

## One shelf is not enough {#partitioning}
<!-- locator: Idea 1 -->
<!-- concept: partitioning -->
<!-- level: beginner -->

A library outgrows its building, so it opens three. How do you decide which book goes where?

- **By letter**: A to H in the first, and so on. Easy to browse all books by one author. But one building may get far more visitors.
- **By lottery**: a fixed rule scatters the books evenly. Each building is equally busy. But books by one author are now spread all over town.

Databases have the same choice.

<!-- level: intermediate -->

**By key range**: each partition holds a range of keys, in order. Range queries are quick. Popular ranges get crowded.

**By hash of the key**: a hash function spreads keys evenly. Range queries must ask every partition.

A **combined** key uses both: hash the first part, sort by the second. With (user id, time), one user's posts are together and in order, while users are spread evenly.

Partitioning is normally combined with replication: each partition has its own leader and followers.

<!-- level: advanced -->

Do not use hash(key) mod N to pick a machine. When N changes from 10 to 11, about 10 of every 11 keys move. Instead, create many more partitions than machines, say 1,000 for 10 machines, and move whole partitions. The mapping from key to partition never changes.

Secondary indexes are awkward. A **local** index covers one partition, so writes are simple but a search must ask all partitions, and is as slow as the slowest. A **global** index is itself partitioned by the search term, so reads are quick but a single write may touch several partitions.


## Everybody at one counter {#hot-spots}
<!-- locator: Idea 2 -->
<!-- concept: hot-spots -->
<!-- level: beginner -->

A bank has ten counters. By some rule, all of today's customers are sent to counter 3. Nine clerks sit and wait. Hiring ten more would not help.

This is a **hot spot**. The number of machines does not matter if the work goes to one of them.

Typical causes:

- Everything new goes to "today"
- One famous person has a million followers

<!-- level: intermediate -->

**Skew** means that partitions are not equally loaded.

If the key is a timestamp and you split by range, all writes of today hit one partition. Remedy: put something else first, such as the sensor id.

Hashing does not help with a single hot key, since the same key always has the same hash. Remedy: add a random number from 0 to 99 to that key, which splits it into 100. A read must then collect all 100 parts, so do it only for the few keys that need it.

<!-- level: advanced -->

Balance of data and balance of load are different things. A partition can hold an average amount of data and get most of the requests.

Automatic rebalancing sounds attractive, but it can make matters worse. An overloaded node answers slowly, is taken for dead, and the system starts to move its data, which loads the network and the other nodes even more. A person who confirms the move is slower and often safer. For reads, a small cache in front of the hot key is usually the simplest answer.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on partitioning, also called sharding.
- [Dynamo: Amazon's Highly Available Key-value Store](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf): a classic design that splits data by hash.
