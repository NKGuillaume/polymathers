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
  prompt: Order the steps to trace this case. Search 8 in [2, 5, 8, 9].
  items:
  - Search 8 in [2, 5, 8, 9]
  - Read 5 at index 1 and discard indices 0 and 1
  - Read 8 at index 2
  reference_answer: Search 8 in [2, 5, 8, 9] → Read 5 at index 1 and discard indices 0 and 1 → Read 8
    at index 2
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
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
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
    note: Two candidates can otherwise repeat the same probe. After guessing 500, an upper limit of 499
      would throw away 731. Keep the side that can still contain it.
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
  prompt: A factory meets its deadline at speed 60 and misses at 59. Every higher integer speed works
    once one works. What is the lowest successful speed?
  reference_answer: 59 rules out all smaller speeds. The successful test at 60 closes the gap.
  difficulty: 2
  format: numeric
  answer: 60
  tolerance: 0
- key: another-trace
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: Seek 19 in [5, 19, 8, 24, 30]. Can a comparison with the middle value 8 safely discard everything
    to its left?
  reference_answer: The discarded side contains 19. The list is unsorted.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: The discarded side contains 19. The list is unsorted.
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
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-halving-search
  prompt: With inclusive indices 0 to 7, the lower middle value is below the target. How many indices
    survive?
  answer: 4
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Index 3 was checked. Keep 4 through 7.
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
  prompt: On the same kind of machine, 44 fails and 46 succeeds. Success persists at higher speeds. Which
    integer speed must you test to identify the first success?
  reference_answer: Testing 45 distinguishes the two remaining possible thresholds.
  difficulty: 3
  format: numeric
  answer: 45
  tolerance: 0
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
  prompt: Find 19 in the sorted values 2, 4, 7, 10, 13, 16, 19. How many middle probes including the match?
  reference_answer: The probe values are 10, 16 and 19.
  difficulty: 3
  format: numeric
  answer: 3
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
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Search 8 in [2, 5, 8, 9]
  - Read 5 at index 1 and discard indices 0 and 1
  - Read 8 at index 2
  reference_answer: Search 8 in [2, 5, 8, 9] → Read 5 at index 1 and discard indices 0 and 1 → Read 8
    at index 2
  difficulty: 2
  stage: apply
- key: interval-repair
  concept: dsa-halving-search
  kind: check
  dimension: application
  prompt: Find the index of 6 in sorted [2, 6]. Expected 1. The loop `never ends`. Fix it for any ascending
    list of distinct values, returning -1 on a miss.
  reference_answer: The middle index is 0. Exclude it and test index 1 next.
  difficulty: 2
  format: fix
  lines:
  - 'def find(a, t):'
  - '    lo, hi = 0, len(a) - 1'
  - '    while lo <= hi:'
  - '        m = (lo + hi) // 2'
  - '        if a[m] == t: return m'
  - '        if a[m] < t: lo = m'
  - '        else: hi = m - 1'
  - '    return -1'
  wrong: 5
  fix: '        if a[m] < t: lo = m + 1'
  decoys:
  - '        if a[m] < t: lo = m + 2'
  replies:
  - piece: '        if a[m] < t: lo = m + 2'
    note: For [2, 6] this skips index 1 and returns `-1`. How many positions have you actually ruled out?
  code: true
---

## Binary search {#prediction}
<!-- locator: Binary search -->
<!-- concept: dsa-halving-search -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-halving-search -->
<!-- short -->

On ascending data keep an inclusive interval of possible indices. Compare the lower middle with the target. Exclude that index after a miss. A crossed interval proves absence.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-halving-search -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Move the lower bound one beyond the middle. Two candidates can otherwise repeat the same probe.

### Test the code

<!-- task: interval-repair -->

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What makes the final interval of one value worth testing?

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

### Compare the outcomes
Find the hidden number in 1 to 1000. Predict the surviving interval after each clue.

1. Guess 500 → Higher → 501 to 1000
2. Guess 750 → Lower → 501 to 749
3. Guess 625 → Higher → 626 to 749
4. Guess 687 → Higher → 688 to 749
5. Guess 718 → Higher → 719 to 749
6. Guess 734 → Lower → 719 to 733
7. Guess 726 → Higher → 727 to 733
8. Guess 730 → Higher → 731 to 733
9. Guess 732 → Lower → 731 to 731
10. Guess 731 → Correct → Found in 10

**Watch for this mistake.** After guessing 500, an upper limit of 499 would throw away 731. Keep the side that can still contain it.

**Think back.** What makes the final interval of one value worth testing?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
