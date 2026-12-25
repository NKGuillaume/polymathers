---
slug: hold-one-piece-still
title: Hold one piece still
objectives:
- Turn a question about three numbers into one loop and a scan
- List each different answer once, although numbers repeat
- Work out what the sort and the scans cost together
concepts:
- fix-one-then-scan
- skipping-equal-values
- sorted-scan-cost
exercises:
- key: fix-one-then-scan-do-1-recognise
  concept: fix-one-then-scan
  kind: check
  dimension: comprehension
  format: choice
  prompt: The tiles measure 3, 5, 6 and 9 cm. Three of them must fill a gap of exactly 20 cm. You held the 3 and looked
    for two others that make 17 cm. There were none. What do you do next?
  options:
  - text: Hold the 5, and look for two larger ones that make 17 cm
    note: 5 + 17 is 22. The rest of the gap depends on the tile in your hand.
  - text: Hold the 5, and look for two larger ones that make 15 cm
    correct: true
  - text: Stop, since the smallest tile has not found any partners
    note: So far you know only that no group with the 3 fits. The groups without it are still open.
  reference_answer: You put the 3 away and hold the next tile. Now 20 - 5 = 15 is left, and 6 + 9 fill it. For each
    tile in your hand, the puzzle for two starts again with a new number.
  difficulty: 1
- key: fix-one-then-scan-do-2-reason
  concept: fix-one-then-scan
  kind: check
  dimension: application
  format: blanks
  prompt: The tiles measure 2, 4, 7, 9 and 12 cm. Three of them must make 20 cm. You hold one tile, and two pointers
    search among the larger ones. Finish the trace.
  text: |-
    Hold 2. The other two must make {{18}}.
    4 + 12 = 16 is too small, 7 + 12 = 19 is too large, 7 + 9 = 16 is too small. The ends meet.
    Hold 4. The other two must make {{16}}. The left end starts at {{7}}.
    7 + 12 = 19 is too large. 7 + {{9}} = 16 fits.
  decoys:
  - '20'
  - '2'
  - '4'
  replies:
  - piece: '20'
    note: That is the whole gap. The tile in your hand fills a part of it.
  - piece: '2'
    gap: 3
    note: All groups with the 2 were ruled out in the first round.
  - piece: '4'
    gap: 3
    note: The 4 is in your hand. You have only one tile of this size.
  reference_answer: The answer is 4, 7 and 9. When you hold the 4, the search starts to its right, because all groups
    with the 2 have been ruled out.
  difficulty: 2
- key: fix-one-then-scan-do-3-rebuild
  concept: fix-one-then-scan
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return three sizes that fill the gap exactly, in rising order, or an empty list. If several groups fit, return the one with the smallest first size, and among those the one with the smallest second size.

    Example: `three_fill([9, 2, 12, 4, 7], 20)` returns `[4, 7, 9]`.

    Put the blocks in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def three_fill(sizes, gap):
        sizes = sorted(sizes)
  - |2-
        for i in range(len(sizes)):
            left, right = i + 1, len(sizes) - 1
  - |2-
            while left < right:
                total = sizes[i] + sizes[left] + sizes[right]
  - |2-
                if total == gap:
                    return [sizes[i], sizes[left], sizes[right]]
  - |2-
                if total < gap:
                    left += 1
                else:
                    right -= 1
  - '    return []'
  decoys:
  - |2-
        for i in range(len(sizes)):
            left, right = 0, len(sizes) - 1
  - |2-
                if total < gap:
                    right -= 1
                else:
                    left += 1
  replies:
  - piece: |2-
          for i in range(len(sizes)):
              left, right = 0, len(sizes) - 1
    note: The search starts at the held tile itself and can use it twice. `three_fill([2, 5], 9)` returns `[2, 2,
      5]`, but there is only one tile of 2.
  - piece: |2-
                  if total < gap:
                      right -= 1
                  else:
                      left += 1
    note: The total is too small, and this takes a smaller size on the right. `three_fill([1, 2, 4, 8], 13)` returns
      `[]`, although 1, 4 and 8 fit.
  - piece: |2-
                  if total < gap:
                      left += 1
                  else:
                      right -= 1
    before: |2-
                  if total == gap:
                      return [sizes[i], sizes[left], sizes[right]]
    note: One end moves before the total is checked, so other sizes are returned than those that were added up. `three_fill([1,
      2, 5, 9], 12)` returns `[1, 2, 5]`.
  reference_answer: Sort once, hold one size, scan the sizes to its right. The scan is the one you know from two numbers.
  difficulty: 3
- key: fix-one-then-scan-do-4-reason
  concept: fix-one-then-scan
  kind: check
  dimension: comprehension
  format: choice
  prompt: The sizes 2, 4, 7, 9, 12 are sorted. You hold the 4 and search only among 7, 9 and 12. Why can you leave
    out the 2?
  options:
  - text: The 2 is too small to be part of any answer
    note: 'With another gap it could be: 2 + 4 + 7 makes 13. The reason is not its size.'
  - text: All groups with the 2 were tried before
    correct: true
  - text: The total would no longer rise from left to right
    note: The order of the row stays the same. Ask which groups with the 2 are still open.
  reference_answer: When the 2 was held, it met every pair to its right, also those with the 4. So the search for
    the next held number starts one place further.
  difficulty: 2
