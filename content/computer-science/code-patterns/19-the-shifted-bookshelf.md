---
slug: the-shifted-bookshelf
title: The shifted bookshelf
objectives:
- Say which half of a shifted sorted list is still in order
- Use the ends of this half to decide where to go on
- Explain why repeats can make the search slow
concepts:
- rotated-order
- which-half-to-keep
- rotation-with-repeats
exercises:
- key: rotated-order-do-1-reason
  concept: rotated-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: Eleven different volumes were in order, and then the row was shifted once. A cloth hides most of them. You
    see only the first one, 4, the middle one, 9, and the last one, 3. Which half is certainly in order?
  options:
  - text: The right half, from 9 to 3
    note: It ends lower than it begins. So the break is somewhere in it.
  - text: Neither, because too few volumes can be seen
    note: There is only one break. In which half must it be?
  - text: The left half, from 4 to 9
    correct: true
  reference_answer: The row falls somewhere between 9 and 3. That is the only break, so there is none between 4 and
    9.
  difficulty: 1
- key: rotated-order-do-2-reason
  concept: rotated-order
  kind: check
  dimension: application
  format: blanks
  prompt: The list 7, 9, 12, 2, 3, 5, 6 was sorted and then shifted. Its places are 0 to 6, and the middle is place
    3. Finish the notes.
  text: |-
    The middle holds {{2}}
    The left half goes from 7 to 2, so the {{break}} is in it.
    The right half goes from 2 to {{6}}
    So the half that is in order is the {{right}} one.
  decoys:
  - '12'
  - left
  - '5'
  replies:
  - piece: '12'
    gap: 1
    note: The 12 is at place 2. The first place is 0.
  - piece: left
    gap: 4
    note: The left half begins with 7 and ends with 2. Does it rise?
  - piece: '5'
    gap: 3
    note: A half goes up to the last place of the list.
  reference_answer: 'Two comparisons are enough: 7 with 2, and 2 with 6. Nobody has to read the numbers in between.'
  difficulty: 2
