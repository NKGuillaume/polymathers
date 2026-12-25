---
slug: fast-enough
title: Fast enough?
objectives:
- Recognise when the answers themselves can be searched
- Write a test that says yes or no for one guess
- Explain why the answers change only once, or show that they do not
concepts:
- search-on-the-answer
- feasibility-check
- monotone-answers
exercises:
- key: search-on-the-answer-do-1-reason
  concept: search-on-the-answer
  kind: check
  dimension: comprehension
  format: choice
  prompt: On another day, Kim tests two speeds. Speed 8 is enough, and speed 5 is too slow. A higher speed never takes
    longer. Which speeds can still be the lowest one that is enough?
  options:
  - text: 6, 7 or 8
    correct: true
  - text: 6 or 7
    note: Speed 8 is enough. If 6 and 7 turn out to be too slow, what is left?
  - text: 8 or a higher one
    note: Speed 8 is enough already, so no higher speed can be the lowest one.
  reference_answer: All speeds up to 5 are out, and so are all above 8. The 8 stays, because it is the best one so
    far.
  difficulty: 1
- key: search-on-the-answer-do-2-reason
  concept: search-on-the-answer
  kind: check
  dimension: application
  format: blanks
  prompt: A speed from 1 to 20 is wanted, the lowest one that is enough. The range goes from low to high, and high
    may be the answer. The middle is (low + high) // 2. After a yes, high becomes the middle. After a no, low becomes
    the middle plus 1. Finish the trace.
  text: |-
    low 1, high 20: speed {{10}} is tested. It is enough.
    low 1, high 10: speed 5 is tested. It is too slow, so low becomes {{6}}
    low 6, high 10: speed {{8}} is tested. It is enough.
    low 6, high 8: speed 7 is tested. It is too slow.
    The lowest speed that is enough is 8, after {{four}} tests.
  decoys:
  - '5'
  - '9'
  - ten
  replies:
  - piece: '5'
    gap: 2
    note: Speed 5 has been tested and is too slow, so it is out as well.
  - piece: '9'
    gap: 3
    note: (6 + 10) // 2 is not 9.
  - piece: ten
    gap: 4
    note: Count the lines in which a speed is tested.
  reference_answer: Speed 8 was tested and was enough, and 7 was too slow. So nothing between them is left.
  difficulty: 2
