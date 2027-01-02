---
slug: systems-16-sharding
title: Sharding
objectives:
- A table no longer fits on one disk. Which change divides ownership?
- A query lacks the routing key and secondary indexes. What cost can appear?
concepts:
- systems-sharding
exercises:
- key: trace
  concept: systems-sharding
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Choose customer ID as the key.
  items:
  - Choose customer ID as the key
  - Route customer 17 to shard 2
  - Read that customer on shard 2
  reference_answer: Choose customer ID as the key → Route customer 17 to shard 2 → Read that customer
    on shard 2
  difficulty: 2
- key: measure
  concept: systems-sharding
  kind: check
  dimension: application
  format: numeric
  prompt: Split 960 GB evenly among 6 owners with no copies. GB per owner?
  answer: 160
  tolerance: 0
  reference_answer: Divide total bytes by six.
  difficulty: 2
- key: repair
  concept: systems-sharding
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: One row can receive most of the reads.
  difficulty: 2
  format: fix
  lines:
  - Sharding divides distinct data across owners using a shard key
  - Assume equal row counts guarantee equal traffic
  - A popular key can overload one owner even when the data is evenly divided
  wrong: 1
  fix: Measure requests per owner and the busiest keys
  decoys:
  - Count customers without checking request frequency
  replies:
  - piece: Count customers without checking request frequency
    note: One row can receive most of the reads. Equal customer counts can hide a single busy customer.
      Compare traffic by key before moving records.
- key: decision
  concept: systems-sharding
  kind: check
  dimension: application
  prompt: A query lacks the routing key and secondary indexes. What cost can appear?
  reference_answer: Any owner might hold matching data.
  difficulty: 2
  format: blanks
  text: My decision is {{Searching all shards}}.
  decoys:
  - Always reading one local row
  replies:
  - piece: Always reading one local row
    note: Any owner might hold matching data.
- key: new-case
  concept: systems-sharding
  kind: check
  dimension: application
  prompt: One customer generates 72 of 120 calls. What percentage reaches its owner at minimum?
  reference_answer: Other customers may add more.
  difficulty: 2
  format: numeric
  answer: 60
  tolerance: 0
- key: another-trace
  concept: systems-sharding
  kind: check
  dimension: application
  prompt: A table no longer fits on one disk. Which change divides ownership?
  reference_answer: Each full copy still needs the whole table.
  difficulty: 2
  format: choice
  options:
  - text: Make a second full copy
    note: Each full copy still needs the whole table.
  - text: Place different key ranges on different servers
    correct: true
  case_of: trace
- key: another-measure
  concept: systems-sharding
  kind: check
  dimension: application
  prompt: Distribute 140 records evenly among seven owners. Records per owner?
  reference_answer: Divide 140 by seven.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-sharding
  prompt: A shard handles 60 requests per second and receives 85 per second for four seconds. Starting
    empty, how many requests wait at the end?
  answer: 100
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Each second adds 25 requests to the queue.
- key: another-decision
  concept: systems-sharding
  kind: check
  dimension: application
  prompt: Split 960 GB evenly among 6 owners with no copies. GB per owner?
  reference_answer: Divide total bytes by six.
  difficulty: 2
  format: numeric
  answer: 160
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-sharding
  kind: check
  dimension: application
  prompt: A ten-shard service handles 5000 reads per second. One owner takes 1800 and the others share
    the rest. How many reads per second must move off that owner to reach an even split?
  reference_answer: The balanced target is 500.
  difficulty: 3
  format: numeric
  answer: 1300
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-sharding
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Distribute 140 records evenly among seven owners. Records per owner?
  reference_answer: Divide 140 by seven.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{20}}
- key: reason
  concept: systems-sharding
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A query lacks the routing key and secondary indexes. What cost can appear?
  reference_answer: Any owner might hold matching data.
  difficulty: 3
  format: choice
  options:
  - text: Always reading one local row
    note: Any owner might hold matching data.
  - text: Searching all shards
    correct: true
- key: elsewhere
  concept: systems-sharding
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A ten-shard service handles 5000 reads per second. One owner takes 1800 and the others share
    the rest. How many reads per second must move off that owner to reach an even split?
  reference_answer: The balanced target is 500.
  difficulty: 3
  format: numeric
  answer: 1300
  tolerance: 0
- key: first
  concept: systems-sharding
  kind: end_check
  stage: apply
  dimension: application
  prompt: A table no longer fits on one disk. Which change divides ownership?
  reference_answer: Each full copy still needs the whole table.
  difficulty: 2
  format: choice
  options:
  - text: Make a second full copy
    note: Each full copy still needs the whole table.
  - text: Place different key ranges on different servers
    correct: true
- key: sequence
  concept: systems-sharding
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Choose customer ID as the key
  - Route customer 17 to shard 2
  - Read that customer on shard 2
  reference_answer: Choose customer ID as the key → Route customer 17 to shard 2 → Read that customer
    on shard 2
  difficulty: 2
  stage: apply
---

## Sharding {#prediction}
<!-- locator: Sharding -->
<!-- concept: systems-sharding -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-sharding -->
<!-- short -->

Sharding divides distinct data across owners using a shard key. Queries with that key can target one shard. A popular key can overload one owner even when the data is evenly divided.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-sharding -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Measure requests per owner and the busiest keys. One row can receive most of the reads.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would splitting by customer still leave the busiest shard overloaded?

## Sharding {#read}
<!-- locator: Full text -->

**A table no longer fits on one disk. Which change divides ownership?** Each full copy still needs the whole table.

Sharding divides distinct data across owners using a shard key. Queries with that key can target one shard. A popular key can overload one owner even when the data is evenly divided.

1. Choose customer ID as the key
2. Route customer 17 to shard 2
3. Read that customer on shard 2

**Split 960 GB evenly among 6 owners with no copies. GB per owner?** Divide total bytes by six.

Measure requests per owner and the busiest keys. One row can receive most of the reads.

**A query lacks the routing key and secondary indexes. What cost can appear?** Any owner might hold matching data.

### Compare the outcomes
Two shards each hold 500 accounts. Route 100 reads per second and vary the fraction going to A. Each shard handles 70.

1. 50% to A → A 50, B 50 → Both fit
2. 70% to A → A 70, B 30 → A at limit
3. 95% to A → A 95, B 5 → A short 25/s

**Watch for this mistake.** Equal customer counts can hide a single busy customer. Compare traffic by key before moving records.

**Think back.** When would splitting by customer still leave the busiest shard overloaded?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
