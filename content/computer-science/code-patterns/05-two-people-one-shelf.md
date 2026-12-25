---
slug: two-people-one-shelf
title: Two people, one shelf
objectives:
- Find a pair in a sorted list with one pointer at each end
- Say which pairs a move leaves out, and why none of them can be the answer
- Choose between two pointers and a dictionary
concepts:
- two-pointers
- safe-pointer-moves
- two-pointers-or-map
exercises:
- key: two-pointers-do-1-recognise
  concept: two-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: Books stand on a shelf from thick to thin. Ana stands at the left end and holds the thickest book, 40 mm.
    Ben stands at the right end and holds the thinnest, 10 mm. Two books must make exactly 45 mm together. Who takes
    the next book?
  options:
  - text: Ben, because Ben moves when a total is too thick
    note: On this shelf the next book on the side of Ben is thicker. The total would grow beyond 50 mm.
  - text: Both, because that saves a step
    note: Then nobody tries the next book of Ana together with the 10 mm book. That could be the right pair.
  - text: Ana, because the next book there is thinner
    correct: true
  reference_answer: '40 + 10 = 50 is too much, so the total has to fall. Only a step at the thick end does that. Do
    not learn "left" or "right" by heart: ask which step changes the total in the right direction.'
  difficulty: 1
- key: two-pointers-do-2-reason
  concept: two-pointers
  kind: check
  dimension: application
  format: blanks
  prompt: The books on a shelf measure 8, 12, 20, 27 and 40 mm. Two of them must fill a gap of 47 mm. Ana starts at
    the thin end and Ben at the thick end. Finish the trace.
  text: |-
    8 + 40 = 48 is too thick, so Ben moves to 27.
    8 + 27 = 35 is too thin, so {{Ana moves to 12}}.
    12 + 27 = {{39}} is too thin, so {{Ana moves to 20}}.
    20 + 27 = 47 fits.
  decoys:
  - Ben moves to 20
  - '52'
  replies:
  - piece: Ben moves to 20
    note: The total is too thin already. A thinner book on the side of Ben makes it thinner still.
  - piece: '52'
    gap: 2
    note: That is 12 + 40. Ben has put the 40 away in the first step.
  - piece: Ana moves to 20
    gap: 1
    note: Ana takes one step at a time. Which book comes right after the 8?
  reference_answer: Too thin moves the left end, and too thick moves the right end. After three moves, 20 and 27 fit.
  difficulty: 2
- key: two-pointers-do-3-rebuild
  concept: two-pointers
  kind: check
  dimension: application
  format: order
  prompt: |-
    The sizes on the shelf are sorted. Return two sizes that fill the gap exactly, the thinner one first. If several pairs fit, return the one with the thinnest book. If none fits, return an empty list.

    Example: `two_books([3, 9, 13, 20], 22)` returns `[9, 13]`.

    Put the blocks in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def two_books(shelf, gap):
        left, right = 0, len(shelf) - 1
  - |2-
        while left < right:
            total = shelf[left] + shelf[right]
  - |2-
            if total == gap:
                return [shelf[left], shelf[right]]
  - |2-
            if total < gap:
                left += 1
  - |2-
            else:
                right -= 1
  - '    return []'
  decoys:
  - |2-
            if total < gap:
                right -= 1
  - |2-
        while left <= right:
            total = shelf[left] + shelf[right]
  replies:
  - piece: |2-
              if total < gap:
                  right -= 1
    note: The total is too thin, and this takes an even thinner book. `two_books([2, 5, 8], 13)` returns `[]`, although
      5 and 8 fit.
  - piece: |2-
          while left <= right:
              total = shelf[left] + shelf[right]
    note: When both ends stand at one place, the same book is used twice. `two_books([5], 10)` returns `[5, 5]`, but
      there is only one book.
  reference_answer: Work out the total, stop if it fits, otherwise move one end. When the ends meet, no pair is left.
  difficulty: 3
- key: two-pointers-do-4-reason
  concept: two-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'This time the books are in no order: 20, 8, 40, 12. The gap is 48. Ana starts at the 20 and Ben at the
    12. If the total is too thin, Ana moves one place inwards. If it is too thick, Ben does. What happens?'
  options:
  - text: They miss the pair 8 and 40
    correct: true
  - text: They find 8 and 40, but need more steps
    note: 8 + 12 = 20 is too thin, so Ana leaves the 8. After that nobody goes back to it.
  - text: They notice that the order is wrong
    note: Nobody checks the order. They only add two sizes and move.
  reference_answer: 20 + 12 is too thin, 8 + 12 is too thin, 40 + 12 is too thick. Then they meet. Without the order,
    a step can put away a book that is still needed.
  difficulty: 2
