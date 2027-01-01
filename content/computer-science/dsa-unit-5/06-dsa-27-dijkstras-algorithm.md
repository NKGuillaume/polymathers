---
slug: dsa-27-dijkstras-algorithm
title: Dijkstra’s algorithm
objectives:
- Travel costs vary but are nonnegative. Which unsettled stop comes next in Dijkstra’s search?
- Which change invalidates the standard guarantee?
concepts:
- dsa-weighted-paths
exercises:
- key: trace
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Offer A to B for 8 and A to C for 2
  - Settle C and add the edge to B costing 3
  - Improve B from 8 to 5
  reference_answer: Offer A to B for 8 and A to C for 2 → Settle C and add the edge to B costing 3 → Improve
    B from 8 to 5
  difficulty: 2
- key: measure
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  format: numeric
  prompt: A direct fare is 11. The only alternative costs 4 then 5. What is the minimum fare?
  answer: 9
  tolerance: 0
  reference_answer: Four plus five beats eleven.
  difficulty: 2
- key: repair
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Another incoming route may lower it first.
  difficulty: 2
  format: fix
  lines:
  - Finalize a stop when first discovered
  - Start at distance zero and give other stops infinity
  - Nonnegative edges ensure later extensions cannot undercut a settled minimum
  wrong: 0
  fix: Wait until its tentative cost is the smallest unsettled total
  decoys:
  - Settle the first neighbor regardless of distance
  replies:
  - piece: Settle the first neighbor regardless of distance
    note: Another incoming route may lower it first.
- key: decision
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: Which change invalidates the standard guarantee?
  reference_answer: An extension with negative cost can reduce a settled total.
  difficulty: 2
  format: blanks
  text: My decision is {{A negative edge}}.
  decoys:
  - A zero-cost edge
  replies:
  - piece: A zero-cost edge
    note: An extension with negative cost can reduce a settled total.
- key: new-case
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: A cable route to X costs 6. Extending through X costs 7 more. Y already has cost 12. What value
    remains for Y?
  reference_answer: Thirteen is worse than twelve.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: another-trace
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: Travel costs vary but are nonnegative. Which unsettled stop comes next in Dijkstra’s search?
  reference_answer: Distances measure accumulated cost.
  difficulty: 2
  format: choice
  options:
  - text: Lowest tentative total
    correct: true
  - text: Fewest edges from home
    note: Distances measure accumulated cost.
  case_of: trace
- key: another-measure
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: From distance 8 a new edge costs 2. The previous estimate was 15. New estimate?
  reference_answer: Ten improves on fifteen.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: Which change invalidates the standard guarantee?
  reference_answer: An extension with negative cost can reduce a settled total.
  difficulty: 2
  format: choice
  options:
  - text: A zero-cost edge
    note: An extension with negative cost can reduce a settled total.
  - text: A negative edge
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: A direct fare is 11. The only alternative costs 4 then 5. What is the minimum fare?
  reference_answer: Four plus five beats eleven.
  difficulty: 2
  format: numeric
  answer: 9
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-weighted-paths
  kind: check
  dimension: application
  prompt: Travel costs vary but are nonnegative. Which unsettled stop comes next in Dijkstra’s search?
  reference_answer: Distances measure accumulated cost.
  difficulty: 2
  format: choice
  options:
  - text: Lowest tentative total
    correct: true
  - text: Fewest edges from home
    note: Distances measure accumulated cost.
  case_of: new-case
- key: count
  concept: dsa-weighted-paths
  kind: end_check
  stage: recall
  dimension: recall
  prompt: From distance 8 a new edge costs 2. The previous estimate was 15. New estimate?
  reference_answer: Ten improves on fifteen.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{10}}
- key: reason
  concept: dsa-weighted-paths
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which change invalidates the standard guarantee?
  reference_answer: An extension with negative cost can reduce a settled total.
  difficulty: 3
  format: choice
  options:
  - text: A zero-cost edge
    note: An extension with negative cost can reduce a settled total.
  - text: A negative edge
    correct: true
- key: elsewhere
  concept: dsa-weighted-paths
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A cable route to X costs 6. Extending through X costs 7 more. Y already has cost 12. What value
    remains for Y?
  reference_answer: Thirteen is worse than twelve.
  difficulty: 3
  format: numeric
  answer: 12
  tolerance: 0
- key: first
  concept: dsa-weighted-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: Travel costs vary but are nonnegative. Which unsettled stop comes next in Dijkstra’s search?
  reference_answer: Distances measure accumulated cost.
  difficulty: 2
  format: choice
  options:
  - text: Lowest tentative total
    correct: true
  - text: Fewest edges from home
    note: Distances measure accumulated cost.
- key: sequence
  concept: dsa-weighted-paths
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Offer A to B for 8 and A to C for 2
  - Settle C and add the edge to B costing 3
  - Improve B from 8 to 5
  reference_answer: Offer A to B for 8 and A to C for 2 → Settle C and add the edge to B costing 3 → Improve
    B from 8 to 5
  difficulty: 2
  stage: apply
---

## Dijkstra’s algorithm {#prediction}
<!-- locator: Dijkstra’s algorithm -->
<!-- concept: dsa-weighted-paths -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-weighted-paths -->
<!-- short -->

Start at distance zero and give other stops infinity. Finalize the smallest tentative total and relax its outgoing edges by offering a cheaper route. Nonnegative edges ensure later extensions cannot undercut a settled minimum.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-weighted-paths -->
<!-- short -->

**Travel costs vary but are nonnegative. Which unsettled stop comes next in Dijkstra’s search?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Wait until its tentative cost is the smallest unsettled total. Another incoming route may lower it first.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
An extension with negative cost can reduce a settled total.

**Check your result.** A cable route to X costs 6. Extending through X costs 7 more. Y already has cost 12. What value remains for Y? 12. Thirteen is worse than twelve.

## Dijkstra’s algorithm {#read}
<!-- locator: Full text -->

**Travel costs vary but are nonnegative. Which unsettled stop comes next in Dijkstra’s search?** Distances measure accumulated cost.

Start at distance zero and give other stops infinity. Finalize the smallest tentative total and relax its outgoing edges by offering a cheaper route. Nonnegative edges ensure later extensions cannot undercut a settled minimum.

1. Offer A to B for 8 and A to C for 2
2. Settle C and add the edge to B costing 3
3. Improve B from 8 to 5

**A direct fare is 11. The only alternative costs 4 then 5. What is the minimum fare?** Four plus five beats eleven.

Wait until its tentative cost is the smallest unsettled total. Another incoming route may lower it first.

**Which change invalidates the standard guarantee?** An extension with negative cost can reduce a settled total.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