- key: skipping-equal-values-do-1-recognise
  concept: skipping-equal-values
  kind: check
  dimension: comprehension
  format: choice
  prompt: You want all different ways to fill a gap of 10 cm with three tiles. The tiles measure 2, 2, 6 and 8 cm.
    Before the search, a friend takes away the second 2, "because equal tiles bring nothing new". What happens?
  options:
  - text: A way is lost
    correct: true
  - text: Nothing changes
    note: Without the second 2, only 2 + 6 + 8 is left, and that makes 16. Is there no way with both of the 2 cm tiles?
  - text: The same way is found twice
    note: There are no equal tiles left, so nothing can come twice. But look at what is missing.
  reference_answer: 2 + 2 + 6 = 10 needs both of them. The second 2 may be skipped only as the tile that you hold.
    As a partner for the first 2, it must stay in the row.
  difficulty: 1
- key: skipping-equal-values-do-2-reason
  concept: skipping-equal-values
  kind: check
  dimension: application
  format: blanks
  prompt: The sizes are 1, 1, 2, 4, 4, 5, and three of them must make 10. List all different ways. Finish the trace.
  text: |-
    Hold the first 1. The first total of 10 is 1 + 4 + {{5}}.
    After this hit the left end moves on. The next size is {{4}} again, so it is {{skipped}}.
    Hold the second 1? No, a 1 was held just before.
    Hold the 2. 2 + 4 + 5 is too large, and then {{2 + 4 + 4}} fits.
  decoys:
  - tested
  - 1 + 4 + 5
  replies:
  - piece: tested
    gap: 3
    note: With the same left size and the same tile in the hand you would find the same way again.
  - piece: 1 + 4 + 5
    gap: 4
    note: This way is on the list already, and now you hold the 2.
  - piece: '4'
    gap: 1
    note: 1 + 4 + 4 makes only 9.
  reference_answer: 'There are two different ways. In the second one both tiles of 4 are used, and that is allowed:
    equal numbers may stand together in one answer.'
  difficulty: 3
- key: skipping-equal-values-do-3-rebuild
  concept: skipping-equal-values
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return all different groups of three sizes that make the gap. No group may come twice.

    Example: `all_trios([1, 1, 3, 3, 5, 7], 9)` returns `[[1, 1, 7], [1, 3, 5]]`.
  code: true
  text: |-
    def all_trios(sizes, gap):
        sizes = sorted(sizes)
        found = []
        for i in range(len(sizes)):
            if i > 0 and {{sizes[i] == sizes[i - 1]}}:
                continue
            left, right = i + 1, len(sizes) - 1
            while left < right:
                total = sizes[i] + sizes[left] + sizes[right]
                if total < gap:
                    left += 1
                elif total > gap:
                    right -= 1
                else:
                    found.append([sizes[i], sizes[left], sizes[right]])
                    {{left += 1}}
                    while left < right and {{sizes[left] == sizes[left - 1]}}:
                        left += 1
        return found
  decoys:
  - sizes[i] == sizes[i + 1]
  - sizes[left] == sizes[left + 1]
  - right += 1
  replies:
  - piece: sizes[i] == sizes[i + 1]
    gap: 1
    note: This looks forward, and the last size has nothing after it. `all_trios([1, 3, 5], 9)` stops with an `IndexError`.
  - piece: sizes[left] == sizes[left + 1]
    gap: 3
    note: After the step, `left` stands on the second 3, and the size after it is a 5. So the second 3 is not skipped.
      `all_trios([1, 3, 3, 5], 9)` returns `[[1, 3, 5], [1, 3, 5]]`.
  - piece: right += 1
    gap: 2
    note: After a hit the ends must come closer. This leaves the list, and `all_trios([1, 3, 5], 9)` stops with an
      `IndexError`.
  reference_answer: Both tests look back at a size that has been used. The held size is compared with the one held
    before, the left size with the one just used in a hit.
  difficulty: 4
- key: skipping-equal-values-do-4-reason
  concept: skipping-equal-values
  kind: check
  dimension: comprehension
  format: choice
  prompt: A colleague does not skip equal sizes. They sort the list, put each hit into a set as a tuple such as `(1,
    3, 5)`, and return the set. Are the ways in it right?
  options:
  - text: No, because a set cannot hold any tuples
    note: A tuple of numbers can be stored in a set. A list cannot.
  - text: No, (1, 3, 5) and (3, 1, 5) would both be in it
    note: The list is sorted, and the held size stands left of the other two. So which order do you always get?
  - text: Yes, but equal ways may be built many times
    correct: true
  reference_answer: The set throws repeats away after the work was done. Skipping avoids the work.
  difficulty: 3