- key: safe-pointer-moves-do-1-recognise
  concept: safe-pointer-moves
  kind: check
  dimension: comprehension
  format: choice
  prompt: You need two books that make exactly 47 mm together. With the thickest book, 27 mm, a book of 8 mm was too
    thin, so you put the 8 away. Now a friend brings one more book, which measures 39 mm. Is the 8 still ruled out?
  options:
  - text: Yes, since a book that was put away can never fit
    note: It was put away because 27 was the thickest partner. That is no longer true.
  - text: No, since the thickest partner has changed
    correct: true
  - text: Yes, since 8 mm is too thin for every partner
    note: 8 + 39 is exactly 47. It was too thin only for partners of up to 27 mm.
  reference_answer: 'The argument was: too thin even with the thickest partner, so too thin with all. It holds only
    as long as nobody adds a thicker book.'
  difficulty: 1
- key: safe-pointer-moves-do-2-reason
  concept: safe-pointer-moves
  kind: check
  dimension: application
  format: blanks
  prompt: 'Sizes on a shelf: 5, 9, 14, 18, 30. Two of them must make exactly 32. Which pairs does each step rule out?
    Finish the argument.'
  text: |-
    5 + 30 = 35 is too large. The other partners of 30 are 9, 14 and 18.
    The smallest total they give with 30 is {{39}}, so all {{4}} pairs with 30 are out.
    5 + 18 = 23 is too small. The other partners of 5 are 9 and 14.
    The largest total they give with 5 is {{19}}, so the size {{5}} is out.
  decoys:
  - '48'
  - '3'
  - '23'
  - '18'
  replies:
  - piece: '48'
    gap: 1
    note: That is 18 + 30, the largest of these totals. If you want to show that all are too large, look at the smallest.
  - piece: '3'
    gap: 2
    note: The pair 5 and 30 counts too. It was tried and does not fit.
  - piece: '23'
    gap: 3
    note: That is 5 + 18, which was just tried. Now it is about the partners 9 and 14.
  - piece: '18'
    gap: 4
    note: 18 failed with the smallest size only. It can still fit with a larger one, such as 14.
  reference_answer: 30 failed with its smallest partner, and 5 failed with its largest partner. After two totals,
    7 of the 10 pairs are out. The pair 14 and 18 is still in.
  difficulty: 3
- key: safe-pointer-moves-do-3-rebuild
  concept: safe-pointer-moves
  kind: check
  dimension: application
  format: order
  prompt: |-
    A kayak carries one or two people, up to a weight limit. The list `people` is sorted by weight, and nobody is over the limit alone. Return the smallest number of kayaks for everybody.

    The heaviest person takes the lightest one along if the two are not too heavy.

    Example: `kayaks([50, 60, 70], 120)` returns `2`.

    Put the blocks in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def kayaks(people, limit):
        left, right, count = 0, len(people) - 1, 0
  - '    while left <= right:'
  - |2-
            if people[left] + people[right] <= limit:
                left += 1
  - |2-
            right -= 1
            count += 1
  - '    return count'
  decoys:
  - '    while left < right:'
  - |2-
            else:
                right -= 1
                count += 1
  replies:
  - piece: '    while left < right:'
    note: When one person is left, both ends stand at the same place, and the loop does not run. `kayaks([50], 120)`
      returns `0`, so this person stays on land.
  - piece: |2-
              else:
                  right -= 1
                  count += 1
    note: If two people fit, only the lighter one is ticked off, and no kayak is counted. `kayaks([50, 60], 120)`
      returns `0`.
  - piece: |2-
              right -= 1
              count += 1
    before: |2-
              if people[left] + people[right] <= limit:
                  left += 1
    note: The right end moves first, so the wrong two people are weighed. `kayaks([60, 100], 120)` returns `1`, but
      60 and 100 are too heavy for one kayak.
  reference_answer: If the heaviest person cannot go with the lightest, they can go with nobody, so they go alone.
    If they can, taking the lightest along never costs an extra kayak. The loop also runs when one person is left.
  difficulty: 4
- key: safe-pointer-moves-do-4-reason
  concept: safe-pointer-moves
  kind: check
  dimension: comprehension
  format: choice
  prompt: The sizes are 4, 9, 14, 20, and two of them must make 29. The first total, 4 + 20 = 24, is too small. To
    save time, a developer now moves both ends inwards. What goes wrong?
  options:
  - text: The pair 4 and 14 is never tried
    note: True, but it does no harm. 4 is too small even with 20, so it is too small with 14.
  - text: The pair 9 and 20 is never tried
    correct: true
  - text: The pair 9 and 14 is tried twice
    note: It is tried once, right after this step. Look for a pair that is left out.
  reference_answer: The total 24 rules out the 4 and says nothing against the 20. Each step may put away only what
    the argument rules out.
  difficulty: 3
