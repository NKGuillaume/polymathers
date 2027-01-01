# Algorithm-fix exercise format

A hands-on exercise where the learner is given a short buggy algorithm, a starting input, and the expected output. They must locate the exact line or expression that is wrong and supply the correction. Lines (or expressions inside a line) are indexed.

## When to use

- Off-by-one errors in loops or pointers
- Wrong comparison or update in a search or sort
- Missing edge-case handling (empty list, single element)
- Incorrect midpoint or overflow in binary search
- Wrong discard rule in two-pointers

## Schema

```yaml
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
            right += 1   # bug: should move left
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
```

## Fields

| Field | Required | Meaning |
|-------|----------|---------|
| `format` | yes | Must be `algorithm-fix` |
| `prompt` | yes | What the learner sees |
| `input` | yes | Starting input (and any other parameters) |
| `expected` | yes | What the correct algorithm should produce |
| `code` | yes | The buggy code as a multi-line string |
| `lines` | yes | Ordered list of lines. Each has `index`, `text`, and `correct` |
| `wrong_indices` | yes | List of line indices that are incorrect |
| `reference_answer` | yes | Full correct explanation |
| `replies` | no | Feedback when a specific wrong line is chosen |

## Interaction

1. Show the input, the expected output, and the code with each line numbered/clickable.
2. Learner clicks one line (its index).
3. Learner types the corrected line.
4. Accept if the chosen index is in `wrong_indices` and the typed text matches that line’s `correct` value (or a normalized equivalent).
5. Show the matching `replies` note on a miss.

## Example bugs this format catches

- `right += 1` instead of `right -= 1` in two-pointers
- Binary-search midpoint written as `(low + high) / 2` that can overflow, or an off-by-one in the bounds
- Sort that skips the empty-list case
- Loop condition `left <= right` when it should be `left < right`

## Notes for implementers

- Lines are indexed from 0 in the order they appear.
- Keep the buggy code short (under ~15 lines) so the learner can scan it.
- Prefer bugs that are a single wrong token or a single wrong line.
- The same index idea used in `expression-fix` applies here: the learner selects a piece and supplies the fix.
