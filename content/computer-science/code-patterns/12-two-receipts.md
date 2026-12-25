---
slug: two-receipts
title: Two receipts
objectives:
- Work out the sum of any range from two running totals
- Count stretches with an exact sum by looking up earlier totals
- Say when a sliding window is unsafe, and choose another tool
concepts:
- prefix-sum-difference
- prefix-sum-counting
- when-windows-fail
exercises:
- key: prefix-sum-difference-do-1-reason
  concept: prefix-sum-difference
  kind: check
  dimension: comprehension
  format: choice
  prompt: The counter of a car shows the kilometres driven so far. On Monday evening it says 400 km, on Friday evening
    950 km. How far did the car drive from Tuesday to Friday?
  options:
  - text: 1,350 km
    note: That is 400 + 950. Then the way up to Monday is counted twice.
  - text: 950 km
    note: This also contains everything that was driven up to Monday.
  - text: 550 km
    correct: true
  reference_answer: 950 - 400 = 550. The later number contains the earlier one, so the difference is what lies between
    them.
  difficulty: 1
- key: prefix-sum-difference-do-2-reason
  concept: prefix-sum-difference
  kind: check
  dimension: application
  format: blanks
  prompt: The prices 6, 1, 7, 4 stand at the places 0 to 3. `totals[i]` is the sum of the first `i` prices. Finish
    the calculation.
  text: |-
    totals is 0, 6, 7, {{14}}, 18.
    The places 1 to 2 hold 1 and 7. Their sum is totals[{{3}}] - totals[1].
    That is 14 - {{6}} = {{8}}.
  decoys:
  - '2'
  - '0'
  - '11'
  replies:
  - piece: '2'
    gap: 2
    note: totals[2] holds the first two prices, at the places 0 and 1. The price at place 2 would be missing.
  - piece: '0'
    gap: 3
    note: That is totals[0]. Then the price at place 0 would stay in the sum.
  - piece: '11'
    gap: 1
    note: That is 7 + 4. Which price comes third?
  reference_answer: The later total contains the first three prices, the earlier one only the first price. The prices
    at the places 1 and 2 are left.
  difficulty: 2
