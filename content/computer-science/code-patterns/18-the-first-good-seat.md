---
slug: the-first-good-seat
title: The first good seat
objectives:
- Recognise questions whose answer changes only once along a row
- Find the first and the last place of a value that repeats
- Write a search with a range that leaves out its end
concepts:
- first-true-search
- lower-and-upper-bound
- half-open-ranges
exercises:
- key: first-true-search-do-1-reason
  concept: first-true-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'In another row the bad seats also come first, and then only good ones. You have tried two seats: seat 5
    is bad, and seat 9 is good. Which seats can still be the first good one?'
  options:
  - text: 6, 7, 8 or 9
    correct: true
  - text: 6, 7 or 8
    note: You know that 9 is good. Do you know that 8 is bad?
  - text: 9 or a later one
    note: Seat 9 is good, so no later seat can be the first good one.
  reference_answer: Everything up to 5 is bad. Seat 9 stays in the game until an earlier good seat is found.
  difficulty: 1
- key: first-true-search-do-2-reason
  concept: first-true-search
  kind: check
  dimension: application
  format: blanks
  prompt: The sorted list 10, 14, 19, 23, 31, 36, 40 has the places 0 to 6. A search looks for the first number that
    is at least 30. The middle is always (low + high) // 2, and best starts at 7. Finish the trace.
  text: |-
    low 0, high 6: the middle holds 23. That is a no, so low becomes 4.
    low 4, high 6: the middle holds 36. That is a yes, so best becomes {{5}}
    The search goes on to the {{left}}
    high becomes 4, and so the middle is place 4. It holds {{31}}
    That is a yes again. The result is place {{4}}
  decoys:
  - right
  - '36'
  - '6'
  replies:
  - piece: right
    gap: 2
    note: All numbers to the right of a yes are a yes too. Where can an earlier one be?
  - piece: '36'
    gap: 3
    note: That was the middle before. Which number is at place 4?
  - piece: '6'
    gap: 1
    note: The middle of 4 and 6 is not 6.
  reference_answer: The 36 was large enough, but it was not the first one. The search went on and found the 31.
  difficulty: 2
- key: first-true-search-do-3-rebuild
  concept: first-true-search
  kind: check
  dimension: application
  format: order
  prompt: |-
    An oven gets hotter, so its temperatures never fall. Return the place of the first temperature that is at least `limit`. If there is none, return the length of the list.

    Example: `first_hot([80, 120, 180, 200], 150)` returns `2`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def first_hot(degrees, limit):
        low, high = 0, len(degrees) - 1
        best = len(degrees)
  - |2-
        while low <= high:
            middle = (low + high) // 2
  - |2-
            if degrees[middle] >= limit:
                best = middle
                high = middle - 1
  - |2-
            else:
                low = middle + 1
  - '    return best'
  decoys:
  - |2-
            if degrees[middle] >= limit:
                return middle
  - |2-
            if degrees[middle] >= limit:
                best = middle
                low = middle + 1
  replies:
  - piece: |2-
              if degrees[middle] >= limit:
                  return middle
    note: The first hit need not be the first place. `first_hot([4, 4, 4], 4)` returns `1`, because the search starts
      in the middle.
  - piece: |2-
              if degrees[middle] >= limit:
                  best = middle
                  low = middle + 1
    note: 'After a yes, an earlier yes can only lie to the left. This goes to the right: `first_hot([4, 4, 4], 4)`
      returns `2`.'
  reference_answer: After a yes, the place is remembered, and the search goes on to the left. After a no, it goes
    on to the right.
  difficulty: 2
- key: first-true-search-do-4-recognise
  concept: first-true-search
  kind: check
  dimension: application
  format: sort
  prompt: You go through the items in the order given and ask a yes or no question. Which answers change only once,
    from no to yes?
  groups:
    Only once:
    - 'Lines of a log by time: written after 12:00?'
    - 'Versions of an app: is it as new as version 5?'
    - 'Prices from low to high: at least 50 dollars?'
    More than once:
    - 'Days of a year: did it rain?'
    - 'Numbers from 1 to 100: divisible by 7?'
  replies:
  - piece: 'Lines of a log by time: written after 12:00?'
    note: Time only goes forward, so after the first yes there is no further no.
  - piece: 'Versions of an app: is it as new as version 5?'
    note: Every version after number 5 is newer still.
  - piece: 'Prices from low to high: at least 50 dollars?'
    note: The prices are sorted, so all prices after the first yes are high enough too.
  - piece: 'Days of a year: did it rain?'
    note: Rain comes and goes. A dry day says nothing about the days before it.
  - piece: 'Numbers from 1 to 100: divisible by 7?'
    note: 7 is a yes, 8 is a no, and 14 is a yes again.
  reference_answer: One change means one border, and a border can be found by halving.
  difficulty: 2