- key: two-pointers-or-map-do-1-recognise
  concept: two-pointers-or-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: 500 books stand on a shelf, sorted from thin to thick. Two of them must fill a gap of exactly 47 mm. You
    have paper, but you want to write as little as possible. What do you do?
  options:
  - text: Start with one person at each end of the shelf
    correct: true
  - text: Write down each size and look for its partner
    note: This works in any order, but you may write down up to 500 sizes. Here the order is there already.
  - text: Lay all the books in a box, and then use a directory
    note: Then the order is lost. It was just what could have saved you the writing.
  reference_answer: The books are in order, so two people find the pair without any list. The directory is for books
    that lie in no order.
  difficulty: 1
- key: two-pointers-or-map-do-2-reason
  concept: two-pointers-or-map
  kind: check
  dimension: application
  format: blanks
  prompt: The prices 30, 22, 8, 17 stand at the places 0 to 3. Which two places hold prices with the total 25? A colleague
    sorts the prices first and then uses two pointers. Finish the trace.
  text: |-
    Sorted, the prices are 8, 17, 22, 30.
    8 + 30 and 8 + 22 are too large. Then 8 + {{17}} fits.
    In the sorted list these two stand at the places {{0 and 1}}.
    In the original list they stand at the places {{2 and 3}}.
    So the sort has lost {{the places}}.
  decoys:
  - '22'
  - 8 and 17
  - the prices
  replies:
  - piece: '22'
    gap: 1
    note: 8 + 22 = 30 is too large.
  - piece: 8 and 17
    note: Those are the prices. The question is where they stand.
  - piece: the prices
    gap: 4
    note: All four prices are still there. Only their order has changed.
  reference_answer: Two pointers on a sorted copy find the prices, but not where they stood. For places, use a dictionary
    or sort pairs of price and place.
  difficulty: 2
- key: two-pointers-or-map-do-3-rebuild
  concept: two-pointers-or-map
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the places of two prices with the given total, the smaller place first, or an empty list. The prices are in no order, and at most one pair fits.

    The function sorts pairs of price and place, so that each price keeps its old place.

    Example: `places_of_pair([30, 22, 8, 17], 25)` returns `[2, 3]`.
  code: true
  text: |-
    def places_of_pair(prices, goal):
        rows = sorted({{(price, i)}} for i, price in enumerate(prices))
        left, right = 0, len(rows) - 1
        while left < right:
            total = rows[left][0] + rows[right][0]
            if total == goal:
                return sorted([{{rows[left][1], rows[right][1]}}])
            if {{total < goal}}:
                left += 1
            else:
                right -= 1
        return []
  decoys:
  - (i, price)
  - rows[left][0], rows[right][0]
  - total > goal
  replies:
  - piece: (i, price)
    gap: 1
    note: Now the rows are sorted by place, and the places are added up in place of the prices. `places_of_pair([30,
      22, 8, 17], 25)` returns `[]`.
  - piece: rows[left][0], rows[right][0]
    gap: 2
    note: The first entry of a row is the price. `places_of_pair([30, 22, 8, 17], 25)` returns `[8, 17]`, which are
      no places.
  - piece: total > goal
    gap: 3
    note: If the total is too large, this makes it larger still. `places_of_pair([9, 4, 6], 10)` returns `[]`, although
      4 and 6 fit.
  reference_answer: Python sorts such pairs by their first entry, here the price. The second entry is the old place,
    and that is what the function returns.
  difficulty: 3
- key: two-pointers-or-map-do-4-reason
  concept: two-pointers-or-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: A list of n numbers is in no order. You ask once whether two of them have a certain total. Way A uses a
    set. Way B sorts the list and then uses two pointers. Which way takes less time when n is very large?
  options:
  - text: Way B, because two pointers store only two places
    note: That saves memory. What does the sort cost in time?
  - text: Neither, because both walk through the list once
    note: Way B has done something else before its walk begins.
  - text: Way A, because way B has to sort first
    correct: true
  reference_answer: Way A takes O(n) on average. In way B the walk takes O(n), but the sort takes O(n log n). If the
    list is sorted already, way B is as good in time and better in memory.
  difficulty: 2
- key: two-pointers-recall-1-recognise
  concept: two-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two pointers start at the two ends of a list and look for two numbers with a given total. What must be true
    of the list?
  options:
  - text: It is sorted
    correct: true
  - text: It has no equal numbers
    note: Equal numbers do no harm. 5 and 5 make 10 like any other pair.
  - text: It has an even length
    note: The ends move one at a time, so the length does not matter.
  reference_answer: 'The order tells you which end to move: the left one for a larger total, the right one for a smaller
    total.'
  difficulty: 1