- key: prefix-sum-difference-do-3-rebuild
  concept: prefix-sum-difference
  kind: check
  dimension: application
  format: order
  prompt: |-
    Each question is a pair `(first, last)`. For each one, return the sum of the prices from place `first` to place `last`, both counted. The totals are built only once.

    Example: `range_sums([5, 3, 8, 2, 4], [(1, 3), (0, 0)])` returns `[13, 5]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def range_sums(prices, questions):
        totals = [0]
  - |2-
        for price in prices:
            totals.append(totals[-1] + price)
  - |2-
        answers = []
        for first, last in questions:
  - '        answers.append(totals[last + 1] - totals[first])'
  - '    return answers'
  decoys:
  - '        answers.append(totals[last] - totals[first])'
  - |-
    def range_sums(prices, questions):
        totals = []
  replies:
  - piece: '        answers.append(totals[last] - totals[first])'
    note: The price at `last` is missing in each sum. `range_sums([4, 6], [(0, 1), (1, 1)])` returns `[4, 0]`.
  - piece: |-
      def range_sums(prices, questions):
          totals = []
    note: The list is empty, so there is no last total to add to. `range_sums([4], [(0, 0)])` stops with an `IndexError`.
  reference_answer: '`totals[last + 1]` contains the price at `last`, and `totals[first]` contains only the prices
    before `first`. The list starts with 0, so a range may begin at place 0.'
  difficulty: 3
- key: prefix-sum-difference-do-4-reason
  concept: prefix-sum-difference
  kind: check
  dimension: comprehension
  format: choice
  prompt: You need sums of ranges from a list with a million numbers. In which case is it most useful to build all
    the running totals first?
  options:
  - text: There is one question, about a range of 20 numbers
    note: Then you add 20 numbers and are done. The totals would take a million additions.
  - text: There are 10,000 questions, and the list stays as it is
    correct: true
  - text: There are 10,000 questions, and before each one a number changes
    note: A changed number makes all later totals wrong. How much work is it to repair them?
  reference_answer: Building takes one pass. Each question then costs one subtraction. This pays off with many questions
    on a list that does not change.
  difficulty: 2
- key: prefix-sum-counting-do-1-reason
  concept: prefix-sum-counting
  kind: check
  dimension: comprehension
  format: choice
  prompt: A counter at a gate shows how many people have come in so far. During the morning it showed 0, 4, 9, 15
    and 21. Now it shows 24. Was there a moment since which exactly 15 people have come in?
  options:
  - text: Yes, when it showed 15
    note: Since then 24 - 15 = 9 people have come in.
  - text: No, 15 people never came in at once
    note: They may have come in over several steps. Which earlier number is 15 below 24?
  - text: Yes, when it showed 9
    correct: true
  reference_answer: 24 - 15 = 9, and the counter once showed 9. So you look for one exact number among the earlier
    ones.
  difficulty: 1
- key: prefix-sum-counting-do-2-reason
  concept: prefix-sum-counting
  kind: check
  dimension: application
  format: blanks
  prompt: The prices are 2, 3, 2, 3. How many stretches of neighbours have the sum 5? A dictionary holds every running
    total so far. It starts with the total 0, seen once. At each price you look up "total - 5". Finish the trace.
  text: |-
    2 comes: the total is 2. Look for -3: not there. Store 2.
    3 comes: the total is 5. Look for {{0}}: seen once. Store 5.
    2 comes: the total is 7. Look for {{2}}: seen once. Store 7.
    3 comes: the total is {{10}}. Look for {{5}}: seen once.
    Number of stretches: {{3}}.
  decoys:
  - '12'
  - '1'
  - '7'
  replies:
  - piece: '12'
    gap: 2
    note: That is 7 + 5. The earlier total is smaller than the present one, not larger.
  - piece: '1'
    gap: 5
    note: That is what the last lookup found. Add up all the hits.
  - piece: '7'
    gap: 3
    note: That is the total from before. The price 3 has been added.
  reference_answer: The three stretches are 2 + 3, 3 + 2 and 2 + 3. Each lookup finds the point where the stretch
    begins.
  difficulty: 2
- key: prefix-sum-counting-do-3-rebuild
  concept: prefix-sum-counting
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return how many stretches of neighbours have exactly the sum `goal`. Prices can be negative, and the goal can be 0.

    Example: `count_stretches([3, 4, 3, 4], 7)` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def count_stretches(prices, goal):
        seen = {0: 1}
        total = found = 0
  - |2-
        for price in prices:
            total += price
  - '        found += seen.get(total - goal, 0)'
  - '        seen[total] = seen.get(total, 0) + 1'
  - '    return found'
  decoys:
  - |-
    def count_stretches(prices, goal):
        seen = {}
        total = found = 0
  - '        found += seen.get(goal - total, 0)'
  replies:
  - piece: |-
      def count_stretches(prices, goal):
          seen = {}
          total = found = 0
    note: The empty receipt from the start is missing, so a stretch that begins at the first price is not found. `count_stretches([5],
      5)` returns `0`.
  - piece: '        found += seen.get(goal - total, 0)'
    note: This asks for an earlier total that makes the goal together with the present one. You need the difference.
      `count_stretches([1, 1, 1, 1], 2)` returns `1`, but there are 3 pairs of neighbours.
  - piece: '        seen[total] = seen.get(total, 0) + 1'
    before: '        found += seen.get(total - goal, 0)'
    note: Now each total finds itself when the goal is 0. `count_stretches([5], 0)` returns `1`, for a stretch with
      no price in it.
  reference_answer: The present total minus an earlier total is the sum between them. Look up `total - goal` first,
    and store the present total afterwards.
  difficulty: 3
- key: prefix-sum-counting-do-4-reason
  concept: prefix-sum-counting
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program counts stretches with a given sum. A dictionary says how often each running total has come. A
    developer stores the totals in a set instead, and adds 1 whenever the needed total is in the set. For which list
    does the count come out wrong?
  options:
  - text: 2, -2, 3 with the goal 3
    correct: true
  - text: 2, 2, 3 with the goal 3
    note: The totals are 0, 2, 4, 7, each of them once. Then a set knows as much as the dictionary.
  - text: 1, 2, 3 with the goal 3
    note: The totals are 0, 1, 3, 6, each of them once. Then a set knows as much as the dictionary.
  reference_answer: 'The totals are 0, 2, 0, 3. At the end you look for 3 - 3 = 0, which came twice. So two stretches
    have the sum 3: the 3 alone, and the whole list. The set counts only one.'
  difficulty: 3
- key: when-windows-fail-do-1-recognise
  concept: when-windows-fail
  kind: check
  dimension: comprehension
  format: choice
  prompt: You add up a hiking tour. You want the longest part of the way that takes you at most 300 m higher in all.
    Some parts go up and some go down. At the moment you are 350 m higher than at the start of your part. Do you have
    to give up the start?
  options:
  - text: Yes, the height can only grow
    note: That would be right if the way never went down.
  - text: No, a way down may follow
    correct: true
  - text: Yes, 350 m is more than 300 m
    note: That is so at this point. But the part may go on for longer.
  reference_answer: If the way falls by 100 m next, the longer part is only 250 m higher and fits. With numbers below
    zero, too much now does not mean too much later.
  difficulty: 1
- key: when-windows-fail-do-2-reason
  concept: when-windows-fail
  kind: check
  dimension: application
  format: blanks
  prompt: Is there a stretch with exactly the sum 6 in the list 4, 5, -3? A window drops its oldest number while its
    sum is above 6. A second method compares running totals. Finish both traces.
  text: |-
    Window: 4, then 4 + 5 = 9. That is too large.
    The 4 goes out, and {{5}} is left. Then -3 comes in, and the sum is {{2}}. The window finds nothing.
    Running totals: 0, 4, 9, {{6}}.
    At the last total you look for 6 - 6 = {{0}}, which {{was there before}}. So there is such a stretch.
  decoys:
  - was not there
  - '12'
  - '-3'
  replies:
  - piece: was not there
    gap: 5
    note: Look at the first of the running totals.
  - piece: '12'
    gap: 3
    note: That is 9 + 3. The last number is negative.
  - piece: '-3'
    gap: 2
    note: The 5 is still in the window. Add the two numbers.
  reference_answer: The whole list has the sum 4 + 5 - 3 = 6. The window had given up the 4 too early, because the
    -3 made the sum smaller again.
  difficulty: 3
- key: when-windows-fail-do-3-rebuild
  concept: when-windows-fail
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Here a window is safe, because all weights and the goal are above 0. Return `True` if some neighbours weigh exactly `goal` together.

    Example: `has_exact([4, 1, 3, 2], 6)` returns `True`.
  code: true
  text: |-
    def has_exact(weights, goal):
        start = total = 0
        for end in range(len(weights)):
            total += weights[end]
            while {{total > goal}}:
                total -= {{weights[start]}}
                {{start += 1}}
            if total == goal:
                return True
        return False
  decoys:
  - total >= goal
  - weights[end]
  replies:
  - piece: total >= goal
    gap: 1
    note: This breaks up a window that has exactly the right weight. `has_exact([4], 4)` returns `False`.
  - piece: weights[end]
    gap: 2
    note: The newest weight is taken away, but the oldest thing leaves the window. `has_exact([1, 2, 2], 4)` returns
      `False`, but the two last ones weigh 4.
  reference_answer: Without negative weights, a stretch that is too heavy stays too heavy when it grows. So the oldest
    weight can go for good. The window needs no dictionary.
  difficulty: 3
- key: when-windows-fail-do-4-reason
  concept: when-windows-fail
  kind: check
  dimension: comprehension
  format: choice
  prompt: A list has zeros in it, but no negative numbers. You look for the longest stretch with a sum of at most
    10. Is a sliding window safe?
  options:
  - text: No, because all numbers must be above 0
    note: What must not happen is that a sum which is too large gets smaller again. Can a 0 do that?
  - text: Yes, because a 0 never makes a sum smaller
    correct: true
  - text: No, because the window cannot drop a 0
    note: It can. The sum stays the same, and the loop goes on to the next number.
  reference_answer: If a stretch is above 10, every longer stretch is above 10 as well, with zeros too. That is all
    the window needs.
  difficulty: 3
- key: prefix-sum-difference-recall-1-reason
  concept: prefix-sum-difference
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A list of running totals often begins with an extra 0. What does this 0 stand for?
  options:
  - text: The sum of no numbers at all
    correct: true
  - text: A first number that is missing in the list
    note: No number is missing. Which range needs this 0 when you subtract?
  - text: The place of the first number
    note: It is a sum and not a place.
  reference_answer: For a range that begins at the very first number, you subtract the total of nothing. So one formula
    fits all ranges.
  difficulty: 1
- key: prefix-sum-difference-recall-2-rebuild
  concept: prefix-sum-difference
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: '`totals[i]` is the sum of the first `i` numbers. How do you get the sum from place `first` to place `last`,
    both counted?'
  options:
  - text: '`totals[last] - totals[first]`'
    note: Try it with one number, `first` = `last`. The result would always be 0.
  - text: '`totals[last] - totals[first - 1]`'
    note: This gives the sum from the place before `first` to the place before `last`.
  - text: '`totals[last + 1] - totals[first]`'
    correct: true
  reference_answer: The later total must contain the number at `last`. The earlier one contains everything before
    `first`.
  difficulty: 2
- key: prefix-sum-difference-solve-1-transfer
  concept: prefix-sum-difference
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    `days` is a text with one letter for each day: `"r"` for rain and `"s"` for sun. Return how many rainy days there were from day `first` to day `last`, both counted. Days are numbered from 0.

    Example: `rainy_between("rrsrs", 1, 3)` returns `2`.

    Type the missing parts. Use the list `rainy`, and do not count again.
  code: true
  typed: true
  accept:
  - []
  - - rainy[1 + last]
  - []
  text: |-
    def rainy_between(days, first, last):
        rainy = [0]
        count = 0
        for day in days:
            if day == "r":
                count += 1
            rainy.append({{count}})
        return {{rainy[last + 1]}} - {{rainy[first]}}
  decoys:
  - rainy[last]
  - rainy[first + 1]
  replies:
  - piece: rainy[last]
    gap: 2
    note: The day `last` itself is missing. `rainy_between("sr", 0, 1)` returns `0`, but day 1 is rainy.
  - piece: rainy[first + 1]
    gap: 3
    note: This takes the day `first` away as well. `rainy_between("rs", 0, 1)` returns `0`, but day 0 is rainy.
  reference_answer: '`rainy[i]` is the number of rainy days among the first `i` days. A count is a sum of ones, so
    the difference of two counts gives the range.'
  difficulty: 3
- key: prefix-sum-difference-solve-2-rebuild
  concept: prefix-sum-difference
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the sum of the numbers from place `start` up to, but not including, place `stop`,
    as a slice does. `slice_sum([5, 3, 8, 2, 4], 1, 3)` should return `11`, but returns `13`. Find the line to fix.
  code: true
  lines:
  - 'def slice_sum(numbers, start, stop):'
  - '    totals = [0]'
  - '    for number in numbers:'
  - '        totals.append(totals[-1] + number)'
  - '    return totals[stop + 1] - totals[start]'
  wrong: 4
  fix: '    return totals[stop] - totals[start]'
  decoys:
  - '    return totals[stop] - totals[start - 1]'
  - '    return totals[stop - 1] - totals[start]'
  replies:
  - piece: '    return totals[stop] - totals[start - 1]'
    note: This also takes in the number in front of `start`. `slice_sum([5, 6], 1, 2)` returns `11`, but the answer
      is 6.
  - piece: '    return totals[stop - 1] - totals[start]'
    note: The last number of the range is missing. `slice_sum([5, 6], 1, 2)` returns `0`, but the answer is 6.
  reference_answer: '`totals[stop]` is the sum of the first `stop` numbers. These are the places 0 to `stop - 1`,
    so the number at `stop` is left out already.'
  difficulty: 3
- key: prefix-sum-difference-solve-3-reason
  concept: prefix-sum-difference
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The running totals of a list are 0, 4, 9, 9, 15, 21. The first entry is the sum of no numbers. What is the
    sum of the numbers at the places 1 to 3, both counted? Places begin at 0.
  answer: 11
  tolerance: 0
  reference_answer: 'The first four numbers have the sum 15, and the first one is 4: 15 - 4 = 11. The numbers are
    4, 5, 0, 6, 6, and 5 + 0 + 6 = 11.'
  difficulty: 3
- key: prefix-sum-counting-recall-1-rebuild
  concept: prefix-sum-counting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for stretches with the sum `goal`. The running total is `total` now. Which earlier total marks
    the start of such a stretch?
  options:
  - text: '`total - goal`'
    correct: true
  - text: '`goal - total`'
    note: That would be right for two numbers that make the goal together. Here you need a difference.
  - text: '`total + goal`'
    note: Then the sum of the stretch would be the goal with a minus sign.
  reference_answer: '`total - earlier` must be `goal`, so `earlier` is `total - goal`.'
  difficulty: 1
- key: prefix-sum-counting-recall-2-reason
  concept: prefix-sum-counting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: 'A dictionary counts the running totals of a list. It starts with the entry `{0: 1}`. Which stretches would
    be lost without this entry?'
  options:
  - text: Those that have the sum 0
    note: They are found when an earlier total comes back. Only one kind of start is missing without the entry.
  - text: Those that end at the last number
    note: The end is the place where you are now. It needs no entry.
  - text: Those that begin at the first number
    correct: true
  reference_answer: For such a stretch, the earlier total is the sum of no numbers, 0. The entry says that this total
    was there once, before the first number.
  difficulty: 2
- key: prefix-sum-counting-solve-1-rebuild
  concept: prefix-sum-counting
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: An account has a list of changes. This function should return `True` if some neighbouring changes cancel
    out, so that their sum is 0. `cancels_out([5, -5])` should return `True`, but returns `False`. Find the line to
    fix.
  code: true
  lines:
  - 'def cancels_out(changes):'
  - '    seen, total = set(), 0'
  - '    for change in changes:'
  - '        total += change'
  - '        if total in seen:'
  - '            return True'
  - '        seen.add(total)'
  - '    return False'
  wrong: 1
  fix: '    seen, total = {0}, 0'
  decoys:
  - '    seen, total = {changes[0]}, 0'
  - '    seen, total = {0}, changes[0]'
  replies:
  - piece: '    seen, total = {changes[0]}, 0'
    note: The first total is found at once, although nothing has cancelled out. `cancels_out([3])` returns `True`.
  - piece: '    seen, total = {0}, changes[0]'
    note: The first change is added twice. `cancels_out([3, -3])` returns `False`.
  reference_answer: The sum over a stretch is 0 when a total comes back. The total before the first change is 0, so
    it belongs in the set from the start.
  difficulty: 3
- key: prefix-sum-counting-solve-2-transfer
  concept: prefix-sum-counting
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A coin is thrown many times. `throws` is a text of `"h"` for heads and `"t"` for tails. Return the length of the longest stretch with as many heads as tails.

    Example: `longest_even("hhtht")` returns `4`.

    Type the missing parts. Each heads adds 1 to `total`, and each tails takes 1 away. `first` holds, for each total, the place where it came up first. `enumerate(throws, 1)` counts the throws from 1.
  code: true
  typed: true
  accept:
  - - -first[total] + place
    - place - first.get(total)
    - (place - first[total])
  - []
  - []
  text: |-
    def longest_even(throws):
        first, total, best = {0: 0}, 0, 0
        for place, throw in enumerate(throws, 1):
            total += 1 if throw == "h" else -1
            if total in first:
                best = max(best, {{place - first[total]}})
            else:
                first[{{total}}] = {{place}}
        return best
  decoys:
  - place - total
  - throw
  replies:
  - piece: place
    gap: 1
    note: This measures from the very first throw. `longest_even("hht")` returns `3`, but in three throws there cannot
      be as many heads as tails.
  - piece: place - total
    gap: 1
    note: '`total` is a difference of heads and tails and not a place. `longest_even("tht")` returns `4`, more than
      there are throws.'
  - piece: throw
    gap: 2
    note: Then the letter is stored, and no total is ever found again. `longest_even("hht")` returns `0`.
  reference_answer: 'If the same total comes up twice, the throws between the two points add 0: as many heads as tails.
    The first place of each total gives the longest stretch, so it is never replaced.'
  difficulty: 5
- key: prefix-sum-counting-solve-3-reason
  concept: prefix-sum-counting
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The running totals of a list, with the 0 at the start, are 0, 2, 5, 2, 7, 2. How many stretches of neighbours
    in this list have the sum 0?
  answer: 3
  tolerance: 0
  unit: stretches
  reference_answer: A stretch has the sum 0 when the same total stands before and after it. The total 2 comes three
    times, and three points make 3 pairs.
  difficulty: 4
- key: when-windows-fail-recall-1-recognise
  concept: when-windows-fail
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A sliding window looks for the longest stretch with a sum of at most 50. What must be true of the numbers?
  options:
  - text: They are sorted from small to large
    note: A window works on neighbours in any order. What must never happen when it grows?
  - text: None of them is negative
    correct: true
  - text: None of them is larger than 50
    note: Such a number only empties the window for a moment.
  reference_answer: Only then does a sum that is too large stay too large when the stretch grows. That is why the
    oldest number can go for good.
  difficulty: 1
- key: when-windows-fail-recall-2-reason
  concept: when-windows-fail
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for a stretch with an exact sum, and all numbers are above 0. A window and a dictionary of running
    totals both work. What speaks for the window?
  options:
  - text: It takes one pass, and the dictionary takes two
    note: Both read the list once.
  - text: It also works if some numbers are negative
    note: That is the strength of the dictionary.
  - text: It needs only a few variables and no dictionary
    correct: true
  reference_answer: Both take O(n) time. The window needs O(1) extra memory, and the dictionary up to O(n).
  difficulty: 2
- key: when-windows-fail-solve-1-recognise
  concept: when-windows-fail
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which tool fits each question best?
  groups:
    A frame of fixed size:
    - The best 5 days in a row, with gains and losses
    A window that grows and shrinks:
    - The longest walk of at most 10 km, from a list of distances
    - The fewest neighbouring bags with at least 20 kg
    Running totals and a dictionary:
    - How many stretches of gains and losses make exactly 0?
    - Is there a stretch of deposits and withdrawals with the sum 30?
  replies:
  - piece: The best 5 days in a row, with gains and losses
    note: The length is given, so the numbers may be negative.
  - piece: The longest walk of at most 10 km, from a list of distances
    note: No distance is negative, and the length of the stretch is the question.
  - piece: The fewest neighbouring bags with at least 20 kg
    note: No weight is negative. Once 20 kg are reached, try with fewer bags.
  - piece: How many stretches of gains and losses make exactly 0?
    note: Losses are negative, and the sum must be exact.
  - piece: Is there a stretch of deposits and withdrawals with the sum 30?
    note: Withdrawals are negative, and the sum must be exact.
  reference_answer: 'Ask three things: is the length given? Can a number be negative? Is the sum a limit or an exact
    value?'
  difficulty: 3
- key: when-windows-fail-solve-2-transfer
  concept: when-windows-fail
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Trays of buns come out of an oven. A box holds `size` buns. Return how many stretches of neighbouring trays fill boxes exactly, with no bun left over. Each tray holds at least one bun, and `size` is at least 1.

    Example: `full_boxes([2, 4, 3, 3], 6)` returns `3`.

    Type the missing parts. If two running totals leave the same rest when you divide by `size`, the buns between them fill boxes exactly. The dictionary counts these rests.
  code: true
  typed: true
  accept:
  - []
  - []
  - - 1 + seen.get(rest, 0)
  text: |-
    def full_boxes(trays, size):
        seen, total, found = {0: 1}, 0, 0
        for tray in trays:
            total += tray
            rest = {{total % size}}
            found += {{seen.get(rest, 0)}}
            seen[rest] = {{seen.get(rest, 0) + 1}}
        return found
  decoys:
  - total // size
  - seen.get(total, 0)
  - '1'
  replies:
  - piece: total // size
    gap: 1
    note: This is the number of full boxes and not the rest. `full_boxes([1], 3)` returns `1`, but a single bun fills
      no box of 3.
  - piece: seen.get(total, 0)
    gap: 2
    note: The dictionary holds rests and not totals. `full_boxes([1, 2], 3)` returns `0`, but 1 + 2 fills one box.
  - piece: '1'
    gap: 3
    note: This forgets how often the rest has come before. `full_boxes([3, 3, 3], 3)` returns `3`, but there are 6
      such stretches.
  reference_answer: 'A window does not help: a stretch that leaves buns over can fit again when it grows. Equal rests
    are found with one lookup. Look first, then store.'
  difficulty: 4
- key: when-windows-fail-solve-3-reason
  concept: when-windows-fail
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A list holds gains and losses, and you look for a stretch with exactly the sum 20. A developer says: "I
    sort the list first. Then the losses stand at the front, and after them the sum only grows. Now a window works."
    What do you say?'
  options:
  - text: Sorting changes which numbers stand side by side
    correct: true
  - text: It works, as long as there are more gains than losses
    note: 'Count as you like: which stretches of the old list still exist after sorting?'
  - text: It works, but sorting makes the program slower than before
    note: The time is not the main problem. Would the stretch that you find exist in the old list?
  reference_answer: A stretch means neighbours in the original order. Running totals and a dictionary keep the order,
    and negative numbers do no harm.
  difficulty: 2
- key: prefix-sum-counting-connect-1-reason
  concept: prefix-sum-counting
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Search A looks for two numbers, anywhere in a list, with the sum 50. Search B looks for a stretch of neighbours
    with the sum 50. Both walk through the list once with a dictionary or a set. What does each of them remember?
  options:
  - text: Both remember the numbers of the list
    note: Then B could only find pairs. A stretch may have five numbers.
  - text: A remembers numbers, B remembers running totals
    correct: true
  - text: Both remember the running totals of the list
    note: A total says nothing about two numbers that stand far apart.
  reference_answer: Both ask "which earlier value do I need?". For a pair it is 50 minus the number. For a stretch
    it is the total minus 50.
  difficulty: 3
- key: prefix-sum-difference-connect-1-reason
  concept: prefix-sum-difference
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You want the largest sum of 7 neighbouring numbers. With running totals, each sum of 7 is one subtraction.
    With a moving frame, each sum is the old one, plus one number, minus one number. What is the main difference?
  options:
  - text: The totals work only if no number is negative
    note: A difference of two totals is right for any numbers.
  - text: The totals need a list, the frame needs one variable
    correct: true
  - text: The frame has to add up all 7 numbers at each step
    note: It changes the old sum by the number that comes and the one that goes.
  reference_answer: Both take O(n) time. The frame needs O(1) extra memory and the totals O(n). The totals pay off
    if you also need ranges of other lengths.
  difficulty: 3
- key: prefix-sum-difference-distinguish-1
  concept: prefix-sum-difference
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: The running totals of 5, 1, 4, 2, 7, 3, 6, 8 are built, with the extra 0 at the start. Then the 4, at place 2, is
    changed to 9. How many entries of the list of totals are now wrong?
  answer: 6
  tolerance: 0
  unit: entries
  reference_answer: The totals have 9 entries. The first three, the sums of 0, 1 and 2 numbers, do not contain place 2. The
    other 6 do. Totals are cheap to ask and costly to keep up to date.
  difficulty: 3
- key: prefix-sum-counting-distinguish-1
  concept: prefix-sum-counting
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You walk once through a list of gains and losses and look up earlier running totals. What is the least that you
    must remember about them for each question?
  groups:
    Which totals came:
    - Is there a stretch with the sum 20?
    How often each came:
    - How many stretches have the sum 20?
    - How many stretches cancel out to 0?
    Where each first came:
    - How long is the longest with the sum 20?
    - How long is the longest that cancels out?
  replies:
  - piece: Is there a stretch with the sum 20?
    note: One earlier total with the right value is enough.
  - piece: How many stretches have the sum 20?
    note: Each earlier copy of the total starts another stretch.
  - piece: How many stretches cancel out to 0?
    note: Each earlier copy of the same total starts one.
  - piece: How long is the longest with the sum 20?
    note: The longest stretch starts as early as possible.
  - piece: How long is the longest that cancels out?
    note: It runs back to the first time this total came.
  reference_answer: A set answers yes or no, counts answer how many, and first places answer how long.
  difficulty: 3
- key: when-windows-fail-distinguish-1
  concept: when-windows-fail
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want the longest stretch with a total of at most 100. In which of these lists can a sliding window be trusted?
  groups:
    Safe for a window:
    - Steps walked on each day
    - Parcel weights, some of them 0 kg
    Not safe:
    - Temperature change from day to day
    - Money paid into and out of an account
    - Floors a lift moves, up as + and down as -
  replies:
  - piece: Steps walked on each day
    note: No day has a negative number of steps.
  - piece: Parcel weights, some of them 0 kg
    note: A 0 never makes a total smaller.
  - piece: Temperature change from day to day
    note: Changes can be negative, so a longer stretch can have a smaller total.
  - piece: Money paid into and out of an account
    note: A payment out lowers the total again.
  - piece: Floors a lift moves, up as + and down as -
    note: A way down can repair a total that is too large.
  reference_answer: A window is safe when adding an item never lowers the total. Zeros are allowed. One negative number can
    break the argument.
  difficulty: 3
---

## A range as a difference {#prefix-sum-difference}
<!-- locator: Idea 1 -->
<!-- concept: prefix-sum-difference -->
<!-- level: beginner -->

A shopkeeper keeps one long receipt for the whole day. After each sale, the receipt shows the total of the day **so far**.

You tear off a copy after the 3rd sale. It says 20 dollars. You tear off another copy after the 7th sale. It says 52 dollars.

Now you know what the sales 4 to 7 brought in together: 52 - 20 = 32 dollars. The later receipt contains all sales up to the 7th. The earlier one contains the first three. Take the earlier part away, and the middle is left.

You did not look at a single price between the two receipts.

What the parts stand for:

- a receipt is a **running total** up to one point of the list
- two receipts are two such points
- their **difference** is the sum of everything between them

This works for any two points, once you have kept all the running totals.

<!-- level: intermediate -->

The receipts become a list `totals`. It begins with 0, the receipt before the first sale:

```python
totals = [0]
for price in prices:
    totals.append(totals[-1] + price)