- key: lower-and-upper-bound-do-1-reason
  concept: lower-and-upper-bound
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'The marks of a test are sorted: 3, 5, 5, 5, 8. The places count from 0. At which place is the first mark
    that is more than 5?'
  options:
  - text: '1'
    note: There stands the first 5. That is the first mark that is at least 5.
  - text: '3'
    note: There stands the last 5, and 5 is not more than 5.
  - text: '4'
    correct: true
  reference_answer: The 8 at place 4 is the first mark above 5. The first 5 is at place 1, so there are 4 - 1 = 3
    fives.
  difficulty: 1
- key: lower-and-upper-bound-do-2-reason
  concept: lower-and-upper-bound
  kind: check
  dimension: application
  format: blanks
  prompt: 'A list of ages is sorted: 6, 7, 7, 7, 7, 9, 12. The places count from 0. Finish the notes.'
  text: |-
    The first age that is at least 7 is at place {{1}}
    The first age that is more than 7 is at place {{5}}
    So the last 7 is at place 4, and the number of sevens is {{4}}
    The first age that is at least 8 is at place 5 as well.
    The first age that is more than 12 would be at place {{7}}
  decoys:
  - '6'
  - '3'
  - '2'
  replies:
  - piece: '6'
    gap: 4
    note: At place 6 stands the 12 itself, and it is not more than 12.
  - piece: '3'
    gap: 3
    note: 'Take the second border minus the first one: 5 - 1.'
  - piece: '2'
    gap: 1
    note: At place 2 stands a 7, but not the first one.
  reference_answer: Nobody is older than 12, so the answer is the place after the last one. For whole numbers, "more
    than 7" and "at least 8" are the same border.
  difficulty: 2
- key: lower-and-upper-bound-do-3-rebuild
  concept: lower-and-upper-bound
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    The prices go from cheap to dear. Return the place of the last price that you can pay with `money`, or -1 if even the first one is too much.

    Example: `last_affordable([20, 20, 30, 45], 35)` returns `2`.
  code: true
  text: |-
    def last_affordable(prices, money):
        low, high, best = 0, len(prices) - 1, -1
        while low <= high:
            middle = (low + high) // 2
            if {{prices[middle] <= money}}:
                best = middle
                {{low = middle + 1}}
            else:
                {{high = middle - 1}}
        return best
  decoys:
  - prices[middle] < money
  - prices[middle] >= money
  replies:
  - piece: prices[middle] < money
    gap: 1
    note: A price that is exactly your money can be paid too. `last_affordable([5], 5)` returns `-1`.
  - piece: prices[middle] >= money
    gap: 1
    note: This looks for prices that are high enough and not for prices that you can pay. `last_affordable([3, 8],
      5)` returns `-1`.
  - piece: high = middle - 1
    gap: 2
    note: After a yes, a later price may be possible too. With the two moves exchanged, `last_affordable([3, 4, 5],
      6)` returns `0`.
  reference_answer: Here the answers go from yes to no, and you want the last yes. So after a yes the search goes
    on to the right.
  difficulty: 3
- key: lower-and-upper-bound-do-4-reason
  concept: lower-and-upper-bound
  kind: check
  dimension: comprehension
  format: choice
  prompt: A sorted list holds 1,000,000 orders, and 400,000 of them cost exactly 10 dollars. A program finds one of
    them by binary search, and then walks left and right to both ends of the block. What is wrong with this plan?
  options:
  - text: The walk reads about 400,000 orders
    correct: true
  - text: The binary search may find a wrong order
    note: Any order of 10 dollars is a right hit for this plan.
  - text: The walk may miss one of the ends
    note: It stops at the first other price on each side. The result is right, but look at the work.
  reference_answer: The result is right, but the walk is linear in the size of the block. Two searches for the borders
    need about 20 looks each.
  difficulty: 2
- key: half-open-ranges-do-1-reason
  concept: half-open-ranges
  kind: check
  dimension: comprehension
  format: choice
  prompt: A group books the seats "from 12 up to, but not including, 20". The next group sits right beside it. How
    many seats has the first group, and where does the next one begin?
  options:
  - text: 9 seats, and the next group begins at 21
    note: Seat 20 does not belong to the first group. Count 12, 13 and so on up to 19.
  - text: 8 seats, and the next group begins at 21
    note: The number of seats is right. Who sits on seat 20?
  - text: 8 seats, and the next group begins at 20
    correct: true
  reference_answer: 20 - 12 = 8, and seat 20 is free for the next group. You can read both off the card.
  difficulty: 1
