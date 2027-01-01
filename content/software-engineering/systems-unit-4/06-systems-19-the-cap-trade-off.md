---
slug: systems-19-the-cap-trade-off
title: The CAP trade-off
objectives:
- Two sites cannot communicate and either could sell the last seat. What protects unique ownership?
- Which operation can tolerate an old view more easily?
concepts:
- systems-partition-tradeoff
exercises:
- key: trace
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Isolate the secondary site.
  items:
  - Isolate the secondary site
  - Request a sale there
  - Refuse until authority returns
  reference_answer: Isolate the secondary site → Request a sale there → Refuse until authority returns
  difficulty: 2
- key: measure
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  format: numeric
  prompt: Two isolated offices each confirm the same last seat once. How many confirmations exceed capacity?
  answer: 1
  tolerance: 0
  reference_answer: Only one of two promises can be honored.
  difficulty: 2
- key: repair
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: A disconnected site cannot observe the other sale.
  difficulty: 2
  format: fix
  lines:
  - During a network partition, CAP forces a choice between a single up-to-date view and a successful
    response to every request at a working node
  - Promise both an always-current result and every isolated write
  - Choose per operation
  wrong: 1
  fix: Block conflicting writes without confirmation
  decoys:
  - Allow both offices to issue final receipts and reconcile later
  replies:
  - piece: Allow both offices to issue final receipts and reconcile later
    note: A disconnected site cannot observe the other sale. Reconciling two final receipts later forces
      one customer to lose a confirmed seat. Decide when a promise becomes binding.
- key: decision
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  prompt: Which operation can tolerate an old view more easily?
  reference_answer: A stale graph need not make an irreversible promise.
  difficulty: 2
  format: blanks
  text: My decision is {{Display a historical popularity graph}}.
  decoys:
  - Confirm ownership of the last seat
  replies:
  - piece: Confirm ownership of the last seat
    note: A stale graph need not make an irreversible promise.
- key: new-case
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  prompt: A decision needs three of five votes. A split leaves two machines on one side. How many additional
    votes does that side need?
  reference_answer: Two cannot meet the stated threshold.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: another-trace
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  prompt: Two sites cannot communicate and either could sell the last seat. What protects unique ownership?
  reference_answer: Independent acceptance can sell one seat twice.
  difficulty: 2
  format: choice
  options:
  - text: Refuse sales without authority
    correct: true
  - text: Accept every local sale
    note: Independent acceptance can sell one seat twice.
  case_of: trace
- key: another-measure
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  prompt: Four isolated sellers each promise the same unique ticket. How many promises are impossible
    to fulfill?
  reference_answer: Only one sale can stand.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-partition-tradeoff
  prompt: Two disconnected sites each confirm three seats against the same remaining stock of four. How
    many confirmations exceed capacity?
  answer: 2
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Six promises compete for four seats.
- key: another-decision
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  prompt: Two isolated offices each confirm the same last seat once. How many confirmations exceed capacity?
  reference_answer: Only one of two promises can be honored.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-partition-tradeoff
  kind: check
  dimension: application
  prompt: A region needs four votes to authorize a transfer. Seven nodes split into groups of four and
    three. How many groups can independently authorize it?
  reference_answer: Only the larger side meets the threshold.
  difficulty: 3
  format: numeric
  answer: 1
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-partition-tradeoff
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Four isolated sellers each promise the same unique ticket. How many promises are impossible
    to fulfill?
  reference_answer: Only one sale can stand.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{3}}
- key: reason
  concept: systems-partition-tradeoff
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which operation can tolerate an old view more easily?
  reference_answer: A stale graph need not make an irreversible promise.
  difficulty: 3
  format: choice
  options:
  - text: Confirm ownership of the last seat
    note: A stale graph need not make an irreversible promise.
  - text: Display a historical popularity graph
    correct: true
- key: elsewhere
  concept: systems-partition-tradeoff
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A region needs four votes to authorize a transfer. Seven nodes split into groups of four and
    three. How many groups can independently authorize it?
  reference_answer: Only the larger side meets the threshold.
  difficulty: 3
  format: numeric
  answer: 1
  tolerance: 0
- key: first
  concept: systems-partition-tradeoff
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two sites cannot communicate and either could sell the last seat. What protects unique ownership?
  reference_answer: Independent acceptance can sell one seat twice.
  difficulty: 2
  format: choice
  options:
  - text: Refuse sales without authority
    correct: true
  - text: Accept every local sale
    note: Independent acceptance can sell one seat twice.
- key: sequence
  concept: systems-partition-tradeoff
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Isolate the secondary site
  - Request a sale there
  - Refuse until authority returns
  reference_answer: Isolate the secondary site → Request a sale there → Refuse until authority returns
  difficulty: 2
  stage: apply
---

## The CAP trade-off {#prediction}
<!-- locator: The CAP trade-off -->
<!-- concept: systems-partition-tradeoff -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-partition-tradeoff -->
<!-- short -->

During a network partition, CAP forces a choice between a single up-to-date view and a successful response to every request at a working node. A disconnected site can refuse an operation or accept the risk of disagreement. Choose per operation.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-partition-tradeoff -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Block conflicting writes without confirmation. A disconnected site cannot observe the other sale.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Could a tentative wait-list request remain available during the outage?

## The CAP trade-off {#read}
<!-- locator: Full text -->

**Two sites cannot communicate and either could sell the last seat. What protects unique ownership?** Independent acceptance can sell one seat twice.

During a network partition, CAP forces a choice between a single up-to-date view and a successful response to every request at a working node. A disconnected site can refuse an operation or accept the risk of disagreement. Choose per operation.

1. Isolate the secondary site
2. Request a sale there
3. Refuse until authority returns

**Two isolated offices each confirm the same last seat once. How many confirmations exceed capacity?** Only one of two promises can be honored.

Block conflicting writes without confirmation. A disconnected site cannot observe the other sale.

**Which operation can tolerate an old view more easily?** A stale graph need not make an irreversible promise.

### Compare the outcomes
Two disconnected offices each see one remaining seat. No office has a separate reservation quota. Compare their promises.

1. Both confirm → 2 receipts → 1 seat short
2. A owns seat → B defers → 1 receipt
3. Both defer → 0 receipts → Seat unsold

**Watch for this mistake.** Reconciling two final receipts later forces one customer to lose a confirmed seat. Decide when a promise becomes binding.

**Think back.** Could a tentative wait-list request remain available during the outage?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