```

So `totals[i]` is the sum of the first `i` prices. For the prices 5, 3, 8, 2, 4:

- `totals` is 0, 5, 8, 16, 18, 22
- it has one entry more than `prices`

The sum from place `first` to place `last`, both counted, is

```python
totals[last + 1] - totals[first]
```

For the places 1 to 3: `totals[4] - totals[1]` = 18 - 5 = 13. Check: 3 + 8 + 2 = 13.

`totals[last + 1]` contains the price at `last`. `totals[first]` contains only what comes before `first`.

The typical slip is `totals[last] - totals[first]`. It gives 16 - 5 = 11 and leaves out the last price. The 0 at the beginning is what lets a range start at place 0: you subtract an empty receipt.

<!-- level: advanced -->

`totals` is called a list of **prefix sums**. Building it takes O(n) time and O(n) memory. After that, each question about a range takes O(1), however long the range is. Adding up each range again takes O(n) for each question.

So for q questions it is O(n + q) in place of O(n × q). For a single question, one plain sum is simpler and needs no extra list.

The method needs an operation that can be undone. Sums, counts and exclusive or have an inverse. For the maximum of a range, two running maxima are not enough. Products work only without a 0.

If one value changes, all later totals are wrong, so an update takes O(n). For many changes and many questions there are other structures, such as a Fenwick tree, with O(log n) for both.

Half-open ranges make the formula simpler. For the places from `start` up to but not including `stop`, as in a slice, the sum is `totals[stop] - totals[start]`. There is no + 1.


## Counting earlier receipts {#prefix-sum-counting}
<!-- locator: Idea 2 -->
<!-- concept: prefix-sum-counting -->
<!-- level: beginner -->

Now you know a total and look for the sales that made it. Somebody says: "A few sales in a row brought in exactly 7 dollars." You want to know how many such rows of sales there are.

The receipt says 14 right now. If the last few sales made 7, the receipt must have said 14 - 7 = 7 at some earlier point. So you do not try out rows of sales. You ask one thing: **has the receipt ever said 7?**

You keep a notebook with every total that the receipt has shown, and how often. If 7 is in it twice, there are two rows of sales that end here and make 7.

One entry is in the notebook from the start: the total 0, once. That is the empty receipt in the morning.

What the parts stand for: the notebook is a **dictionary**, and "which earlier total do I need?" is the search for a missing partner.

<!-- level: intermediate -->

The notebook is the dictionary `seen`. At each price, three steps follow in a fixed order:

```python
def count_stretches(prices, goal):
    seen = {0: 1}
    total = found = 0
    for price in prices:
        total += price
        found += seen.get(total - goal, 0)
        seen[total] = seen.get(total, 0) + 1
    return found
