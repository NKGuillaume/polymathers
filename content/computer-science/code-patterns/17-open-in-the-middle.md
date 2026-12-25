---
slug: open-in-the-middle
title: Open in the middle
objectives:
- Recognise when one look in the middle rules out half of the data
- Say what the range from low to high promises
- Write the loop so that it reads every place it needs and always ends
concepts:
- binary-search
- search-range-rule
- midpoint-updates
exercises:
- key: binary-search-do-1-recognise
  concept: binary-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: The word cards of a course are usually kept in alphabetical order. Today the box fell down, and somebody
    put the cards back in any order. You look for "lantern". In the middle of the box you find the card "meadow".
    What do you know now?
  options:
  - text: That "lantern" is in the front half
    note: That would follow in a sorted box. Here "lantern" may just as well lie behind "meadow".
  - text: Only that this one card is not the right one
    correct: true
  - text: That "lantern" is not in the box at all
    note: You have read a single card. All the others may still be the right one.
  reference_answer: Without order, a look in the middle says nothing about the other cards. So you have to go through
    them one by one, or sort them first.
  difficulty: 1
- key: binary-search-do-2-reason
  concept: binary-search
  kind: check
  dimension: application
  format: blanks
  prompt: The sorted list 3, 8, 12, 17, 21, 30, 44 has the places 0 to 6. A binary search looks for 12. The middle
    is always (low + high) // 2. Finish the trace.
  text: |-
    low is 0 and high is 6, so the middle is place 3. It holds 17.
    17 is too large, so high becomes {{2}}
    Now low is 0, and the middle is place {{1}}
    It holds 8, which is too small. So low becomes 2.
    Now low and high are equal. The middle holds {{12}}
  decoys:
  - '3'
  - '17'
  - '0'
  replies:
  - piece: '3'
    gap: 1
    note: Place 3 has just been read, and 17 is not the number you want.
  - piece: '17'
    gap: 3
    note: That was the first middle. Which number is at place 2?
  - piece: '0'
    gap: 2
    note: (0 + 2) // 2 is not 0. Work it out again.
  reference_answer: 'Three looks: 17, 8 and 12. After the first look, the places 3 to 6 are never read again.'
  difficulty: 2
- key: binary-search-do-3-rebuild
  concept: binary-search
  kind: check
  dimension: application
  format: order
  prompt: |-
    Lockers stand in a row, and their numbers rise. Return the place of the locker with the number `wanted`, or -1 if it does not exist.

    Example: `find_locker([2, 4, 7, 9, 12], 9)` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def find_locker(numbers, wanted):
        low, high = 0, len(numbers) - 1
        while low <= high:
            middle = (low + high) // 2
  - |2-
            if numbers[middle] == wanted:
                return middle
  - |2-
            elif numbers[middle] < wanted:
                low = middle + 1
  - |2-
            else:
                high = middle - 1
  - '    return -1'
  decoys:
  - |2-
            elif numbers[middle] > wanted:
                low = middle + 1
  - |2-
            else:
                return -1
  replies:
  - piece: |2-
              elif numbers[middle] > wanted:
                  low = middle + 1
    note: If the middle number is too large, the search must go to the left and not to the right. `find_locker([3,
      8], 8)` returns `-1`.
  - piece: |2-
              else:
                  return -1
    note: One look at a number that is too large does not mean that the locker is missing. `find_locker([3, 8, 9],
      3)` returns `-1`.
  reference_answer: If the middle number is too small, everything to its left is too small as well. So the search
    goes on to the right of it.
  difficulty: 2
- key: binary-search-do-4-recognise
  concept: binary-search
  kind: check
  dimension: application
  format: sort
  prompt: You want to find one item. Where does a look in the middle rule out half of the items?
  groups:
    Half is ruled out:
    - A price in a list from cheap to dear
    - A year in a list of films by date
    - A score in a table from best to worst
    Only one item is ruled out:
    - A name in a list in the order of arrival
    - A price in a list of films by date
  replies:
  - piece: A price in a list from cheap to dear
    note: The list is sorted by the thing that you look for.
  - piece: A year in a list of films by date
    note: The films are in the order of their years, so one look tells you the direction.
  - piece: A score in a table from best to worst
    note: The order goes down instead of up. That is an order too, and only the comparison turns around.
  - piece: A name in a list in the order of arrival
    note: Who came first has nothing to do with the alphabet.
  - piece: A price in a list of films by date
    note: The list is sorted, but by date. The price in the middle says nothing about its neighbours.
  reference_answer: It is not enough that a list is sorted. It must be sorted by the thing that you search for.
  difficulty: 2
