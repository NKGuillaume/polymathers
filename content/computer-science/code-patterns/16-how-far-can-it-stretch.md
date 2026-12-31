---
slug: how-far-can-it-stretch
title: How far can it stretch?
objectives:
- Find the nearest smaller item on both sides of each item
- Work out a width from two limits, and an area from the width
- Use a last bar of height 0 so that no bar is forgotten
concepts:
- nearest-smaller-bounds
- width-from-bounds
- end-sentinel
exercises:
- key: nearest-smaller-bounds-do-1-reason
  concept: nearest-smaller-bounds
  kind: check
  dimension: comprehension
  format: choice
  prompt: The houses of a street have 3, 6, 5, 7, 5 and 2 floors. A banner hangs on the first house with 5 floors
    and is as high as this house. It is stretched to both sides until a lower house stops it. How many houses does
    it cover?
  options:
  - text: 3 houses
    note: The second house with 5 floors is not lower. It does not stop the banner.
  - text: 4 houses
    correct: true
  - text: 2 houses
    note: The house with 7 floors is higher. The banner can run over it.
  reference_answer: It covers 6, 5, 7 and 5. On the left the 3 stops it, and on the right the 2.
  difficulty: 1
- key: nearest-smaller-bounds-do-2-reason
  concept: nearest-smaller-bounds
  kind: check
  dimension: application
  format: blanks
  prompt: You look for the nearest lower house to the left of each house. The heights 4, 2, 6, 5 stand at the places
    0 to 3. A stack holds places. Before each house, all houses that are not lower leave the stack. If the stack is
    empty then, the limit is -1. Finish the trace.
  text: |-
    Place 0, height 4: the limit is -1. The stack holds 0.
    Place 1, height 2: the 4 leaves, so the limit is {{-1}}
    Place 2, height 6: nothing leaves. The limit is place 1. The stack holds 1, 2.
    Place 3, height 5: the house with height {{6}} leaves, so the limit is place {{1}}
    At the end the stack holds the places {{1, 3}}
  decoys:
  - '4'
  - '2'
  - 1, 2, 3
  replies:
  - piece: '4'
    gap: 1
    note: The house with height 4 has just left. What does an empty stack give?
  - piece: '2'
    gap: 3
    note: The house at place 2 has 6 floors, and it has just left.
  - piece: 1, 2, 3
    gap: 4
    note: The house at place 2 is higher than the last one, so it has left.
  reference_answer: The heights at the places 1 and 3 are 2 and 5. They rise from bottom to top.
  difficulty: 3