- key: two-pointers-recall-2-reason
  concept: two-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two pointers start at the ends of a sorted list with n numbers. How many totals do they compute at most?
  options:
  - text: n(n - 1)/2, one for each pair of numbers
    note: Then no step would rule out more than one pair.
  - text: About log n, because half of the list goes each time
    note: That is binary search. Here each step leaves out one number, not half of the list.
  - text: n - 1, one for each step until they meet
    correct: true
  reference_answer: The ends start n - 1 places apart, and each step brings them one place closer.
  difficulty: 1
- key: two-pointers-solve-1-transfer
  concept: two-pointers
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A road is numbered in both directions from a town at 0. The list `places` is sorted, for example -7, -2, 3, 5. Return the distances from the town, the largest first.

    Example: `far_to_near([-7, -2, 3, 5])` returns `[7, 5, 3, 2]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - right >= left
    - left < right + 1
    - len(out) < len(places)
    - len(out) != len(places)
    - not left > right
  - - -places[left]
    - 0 - places[left]
  - - left = left + 1
    - left = 1 + left
  - - right = right - 1
    - right = -1 + right
  text: |-
    def far_to_near(places):
        left, right = 0, len(places) - 1
        out = []
        while {{left <= right}}:
            if {{abs(places[left])}} > abs(places[right]):
                out.append(abs(places[left]))
                {{left += 1}}
            else:
                out.append(abs(places[right]))
                {{right -= 1}}
        return out
  decoys:
  - left < right
  - places[left]
  - right += 1
  replies:
  - piece: left < right
    gap: 1
    note: When the ends meet, one place is still left. `far_to_near([-7, 5])` returns `[7]`.
  - piece: places[left]
    gap: 2
    note: A negative number is never larger than a distance, so -7 is not seen as the farther one. `far_to_near([-7,
      5])` returns `[5, 7]`.
  - piece: right += 1
    gap: 4
    note: The right end has to move inwards. This leaves the list, and `far_to_near([3, 5])` stops with an `IndexError`.
  reference_answer: In a sorted list the place that is farthest from 0 stands at one of the two ends. Take the farther
    one, and that end moves. The loop also runs for the last place.
  difficulty: 3
- key: two-pointers-solve-2-recognise
  concept: two-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You may read a list of tiles from both ends inwards, once. The tiles are in no special order. Which question
    can you still answer?
  options:
  - text: Do any two of the tiles add up to exactly 50?
    note: Which end would you move after a wrong total? Without an order there is no answer to that.
  - text: Does the row read the same from both sides?
    correct: true
  - text: Which number stands on more tiles than any other?
    note: Equal tiles can lie anywhere. You would have to count them all in a dictionary.
  reference_answer: Here both ends move after each comparison, so nothing has to be decided. For a given total you
    must know which end to move, and that takes an order.
  difficulty: 2
- key: two-pointers-solve-3-reason
  concept: two-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The sorted numbers are 1, 3, 4, 9, 11, 14. Two pointers start at the ends and look for a pair with the total
    13. How many totals do they compute, with the one that fits?
  answer: 5
  tolerance: 0
  unit: totals
  reference_answer: 1 + 14 = 15, 1 + 11 = 12, 3 + 11 = 14, 3 + 9 = 12, 4 + 9 = 13. The right end moved twice and the
    left end twice.
  difficulty: 2
- key: safe-pointer-moves-recall-1-reason
  concept: safe-pointer-moves
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two pointers stand on a sorted list, and the total is too small. Why can you give up the left number for
    good?
  options:
  - text: It has met every other number before
    note: It met only some of them. The others were ruled out without a try.
  - text: It is the smallest number in the list
    note: A small number can be half of the answer. What counts is the total with the right partner.
  - text: It has just met its largest partner
    correct: true
  reference_answer: If the largest partner that is left is not enough, no other partner is.
  difficulty: 1
- key: safe-pointer-moves-recall-2-reason
  concept: safe-pointer-moves
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two pointers on a sorted list look for an exact total. The total is too large, so the right pointer moves.
    Which pairs does this step rule out?
  options:
  - text: The right number with every partner left
    correct: true
  - text: The left number with every partner left
    note: The left number can still fit with a smaller partner. That is why it stays.
  - text: Only the pair that was just added up
    note: One step leaves out one number, and with it all pairs that use this number.
  reference_answer: The right number has just met its smallest partner. With any other partner the total is as large
    or larger.
  difficulty: 1
- key: safe-pointer-moves-solve-1-transfer
  concept: safe-pointer-moves
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A cart takes two parcels, up to a weight limit. The parcels are sorted by weight. Count the pairs that the cart can take.

    If the lightest parcel fits with the heaviest, it fits with every parcel in between.

    Example: `pairs_that_fit([1, 3, 4, 8], 7)` returns `3`. The pairs are 1 and 3, 1 and 4, 3 and 4.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - parcels[right] + parcels[left]
  - - -left + right
  - - left = left + 1
    - left = 1 + left
  - - right = right - 1
    - right = -1 + right
  text: |-
    def pairs_that_fit(parcels, limit):
        left, right, count = 0, len(parcels) - 1, 0
        while left < right:
            if {{parcels[left] + parcels[right]}} <= limit:
                count += {{right - left}}
                {{left += 1}}
            else:
                {{right -= 1}}
        return count
  decoys:
  - left + right
  - '1'
  - right - left + 1
  replies:
  - piece: left + right
    gap: 1
    note: These are places in the list, not weights. `pairs_that_fit([5, 6], 3)` returns `1`, but nothing fits.
  - piece: '1'
    gap: 2
    note: This counts one pair, but the left parcel fits with all the others up to `right`. `pairs_that_fit([1, 2,
      3], 10)` returns `2`.
  - piece: right - left + 1
    gap: 2
    note: This also pairs the left parcel with itself. `pairs_that_fit([1, 2], 5)` returns `2`, but there is only
      one pair.
  reference_answer: 'If the left parcel fits with the right one, it fits with all in between: that is right - left
    pairs at once. Then the left parcel is done. If not, the right parcel is too heavy for every partner.'
  difficulty: 4
- key: safe-pointer-moves-solve-2-rebuild
  concept: safe-pointer-moves
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The list `sizes` is sorted. This function should return `True` if two of the sizes make the goal exactly.
    `can_fill([2, 5, 9, 14], 14)` should return `True`, but returns `False`. Find the line to fix.
  code: true
  lines:
  - 'def can_fill(sizes, goal):'
  - '    left, right = 0, len(sizes) - 1'
  - '    while left < right and sizes[left] + sizes[right] != goal:'
  - '        if sizes[left] + sizes[right] > goal:'
  - '            left += 1'
  - '        else:'
  - '            right -= 1'
  - '    return left < right'
  wrong: 3
  fix: '        if sizes[left] + sizes[right] < goal:'
  decoys:
  - '        if sizes[left] > goal:'
  - '        if left < right:'
  replies:
  - piece: '        if sizes[left] > goal:'
    note: One size alone says nothing about the total. Here only the right end ever moves. `can_fill([2, 5, 9], 14)`
      returns `False`, although 5 and 9 fit.
  - piece: '        if left < right:'
    note: This is always true inside the loop, so only the left end moves. `can_fill([2, 5, 9], 7)` returns `False`,
      although 2 and 5 fit.
  reference_answer: The left end moves when the total is too small, because only then has the left size met its best
    partner. The loop stops at a pair that fits or when the ends meet.
  difficulty: 3
- key: safe-pointer-moves-solve-3-reason
  concept: safe-pointer-moves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A sorted list holds 1,000 numbers. Two pointers at its ends look for a pair with a given total. The first
    total is too small, so the left pointer moves. How many pairs are ruled out after this one step? Count the pair
    that was tried as well.
  answer: 999
  tolerance: 0
  unit: pairs
  reference_answer: The left number could be paired with each of the 999 others. All those totals are at most as large
    as the first one, so all are too small.
  difficulty: 3
- key: two-pointers-or-map-recall-1-recognise
  concept: two-pointers-or-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for two numbers with an exact total. When are two pointers the better choice than a set?
  options:
  - text: The list is unsorted, and it is very long
    note: Then you would have to sort it first. A set needs no order.
  - text: The list is sorted, and memory is short
    correct: true
  - text: The numbers arrive one after another all day
    note: Two pointers need the whole sorted list before they start.
  reference_answer: Pointers store two places, while a set may store all n numbers. But the pointers need the order.
  difficulty: 1
- key: two-pointers-or-map-recall-2-reason
  concept: two-pointers-or-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for a pair among n numbers. How much extra memory do a set and two pointers need?
  options:
  - text: Both need up to n numbers, one for each step
    note: The pointers write nothing down. They only move.
  - text: The set up to n numbers, the pointers two places
    correct: true
  - text: The set one number, the pointers up to n places
    note: The set must remember every number that has passed. How many pointers are there?
  reference_answer: This holds for a list that is sorted already. If you have to make a sorted copy first, the copy
    takes memory for n numbers too.
  difficulty: 1
- key: two-pointers-or-map-solve-1-recognise
  concept: two-pointers-or-map
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: You look for two numbers. Which tool fits each situation better?
  groups:
    Two pointers:
    - A sorted list, an exact total, and hardly any free memory
    - A sorted list, and all pairs with a total of at most 90
    A dictionary:
    - An unsorted list, and the original places are asked for
    - Numbers arrive one by one, and you must answer after each
  replies:
  - piece: A sorted list, an exact total, and hardly any free memory
    note: A dictionary could hold all the numbers in the end. Here the order gives you something for free.
  - piece: A sorted list, and all pairs with a total of at most 90
    note: With "at most", many partners fit, so there is no single number to look up.
  - piece: An unsorted list, and the original places are asked for
    note: Two pointers need an order, and sorting moves the numbers away from their places.
  - piece: Numbers arrive one by one, and you must answer after each
    note: Two pointers need the whole sorted list. Here you have only the numbers so far.
  reference_answer: Sorted input and conditions such as "at most" point to two pointers. Unsorted input, places, or
    numbers that still arrive point to a dictionary.
  difficulty: 3
- key: two-pointers-or-map-solve-2-transfer
  concept: two-pointers-or-map
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A menu has starters and mains. Both lists of prices are sorted. Return `True` if one starter and one main together use up a voucher exactly.

    Example: `meal_for([4, 6], [9, 14, 18], 20)` returns `True`, because 6 and 14 make 20.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - -1 + len(mains)
  - - k > -1
    - 0 <= k
    - -1 < k
    - k != -1
  - - i = i + 1
    - i = 1 + i
  - - k = k - 1
    - k = -1 + k
  text: |-
    def meal_for(starters, mains, voucher):
        i = 0
        k = {{len(mains) - 1}}
        while i < len(starters) and {{k >= 0}}:
            total = starters[i] + mains[k]
            if total == voucher:
                return True
            if total < voucher:
                {{i += 1}}
            else:
                {{k -= 1}}
        return False
  decoys:
  - len(mains)
  - k > 0
  - i < k
  replies:
  - piece: len(mains)
    gap: 1
    note: The last place is one less than the length. `meal_for([4, 6], [9, 14], 20)` stops with an `IndexError`.
  - piece: k > 0
    gap: 2
    note: The main at place 0 is never tried. `meal_for([6], [14], 20)` returns `False`.
  - piece: i < k
    gap: 2
    note: The two places belong to different lists, so they may cross. `meal_for([4, 6], [9, 14], 20)` returns `False`.
  reference_answer: One pointer starts at the cheapest starter, the other at the dearest main. A step rules out one
    price with all its partners. The two never meet, because they walk through different lists. So each list needs
    its own end.
  difficulty: 4
- key: two-pointers-or-map-solve-3-rebuild
  concept: two-pointers-or-map
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return `True` if two of the numbers add up to the goal. The numbers come in any order.
    `has_pair([20, 8, 40, 12], 48)` should return `True`, but returns `False`. Find the line to fix.
  code: true
  lines:
  - 'def has_pair(numbers, goal):'
  - '    row, left, right = numbers, 0, len(numbers) - 1'
  - '    while left < right and row[left] + row[right] != goal:'
  - '        if row[left] + row[right] < goal:'
  - '            left += 1'
  - '        else:'
  - '            right -= 1'
  - '    return left < right'
  wrong: 1
  fix: '    row, left, right = sorted(numbers), 0, len(numbers) - 1'
  decoys:
  - '    row, left, right = set(numbers), 0, len(numbers) - 1'
  - '    row, left, right = numbers[::-1], 0, len(numbers) - 1'
  replies:
  - piece: '    row, left, right = set(numbers), 0, len(numbers) - 1'
    note: A set has no places, so `row[left]` does not work. `has_pair([20, 8, 40, 12], 48)` stops with a `TypeError`.
  - piece: '    row, left, right = numbers[::-1], 0, len(numbers) - 1'
    note: This turns the list round, but it is still in no order. `has_pair([5, 9, 1], 10)` returns `False`, although
      9 and 1 fit.
  reference_answer: Two pointers rely on the order, and nothing in the code checks it. A sorted copy repairs it. A
    set of the numbers seen would work without a sort.
  difficulty: 3
- key: safe-pointer-moves-connect-1-reason
  concept: safe-pointer-moves
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Program A finds a repeat: it sorts a list and compares neighbours only. Program B finds two numbers with
    a given total: it sorts the list and uses two pointers. What does the sort give to both?'
  options:
  - text: Many pairs need no comparison any more
    correct: true
  - text: Each single comparison becomes faster
    note: Comparing two numbers costs the same in any list. Count how many are compared.
  - text: Equal numbers disappear from the list
    note: A sort keeps every number. Program A even needs the equal ones.
  reference_answer: In A, equal numbers must be neighbours, so numbers further apart need no look. In B, one total
    rules out all pairs of one number.
  difficulty: 3
- key: two-pointers-or-map-connect-1-recognise
  concept: two-pointers-or-map
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You have a sorted list of prices. For one voucher you want to know whether two prices use it up exactly.
    A colleague writes a loop with a set of the prices seen. The answers are right. What would you say?
  options:
  - text: It is wrong, because a set needs unsorted input
    note: A set works with any order, and a sorted list is one of them.
  - text: It is slow, because the set must be sorted again
    note: Nobody sorts a set. Each lookup takes about the same short time.
  - text: It works, but two pointers would need no set
    correct: true
  reference_answer: Both take one walk. The set may grow to n prices, while two pointers store two places. The order
    is there already, so use it.
  difficulty: 2
- key: two-pointers-distinguish-1
  concept: two-pointers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In the sorted list 3, 8, 12, 20 you want two numbers that differ by exactly 5. You put one pointer at each end.
    The first difference, 17, is too large. Why can you not tell which pointer to move?
  options:
  - text: Moving either one makes it smaller
    correct: true
  - text: Moving either one makes it larger
    note: Both moves go inwards, towards each other. The two numbers get closer.
  - text: Neither move can change it
    note: The next numbers inwards are 8 and 12, and each gives a smaller difference.
  reference_answer: With a sum, one end can only raise the total and the other can only lower it. With a difference both moves
    lower it, so a result that is too large does not choose between them.
  difficulty: 3
- key: safe-pointer-moves-distinguish-1
  concept: safe-pointer-moves
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'This shelf is sorted from thick to thin: 40, 27, 20, 12, 8. Two books must make exactly 47. One pointer starts
    at each end. Finish the argument.'
  text: '40 + 8 = 48 is too large. The size {{40}} can go,

    since even its {{smallest}} partner is too much.

    27 + 8 = 35 is too small. The size {{8}} can go,

    since even its {{largest}} partner is too little.'
  decoys:
  - '27'
  replies:
  - piece: '27'
    gap: 1
    note: 27 has not been tried yet, and 27 with 20 makes exactly 47.
  - piece: '27'
    gap: 3
    note: 27 goes on to fit with 20. It is 8 that has met its largest partner.
  reference_answer: A total that is too large removes the larger number, a total that is too small removes the smaller one.
    Which end that is depends on the direction of the sort.
  difficulty: 3
- key: two-pointers-or-map-distinguish-1
  concept: two-pointers-or-map
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A list of a million numbers is in no order. You must find out whether two of them add up to a given total. You may
    not change the list, and there is no memory for a copy or for a set of that size. Time does not matter. What can you do?
  options:
  - text: Sort the list in place, then use two pointers
    note: Sorting in place changes the list, which is not allowed.
  - text: Compare each number with every later one
    correct: true
  - text: Walk once and keep a set of the numbers seen
    note: The set can grow to a million numbers, and there is no memory for that.
  reference_answer: 'The set and the pointers each need something: memory, or an order. With neither, the two loops over all
    pairs are what is left.'
  difficulty: 3
---

## From both ends {#two-pointers}
<!-- locator: Idea 1 -->
<!-- concept: two-pointers -->
<!-- level: beginner -->

A shelf holds books in order, from thin to thick. There is a gap of 25 mm in a box, and exactly two books must fill it.

Ana stands at the thin end, Ben at the thick end. Each holds the book in front of them. They add the two sizes.

- Too thin? Ana takes one step inwards, to a thicker book.
- Too thick? Ben takes one step inwards, to a thinner book.

They stop when the total fits or when they meet.

What the parts stand for:

- the shelf is a sorted list
- Ana and Ben are two numbers, `left` and `right`, that say at which place they stand
- one step is `left += 1` or `right -= 1`

The clue: the list is **in order**, and you need **two** items that fit together.

<!-- level: intermediate -->

Ana and Ben are two **pointers**: variables that hold a place in the list. For the sizes 6, 11, 14, 22, 30 and a gap of 25:

- 6 + 30 = 36, too thick. Only the right end can make it thinner. Move `right`.
- 6 + 22 = 28, too thick. Move `right`.
- 6 + 14 = 20, too thin. Move `left`.
- 11 + 14 = 25. It fits.

```python
def two_books(shelf, gap):
    left, right = 0, len(shelf) - 1
    while left < right:
        total = shelf[left] + shelf[right]
        if total == gap:
            return [shelf[left], shelf[right]]
        if total < gap:
            left += 1
        else:
            right -= 1
    return []