- key: search-range-rule-do-1-reason
  concept: search-range-rule
  kind: check
  dimension: comprehension
  format: choice
  prompt: You look for a word with two slips of paper, on page 300 and page 500. The word must be between them if
    it is in the book. A friend wants to save time and moves the left slip to page 400 without opening the book. What
    is true now?
  options:
  - text: The word may be on a page outside the slips
    correct: true
  - text: The word is still between the slips
    note: Nobody has read a page. What if the word is on page 350?
  - text: The word is not in the book
    note: It may be anywhere from page 300 to 500. Only the slips have changed.
  reference_answer: A slip may only move when a page that you have read rules out everything on the other side. A
    guess breaks the promise.
  difficulty: 1
- key: search-range-rule-do-2-reason
  concept: search-range-rule
  kind: check
  dimension: application
  format: blanks
  prompt: The sorted list 5, 9, 14, 20, 26 has the places 0 to 4. A binary search looks for 10, which is missing.
    The middle is always (low + high) // 2. Finish the trace.
  text: |-
    low 0, high 4: the middle holds 14, which is too large. high becomes {{1}}
    low 0, high 1: the middle is place 0 and holds {{5}}
    That is too small, so low becomes 1.
    low 1, high 1: the middle holds 9, which is too small. low becomes {{2}}
    Now low is greater than high, so the result is {{-1}}
  decoys:
  - '9'
  - '0'
  - '3'
  replies:
  - piece: '9'
    gap: 2
    note: (0 + 1) // 2 is 0, because the result is rounded down. What is at place 0?
  - piece: '0'
    gap: 3
    note: Everything up to place 1 has been ruled out, so `low` goes past it.
  - piece: '3'
    gap: 1
    note: The 14 is at place 2. The last place that is still possible comes before it.
  reference_answer: At the end low is 2 and high is 1. All numbers before place 2 are smaller than 10, and all from
    place 2 on are larger. So 10 would belong at place 2.
  difficulty: 2
- key: search-range-rule-do-3-rebuild
  concept: search-range-rule
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    This search writes down the range from `low` to `high` before each look. It stops when it finds the number or when no place is left.

    Example: `ranges_seen([3, 8, 12, 17, 21], 17)` returns `[[0, 4], [3, 4]]`.
  code: true
  text: |-
    def ranges_seen(numbers, wanted):
        low, high, seen = 0, len(numbers) - 1, []
        while low <= high:
            {{seen.append([low, high])}}
            middle = (low + high) // 2
            if numbers[middle] == wanted:
                {{break}}
            if {{numbers[middle] < wanted}}:
                low = middle + 1
            else:
                high = middle - 1
        return seen
  decoys:
  - continue
  - numbers[middle] > wanted
  - seen.append(middle)
  replies:
  - piece: continue
    gap: 2
    note: The search has found the number and then starts the same round again. For `ranges_seen([5], 5)` the loop
      `never ends`, with `low` 0 and `high` 0.
  - piece: numbers[middle] > wanted
    gap: 3
    note: 'This leaves out the half that can still hold the number. `ranges_seen([3, 8], 8)` returns `[[0, 1]]`: the
      search has thrown away the place of the 8.'
  - piece: seen.append(middle)
    gap: 1
    note: At this line, `middle` has no value yet. `ranges_seen([5], 5)` stops with an `UnboundLocalError`.
  reference_answer: Each pair is a part of the pair before it. If the number is in the list, its place is inside every
    one of these ranges.
  difficulty: 3
- key: search-range-rule-do-4-reason
  concept: search-range-rule
  kind: check
  dimension: comprehension
  format: choice
  prompt: The list 2, 9, 4, 7, 5 is not sorted. A binary search looks for 9. It first reads the middle item, 4. What
    happens?
  options:
  - text: It notices the wrong order and stops with an error
    note: It compares only single items with 9. Nothing in the program checks the order.
  - text: It takes longer, but finds the 9 at place 1
    note: 4 is smaller than 9, so the program leaves out the places 0 to 2. It never goes back.
  - text: It leaves out the 9 and reports that it is missing
    correct: true
  reference_answer: The search reads 4, 7 and 5 and returns -1. "All items to the left are smaller" was a wrong conclusion,
    because the list has no order.
  difficulty: 2
- key: midpoint-updates-do-1-reason
  concept: midpoint-updates
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A friend looks for a word in a book. The pages 6 and 7 are left, and the rule of this friend is: open the
    second of the two. The word on page 7 comes too late in the alphabet. The friend leaves the right slip on page
    7. What happens next?'
  options:
  - text: Page 7 is opened again
    correct: true
  - text: Page 6 is opened
    note: The slips are still on 6 and 7. Which of the two does the rule choose?
  - text: The search ends without a result
    note: The slips have not passed each other. Two pages are still between them.
  reference_answer: Nothing has changed, so the same page comes again and again. The slip has to move to page 6, because
    page 7 has been read.
  difficulty: 1