- key: half-open-ranges-do-2-reason
  concept: half-open-ranges
  kind: check
  dimension: application
  format: blanks
  prompt: 'The sorted list 4, 6, 6, 9, 11 has the places 0 to 4. A search looks for the first number that is at least
    6. The range is half-open: low belongs to it, and high does not. The middle is always (low + high) // 2. Finish
    the trace.'
  text: |-
    At the start low is 0 and high is {{5}}
    The middle is place 2. It holds 6: yes. So high becomes {{2}}
    Now the middle is place {{1}}
    It holds 6: yes. So high becomes 1.
    The middle is place 0. It holds 4: no. So low becomes 1.
    The loop ends, because low and high are {{equal}}
  decoys:
  - '4'
  - '3'
  - '0'
  replies:
  - piece: '4'
    gap: 1
    note: Place 4 holds the 11 and must belong to the range. The end is the place after it.
  - piece: '3'
    gap: 2
    note: The middle has been read and is a yes. It becomes the new end.
  - piece: '0'
    gap: 3
    note: (0 + 2) // 2 is not 0.
  reference_answer: The result is place 1. After a yes, `high` moves to the middle itself, because the middle may
    be the answer.
  difficulty: 2
- key: half-open-ranges-do-3-rebuild
  concept: half-open-ranges
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    The songs are sorted by length in minutes. Return the place of the first song that lasts at least `minutes`, or the length of the list if there is none. The range leaves out its end.

    Example: `first_long([2, 3, 3, 5, 6], 4)` returns `3`.
  code: true
  text: |-
    def first_long(songs, minutes):
        low, high = 0, {{len(songs)}}
        while {{low < high}}:
            middle = (low + high) // 2
            if songs[middle] >= minutes:
                high = {{middle}}
            else:
                low = {{middle + 1}}
        return low
  decoys:
  - low <= high
  - middle - 1
  replies:
  - piece: low <= high
    gap: 2
    note: When `low` and `high` are both 0, the middle is 0 and `high` stays 0. For `first_long([5], 5)` the loop
      `never ends`.
  - piece: middle - 1
    gap: 3
    note: The middle may be the answer, and this throws it away. `first_long([2, 5], 5)` returns `0`.
  - piece: middle
    gap: 4
    note: With `low` 0 and `high` 1 the middle is 0, and `low` stays 0. For `first_long([3], 5)` the loop `never ends`.
  reference_answer: 'All four gaps follow from one rule: `high` is the first place that is not part of the range.'
  difficulty: 3
- key: half-open-ranges-do-4-reason
  concept: half-open-ranges
  kind: check
  dimension: comprehension
  format: choice
  prompt: A search with a half-open range uses `while low < high`. After a yes it sets `high = middle`. Why does the
    loop still end?
  options:
  - text: The middle is always greater than `low`
    note: For `low` 3 and `high` 4 the middle is 3. Which of the two limits is it different from?
  - text: The middle is always smaller than `high`
    correct: true
  - text: Every second round gives a no
    note: All answers may be yes, for example when every item is large enough.
  reference_answer: The middle is rounded down. So while `low < high`, it can be equal to `low` but never to `high`,
    and `high = middle` makes the range smaller.
  difficulty: 3
- key: first-true-search-recall-1-reason
  concept: first-true-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for the first yes in a row of answers no, no, ..., yes, yes. The middle says yes. What do you do?
  options:
  - text: Return it, because it is a yes
    note: There may be an earlier yes. How would you know?
  - text: Remember it and search to the right
    note: All answers to the right are yes too, but none of them comes earlier.
  - text: Remember it and search to the left
    correct: true
  reference_answer: A yes rules out everything to its right. It is the best place so far, until an earlier one is
    found.
  difficulty: 1
- key: first-true-search-recall-2-recognise
  concept: first-true-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must be true for a search by halving that looks for the first yes?
  options:
  - text: After the first yes, there is no further no
    correct: true
  - text: There is at least one yes in the row
    note: If there is none, the search can say so, for example with the length of the list.
  - text: The value that you look for is in the list
    note: A border needs no exact hit. The first price of at least 50 may be 52.
  reference_answer: 'Then one answer says something about a whole side: a yes about everything after it, and a no
    about everything before it.'
  difficulty: 1
- key: first-true-search-solve-1-transfer
  concept: first-true-search
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Tickets with the numbers 0, 1, 2, 3 and so on lie in order in a list, but exactly one is missing. It may also be the one after the last. Return its number.

    Example: `missing_ticket([0, 1, 2, 4, 5])` returns `3`.

    Type the missing parts. Before the gap in the row, each ticket lies at the place with its own number.
  code: true
  typed: true
  accept:
  - - tickets[middle] > middle
    - middle != tickets[middle]
    - middle < tickets[middle]
    - not tickets[middle] == middle
    - tickets[middle] == middle + 1
    - (tickets[middle] != middle)
  - - tickets[middle] - 1
    - (middle)
  - - high = -1 + middle
    - high = (middle - 1)
    - high = tickets[middle] - 2
  text: |-
    def missing_ticket(tickets):
        low, high, best = 0, len(tickets) - 1, len(tickets)
        while low <= high:
            middle = (low + high) // 2
            if {{tickets[middle] != middle}}:
                best = {{middle}}
                {{high = middle - 1}}
            else:
                low = middle + 1
        return best
  decoys:
  - tickets[middle] == middle
  - tickets[middle]
  - low = middle + 1
  replies:
  - piece: tickets[middle] == middle
    gap: 1
    note: These tickets lie at the right place. `missing_ticket([0, 1])` returns `0`.
  - piece: tickets[middle]
    gap: 2
    note: This is the number of a ticket that is there. `missing_ticket([0, 2])` returns `2`, but ticket 2 is in the
      list.
  - piece: low = middle + 1
    gap: 3
    note: After a yes, the first wrong place may lie further to the left. `missing_ticket([1, 2])` returns `1`.
  reference_answer: The question "Does this ticket lie at a wrong place?" is answered with no, no, ..., yes, yes.
    The first wrong place is the number that is missing.
  difficulty: 4