- key: sorted-scan-cost-do-1-recognise
  concept: sorted-scan-cost
  kind: check
  dimension: comprehension
  format: choice
  prompt: You hold each of 200 tiles in turn, and for each one you walk along the row of the tiles after it. Next
    time you have 400 tiles. How much longer do all the walks take together?
  options:
  - text: About four times as long
    correct: true
  - text: About twice as long, for twice as many tiles
    note: There are twice as many walks. But the row is also twice as long, so each walk takes longer too.
  - text: Just as long, since you sort the tiles only once
    note: The sorting is done once. The walks are done again for each tile, and now there are 400.
  reference_answer: 'Twice as many walks, and each one about twice as long: 2 × 2 = 4. For n tiles, the walks grow
    like n².'
  difficulty: 1
- key: sorted-scan-cost-do-2-reason
  concept: sorted-scan-cost
  kind: check
  dimension: application
  format: blanks
  prompt: Six sorted numbers stand at the places 0 to 5. You hold one, and two pointers scan the numbers to its right.
    With m numbers to the right, a scan computes at most m - 1 totals. Finish the count.
  text: |-
    Hold place 0: 5 numbers to the right, at most 4 totals.
    Hold place 1: {{4}} numbers to the right, at most {{3}} totals.
    Hold place 2: at most 2 totals. Hold place 3: at most 1.
    All scans together: at most {{10}} totals.
    All groups of three: 6 × 5 × 4 / 6 = {{20}}.
  decoys:
  - '120'
  - '15'
  - '5'
  replies:
  - piece: '120'
    gap: 4
    note: That is 6 × 5 × 4. It counts every group in each of its six orders.
  - piece: '15'
    gap: 3
    note: That is the number of all pairs. Add 4, 3, 2 and 1.
  - piece: '5'
    note: Those are the numbers to the right of place 0.
  reference_answer: With 6 numbers that is only half. With 1,000 numbers it is 498,501 totals against about 166 million
    groups.
  difficulty: 3
- key: sorted-scan-cost-do-3-rebuild
  concept: sorted-scan-cost
  kind: check
  dimension: application
  format: order
  prompt: |-
    A lift takes three parcels, up to a weight limit. Count the groups of three that it can take. The function counts many groups at once, so that it needs about n² steps and not n³.

    Example: `trios_that_fit([5, 1, 4, 2], 10)` returns `3`. Only 2, 4 and 5 are too heavy together.

    Put the blocks in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def trios_that_fit(weights, limit):
        weights = sorted(weights)
        count = 0
  - |2-
        for i in range(len(weights)):
            left, right = i + 1, len(weights) - 1
  - |2-
            while left < right:
                total = weights[i] + weights[left] + weights[right]
  - |2-
                if total <= limit:
                    count += right - left
                    left += 1
  - |2-
                else:
                    right -= 1
  - '    return count'
  decoys:
  - |2-
                if total <= limit:
                    count += 1
                    left += 1
  - |2-
        for i in range(len(weights)):
            left, right = 0, len(weights) - 1
  replies:
  - piece: |2-
                  if total <= limit:
                      count += 1
                      left += 1
    note: This counts one group, but the held weight and the left one fit with all the others up to `right`. `trios_that_fit([1,
      1, 1, 1], 3)` returns `3`, and the right number is 4.
  - piece: |2-
          for i in range(len(weights)):
              left, right = 0, len(weights) - 1
    note: The held parcel can be used again, and groups are counted more than once. `trios_that_fit([1, 1, 1], 3)`
      returns `9`, but there is only one group.
  reference_answer: If the group with the right end fits, it also fits with every smaller weight between the ends.
    That gives right - left groups in one step.
  difficulty: 4
- key: sorted-scan-cost-do-4-reason
  concept: sorted-scan-cost
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A program sorts 1,000 numbers once and then scans for each held number: up to about 500,000 totals. The
    sort needs about 10,000 comparisons. A colleague offers a sort that is twice as fast. How much does that help?'
  options:
  - text: A lot, because every scan depends on the sorted list
    note: The scans depend on the order, but not on how fast it was made.
  - text: The whole program becomes about twice as fast
    note: Only the sort does. What share of the work is that?
  - text: Hardly at all, because the scans take most of the time
    correct: true
  reference_answer: It saves about 5,000 of 510,000 steps, which is 1 in 100. Improve the part that is repeated.
  difficulty: 2
- key: fix-one-then-scan-recall-1-recognise
  concept: fix-one-then-scan
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for three numbers in a list with a given total. How does the search become a problem that you know?
  options:
  - text: Search for one number that is a third of the total
    note: The three numbers need not be equal. 1, 2 and 9 make 12 as well.
  - text: Hold one number and search for the other two
    correct: true
  - text: Search for the two largest numbers and add a third
    note: The answer may not hold the largest numbers at all.
  reference_answer: For each held number, the rest is a search for two numbers with a given total.
  difficulty: 1
