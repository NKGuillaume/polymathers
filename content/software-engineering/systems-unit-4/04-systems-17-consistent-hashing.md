---
slug: systems-17-consistent-hashing
title: Consistent hashing
objectives:
- A node joins between two owners on a ring. Which keys change under clockwise assignment?
- A node represents one huge arc. What can improve balance?
concepts:
- copies-along-the-ring
exercises:
- key: trace
  concept: copies-along-the-ring
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Place nodes at 10 and 60.
  items:
  - Place nodes at 10 and 60
  - Place key 75 beyond both
  - Wrap to owner 10
  reference_answer: Place nodes at 10 and 60 → Place key 75 beyond both → Wrap to owner 10
  difficulty: 2
- key: measure
  concept: copies-along-the-ring
  kind: check
  dimension: application
  format: numeric
  prompt: Owners sit at 10, 40 and 80. Which position owns a key at 41?
  answer: 80
  tolerance: 0
  reference_answer: The next clockwise position is 80.
  difficulty: 2
- key: repair
  concept: copies-along-the-ring
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Other keys still meet their original owner first.
  difficulty: 2
  format: fix
  lines:
  - Consistent hashing puts keys and owners on a circle of positions
  - Wrap past the last position to the first owner
  - Move every key when adding an owner
  wrong: 2
  fix: Move just the interval the new node claims
  decoys:
  - Renumber the entire ring on every join
  replies:
  - piece: Renumber the entire ring on every join
    note: Other keys still meet their original owner first. Renumbering all positions defeats the point
      of a fixed ring. Only keys after 10 through 40 meet a new first owner.
- key: decision
  concept: copies-along-the-ring
  kind: check
  dimension: application
  prompt: A node represents one huge arc. What can improve balance?
  reference_answer: Multiple positions divide large arcs among owners.
  difficulty: 2
  format: blanks
  text: My decision is {{Give each machine several spread-out positions}}.
  decoys:
  - Place all machines at one point
  replies:
  - piece: Place all machines at one point
    note: Multiple positions divide large arcs among owners.
- key: new-case
  concept: copies-along-the-ring
  kind: check
  dimension: application
  prompt: Owners at 20 and 90 gain a node at 50. Of keys 15, 25, 50, 51, 85 how many move?
  reference_answer: Only 25 and 50 now reach 50 first.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: copies-along-the-ring
  kind: check
  dimension: application
  prompt: A node joins between two owners on a ring. Which keys change under clockwise assignment?
  reference_answer: Only a section of the old owner’s range changes.
  difficulty: 2
  format: choice
  options:
  - text: Every key on the ring
    note: Only a section of the old owner’s range changes.
  - text: Keys that now encounter it first
    correct: true
  case_of: trace
- key: another-measure
  concept: copies-along-the-ring
  kind: check
  dimension: application
  prompt: On a clockwise ring with nodes at 7 and 30, what position serves key 90?
  reference_answer: Wrap to the first node.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: copies-along-the-ring
  prompt: Ring owners are at 15, 45 and 80. A new owner joins at 30. Which owner position now receives
    key 22 moving clockwise?
  answer: 30
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: The first owner at or after 22 is now 30.
- key: another-decision
  concept: copies-along-the-ring
  kind: check
  dimension: application
  prompt: Owners sit at 10, 40 and 80. Which position owns a key at 41?
  reference_answer: The next clockwise position is 80.
  difficulty: 2
  format: numeric
  answer: 80
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: copies-along-the-ring
  kind: check
  dimension: application
  prompt: Ring positions 15, 35 and 75 own keys clockwise. If node 35 leaves, which position now owns
    key 30?
  reference_answer: Continue clockwise to the next live owner.
  difficulty: 3
  format: numeric
  answer: 75
  tolerance: 0
  case_of: new-case
- key: count
  concept: copies-along-the-ring
  kind: end_check
  stage: recall
  dimension: recall
  prompt: On a clockwise ring with nodes at 7 and 30, what position serves key 90?
  reference_answer: Wrap to the first node.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{7}}
- key: reason
  concept: copies-along-the-ring
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A node represents one huge arc. What can improve balance?
  reference_answer: Multiple positions divide large arcs among owners.
  difficulty: 3
  format: choice
  options:
  - text: Give each machine several spread-out positions
    correct: true
  - text: Place all machines at one point
    note: Multiple positions divide large arcs among owners.
- key: elsewhere
  concept: copies-along-the-ring
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Ring positions 15, 35 and 75 own keys clockwise. If node 35 leaves, which position now owns
    key 30?
  reference_answer: Continue clockwise to the next live owner.
  difficulty: 3
  format: numeric
  answer: 75
  tolerance: 0
- key: first
  concept: copies-along-the-ring
  kind: end_check
  stage: apply
  dimension: application
  prompt: A node joins between two owners on a ring. Which keys change under clockwise assignment?
  reference_answer: Only a section of the old owner’s range changes.
  difficulty: 2
  format: choice
  options:
  - text: Every key on the ring
    note: Only a section of the old owner’s range changes.
  - text: Keys that now encounter it first
    correct: true
- key: sequence
  concept: copies-along-the-ring
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Place nodes at 10 and 60
  - Place key 75 beyond both
  - Wrap to owner 10
  reference_answer: Place nodes at 10 and 60 → Place key 75 beyond both → Wrap to owner 10
  difficulty: 2
  stage: apply
---

## Consistent hashing {#prediction}
<!-- locator: Consistent hashing -->
<!-- concept: copies-along-the-ring -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: copies-along-the-ring -->
<!-- short -->

Consistent hashing puts keys and owners on a circle of positions. Walk clockwise from a key to the first owner, including a match. Wrap past the last position to the first owner.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: copies-along-the-ring -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Move just the interval the new node claims. Other keys still meet their original owner first.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Who owns a key that lands exactly on 40?

## Consistent hashing {#read}
<!-- locator: Full text -->

**A node joins between two owners on a ring. Which keys change under clockwise assignment?** Only a section of the old owner’s range changes.

Consistent hashing puts keys and owners on a circle of positions. Walk clockwise from a key to the first owner, including a match. Wrap past the last position to the first owner.

1. Place nodes at 10 and 60
2. Place key 75 beyond both
3. Wrap to owner 10

**Owners sit at 10, 40 and 80. Which position owns a key at 41?** The next clockwise position is 80.

Move just the interval the new node claims. Other keys still meet their original owner first.

**A node represents one huge arc. What can improve balance?** Multiple positions divide large arcs among owners.

### Compare the outcomes
On a clockwise ring, owners sit at 10 and 60. Add owner 40. Which keys change hands?

1. Key 25 → 60 becomes 40 → Moves
2. Key 50 → 60 stays 60 → Stays
3. Key 75 → 10 stays 10 → Wraps

**Watch for this mistake.** Renumbering all positions defeats the point of a fixed ring. Only keys after 10 through 40 meet a new first owner.

**Think back.** Who owns a key that lands exactly on 40?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