- key: first-true-search-solve-2-rebuild
  concept: first-true-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The arrival times never fall. This function should return the place of the first person who came after `start`,
    or the length of the list. `first_late([1, 4, 6, 8, 9], 3)` should return `1`, but returns `2`. Find the line
    to fix.
  code: true
  lines:
  - |-
    def first_late(arrivals, start):
        low, high, best = 0, len(arrivals) - 1, len(arrivals)
  - '    while low <= high:'
  - '        middle = (low + high) // 2'
  - '        if arrivals[middle] > start:'
  - '            return middle'
  - |2-
            else:
                low = middle + 1
  - '    return best'
  wrong: 4
  fix: '            best, high = middle, middle - 1'
  decoys:
  - '            best, high = middle, middle'
  - '            best, low = middle, middle + 1'
  replies:
  - piece: '            best, high = middle, middle'
    note: With `low` 0 and `high` 0 the middle is 0, and `high` stays 0. For `first_late([5], 3)` the loop `never
      ends`.
  - piece: '            best, low = middle, middle + 1'
    note: This goes to the right after a yes, away from the first one. `first_late([4, 5, 6], 3)` returns `2`.
  reference_answer: A person who came late need not be the first one. The place is only remembered, and the search
    goes on to the left.
  difficulty: 2
- key: first-true-search-solve-3-recognise
  concept: first-true-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: a team has 500 saved versions of a program. Version 1 works, version 500 crashes, and the error
    never went away once it was there. Find the version that brought it in. Task B: in a list of dates from old to
    new, find the first one in 2025. What do the two tasks share?'
  options:
  - text: One exact value has to be found in a list of numbers
    note: Task A has no list of numbers, and in task B no exact date is given.
  - text: One border divides a part with no from a part with yes
    correct: true
  - text: Every item has to be tested once, from left to right
    note: That finds the answer too. But what do you know if version 250 works?
  reference_answer: '"Does it crash?" and "Is it 2025 or later?" change their answer only once. So one test rules
    out half of the row.'
  difficulty: 2
- key: lower-and-upper-bound-recall-1-reason
  concept: lower-and-upper-bound
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a sorted list, the first item that is at least x is at place a. The first item that is more than x is
    at place b. How often is x in the list?
  options:
  - text: b - a + 1 times
    note: Place b is the first one after the block. It holds no x.
  - text: b - a times
    correct: true
  - text: b - a - 1 times
    note: 'Place a belongs to the block. Try one single x at place 0: a is 0 and b is 1.'
  reference_answer: The block goes from a up to, but not including, b. If x is missing, a and b are equal, and the
    result is 0.
  difficulty: 1
- key: lower-and-upper-bound-recall-2-reason
  concept: lower-and-upper-bound
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A sorted list holds the value x several times. Your search for the first place of x tests `items[middle]
    >= x`. What do you change to find the first place after the last x?
  options:
  - text: The test becomes `items[middle] > x`
    correct: true
  - text: The test becomes `items[middle] == x`
    note: Then the answers can be no, yes, no. A search by halving needs answers that change once.
  - text: The search goes to the right after a yes
    note: Then it leaves the first yes behind. Think about which items should answer yes.
  reference_answer: Every x should now answer no. Then the first yes is the first item after the block.
  difficulty: 1
- key: lower-and-upper-bound-solve-1-transfer
  concept: lower-and-upper-bound
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    The ages are sorted. Return how many people are from `youngest` to `oldest` years old, both included. All ages are whole numbers.

    Two functions are given: `bisect_left(a, x)` returns the first place in `a` with an item that is at least `x`. `bisect_right(a, x)` returns the first place with an item that is more than `x`.

    Example: `count_ages([12, 15, 15, 18, 21, 30], 15, 21)` returns `4`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - bisect_left(ages, oldest + 1)
    - bisect_right(ages, oldest, 0)
    - bisect_right(a=ages, x=oldest)
  - - bisect_right(ages, youngest - 1)
    - bisect_left(ages, youngest, 0)
    - bisect_left(a=ages, x=youngest)
  text: |-
    from bisect import bisect_left, bisect_right

    def count_ages(ages, youngest, oldest):
        end = {{bisect_right(ages, oldest)}}
        start = {{bisect_left(ages, youngest)}}
        return end - start
  decoys:
  - bisect_left(ages, oldest)
  - bisect_right(ages, youngest)
  replies:
  - piece: bisect_left(ages, oldest)
    gap: 1
    note: This is the first place with the age `oldest`, so these people are not counted. `count_ages([7], 5, 7)`
      returns `0`.
  - piece: bisect_right(ages, youngest)
    gap: 2
    note: This is the place after the last person with the age `youngest`, so these people are not counted. `count_ages([5],
      5, 7)` returns `0`.
  reference_answer: The group begins at the first age that is at least `youngest`, and it is over at the first age
    that is more than `oldest`.
  difficulty: 3