- key: search-on-the-answer-do-3-rebuild
  concept: search-on-the-answer
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the lowest speed, in whole parcels per hour, with which all streets are done in at most `hours` hours. Each street takes whole hours. There are at least as many hours as streets.

    Example: `slowest_speed([10, 4, 3], 4)` returns `5`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def hours_needed(streets, speed):
        return sum((parcels + speed - 1) // speed for parcels in streets)

    def slowest_speed(streets, hours):
        low, high = 1, max(streets)
        while low < high:
            middle = (low + high) // 2
  - |2-
            if hours_needed(streets, middle) <= hours:
                high = middle
  - |2-
            else:
                low = middle + 1
  - '    return low'
  decoys:
  - |2-
            if hours_needed(streets, middle) < hours:
                high = middle
  - |2-
            else:
                low = middle
  replies:
  - piece: |2-
              if hours_needed(streets, middle) < hours:
                  high = middle
    note: Exactly 2 hours are enough for a shift of 2 hours. `slowest_speed([4], 2)` returns `4`, although speed 2
      would do.
  - piece: |2-
              else:
                  low = middle
    note: With `low` 1 and `high` 2 the middle is 1, and `low` stays 1. For `slowest_speed([4], 2)` the loop `never
      ends`.
  reference_answer: A speed that is enough stays in the range as `high`. A speed that is too slow leaves it, together
    with all lower ones.
  difficulty: 3
- key: search-on-the-answer-do-4-recognise
  concept: search-on-the-answer
  kind: check
  dimension: application
  format: sort
  prompt: For which questions can you guess an answer, test it, and then leave out half of the other answers?
  groups:
    Guess and halve:
    - The smallest bus with which 90 people get to the lake in 3 trips
    - The longest shelf board that you can cut 8 times from your planks
    - The least number of minutes until a printer has printed 500 pages
    Something else:
    - The number of ways to put 5 books on a shelf
    - The most frequent word in a text
  replies:
  - piece: The smallest bus with which 90 people get to the lake in 3 trips
    note: If a bus is large enough, every larger one is too.
  - piece: The longest shelf board that you can cut 8 times from your planks
    note: If a length works, every shorter one works too.
  - piece: The least number of minutes until a printer has printed 500 pages
    note: If the time is long enough, more time is enough too.
  - piece: The number of ways to put 5 books on a shelf
    note: You cannot test a guessed number without counting the ways.
  - piece: The most frequent word in a text
    note: The words have no order in which one test says something about all later words.
  reference_answer: Look for "the smallest that is enough" or "the largest that fits". And ask whether one guess is
    easy to test.
  difficulty: 2
- key: feasibility-check-do-1-reason
  concept: feasibility-check
  kind: check
  dimension: comprehension
  format: choice
  prompt: On another day, the streets have 13, 6 and 2 parcels, and the speed is 6 parcels per hour. Each street starts
    on the full hour. How many hours does the day take?
  options:
  - text: 4 hours
    note: That is all 21 parcels at once, rounded up. But each street is rounded up by itself.
  - text: 3 hours
    note: Kim needs one hour for the first 6 parcels of the first street. How many are left there?
  - text: 5 hours
    correct: true
  reference_answer: '13 parcels take 3 hours, 6 take exactly 1, and 2 take 1 as well: 3 + 1 + 1 = 5.'
  difficulty: 1
- key: feasibility-check-do-2-reason
  concept: feasibility-check
  kind: check
  dimension: application
  format: blanks
  prompt: A film crew has 10, 12 and 5 boxes in three rooms. A cart holds 5 boxes, and it only takes boxes from one
    room at a time. Is one cart enough for all rooms in 6 trips? Finish the check.
  text: |-
    Room 1: 10 boxes, so {{2}} trips
    Room 2: 12 boxes, so {{3}} trips
    Room 3: 5 boxes, so {{1}} trip
    Together that makes 6 trips. Are 6 trips allowed? {{yes}}
  decoys:
  - '4'
  - 'no'
  - '0'
  replies:
  - piece: '4'
    gap: 2
    note: Three full carts could carry 15 boxes. That is more than 12.
  - piece: 'no'
    gap: 4
    note: The question is whether at most 6 trips are needed. Exactly 6 is allowed.
  - piece: '0'
    gap: 3
    note: Five boxes fill the cart exactly once.
  reference_answer: The last trip from room 2 carries only 2 boxes, but it is a full trip in time. Exactly 6 trips
    are not more than 6.
  difficulty: 2
- key: feasibility-check-do-3-rebuild
  concept: feasibility-check
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Count the hours that all streets take at one speed. A street that needs a part of an hour uses the whole hour.

    Example: `hours_needed([7, 3, 9], 4)` returns `6`.
  code: true
  text: |-
    def hours_needed(streets, speed):
        hours = 0
        for parcels in streets:
            hours += {{parcels // speed}}
            if {{parcels % speed > 0}}:
                hours += 1
        return hours
  decoys:
  - parcels // speed + 1
  - parcels % speed == 0
  - parcels // speed > 0
  replies:
  - piece: parcels // speed + 1
    gap: 1
    note: The hour for the rest is added in the lines below, so here it would count twice. `hours_needed([7], 4)`
      returns `3`.
  - piece: parcels % speed == 0
    gap: 2
    note: This adds an hour when nothing is left. `hours_needed([8], 4)` returns `3`.
  - piece: parcels // speed > 0
    gap: 2
    note: This asks whether there was a full hour, and not whether parcels are left. `hours_needed([8], 4)` returns
      `3`.
  reference_answer: '`//` counts the full hours and `%` the parcels that are left. If any are left, they need one
    more hour.'
  difficulty: 2
- key: feasibility-check-do-4-reason
  concept: feasibility-check
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program looks for the lowest speed that is enough. Its check for one speed rounds down instead of up.
    The search itself is right. What do you see?
  options:
  - text: It often returns a speed that is too high
    note: If the check counts too few hours, does a slow speed look better or worse than it is?
  - text: It often returns a speed that is too low
    correct: true
  - text: It stops with an error at the first wrong check
    note: The check returns a normal number. The search cannot know that it is wrong.
  reference_answer: The check forgets the last hour of a street and says "enough" too early. The search believes it,
    so the mistake must be found by testing the check alone.
  difficulty: 2
- key: monotone-answers-do-1-reason
  concept: monotone-answers
  kind: check
  dimension: comprehension
  format: choice
  prompt: A lift has to bring 20 people upstairs in at most 3 rides. A lift for 7 people is enough. What do you know
    about a lift for 10 people, without counting?
  options:
  - text: It has to be tested
    note: Could you use the larger lift in exactly the same way as the smaller one?
  - text: It is not enough
    note: With more space, can any ride carry fewer people than before?
  - text: It is enough too
    correct: true
  reference_answer: Whoever got into the small lift also gets into the large one. So the plan for 7 works for 10.
  difficulty: 1
- key: monotone-answers-do-2-reason
  concept: monotone-answers
  kind: check
  dimension: application
  format: blanks
  prompt: 'A machine fills bags. For 24 apples, look at two questions about the size of a bag. Question A: are at
    most 4 bags needed? Question B: are all bags exactly full? Finish the notes.'
  text: |-
    Size 5: the number of bags needed is {{5}}, so A says no.
    Size 6: A says yes, and B says yes.
    Size 7: A says yes. The last bag holds {{3}} apples, so B says no.
    Size 8: A says yes, and B says {{yes}}
    The question that you can answer by halving is {{A}}
  decoys:
  - B
  - '4'
  - 'no'
  replies:
  - piece: B
    gap: 4
    note: B says yes for 6, no for 7 and yes for 8. Its answers change more than once.
  - piece: '4'
    gap: 1
    note: Four bags of 5 hold only 20 apples.
  - piece: 'no'
    gap: 3
    note: Three bags of 8 hold 24 apples. Is any bag not full?
  reference_answer: From size 6 on, A always says yes. B goes from yes to no and back to yes, so one test says nothing
    about the other sizes.
  difficulty: 2
- key: monotone-answers-do-3-rebuild
  concept: monotone-answers
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Ropes are cut into pieces of the same length, in whole metres. Return the greatest length with which you get at least `pieces` pieces, or 0 if even 1 metre is too long.

    Example: `longest_piece([8, 5, 11], 5)` returns `4`.

    Here the answers go from yes to no, and the last yes is wanted.
  code: true
  text: |-
    def longest_piece(ropes, pieces):
        low, high = 0, max(ropes)
        while low < high:
            middle = {{(low + high + 1) // 2}}
            if sum(rope // middle for rope in ropes) >= pieces:
                {{low = middle}}
            else:
                {{high = middle - 1}}
        return low
  decoys:
  - (low + high) // 2
  - low = middle + 1
  - high = middle
  replies:
  - piece: (low + high) // 2
    gap: 1
    note: At some point `low` is 2 and `high` is 3. Then this middle is 2, and `low` stays 2. For `longest_piece([3],
      1)` the loop `never ends`.
  - piece: low = middle + 1
    gap: 2
    note: The middle worked, but this throws it away. `longest_piece([3], 3)` returns `2`, and that length gives only
      one piece.
  - piece: high = middle
    gap: 3
    note: A length that does not work stays in the range. For `longest_piece([3], 3)` the loop `never ends`, with
      `low` 1 and `high` 2.
  reference_answer: A length that works stays in the range as `low`. So the middle has to be rounded up, or the range
    would stop getting smaller.
  difficulty: 3
- key: monotone-answers-do-4-recognise
  concept: monotone-answers
  kind: check
  dimension: comprehension
  format: choice
  prompt: A gardener wants the smallest number of plants per row. For which rule can they find it by halving?
  options:
  - text: All plants fit into at most 6 rows
    correct: true
  - text: All rows are full, with no plant left over
    note: For 12 plants, 3 per row works, 5 does not, and 6 works again.
  - text: The number of rows is even
    note: 'For 12 plants, 3 per row gives 4 rows, 4 gives 3 rows, and 6 gives 2 rows: yes, no, yes.'
  reference_answer: More plants per row never need more rows. So once 6 rows are enough, they stay enough.
  difficulty: 3
- key: search-on-the-answer-recall-1-recognise
  concept: search-on-the-answer
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which kind of question can often be solved by searching among the answers?
  options:
  - text: The number of all ways to do something
    note: A guessed number of ways cannot be tested with a quick yes or no.
  - text: The smallest value that is still enough
    correct: true
  - text: The items that occur more than once
    note: That is a question about repeats. A set of the items already seen answers it.
  reference_answer: You guess a value, test it, and then you know something about all smaller or all larger ones.
  difficulty: 1
- key: search-on-the-answer-recall-2-reason
  concept: search-on-the-answer
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You search among the speeds from `low` to `high` for the lowest one that is enough. What must be true for
    the first value of `high`?
  options:
  - text: It is certainly too low
    note: Then the answer would lie outside the range from the start.
  - text: It is certainly enough
    correct: true
  - text: It is exactly the answer
    note: If you knew that, you would not need a search.
  reference_answer: The range must contain the answer. A generous `high` costs only a few more rounds, but a `high`
    that is too low gives a wrong result.
  difficulty: 1
- key: search-on-the-answer-solve-1-transfer
  concept: search-on-the-answer
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    You have `tiles` square tiles and want to lay the largest full square. Return how many tiles long its side is. Tiles may be left over.

    Example: `longest_side(30)` returns `5`.

    Type the missing parts. A side that works stays in the range as `low`, so the middle has to be rounded up.
  code: true
  typed: true
  accept:
  - - (high + low + 1) // 2
    - (1 + low + high) // 2
    - (low + high) // 2 + 1
    - low + (high - low + 1) // 2
    - high - (high - low) // 2
    - ((low + high + 1) // 2)
  - - middle ** 2 <= tiles
    - tiles >= middle * middle
    - tiles >= middle ** 2
    - not middle * middle > tiles
    - middle * middle < tiles + 1
    - (middle * middle <= tiles)
  - - high = -1 + middle
    - high = (middle - 1)
  text: |-
    def longest_side(tiles):
        low, high = 0, tiles
        while low < high:
            middle = {{(low + high + 1) // 2}}
            if {{middle * middle <= tiles}}:
                low = middle
            else:
                {{high = middle - 1}}
        return low
  decoys:
  - (low + high) // 2
  - middle * middle < tiles
  - high = middle
  replies:
  - piece: (low + high) // 2
    gap: 1
    note: With `low` 0 and `high` 1 this middle is 0, and `low` stays 0. For `longest_side(1)` the loop `never ends`.
  - piece: middle * middle < tiles
    gap: 2
    note: A square that uses all tiles is allowed. `longest_side(1)` returns `0`.
  - piece: high = middle
    gap: 3
    note: With `low` 1 and `high` 2 the middle is 2, which is too long, and `high` stays 2. For `longest_side(2)`
      the loop `never ends`.
  reference_answer: If a side works, every shorter one works too. So the answers go from yes to no, and the last yes
    is the result.
  difficulty: 4
- key: search-on-the-answer-solve-2-rebuild
  concept: search-on-the-answer
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You read several books, and each day you read in only one of them. This function should return the smallest
    number of pages a day with which you finish in `days` days. There are at least as many days as books. `pages_a_day([10,
    4, 3], 4)` should return `5`, but returns `4`. Find the line to fix.
  code: true
  lines:
  - 'def pages_a_day(books, days):'
  - '    low, high = 1, sum(books) // days'
  - '    while low < high:'
  - '        middle = (low + high) // 2'
  - '        needed = sum((pages + middle - 1) // middle for pages in books)'
  - |2-
            if needed <= days:
                high = middle
  - |2-
            else:
                low = middle + 1
  - '    return low'
  wrong: 1
  fix: '    low, high = 1, max(books)'
  decoys:
  - '    low, high = 0, max(books)'
  - '    low, high = 1, len(books)'
  replies:
  - piece: '    low, high = 0, max(books)'
    note: Zero pages a day is no possible answer, and the check divides by it. `pages_a_day([1], 1)` stops with a
      `ZeroDivisionError`.
  - piece: '    low, high = 1, len(books)'
    note: The number of books says nothing about the pages a day. `pages_a_day([5], 1)` returns `1`, but one page
      a day takes 5 days.
  reference_answer: The first `high` must certainly be enough. With as many pages a day as the longest book has, each
    book takes one day.
  difficulty: 3
- key: search-on-the-answer-solve-3-recognise
  concept: search-on-the-answer
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: find the smallest water tank that lasts for a whole tour, if it can be filled at known places.
    Task B: find the largest font size with which a text still fits on one page. What do the two tasks share?'
  options:
  - text: One guess is easy to test, and it rules out a whole side
    correct: true
  - text: The answer is one of the numbers given in the input
    note: The input names distances and words. Neither the tank nor the font size must be among them.
  - text: The input has to be sorted before the search begins
    note: The search runs over tank sizes and font sizes. These are in order anyway.
  reference_answer: A larger tank also lasts, and a smaller font also fits. So both tasks can be solved with a check
    and a search by halving.
  difficulty: 2
- key: feasibility-check-recall-1-reason
  concept: feasibility-check
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a search among the answers, what does the feasibility check do?
  options:
  - text: It says which guess should be tested next
    note: That is the job of the search, which takes the middle.
  - text: It says how far a guess is from the best answer
    note: A yes or no is all that the search needs.
  - text: It says for one guess whether it is good enough
    correct: true
  reference_answer: The check gets one value and answers yes or no. Because it is separate, you can test it alone.
  difficulty: 1
- key: feasibility-check-recall-2-reason
  concept: feasibility-check
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A check takes O(n) time, and there are m possible answers. How long does the whole search by halving take?
  options:
  - text: O(n log m)
    correct: true
  - text: O(n · m)
    note: That is the time if you check every possible answer.
  - text: O(n + log m)
    note: The check does not run only once. It runs again in each round.
  reference_answer: There are about log₂ m rounds, and each one runs the check over all n items.
  difficulty: 1
- key: feasibility-check-solve-1-rebuild
  concept: feasibility-check
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Jobs for a printer are done in the given order, and each day the printer runs for at most `minutes` minutes. No job is split, and no job is longer than a day. Return how many days are needed. There is at least one job.

    Example: `days_needed([30, 50, 20, 40, 10], 80)` returns `2`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def days_needed(jobs, minutes):
        days, used = 1, 0
  - '    for job in jobs:'
  - |2-
            if used + job > minutes:
                days += 1
                used = 0
  - '        used += job'
  - '    return days'
  decoys:
  - |2-
            if used + job >= minutes:
                days += 1
                used = 0
  - |2-
            if used + job > minutes:
                days += 1
  replies:
  - piece: |2-
              if used + job >= minutes:
                  days += 1
                  used = 0
    note: A job that fills the day exactly still fits. `days_needed([5], 5)` returns `2`.
  - piece: |2-
              if used + job > minutes:
                  days += 1
    note: The new day must begin with 0 used minutes. Here the old minutes are kept, and `days_needed([2, 2, 1], 3)`
      returns `3`.
  reference_answer: Fill each day as far as possible. If the next job no longer fits, a new day begins with 0 used
    minutes, and the job goes there.
  difficulty: 3
- key: feasibility-check-solve-2-transfer
  concept: feasibility-check
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Lamps stand along a straight street that goes from 0 to `length`. All lamps stand on this street, and their positions are sorted. Each lamp lights the street up to `reach` metres to both sides. Tell whether the whole street is lit.

    Example: `all_lit([2, 6, 11], 12, 3)` returns `True`.

    Type the missing parts. `lit` says how far the street is lit without a gap, seen from 0.
  code: true
  typed: true
  accept:
  - - lit < lamp - reach
    - lamp > lit + reach
    - lamp - lit > reach
    - lit + reach < lamp
    - reach < lamp - lit
    - not lamp - reach <= lit
    - (lamp - reach > lit)
  - - reach + lamp
    - (lamp + reach)
  - - length <= lit
    - not lit < length
    - not length > lit
    - (lit >= length)
  text: |-
    def all_lit(lamps, length, reach):
        lit = 0
        for lamp in lamps:
            if {{lamp - reach > lit}}:
                return False
            lit = {{lamp + reach}}
        return {{lit >= length}}
  decoys:
  - lamp > lit
  - lit + reach
  - lit > length
  replies:
  - piece: lamp > lit
    gap: 1
    note: The light of a lamp begins before the lamp itself. `all_lit([3], 5, 3)` returns `False`, although the light
      goes from 0 to 6.
  - piece: lit + reach
    gap: 2
    note: The light ends `reach` metres after the lamp, and not after the old end. `all_lit([3], 5, 3)` returns `False`.
  - piece: lit > length
    gap: 3
    note: Light that goes exactly up to the end is enough. `all_lit([3], 6, 3)` returns `False`.
  reference_answer: 'A gap begins where the light of the next lamp starts later than the light so far ends. With this
    check, you could search for the smallest reach: a larger one never makes the street darker.'
  difficulty: 4
- key: feasibility-check-solve-3-reason
  concept: feasibility-check
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A baker has orders for 25, 12 and 30 rolls. A tray holds 12 rolls, and each tray holds rolls for only one
    order. How many trays does the baker need?
  answer: 7
  tolerance: 0
  unit: trays
  reference_answer: '25 rolls need 3 trays, 12 need 1, and 30 need 3: 3 + 1 + 3 = 7. All 67 rolls together would fit
    on 6 trays, but each order is rounded up by itself.'
  difficulty: 2
- key: monotone-answers-recall-1-reason
  concept: monotone-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean that the answers of a test are monotone?
  options:
  - text: Along the row they are all the same
    note: That is allowed, but it is only a special case. There may be one border.
  - text: Along the row they change at every step
    note: Then one test would say nothing about the other values.
  - text: Along the row they change at most once
    correct: true
  reference_answer: For example no, no, yes, yes. Then one test rules out a whole side.
  difficulty: 1
- key: monotone-answers-recall-2-reason
  concept: monotone-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You search for the largest value that still fits. After a yes you set `low = middle`. Why must the middle
    be rounded up?
  options:
  - text: Otherwise the largest value is never in the range
    note: It is in the range from the start. Try `low` 3 and `high` 4 with rounding down.
  - text: Otherwise `low` may stay the same for ever
    correct: true
  - text: Otherwise the result has a decimal point
    note: '`//` always gives a whole number here. Which one, for 3 and 4?'
  reference_answer: With `low` 3 and `high` 4, rounding down gives 3. After a yes, nothing changes, and the loop never
    ends.
  difficulty: 2
- key: monotone-answers-solve-1-transfer
  concept: monotone-answers
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: |-
    Several machines make the same part. `machines` holds for each one how many minutes it takes per part. All start together. Return after how many minutes there are at least `amount` finished parts.

    Example: `minutes_until([2, 3, 6], 4)` returns `6`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def minutes_until(machines, amount):
        low, high = 1, min(machines) * amount
        while low < high:
            middle = (low + high) // 2
  - '        made = sum(middle // minutes for minutes in machines)'
  - |2-
            if made >= amount:
                high = middle
  - |2-
            else:
                low = middle + 1
  - '    return low'
  decoys:
  - '        made = sum(minutes // middle for minutes in machines)'
  - |2-
            if made > amount:
                high = middle
  replies:
  - piece: '        made = sum(minutes // middle for minutes in machines)'
    note: The time must be divided by the minutes per part, and not the other way round. `minutes_until([2, 2], 2)`
      returns `1`.
  - piece: |2-
              if made > amount:
                  high = middle
    note: Exactly the right number of parts is enough. `minutes_until([1, 1], 2)` returns `2`.
  reference_answer: With more time, no machine makes fewer parts. So "enough" stays "enough", and the shortest time
    can be found by halving. The fastest machine alone needs `min(machines) * amount` minutes, so this limit is always
    enough.
  difficulty: 4
- key: monotone-answers-solve-2-rebuild
  concept: monotone-answers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'You build stairs from blocks: 1 block for the first step, 2 for the second, 3 for the third, and so on.
    This function should return the largest number of full steps. `full_steps(3)` should return `2`, but the loop
    `never ends`. Find the line to fix.'
  code: true
  lines:
  - |-
    def full_steps(blocks):
        low, high = 0, blocks
  - '    while low < high:'
  - '        middle = (low + high) // 2'
  - '        if middle * (middle + 1) // 2 <= blocks:'
  - '            low = middle'
  - |2-
            else:
                high = middle - 1
  - '    return low'
  wrong: 2
  fix: '        middle = (low + high + 1) // 2'
  decoys:
  - '        middle = (low + high - 1) // 2'
  - '        middle = low + high // 2'
  replies:
  - piece: '        middle = (low + high - 1) // 2'
    note: This rounds down even further. With `low` 0 and `high` 1 the middle is 0. For `full_steps(1)` the loop `never
      ends`.
  - piece: '        middle = low + high // 2'
    note: 'Only `high` is halved here, so the middle can lie above `high`. For `full_steps(6)` the loop `never ends`:
      `low` is 3, `high` is 4, and the middle is 5.'
  reference_answer: After a yes, `low` becomes the middle. When `low` is 2 and `high` is 3, a middle that is rounded
    down is 2 again. Rounded up it is 3, and the range gets smaller.
  difficulty: 3
- key: monotone-answers-solve-3-reason
  concept: monotone-answers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A team wants the smallest group size from 2 to 30 with which 30 people can be split into equal groups and
    there are at most 8 groups. A developer uses a search by halving over the sizes. What is wrong?
  options:
  - text: The range from 2 to 30 is too small for a search by halving
    note: The size of the range changes only the speed. The result can be right for any range.
  - text: The check for one size takes too long
    note: One division tells you both the number of groups and the rest.
  - text: A larger size can fail after a smaller one has worked
    correct: true
  reference_answer: Size 5 works with 6 groups. Size 7 does not, because 2 people are left over. So the answers change
    more than once, and the sizes have to be tried one by one.
  difficulty: 3
- key: search-on-the-answer-connect-1-recognise
  concept: search-on-the-answer
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Program A finds the first item in a sorted list that is at least 50. Program B finds the lowest speed that
    is enough for a shift. In what do they differ?
  options:
  - text: B works out each value that A reads from the list
    correct: true
  - text: B needs a list of all speeds, just as A needs its items
    note: The speeds are simply the numbers from `low` to `high`. Nobody has to store them.
  - text: B looks for one exact value, and A looks for a border
    note: Both look for the first yes. What does each of them do with the middle?
  reference_answer: The loop is the same. A tests `items[middle] >= 50`, and B runs a check for the speed `middle`.
    In both, the answers go from no to yes once.
  difficulty: 3
- key: monotone-answers-connect-1-reason
  concept: monotone-answers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A window over a list may grow until its total is too large, and then it shrinks. This works only without
    negative numbers. What does this rule have in common with "once yes, always yes" in a search by halving?
  options:
  - text: Both make sure that the list is sorted
    note: A list for a window need not be sorted, and a search among speeds has no list.
  - text: Both tell you what holds for all further cases
    correct: true
  - text: Both make sure that there is only one answer
    note: There may be several windows of the best length. What allows you to skip the others?
  reference_answer: If a window is too heavy, every longer one from the same start is too heavy. If a speed is too
    slow, every lower one is too slow. Without such a rule, nothing may be left out untested.
  difficulty: 4
- key: search-on-the-answer-distinguish-1
  concept: search-on-the-answer
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Each task is solved by halving. What do you halve: the places of a list that you were given, or a range
    of possible answers?'
  groups:
    The places of a given list:
    - Find a price in a sorted price list
    - First name after "M" in sorted names
    A range of possible answers:
    - Least truck load to move all in 5 days
    - Least print speed to finish by noon
  replies:
  - piece: Find a price in a sorted price list
    note: The prices are there, in order. You look at the one in the middle of the list.
  - piece: First name after "M" in sorted names
    note: It is a search for a first yes, but the question is asked about items that you were given.
  - piece: Least truck load to move all in 5 days
    note: No list of loads is given. You guess a load and count the days.
  - piece: Least print speed to finish by noon
    note: You guess a speed and test whether the work is done in time.
  reference_answer: A plain binary search halves the places of a sorted list and reads an item. A search on the
    answer halves a range of numbers and tests each guess.
  difficulty: 3
- key: feasibility-check-distinguish-1
  concept: feasibility-check
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: Each street takes whole hours, and the next one starts on the full hour. The streets have 9, 9, 9 and
    2 parcels, and the speed is 4 parcels per hour. A wrong check adds all parcels first and rounds up only once.
    By how many hours is its count too low?
  answer: 2
  tolerance: 0
  unit: hours
  reference_answer: 'Street by street: 3 + 3 + 3 + 1 = 10 hours. All 29 parcels at once: 8 hours. The check loses
    2 hours, so it would accept a speed that is too low.'
  difficulty: 3
- key: monotone-answers-distinguish-1
  concept: monotone-answers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each test asks about a whole number s that is at least 1. Which tests change their answer at most once
    as s grows, so that halving is safe for every input?
  groups:
    At most one change:
    - 's per hour: are all jobs done in 8 h?'
    - 'Ropes cut to s metres: 5 pieces or more?'
    - 'Bags of s: are 4 bags enough?'
    May change more often:
    - 'Teams of s: is nobody left over?'
    - 'Bags of s: is the number of bags even?'
  replies:
  - piece: 's per hour: are all jobs done in 8 h?'
    note: A faster speed never needs more time, so a yes stays a yes.
  - piece: 'Ropes cut to s metres: 5 pieces or more?'
    note: Longer pieces never give more of them, so the answer goes from yes to no at most once.
  - piece: 'Bags of s: are 4 bags enough?'
    note: Larger bags never mean more bags, so a yes stays a yes.
  - piece: 'Teams of s: is nobody left over?'
    note: For 12 people it is yes for 4, no for 5 and yes for 6.
  - piece: 'Bags of s: is the number of bags even?'
    note: For 24 apples there are 4 bags at size 6, 3 at size 8 and 2 at size 12.
  reference_answer: Halving needs one border between yes and no. A limit such as "at most" or "at least" often gives
    one. Exact fits and even numbers can jump back and forth.
  difficulty: 3
---

## A guess is easy to test {#search-on-the-answer}
<!-- locator: Idea 1 -->
<!-- concept: search-on-the-answer -->
<!-- level: beginner -->

Kim delivers parcels by bike. Today there are three streets with 7, 3 and 9 parcels, and the shift has 5 hours. Each street starts on the full hour, because the customers were told so. Kim wants the lowest speed that is enough, in whole parcels per hour.

You cannot simply divide 19 parcels by 5 hours, because every street takes whole hours. But it is easy to **test a guess**:

- Speed 5: the streets take 2, 1 and 2 hours. That is 5 hours, so it is enough. Nobody has to try a higher speed.
- Speed 3: the streets take 3, 1 and 3 hours. That is 7 hours, too slow. So are 1 and 2.

Only 4 and 5 are left.

What the parts stand for:

- the possible **answers** 1, 2, 3, ... stand in order, like the items of a list
- "Is it enough?" is a test with yes or no
- you search for the **first yes**

The clue in a question: the **smallest** value that is still enough, or the **largest** one that still fits.

<!-- level: intermediate -->

There is no list of speeds in the program. `low` and `high` are the speeds themselves.

```python
def slowest_speed(streets, hours):
    low, high = 1, max(streets)
    while low < high:
        middle = (low + high) // 2
        if hours_needed(streets, middle) <= hours:
            high = middle
        else:
            low = middle + 1
    return low
```

`hours_needed` tests one speed. It is the topic of the next part.

The first limits need a reason. No speed is lower than 1. With the speed `max(streets)`, here 9, each street takes one hour. A higher speed cannot save anything.

- 1 to 9, middle 5: 5 hours, enough. `high` = 5
- 1 to 5, middle 3: 7 hours, too slow. `low` = 4
- 4 to 5, middle 4: 6 hours, too slow. `low` = 5

Both limits are 5 now, so the answer is 5. Three speeds were tested, not nine. If there were 1,000,000 possible speeds, 20 tests would be enough.

<!-- level: advanced -->

The cost is the number of tests times the cost of one test. For n streets and a largest street with m parcels, that is O(n log m) time and O(1) extra memory. Trying all speeds from 1 up would take O(n · m).

Two conditions make it right:

- **The answer lies between the first limits.** `high` must be a value that is certainly enough. If there are fewer hours than streets, no speed is enough. This loop would still return `max(streets)`. So test this case first.
- **The answers change only once** from no to yes. The third part of this lesson is about that.

A formula often gives a limit, but not the answer. 19 / 5 = 3.8, so no speed below 4 can work. But speed 4 takes 6 hours, because hours are lost at the end of a street. You may start with `low = 4`, but you still have to search.

The same idea finds the smallest size of a tank, the shortest time for a number of machines, or the largest piece that can be cut often enough.


## One speed, one yes or no {#feasibility-check}
<!-- locator: Idea 2 -->
<!-- concept: feasibility-check -->
<!-- level: beginner -->

Forget the search for a moment. Kim takes **one** speed, 4 parcels per hour, and asks only: is it enough for 5 hours?

Go from street to street:

- 7 parcels: four in the first hour, three in the second. The rest of the second hour is lost, because the next street starts on the full hour. That makes 2 hours.
- 3 parcels: 1 hour.
- 9 parcels: four, four and one. That makes 3 hours.

2 + 1 + 3 = 6 hours. The shift has 5, so the answer is **no**.

This is plain counting. You need no idea how to find the best speed.

What it stands for:

- the test is a function of its own, the **feasibility check**. "Feasible" means that it can be done.
- the check knows the streets, but nothing about halving
- the search knows how to halve, but nothing about streets

So you can write and test each part alone.

<!-- level: intermediate -->

```python
def hours_needed(streets, speed):
    hours = 0
    for parcels in streets:
        hours += (parcels + speed - 1) // speed
    return hours
```

The hard part is to **round up** for each street. `//` rounds down, so `speed - 1` is added first. With speed 4:

- 7 parcels: (7 + 3) // 4 = 2
- 8 parcels: (8 + 3) // 4 = 2
- 9 parcels: (9 + 3) // 4 = 3

Two mistakes look harmless. `parcels // speed` forgets the last, shorter hour: 7 parcels would take 1 hour. `parcels // speed + 1` adds an hour that nobody needs when the division has no rest: 8 parcels would take 3 hours.

A third mistake is to round only once, at the end. All 19 parcels at speed 4 give 5 hours. But street by street it is 6.

Test this function alone before you put it into the search: with a street that has no rest, with a street smaller than the speed, and with speed 1. A wrong check makes a right search return a wrong speed.

<!-- level: advanced -->

The check runs about log₂ m times, so a plain O(n) loop is good enough. It must start afresh each time. If it changes the list or keeps a total from the last guess, the next answer is wrong.

Stay with whole numbers. `math.ceil(parcels / speed)` first makes a floating point number, which holds about 16 digits. `math.ceil((2**53 + 1) / 1)` gives 9007199254740992, which is one too few. `-(-parcels // speed)` rounds up without this problem.

Sometimes the check has a decision of its own. Example: jobs in a fixed order are spread over days, with at most a given number of minutes a day. How many days are needed? Fill each day as far as possible. This **greedy** rule is right, because a job that is done today never makes a later day fuller. So no other plan can be ahead.

Look at the exact question too. "Is it enough?" is `<=`, but "Is there time to spare?" is `<`. Mixing them up moves the answer by one or more.


## Once yes, always yes {#monotone-answers}
<!-- locator: Idea 3 -->
<!-- concept: monotone-answers -->
<!-- level: beginner -->

Speed 5 is enough for the shift. Must Kim test speed 6 as well?

No. At speed 6, no street takes longer than at speed 5. So the whole day takes no longer either. **Once the answer is yes, it stays yes** for every higher speed. And if speed 3 is too slow, every lower speed is too slow as well.

This is what allows you to forget half of the speeds after one test.

It is not always like that. A cook has 12 guests and tables of one size. No seat may stay empty.

- Tables for 4: yes, three full tables.
- Tables for 5: no.
- Tables for 6: yes, two full tables.

Here a yes for 4 says nothing about 5. Halving is not allowed, and you have to try the sizes one by one.

What it stands for: answers that change only once along the row are called **monotone**. Ask for the reason before you write the search.

<!-- level: intermediate -->

For the streets 7, 3 and 9, these are the hours for the speeds 1 to 9:

19, 11, 7, 6, 5, 5, 4, 4, 3

The hours never rise. So for a shift of 5 hours the answers are no, no, no, no, yes, yes, yes, yes, yes.

The reason, and not the table, is the proof: a higher speed never makes a single street take longer. A sum of parts that never grow does not grow either.

Now look at the cook, who asks for the smallest table for 5 or more that leaves no seat empty with 12 guests. The sizes go from 5 to 12:

- middle 8: no, so go to 9 to 12
- middle 10: no, so go to 11 to 12
- middle 11: no, so go to 12

The search returns 12. But 6 is right. The "no" at 8 did not mean that all smaller sizes are a no.

There are two shapes that work: **no to yes**, when you want the smallest value that is enough, and **yes to no**, when you want the largest value that fits.

<!-- level: advanced -->

For the shape yes to no, the last yes is wanted, and the moves turn around:

```python
while low < high:
    middle = (low + high + 1) // 2
    if fits(middle):
        low = middle
    else:
        high = middle - 1
```

The middle must be rounded **up** now. With `low` 3 and `high` 4, the usual middle is 3. After a yes, `low` would stay 3 for ever.

To prove that answers are monotone, show that a plan for one value also works for the next one. A plan for speed 5 also works for a rider who could do 6: they just wait.

If the answers are real numbers, such as a length in metres, `low` and `high` never become equal in a useful way. Then run a fixed number of rounds. Each one halves the error.

**Where the picture breaks down:** a real rider gets tired, makes mistakes at high speed, or breaks a parcel. Then faster is not always better, and "once yes, always yes" is false. The search relies on the simple model in the check, and not on the street.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Binary search](https://cp-algorithms.com/num_methods/binary_search.html) on cp-algorithms, with a part on searching for the first yes and on real numbers.
- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 3, on binary search and the smallest solution that works.
- On LeetCode: Koko Eating Bananas.