- key: midpoint-updates-do-2-reason
  concept: midpoint-updates
  kind: check
  dimension: application
  format: blanks
  prompt: A program looks for 9 in the list 4, 9. Its author wrote `low = middle` in place of `low = middle + 1`.
    The middle is (low + high) // 2. Follow the program.
  text: |-
    low is 0 and high is 1, so the middle is place {{0}}
    It holds 4. That is too small, so low becomes 0.
    Now low is 0 and high is still {{1}}
    In the next round, the program reads the number {{4}}
    The round in which the program finds the 9: {{never}}
  decoys:
  - '9'
  - '2'
  - round 3
  replies:
  - piece: '9'
    gap: 3
    note: To read the 9, the middle would have to be place 1. (0 + 1) // 2 is less than that.
  - piece: '2'
    gap: 2
    note: Only `low` was given a new value in this round.
  - piece: round 3
    gap: 4
    note: Compare `low` and `high` before and after the round. What could make the next one different?
  reference_answer: After the round, `low` and `high` have the same values as before it. So every further round is
    the same too.
  difficulty: 2
- key: midpoint-updates-do-3-rebuild
  concept: midpoint-updates
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the place of `wanted` in a sorted list, or -1 if it is missing.

    Example: `find_number([4, 6, 11, 15], 15)` returns `3`.
  code: true
  text: |-
    def find_number(numbers, wanted):
        low, high = 0, len(numbers) - 1
        while {{low <= high}}:
            middle = (low + high) // 2
            if numbers[middle] == wanted:
                return middle
            if numbers[middle] < wanted:
                low = {{middle + 1}}
            else:
                high = {{middle - 1}}
        return -1
  decoys:
  - low < high
  - middle
  replies:
  - piece: low < high
    gap: 1
    note: When one place is left, `low` and `high` are equal, and this place is not read. `find_number([5], 5)` returns
      `-1`.
  - piece: middle
    gap: 2
    note: With `low` 0 and `high` 1 the middle is 0, and `low` stays 0. For `find_number([3, 8], 8)` the loop `never
      ends`.
  - piece: middle
    gap: 3
    note: With `low` 0 and `high` 0 the middle is 0, and `high` stays 0. For `find_number([5], 3)` the loop `never
      ends`.
  reference_answer: The middle has been read and is out, so both limits move past it. When `low` and `high` are equal,
    one place is still unread.
  difficulty: 2
- key: midpoint-updates-do-4-reason
  concept: midpoint-updates
  kind: check
  dimension: comprehension
  format: choice
  prompt: A search starts with `high = len(numbers)`, but the rest of the loop is written for `high = len(numbers)
    - 1`. For which search does this show?
  options:
  - text: For a number smaller than all others
    note: Then the search moves to the left, away from the end of the list.
  - text: For the number in the middle of the list
    note: It is found after a few looks in the inside of the list. Which search goes to the end?
  - text: For a number larger than all others
    correct: true
  reference_answer: The search goes to the right until it reads the place `len(numbers)`. This place does not exist,
    so Python stops with an `IndexError`. A test with only small numbers misses it.
  difficulty: 3
- key: binary-search-recall-1-recognise
  concept: binary-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must be true before you use a binary search on a list?
  options:
  - text: It contains no item more than once
    note: Repeats do no harm. The search then finds one of the equal items.
  - text: It is sorted by the thing you look for
    correct: true
  - text: It has an odd number of items
    note: With an even number there are two items in the middle. The program takes one of them by rounding.
  reference_answer: Only the order allows a conclusion from one item to all items on one side of it.
  difficulty: 1
- key: binary-search-recall-2-reason
  concept: binary-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A sorted list grows from 1,000 to 2,000 items. How many more looks does a binary search need at most?
  options:
  - text: Twice as many
    note: That is true for a walk from the first item to the last. What is left here after the first look?
  - text: 1,000 more
    note: Then it would read every new item. One look rules out half of them.
  - text: One more
    correct: true
  reference_answer: 'One look brings 2,000 items down to at most 1,000. From there on it is the same search as before:
    11 looks in place of 10.'
  difficulty: 1