- key: nearest-smaller-bounds-do-3-rebuild
  concept: nearest-smaller-bounds
  kind: check
  dimension: application
  format: order
  prompt: |-
    For each house, return the place of the nearest lower house to its left, or -1 if there is none.

    Example: `lower_on_the_left([2, 5, 4, 6, 1])` returns `[-1, 0, 0, 2, -1]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def lower_on_the_left(floors):
        limits, rising = [], []
  - '    for place, height in enumerate(floors):'
  - |2-
            while rising and floors[rising[-1]] >= height:
                rising.pop()
  - '        limits.append(rising[-1] if rising else -1)'
  - '        rising.append(place)'
  - '    return limits'
  decoys:
  - |2-
            while rising and floors[rising[-1]] > height:
                rising.pop()
  - '        limits.append(rising[-1])'
  replies:
  - piece: |2-
              while rising and floors[rising[-1]] > height:
                  rising.pop()
    note: A house of the same height stays and is taken for a lower one. `lower_on_the_left([2, 2])` returns `[-1,
      0]`.
  - piece: '        limits.append(rising[-1])'
    note: There may be no lower house. `lower_on_the_left([5])` stops with an `IndexError`.
  - piece: '        rising.append(place)'
    before: '        limits.append(rising[-1] if rising else -1)'
    note: Now each house finds itself on top of the stack. `lower_on_the_left([5])` returns `[0]`.
  reference_answer: First everything goes that is not lower. Then the top is the limit. Only after that does the new
    house join the stack.
  difficulty: 3
- key: nearest-smaller-bounds-do-4-reason
  concept: nearest-smaller-bounds
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program looks for the nearest lower house to the left. The house with 7 floors lies on the stack, and
    a house with 4 floors comes. The 7 is thrown away for good. Why can no later house need it?
  options:
  - text: All later houses must be lower than 7
    note: A house with 9 floors may come. Its limit is then not the 7. Why not?
  - text: The 4 is nearer to all of them, and lower
    correct: true
  - text: The 7 has already found its own limit
    note: It has. But it could still be a limit for others. Why is it not?
  reference_answer: If the 7 is lower than some later house, the 4 is lower than it too, and it stands nearer. So
    the 7 is never the nearest one.
  difficulty: 3
- key: width-from-bounds-do-1-reason
  concept: width-from-bounds
  kind: check
  dimension: comprehension
  format: choice
  prompt: In a row on a train, the seats 10 and 15 are taken. All seats between them are free. How many free seats
    are there side by side?
  options:
  - text: '4'
    correct: true
  - text: '5'
    note: That is 15 - 10. It counts one of the two taken seats.
  - text: '6'
    note: That counts both taken seats as well.
  reference_answer: 'The seats 11, 12, 13 and 14 are free: 15 - 10 - 1 = 4. The two limits do not belong to the stretch.'
  difficulty: 1
- key: width-from-bounds-do-2-reason
  concept: width-from-bounds
  kind: check
  dimension: application
  format: blanks
  prompt: The heights 1, 4, 3, 5, 2 stand at the places 0 to 4. The 2 at place 4 has just come. The stack holds the
    places 0, 2, 3, whose heights are 1, 3, 5. All houses higher than 2 are popped now, and their banners are measured.
    Finish the trace.
  text: |-
    The house with height 5 goes. Its limits are the places 2 and 4, so the width is {{1}}
    The area is 5 × 1 = 5.
    The house with height 3 goes. Its limits are the places {{0}} and 4, so the width is {{3}}
    The area is {{9}}
  decoys:
  - '2'
  - '6'
  - '4'
  replies:
  - piece: '2'
    gap: 3
    note: That is 4 - 2, counted from the 3 itself. Can its banner also run to the left?
  - piece: '6'
    gap: 4
    note: That is 3 × 2. The house at place 1 has 4 floors. Does it stop a banner of height 3?
  - piece: '4'
    gap: 3
    note: That is 4 - 0. One of the limits is counted.
  reference_answer: The 4 at place 1 left the stack earlier, but the banner of the 3 runs over it. That is why the
    width is 3 and not 2.
  difficulty: 2
- key: width-from-bounds-do-3-rebuild
  concept: width-from-bounds
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the area of the largest banner. The last number in `floors` is always 0, so that every banner is stopped at the end.

    Example: `largest_banner([2, 5, 4, 6, 1, 0])` returns `12`.
  code: true
  text: |-
    def largest_banner(floors):
        best, rising = 0, []
        for place, height in enumerate(floors):
            while rising and floors[rising[-1]] > height:
                top = {{rising.pop()}}
                left = {{rising[-1] if rising else -1}}
                best = max(best, floors[top] * ({{place - left - 1}}))
            rising.append(place)
        return best
  decoys:
  - rising[-1]
  - place - top
  - place - left
  replies:
  - piece: rising[-1]
    gap: 2
    note: If the stack is empty, no house to the left is lower. `largest_banner([1, 0])` stops with an `IndexError`.
  - piece: place - top
    gap: 3
    note: This counts only from the house itself to the right. `largest_banner([3, 2, 0])` returns `3`, but a banner
      of height 2 covers both houses.
  - piece: place - left
    gap: 3
    note: This counts one of the limits. `largest_banner([1, 0])` returns `2`, but one house with one floor has the
      area 1.
  reference_answer: The new house is the limit on the right. After the pop, the top of the stack is the limit on the
    left. Neither of them is covered.
  difficulty: 3
- key: width-from-bounds-do-4-reason
  concept: width-from-bounds
  kind: check
  dimension: comprehension
  format: choice
  prompt: A house is popped because a lower one comes. A developer takes the place of the popped house as the left
    end of its banner. For which street is the result too small?
  options:
  - text: 1, 3, 5
    note: Each banner begins at its own house, because the house before it is lower.
  - text: 1, 5, 1
    note: The house before the 5 is lower, so this banner does begin at its own house.
  - text: 5, 3, 1
    correct: true
  reference_answer: 'The banner of the 3 also covers the 5 to its left: 3 × 2 = 6. With the wrong left end, the 3
    has the width 1, and the best area is 5.'
  difficulty: 3
- key: end-sentinel-do-1-reason
  concept: end-sentinel
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program measures a banner only when a lower house comes. The street has 5, 1 and 3 floors, and nothing
    is added at the end. Which banners are never measured?
  options:
  - text: Those of the 1 and the 3
    correct: true
  - text: Only that of the 3
    note: The 3 comes after the 1, but it is not lower. So who stops the 1?
  - text: Those of all three houses
    note: The 1 is lower than the 5 and stops its banner.
  reference_answer: No lower house comes after the 1 or after the 3. An empty plot with 0 floors at the end would
    stop both.
  difficulty: 1
- key: end-sentinel-do-2-reason
  concept: end-sentinel
  kind: check
  dimension: application
  format: blanks
  prompt: The heights 2, 1, 6, 5 stand at the places 0 to 3. An extra house of height 0 comes at the end. A banner
    is measured when a lower house comes. Finish the trace.
  text: |-
    The 1 stops the banner of the 2, and the 5 stops the banner of the 6. Both have the width 1.
    When the street ends, the houses with these heights still wait: {{1 and 5}}
    The extra house has the place {{4}}
    It stops the banner of the 5. The left limit is place 1, so the width is {{2}}
    The area is {{10}} and this is the largest one.
  decoys:
  - 1, 6 and 5
  - '3'
  - '5'
  replies:
  - piece: 1, 6 and 5
    gap: 1
    note: The 6 was popped when the 5 came.
  - piece: '3'
    gap: 2
    note: That is the place of the last real house.
  - piece: '5'
    gap: 4
    note: That would be the width 1. The 6 beside it is high enough for this banner too.
  reference_answer: 'At last the banner of the 1 is measured too: it covers all four houses and has the area 4. Without
    the extra house, the 10 would never be found.'
  difficulty: 2
- key: end-sentinel-do-3-rebuild
  concept: end-sentinel
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the area of the largest banner that fits on neighbouring houses.

    Example: `largest_banner([2, 3, 4])` returns `6`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def largest_banner(floors):
        best, rising = 0, []
  - '    for place, height in enumerate([*floors, 0]):'
  - |2-
            while rising and floors[rising[-1]] > height:
                top = rising.pop()
  - |2-
                left = rising[-1] if rising else -1
                best = max(best, floors[top] * (place - left - 1))
  - '        rising.append(place)'
  - '    return best'
  decoys:
  - '    for place, height in enumerate(floors):'
  - |2-
                left = rising[-1] if rising else -1
                best = max(best, floors[top] * (place - top))
  replies:
  - piece: '    for place, height in enumerate(floors):'
    note: No lower house comes, so nothing is ever measured. `largest_banner([5])` returns `0`.
  - piece: |2-
                  left = rising[-1] if rising else -1
                  best = max(best, floors[top] * (place - top))
    note: This forgets the higher houses to the left. `largest_banner([3, 2])` returns `3`, but a banner of height
      2 covers both houses.
  reference_answer: 'The extra house at the end stops all banners that are still open. Each pop knows both limits:
    the new house and what lies below on the stack.'
  difficulty: 3
- key: end-sentinel-do-4-reason
  concept: end-sentinel
  kind: check
  dimension: comprehension
  format: choice
  prompt: A developer forgets the extra house of height 0 at the end. For which street does the program return 0?
  options:
  - text: 4, 1, 3
    note: The 1 stops the banner of the 4, so at least the area 4 is found.
  - text: 4, 3, 1
    note: Each house is stopped by the next one, except the last. The program finds 6.
  - text: 1, 3, 4
    correct: true
  reference_answer: If the heights rise to the end, no lower house ever comes. Nothing is popped, and `best` keeps
    its first value. The right answer is 6.
  difficulty: 2
- key: nearest-smaller-bounds-recall-1-recognise
  concept: nearest-smaller-bounds
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You start at one item of a list and go as far as you can to both sides, as long as no value is smaller than
    this item. What stops you on each side?
  options:
  - text: The nearest larger item
    note: A larger value does not break the rule.
  - text: The nearest smaller item
    correct: true
  - text: The smallest item of the list
    note: It may stand far away. Another smaller one can come first.
  reference_answer: The first smaller value on each side is the limit. If there is none, the end of the list is the
    limit.
  difficulty: 1
- key: nearest-smaller-bounds-recall-2-reason
  concept: nearest-smaller-bounds
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: One stack finds the next greater item, and another one the nearest smaller item to the left. How do the
    values lie on the second stack, from bottom to top?
  options:
  - text: They fall
    note: That is so for the next greater item. Here, everything that is not smaller than the new item is popped.
  - text: They are mixed
    note: Each new item first pops what is as large or larger. What does that leave below it?
  - text: They rise
    correct: true
  reference_answer: After the popping, only smaller values lie below the new one. So each value is greater than the
    one below it.
  difficulty: 2
- key: nearest-smaller-bounds-solve-1-rebuild
  concept: nearest-smaller-bounds
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    For each house, return the place of the nearest lower house to its right. If there is none, return the length of the list.

    Example: `lower_on_the_right([2, 5, 4, 6, 1])` returns `[4, 2, 4, 4, 5]`.

    Type the missing parts. The list is read from left to right, and a house gets its answer when it leaves the stack.
  code: true
  typed: true
  accept:
  - []
  - - height < floors[rising[-1]]
    - not floors[rising[-1]] <= height
    - not height >= floors[rising[-1]]
    - (floors[rising[-1]] > height)
  - []
  text: |-
    def lower_on_the_right(floors):
        limits = [{{len(floors)}}] * len(floors)
        rising = []
        for place, height in enumerate(floors):
            while rising and {{floors[rising[-1]] > height}}:
                limits[rising.pop()] = {{place}}
            rising.append(place)
        return limits
  decoys:
  - '-1'
  - floors[rising[-1]] >= height
  - height
  replies:
  - piece: '-1'
    gap: 1
    note: On the right side, "no limit" is the place just behind the list. `lower_on_the_right([5])` returns `[-1]`.
  - piece: floors[rising[-1]] >= height
    gap: 2
    note: A house of the same height is not lower. `lower_on_the_right([2, 2])` returns `[1, 2]`.
  - piece: height
    gap: 3
    note: The question asks for the place of the lower house. `lower_on_the_right([5, 3])` returns `[3, 2]`, which
      is its height.
  reference_answer: The new house is the first lower one for all the houses that it pops. Who is never popped keeps
    the length of the list as its limit.
  difficulty: 3
- key: nearest-smaller-bounds-solve-2-transfer
  concept: nearest-smaller-bounds
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: For each day, this function should return how many days in a row, up to and including this day, had a price
    that was not higher than the price of this day. `higher` holds days, and its top is the last day with a higher
    price. `calm_days([5, 3, 4])` should return `[1, 1, 2]`, but returns `[0, 1, 2]`. Find the line to fix.
  code: true
  lines:
  - 'def calm_days(prices):'
  - '    runs, higher = [], []'
  - '    for day, price in enumerate(prices):'
  - |2-
            while higher and prices[higher[-1]] <= price:
                higher.pop()
  - '        runs.append(day - higher[-1] if higher else 0)'
  - '        higher.append(day)'
  - '    return runs'
  wrong: 4
  fix: '        runs.append(day - higher[-1] if higher else day + 1)'
  decoys:
  - '        runs.append(day - higher[-1] if higher else day)'
  - '        runs.append(day - higher[-1] - 1 if higher else day + 1)'
  replies:
  - piece: '        runs.append(day - higher[-1] if higher else day)'
    note: The day itself counts too. `calm_days([5])` returns `[0]`.
  - piece: '        runs.append(day - higher[-1] - 1 if higher else day + 1)'
    note: Only the day with the higher price is left out, and not the present day as well. `calm_days([5, 3])` returns
      `[1, 0]`.
  reference_answer: If no earlier price was higher, the run goes back to day 0. These are `day + 1` days. It is as
    if a higher price stood at day -1.
  difficulty: 4
- key: nearest-smaller-bounds-solve-3-reason
  concept: nearest-smaller-bounds
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The values 5, 2, 3, 6, 3, 1 stand at the places 0 to 5. You take the 3 at place 4 and stretch to both sides,
    as long as no value is smaller than 3. Which places are the two limits?
  options:
  - text: 1 and 5
    correct: true
  - text: 2 and 5
    note: The value at place 2 is also a 3. It is equal and not smaller.
  - text: 3 and 5
    note: The value at place 3 is a 6. A larger value does not stop the stretch.
  reference_answer: To the left, the 6 and the 3 are large enough, and the 2 at place 1 is the limit. To the right,
    the 1 at place 5 is the limit.
  difficulty: 2
- key: width-from-bounds-recall-1-rebuild
  concept: width-from-bounds
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The two limits of a stretch are the places `left` and `right`. Neither of them belongs to the stretch. How
    many items does it have?
  options:
  - text: '`right - left`'
    note: Try the limits 3 and 5. Only place 4 lies between them.
  - text: '`right - left - 1`'
    correct: true
  - text: '`right - left + 1`'
    note: That is right if both ends belong to the stretch.
  reference_answer: The difference counts one of the limits. Without it, the items in between are left.
  difficulty: 1
- key: width-from-bounds-recall-2-reason
  concept: width-from-bounds
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A stack holds places whose heights rise. A new, lower item pops the top. Where are the two limits of the
    popped item?
  options:
  - text: The new item, and the popped item itself
    note: Higher items may lie to its left. They were popped earlier, but they still count.
  - text: The new item, and the new top of the stack
    correct: true
  - text: The new item, and the bottom of the stack
    note: The bottom is the lowest item. A nearer one may be lower than the popped item too.
  reference_answer: The new item is the first lower one on the right. What lies below the popped item is the nearest
    lower one on the left.
  difficulty: 2
- key: width-from-bounds-solve-1-transfer
  concept: width-from-bounds
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    No two days in the list `temps` are equally warm. For each day, return the length of the longest run of days around it in which no day is colder than this day.

    Example: `mild_runs([12, 15, 9, 14])` returns `[2, 1, 4, 1]`.

    Type the missing parts. At the end of the list comes an extra day that is colder than all others.
  code: true
  typed: true
  accept:
  - - waiting.pop(-1)
  - []
  - - day - 1 - before
    - day - (before + 1)
    - -before + day - 1
    - day + -before - 1
    - (day - before) - 1
    - (day - before - 1)
  text: |-
    def mild_runs(temps):
        runs, waiting = [0] * len(temps), []
        for day, temp in enumerate([*temps, float("-inf")]):
            while waiting and temps[waiting[-1]] > temp:
                coldest = {{waiting.pop()}}
                before = waiting[-1] if waiting else {{-1}}
                runs[coldest] = {{day - before - 1}}
            waiting.append(day)
        return runs
  decoys:
  - waiting[-1]
  - '0'
  - day - coldest
  replies:
  - piece: waiting[-1]
    gap: 1
    note: This reads the top but leaves it there. For `mild_runs([5])` the loop `never ends`.
  - piece: '0'
    gap: 2
    note: If no day before was colder, the limit lies just before day 0. `mild_runs([5])` returns `[0]`.
  - piece: day - coldest
    gap: 3
    note: This leaves out the warmer days before it. `mild_runs([4, 2])` returns `[1, 1]`.
  reference_answer: A day is popped by the first colder day after it. The last colder day before it lies below it
    on the stack. The run is what lies between these two days.
  difficulty: 4
- key: width-from-bounds-solve-2-reason
  concept: width-from-bounds
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Boards of equal width stand side by side. Their heights are 3, 2, 5, 6, 4 and 1. You cut a rectangle out
    of neighbouring boards, without moving them. It stands on the floor. What is the largest possible area?
  answer: 12
  tolerance: 0
  reference_answer: The boards 5, 6, 4 give 4 × 3 = 12. The 2 allows 2 × 5 = 10, and the boards 5 and 6 allow 5 ×
    2 = 10.
  difficulty: 2
- key: width-from-bounds-solve-3-transfer
  concept: width-from-bounds
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: 'A stretch of neighbours in a list gets points: its smallest value times its sum. All values are above 0.
    This function should return the highest number of points. `totals[i]` is the sum of the first `i` values. `most_points([3,
    1, 4, 5])` should return `36`, but returns `45`. Find the line to fix.'
  code: true
  lines:
  - |-
    def most_points(values):
        totals, best, rising = [0], 0, []
  - |2-
        for value in values:
            totals.append(totals[-1] + value)
  - '    for place, value in enumerate([*values, 0]):'
  - |2-
            while rising and values[rising[-1]] > value:
                lowest = values[rising.pop()]
  - '            left = rising[-1] if rising else -1'
  - '            best = max(best, lowest * (totals[place] - totals[left]))'
  - '        rising.append(place)'
  - '    return best'
  wrong: 5
  fix: '            best = max(best, lowest * (totals[place] - totals[left + 1]))'
  decoys:
  - '            best = max(best, lowest * (totals[place + 1] - totals[left + 1]))'
  - '            best = max(best, lowest * (place - left - 1))'
  replies:
  - piece: '            best = max(best, lowest * (totals[place + 1] - totals[left + 1]))'
    note: There is no total behind the last one. `most_points([2])` stops with an `IndexError`.
  - piece: '            best = max(best, lowest * (place - left - 1))'
    note: This multiplies by the number of values and not by their sum. `most_points([2, 3])` returns `4`.
  reference_answer: The stretch covers the places from `left + 1` to `place - 1`. The first `left + 1` values lie
    before it, and their sum is `totals[left + 1]`.
  difficulty: 5
- key: end-sentinel-recall-1-reason
  concept: end-sentinel
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program measures a bar when a lower bar comes. Why does it add a bar of height 0 at the end?
  options:
  - text: So that bars that still wait are measured too
    correct: true
  - text: So that the stack is never empty in the loop
    note: The stack can still be empty in the middle, and the code tests for that.
  - text: So that the first bar has a limit on its left
    note: The extra bar stands at the right end. The left side uses -1.
  reference_answer: A bar of height 0 is lower than every real bar, so it is a right limit for all that are left.
  difficulty: 1
- key: end-sentinel-recall-2-reason
  concept: end-sentinel
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can an extra bar of height 0 never change the largest area in a wrong way?
  options:
  - text: It is taken off the stack first
    note: It is pushed last and stays there. What would its area be?
  - text: It is wider than all other bars
    note: It is as wide as the others. Look at its height.
  - text: Its own area would be 0
    correct: true
  reference_answer: It only acts as a limit. It covers no place inside another rectangle, because a limit is not part
    of the width.
  difficulty: 1
- key: end-sentinel-solve-1-transfer
  concept: end-sentinel
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Ships sail in a line. A convoy is a group of neighbours, and it sails as fast as its slowest ship. Its value is this speed times the number of ships. Return the highest value of any convoy.

    Example: `best_convoy([9, 12, 10, 3])` returns `27`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - '[*speeds, 0]'
    - (*speeds, 0)
    - list(speeds) + [0]
  - - speeds[waiting.pop(-1)]
  - - (place - left - 1) * slowest
    - slowest * (place - 1 - left)
    - (place - 1 - left) * slowest
    - slowest * (place - (left + 1))
  text: |-
    def best_convoy(speeds):
        best, waiting = 0, []
        for place, speed in enumerate({{speeds + [0]}}):
            while waiting and speeds[waiting[-1]] > speed:
                slowest = {{speeds[waiting.pop()]}}
                left = waiting[-1] if waiting else -1
                best = max(best, {{slowest * (place - left - 1)}})
            waiting.append(place)
        return best
  decoys:
  - speeds
  - waiting.pop()
  - slowest * (place - left)
  replies:
  - piece: speeds
    gap: 1
    note: Then no slower ship comes, and nothing is measured. `best_convoy([5])` returns `0`.
  - piece: waiting.pop()
    gap: 2
    note: This is the place of the ship and not its speed. `best_convoy([5])` returns `0`.
  - piece: slowest * (place - left)
    gap: 3
    note: This counts one of the ships that limit the convoy. `best_convoy([5])` returns `10`.
  reference_answer: Each ship is the slowest one of its own largest convoy, which ends before the first slower ship
    on each side. The 0 at the end closes the convoys that are still open.
  difficulty: 4
- key: end-sentinel-solve-2-transfer
  concept: end-sentinel
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A hall is a grid of seats. Each row is a text: `"."` is a free seat and `"#"` a taken one. Return the number of seats in the largest free rectangle. The function `largest_banner` gives the largest rectangle under a row of heights.

    Example: `largest_free_block(["..#", "...", "#.."])` returns `4`.
  code: true
  text: |-
    def largest_banner(floors):
        best, rising = 0, []
        for place, height in enumerate([*floors, 0]):
            while rising and floors[rising[-1]] > height:
                top = rising.pop()
                left = rising[-1] if rising else -1
                best = max(best, floors[top] * (place - left - 1))
            rising.append(place)
        return best

    def largest_free_block(rows):
        heights, best = [0] * len(rows[0]), 0
        for row in rows:
            for c, seat in enumerate(row):
                heights[c] = {{heights[c] + 1}} if seat == "." else {{0}}
            best = max(best, {{largest_banner(heights)}})
        return best
  decoys:
  - '1'
  - heights[c]
  - sum(heights)
  replies:
  - piece: '1'
    gap: 1
    note: This forgets the free seats in the rows before. `largest_free_block([".", "."])` returns `1`.
  - piece: heights[c]
    gap: 2
    note: A taken seat ends the column, but here the old height stays. `largest_free_block([".", "#", "."])` returns
      `2`.
  - piece: sum(heights)
    gap: 3
    note: This also adds seats that are not side by side. `largest_free_block([".#."])` returns `2`.
  reference_answer: '`heights[c]` counts how many free seats lie one behind the other in column `c`, up to this row.
    So each row is a street of its own, and the largest banner over all rows is the answer.'
  difficulty: 5
- key: end-sentinel-solve-3-reason
  concept: end-sentinel
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A function gets the list `heights`, runs `heights.append(0)` at its start, and returns the right area. The
    program then calls it a second time with the same list and prints the list. What is the problem?
  options:
  - text: The list of the caller now has two extra zeros
    correct: true
  - text: The second call returns an area that is too large
    note: Extra bars of height 0 have the area 0. The result stays right. What has happened to the list?
  - text: The second call stops with an error at the first 0
    note: A bar of height 0 is no problem for the loop.
  reference_answer: '`append` changes the list itself, and the caller sees that. `[*heights, 0]` makes a new list
    and leaves the old one alone.'
  difficulty: 3
- key: end-sentinel-solve-4-recognise
  concept: end-sentinel
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program reads a sorted list of names and counts how many equal names stand side by side. It writes a count
    down only when a different name comes. What does it have in common with a program that measures a bar only when
    a lower bar comes?
  options:
  - text: Without a stack for the open items, the counts come out wrong
    note: For the names, one counter is enough. Only one group is open at a time.
  - text: Without a sorted list, neither of the two programs can work
    note: The bars must not be sorted, because their order is what the question is about.
  - text: Without an extra item at the end, the last result is lost
    correct: true
  reference_answer: In both programs, something new must come before a result is written down. At the end nothing
    new comes, so you add an item that differs from all others, or you repeat the step after the loop.
  difficulty: 3
- key: nearest-smaller-bounds-connect-1-recognise
  concept: nearest-smaller-bounds
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Task A: choose two walls so that the most water stands between them. The walls in between do not matter.
    Task B: find the largest rectangle that fits on neighbouring bars. Why do two pointers from both ends work for
    A, but not for B?'
  options:
  - text: In B, the bars would have to be sorted first
    note: Sorting would destroy the picture. In A the walls are not sorted either.
  - text: In B, each bar in between can limit the height
    correct: true
  - text: In B, the width between two ends is not known
    note: The width is known in both tasks. What decides about the height?
  reference_answer: In A only the two ends count, so the lower one can be given up. In B a low bar in the middle decides,
    and the pointers do not see it. The stack keeps the nearest lower bar for each one.
  difficulty: 4
- key: width-from-bounds-connect-1-reason
  concept: width-from-bounds
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In a sliding window, `start` and `end` are both inside, and it holds `end - start + 1` items. With two limits
    from a stack, the width is `right - left - 1`. Why do the two formulas differ?
  options:
  - text: The places on a stack are counted from 1
    note: Both programs count places from 0.
  - text: The stack has already thrown away two items
    note: Items that were popped still count, if they lie between the limits.
  - text: The limits from the stack lie outside the stretch
    correct: true
  reference_answer: 'Both ends inside: one more than the difference. Both ends outside: one less. It helps to test
    each formula with a stretch of one item.'
  difficulty: 2
- key: nearest-smaller-bounds-distinguish-1
  concept: nearest-smaller-bounds
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The houses at the places 0 to 4 have 1, 5, 3, 8 and 6 floors. A banner hangs on the house at place 4 and is as high
    as that house. Look to its left.
  text: 'The nearest lower house is at place {{2}}.

    The lowest house is at place {{0}}.

    The banner reaches from place {{3}} to place 4.'
  decoys:
  - '1'
  replies:
  - piece: '3'
    gap: 1
    note: Place 3 has 8 floors, which is higher than 6.
  - piece: '2'
    gap: 2
    note: Place 2 has 3 floors. The house at place 0 has only 1.
  - piece: '1'
    gap: 3
    note: Place 2 has 3 floors, so the banner stops in front of it. It cannot reach place 1.
  reference_answer: The banner is stopped by the first lower house, not by the lowest one. A house further away never matters.
  difficulty: 3
- key: width-from-bounds-distinguish-1
  concept: width-from-bounds
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: The houses have 9, 6, 8, 5 and 1 floors. A colleague measures each popped house with the width `place - top`, where
    `place` is the house that popped it. The extra house of height 0 comes at the end. What is the largest area this program
    finds?
  answer: 12
  tolerance: 0
  unit: ''
  reference_answer: '`place - top` leaves out everything to the left of the house. The 6 gets width 2 and area 12, which is
    the largest it finds. The right answer is 5 × 4 = 20: the banner of the 5 covers 9, 6, 8 and 5.'
  difficulty: 3
- key: end-sentinel-distinguish-1
  concept: end-sentinel
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A stack handles an item when a smaller one comes, and pops with `>`. At the end of the list an extra 0 is added.
    For which list does an item still wait after that?
  options:
  - text: 3, 1, 2
    note: All three are above 0, so the extra 0 pops whatever still waits.
  - text: 4, 4, 4
    note: Equal items do not pop each other, but each 4 is larger than 0. The extra 0 pops all of them.
  - text: 5, -1, 4
    correct: true
  reference_answer: The extra item must be smaller than every value in the list. The -1 is below 0 and stays. With negative
    values, use `float("-inf")`.
  difficulty: 3
---

## Two lower houses are the limits {#nearest-smaller-bounds}
<!-- locator: Idea 1 -->
<!-- concept: nearest-smaller-bounds -->
<!-- level: beginner -->

In a street, houses stand wall to wall. All are equally wide, but they have different heights: 2, 5, 4, 6 and 1 floors.

You hang a banner on the front of the house with 4 floors. The banner is as high as this house. Now you stretch it to both sides.

- To the left stands a house with 5 floors. It is high enough, so the banner goes on.
- Next comes the house with 2 floors. It is too low. The banner stops in front of it.
- To the right stands a house with 6 floors. The banner goes on.
- Next comes the house with 1 floor. The banner stops.

So the banner covers three houses: 5, 4 and 6. Higher houses never stop it. On each side, the **first lower house** does.

What the parts stand for:

- the floors in a row are a **list**
- the two houses that stop the banner are the **nearest smaller items**, one to the left and one to the right
- if no house is lower, the end of the street is the limit

<!-- level: intermediate -->

To stretch each banner step by step can take many steps. A stack finds the limits faster, as it did for the next taller guest. The street keeps the heights 2, 5, 4, 6, 1, at the places 0 to 4.

```python
def lower_on_the_left(floors):
    limits, rising = [], []
    for place, height in enumerate(floors):
        while rising and floors[rising[-1]] >= height:
            rising.pop()
        limits.append(rising[-1] if rising else -1)
        rising.append(place)
    return limits
