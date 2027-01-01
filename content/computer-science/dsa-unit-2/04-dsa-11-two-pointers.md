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
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Compare 1 + 9 with target 13
  - Discard 1 because 10 is too small
  - Pair 4 and 9 for 13
  reference_answer: Compare 1 + 9 with target 13 → Discard 1 because 10 is too small → Pair 4 and 9 for 13
  difficulty: 2
- key: measure
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  format: numeric
  prompt: Find 10 in [1, 3, 7, 12] by pairing the ends and moving one pointer at a time. How many pair sums
    are tested?
  answer: 3
  tolerance: 0
  reference_answer: The sums are 13, 8 and 10.
  difficulty: 2
- key: repair
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: Without order, another partner could be larger than the apparent maximum.
- key: algorithm-repair
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  format: algorithm-fix
  prompt: "This two-pointer code should find a pair that sums to 10 in [1, 3, 7, 12]. It returns nothing. Find the mistake and fix it."
  input: "[1, 3, 7, 12], target 10"
  expected: "indices 1 and 2 (3 + 7)"
  code: |
    left = 0
    right = len(nums) - 1
    while left < right:
        s = nums[left] + nums[right]
        if s == target:
            return [left, right]
        elif s < target:
            left += 1
        else:
            right += 1
  lines:
  - index: 0
    text: "left = 0"
    correct: "left = 0"
  - index: 1
    text: "right = len(nums) - 1"
    correct: "right = len(nums) - 1"
  - index: 2
    text: "while left < right:"
    correct: "while left < right:"
  - index: 3
    text: "s = nums[left] + nums[right]"
    correct: "s = nums[left] + nums[right]"
  - index: 4
    text: "if s == target:"
    correct: "if s == target:"
  - index: 5
    text: "return [left, right]"
    correct: "return [left, right]"
  - index: 6
    text: "elif s < target:"
    correct: "elif s < target:"
  - index: 7
    text: "left += 1"
    correct: "left += 1"
  - index: 8
    text: "else:"
    correct: "else:"
  - index: 9
    text: "right += 1"
    correct: "right -= 1"
  wrong_indices: [9]
  reference_answer: "When the sum is too big, move the right pointer left, not right."
  difficulty: 2
  replies:
  - piece: "right += 1"
    note: "Too big means the right value is too large; decrease the right index."
- key: algorithm-repair-2
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  format: algorithm-fix
  prompt: "This code should reject using the same element twice for target 10. It accepts [5]. Find the mistake and fix it."
  input: "[5], target 10"
  expected: "no pair (need two distinct indices)"
  code: |
    left = 0
    right = len(nums) - 1
    while left <= right:
        s = nums[left] + nums[right]
        if s == target:
            return [left, right]
        elif s < target:
            left += 1
        else:
            right -= 1
  lines:
  - index: 0
    text: "left = 0"
    correct: "left = 0"
  - index: 1
    text: "right = len(nums) - 1"
    correct: "right = len(nums) - 1"
  - index: 2
    text: "while left <= right:"
    correct: "while left < right:"
  - index: 3
    text: "s = nums[left] + nums[right]"
    correct: "s = nums[left] + nums[right]"
  - index: 4
    text: "if s == target:"
    correct: "if s == target:"
  - index: 5
    text: "return [left, right]"
    correct: "return [left, right]"
  - index: 6
    text: "elif s < target:"
    correct: "elif s < target:"
  - index: 7
    text: "left += 1"
    correct: "left += 1"
  - index: 8
    text: "else:"
    correct: "else:"
  - index: 9
    text: "right -= 1"
    correct: "right -= 1"
  wrong_indices: [2]
  reference_answer: "Use left < right so the same index is never used twice."
  difficulty: 2
  replies:
  - piece: "while left <= right:"
    note: "<= lets left and right meet on the same element."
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
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: Can a single 5 fill both positions for target 10?
  reference_answer: The two indices must be different.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: The two indices must be different.
  - text: 'No'
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-inward-pointers
  kind: check
  dimension: application
  prompt: Find 10 in [1, 3, 7, 12] by pairing the ends and moving one pointer at a time. How many pair sums
    are tested?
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
  reference_answer: Compare 1 + 9 with target 13 → Discard 1 because 10 is too small → Pair 4 and 9 for 13
  difficulty: 2
  stage: apply
---

## Two pointers {#prediction}
<!-- locator: Two pointers -->
<!-- concept: dsa-inward-pointers -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-inward-pointers -->
<!-- short -->

For a sorted list, compare the outer pair with the target. Move the left index right if short, or the right index left if over. Stop before using one position twice.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-inward-pointers -->
<!-- short -->

**Two sorted prices sum below the target at the outer ends. Which end can you discard?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Sort first or use a different lookup method. Without order, another partner could be larger than the apparent maximum.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
The two indices must be different.

**Check your result.** A boat needs two distinct riders totaling 90 kg. From [35, 40, 50, 70] what is the lighter matching mass? 40. Forty pairs with fifty.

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

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