- key: binary-search-solve-1-transfer
  concept: binary-search
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A table of results starts with the best score, and the scores fall. No score comes twice. Return the place of the score `points`, or -1.

    Example: `rank_of([90, 75, 60, 40], 40)` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - (last + first) // 2
    - first + (last - first) // 2
    - int((first + last) / 2)
    - (first + last) >> 1
    - ((first + last) // 2)
  - - points < scores[middle]
    - scores[middle] >= points
    - points <= scores[middle]
    - not scores[middle] < points
    - (scores[middle] > points)
  - - -1 + middle
    - (middle - 1)
  text: |-
    def rank_of(scores, points):
        first, last = 0, len(scores) - 1
        while first <= last:
            middle = {{(first + last) // 2}}
            if scores[middle] == points:
                return middle
            if {{scores[middle] > points}}:
                first = middle + 1
            else:
                last = {{middle - 1}}
        return -1
  decoys:
  - (first + last) / 2
  - scores[middle] < points
  - middle
  replies:
  - piece: (first + last) / 2
    gap: 1
    note: '`/` gives a number with a decimal point, and a list cannot use that as a place. `rank_of([8], 8)` stops
      with a `TypeError`.'
  - piece: scores[middle] < points
    gap: 2
    note: This is right for a list that rises. `rank_of([9, 4], 4)` returns `-1`, because the 9 sends the search to
      the left.
  - piece: middle
    gap: 3
    note: With `first` 0 and `last` 0 the middle is 0, and `last` stays 0. For `rank_of([4], 9)` the loop `never ends`.
  reference_answer: The scores fall, so a score that is too high has the wanted one on its right. Only the comparison
    turns around.
  difficulty: 3
- key: binary-search-solve-2-recognise
  concept: binary-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: the lines of a log file are in the order of time, and you want the line from 14:05. Task B: a street
    has rising house numbers, and you want number 118. What do the two tasks share?'
  options:
  - text: One look tells you in which direction to go on
    correct: true
  - text: You have to read every item once
    note: If the time in the middle is 16:30, which lines do you still need?
  - text: You should first put the items into a set
    note: This also works, but it reads all items first. The order that is already there is not used.
  reference_answer: 'Both are sorted by what you look for: by time and by number. That is the clue for a binary search.'
  difficulty: 2
- key: binary-search-solve-3-reason
  concept: binary-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A sorted list has 100 items. How many looks does a binary search need at most, until it has found a number
    or knows that it is missing? After each look at most half of the places are left, rounded down.
  answer: 7
  tolerance: 0
  unit: looks
  reference_answer: '100, 50, 25, 12, 6, 3, 1: that is seven looks, and after the last one nothing is left.'
  difficulty: 2
- key: search-range-rule-recall-1-reason
  concept: search-range-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a binary search, `low` and `high` mark a range of places. What is true about this range before every
    round?
  options:
  - text: The item is in this range
    note: The item may be missing in the whole list. The sentence needs an "if".
  - text: If the item is in the list, it is in this range
    correct: true
  - text: The item is not in this range
    note: Then the search would stop. The places outside the range are the ones that are ruled out.
  reference_answer: This sentence is the invariant. It is true at the start, every move keeps it true, and at the
    end it proves that -1 is right.
  difficulty: 1
- key: search-range-rule-recall-2-reason
  concept: search-range-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A binary search ends because `low` is greater than `high`. What does that prove?
  options:
  - text: The item is at the place `low`
    note: All places have been ruled out, `low` too. It is only the place where the item would belong.
  - text: The item is nowhere in the list
    correct: true
  - text: The list was not sorted
    note: This happens in sorted lists as well, whenever the item is missing.
  reference_answer: The item could only be in the range from `low` to `high`, and this range is empty now.
  difficulty: 1
- key: search-range-rule-solve-1-rebuild
  concept: search-range-rule
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    This search calls itself in place of a loop. It returns the place of `wanted` between the places `low` and `high`, or -1. Each call takes over a smaller range.

    Example: `seek([4, 6, 11, 15], 11, 0, 3)` returns `2`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def seek(numbers, wanted, low, high):
        if low > high:
            return -1
  - |2-
        middle = (low + high) // 2
        if numbers[middle] == wanted:
            return middle
  - |2-
        if numbers[middle] < wanted:
            return seek(numbers, wanted, middle + 1, high)
  - '    return seek(numbers, wanted, low, middle - 1)'
  decoys:
  - |2-
        if numbers[middle] < wanted:
            return seek(numbers, wanted, middle, high)
  - '    seek(numbers, wanted, low, middle - 1)'
  replies:
  - piece: |2-
          if numbers[middle] < wanted:
              return seek(numbers, wanted, middle, high)
    note: The middle is 0, so the next call gets the range 0 to 1 again, and so does every call after it. `seek([3,
      8], 8, 0, 1)` stops with a `RecursionError`.
  - piece: '    seek(numbers, wanted, low, middle - 1)'
    note: The inner call finds the number, but its result is not handed back. `seek([3, 8, 9], 3, 0, 2)` returns `None`.
  reference_answer: 'The empty range is the simplest case. Each call hands on the same promise: if the number is there,
    it is in the range that the next call gets.'
  difficulty: 3
- key: search-range-rule-solve-2-rebuild
  concept: search-range-rule
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The words are in alphabetical order. This function should tell whether a word is among them. `knows(["ant",
    "cat", "dog"], "ant")` should return `True`, but returns `False`. Find the line to fix.
  code: true
  lines:
  - 'def knows(words, wanted):'
  - '    low, high = 1, len(words) - 1'
  - '    while low <= high:'
  - '        middle = (low + high) // 2'
  - |2-
            if words[middle] == wanted:
                return True
  - |2-
            if words[middle] < wanted:
                low = middle + 1
  - |2-
            else:
                high = middle - 1
  - '    return False'
  wrong: 1
  fix: '    low, high = 0, len(words) - 1'
  decoys:
  - '    low, high = 0, len(words)'
  - '    low, high = 0, len(words) - 2'
  replies:
  - piece: '    low, high = 0, len(words)'
    note: The range now ends at a place that does not exist. `knows(["ant"], "bee")` stops with an `IndexError`.
  - piece: '    low, high = 0, len(words) - 2'
    note: Now the last word is outside the range. `knows(["ant", "bee"], "bee")` returns `False`.
  reference_answer: At the start, the range must hold every place. With `low` 1, the first word is left out before
    anybody has read it.
  difficulty: 2
- key: search-range-rule-solve-3-reason
  concept: search-range-rule
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A binary search looks for 50 in a sorted list. At the moment `low` is 20 and `high` is 35, and nothing has
    been found yet. What do you know about the item at place 12?
  options:
  - text: It is smaller than 50
    correct: true
  - text: It is greater than 50
    note: Place 12 lies to the left of `low`. Which items does the search leave out on that side?
  - text: Nothing, because it was never read
    note: The program has read an item to the right of it, or this one. What does the order say then?
  reference_answer: '`low` only moves past items that are smaller than 50. Everything to the left of `low` is smaller,
    whether it was read or not.'
  difficulty: 3
- key: midpoint-updates-recall-1-reason
  concept: midpoint-updates
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: After a look at the middle item, a binary search sets `low = middle + 1`. Why not `low = middle`?
  options:
  - text: The middle would otherwise be read from the wrong side
    note: There are no sides. Try `low` 0 and `high` 1 and work out the next middle.
  - text: The places of a list start at 0 and not at 1
    note: That matters for the first value of `low`. Here the question is which places are left.
  - text: The middle has been read and is ruled out
    correct: true
  reference_answer: With `low = middle` the range may stay the same. With two places left, the program then reads
    the first of them for ever.
  difficulty: 1
- key: midpoint-updates-recall-2-reason
  concept: midpoint-updates
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a binary search, `high` is the last place that is still possible. The loop says `while low <= high`.
    What does the case `low == high` mean?
  options:
  - text: One place is left and must be read
    correct: true
  - text: No place is left, so the search is over
    note: From place 4 to place 4 there is still one place. When is the range empty?
  - text: The item has been found
    note: Not yet. The one place that is left may hold another item.
  reference_answer: The range is only empty when `low` is greater than `high`.
  difficulty: 1
- key: midpoint-updates-solve-1-rebuild
  concept: midpoint-updates
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The scores rise. This function should return how many scores a search reads until it finds `wanted` or gives
    up. `count_looks([6], 2)` should return `1`, but the loop `never ends`. Find the line to fix.
  code: true
  lines:
  - |-
    def count_looks(scores, wanted):
        low, high, looks = 0, len(scores) - 1, 0
  - '    while low <= high:'
  - |2-
            middle = (low + high) // 2
            looks += 1
  - |2-
            if scores[middle] == wanted:
                break
  - |2-
            if scores[middle] < wanted:
                low = middle + 1
  - |2-
            else:
                high = middle
  - '    return looks'
  wrong: 5
  fix: |2-
            else:
                high = middle - 1
  decoys:
  - |2-
            else:
                high = high - 1
  - |2-
            else:
                low = middle - 1
  replies:
  - piece: |2-
              else:
                  high = high - 1
    note: This loop ends, but it takes out only one place at a time. `count_looks([1, 3, 5, 7, 9, 11, 13], 1)` returns
      `6` looks, although three are enough.
  - piece: |2-
              else:
                  low = middle - 1
    note: 'A score that is too large must move the right limit. For `count_looks([3, 8], 1)` the loop `never ends`:
      `low` becomes -1, the middle is 0 again, and nothing changes any more.'
  reference_answer: With `low` 0 and `high` 0, the middle is 0 as well. `high = middle` changes nothing then. Each
    look must take out the place it has read.
  difficulty: 3
- key: midpoint-updates-solve-2-transfer
  concept: midpoint-updates
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A book has chapters. For each one you know the first and the last page, and the chapters follow each other in order. Return the number of the chapter with the page `page`, counted from 0, or -1.

    Example: `chapter_of([(1, 14), (15, 40), (41, 60)], 33)` returns `1`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - high >= low
    - not low > high
    - not high < low
    - low < high + 1
    - (low <= high)
  - - -1 + middle
    - (middle - 1)
  - - last < page
    - not page <= last
    - not last >= page
    - page >= last + 1
    - (page > last)
  text: |-
    def chapter_of(chapters, page):
        low, high = 0, len(chapters) - 1
        while {{low <= high}}:
            middle = (low + high) // 2
            first, last = chapters[middle]
            if page < first:
                high = {{middle - 1}}
            elif {{page > last}}:
                low = middle + 1
            else:
                return middle
        return -1
  decoys:
  - low < high
  - middle
  - page > first
  replies:
  - piece: low < high
    gap: 1
    note: A single chapter that is left is not read. `chapter_of([(1, 9)], 4)` returns `-1`.
  - piece: middle
    gap: 2
    note: With `low` 0 and `high` 0 the middle is 0, and `high` stays 0. For `chapter_of([(5, 9)], 2)` the loop `never
      ends`.
  - piece: page > first
    gap: 3
    note: A page after the first one may still be in the chapter. `chapter_of([(1, 9)], 4)` returns `-1`.
  reference_answer: 'Now there are three cases: the page lies before the chapter, behind it or in it. In the first
    two cases the whole chapter is ruled out, so the limit moves past it.'
  difficulty: 4
- key: midpoint-updates-solve-3-reason
  concept: midpoint-updates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer says: "My binary search works. I tested it with 1,000 numbers and looked for the one in the
    middle." Which test would tell them more?'
  options:
  - text: A list with 1,000,000 numbers, looking for the middle
    note: The first look finds it. No limit ever moves.
  - text: The same list, looking for the middle ten times
    note: The program does the same each time. Which lines has it not reached yet?
  - text: A list with two numbers, looking for the second
    correct: true
  reference_answer: With two numbers, the search must move `low` past the middle and then read the last place. A wrong
    limit shows at once, as an endless loop or as a missing item.
  difficulty: 2
- key: binary-search-connect-1-recognise
  concept: binary-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A shop has 10,000 articles in a list, sorted by number. All day long people ask: "Is article 4711 there?"
    A set of the numbers fits into memory. Which question needs the sorted list and not the set?'
  options:
  - text: Is one of these three articles there?
    note: These are three lookups in the set.
  - text: What is the next higher number after 4711?
    correct: true
  - text: How many articles are there in all?
    note: The set knows its size, just like the list.
  reference_answer: A set finds an item at once, but it knows nothing about neighbours. In a sorted list, the search
    ends where the number is or would belong, and the next number stands beside it.
  difficulty: 3
- key: midpoint-updates-connect-1-reason
  concept: midpoint-updates
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two pointers from both ends and a binary search both move `low` and `high` towards each other in a sorted
    list. Why does the binary search need far fewer steps?
  options:
  - text: One step reads two items, not just one
    note: 'It is the other way round: the two pointers read two items, and the binary search reads one.'
  - text: One step moves both limits, not just one
    note: In both methods, one limit moves in each step. How far does it move?
  - text: One step rules out half of the places, not just one
    correct: true
  reference_answer: 'The two pointers go one place further each time, so they need O(n) steps. They solve another
    problem, though: a pair with a given sum. The binary search looks for one item in O(log n).'
  difficulty: 3
- key: binary-search-distinguish-1
  concept: binary-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A list has a million numbers in no order. One walk through it costs 1,000,000 steps. Sorting it costs 20,000,000
    steps once, and each binary search afterwards costs 20. From how many searches on is sorting first cheaper than one walk
    for each search?
  answer: 21
  tolerance: 0
  unit: searches
  reference_answer: 20 walks cost 20,000,000 steps, while sorting and 20 searches cost 20,000,400. With 21, walking costs
    21,000,000 and sorting only 20,000,420.
  difficulty: 3
- key: search-range-rule-distinguish-1
  concept: search-range-rule
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A sorted list holds 1,000 numbers. A binary search for 22 ends without a hit, with `low` at 417 and `high` at 416.
    What do you know?
  options:
  - text: 417 numbers are smaller than 22
    correct: true
  - text: The number 22 is at place 417
    note: The search ended because no place is left, so 22 is nowhere in the list.
  - text: 416 numbers are smaller than 22
    note: The places 0 to 416 are all left of `low`. That is 417 places, not 416.
  reference_answer: Everything left of `low` is too small and everything right of `high` too large. When the two have crossed,
    `low` counts the smaller numbers.
  difficulty: 3
- key: search-range-rule-transfer-1
  concept: search-range-rule
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A friend has picked a whole number from 1 to 100. You guess 50 and hear "higher". You guess 75 and hear "lower".
    You guess 62 and hear "higher". Keep the promise: the number is from `low` to `high`.'
  text: '`low` is now {{63}} and `high` is now {{74}}.

    The count of numbers still possible is {{12}}.'
  decoys:
  - '62'
  - '75'
  - '13'
  replies:
  - piece: '62'
    gap: 1
    note: 62 was guessed and is too low, so it is out.
  - piece: '75'
    gap: 2
    note: 75 was guessed and is too high, so it is out.
  - piece: '13'
    gap: 3
    note: From 63 to 74 there are 74 - 63 + 1 = 12 numbers.
  reference_answer: Each answer moves one limit past the guess, because the guess itself is ruled out. From 63 to 74 are 12
    numbers.
  difficulty: 3
- key: midpoint-updates-distinguish-1
  concept: midpoint-updates
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A search has one mistake: after a middle that is too small, it sets `low = middle`. The other side is right, `high
    = middle - 1`. It runs on the list 3, 7.'
  text: 'Looking for 3, it {{finds it}}.

    Looking for 7, it {{never ends}}.

    Looking for 1, it {{ends with -1}}.'
  decoys:
  - stops with an error
  replies:
  - piece: stops with an error
    gap: 2
    note: The places stay inside the list, so no error occurs. The same middle is read again and again.
  reference_answer: The faulty line runs only when the middle is too small. A test that never takes that path cannot find
    the mistake.
  difficulty: 3
---

## Forget half of the book {#binary-search}
<!-- locator: Idea 1 -->
<!-- concept: binary-search -->
<!-- level: beginner -->

A thick dictionary lies on the desk. It has 800 pages, and you want to look up *lantern*. Nobody starts at page 1.

You open the book near the middle, at page 400. All words there begin with M. L comes before M, so *lantern* must stand further to the front. After one look you can forget page 400 and everything behind it.

You do the same with the front half. On page 200, all words begin with F. L comes after F, so the pages 1 to 200 are out as well. After two looks, about 200 of the 800 pages are left.

What the parts stand for:

- the words in alphabetical order are a **sorted list**
- opening the book is a comparison with the **middle item**
- the half that you forget is never read

The clue: the data are **in order**, so one look in the middle tells you on which side the answer must be.

<!-- level: intermediate -->

A program does the same with any sorted list. Two numbers, `low` and `high`, mark the first and the last place that are still possible.

```python
def find_word(words, wanted):
    low, high = 0, len(words) - 1
    while low <= high:
        middle = (low + high) // 2
        if words[middle] == wanted:
            return middle
        if words[middle] < wanted:
            low = middle + 1
        else:
            high = middle - 1
    return -1
```

The list is ant, bee, cat, dog, eel, fox, gnu, and you want "eel":

- `low` 0, `high` 6: the middle is 3, "dog". It comes before "eel", so `low` becomes 4.
- `low` 4, `high` 6: the middle is 5, "fox". It comes after "eel", so `high` becomes 4.
- `low` 4, `high` 4: the middle is 4, "eel". The function returns 4.

That is three looks at seven words. `//` divides and rounds down, so the middle is always a real place. The result -1 says that the word is not in the list.

<!-- level: advanced -->

After each look, at most half of the places are left. So n items need at most ⌊log₂ n⌋ + 1 looks: 10 for 1,000 items and 20 for 1,000,000. The time is O(log n), and the extra memory is O(1).

The method needs two things: **order**, and **direct access** to the middle. A Python list has the second one. In a linked list you would have to walk to the middle.

It is not always the best tool:

- For one search in unsorted data, just walk through the list. Sorting first takes O(n log n).
- For many questions of the kind "is it there?", a set answers in O(1) on average. But a set cannot tell you which item comes next after a missing one. A sorted list can.

If the wanted item occurs more than once, this version returns any one of its places. In `[4, 4, 4, 7]` it finds the 4 at place 1.


## The promise between two slips {#search-range-rule}
<!-- locator: Idea 2 -->
<!-- concept: search-range-rule -->
<!-- level: beginner -->

You mark your search with two slips of paper. The left slip is on the first page that is still possible, and the right slip on the last one. At the start they are on page 1 and page 800.

The slips make a promise: **if the word is in the book, it is on a page from the left slip to the right slip.**

You open page 400 and read words with M. *Lantern* comes earlier, so you move the right slip to page 399. The promise still holds, because the word cannot be on any page that you have left out.

Perhaps the word is not in the book at all. Then the slips come closer and closer, until the left one is behind the right one. No page is left between them. So the word is not in the book.

What the parts stand for:

- the two slips are `low` and `high`
- the promise is the **invariant**: a sentence that is true before every round

<!-- level: intermediate -->

In the program, the promise reads: if `wanted` is in the list, its place is from `low` to `high`. Look at it at three moments.

- **At the start**, `low` is 0 and `high` is the last place. That is the whole list, so the promise is true.
- **In each round**, one side is left out. If `words[middle] < wanted`, all words before the middle are too small as well, because the list is sorted.
- **At the end**, `low` is greater than `high`. No place is left, so -1 is right.

Now look for "cow", which is missing in ant, bee, cat, dog, eel, fox, gnu:

- places 0 to 6, middle 3: "dog" is too late, so `high` = 2
- places 0 to 2, middle 1: "bee" is too early, so `low` = 2
- places 2 to 2, middle 2: "cat" is too early, so `low` = 3
- `low` 3 is greater than `high` 2: return -1

`low` ends at 3. That is the place where "cow" would belong.

<!-- level: advanced -->

The step in the middle is the only one that uses the order. From `words[middle] < wanted` follows `words[i] < wanted` for every `i` below the middle, but only if the list is sorted.

Without order, the program still gives an answer, and it can be wrong. In `[2, 9, 4, 7, 5]` a search for 9 reads 4, 7 and 5, and returns -1, although 9 is at place 1. There is no error message. A test for order takes O(n), which is more than the search itself.

The list must also be sorted by the **same comparison** that the search uses. Python puts capital letters before small ones, so `"Bee" < "ant"` is true. In `["ant", "Bee", "cow"]`, sorted for people, the search for "ant" returns -1.

The invariant gives more than a yes or no. At every moment, all items to the left of `low` are smaller than `wanted`, and all items to the right of `high` are greater. So after a search without a hit, `low` is the place where the item could be inserted.


## The page you have read is out {#midpoint-updates}
<!-- locator: Idea 3 -->
<!-- concept: midpoint-updates -->
<!-- level: beginner -->

Only two pages are left, 6 and 7. There is no page exactly in the middle, so you follow a fixed rule: open the first of the two. You read page 6, and your word comes later.

Now you move the left slip.

- **Slip on page 6.** The pages 6 and 7 are left, as before. By your rule you open page 6 again, and you read the same words. This goes on for ever.
- **Slip on page 7.** You have read page 6, and your word is not on it. One page is left, and the next look decides.

So every look must take out at least one page: the page that you have just read.

What it stands for:

- the slip on page 7 is `low = middle + 1`
- in the other direction, it is `high = middle - 1`
- the reader who opens page 6 again and again is an **endless loop**

<!-- level: intermediate -->

Three small expressions decide whether the loop is right. Each one has a typical mistake.

**`low = middle + 1`**, not `low = middle`. Look for "bee" in ant, bee with the mistake: `low` 0 and `high` 1 give the middle 0. "ant" is too early, so `low` becomes 0 again. Nothing has changed, and nothing ever will.

**`while low <= high`**, not `low < high`. When `low` and `high` are equal, there is still one place that nobody has read. With `<`, the search for "ant" in the list with the single word ant returns -1.

**`high = len(words) - 1`**, not `len(words)`. Here `high` is a place that may be read. In a list of one word, place 1 does not exist. A search for "bee" in the list with only "ant" would then stop with an `IndexError`.

Test each search with an empty list, with one item, with two items, and with a missing item that is larger than all others. These small cases find all three mistakes.

<!-- level: advanced -->

Why does the loop end? Count the places that are left: `size = high - low + 1`. After a look, at most `size // 2` of them remain. So the size falls in every round until it is 0.

With `low = middle` this argument fails, because for two places the size stays 2. With `high = middle` it fails for one place: `low`, `middle` and `high` are equal, and the size stays 1.

The middle itself has a famous mistake. In languages with integers of fixed size, `low + high` can become too large for the type. This error was in Java's library for years. Its usual cure is `low + (high - low) // 2`. Python's integers grow as needed, so both forms are right there.

**Where the picture breaks down:** a reader does not open the book exactly in the middle. For *apple* they start near the front, because they know how the letters are spread. Binary search knows nothing about that and always takes the middle. And a page holds many words, while an item of the list is a single value.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Nearly all binary searches and mergesorts are broken](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/) by Joshua Bloch, on the middle that became too large.
- [bisect](https://docs.python.org/3/library/bisect.html), Python's own module for searching in sorted lists.
- On LeetCode: Binary Search.
