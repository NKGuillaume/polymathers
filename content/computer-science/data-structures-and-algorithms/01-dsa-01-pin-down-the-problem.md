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
  prompt: Order the steps to trace this case. List five orders.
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
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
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
    note: A short route can still be illegal. A plan for five orders in two trips with two slots has space
      for only four. Where would the fifth ride?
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
  prompt: A van has six seats including the driver. How many passengers can it legally carry if nobody
    stands?
  reference_answer: Remove the driver’s seat from the six available.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-problem-contract
  prompt: Eight parcels need delivery. Each trip carries at most three. What is the minimum number of
    trips?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Two trips carry six. A third takes the last two.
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
  prompt: A trail group has 11 riders and two guides. Each shuttle holds 5 people including guides. How
    many one-way shuttle loads for everyone?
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
  prompt: A van has six seats including the driver. How many passengers can it legally carry if nobody
    stands?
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
  prompt: A trail group has 11 riders and two guides. Each shuttle holds 5 people including guides. How
    many one-way shuttle loads for everyone?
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

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-problem-contract -->
<!-- short -->

Before choosing a method, specify the input, the permitted moves and the output. A limit can make a proposed answer impossible. Ignore details that cannot change feasibility or the score.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-problem-contract -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Reject routes over capacity first. A short route can still be illegal.

<!-- task: challenge -->

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What detail could change the fastest route without changing which trips are legal?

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

### Compare the outcomes
Five orders share a van. Predict the minimum trips as you change the load limit.

1. 1 slot → 5 singles → 5 trips
2. 2 slots → 2 + 2 + 1 → 3 trips
3. 3 slots → 3 + 2 → 2 trips

**Watch for this mistake.** A plan for five orders in two trips with two slots has space for only four. Where would the fifth ride?

**Think back.** What detail could change the fastest route without changing which trips are legal?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
