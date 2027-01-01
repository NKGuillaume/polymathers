---
slug: dsa-11-two-pointers
title: Two pointers
objectives:
- Two sorted prices sum below the target at the outer ends. Which end can you discard?
- Can a single 5 fill both positions for target 10?
concepts:
- dsa-inward-pointers
exercises:
- key: trace
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Compare 1 + 9 with target 13.
  items:
  - Compare 1 + 9 with target 13
  - Discard 1 because 10 is too small
  - Pair 4 and 9 for 13
  reference_answer: Compare 1 + 9 with target 13 → Discard 1 because 10 is too small → Pair 4 and 9 for
    13
  difficulty: 2
- key: measure
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  format: numeric
  prompt: Find 10 in [1, 3, 7, 12] by pairing the ends and moving one pointer at a time. How many pair
    sums are tested?
  answer: 3
  tolerance: 0
  reference_answer: The sums are 13, 8 and 10.
  difficulty: 2
- key: repair
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: Without order, another partner could be larger than the apparent maximum.
  difficulty: 2
  format: fix
  lines:
  - For a sorted list, compare the outer pair with the target
  - Stop before using one position twice
  - Run the discard rule on unsorted prices
  wrong: 2
  fix: Sort first or use a different lookup method
  decoys:
  - Discard both ends after each miss
  replies:
  - piece: Discard both ends after each miss
    note: Without order, another partner could be larger than the apparent maximum. For target 13, dropping
      both ends loses the 9 needed by 4. Only 1 is ruled out.
- key: algorithm-repair
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  format: fix
  prompt: On sorted [1, 4, 9] with target 5, pair raises `IndexError`. It should return True for 1 + 4.
    Repair the pointer move.
  reference_answer: The first sum is 10. Decreasing j removes 9 and leaves the winning pair.
  difficulty: 2
  lines:
  - 'def pair(a, t):'
  - '    i, j = 0, len(a) - 1'
  - '    while i < j:'
  - '        s = a[i] + a[j]'
  - '        if s == t: return True'
  - '        if s < t: i += 1'
  - '        else: j += 1'
  - '    return False'
  wrong: 6
  fix: '        else: j -= 1'
  decoys:
  - '        else: i += 1'
  replies:
  - piece: '        else: i += 1'
    note: Moving i drops 1, so [1, 4, 9] gives `False` for 5. Which price makes even the smallest pair
      too large?
  code: true
- key: algorithm-repair-2
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  format: fix
  prompt: Two distinct positions must sum to the target. On sorted [5] with target 10, pair gives `True`
    instead of False. Repair the loop.
  reference_answer: Stop when i meets j. Equal prices can still be a pair at different indices.
  difficulty: 2
  lines:
  - 'def pair(a, t):'
  - '    i, j = 0, len(a) - 1'
  - '    while i <= j:'
  - '        s = a[i] + a[j]'
  - '        if s == t: return True'
  - '        if s < t: i += 1'
  - '        else: j -= 1'
  - '    return False'
  wrong: 2
  fix: '    while i < j:'
  decoys:
  - '    while i + 1 < j:'
  replies:
  - piece: '    while i + 1 < j:'
    note: For [5, 5] and target 10 this returns `False`. Adjacent positions are still distinct.
  code: true
- key: decision
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: Can a single 5 fill both positions for target 10?
  reference_answer: The two indices must be different.
  difficulty: 2
  format: blanks
  text: My decision is {{No}}.
  decoys:
  - 'Yes'
  replies:
  - piece: 'Yes'
    note: The two indices must be different.
- key: new-case
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: A boat needs two distinct riders totaling 90 kg. From [35, 40, 50, 70] what is the lighter matching
    mass?
  reference_answer: Forty pairs with fifty.
  difficulty: 2
  format: numeric
  answer: 40
  tolerance: 0
- key: another-trace
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: Two sorted prices sum below the target at the outer ends. Which end can you discard?
  reference_answer: Even the largest partner is too small for the current minimum.
  difficulty: 2
  format: choice
  options:
  - text: The smaller end
    correct: true
  - text: The larger end
    note: Even the largest partner is too small for the current minimum.
  case_of: trace