- key: fix-one-then-scan-recall-2-rebuild
  concept: fix-one-then-scan
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for three numbers in a sorted list. One number is held at place `i`. Where does the left pointer
    start?
  options:
  - text: At 0
    note: Groups with an earlier number were tried when that number was held. And `left` would come to the held place
      itself.
  - text: At `i`
    note: Then the held number could be used twice.
  - text: At `i + 1`
    correct: true
  reference_answer: The held number, the left one and the right one stand at three different places, from left to
    right.
  difficulty: 1
- key: fix-one-then-scan-solve-1-rebuild
  concept: fix-one-then-scan
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return `True` if three of the weights make the load exactly. It holds one weight and
    looks for the other two with a set. `trio_exists([4, 1, 6], 11)` should return `True`, but returns `False`. Find
    the line to fix.
  code: true
  lines:
  - 'def trio_exists(weights, load):'
  - '    for i, held in enumerate(weights):'
  - '        seen = set()'
  - '        for weight in weights[i + 1:]:'
  - '            if load - weight in seen:'
  - '                return True'
  - '            seen.add(weight)'
  - '    return False'
  wrong: 4
  fix: '            if load - held - weight in seen:'
  decoys:
  - '            if load - held in seen:'
  - '            if held + weight in seen:'
  replies:
  - piece: '            if load - held in seen:'
    note: This looks for one weight that fills the rest alone. `trio_exists([6, 1, 4], 11)` returns `False`.
  - piece: '            if held + weight in seen:'
    note: This is what you have so far, not what is missing. `trio_exists([6, 1, 4], 11)` returns `False`.
  reference_answer: The partner must fill what the held weight and the current one leave open. With a set the weights
    need not be sorted.
  difficulty: 3
- key: fix-one-then-scan-solve-2-transfer
  concept: fix-one-then-scan
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    The numbers are positive and sorted. Return `True` if one of them is the sum of two others, at two other places.

    Example: `one_is_a_sum([3, 5, 7, 8])` returns `True`, because 3 + 5 = 8.

    The larger number is held at place `i`. Type the missing parts.
  code: true
  typed: true
  accept:
  - - 0, -1 + i
    - (0, i - 1)
    - 0, i
    - (0, i)
    - 0, len(numbers) - 1
    - (0, len(numbers) - 1)
  - []
  - - left = left + 1
    - left = 1 + left
  - - right = right - 1
    - right = -1 + right
  text: |-
    def one_is_a_sum(numbers):
        for i in range(len(numbers)):
            left, right = {{0, i - 1}}
            while left < right:
                total = numbers[left] + numbers[right]
                if total == {{numbers[i]}}:
                    return True
                if total < numbers[i]:
                    {{left += 1}}
                else:
                    {{right -= 1}}
        return False
  decoys:
  - i + 1, len(numbers) - 1
  - i
  - left -= 1
  replies:
  - piece: i + 1, len(numbers) - 1
    gap: 1
    note: The numbers to the right are at least as large as the held one, so two of them are too much. `one_is_a_sum([3,
      5, 8])` returns `False`.
  - piece: i
    gap: 2
    note: '`i` is the place of the held number, not the number itself. `one_is_a_sum([3, 5, 8])` returns `False`.'
  - piece: left -= 1
    gap: 3
    note: The total is too small, so the left end has to move to larger numbers. `one_is_a_sum([1, 3, 5, 8])` returns
      `False`.
  reference_answer: All numbers are positive, so a sum is larger than its two parts. That is why the two others stand
    to the left of the held number.
  difficulty: 4
- key: fix-one-then-scan-solve-3-recognise
  concept: fix-one-then-scan
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In which task does it help to hold one item and scan the others from both ends?
  options:
  - text: Find three parcels that fill a van exactly
    correct: true
  - text: Find the three heaviest parcels for a van
    note: Sort the parcels and take the last three. There is no total to meet.
  - text: Find three days in a row with the most sales
    note: Neighbours are given, so there is only one group for each first day. Nothing has to be searched for.
  reference_answer: The clue is three items from anywhere that must meet a condition on their total.
  difficulty: 2
- key: fix-one-then-scan-solve-4-transfer
  concept: fix-one-then-scan
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You need four sizes from a sorted list of n that fill a gap exactly. You build on the method for three sizes.
    What is the natural next step?
  options:
  - text: Hold one size, then move three pointers in one scan
    note: With three pointers, a wrong total no longer tells you which of them must move.
  - text: Hold two sizes in nested loops, then scan for two
    correct: true
  - text: Find three sizes that fill the gap, then add a fourth
    note: If three fill the gap, a fourth makes the total too large.
  reference_answer: Each further number adds one loop around the scan. So four numbers take O(n³) time this way, and
    three take O(n²).
  difficulty: 3
- key: skipping-equal-values-recall-1-rebuild
  concept: skipping-equal-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A sorted list `sizes` has repeats. You hold one size after another at place `i` and want all different groups.
    Which test tells you to skip a size?
  options:
  - text: '`sizes[i] == sizes[i + 1]`, while there is a next one'
    note: This skips the first of two equal sizes. A group that needs both of them is lost.
  - text: '`sizes[i] == sizes[i - 1]`, for `i > 0`'
    correct: true
  - text: '`sizes[i] in sizes`, for every place `i`'
    note: Each size is in the list, so everything would be skipped.
  reference_answer: 'Look back: if the same size was held just before, everything with it has been found.'
  difficulty: 2
