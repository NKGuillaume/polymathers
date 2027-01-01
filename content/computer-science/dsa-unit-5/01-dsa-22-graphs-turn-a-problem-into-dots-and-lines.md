---
slug: dsa-22-graphs-turn-a-problem-into-dots-and-lines
title: 'Graphs: turn a problem into dots and lines'
objectives:
- A street lets riders travel only east. Should the model automatically add a return edge?
- If ticket ownership changes available rides, what distinguishes states?
concepts:
- dsa-graph-model
exercises:
- key: trace
  concept: dsa-graph-model
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Name stops A and B
  - Record a one-way ride from A to B
  - Reject a return trip with no reverse edge
  reference_answer: Name stops A and B → Record a one-way ride from A to B → Reject a return trip with no
    reverse edge
  difficulty: 2
- key: measure
  concept: dsa-graph-model
  kind: check
  dimension: application
  format: numeric
  prompt: Three two-way roads and two one-way roads become how many directed edges?
  answer: 8
  tolerance: 0
  reference_answer: Each two-way road needs two directions.
  difficulty: 2
- key: repair
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Arriving at the same stop can take different times.
  difficulty: 2
  format: fix
  lines:
  - A vertex represents a state you can occupy
  - Treat travel time as a property of the destination alone
  - A vertex may need more than a location if future moves depend on past choices
  wrong: 1
  fix: Store each journey time on its edge
  decoys:
  - Use an undirected edge for every one-way street
  replies:
  - piece: Use an undirected edge for every one-way street
    note: Arriving at the same stop can take different times.
- key: decision
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: If ticket ownership changes available rides, what distinguishes states?
  reference_answer: Two travelers at one stop may have different legal moves.
  difficulty: 2
  format: blanks
  text: My decision is {{Stop and ticket status}}.
  decoys:
  - Stop alone
  replies:
  - piece: Stop alone
    note: Two travelers at one stop may have different legal moves.
- key: new-case
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: Each of 4 rooms can reach every other room directly. Count directed links without self-loops.
  reference_answer: Each room has three destinations.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: another-trace
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: A street lets riders travel only east. Should the model automatically add a return edge?
  reference_answer: The reverse move would be illegal.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: The reverse move would be illegal.
  - text: 'No'
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: Two stops have one two-way ride between them. How many directed moves represent it?
  reference_answer: Each direction gets its own move.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: If ticket ownership changes available rides, what distinguishes states?
  reference_answer: Two travelers at one stop may have different legal moves.
  difficulty: 2
  format: choice
  options:
  - text: Stop and ticket status
    correct: true
  - text: Stop alone
    note: Two travelers at one stop may have different legal moves.
  case_of: repair
- key: another-decision
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: Three two-way roads and two one-way roads become how many directed edges?
  reference_answer: Each two-way road needs two directions.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-graph-model
  kind: check
  dimension: application
  prompt: Each of three rooms can be visited either holding a key or empty-handed. If the key changes legal
    exits, how many distinct room and key states are possible?
  reference_answer: Each room needs two versions.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-graph-model
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Two stops have one two-way ride between them. How many directed moves represent it?
  reference_answer: Each direction gets its own move.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: dsa-graph-model
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: If ticket ownership changes available rides, what distinguishes states?
  reference_answer: Two travelers at one stop may have different legal moves.
  difficulty: 3
  format: choice
  options:
  - text: Stop and ticket status
    correct: true
  - text: Stop alone
    note: Two travelers at one stop may have different legal moves.
- key: elsewhere
  concept: dsa-graph-model
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Each of three rooms can be visited either holding a key or empty-handed. If the key changes legal
    exits, how many distinct room and key states are possible?
  reference_answer: Each room needs two versions.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
- key: first
  concept: dsa-graph-model
  kind: end_check
  stage: apply
  dimension: application
  prompt: A street lets riders travel only east. Should the model automatically add a return edge?
  reference_answer: The reverse move would be illegal.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: The reverse move would be illegal.
  - text: 'No'
    correct: true
- key: sequence
  concept: dsa-graph-model
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name stops A and B
  - Record a one-way ride from A to B
  - Reject a return trip with no reverse edge
  reference_answer: Name stops A and B → Record a one-way ride from A to B → Reject a return trip with no
    reverse edge
  difficulty: 2
  stage: apply
---

## Graphs: turn a problem into dots and lines {#prediction}
<!-- locator: Graphs: turn a problem into dots and lines -->
<!-- concept: dsa-graph-model -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-graph-model -->
<!-- short -->

A vertex represents a state you can occupy. An edge represents one legal move. Choose direction and weights to match the question. A vertex may need more than a location if future moves depend on past choices.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-graph-model -->
<!-- short -->

**A street lets riders travel only east. Should the model automatically add a return edge?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Store each journey time on its edge. Arriving at the same stop can take different times.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Two travelers at one stop may have different legal moves.

**Check your result.** Each of 4 rooms can reach every other room directly. Count directed links without self-loops. 12. Each room has three destinations.

## Graphs: turn a problem into dots and lines {#read}
<!-- locator: Full text -->

**A street lets riders travel only east. Should the model automatically add a return edge?** The reverse move would be illegal.

A vertex represents a state you can occupy. An edge represents one legal move. Choose direction and weights to match the question. A vertex may need more than a location if future moves depend on past choices.

1. Name stops A and B
2. Record a one-way ride from A to B
3. Reject a return trip with no reverse edge

**Three two-way roads and two one-way roads become how many directed edges?** Each two-way road needs two directions.

Store each journey time on its edge. Arriving at the same stop can take different times.

**If ticket ownership changes available rides, what distinguishes states?** Two travelers at one stop may have different legal moves.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