- key: lower-and-upper-bound-solve-2-rebuild
  concept: lower-and-upper-bound
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The times of the buses are sorted, in minutes after 12:00. This function should return the time of the first
    bus that you can still catch at the time `now`, or `None`. You can catch a bus that leaves right now. `next_bus([10,
    25, 40], 25)` should return `25`, but returns `40`. Find the line to fix.
  code: true
  lines:
  - |-
    def next_bus(times, now):
        low, high, best = 0, len(times) - 1, None
  - '    while low <= high:'
  - '        middle = (low + high) // 2'
  - '        if times[middle] > now:'
  - '            best, high = times[middle], middle - 1'
  - |2-
            else:
                low = middle + 1
  - '    return best'
  wrong: 3
  fix: '        if times[middle] >= now:'
  decoys:
  - '        if times[middle] == now:'
  - '        if times[middle] <= now:'
  replies:
  - piece: '        if times[middle] == now:'
    note: This finds a bus only if it leaves right now. `next_bus([5], 3)` returns `None`, but there is a bus at 5.
  - piece: '        if times[middle] <= now:'
    note: This looks for buses that have left. `next_bus([1, 4], 5)` returns `1`, a bus that is gone.
  reference_answer: A bus that leaves right now must answer yes. So the test is "at least" and not "more than".
  difficulty: 2
- key: lower-and-upper-bound-solve-3-reason
  concept: lower-and-upper-bound
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A sorted list has 50 items, at the places 0 to 49. The first item that is at least 80 is at place 31. The
    first item that is more than 80 is at place 38. How many items are smaller than 80?
  answer: 31
  tolerance: 0
  unit: items
  reference_answer: The places 0 to 30 hold smaller items, and that is 31 places. Seven items are equal to 80, and
    12 are greater.
  difficulty: 3
- key: half-open-ranges-recall-1-reason
  concept: half-open-ranges
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A half-open range goes from `low` up to, but not including, `high`. When is it empty?
  options:
  - text: Only when `low` is greater than `high`
    note: That is the rule for a range that includes its end. Count the places from 4 up to, but not including, 4.
  - text: When `high` equals `low + 1`
    note: Then there is exactly one place in it, the place `low`.
  - text: When `low` equals `high`
    correct: true
  reference_answer: The number of places is `high - low`. So the loop runs while `low < high`.
  difficulty: 1
- key: half-open-ranges-recall-2-reason
  concept: half-open-ranges
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A search uses a range that leaves out its end. With which value does `high` start for a list `items`?
  options:
  - text: '`len(items)`'
    correct: true
  - text: '`len(items) - 1`'
    note: Then the last item would be outside the range, because the end is left out.
  - text: '`len(items) + 1`'
    note: Then the place `len(items)` would be in the range, and there is no item at this place.
  reference_answer: The end is the first place that does not belong to the range. After the last item that is `len(items)`.
  difficulty: 1
- key: half-open-ranges-solve-1-rebuild
  concept: half-open-ranges
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    People wait in a line that is sorted by their number, and equal numbers can occur. A new person with the number `new` joins **behind** everybody with the same number. Return the place where they belong.

    Example: `place_behind([1, 2, 2, 5], 2)` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def place_behind(line, new):
        low, high = 0, len(line)
  - |2-
        while low < high:
            middle = (low + high) // 2
  - |2-
            if line[middle] > new:
                high = middle
  - |2-
            else:
                low = middle + 1
  - '    return low'
  decoys:
  - |2-
            if line[middle] >= new:
                high = middle
  - |2-
            else:
                low = middle
  replies:
  - piece: |2-
              if line[middle] >= new:
                  high = middle
    note: This finds the place in front of the people with the same number. `place_behind([4, 4, 4], 4)` returns `0`.
  - piece: |2-
              else:
                  low = middle
    note: With `low` 0 and `high` 1 the middle is 0, and `low` stays 0. For `place_behind([3], 5)` the loop `never
      ends`.
  reference_answer: The place is the first one with a larger number. The range leaves out its end, so `high` starts
    at the length and moves to the middle after a yes.
  difficulty: 3