- key: skipping-equal-values-recall-2-reason
  concept: skipping-equal-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is it easy to skip equal numbers in a sorted list?
  options:
  - text: They stand side by side
    correct: true
  - text: The sort has removed them
    note: A sort keeps every number. If they were gone, there would be nothing to skip.
  - text: They all stand at the front
    note: Only the smallest number stands at the front. Repeats can be anywhere in the row.
  reference_answer: So one comparison with the neighbour is enough, and no set is needed.
  difficulty: 1
- key: skipping-equal-values-solve-1-rebuild
  concept: skipping-equal-values
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The list `sizes` is sorted. This function should return each different pair with the given total once. `different_pairs([2,
    4, 4, 6], 8)` should return `[(2, 6), (4, 4)]`, but returns `[(2, 6)]`. Find the line to fix.
  code: true
  lines:
  - 'def different_pairs(sizes, goal):'
  - '    found = []'
  - '    for i, size in enumerate(sizes):'
  - '        if size in sizes[i + 1:]:'
  - '            continue'
  - '        if goal - size in sizes[i + 1:]:'
  - '            found.append((size, goal - size))'
  - '    return found'
  wrong: 3
  fix: '        if size in sizes[:i]:'
  decoys:
  - '        if goal - size in sizes[:i]:'
  - '        if size not in sizes[:i]:'
  replies:
  - piece: '        if goal - size in sizes[:i]:'
    note: This looks at the partner, not at the size itself. The second 3 is held again. `different_pairs([2, 3, 3,
      5], 8)` returns `[(3, 5), (3, 5)]`.
  - piece: '        if size not in sizes[:i]:'
    note: Now each size is skipped when it is new. `different_pairs([3, 5], 8)` returns `[]`.
  reference_answer: Skip a size that was held before, not one that comes again later. The pair 4 and 4 is found while
    the first 4 is held.
  difficulty: 3
- key: skipping-equal-values-solve-2-transfer
  concept: skipping-equal-values
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A sorted list of scores has repeats. Return each different score with the number of times it comes.

    Example: `score_runs([5, 5, 7, 8, 8, 8])` returns `[(5, 2), (7, 1), (8, 3)]`.

    `start` is the first place of a score, and `end` moves past all equal ones. Type the missing parts.
  code: true
  typed: true
  accept:
  - - len(scores) > end
    - end != len(scores)
    - end <= len(scores) - 1
  - - -start + end
  - []
  text: |-
    def score_runs(scores):
        out = []
        start = 0
        while start < len(scores):
            end = start + 1
            while {{end < len(scores)}} and scores[end] == scores[start]:
                end += 1
            out.append((scores[start], {{end - start}}))
            start = {{end}}
        return out
  decoys:
  - end <= len(scores)
  - end - start + 1
  - end + 1
  replies:
  - piece: end <= len(scores)
    gap: 1
    note: Place `len(scores)` is past the last entry. `score_runs([5, 5])` stops with an `IndexError`.
  - piece: end - start + 1
    gap: 2
    note: '`end` is one place past the run, so nothing has to be added. `score_runs([5, 5])` returns `[(5, 3)]`.'
  - piece: end + 1
    gap: 3
    note: '`end` is the start of the next run. This jumps over it. `score_runs([5, 7])` returns `[(5, 1)]`.'
  reference_answer: After the inner loop, `end` stands on the first score that is different, or just past the list.
    So the run has end - start scores, and the next run starts at `end`.
  difficulty: 4
- key: skipping-equal-values-solve-3-reason
  concept: skipping-equal-values
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Three of the numbers 2, 2, 2, 4, 4, 4 must make 8. A slow program tries every group of three different places.
    How many of these groups make 8?
  answer: 9
  tolerance: 0
  unit: groups
  reference_answer: 'Only 2 + 2 + 4 makes 8. There are 3 ways to choose two of the three 2s, and 3 ways to choose
    a 4: 3 × 3 = 9. A program that skips equal numbers reports this answer once.'
  difficulty: 3
- key: sorted-scan-cost-recall-1-reason
  concept: sorted-scan-cost
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You sort n numbers. Then you hold each number in turn and scan the rest with two pointers. How does the
    time grow?
  options:
  - text: O(n log n), because of the sort
    note: The sort is only the first part. After it come n scans.
  - text: O(n³), because of three numbers
    note: That would be a loop for each of the three. How many numbers does one scan move past?
  - text: O(n²), because of the scans
    correct: true
  reference_answer: O(n log n) for the sort and O(n²) for the scans. For large n the second part decides.
  difficulty: 1
- key: sorted-scan-cost-recall-2-reason
  concept: sorted-scan-cost
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for three numbers with a given total. What does the scan with two pointers save, compared with
    trying every group of three?
  options:
  - text: For each held number, one walk replaces all pairs
    correct: true
  - text: The held number, because two numbers are enough
    note: Three numbers are still needed, and each number is held once.
  - text: The sort, because the pointers work in any order
    note: 'It is the other way round: without the sort the pointers are of no use.'
  reference_answer: So the time falls from O(n³) to O(n²).
  difficulty: 2