```

- Place 0, height 2: the stack is empty. The limit is -1.
- Place 1, height 5: the 2 is on top. The limit is place 0.
- Place 2, height 4: the 5 goes. The limit is place 0.
- Place 3, height 6: the 4 is on top. The limit is place 2.
- Place 4, height 1: everything goes. The limit is -1.

Here the answer is what is on top **after** the popping. The number -1 stands for a place just before the street.

For the other side, read the list from right to left. The number for "no limit" is then `len(floors)`, a place just behind the street.

<!-- level: advanced -->

Why may a house be popped for good? Say a new house is not higher than the one on top. For every later house, the new one is **nearer** and also at least as low. So whenever the old one could be the limit, the new one is a better answer. The old one is never needed again.

What is left on the stack rises from bottom to top. The top is the nearest lower house for the new one, because everything between them was popped for being at least as high.

Two passes give both limits in O(n) time and O(n) memory.

One pass is enough. If a house is popped by a **lower** one, that house is its limit on the right. And the house below it on the stack is its limit on the left. Both limits are known at the moment of the pop. The next idea uses this.

Equal heights need care. A banner may run over a house of the same height, so only a strictly lower house is a limit. That is why this code pops with `>=`.


## From two limits to a width {#width-from-bounds}
<!-- locator: Idea 2 -->
<!-- concept: width-from-bounds -->
<!-- level: beginner -->

The houses along the street have numbers: 1, 2, 3 and so on. A banner is stopped by house 3 on the left and by house 8 on the right. Both are too low, so the banner covers neither of them.

It covers the houses 4, 5, 6 and 7. That makes four.

If you only subtract, you get 8 - 3 = 5. That is one too many, because one of the two limits is counted. So take away one more: 8 - 3 - 1 = 4.

Now you know how large the banner is. If it is 6 floors high and covers 4 houses, its size is 6 × 4 = 24.

What it stands for:

- the two limits are **places** in the list, and they do not belong to the stretch
- the **width** is right limit - left limit - 1
- the **area** is height × width

The house that gives the banner its height may stand anywhere between the limits. Its own number is not in the calculation.

<!-- level: intermediate -->

The street from the start of this lesson has the heights 2, 5, 4, 6, 1. Now the banners are measured in the same pass that finds their limits. A banner is finished when a **lower** house comes:

```python
while rising and floors[rising[-1]] > height:
    top = rising.pop()
    left = rising[-1] if rising else -1
    width = place - left - 1
    best = max(best, floors[top] * width)