- key: rotated-order-do-3-rebuild
  concept: rotated-order
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A sorted list with different numbers was shifted. It has at least one number. Tell for each half whether it is in order, first the left one and then the right one. The middle belongs to both halves. If there are two numbers in the middle, take the first of them.

    Example: `halves_in_order([6, 8, 9, 1, 4])` returns `[True, False]`.
  code: true
  text: |-
    def halves_in_order(books):
        middle = {{(len(books) - 1) // 2}}
        left = {{books[0] <= books[middle]}}
        right = {{books[middle] <= books[-1]}}
        return [left, right]
  decoys:
  - len(books) // 2
  - books[0] < books[middle]
  - books[middle] <= books[0]
  replies:
  - piece: len(books) // 2
    gap: 1
    note: For two books this takes the second one as the middle. `halves_in_order([5, 1])` returns `[False, True]`.
  - piece: books[0] < books[middle]
    gap: 2
    note: With one book, the middle is the first book itself, and it is not less than itself. `halves_in_order([7])`
      returns `[False, True]`.
  - piece: books[middle] <= books[0]
    gap: 3
    note: This compares the middle with the wrong end. `halves_in_order([1, 2, 3])` returns `[True, False]`.
  reference_answer: A half is in order when it does not end lower than it begins. At least one of the two results
    is always `True`.
  difficulty: 2
- key: rotated-order-do-4-recognise
  concept: rotated-order
  kind: check
  dimension: application
  format: sort
  prompt: Which rows are a sorted list that was shifted once? Count how often a number is followed by a smaller one.
    Also look from the last number back to the first.
  groups:
    Shifted sorted list:
    - 5 8 9 2 3
    - 4 1 2 3
    - 1 3 4 7
    Something else:
    - 7 9 1 8
    - 3 1 2 5
  replies:
  - piece: 5 8 9 2 3
    note: Only 9 is followed by a smaller number. From the last to the first, 3 to 5, the row rises.
  - piece: 4 1 2 3
    note: The only fall is from 4 to 1.
  - piece: 1 3 4 7
    note: The only fall is from the last number, 7, back to the 1. This row was shifted by 0 places.
  - piece: 7 9 1 8
    note: 'There are two falls: from 9 to 1, and from the last number, 8, back to the 7.'
  - piece: 3 1 2 5
    note: 'There are two falls: from 3 to 1, and from the last number, 5, back to the 3.'
  reference_answer: In a circle, a shifted sorted list falls exactly once. With two falls, both halves may contain
    a break, and no half can be trusted.
  difficulty: 3
- key: which-half-to-keep-do-1-reason
  concept: which-half-to-keep
  kind: check
  dimension: comprehension
  format: choice
  prompt: Different volumes were in order and then shifted once. The first one is 7, the middle one is 11, and the
    last one is 5. You look for volume 3. Where can it be?
  options:
  - text: Only in the right half
    correct: true
  - text: Only in the left half
    note: The left half is in order and goes from 7 to 11. Does 3 fit in between?
  - text: In both halves, so you have to read all
    note: One half is in order, and its two ends tell you what it can hold.
  reference_answer: The left half holds only numbers from 7 to 11. So volume 3 is on the right, if it is there at
    all.
  difficulty: 1
- key: which-half-to-keep-do-2-reason
  concept: which-half-to-keep
  kind: check
  dimension: application
  format: blanks
  prompt: The list 8, 9, 11, 2, 4, 5, 7 was sorted and then shifted. Its places are 0 to 6. A search looks for 9.
    The middle is always (low + high) // 2. Finish the trace.
  text: |-
    low 0, high 6: the middle holds 2. The half in order goes from 2 to {{7}}
    The 9 does not lie in there, so high becomes {{2}}
    low 0, high 2: the middle is place 1 and holds {{9}}
    The number of looks was {{two}}
  decoys:
  - '11'
  - '3'
  - three
  replies:
  - piece: '11'
    gap: 1
    note: The part from 8 to 2 falls at the break. The part in order lies to the right of the middle.
  - piece: '3'
    gap: 2
    note: Place 3 has just been read. The last place that is left comes before it.
  - piece: three
    gap: 4
    note: 'Count only the middles that were read: place 3 and place 1.'
  reference_answer: The half in order was the right one, and its ends 2 and 7 ruled it out. So the search went on
    to the left, although 9 is greater than 2.
  difficulty: 2
- key: which-half-to-keep-do-3-rebuild
  concept: which-half-to-keep
  kind: check
  dimension: application
  format: order
  prompt: |-
    The volumes were in order and then shifted once. All are different. Return the place of the volume `wanted`, or -1.

    Example: `find_volume([5, 6, 8, 9, 1, 3, 4], 3)` returns `5`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def find_volume(books, wanted):
        low, high = 0, len(books) - 1
        while low <= high:
            middle = (low + high) // 2
  - |2-
            if books[middle] == wanted:
                return middle
  - |2-
            elif books[low] <= books[middle]:
                if books[low] <= wanted < books[middle]:
                    high = middle - 1
                else:
                    low = middle + 1
  - |2-
            else:
                if books[middle] < wanted <= books[high]:
                    low = middle + 1
                else:
                    high = middle - 1
  - '    return -1'
  decoys:
  - |2-
            elif books[low] <= books[middle]:
                if books[low] < wanted < books[middle]:
                    high = middle - 1
                else:
                    low = middle + 1
  - |2-
            else:
                if books[middle] < wanted < books[high]:
                    low = middle + 1
                else:
                    high = middle - 1
  replies:
  - piece: |2-
              elif books[low] <= books[middle]:
                  if books[low] < wanted < books[middle]:
                      high = middle - 1
                  else:
                      low = middle + 1
    note: The wanted volume may be the first one of the half. `find_volume([5, 6, 1], 5)` returns `-1`.
  - piece: |2-
              else:
                  if books[middle] < wanted < books[high]:
                      low = middle + 1
                  else:
                      high = middle - 1
    note: The wanted volume may be the last one of the half. `find_volume([6, 1, 2], 2)` returns `-1`.
  reference_answer: First the middle itself, then the case "left half in order", then the case "right half in order".
    In both cases, the outer end of the half counts, because it has not been read.
  difficulty: 3
- key: which-half-to-keep-do-4-reason
  concept: which-half-to-keep
  kind: check
  dimension: comprehension
  format: choice
  prompt: The list 5, 6, 8, 9, 1, 3, 4 was sorted and then shifted. A developer uses a plain binary search on it and
    looks for 3. The first middle is 9. What happens?
  options:
  - text: It goes to the right and finds the 3
    note: A plain search only compares 3 with 9. In which direction does it send a smaller number?
  - text: It notices the break and stops with an error
    note: It reads only the middle items. Nothing in it looks for a break.
  - text: It goes to the left and misses the 3
    correct: true
  reference_answer: 3 is less than 9, so a plain search leaves out the right half. But the small numbers stand on
    the right here. Without the question "Which half is in order?", the comparison means nothing.
  difficulty: 2
- key: rotation-with-repeats-do-1-reason
  concept: rotation-with-repeats
  kind: check
  dimension: comprehension
  format: choice
  prompt: A sorted row with repeats was shifted once. You see the first book, 7, the middle one, 7, and the last one,
    3. Can you tell where the break is?
  options:
  - text: No, because two of the three are equal
    note: Compare the middle one with the last one. What do they tell you?
  - text: Yes, it is in the right half
    correct: true
  - text: Yes, it is in the left half
    note: The right half goes from 7 to 3. A row in order cannot do that.
  reference_answer: From 7 to 3 the row falls, so the one break is there. The left half goes from 7 to 7, and it holds
    only sevens.
  difficulty: 1
- key: rotation-with-repeats-do-2-reason
  concept: rotation-with-repeats
  kind: check
  dimension: application
  format: blanks
  prompt: The list 5, 5, 5, 2, 5 was sorted and then shifted. A search looks for 2. The middle is always (low + high)
    // 2. If the items at low, middle and high are equal, low goes up by 1 and high goes down by 1. Finish the trace.
  text: |-
    low 0, high 4: the three items are 5, 5 and 5.
    Then low is 1 and high is {{3}}
    Now the three items are 5, 5 and {{2}}
    So the break is in the {{right}} half. The left half holds only fives, and low becomes 3.
    The next middle is place 3, and the search returns {{True}}
  decoys:
  - left
  - '4'
  - 'False'
  replies:
  - piece: left
    gap: 3
    note: The left half goes from 5 to 5. Where does the row fall?
  - piece: '4'
    gap: 1
    note: '`high` was 4, and it goes down by 1.'
  - piece: 'False'
    gap: 4
    note: What is at place 3 of the list?
  reference_answer: The first round took away only two books. After that, the ends showed the break again.
  difficulty: 2
- key: rotation-with-repeats-do-3-rebuild
  concept: rotation-with-repeats
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A sorted list with repeats was shifted once. Tell whether it holds the number `wanted`.

    Example: `holds([4, 4, 4, 1, 4], 1)` returns `True`.
  code: true
  text: |-
    def holds(books, wanted):
        low, high = 0, len(books) - 1
        while low <= high:
            middle = (low + high) // 2
            if books[middle] == wanted:
                return True
            if {{books[low] == books[middle] == books[high]}}:
                {{low, high = low + 1, high - 1}}
            elif books[low] <= books[middle]:
                if {{books[low] <= wanted < books[middle]}}:
                    high = middle - 1
                else:
                    low = middle + 1
            elif books[middle] < wanted <= books[high]:
                low = middle + 1
            else:
                high = middle - 1
        return False
  decoys:
  - books[low] == books[high]
  - low = middle + 1
  - books[low] < wanted < books[middle]
  replies:
  - piece: books[low] == books[high]
    gap: 1
    note: If only the two ends are equal, their value has not been compared with `wanted` yet. `holds([2, 5, 2], 2)`
      returns `False`.
  - piece: low = middle + 1
    gap: 2
    note: This throws away the left half, and the break may be there. `holds([4, 1, 4, 4, 4], 1)` returns `False`.
  - piece: books[low] < wanted < books[middle]
    gap: 3
    note: The first item of the half has not been read yet, so it must count. `holds([1, 3, 4], 1)` returns `False`.
  reference_answer: Only when all three are equal is the break hidden. Their value has been ruled out by the test
    before, so the two outer items may go.
  difficulty: 3
- key: rotation-with-repeats-do-4-reason
  concept: rotation-with-repeats
  kind: check
  dimension: comprehension
  format: choice
  prompt: The first, the middle and the last item are all 6, and you look for 2. The search leaves out one item at
    each end. Why does this never lose the 2?
  options:
  - text: The 2 is always in the middle part of a list
    note: It may be anywhere. What do you know about the two items at the ends?
  - text: The search comes back to them at the end
    note: A place that was left out is never read again.
  - text: The items it leaves out are both a 6
    correct: true
  reference_answer: The middle was compared with 2 and is not the right one. The ends are equal to the middle, so
    they are not either.
  difficulty: 2
- key: rotated-order-recall-1-reason
  concept: rotated-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A sorted list with different items was shifted once. You cut it at the middle. What is always true?
  options:
  - text: At least one half is in order
    correct: true
  - text: Exactly one half is in order
    note: If the break lies exactly at the cut, both halves are in order.
  - text: The right half is in order
    note: That depends on how far the list was shifted. In 5, 6, 8, 1, 2 the right half goes from 8 to 2.
  reference_answer: There is only one break, and it cannot be in both halves.
  difficulty: 1
- key: rotated-order-recall-2-reason
  concept: rotated-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A sorted list with different items was shifted once. How do you find out with one comparison whether the
    left half is in order?
  options:
  - text: Compare the first item with the last one of the list
    note: That only tells you whether the whole list has a break. It does not say where.
  - text: Compare its first item with the middle one
    correct: true
  - text: Compare the middle item with the one after it
    note: That finds a break only if it lies exactly there.
  reference_answer: If the first item is not greater than the middle one, there is no fall between them.
  difficulty: 1
- key: rotated-order-solve-1-transfer
  concept: rotated-order
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A device keeps the last few times at which somebody rang. When its memory is full, a new time replaces the oldest one. So the times rise, and they fall at most once, where the oldest one follows the newest one. All times differ, and there is at least one. Return the place of the oldest time.

    Example: `oldest_entry([41, 55, 8, 13, 29])` returns `2`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - times[high] < times[middle]
    - times[middle] >= times[high]
    - times[high] <= times[middle]
    - not times[middle] <= times[high]
    - not times[middle] < times[high]
    - times[middle] > times[-1]
    - times[-1] < times[middle]
    - (times[middle] > times[high])
  - - low = 1 + middle
    - low = (middle + 1)
  - - high = (middle)
  text: |-
    def oldest_entry(times):
        low, high = 0, len(times) - 1
        while low < high:
            middle = (low + high) // 2
            if {{times[middle] > times[high]}}:
                {{low = middle + 1}}
            else:
                {{high = middle}}
        return low
  decoys:
  - times[middle] > times[low]
  - low = middle
  - high = middle - 1
  replies:
  - piece: times[middle] > times[low]
    gap: 1
    note: In a list without a break, the middle is greater than the first one too. `oldest_entry([1, 2, 3])` returns
      `2`.
  - piece: low = middle
    gap: 2
    note: With `low` 0 and `high` 1 the middle is 0, and `low` stays 0. For `oldest_entry([5, 1])` the loop `never
      ends`.
  - piece: high = middle - 1
    gap: 3
    note: The middle may be the smallest one, and this throws it away. `oldest_entry([3, 1, 2])` returns `0`.
  reference_answer: If the middle is greater than the last item, the break lies to the right of the middle. Otherwise
    the middle may itself be the smallest one, so it stays in the range.
  difficulty: 4
- key: rotated-order-solve-2-rebuild
  concept: rotated-order
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should tell whether a list is a sorted list that was shifted. It counts how often a number
    is followed by a smaller one, also from the last number back to the first. `is_shifted([1, 3, 2])` should return
    `False`, but returns `True`. Find the line to fix.
  code: true
  lines:
  - 'def is_shifted(numbers):'
  - '    falls = 0'
  - '    for place in range(1, len(numbers)):'
  - '        if numbers[place - 1] > numbers[place]:'
  - '            falls += 1'
  - '    return falls <= 1'
  wrong: 2
  fix: '    for place in range(len(numbers)):'
  decoys:
  - '    for place in range(len(numbers) - 1):'
  - '    for place in numbers:'
  replies:
  - piece: '    for place in range(len(numbers) - 1):'
    note: Now the last pair is missing, here from 5 to 3. `is_shifted([1, 2, 5, 3])` returns `True`.
  - piece: '    for place in numbers:'
    note: This takes the numbers themselves as places. `is_shifted([5])` stops with an `IndexError`.
  reference_answer: 'For place 0, `numbers[-1]` is the last number, so the step from the end back to the start is
    tested too. In 1, 3, 2 there are two falls: from 3 to 2, and from 2 back to 1.'
  difficulty: 3
- key: rotated-order-solve-3-reason
  concept: rotated-order
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The numbers 10, 20, 30, 40, 50, 60, 70 were shifted, and now the list begins with 50. The places count from
    0. At which place is the smallest number?
  answer: 3
  tolerance: 0
  reference_answer: The list is 50, 60, 70, 10, 20, 30, 40. Three numbers were moved to the front, so the 10 is at
    place 3.
  difficulty: 2
- key: which-half-to-keep-recall-1-reason
  concept: which-half-to-keep
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You search a shifted sorted list with different items. You know which half is in order. What do you test
    next?
  options:
  - text: Whether the wanted item is greater than the middle one
    note: In a shifted list, greater items can lie on both sides of the middle.
  - text: Whether the wanted item lies between the ends of this half
    correct: true
  - text: Whether the wanted item lies between the ends of the other half
    note: The other half may contain the break. Then its ends do not tell you what it holds.
  reference_answer: The half in order holds exactly what fits between its ends. If the wanted item does not fit, only
    the other half is left.
  difficulty: 1
- key: which-half-to-keep-recall-2-reason
  concept: which-half-to-keep
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does the time of a search in a shifted sorted list compare with a plain binary search, if all items
    are different?
  options:
  - text: Both take O(log n)
    correct: true
  - text: The shifted list takes O(n)
    note: Each round still leaves out one half. Only the way to decide has changed.
  - text: The shifted list takes O(n log n)
    note: That is the time to sort it first. The search works without sorting.
  reference_answer: Each round needs a few more comparisons, but their number does not depend on n. The number of
    rounds stays the same.
  difficulty: 1
- key: which-half-to-keep-solve-1-transfer
  concept: which-half-to-keep
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Numbered cards lie around a table. The numbers rise from card to card, and after the last place of the list you go on at its first place. The smallest card lies at the place `start`. Return the place of the card `wanted`, or -1.

    Example: `locate([12, 15, 3, 7, 9], 2, 15)` returns `1`.

    Type the missing parts. `low`, `middle` and `high` count from the smallest card.
  code: true
  typed: true
  accept:
  - - (middle + start) % len(cards)
    - ((start + middle) % len(cards))
    - (start + middle) - len(cards) * ((start + middle) // len(cards))
  - - (start + middle) % len(cards)
    - (middle + start) % len(cards)
  - - wanted > cards[spot]
    - cards[spot] <= wanted
    - wanted >= cards[spot]
    - not cards[spot] > wanted
    - (cards[spot] < wanted)
  text: |-
    def locate(cards, start, wanted):
        low, high = 0, len(cards) - 1
        while low <= high:
            middle = (low + high) // 2
            spot = {{(start + middle) % len(cards)}}
            if cards[spot] == wanted:
                return {{spot}}
            if {{cards[spot] < wanted}}:
                low = middle + 1
            else:
                high = middle - 1
        return -1
  decoys:
  - start + middle
  - middle
  - cards[middle] < wanted
  replies:
  - piece: start + middle
    gap: 1
    note: The count runs past the end of the list and must go on at the front. `locate([5, 1], 1, 5)` stops with an
      `IndexError`.
  - piece: middle
    gap: 2
    note: This is the count from the smallest card and not the place in the list. `locate([5, 1], 1, 1)` returns `0`,
      but the 1 is at place 1.
  - piece: cards[middle] < wanted
    gap: 3
    note: This reads another card than the one that was just tested. `locate([2, 3, 1], 2, 3)` returns `-1`.
  reference_answer: Seen from the smallest card, the cards are simply sorted. The rest after division by the length
    turns this count into a real place in the list.
  difficulty: 4
- key: which-half-to-keep-solve-2-rebuild
  concept: which-half-to-keep
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A sorted list with different numbers was shifted. The number `wanted` is in it. This function should say
    in which half it is. The middle one belongs to the left half. `half_of([8, 9, 1, 3, 4, 5, 6], 4)` should return
    `"right"`, but returns `"left"`. Find the line to fix.
  code: true
  lines:
  - 'def half_of(numbers, wanted):'
  - |2-
        first, last = numbers[0], numbers[-1]
        middle = numbers[(len(numbers) - 1) // 2]
  - '    if first <= middle:'
  - '        in_left = first <= wanted <= middle'
  - '    else:'
  - '        in_left = middle < wanted <= last'
  - '    return "left" if in_left else "right"'
  wrong: 5
  fix: '        in_left = not middle < wanted <= last'
  decoys:
  - '        in_left = wanted <= middle'
  - '        in_left = not middle < wanted < last'
  replies:
  - piece: '        in_left = wanted <= middle'
    note: In a shifted list, a number greater than the middle can also lie on the left. `half_of([6, 1, 2], 6)` returns
      `"right"`.
  - piece: '        in_left = not middle < wanted < last'
    note: The last number belongs to the right half too. `half_of([6, 1, 2], 2)` returns `"left"`.
  reference_answer: In this case the right half is in order. If the number fits between its ends, it is in the right
    half, and so it is not in the left one.
  difficulty: 3
- key: which-half-to-keep-solve-3-reason
  concept: which-half-to-keep
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A list of different numbers was sorted and then shifted. A search reads 20 at `low`, 70 at the middle and
    18 at `high`. It looks for 15. Which half does it keep, and why?
  options:
  - text: The left one, because 15 is less than 70
    note: The left half begins with 20 and only rises. Can it hold a 15?
  - text: The right one, because 15 is less than 70
    note: The half is right, but the reason is not. 30 is less than 70 too, and it would be on the left.
  - text: The right one, because 15 is not between 20 and 70
    correct: true
  reference_answer: 'Only the left half is in order, so only its ends say what it holds: numbers from 20 to 70. The
    15 is not one of them.'
  difficulty: 3
- key: rotation-with-repeats-recall-1-reason
  concept: rotation-with-repeats
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You search a shifted sorted list with repeats. When can you not tell which half is in order?
  options:
  - text: When the first, middle and last item are equal
    correct: true
  - text: When any item occurs more than once
    note: Repeats at other places do no harm. The ends and the middle still show the break.
  - text: When the wanted item occurs more than once
    note: The question about the order does not depend on the wanted item.
  reference_answer: Then the break may lie in either half, and all three looks give the same value.
  difficulty: 1
- key: rotation-with-repeats-recall-2-reason
  concept: rotation-with-repeats
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How long can a search in a shifted sorted list take in the worst case, if items may repeat?
  options:
  - text: O(log n)
    note: That holds if each round leaves out half. What happens in a list of equal items?
  - text: O(n²)
    note: Each round leaves out at least one place, so there are at most n rounds.
  - text: O(n)
    correct: true
  reference_answer: In a list of equal items, each round takes away only the two ends. That makes about n/2 rounds.
  difficulty: 1
- key: rotation-with-repeats-solve-1-transfer
  concept: rotation-with-repeats
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: |-
    A shop had its prices in order, from low to high, and then the list was shifted. Prices can repeat, and there is at least one. Return the lowest price.

    Example: `lowest([20, 35, 35, 10, 20])` returns `10`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def lowest(prices):
        low, high = 0, len(prices) - 1
        while low < high:
            middle = (low + high) // 2
  - |2-
            if prices[middle] > prices[high]:
                low = middle + 1
  - |2-
            elif prices[middle] < prices[high]:
                high = middle
  - |2-
            else:
                high = high - 1
  - '    return prices[low]'
  decoys:
  - |2-
            else:
                high = middle
  - |2-
            elif prices[middle] < prices[high]:
                high = middle - 1
  replies:
  - piece: |2-
              else:
                  high = middle
    note: If both prices are equal, the lowest one may still lie between them. `lowest([3, 3, 3, 1, 3])` returns `3`.
  - piece: |2-
              elif prices[middle] < prices[high]:
                  high = middle - 1
    note: The middle may be the lowest price itself. `lowest([3, 1, 2])` returns `3`.
  reference_answer: If the middle and the last price are equal, you cannot tell where the lowest one is. But the last
    one may go, because the same price is still there in the middle.
  difficulty: 4
- key: rotation-with-repeats-solve-2-reason
  concept: rotation-with-repeats
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list holds 1,000 items, and all of them are 4. A search looks for 1. In each round it reads the first,
    middle and last item, finds them equal, and leaves out one item at each end. How many rounds does it take until
    no item is left?
  answer: 500
  tolerance: 0
  unit: rounds
  reference_answer: 'Each round takes away two items: 1,000 / 2 = 500. With different items, 10 rounds would be enough.'
  difficulty: 2
- key: rotation-with-repeats-solve-3-reason
  concept: rotation-with-repeats
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer says: "I will find a trick, and then my search in shifted lists with repeats always takes O(log
    n)." Which list shows that this cannot work?'
  options:
  - text: Many different items and a break at an unknown place
    note: Here one half is always known to be in order, so O(log n) is possible.
  - text: Many equal items and one smaller one at an unknown place
    correct: true
  - text: Many equal items at the start and different ones after them
    note: The ends differ here, so the first look already shows more.
  reference_answer: The smaller item may be at any place. Every place that has not been read could hold it, so in
    the worst case all places must be read.
  difficulty: 3
- key: which-half-to-keep-connect-1-reason
  concept: which-half-to-keep
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A plain binary search and a search in a shifted list both leave out one half in each round. What do they
    need for that?
  options:
  - text: A list that is sorted from its first to its last item
    note: The shifted list is not. What does the search use in its place?
  - text: A middle item that is equal to the wanted one
    note: Then the search is over. The question is what happens before that.
  - text: A reason why the item cannot be in that half
    correct: true
  reference_answer: The full order is only the simplest reason. In a shifted list, the half in order gives the reason.
    If there is none, as with repeats, halving is not allowed.
  difficulty: 3
- key: rotated-order-connect-1-recognise
  concept: rotated-order
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A sorted list with different items was shifted, and you look for the place of its smallest item. How can
    you see this as a search for the first yes?
  options:
  - text: 'Ask each item: "Are you less than or equal to the last one?"'
    correct: true
  - text: 'Ask each item: "Are you less than the item before you?"'
    note: Only the smallest item says yes. After it come further items that say no.
  - text: 'Ask each item: "Are you greater than or equal to the first one?"'
    note: Here the answers go from yes to no, and in a list that was not shifted all say yes.
  reference_answer: 'Before the break, all items are greater than the last one: no. From the smallest one on, all
    say yes. So the answers change only once.'
  difficulty: 4
- key: rotated-order-distinguish-1
  concept: rotated-order
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Each row holds different numbers. A search should find any of them. Sort the rows by the simplest tool
    that is sure to work: a plain binary search, the search for a sorted list that was shifted, or neither of the
    two.'
  groups:
    Plain binary search:
    - 2 4 6 8 9
    - 10 20 30 40
    Search for a shifted list:
    - 8 9 2 4 6
    - 4 6 8 9 2
    Neither of the two:
    - 6 2 9 4 8
    - 9 8 6 4 2
  replies:
  - piece: 2 4 6 8 9
    note: This row rises all the way. Nothing was shifted, so the simplest search is enough.
  - piece: 10 20 30 40
    note: There is no break, so a plain binary search is enough.
  - piece: 8 9 2 4 6
    note: There is one break, after 9. A plain search for 9 reads the 2 in the middle, turns right and misses it.
  - piece: 4 6 8 9 2
    note: Only the 2 has moved to the end. That is one break, and a plain search would miss the 2.
  - piece: 6 2 9 4 8
    note: This row falls twice, after 6 and after 9. It is not a sorted list that was shifted.
  - piece: 9 8 6 4 2
    note: This row falls at every step. It was not made by shifting a rising list.
  reference_answer: A plain binary search needs a list that rises from start to end. The other search allows one
    break. With more breaks, or a falling list, neither promise holds.
  difficulty: 3
- key: which-half-to-keep-distinguish-1
  concept: which-half-to-keep
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A search in a shifted sorted list uses `if books[low] < books[middle]:` where the lesson has `<=`. All
    numbers differ, the middle is `(low + high) // 2`, and the rest of the code is right. Which search now returns
    -1, although the number is there?
  options:
  - text: Look for 3 in the list 3, 1
    note: The first middle is place 0 and holds 3. It is found at once.
  - text: Look for 1 in the list 3, 1
    correct: true
  - text: Look for 3 in the list 1, 3
    note: The other branch asks whether 1 < 3 <= 3. That is true, so the 3 is found.
  - text: Look for 2 in the list 1, 2, 3
    note: The first middle is place 1 and holds 2. No test of a half is needed.
  reference_answer: With two books left, low and middle are the same place. The test with < then says that the left
    half is not in order, and the code trusts the other half.
  difficulty: 3
- key: rotation-with-repeats-distinguish-1
  concept: rotation-with-repeats
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A sorted list with repeats was shifted, so that somewhere one number is followed by a smaller one. You
    read only the first, middle and last item. Sort these readings by what they tell you about the break.
  groups:
    Break in the left half:
    - 6, 2, 3
    - 7, 4, 4
    Break in the right half:
    - 6, 8, 3
    - 7, 7, 4
    The three cannot tell:
    - 5, 5, 5
    - 2, 2, 2
  replies:
  - piece: 6, 2, 3
    note: The first item is greater than the middle one. A half in order cannot fall from 6 to 2.
  - piece: 7, 4, 4
    note: The left half goes from 7 to 4, so it falls somewhere, although two items are equal.
  - piece: 6, 8, 3
    note: The right half goes from 8 to 3. A half in order cannot do that.
  - piece: 7, 7, 4
    note: Two items are equal, but the right half still goes from 7 to 4.
  - piece: 5, 5, 5
    note: The break may be on either side. 5 1 5 5 5 and 5 5 5 1 5 show the same three items.
  - piece: 2, 2, 2
    note: All three are equal. A smaller number may hide on either side of the middle.
  reference_answer: A middle item smaller than the first one puts the break on the left. A middle item greater than
    the last one puts it on the right. Three equal items tell you nothing.
  difficulty: 3
---

## One break, and one half in order {#rotated-order}
<!-- locator: Idea 1 -->
<!-- concept: rotated-order -->
<!-- level: beginner -->

You own nine volumes of a comic, and they stood in order on the shelf. A friend helped you to move. They packed two boxes and unpacked the second box first. Now the shelf shows:

6 7 8 9 1 2 3 4 5

The volumes are not mixed up. There is only **one break**, between 9 and 1. To the left and to the right of it, everything is in order.

Put your finger on the middle volume, the 1. It cuts the row into two halves:

- The left half goes from 6 to 1. It ends lower than it begins, so the break is inside.
- The right half goes from 1 to 5. It ends higher than it begins, so it is in order.

One break cannot be in both halves. So **at least one half is always in order**, and you find it by looking at the ends.

What it stands for: such a row is a **rotated** sorted list. A part of it was cut off at one end and put back at the other end.

<!-- level: intermediate -->

In a list, the test for the left half is a single comparison:

```python
left_in_order = books[low] <= books[middle]
```

Some volumes have been lent out, and the shelf shows 5, 6, 8, 9, 1, 3, 4, with the places 0 to 6.

- **The whole row:** the middle is place 3 with volume 9. 5 is less than 9, so the left half is in order. 9 is greater than 4, so the break is in the right half.
- **The places 4 to 6:** 1, 3, 4. The middle holds 3, and 1 is less than 3: in order. The right half, 3 to 4, is in order too. This part has no break any more.
- **Two books, 9 and 1:** the middle is the 9 itself. The left half is this one book, and one book is always in order.

The last case is the reason for `<=`. With `<`, 9 compared with itself would give "not in order", and the program would trust the wrong half.

A list that was never shifted is fine as well. Then both halves are in order.

<!-- level: advanced -->

Why is it certain? Write the list as A followed by B. Both are sorted, and with different values every item in A is greater than every item in B.

- If the middle lies in A, everything from `low` to the middle lies in A too. The left half is in order.
- If the middle lies in B, everything from the middle to `high` lies in B. The right half is in order.

Each part of such a list has the same shape again, or it is simply sorted. So the argument holds in every round.

You can also search for the **break** itself, which is the place of the smallest item. Compare the middle with the **last** item: if it is greater, the break lies to the right of the middle. Otherwise the smallest item is the middle or lies to the left.

A comparison with the **first** item does not work for this. In 1, 2, 3 and in 2, 3, 1 the middle is greater than the first item. But the smallest item is first in one list and last in the other.


## The half in order gives the answer {#which-half-to-keep}
<!-- locator: Idea 2 -->
<!-- concept: which-half-to-keep -->
<!-- level: beginner -->

The shelf shows 6 7 8 9 1 2 3 4 5, and you want volume 4. Your finger is on the middle, the 1. The right half is in order and goes from 1 to 5.

Ask this half: does 4 lie between 1 and 5? Yes. So volume 4 can only be there, and you forget the left half.

Now you want volume 8. Does 8 lie between 1 and 5? No. So it is not in the right half. If you have it at all, it is in the left one.

Only the half in order can be asked. Its two ends tell you exactly what fits in between. The other half goes from 6 to 1, and these two numbers do not tell you what it holds.

What it stands for:

- find the half that is in order
- test whether the wanted item lies **between its ends**
- yes: keep this half. No: keep the other one

One half goes in every round, as in any binary search.

<!-- level: intermediate -->

```python
def find_volume(books, wanted):
    low, high = 0, len(books) - 1
    while low <= high:
        middle = (low + high) // 2
        if books[middle] == wanted:
            return middle
        if books[low] <= books[middle]:
            if books[low] <= wanted < books[middle]:
                high = middle - 1
            else:
                low = middle + 1
        else:
            if books[middle] < wanted <= books[high]:
                low = middle + 1
            else:
                high = middle - 1
    return -1
```

Look for volume 1 in 5, 6, 8, 9, 1, 3, 4:

- places 0 to 6, middle 3: volume 9. The left half goes from 5 to 9, and 1 is not in there. `low` = 4
- places 4 to 6, middle 5: volume 3. The left half goes from 1 to 3, and 1 is in there. `high` = 4
- places 4 to 4, middle 4: found

Look at the signs. The outer end is included (`<=`), because nobody has read it yet. The middle is left out (`<`), because it has just been read.

<!-- level: advanced -->

The promise is the same as in the plain search: if the item is in the list, it is from `low` to `high`. The half in order is the proof for each move. If the item lies between the two ends of this half, it cannot be in the other one, because all values differ. If it does not, the half in order cannot hold it.

So a comparison of `wanted` with the middle alone is not enough. In the example, 1 is less than 9, but it lies to the right of the 9.

There is a second way with two simple steps. First find the place `start` of the smallest item. Then run a plain binary search on "straight" places 0 to n - 1, and read the item at `(start + middle) % n`. That is two searches of O(log n), and each one is easier to get right.

Test at least these cases: a list that is not shifted, two items in both orders, the first and the last item, and a value that would fall into the break, such as 10 in the example.


## When repeats hide the break {#rotation-with-repeats}
<!-- locator: Idea 3 -->
<!-- concept: rotation-with-repeats -->
<!-- level: beginner -->

A school keeps many copies of the same reader. Two shelves were unpacked in the wrong order. You see only the first, the middle and the last book of each. On both shelves, all three are a volume 4.

The whole rows are:

- shelf A: 4 **1** 4 4 4
- shelf B: 4 4 4 **1** 4

On shelf A the break is on the left, and on shelf B it is on the right. But the three books that you see are the same. So nobody can say which half is in order.

There is a small, safe step. You look for volume 1, and the book in the middle is not one. So the first and the last book are not either, because they are equal to it. Take **one book away at each end**, and look again.

What it stands for:

- **repeats** can hide the break
- then you cannot forget half of the row, only two books

<!-- level: intermediate -->

The search gets one extra case in front of the others:

```python
        if books[low] == books[middle] == books[high]:
            low += 1
            high -= 1
        elif books[low] <= books[middle]:
            ...
```

The rest stays as it was. The test `books[middle] == wanted` comes before it. So here the value of all three books has been ruled out.

Shelf A, 4, 1, 4, 4, 4, and you want volume 1:

- places 0 to 4: the three books are 4, 4, 4. Take away one at each end.
- places 1 to 3: the first is 1, the middle 4. The left half is in order, from 1 to 4. The 1 is in there, so `high` = 1.
- places 1 to 1: found

If only two of the three are equal, the ends still tell you enough. For 4, 4, 1 as first, middle and last, the break lies to the right of the middle.

What does it cost? In a row of 100 fours, each look takes away only two books, so a search for volume 1 needs 50 rounds. The worst case is O(n).

<!-- level: advanced -->

Is there a cleverer program? Not for the worst case. Take n - 1 fours and a single 1. The 1 may stand at any place, because each of these rows is a shifted sorted list. As long as one place is unread, the 1 could be there. So every program that answers "volume 1 is not here" must have read all n places.

Halving fails here because the values carry too little information, and not because the code is weak. With few repeats, the search is still fast. The slow case only comes when the same value stands at the first, middle and last place again and again.

This version returns `True` or `False`. With repeats there may be several right places, so a caller who needs a place has to say which one.

**Where the picture breaks down:** on a real shelf you see the break at a glance, because your eyes take in the whole row. A program reads one book at a time. And a real friend might mix up single books. Then there is more than one break, and none of this holds.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Open Data Structures](https://opendatastructures.org/ods-python/2_3_ArrayQueue_Array_Based_.html) by Pat Morin, section 2.3: a list stored in a circle, with places that go around the end.
- [collections.deque](https://docs.python.org/3/library/collections.html#collections.deque.rotate): the method `rotate` shifts a sequence, which is handy for your own tests.
- On LeetCode: Search in Rotated Sorted Array.