- key: half-open-ranges-solve-2-transfer
  concept: half-open-ranges
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    The whole numbers in a list rise, and none comes twice. Some may be negative. Return the first place that holds its own number, or -1 if there is none.

    Example: `own_place([-3, 0, 1, 3, 7])` returns `3`.

    Type the missing parts. The range leaves out its end. From one place to the next, the number grows by at least 1, just like the place.
  code: true
  typed: true
  accept:
  - - high > low
    - low != high
    - high != low
    - not low >= high
    - not low == high
    - high - low > 0
    - (low < high)
  - - middle <= numbers[middle]
    - numbers[middle] > middle - 1
    - not numbers[middle] < middle
    - not middle > numbers[middle]
    - numbers[middle] - middle >= 0
    - (numbers[middle] >= middle)
  - - low == numbers[low]
    - numbers[low] <= low
    - not numbers[low] != low
    - numbers[low] - low == 0
    - (numbers[low] == low)
  text: |-
    def own_place(numbers):
        low, high = 0, len(numbers)
        while {{low < high}}:
            middle = (low + high) // 2
            if {{numbers[middle] >= middle}}:
                high = middle
            else:
                low = middle + 1
        if low < len(numbers) and {{numbers[low] == low}}:
            return low
        return -1
  decoys:
  - low <= high
  - numbers[middle] == middle
  - numbers[low] >= low
  replies:
  - piece: low <= high
    gap: 1
    note: When `low` and `high` are both 0, a yes changes nothing. For `own_place([0])` the loop `never ends`.
  - piece: numbers[middle] == middle
    gap: 2
    note: This can change from yes to no, and then halving fails. `own_place([0, 3])` returns `-1`, but place 0 holds
      a 0.
  - piece: numbers[low] >= low
    gap: 3
    note: The first yes may hold a number that is too large. `own_place([3])` returns `0`.
  reference_answer: Once a number has caught up with its place, it never falls behind again. So "Is the number at
    least as large as its place?" changes from no to yes only once. The first yes is the only place that can be the
    answer.
  difficulty: 5
- key: half-open-ranges-solve-3-reason
  concept: half-open-ranges
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program looks for the first number that is at least 8. It sets `high = len(numbers)`, loops while `low
    <= high`, and sets `high = middle` after a yes. What happens for the list 8, 9?
  options:
  - text: It stops with an `IndexError`
    note: That would need a middle of 2. The first look is at place 1, and it says yes.
  - text: It returns 0, the right place
    note: It gets as far as `low` 0 and `high` 0. Is the loop over then?
  - text: It reads place 0 again and again
    correct: true
  reference_answer: With `low` 0 and `high` 0, the condition `0 <= 0` is true, the middle is 0, and `high` stays 0.
    A half-open range needs `low < high`.
  difficulty: 3
- key: lower-and-upper-bound-connect-1-reason
  concept: lower-and-upper-bound
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: One program searches for exactly 30 and stops when the middle holds 30. Another one searches for the first
    item of at least 30. The sorted list holds the 30 many times. How do their results differ?
  options:
  - text: The first returns the first 30, the second the last 30
    note: Where does an exact search stop if its first middle already holds a 30?
  - text: The first returns any 30, the second the first 30
    correct: true
  - text: Both return the same 30, but the second is faster
    note: The second one never stops early, so it is not faster.
  reference_answer: An exact search stops at the first hit, wherever it is. The search for a border goes on until
    no earlier place is left.
  difficulty: 3
- key: first-true-search-connect-1-recognise
  concept: first-true-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You have a list of daily sales. Which question can be answered with the search for the first yes, if you
    first build the running totals of the list?
  options:
  - text: On which day were the sales the highest?
    note: The running totals only grow. They do not show the highest day in their middle.
  - text: Which three days in a row sold the most?
    note: That is a window of fixed size. Every window has to be looked at.
  - text: On which day did the total pass 10,000 dollars?
    correct: true
  reference_answer: Sales are never negative, so the running totals never fall. "Is the total above 10,000?" changes
    from no to yes only once.
  difficulty: 3
- key: first-true-search-distinguish-1
  concept: first-true-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The sorted list 1, 2, 2, 2, 2, 2, 3 has the places 0 to 6. One search looks for 2 and stops as soon as the middle
    holds 2. Another looks for the first number that is at least 2. The middle is (low + high) // 2.
  text: 'The first search returns place {{3}}.

    The second search returns place {{1}}.

    Asked for the first number that is at least 3, the second returns place {{6}}.'
  decoys:
  - '5'
  - '0'
  replies:
  - piece: '5'
    gap: 1
    note: The first middle is place 3, and it holds 2. The search stops there.
  - piece: '0'
    gap: 2
    note: Place 0 holds 1, which is not at least 2.
  - piece: '5'
    gap: 3
    note: Place 5 holds 2, which is not at least 3.
  reference_answer: A hit ends the exact search, wherever in the block it is. The search for the first yes remembers a hit
    and goes on to the left.
  difficulty: 3