- key: sorted-scan-cost-solve-1-reason
  concept: sorted-scan-cost
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program tries every group of three songs from a playlist of 20 songs. The order inside a group does not
    count. How many groups are there?
  answer: 1140
  tolerance: 0
  unit: groups
  reference_answer: 20 × 19 × 18 / 6 = 1,140. With one song held and a scan for the other two, at most 19 × 18 / 2
    = 171 totals are needed.
  difficulty: 3
- key: sorted-scan-cost-solve-2-rebuild
  concept: sorted-scan-cost
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: For n sorted numbers, one is held at each place, and two pointers scan the numbers to its right. With m
    numbers there, a scan computes at most m - 1 totals. This function should return the most totals for all scans
    together. `most_totals(6)` should return `10`, but returns `15`. Find the line to fix.
  code: true
  lines:
  - 'def most_totals(n):'
  - '    work = 0'
  - '    for held in range(n):'
  - '        to_the_right = n - held'
  - '        work += max(0, to_the_right - 1)'
  - '    return work'
  wrong: 3
  fix: '        to_the_right = n - held - 1'
  decoys:
  - '        to_the_right = n - 1'
  - '        to_the_right = n - held - 2'
  replies:
  - piece: '        to_the_right = n - 1'
    note: This is right for place 0 only. For later places fewer numbers are left. `most_totals(6)` returns `24`.
  - piece: '        to_the_right = n - held - 2'
    note: For place 0 this gives 4 numbers, but 5 stand to its right. `most_totals(6)` returns `6`.
  reference_answer: With 6 numbers and place 0 held, 5 numbers stand to the right. The sum is 4 + 3 + 2 + 1 = 10,
    or (n - 1)(n - 2)/2 in general.
  difficulty: 3
- key: sorted-scan-cost-solve-3-reason
  concept: sorted-scan-cost
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: To be safe, a developer calls `sorted(numbers)` again for every held number. `numbers` is the original list,
    which is in no order. What does this do to the time for n numbers?
  options:
  - text: Nothing, because the scans still take O(n²)
    note: Each round now has a sort as well, and for large n it takes longer than the scan of that round.
  - text: It becomes O(n³), one n for each number
    note: A sort takes O(n log n), which is less than n².
  - text: 'It adds n sorts: O(n² log n) in all'
    correct: true
  reference_answer: One sort before the loop is enough, because the order does not change. Keep out of a loop what
    gives the same result every time.
  difficulty: 3
- key: sorted-scan-cost-connect-1-recognise
  concept: sorted-scan-cost
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: You work with a sorted list of n numbers and use the best method that you know so far. Is one walk enough,
    or do you need a walk for each number?
  groups:
    One walk is enough:
    - Does any number come twice?
    - Do two numbers have the total 50?
    A walk for each number:
    - Do three numbers have the total 50?
    - How many groups of three have at most the total 50?
  replies:
  - piece: Does any number come twice?
    note: In a sorted list equal numbers are neighbours.
  - piece: Do two numbers have the total 50?
    note: Two pointers from both ends pass each number at most once.
  - piece: Do three numbers have the total 50?
    note: After one number is held, a scan for the other two begins. How many numbers can be held?
  - piece: How many groups of three have at most the total 50?
    note: One step can count many groups at once, but one number still has to be held.
  reference_answer: With one free choice more, there is one loop more around the walk.
  difficulty: 3
- key: fix-one-then-scan-connect-1-transfer
  concept: fix-one-then-scan
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A list of prices is in no order. You need the original places of three prices with a given total, and you
    do not want to sort. You hold one price. What do you do with the prices after it?
  options:
  - text: Move two pointers inwards from both ends
    note: Without an order, a wrong total does not tell you which end to move.
  - text: Look up each missing partner in a dictionary
    correct: true
  - text: Compare each of them with all of the others
    note: This is right, but it tries all pairs for each held price. A lookup saves one of these loops.
  reference_answer: 'Hold one, and the rest is the search for two prices. Any method for two will do: a dictionary
    from price to place gives the places at once.'
  difficulty: 3
- key: fix-one-then-scan-distinguish-1
  concept: fix-one-then-scan
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A version of the search for three tiles starts the left pointer at 0 and not at `i + 1`. The rest is right: hold
    one size of the sorted list, then move two pointers. For which sizes does it give a wrong answer with a gap of 20?'
  options:
  - text: 2, 9, 16
    correct: true
  - text: 2, 9, 9
    note: Here 2 + 9 + 9 is a real group, and this version finds the same one.
  - text: 1, 2, 3
    note: No total reaches 20, even with a tile used twice. It returns an empty list, which is right.
  reference_answer: Holding the 2, the version reaches 2 + 2 + 16 = 20 and uses the one tile of 2 cm twice. No three different
    tiles of 2, 9 and 16 make 20.
  difficulty: 3
