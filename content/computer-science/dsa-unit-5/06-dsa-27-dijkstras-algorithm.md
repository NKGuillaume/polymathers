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
  prompt: Order the steps to trace this case. Offer A to B for 8 and A to C for 2.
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
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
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
    note: Another incoming route may lower it first. The first route offered at 8 can still improve through
      a stop costing 2. Wait for the cheapest unsettled distance.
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
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-weighted-paths
  prompt: The best known cost to X is 12. Reach Y for 5 and follow an edge to X for 4. What cost should
    X now hold?
  answer: 9
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Keep the smaller of 12 and 5 plus 4.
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
  prompt: From a depot, a direct trip costs 13. A detour costs 3 to X, 4 from X to Y and 2 from Y to the
    destination. By how much does relaxation lower 13?
  reference_answer: The detour costs nine.
  difficulty: 3
  format: numeric
  answer: 4
  tolerance: 0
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
  prompt: From a depot, a direct trip costs 13. A detour costs 3 to X, 4 from X to Y and 2 from Y to the
    destination. By how much does relaxation lower 13?
  reference_answer: The detour costs nine.
  difficulty: 3
  format: numeric
  answer: 4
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
  prompt: Put the reasoning in order, starting with the given data.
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

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-weighted-paths -->
<!-- short -->

Start at distance zero and give other stops infinity. Finalize the smallest tentative total and relax its outgoing edges by offering a cheaper route. Nonnegative edges ensure later extensions cannot undercut a settled minimum.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-weighted-paths -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Wait until its tentative cost is the smallest unsettled total. Another incoming route may lower it first.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which assumption about edge costs lets you settle a distance permanently?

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

### Compare the outcomes
A direct trip costs 8. Going via C costs 2 plus a variable fare. Which trip wins?

1. Fare 3 → 2 + 3 = 5 → Via C
2. Fare 6 → 2 + 6 = 8 → Tie
3. Fare 9 → 2 + 9 = 11 → Direct

**Watch for this mistake.** The first route offered at 8 can still improve through a stop costing 2. Wait for the cheapest unsettled distance.

**Think back.** Which assumption about edge costs lets you settle a distance permanently?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