```

The right limit is `place`, the house that has just come. The left limit is what is on top after the pop.

When the 1 comes at place 4, the stack holds the places 0, 2, 3:

- 6 goes. Left limit 2, width 4 - 2 - 1 = 1, area 6.
- 4 goes. Left limit 0, width 4 - 0 - 1 = 3, area **12**.
- 2 goes. Left limit -1, width 4 - (-1) - 1 = 4, area 8.

The 4 stands at place 2, but its banner begins at place 1. The 5 there was popped earlier. So `place - top` would be wrong: it gives 2 and forgets the houses to the left.

<!-- level: advanced -->

Why is it enough to measure one banner for each house? Take the largest rectangle that fits. Its roof touches the roof of the lowest house under it, or it could be higher. And it cannot be made wider. So it is exactly the banner of this lowest house. There are n candidates, and not one for each of the n(n + 1)/2 stretches.

Between the left limit and `top`, every house was popped by a house that is lower than itself. So all of them are at least as high as `top`, and the banner may run over them.

With `>` in the loop, equal houses lie on the stack together. For the upper one, the left limit is then an equal house, and its width comes out **too small**. This does no harm. The lowest one of the equal houses on the stack is popped last, and it gets the full width. The maximum is right, but do not use the single widths of the others.

If the houses had different widths, you would need running totals of the widths in place of the places.


## An empty plot at the end {#end-sentinel}
<!-- locator: Idea 3 -->
<!-- concept: end-sentinel -->
<!-- level: beginner -->

A new street has houses with 2, 3 and 4 floors. You walk along it and wait for a lower house, because only a lower house stops a banner. None comes. You reach the end of the street, and you have not measured **a single banner**. All three are still open.

There is a simple trick. Imagine an empty plot behind the last house: a house with **0 floors**. It is lower than every real house, so it stops every open banner:

- the banner of the 4 covers 1 house: 4
- the banner of the 3 covers 2 houses: 6
- the banner of the 2 covers 3 houses: 6

The plot has no banner of its own, so it changes no result. It only makes sure that everybody gets their turn.

What it stands for: an extra item at the end that makes the normal rule finish the work is called a **sentinel**. Here it is a last bar of height 0.

<!-- level: intermediate -->

The empty plot is added in the loop, so the list of the caller stays as it is:

```python
def largest_banner(floors):
    best, rising = 0, []
    for place, height in enumerate([*floors, 0]):
        while rising and floors[rising[-1]] > height:
            top = rising.pop()
            left = rising[-1] if rising else -1
            best = max(best, floors[top] * (place - left - 1))
        rising.append(place)
    return best