- key: skipping-equal-values-distinguish-1
  concept: skipping-equal-values
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want all different ways to make 10 with three of the sizes 1, 2, 2, 3, 3, 4, 4, 5, 7. A friend first throws
    every second copy out of the list and only then searches. Which ways does the friend still find?
  groups:
    Still found:
    - 1 + 2 + 7
    - 1 + 4 + 5
    - 2 + 3 + 5
    Lost:
    - 2 + 4 + 4
    - 3 + 3 + 4
  replies:
  - piece: 1 + 2 + 7
    note: Three different sizes, so one copy of each is enough.
  - piece: 1 + 4 + 5
    note: Three different sizes, so one copy of each is enough.
  - piece: 2 + 3 + 5
    note: Three different sizes, so one copy of each is enough.
  - piece: 2 + 4 + 4
    note: This needs both 4s, and one was thrown out.
  - piece: 3 + 3 + 4
    note: This needs both 3s, and one was thrown out.
  reference_answer: Skipping is about not holding or using a value again in the same position. The copies must stay in the
    list, because one way can need two of them.
  difficulty: 3
- key: sorted-scan-cost-distinguish-1
  concept: sorted-scan-cost
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each method starts with n numbers in no order. Count the work for very large n.
  groups:
    About n log n:
    - Sort once, then compare neighbours
    - Sort once, then two pointers for one pair
    About n²:
    - Sort once, then a scan for each number
    - Add up every pair, with no sort
  replies:
  - piece: Sort once, then compare neighbours
    note: One sort and one walk. The sort is the larger part.
  - piece: Sort once, then two pointers for one pair
    note: One sort and one walk of at most n - 1 totals.
  - piece: Sort once, then a scan for each number
    note: n scans, each of up to n totals.
  - piece: Add up every pair, with no sort
    note: There are n(n - 1)/2 pairs.
  reference_answer: What happens once is added. What happens again for each number is multiplied by n.
  difficulty: 3
- key: sorted-scan-cost-transfer-1
  concept: sorted-scan-cost
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A program finds three prices with a given total: it sorts, then scans once for each held price. No three fit, so
    every scan runs to the end. With 1,000 prices it takes 2 seconds. Nearly all of that is scanning. About how many seconds
    does it take with 3,000 prices?'
  answer: 18
  tolerance: 0
  unit: seconds
  reference_answer: 'The scans grow like n². Three times the prices means 3 × 3 = 9 times the totals: 9 × 2 = 18 seconds.'
  difficulty: 3
---

## One tile in the hand {#fix-one-then-scan}
<!-- locator: Idea 1 -->
<!-- concept: fix-one-then-scan -->
<!-- level: beginner -->

A mosaic has a gap of 20 cm. Exactly three tiles in a row must fill it. Trying all groups of three is a lot of work.

So hold one tile still. Say it measures 4 cm. Now 16 cm are left, and **two** tiles must fill them. That is a puzzle you know: put the other tiles in order and let two people search from both ends.

No luck? Put the 4 away and hold the next tile.

What the parts stand for:

- the tile in your hand is one loop, `for i in ...`
- the search from both ends is the scan with `left` and `right`
- the rest of the gap is `gap - sizes[i]`

The clue: you need **three** items that fit together. Hold one, and only two are left to find.

<!-- level: intermediate -->

With one tile in the hand, a question about three numbers becomes a question about two.

```python
def three_fill(sizes, gap):
    sizes = sorted(sizes)
    for i in range(len(sizes)):
        left, right = i + 1, len(sizes) - 1
        while left < right:
            total = sizes[i] + sizes[left] + sizes[right]
            if total == gap:
                return [sizes[i], sizes[left], sizes[right]]
            if total < gap:
                left += 1
            else:
                right -= 1
    return []
```

For 2, 4, 7, 9, 12 and a gap of 20:

- Hold 2. The others must make 18. 4 + 12 = 16, 7 + 12 = 19, 7 + 9 = 16. No pair.
- Hold 4. The others must make 16. 7 + 12 = 19, 7 + 9 = 16. Found: 4, 7, 9.

`left` starts at `i + 1`, not at 0. A group with a tile further left was tried when that tile was in the hand. Starting at 0 could also use the held tile twice.

<!-- level: advanced -->

Is any group of three missed? Take places a < b < c whose sizes make the gap. If the loop has not returned before, it reaches i = a. At that moment b and c both lie to the right of i, and the scan looks for the pair total `gap - sizes[a]`. The scan never leaves out a fitting pair. So it finds b and c, or another pair with the same total.

The same idea works with other scans. If the list may not be sorted, hold one number and look for the pair with a set. The set must be new for each held number, and it holds only numbers to the right of it.

It also works for more numbers. For four, hold two in two nested loops and scan for the rest. Each extra number costs one more loop.

The held number need not be the smallest. To ask "is one number the sum of two others?" among positive numbers, hold the *largest* and scan to its left.


## The same tile again {#skipping-equal-values}
<!-- locator: Idea 2 -->
<!-- concept: skipping-equal-values -->
<!-- level: beginner -->