- key: another-measure
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: A sorted pair search begins at indices 0 and 9. After two inward moves on each side, what index
    gap remains?
  reference_answer: Seven minus two leaves five.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-inward-pointers
  prompt: For sorted [2, 3, 7, 12] and target 9, what is the first value discarded by the outer pair test?
  answer: 12
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Even 2 plus 12 is too large.
- key: another-decision
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: Find 10 in [1, 3, 7, 12] by pairing the ends and moving one pointer at a time. How many pair
    sums are tested?
  reference_answer: The sums are 13, 8 and 10.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: In sorted prices 1, 4, 8, 10, seek 12. How many outer-pair sums are tested before success, including
    the match?
  reference_answer: The sums are 11, 14 and 12.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-inward-pointers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A sorted pair search begins at indices 0 and 9. After two inward moves on each side, what index
    gap remains?
  reference_answer: Seven minus two leaves five.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: dsa-inward-pointers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Can a single 5 fill both positions for target 10?
  reference_answer: The two indices must be different.
  difficulty: 3
  format: choice
  options:
  - text: 'Yes'
    note: The two indices must be different.
  - text: 'No'
    correct: true
- key: elsewhere
  concept: dsa-inward-pointers
  kind: end_check
  stage: transfer
  dimension: application
  prompt: In sorted prices 1, 4, 8, 10, seek 12. How many outer-pair sums are tested before success, including
    the match?
  reference_answer: The sums are 11, 14 and 12.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: dsa-inward-pointers
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two sorted prices sum below the target at the outer ends. Which end can you discard?
  reference_answer: Even the largest partner is too small for the current minimum.
  difficulty: 2
  format: choice
  options:
  - text: The smaller end
    correct: true
  - text: The larger end
    note: Even the largest partner is too small for the current minimum.
- key: sequence
  concept: dsa-inward-pointers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Compare 1 + 9 with target 13
  - Discard 1 because 10 is too small
  - Pair 4 and 9 for 13
  reference_answer: Compare 1 + 9 with target 13 → Discard 1 because 10 is too small → Pair 4 and 9 for
    13
  difficulty: 2
  stage: apply
---

## Two pointers {#prediction}
<!-- locator: Two pointers -->
<!-- concept: dsa-inward-pointers -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-inward-pointers -->
<!-- short -->

For a sorted list, compare the outer pair with the target. Move the left index right if short, or the right index left if over. Stop before using one position twice.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-inward-pointers -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Sort first or use a different lookup method. Without order, another partner could be larger than the apparent maximum.

### Test the code

<!-- task: algorithm-repair -->

<!-- task: algorithm-repair-2 -->

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Why stop as soon as the two pointers meet?

## Two pointers {#read}
<!-- locator: Full text -->

**Two sorted prices sum below the target at the outer ends. Which end can you discard?** Even the largest partner is too small for the current minimum.

For a sorted list, compare the outer pair with the target. Move the left index right if short, or the right index left if over. Stop before using one position twice.

1. Compare 1 + 9 with target 13
2. Discard 1 because 10 is too small
3. Pair 4 and 9 for 13

**Find 10 in [1, 3, 7, 12] by pairing the ends and moving one pointer at a time. How many pair sums are tested?** The sums are 13, 8 and 10.

Sort first or use a different lookup method. Without order, another partner could be larger than the apparent maximum.

**Can a single 5 fill both positions for target 10?** The two indices must be different.

### Compare the outcomes
Use sorted prices 1, 4, 9. The outer sum is 10. Change the target and decide which price is safe to drop.

1. Target 5 → 10 is high → Drop 9
2. Target 10 → Exact pair → Keep both
3. Target 13 → 10 is low → Drop 1

**Watch for this mistake.** For target 13, dropping both ends loses the 9 needed by 4. Only 1 is ruled out.

**Think back.** Why stop as soon as the two pointers meet?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