```

For the floors 2, 3, 4, nothing is popped until the plot comes at place 3:

- 4 goes: left limit 1, width 3 - 1 - 1 = 1, area 4
- 3 goes: left limit 0, width 3 - 0 - 1 = 2, area 6
- 2 goes: left limit -1, width 3 - (-1) - 1 = 3, area 6

The result is 6. Without the plot, it would be 0.

You could also write a second loop after the first one that empties the stack. It is correct, but the same lines then stand in two places, and a later change can miss one of them.

`floors.append(0)` would work too, but it changes the list of the caller.

<!-- level: advanced -->

A sentinel must be lower than every value that has to be popped. With heights of at least 0, the number 0 is enough. Real houses with 0 floors are not popped by it, but their area is 0 anyway. If values can be negative, use `float("-inf")`.

A second sentinel removes the test for an empty stack. Start with `rising = [-1]` and let the list end with the 0. In Python, `floors[-1]` is the last item, so the bottom of the stack has height 0 and is never popped. This is short, but it depends on a detail of Python: in many other languages, the index -1 is an error.

Each place is pushed once and popped at most once: O(n) time and O(n) memory. `[*floors, 0]` makes a copy, which is O(n) too.

**Where the picture breaks down:** in a real street, a banner hangs or it does not. In the program, all banners are open at the same time, and each is measured only when it is stopped. And real houses differ in width, while here each one counts as 1.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, on nearest smaller elements.
- [Nearest smaller values](https://cses.fi/problemset/task/1645) in the CSES Problem Set, to practise the first idea.
- On LeetCode: Largest Rectangle in Histogram.