Now you want a list of **all different** ways to fill the gap. Among the tiles are two of 1 cm and two of 3 cm.

You hold the first 1 and find all partners for it. The next tile in the row is also a 1. Must you test it?

No. It has the same size, and it has fewer partners left, because the first 1 now lies behind it. It can only bring ways that are on your list already. Put it aside.

It is the same inside the scan. If you have just used a 3 on the left, and the next tile is also a 3, step over it.

One warning: put aside the *second* equal tile, not the first. A way such as 1 + 1 + 7 needs both of them. It is found while you hold the first one.

<!-- level: intermediate -->

You put the second equal tile aside, never the first. In code this happens at two places. The first is where a number is held:

```python
if i > 0 and sizes[i] == sizes[i - 1]:
    continue
```

The second is after a hit, where the left end moves past equal numbers:

```python
found.append([sizes[i], sizes[left], sizes[right]])
left += 1
while left < right and sizes[left] == sizes[left - 1]:
    left += 1
```

For 1, 1, 3, 3, 5, 7 and a gap of 9:

- Hold the first 1. 1 + 1 + 7 fits. Then 1 + 3 + 7 is too large, and 1 + 3 + 5 fits. The next 3 is equal, so it is skipped.
- The second 1 is equal to the one held before. Skip it.
- Hold the first 3. Even 3 + 3 + 5 is too large. There is nothing more to find.

Both tests look **back** at a number that has been used. A look forward, `sizes[i] == sizes[i + 1]`, would skip the first 1 and lose 1 + 1 + 7.

<!-- level: advanced -->

Why does skipping lose nothing? Let `sizes[i] == sizes[i - 1]`. Each pair to the right of i also lies to the right of i - 1. So each way with the held number at i was found at i - 1.

Why does each way come only once? The held value is different in every round that is not skipped. Within one round the left value is different at every hit, because equal left values are skipped, and the total fixes the third number.

The right end needs no loop of its own. After a hit the left value rises. With an equal right value the total is too large, so the scan moves the right end by itself.

You could also collect all hits in a set of tuples and skip nothing. The result is right, because the sorted order gives equal ways the same tuple. But with many equal numbers the same way is built again and again. For 2, 2, 2, 4, 4, 4 and a gap of 8, there is one way, and nine choices of places give it.


## What does it cost? {#sorted-scan-cost}
<!-- locator: Idea 3 -->
<!-- concept: sorted-scan-cost -->
<!-- level: beginner -->

You put 200 tiles in order. You do this only once. Then you hold one tile after another, and for each of them you walk along the row of the others.

Which part takes more of your time? The walks. There is one for each tile, up to 200 of them.

Is that still better than trying every group of three? Much better. 200 tiles make more than a million groups of three. The walks need fewer than 20,000 totals together.

So the sort is a small price that you pay once. It makes every walk possible.

The rule to remember: **count what happens once, and count what happens again for each item**. The second part decides how the work grows.

<!-- level: intermediate -->

Three parts, for n numbers:

- **The sort**, once: O(n log n).
- **The held number**: n rounds.
- **The scan in each round**: with m numbers to the right, at most m - 1 totals.

For 6 numbers the scans compute at most 4 + 3 + 2 + 1 = 10 totals. In general it is (n - 1)(n - 2)/2, which grows like n². So the whole method takes O(n log n) + O(n²) = **O(n²)**. The sort disappears beside the scans.

Compare that with all groups of three, n(n - 1)(n - 2)/6:

- 10 numbers: 120 groups, at most 36 totals in the scans
- 1,000 numbers: about 166 million groups, at most 498,501 totals in the scans

A typical slip in the calculation is to multiply the sort by n. It stands *before* the loop, so it runs once. A sort of the original list inside the loop would run n times.

<!-- level: advanced -->

The scan saves one factor n: for each held number it needs a walk, not all pairs.

- **Memory.** `sorted` makes a copy, so O(n). With `sizes.sort()` the caller's list changes. The list of *all* ways can be long as well.
- **A set in place of the scan.** Hold one number and look for the pair with a set: also O(n²) on average, with no sort, but with O(n) memory in each round, and repeats are harder to skip.
- **Stop early.** If all numbers are positive and `3 * sizes[i] > gap`, stop: all later groups are larger still. This often helps, but the worst case stays O(n²).

Can it be done much faster? Nobody knows a method that takes, say, O(n^1.9) time for all inputs of this problem, known as 3SUM. Slightly faster ones than n² exist. That no method beats n² by such a factor is a conjecture, not a proof.

**Where the picture breaks down:** a tile in your hand can only be used once. In code nothing keeps `left` away from the held place. Only the start at `i + 1` does.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, with the problem of two and of three numbers.
- [Threesomes, Degenerates, and Love Triangles](https://arxiv.org/abs/1404.0799) by Allan Grønlund and Seth Pettie: a research paper on how fast three numbers can be found.
- [Sorting techniques](https://docs.python.org/3/howto/sorting.html), in the Python documentation.
- On LeetCode: 3Sum.