```

A stretch that ends here has the sum `total - earlier`. It must equal `goal`, so `earlier` must be `total - goal`.

For the prices 3, 4, 3, 4 and the goal 7:

- total 3: look for -4. Not there.
- total 7: look for 0. Once. That is 3 + 4 from the start.
- total 10: look for 3. Once. That is 4 + 3.
- total 14: look for 7. Once. That is 3 + 4 again.

Together that is 3 stretches.

Look first, then store. If you store first and the goal is 0, each total finds itself, a stretch with nothing in it.

Without `{0: 1}`, every stretch that begins at the first price is lost.

<!-- level: advanced -->

Why nothing is missed or counted twice: each stretch of neighbours has exactly one end and one start. The end is the current place. The start belongs to exactly one earlier total. So each stretch with the sum `goal` is one entry counted in `seen[total - goal]`, at exactly one moment.

Testing all n(n + 1)/2 stretches takes O(n²) time, even with prefix sums. The dictionary makes it O(n) on average, with up to n + 1 entries, O(n) memory.

What you store depends on the question:

- **How many** stretches: how often each total came.
- **Is there any**: a set of totals is enough.
- **The longest** stretch: the *first* place of each total, which must never be overwritten.

Negative numbers do no harm, because the argument never uses that totals grow. With floating-point prices, exact equality is unsafe: `0.1 + 0.2 == 0.3` is `False` in Python. Count in cents.


## When a window does not work {#when-windows-fail}
<!-- locator: Idea 3 -->
<!-- concept: when-windows-fail -->
<!-- level: beginner -->

Think of the backpack that may weigh only so much. When it was too heavy, you took out the oldest thing. You could be sure of that step, because every further thing would make the pack heavier still.

Now some of the things are balloons filled with helium. They pull the pack **up**. A pack that is too heavy now may be right again one balloon later. So you cannot say any more that something has to go.

On a receipt, a balloon is a **refund**: the total falls. A row of sales that is far above the goal can come back to it.

With refunds, the window does not know whether to grow or to shrink. The notebook of earlier totals still works. It only compares two totals, and it makes no difference whether they rise or fall.

What it stands for: a sliding window for sums needs numbers that are **not negative**.

<!-- level: intermediate -->

The window fails without a warning. The changes are 3, 5, -4, and the goal is a stretch with exactly 4. The right answer is the whole list: 3 + 5 - 4 = 4.

A window that drops the oldest number while the total is above 4:

- 3: below 4, go on
- 3 + 5 = 8: too large. The 3 goes out, 5 is left. The 5 goes out, 0 is left.
- -4: the window holds only this. End of the list, nothing found.

The totals of the same list are 0, 3, 8, 4. At the last one you look for 4 - 4 = 0, and 0 was there at the start. Found.

How to choose:

- The length is given: a **fixed frame**, with any numbers.
- A limit on the sum, and no number is negative: a **sliding window**.
- An exact sum, and negative numbers are possible: **running totals and a dictionary**.

Before you write a window, say aloud: "If this stretch is too large, every longer one is too large as well." If it is false, choose another tool.

<!-- level: advanced -->

For an exact sum with numbers above 0, both tools work in O(n) time. The window needs O(1) memory, the dictionary O(n). So the window is worth the test of its condition.

Zeros are a border case. For "longest with at most `goal`" they do no harm, because a 0 never makes the sum smaller. For **counting** stretches with an exact sum they do: in 0, 0, 5 three stretches have the sum 5, and one simple window sees one start for each end. The dictionary counts all three.

The dictionary answers questions about *exact* values: equal totals, or equal remainders. For "the shortest stretch with a sum of at least `goal`" and negative numbers, one lookup is not enough. That needs an ordered structure of totals, for example a double-ended queue that is kept in order.

**Where the picture breaks down:** two paper receipts show only two totals. The method needs *every* total from the start on. If you keep only the last few receipts, a long stretch cannot be found.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, section 9.1, on prefix sums and sum queries.
- [itertools.accumulate](https://docs.python.org/3/library/itertools.html#itertools.accumulate), in the Python documentation, makes running totals.
- On LeetCode: Subarray Sum Equals K.
