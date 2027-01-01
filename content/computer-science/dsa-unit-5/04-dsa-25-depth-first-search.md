---
slug: dsa-25-depth-first-search
title: Depth-first search
objectives:
- To explore one corridor to its end before trying another, which pending choice should you resume first?
- What prevents an endless walk around a cycle?
concepts:
- dsa-depth-walk
exercises:
- key: trace
  concept: dsa-depth-walk
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Enter A then B.
  items:
  - Enter A then B
  - Visit B’s only child D
  - Backtrack to A and visit C
  reference_answer: Enter A then B → Visit B’s only child D → Backtrack to A and visit C
  difficulty: 2
- key: measure
  concept: dsa-depth-walk
  kind: check
  dimension: application
  format: numeric
  prompt: A leads to B then C in that order. B leads to D. Both C and D have no exits. What is C’s one-based
    discovery rank?
  answer: 4
  tolerance: 0
  reference_answer: The walk is A, B, D, C.
  difficulty: 2
- key: repair
  concept: dsa-depth-walk
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: A deep branch can reach the goal before a shortcut is tried.
  difficulty: 2
  format: fix
  lines:
  - Depth-first search remembers unfinished paths on a stack or in recursive calls
  - Return the first path as guaranteed shortest
  - The first path found can be long
  wrong: 1
  fix: Use layers for a minimum-hop guarantee
  decoys:
  - Stop at the first hit even if a shorter path is required
  replies:
  - piece: Stop at the first hit even if a shorter path is required
    note: A deep branch can reach the goal before a shortcut is tried. A direct edge from A to C takes
      one hop. Going deep first can postpone that edge.
- key: decision
  concept: dsa-depth-walk
  kind: check
  dimension: application
  prompt: What prevents an endless walk around a cycle?
  reference_answer: Ordering does not remove repeated visits.
  difficulty: 2
  format: blanks
  text: My decision is {{A visited set}}.
  decoys:
  - Alphabetical neighbors alone
  replies:
  - piece: Alphabetical neighbors alone
    note: Ordering does not remove repeated visits.
- key: new-case
  concept: dsa-depth-walk
  kind: check
  dimension: application
  prompt: A folder walk descends 6 edges from its root. How many calls are active there including the
    root?
  reference_answer: Each edge adds a child call.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: another-trace
  concept: dsa-depth-walk
  kind: check
  dimension: application
  prompt: To explore one corridor to its end before trying another, which pending choice should you resume
    first?
  reference_answer: You unwind from the deepest unfinished point.
  difficulty: 2
  format: choice
  options:
  - text: Oldest fork
    note: You unwind from the deepest unfinished point.
  - text: Most recent fork
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-depth-walk
  kind: check
  dimension: application
  prompt: A search walks A, B, C then returns from C to B. How many active vertices remain on that path?
  reference_answer: Only A and B remain.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-depth-walk
  prompt: A depth-first walk visits the chain A, B, C before exploring A’s second child D. How many edges
    does it backtrack from C to A?
  answer: 2
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Return through B before choosing D.
- key: another-decision
  concept: dsa-depth-walk
  kind: check
  dimension: application
  prompt: A leads to B then C in that order. B leads to D. Both C and D have no exits. What is C’s one-based
    discovery rank?
  reference_answer: The walk is A, B, D, C.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-depth-walk
  kind: check
  dimension: application
  prompt: A search visits the chain P, Q, R, S and finds no new exit. How many backtracking steps return
    it to Q?
  reference_answer: Pop S then R.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-depth-walk
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A search walks A, B, C then returns from C to B. How many active vertices remain on that path?
  reference_answer: Only A and B remain.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: dsa-depth-walk
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What prevents an endless walk around a cycle?
  reference_answer: Ordering does not remove repeated visits.
  difficulty: 3
  format: choice
  options:
  - text: Alphabetical neighbors alone
    note: Ordering does not remove repeated visits.
  - text: A visited set
    correct: true
- key: elsewhere
  concept: dsa-depth-walk
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A search visits the chain P, Q, R, S and finds no new exit. How many backtracking steps return
    it to Q?
  reference_answer: Pop S then R.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
- key: first
  concept: dsa-depth-walk
  kind: end_check
  stage: apply
  dimension: application
  prompt: To explore one corridor to its end before trying another, which pending choice should you resume
    first?
  reference_answer: You unwind from the deepest unfinished point.
  difficulty: 2
  format: choice
  options:
  - text: Oldest fork
    note: You unwind from the deepest unfinished point.
  - text: Most recent fork
    correct: true
- key: sequence
  concept: dsa-depth-walk
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Enter A then B
  - Visit B’s only child D
  - Backtrack to A and visit C
  reference_answer: Enter A then B → Visit B’s only child D → Backtrack to A and visit C
  difficulty: 2
  stage: apply
---

## Depth-first search {#prediction}
<!-- locator: Depth-first search -->
<!-- concept: dsa-depth-walk -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-depth-walk -->
<!-- short -->

Depth-first search remembers unfinished paths on a stack or in recursive calls. Mark a vertex before descending. Backtrack when no unseen neighbor remains. The first path found can be long.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-depth-walk -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Use layers for a minimum-hop guarantee. A deep branch can reach the goal before a shortcut is tried.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would change if C appeared first in A’s list?

## Depth-first search {#read}
<!-- locator: Full text -->

**To explore one corridor to its end before trying another, which pending choice should you resume first?** You unwind from the deepest unfinished point.

Depth-first search remembers unfinished paths on a stack or in recursive calls. Mark a vertex before descending. Backtrack when no unseen neighbor remains. The first path found can be long.

1. Enter A then B
2. Visit B’s only child D
3. Backtrack to A and visit C

**A leads to B then C in that order. B leads to D. Both C and D have no exits. What is C’s one-based discovery rank?** The walk is A, B, D, C.

Use layers for a minimum-hop guarantee. A deep branch can reach the goal before a shortcut is tried.

**What prevents an endless walk around a cycle?** Ordering does not remove repeated visits.

### Compare the outcomes
Try B before C. A leads to B and C, B to D, D to C. Stop on first reaching C.

1. Enter A → Pick B → 1 edge
2. Enter B → Pick D → 2 edges
3. Enter D → Reach C → 3 edges

**Watch for this mistake.** A direct edge from A to C takes one hop. Going deep first can postpone that edge.

**Think back.** What would change if C appeared first in A’s list?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
