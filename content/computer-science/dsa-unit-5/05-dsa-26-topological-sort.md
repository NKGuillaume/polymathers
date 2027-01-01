---
slug: dsa-26-topological-sort
title: Topological sort
objectives:
- A receipt requires payment. Which task can run first if it has no other dependencies?
- Two jobs are simultaneously ready. Is the next position forced?
concepts:
- dsa-dependency-order
exercises:
- key: trace
  concept: dsa-dependency-order
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Choose the only ready job A
  - Remove A’s edge to B
  - Release B when its count reaches zero
  reference_answer: Choose the only ready job A → Remove A’s edge to B → Release B when its count reaches
    zero
  difficulty: 2
- key: measure
  concept: dsa-dependency-order
  kind: check
  dimension: application
  format: numeric
  prompt: C requires A and B. D requires C. With no jobs done, how many are ready?
  answer: 2
  tolerance: 0
  reference_answer: Only A and B have no prerequisites.
  difficulty: 2
- key: repair
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Starting a blocked task violates its dependencies.
  difficulty: 2
  format: fix
  lines:
  - Draw edges from prerequisite to dependent
  - If nodes remain and none is ready, the remaining graph contains a cycle
  - Start any remaining task when the ready set empties
  wrong: 2
  fix: Report a cycle if unfinished tasks remain
  decoys:
  - Remove a prerequisite without doing it
  replies:
  - piece: Remove a prerequisite without doing it
    note: Starting a blocked task violates its dependencies.
- key: decision
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: Two jobs are simultaneously ready. Is the next position forced?
  reference_answer: Either can go first without violating an incoming edge.
  difficulty: 2
  format: blanks
  text: My decision is {{No}}.
  decoys:
  - 'Yes'
  replies:
  - piece: 'Yes'
    note: Either can go first without violating an incoming edge.
- key: new-case
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: Three independent drafts all precede one final review. How many valid orders?
  reference_answer: The drafts have six permutations and review must be last.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: another-trace
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: A receipt requires payment. Which task can run first if it has no other dependencies?
  reference_answer: An incoming prerequisite blocks the receipt.
  difficulty: 2
  format: choice
  options:
  - text: Payment
    correct: true
  - text: Receipt
    note: An incoming prerequisite blocks the receipt.
  case_of: trace
- key: another-measure
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: A job has four distinct prerequisites. Three have been removed. What is its remaining incoming count?
  reference_answer: One dependency still blocks it.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: Two jobs are simultaneously ready. Is the next position forced?
  reference_answer: Either can go first without violating an incoming edge.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: Either can go first without violating an incoming edge.
  - text: 'No'
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: C requires A and B. D requires C. With no jobs done, how many are ready?
  reference_answer: Only A and B have no prerequisites.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-dependency-order
  kind: check
  dimension: application
  prompt: A receipt requires payment. Which task can run first if it has no other dependencies?
  reference_answer: An incoming prerequisite blocks the receipt.
  difficulty: 2
  format: choice
  options:
  - text: Payment
    correct: true
  - text: Receipt
    note: An incoming prerequisite blocks the receipt.
  case_of: new-case
- key: count
  concept: dsa-dependency-order
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A job has four distinct prerequisites. Three have been removed. What is its remaining incoming count?
  reference_answer: One dependency still blocks it.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1}}
- key: reason
  concept: dsa-dependency-order
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Two jobs are simultaneously ready. Is the next position forced?
  reference_answer: Either can go first without violating an incoming edge.
  difficulty: 3
  format: choice
  options:
  - text: 'Yes'
    note: Either can go first without violating an incoming edge.
  - text: 'No'
    correct: true
- key: elsewhere
  concept: dsa-dependency-order
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Three independent drafts all precede one final review. How many valid orders?
  reference_answer: The drafts have six permutations and review must be last.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
- key: first
  concept: dsa-dependency-order
  kind: end_check
  stage: apply
  dimension: application
  prompt: A receipt requires payment. Which task can run first if it has no other dependencies?
  reference_answer: An incoming prerequisite blocks the receipt.
  difficulty: 2
  format: choice
  options:
  - text: Payment
    correct: true
  - text: Receipt
    note: An incoming prerequisite blocks the receipt.
- key: sequence
  concept: dsa-dependency-order
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Choose the only ready job A
  - Remove A’s edge to B
  - Release B when its count reaches zero
  reference_answer: Choose the only ready job A → Remove A’s edge to B → Release B when its count reaches
    zero
  difficulty: 2
  stage: apply
---

## Topological sort {#prediction}
<!-- locator: Topological sort -->
<!-- concept: dsa-dependency-order -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-dependency-order -->
<!-- short -->

Draw edges from prerequisite to dependent. Remove a node with zero incoming edges and decrement its successors’ counts. If nodes remain and none is ready, the remaining graph contains a cycle.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-dependency-order -->
<!-- short -->

**A receipt requires payment. Which task can run first if it has no other dependencies?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Report a cycle if unfinished tasks remain. Starting a blocked task violates its dependencies.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Either can go first without violating an incoming edge.

**Check your result.** Three independent drafts all precede one final review. How many valid orders? 6. The drafts have six permutations and review must be last.

## Topological sort {#read}
<!-- locator: Full text -->

**A receipt requires payment. Which task can run first if it has no other dependencies?** An incoming prerequisite blocks the receipt.

Draw edges from prerequisite to dependent. Remove a node with zero incoming edges and decrement its successors’ counts. If nodes remain and none is ready, the remaining graph contains a cycle.

1. Choose the only ready job A
2. Remove A’s edge to B
3. Release B when its count reaches zero

**C requires A and B. D requires C. With no jobs done, how many are ready?** Only A and B have no prerequisites.

Report a cycle if unfinished tasks remain. Starting a blocked task violates its dependencies.

**Two jobs are simultaneously ready. Is the next position forced?** Either can go first without violating an incoming edge.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