```

`left < right` keeps the two apart. With `<=`, one book could be used twice.

<!-- level: advanced -->

The ends start n - 1 places apart, and each step brings them one place closer. So there are at most n - 1 totals: O(n) time. Two variables are all the extra memory: O(1).

Two things make this work. The list is sorted, so each end has one direction: `left` can only make the total larger or leave it equal, `right` can only make it smaller or leave it equal. And the question tells you which direction you need.

Some problems use two ends without any order. To test whether a row of tiles reads the same from both sides, compare the outer tiles and move *both* ends. Nothing has to be decided there, so nothing has to be sorted.

If the list is not sorted, the code does not complain. It gives wrong answers. For 20, 8, 40, 12 and a gap of 48, it returns `[]`, although 8 and 40 fit.


## Why nothing is lost {#safe-pointer-moves}
<!-- locator: Idea 2 -->
<!-- concept: safe-pointer-moves -->
<!-- level: beginner -->

Ana holds a book of 8 mm. Ben holds the thickest book that is left, 27 mm. Together they make 35 mm, but the gap is 47 mm.

Ana puts the 8 away for good. Is that not too early? She has not tried it with the books in between.

She need not. All books in between are thinner than Ben's or just as thick. If 8 is too thin even with the thickest partner, it is too thin with every other partner too.

For Ben it is the same the other way round. If his book is too thick even with the thinnest partner, no other partner can help.

So each step puts away one book, and with it a whole group of pairs. Nobody has to try them.

<!-- level: intermediate -->

Look at the pairs that each step rules out. The sizes are 8, 12, 20, 27, 40, and the gap is 47. There are 10 pairs.

- 8 + 40 = 48, too thick. 8 is the thinnest partner, so 40 is too thick with 12, 20 and 27 as well. **4 pairs are out.**
- 8 + 27 = 35, too thin. 27 is the thickest partner left, so 8 is too thin with 12 and 20 as well. **3 pairs are out.**
- 12 + 27 = 39, too thin. So 12 is too thin with 20 as well. **2 pairs are out.**
- 20 + 27 = 47. The last pair fits.

Four totals were enough for ten pairs.

The argument always has the same form. Too small: the left number has just met its *largest* partner, so the left number can go. Too large: the right number has just met its *smallest* partner, so the right number can go.

A typical slip is to move the wrong end, or both ends at once. Then a pair goes that nobody has ruled out.

<!-- level: advanced -->

Here is the argument as a rule that stays true: *if a fitting pair exists, both of its members still lie between `left` and `right`.*

- **At the start** the whole list lies between them, so it is true.
- **A step to the right** happens when `shelf[left] + shelf[right] < gap`. For each k with left < k <= right, `shelf[k] <= shelf[right]`, so `shelf[left] + shelf[k] < gap`. No fitting pair uses `left`.
- **A step to the left** is safe by the same argument with the signs turned round.
- **At the end** `left` and `right` are equal. One place cannot hold a pair, so there is none.

The line `shelf[k] <= shelf[right]` is the only place where the order is used. Without it the argument fails, and so does the code.

The sizes need not be positive, and equal sizes do no harm.

The same argument can also *accept* a group. If the limit is "at most 47" and the left number fits with the right one, it fits with everything in between. That gives `right - left` pairs at once.


## Pointers or a dictionary? {#two-pointers-or-map}
<!-- locator: Idea 3 -->
<!-- concept: two-pointers-or-map -->
<!-- level: beginner -->

You know two ways to find two books that fill a gap.

**The directory.** Walk once through the books. For each one, look up the missing size among those you have seen. The books may lie in any order. But you need paper, and the list of sizes grows.

**Two people at a shelf.** They need no paper. But the shelf must be in order.

So look at what you have:

- The books are in order already: send two people.
- They lie in a box in any order: use the directory.
- They lie in a box and you have no paper: put them in order first. That takes time, and afterwards nobody knows where each book lay.

<!-- level: intermediate -->

Both ways find two numbers with an exact total. They need different things:

- **Dictionary or set:** any order, one walk, O(n) time on average. It stores up to n numbers.
- **Two pointers:** a sorted list, one walk, O(n) time. They store two places.
- **Sort first, then two pointers:** any order, O(n log n) time because of the sort.

Two questions decide:

- *Is it sorted already?* Then the pointers save the memory.
- *Do you need the original places?* A sort moves the numbers. 30, 22, 8, 17 becomes 8, 17, 22, 30, and the 8 is now at place 0, not at place 2. Use a dictionary, or sort pairs of number and place.

A third clue is the condition. For "exactly 25" both ways work. For "at most 25" there is no single partner to look up, but two pointers can still tell which end to move.

<!-- level: advanced -->

Compare more than the time:

- **Memory.** A set of n numbers takes O(n) extra memory. Two pointers take O(1), but only if the list is sorted already or may be sorted in place. In Python, `sorted(xs)` makes a new list of n entries. `xs.sort()` changes the caller's list, and it can still use working memory inside.
- **Input that arrives bit by bit.** A set can answer after each number. The pointers need the whole sorted list before they start.
- **Worst case.** The O(n) of a set is an average that relies on well spread hashes. The bound for two pointers on a sorted list always holds.
- **Several answers.** On a sorted list, equal numbers are neighbours, so it is easy to report each pair once.

**Where the picture breaks down:** two people at a shelf work at the same time. The two pointers do not. One loop makes one comparison and moves one pointer. The speed comes from the pairs that are ruled out, not from two workers.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, on two pointers.
- [Sorting techniques](https://docs.python.org/3/howto/sorting.html), in the Python documentation.
- [Time complexity of Python types](https://docs.python.org/3/builtins/time-complexity.html), in the Python documentation.
- On LeetCode: Two Sum II.