- key: lower-and-upper-bound-distinguish-1
  concept: lower-and-upper-bound
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A sorted list has 200 whole numbers. The first place with at least 40 is 57, and the first with more than 40 is
    61. The first place with at least 60 is 120, and the first with more than 60 is 126. How many numbers are above 40 and
    below 60?
  answer: 59
  tolerance: 0
  unit: numbers
  reference_answer: 'They start at the upper bound of 40, place 61, and stop before the lower bound of 60, place 120: 120
    - 61 = 59.'
  difficulty: 3
- key: half-open-ranges-distinguish-1
  concept: half-open-ranges
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: A half-open search looks for the first number that is at least 30 in 2, 5, 9, 12, 20, 31, 40, 52. `high` is not
    part of the range. The middle is (low + high) // 2. Put the values of `low` and `high` in the order in which they appear.
    One pair never appears.
  items:
  - low is 0, high is 8
  - low is 5, high is 8
  - low is 5, high is 6
  - low is 5, high is 5
  decoys:
  - low is 5, high is 7
  replies:
  - piece: low is 5, high is 7
    note: After the yes at place 6, `high` becomes 6 itself. Setting it to 7 or to middle - 1 would be a different rule.
  reference_answer: low 0 high 8, then low 5 after a no at place 4, then high 6 after a yes at place 6, then high 5 after
    a yes at place 5. The range is then empty.
  difficulty: 3
---

## A good seat is not yet the first one {#first-true-search}
<!-- locator: Idea 1 -->
<!-- concept: first-true-search -->
<!-- level: beginner -->

Row F of a theatre has 12 seats, and a thick pillar stands near seat 1. From the first seats you see only the pillar. From some seat on, you see the stage, and from every later seat too. You want the **first good seat**, because it is closest to the door.

You sit down in the middle, on seat 6. The view is good. So the seats 7 to 12 are good as well. But seat 6 may not be the first good one. So you **remember 6** and go on to the left.

You try seat 3: only pillar. So the seats 1 and 2 are no better. The first good seat is 4, 5 or 6.

What the parts stand for:

- "Do I see the stage?" is a question with the answer **yes or no**
- along the row the answers are no, no, ..., yes, yes: they change **only once**
- you look for the **border** between no and yes, and not for one special value

A good seat does not end the search. It only becomes the best one so far.

<!-- level: intermediate -->

For each seat, a list says how much of the stage you can see, in percent. You want the first seat with at least `needed` percent.

```python
def first_seat(views, needed):
    low, high, best = 0, len(views) - 1, len(views)
    while low <= high:
        middle = (low + high) // 2
        if views[middle] >= needed:
            best = middle
            high = middle - 1
        else:
            low = middle + 1
    return best
```

Take the views 20, 45, 60, 80, 85, 90, 98 and `needed` 50:

- places 0 to 6, middle 3: 80 is enough. `best` = 3, go on to the left.
- places 0 to 2, middle 1: 45 is not enough. Go on to the right.
- places 2 to 2, middle 2: 60 is enough. `best` = 2.

The value 50 is not in the list at all, and that does not matter. The test asks "at least 50?" and never "equal to 50?".

If no seat is good, `best` keeps its first value, `len(views)`: one place after the last seat.

<!-- level: advanced -->

The method fits every question whose answer changes only once along the row. You need not have a list of numbers. `git bisect` uses it on the history of a program: old versions work, and from one version on they are broken. For 1,000 versions, about ten tests are enough.

The argument is the one for the exact search, with a new promise. All places to the left of `low` answer no. All places to the right of `high` answer yes. When the two have passed each other, the border is known, and `low` equals `best`. So `best` is not strictly needed, but it makes the code easier to read.

If the answers change more than once, the result is still a place where no is followed by yes, but not always the first one. For no, yes, no, yes, yes the search returns place 3, although place 1 says yes.

Decide what "not found" means before you write the code. `len(views)` fits well, because it is the place where a good seat would have to be added. A caller must test for it before reading the list.


## Where a block begins and ends {#lower-and-upper-bound}
<!-- locator: Idea 2 -->
<!-- concept: lower-and-upper-bound -->
<!-- level: beginner -->

The box office has a list of the free seats, from cheap to dear: 20, 20, 30, 30, 30, 45 dollars. How many seats cost exactly 30 dollars?

You need not count them one by one. Two borders are enough:

- The first seat that costs **at least** 30 is at place 2. Here the block begins.
- The first seat that costs **more than** 30 is at place 5. Here the block is over.

5 - 2 = 3, so there are three seats for 30 dollars.

Now somebody asks for seats at 25 dollars. The first seat for at least 25 is at place 2. The first seat for more than 25 is at place 2 as well. 2 - 2 = 0: there are none. And if a seat for 25 were added to the list, place 2 would be the right place for it.

What it stands for:

- "at least" gives the **lower bound**, the first place of a value
- "more than" gives the **upper bound**, the first place after the value

<!-- level: intermediate -->

Both borders come from the search for the first yes. Only the sign in the test differs:

```python
        if prices[middle] >= price:
```

for the lower bound, and

```python
        if prices[middle] > price:
```

for the upper bound. Look for 30 in 20, 20, 30, 30, 30, 45, with the places 0 to 5.

**At least 30:** the middle 2 holds 30: yes, so `best` = 2 and go left. The middle 0 holds 20: no. The middle 1 holds 20: no. The result is 2.

**More than 30:** the middle 2 holds 30: no, go right. The middle 4 holds 30: no. The middle 5 holds 45: yes, `best` = 5. The result is 5.

So the 30s are at the places 2 to 4. The last one is at `upper - 1`, and there are `upper - lower` of them.

You could also find any 30 and then walk to both ends of the block. But if a million seats cost 30 dollars, this walk takes a million steps. Two searches take about 40.

<!-- level: advanced -->

C++ calls these functions `lower_bound` and `upper_bound`. In Python they are `bisect_left` and `bisect_right` in the module `bisect`. They answer a whole family of questions about a sorted list:

- **Is x there?** Test that `i = bisect_left(a, x)` is less than `len(a)` and that `a[i] == x`. Without the first test, a value larger than all others gives an `IndexError`.
- **How many from x to y?** `bisect_right(a, y) - bisect_left(a, x)`
- **The last item smaller than x** is at `bisect_left(a, x) - 1`. If that is -1, there is none. Python would then read the last item, without an error.
- **The first item greater than x** is at `bisect_right(a, x)`.

For whole numbers, the upper bound of x is the lower bound of x + 1. For prices such as 30.50 this is not true.

The search takes O(log n). But `insort`, which also inserts the item, takes O(n), because all items behind the new one have to move.


## From 4 up to, but not including, 9 {#half-open-ranges}
<!-- locator: Idea 3 -->
<!-- concept: half-open-ranges -->
<!-- level: beginner -->

A school class books seats in a long row. The usher writes on a card: "from 4 up to, but not including, 9". This sounds clumsy, but it makes three things easy:

- **Counting.** 9 - 4 = 5 seats. No "plus one" to forget.
- **The next group.** It starts at 9, the number that is already on the card. No seat is given away twice, and none is left over.
- **An empty booking.** "From 4 up to, but not including, 4" is no seat at all.

What it stands for:

- such a range is called **half-open**: the start belongs to it, the end does not
- Python writes it as `row[4:9]` or `range(4, 9)`
- a binary search can work with it too. Then `low` is a seat that may still be tried, and `high` is the seat **behind** the last one that may be tried

<!-- level: intermediate -->

With a half-open range, the search for the first good seat needs no `best`:

```python
def first_seat(views, needed):
    low, high = 0, len(views)
    while low < high:
        middle = (low + high) // 2
        if views[middle] >= needed:
            high = middle
        else:
            low = middle + 1
    return low
```

Four things belong together:

- `high` starts at `len(views)`, because the end is not part of the range.
- The loop runs while `low < high`. If both are equal, the range is empty.
- After a yes, `high = middle`. The middle need not be tried again, so it is the new end. It may still be the answer.
- After a no, `low = middle + 1`, as before.

For the views 20, 45, 60, 80, 85, 90, 98 and `needed` 95:

- `low` 0, `high` 7: the middle 3 holds 80, no. `low` = 4
- `low` 4, `high` 7: the middle 5 holds 90, no. `low` = 6
- `low` 6, `high` 7: the middle 6 holds 98, yes. `high` = 6

Now both are 6, and 6 is the answer.

<!-- level: advanced -->

Why does `high = middle` end here, although it was a mistake in the other version? Because `middle` is rounded down, it is always smaller than `high` while `low < high`. So `high` really moves.

The danger is **mixing** the two versions:

- `low <= high` with `high = middle`: when both are equal, a yes changes nothing. The loop never ends.
- `high = middle - 1` in a half-open range: this throws away an answer. For the views 20, 60 and `needed` 50, the result is 0 and not 1.
- `high = len(views) - 1` with `low < high`: the last place is never tried. If no seat is good, the result is the last seat.

Choose one version and stay with it. Edsger Dijkstra argued for half-open ranges in 1982, with reasons like the usher's.

**Where the picture breaks down:** on the usher's card, seat 9 does not concern the class at all. In the search, `high` is only left out of the seats to **try**. It may still be the answer. And in daily life, "seats 4 to 9" mostly includes the 9.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [bisect](https://docs.python.org/3/library/bisect.html): lower and upper bound in Python, with short recipes for searching.
- [Why numbering should start at zero](https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD831.html) by Edsger W. Dijkstra, on ranges that leave out the end.
- On LeetCode: Find First and Last Position of Element in Sorted Array.
