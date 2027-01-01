---
slug: dsa-14-binary-search
title: Binary search
objectives:
- Can a middle value rule out half an arbitrary unsorted file?
- What does an empty interval mean after valid eliminations?
concepts:
- dsa-halving-search
exercises:
- key: trace
  concept: dsa-halving-search
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Search 8 in [2, 5, 8, 9]
  - Read 5 at index 1 and discard indices 0 and 1
  - Read 8 at index 2
  reference_answer: Search 8 in [2, 5, 8, 9] → Read 5 at index 1 and discard indices 0 and 1 → Read 8 at index
    2
  difficulty: 2
- key: measure
  concept: dsa-halving-search
  kind: check
  dimension: application
  format: numeric
  prompt: With 15 sorted distinct values, how many middle probes at most for a successful search?
  answer: 4
  tolerance: 0
  reference_answer: The largest remaining sizes are 15, 7, 3 and 1.
  difficulty: 2
- key: repair
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Two candidates can otherwise repeat the same probe.
  difficulty: 2
  format: fix
  lines:
  - On ascending data keep an inclusive interval of possible indices
  - A crossed interval proves absence
  - Keep the tested middle as the lower bound after a low miss
  wrong: 2
  fix: Move the lower bound one beyond the middle
  decoys:
  - Move the upper bound below the middle when the target is larger
  replies:
  - piece: Move the upper bound below the middle when the target is larger
    note: Two candidates can otherwise repeat the same probe.
- key: decision
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: What does an empty interval mean after valid eliminations?
  reference_answer: Every candidate has been ruled out.
  difficulty: 2
  format: blanks
  text: My decision is {{The key is absent}}.
  decoys:
  - The key is the last middle
  replies:
  - piece: The key is the last middle
    note: Every candidate has been ruled out.
- key: new-case
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: A sorted archive has IDs [3, 6, 9, 12, 15]. Looking for 12 with the lower middle, how many probes?
  reference_answer: Probe 9 and then 12.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: Can a middle value rule out half an arbitrary unsorted file?
  reference_answer: Only an ordering guarantee justifies the elimination.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: Only an ordering guarantee justifies the elimination.
  - text: 'No'
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: A sorted list has 31 entries. A miss at the center leaves how many entries on either side?
  reference_answer: Remove the middle and halve thirty.
  difficulty: 2
  format: numeric
  answer: 15
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: What does an empty interval mean after valid eliminations?
  reference_answer: Every candidate has been ruled out.
  difficulty: 2
  format: choice
  options:
  - text: The key is the last middle
    note: Every candidate has been ruled out.
  - text: The key is absent
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: With 15 sorted distinct values, how many middle probes at most for a successful search?
  reference_answer: The largest remaining sizes are 15, 7, 3 and 1.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: Can a middle value rule out half an arbitrary unsorted file?
  reference_answer: Only an ordering guarantee justifies the elimination.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: Only an ordering guarantee justifies the elimination.
  - text: 'No'
    correct: true
  case_of: new-case
- key: count
  concept: dsa-halving-search
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A sorted list has 31 entries. A miss at the center leaves how many entries on either side?
  reference_answer: Remove the middle and halve thirty.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{15}}
- key: reason
  concept: dsa-halving-search
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What does an empty interval mean after valid eliminations?
  reference_answer: Every candidate has been ruled out.
  difficulty: 3
  format: choice
  options:
  - text: The key is the last middle
    note: Every candidate has been ruled out.
  - text: The key is absent
    correct: true
- key: elsewhere
  concept: dsa-halving-search
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A sorted archive has IDs [3, 6, 9, 12, 15]. Looking for 12 with the lower middle, how many probes?
  reference_answer: Probe 9 and then 12.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
- key: first
  concept: dsa-halving-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: Can a middle value rule out half an arbitrary unsorted file?
  reference_answer: Only an ordering guarantee justifies the elimination.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: Only an ordering guarantee justifies the elimination.
  - text: 'No'
    correct: true
- key: sequence
  concept: dsa-halving-search
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Search 8 in [2, 5, 8, 9]
  - Read 5 at index 1 and discard indices 0 and 1
  - Read 8 at index 2
  reference_answer: Search 8 in [2, 5, 8, 9] → Read 5 at index 1 and discard indices 0 and 1 → Read 8 at index
    2
  difficulty: 2
  stage: apply
---

## Binary search {#prediction}
<!-- locator: Binary search -->
<!-- concept: dsa-halving-search -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-halving-search -->
<!-- short -->

On ascending data keep an inclusive interval of possible indices. Compare the lower middle with the target. Exclude that index after a miss. A crossed interval proves absence.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-halving-search -->
<!-- short -->

**Can a middle value rule out half an arbitrary unsorted file?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Move the lower bound one beyond the middle. Two candidates can otherwise repeat the same probe.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Every candidate has been ruled out.

**Check your result.** A sorted archive has IDs [3, 6, 9, 12, 15]. Looking for 12 with the lower middle, how many probes? 2. Probe 9 and then 12.

## Binary search {#read}
<!-- locator: Full text -->

**Can a middle value rule out half an arbitrary unsorted file?** Only an ordering guarantee justifies the elimination.

On ascending data keep an inclusive interval of possible indices. Compare the lower middle with the target. Exclude that index after a miss. A crossed interval proves absence.

1. Search 8 in [2, 5, 8, 9]
2. Read 5 at index 1 and discard indices 0 and 1
3. Read 8 at index 2

**With 15 sorted distinct values, how many middle probes at most for a successful search?** The largest remaining sizes are 15, 7, 3 and 1.

Move the lower bound one beyond the middle. Two candidates can otherwise repeat the same probe.

**What does an empty interval mean after valid eliminations?** Every candidate has been ruled out.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
