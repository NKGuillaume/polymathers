---
slug: dsa-01-pin-down-the-problem
title: Pin down the problem
objectives:
- An AI promises the fastest delivery route. Which missing fact can change the set of legal trips?
- A customer wants the best route. What resolves a tie between cheap and fast?
concepts:
- dsa-problem-contract
exercises:
- key: trace
  concept: dsa-problem-contract
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - List five orders
  - Apply a two-order limit
  - Round up to three trips
  reference_answer: List five orders → Apply a two-order limit → Round up to three trips
  difficulty: 2
- key: measure
  concept: dsa-problem-contract
  kind: check
  dimension: application
  format: numeric
  prompt: Seven parcels, space for three per trip. Minimum trips with no other limits?
  answer: 3
  tolerance: 0
  reference_answer: Two trips cover only six parcels.
  difficulty: 2
- key: repair
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A short route can still be illegal.
  difficulty: 2
  format: fix
  lines:
  - Before choosing a method, specify the input, the permitted moves and the output
  - Choose the shortest route first
  - Ignore details that cannot change feasibility or the score
  wrong: 1
  fix: Reject routes over capacity first
  decoys:
  - Compute trips from the average load even if a driver exceeds capacity
  replies:
  - piece: Compute trips from the average load even if a driver exceeds capacity
    note: A short route can still be illegal.
- key: decision
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: A customer wants the best route. What resolves a tie between cheap and fast?
  reference_answer: Minimizing time and minimizing cost can yield different winners.
  difficulty: 2
  format: blanks
  text: My decision is {{The objective}}.
  decoys:
  - The map font
  replies:
  - piece: The map font
    note: Minimizing time and minimizing cost can yield different winners.
- key: new-case
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: A van carries four boxes. How many complete return trips deliver 17 boxes?
  reference_answer: Four loads leave one box behind.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: another-trace
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: An AI promises the fastest delivery route. Which missing fact can change the set of legal trips?
  reference_answer: A driver who can carry two orders can combine stops.
  difficulty: 2
  format: choice
  options:
  - text: Orders allowed per driver
    correct: true
  - text: Drivers’ names
    note: A driver who can carry two orders can combine stops.
  case_of: trace
- key: another-measure
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: A van has six seats including the driver. How many passengers can it legally carry if nobody stands?
  reference_answer: Remove the driver’s seat from the six available.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: A customer wants the best route. What resolves a tie between cheap and fast?
  reference_answer: Minimizing time and minimizing cost can yield different winners.
  difficulty: 2
  format: choice
  options:
  - text: The map font
    note: Minimizing time and minimizing cost can yield different winners.
  - text: The objective
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: Seven parcels, space for three per trip. Minimum trips with no other limits?
  reference_answer: Two trips cover only six parcels.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-problem-contract
  kind: check
  dimension: application
  prompt: A trail group has 11 riders and two guides. Each shuttle holds 5 people including guides. How many
    one-way shuttle loads for everyone?
  reference_answer: Count all 13 passengers before rounding up.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-problem-contract
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A van has six seats including the driver. How many passengers can it legally carry if nobody stands?
  reference_answer: Remove the driver’s seat from the six available.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: dsa-problem-contract
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A customer wants the best route. What resolves a tie between cheap and fast?
  reference_answer: Minimizing time and minimizing cost can yield different winners.
  difficulty: 3
  format: choice
  options:
  - text: The map font
    note: Minimizing time and minimizing cost can yield different winners.
  - text: The objective
    correct: true
- key: elsewhere
  concept: dsa-problem-contract
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A trail group has 11 riders and two guides. Each shuttle holds 5 people including guides. How many
    one-way shuttle loads for everyone?
  reference_answer: Count all 13 passengers before rounding up.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: dsa-problem-contract
  kind: end_check
  stage: apply
  dimension: application
  prompt: An AI promises the fastest delivery route. Which missing fact can change the set of legal trips?
  reference_answer: A driver who can carry two orders can combine stops.
  difficulty: 2
  format: choice
  options:
  - text: Orders allowed per driver
    correct: true
  - text: Drivers’ names
    note: A driver who can carry two orders can combine stops.
- key: sequence
  concept: dsa-problem-contract
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List five orders
  - Apply a two-order limit
  - Round up to three trips
  reference_answer: List five orders → Apply a two-order limit → Round up to three trips
  difficulty: 2
  stage: apply
- key: challenge
  concept: dsa-problem-contract
  kind: check
  dimension: application
  difficulty: 3
  prompt: Plan the fewest trips for a single van. Separate the data, the binding limits and the irrelevant
    details.
  reference_answer: The orders describe the work, the limits rule out illegal loads and the colors cannot
    affect trip count.
  format: sort
  groups:
    Input:
    - List of parcels
    - Weight of each parcel
    Limit:
    - At most 4 parcels per trip
    - No load above 40 kg
    Ignore:
    - Logo color
    - Driver’s favorite color
- key: retry-challenge
  case_of: challenge
  concept: dsa-problem-contract
  kind: check
  dimension: application
  difficulty: 3
  prompt: Six parcels weigh 8 kg each. The van carries up to 40 kg and at most four parcels. Minimum trips?
  reference_answer: Weight permits five but count permits only four. Take four then two.
  format: numeric
  answer: 2
  tolerance: 0
---

## Pin down the problem {#prediction}
<!-- locator: Pin down the problem -->
<!-- concept: dsa-problem-contract -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-problem-contract -->
<!-- short -->

Before choosing a method, specify the input, the permitted moves and the output. A limit can make a proposed answer impossible. Ignore details that cannot change feasibility or the score.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-problem-contract -->
<!-- short -->

**An AI promises the fastest delivery route. Which missing fact can change the set of legal trips?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Reject routes over capacity first. A short route can still be illegal.

<!-- task: challenge -->

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Minimizing time and minimizing cost can yield different winners.

**Check your result.** A van carries four boxes. How many complete return trips deliver 17 boxes? 5. Four loads leave one box behind.

## Pin down the problem {#read}
<!-- locator: Full text -->

**An AI promises the fastest delivery route. Which missing fact can change the set of legal trips?** A driver who can carry two orders can combine stops.

Before choosing a method, specify the input, the permitted moves and the output. A limit can make a proposed answer impossible. Ignore details that cannot change feasibility or the score.

1. List five orders
2. Apply a two-order limit
3. Round up to three trips

**Seven parcels, space for three per trip. Minimum trips with no other limits?** Two trips cover only six parcels.

Reject routes over capacity first. A short route can still be illegal.

**A customer wants the best route. What resolves a tie between cheap and fast?** Minimizing time and minimizing cost can yield different winners.

**Plan the fewest trips for a single van. Separate the data, the binding limits and the irrelevant details.** The orders describe the work, the limits rule out illegal loads and the colors cannot affect trip count.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
