---
slug: the-moving-frame
title: The moving frame
objectives:
- Recognise questions about a fixed number of neighbours
- Update the total of a window with one cell that comes and one that goes
- Get the first window, the last window and the odd sizes right
concepts:
- fixed-size-window
- add-one-drop-one
- window-edges
exercises:
- key: fixed-size-window-do-1-recognise
  concept: fixed-size-window
  kind: check
  dimension: comprehension
  format: choice
  prompt: A baker has a list with the number of loaves sold on each of 30 days. They want to know in which four days
    in a row they sold the most. How can they find out without missing a group?
  options:
  - text: Look at days 1 to 4, then 2 to 5, then 3 to 6, and so on
    correct: true
  - text: Look at days 1 to 4, then 5 to 8, then 9 to 12, and so on
    note: The days 3 to 6 are four days in a row too, and they are never looked at together.
  - text: Pick the four days on which the most loaves were sold
    note: Those days may be the 2nd, the 9th, the 17th and the 30th. Are they in a row?
  reference_answer: A frame for four days moves by one day each time. So every group of four neighbours comes up once.
  difficulty: 1
- key: fixed-size-window-do-2-reason
  concept: fixed-size-window
  kind: check
  dimension: application
  format: blanks
  prompt: The cells 4, 7, 1, 9, 2, 6 stand at the places 0 to 5. A frame shows four neighbours. Finish the list of
    all its totals.
  text: |-
    Start at place 0: the frame shows 4, 7, 1, 9. The total is {{21}}.
    Start at place 1: the frame shows {{7, 1, 9, 2}}. The total is 19.
    Start at place {{2}}: this is the last frame. The total is {{18}}.
  decoys:
  - '5'
  - 7, 1, 9
  - '17'
  replies:
  - piece: '5'
    gap: 3
    note: Place 5 is the last cell. A frame that starts there would show one cell and three empty spaces.
  - piece: 7, 1, 9
    gap: 2
    note: These are three cells. The frame never changes its size.
  - piece: '17'
    gap: 4
    note: That is 9 + 2 + 6, only three cells. Which cell is still in the frame?
  reference_answer: Six cells and a frame of four give 6 - 4 + 1 = 3 windows. They start at the places 0, 1 and 2.
  difficulty: 2
- key: fixed-size-window-do-3-rebuild
  concept: fixed-size-window
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the total of every window of `size` neighbours, from left to right. If the list is shorter than the window, return an empty list. `size` is at least 1.

    Example: `window_totals([5, 2, 8, 3, 6], 3)` returns `[15, 13, 17]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def window_totals(cells, size):
        totals = []
  - '    for start in range(len(cells) - size + 1):'
  - '        window = cells[start:start + size]'
  - '        totals.append(sum(window))'
  - '    return totals'
  decoys:
  - '    for start in range(len(cells) - size):'
  - '        window = cells[start:size]'
  replies:
  - piece: '    for start in range(len(cells) - size):'
    note: '`range` stops before its limit, so the last window is missing. `window_totals([4, 9], 2)` returns `[]`,
      but the window 4, 9 has the total 13.'
  - piece: '        window = cells[start:size]'
    note: The window now ends at the same place each time and gets shorter. `window_totals([5, 2, 8], 2)` returns
      `[7, 2]`. The second total should be 2 + 8.
  reference_answer: The last window starts at `len(cells) - size`, and `range` needs a limit that is one higher. The
    slice begins at `start` and ends before `start + size`.
  difficulty: 2
- key: fixed-size-window-do-4-recognise
  concept: fixed-size-window
  kind: check
  dimension: comprehension
  format: choice
  prompt: Which question calls for a frame of fixed size that slides over a list?
  options:
  - text: Which seven days of the year were the warmest?
    note: These days may lie months apart. Sorting the days by temperature answers it.
  - text: Which was the longest run of days above 20 degrees?
    note: Here the days are in a row, but nobody knows how many there are.
  - text: Which seven days in a row were the warmest?
    correct: true
  reference_answer: 'Look for both clues: neighbours, and a number of items that is given from the start.'
  difficulty: 2
- key: add-one-drop-one-do-1-reason
  concept: add-one-drop-one
  kind: check
  dimension: comprehension
  format: choice
  prompt: A frame shows six cells of a column. Their total is 40. You slide the frame down by one cell. The cell that
    disappears holds 7, and the new cell holds 9. What is the new total?
  options:
  - text: 42, because only these two cells have changed
    correct: true
  - text: 49, because the 9 has come in
    note: One cell came in, but the 7 is not in the frame any more.
  - text: Nobody can say without the other five cells
    note: Those five cells are the same as before. Are they part of the 40?
  reference_answer: 40 - 7 + 9 = 42. The five cells in the middle stay, and so does their share of the total.
  difficulty: 1
- key: add-one-drop-one-do-2-reason
  concept: add-one-drop-one
  kind: check
  dimension: application
  format: blanks
  prompt: The cells 4, 1, 6, 5, 2 stand at the places 0 to 4. The frame shows three cells, and its total is updated
    at each move. Finish the trace.
  text: |-
    First frame, places 0 to 2: 4 + 1 + 6 = 11.
    First move: 5 comes in and {{4}} goes out. The total is {{12}}.
    Second move: {{2}} comes in and {{1}} goes out. The total is {{13}}.
  decoys:
  - '16'
  - '6'
  - '14'
  replies:
  - piece: '16'
    gap: 2
    note: That is 11 + 5. Which cell is no longer in the frame?
  - piece: '6'
    gap: 4
    note: The 6 is the last cell of the first frame. The oldest cell goes first.
  - piece: '14'
    gap: 5
    note: That is 12 + 2. One cell has gone out as well.
  reference_answer: After the first frame, each total needs one addition and one subtraction. The best of the three
    totals is 13.
  difficulty: 2
- key: add-one-drop-one-do-3-rebuild
  concept: add-one-drop-one
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the largest total of `size` neighbours. `size` is at least 1 and never larger than the list. After the first window, the total must be updated and not added up again.

    Example: `best_total([5, 2, 8, 3, 6], 3)` returns `17`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def best_total(cells, size):
        total = sum(cells[:size])
        best = total
  - '    for end in range(size, len(cells)):'
  - |2-
            total += cells[end]
            total -= cells[end - size]
  - '        best = max(best, total)'
  - '    return best'
  decoys:
  - |2-
            total += cells[end]
            total -= cells[end - size + 1]
  - '    for end in range(len(cells)):'
  replies:
  - piece: |2-
              total += cells[end]
              total -= cells[end - size + 1]
    note: This drops the first cell of the new window, which should stay. `best_total([1, 2, 3], 2)` returns `4`,
      but 2 + 3 is 5.
  - piece: '    for end in range(len(cells)):'
    note: The cells of the first window come in a second time. `best_total([5, 1, 1], 2)` returns `10`, but the best
      window is 5 + 1.
  reference_answer: The window before the move covers the places from `end - size` to `end - 1`. The cell at `end`
    comes in, and the one at `end - size` goes out.
  difficulty: 3
- key: add-one-drop-one-do-4-reason
  concept: add-one-drop-one
  kind: check
  dimension: comprehension
  format: choice
  prompt: For each window of 50 cells you want the largest number in it. A developer keeps only one note, `largest`,
    and updates it with each cell that comes in or goes out. When does this get into trouble?
  options:
  - text: When a number comes in that is larger still
    note: Then the note takes over the new number. One comparison is enough.
  - text: When a small number goes out of the window
    note: Then the largest number is still in the window, and the note stays right.
  - text: When the largest number itself goes out
    correct: true
  reference_answer: The note does not say which number was second. A sum can be undone by subtracting, but a maximum
    cannot be undone.
  difficulty: 3
- key: window-edges-do-1-reason
  concept: window-edges
  kind: check
  dimension: comprehension
  format: choice
  prompt: A page has 12 lines, numbered 1 to 12. A card with a hole shows five lines at a time. You slide it down
    line by line. At which line does the hole begin when it stands as low as it can?
  options:
  - text: At line 7
    note: Then the hole shows the lines 7 to 11. There is room for one more move.
  - text: At line 8
    correct: true
  - text: At line 12
    note: Then the hole shows line 12 and four empty spaces below the text.
  reference_answer: The lines 8, 9, 10, 11 and 12 are the last five. 12 - 5 + 1 = 8.
  difficulty: 1
- key: window-edges-do-2-reason
  concept: window-edges
  kind: check
  dimension: application
  format: blanks
  prompt: The cells 3, 8, 1, 6 come into a frame for two cells, one after another. The frame starts empty. A total
    is written down only when the frame is full. Finish the trace.
  text: |-
    3 comes in: the running total is 3. Then {{nothing is written}}.
    8 comes in: the running total is {{11}}. Write it.
    1 comes in and 3 goes out: the total is {{9}}. Write it.
    6 comes in and {{8}} goes out: the total is {{7}}. Write it.
  decoys:
  - 3 is written
  - '12'
  - '1'
  replies:
  - piece: 3 is written
    gap: 1
    note: The frame has room for two cells and holds one so far. This is no group of two.
  - piece: '12'
    gap: 3
    note: That is 11 + 1. The frame would hold three cells.
  - piece: '1'
    gap: 4
    note: The 1 came in just before the 6. The older cell goes out first.
  reference_answer: The frame is full from the second cell on, but the first cell leaves only when the third one comes.
    Four cells give three totals.
  difficulty: 2
- key: window-edges-do-3-rebuild
  concept: window-edges
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the total of every window of `size` neighbours. This version has one loop, and the window fills up as it starts. If the list is shorter than the window, return an empty list. `size` is at least 1.

    Example: `window_totals([5, 2, 8, 3], 3)` returns `[15, 13]`.
  code: true
  text: |-
    def window_totals(cells, size):
        totals = []
        total = 0
        for end in range(len(cells)):
            total += cells[end]
            if {{end >= size}}:
                total -= cells[{{end - size}}]
            if {{end >= size - 1}}:
                totals.append(total)
        return totals
  decoys:
  - end > size
  - end - size + 1
  replies:
  - piece: end > size
    gap: 1
    note: At place 3 a fourth cell comes in, and nothing leaves. `window_totals([5, 2, 8, 3], 3)` returns `[15, 18]`.
  - piece: end - size + 1
    gap: 2
    note: At place 3 this drops the 2, but the 5 is the oldest cell. `window_totals([5, 2, 8, 3], 3)` returns `[15,
      16]`.
  - piece: end > size
    gap: 3
    note: This writes the first total too late. `window_totals([5, 2, 8, 3], 3)` returns `[]`.
  reference_answer: With size 3, the window is full for the first time at place 2, which is `size - 1`. The first
    cell goes out at place 3, which is `size`.
  difficulty: 3
- key: window-edges-do-4-reason
  concept: window-edges
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program adds up the first window and then runs `for end in range(size, len(cells))` for the moves. One
    day the window is exactly as long as the list. What happens?
  options:
  - text: The program stops, because `cells[size]` does not exist
    note: It would, if the loop read this cell. But the range from `size` to `size` is empty.
  - text: The loop runs once and drops the first cell again
    note: How many numbers are in `range(4, 4)`?
  - text: The loop does nothing, and the first total is the answer
    correct: true
  reference_answer: One window means zero moves. A list of n items with a window of size n has n - n + 1 = 1 window.
  difficulty: 3
- key: fixed-size-window-recall-1-reason
  concept: fixed-size-window
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: All windows of a list have the same size. You want the one with the largest average. Why is it enough to
    compare the totals?
  options:
  - text: Each total is divided by the same number
    correct: true
  - text: The average is always smaller than the total
    note: That may be true, but it does not say which window comes first.
  - text: Total and average are the same for a window
    note: They are equal only for a window of one cell.
  reference_answer: Dividing by the same positive number does not change the order. So divide only the best total,
    at the end.
  difficulty: 1
- key: fixed-size-window-recall-2-rebuild
  concept: fixed-size-window
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A window begins at place `start` and holds `size` items. At which place is its last item?
  options:
  - text: '`start + size`'
    note: This is the first place behind the window. Try it with `start` 0 and `size` 1.
  - text: '`start + size - 1`'
    correct: true
  - text: '`size - 1`'
    note: That is right only for the window that begins at place 0.
  reference_answer: The window covers `size` places, and the first of them is `start` itself. A slice uses `start
    + size` as its end because it stops before this place.
  difficulty: 1
- key: fixed-size-window-solve-1-transfer
  concept: fixed-size-window
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A museum counts its visitors every hour. Count the periods of `hours` hours in a row in which the average was at least `goal` visitors per hour. `hours` is at least 1.

    Example: `busy_periods([3, 9, 6, 2, 7], 2, 6)` returns `2`.

    Type the missing parts. Work without a division.
  code: true
  typed: true
  accept:
  - - len(visitors) + 1 - hours
    - 1 + len(visitors) - hours
    - len(visitors) - (hours - 1)
    - 1 - hours + len(visitors)
    - -hours + len(visitors) + 1
    - (len(visitors) - hours) + 1
  - - start:hours + start
    - start:(start + hours)
    - start:(hours + start)
  - - hours * goal
    - goal * len(period)
    - len(period) * goal
    - (goal * hours)
    - (hours * goal)
  text: |-
    def busy_periods(visitors, hours, goal):
        count = 0
        for start in range({{len(visitors) - hours + 1}}):
            period = visitors[{{start:start + hours}}]
            if sum(period) >= {{goal * hours}}:
                count += 1
        return count
  decoys:
  - len(visitors) - hours
  - start:hours
  - goal
  replies:
  - piece: len(visitors) - hours
    gap: 1
    note: The last period is never tested. `busy_periods([8, 4], 2, 5)` returns `0`, but 8 and 4 have the average
      6.
  - piece: start:hours
    gap: 2
    note: From the second period on, the slice is too short. `busy_periods([1, 9, 9], 2, 6)` returns `0`, but 9 and
      9 have the average 9.
  - piece: goal
    gap: 3
    note: This compares a total of several hours with the goal for one hour. `busy_periods([1, 9, 9], 2, 6)` returns
      `2`, but 1 and 9 have the average 5.
  reference_answer: Each period has the same length. An average of at least `goal` over `hours` hours means a total
    of at least `goal * hours`.
  difficulty: 3
- key: fixed-size-window-solve-2-rebuild
  concept: fixed-size-window
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should say whether there were `days` days in a row that were all colder than `limit`. `cold_spell([4,
    6, 1], 2, 5)` should return `False`, but returns `True`. Find the line to fix.
  code: true
  lines:
  - 'def cold_spell(temps, days, limit):'
  - '    for start in range(len(temps)):'
  - '        if max(temps[start:start + days]) < limit:'
  - '            return True'
  - '    return False'
  wrong: 1
  fix: '    for start in range(len(temps) - days + 1):'
  decoys:
  - '    for start in range(len(temps) - days):'
  - '    for start in range(days):'
  replies:
  - piece: '    for start in range(len(temps) - days):'
    note: Now the last full window is missing. `cold_spell([6, 4, 1], 2, 5)` returns `False`, but the days with 4
      and 1 are both cold.
  - piece: '    for start in range(days):'
    note: '`days` is the size of the window, not the number of windows. `cold_spell([6, 6, 4, 1], 2, 5)` returns `False`,
      but the last two days are cold.'
  reference_answer: The last slices were too short. A slice that reaches past the end gives fewer items and no error,
    so one cold day at the end looked like a full window.
  difficulty: 3
- key: fixed-size-window-solve-3-reason
  concept: fixed-size-window
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list has 30 entries. A window of 7 neighbours slides over it, one place at a time. How many different
    windows are there?
  answer: 24
  tolerance: 0
  unit: windows
  reference_answer: 30 - 7 + 1 = 24. The first window starts at place 0 and the last one at place 23.
  difficulty: 2
- key: fixed-size-window-solve-4-recognise
  concept: fixed-size-window
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: find the five neighbouring houses in a street with the most children. Task B: find out whether
    a text has eight characters in a row without a vowel. What do the two tasks share?'
  options:
  - text: In both tasks, numbers have to be added up
    note: Task B adds nothing up. It asks about letters.
  - text: Every candidate is a stretch of the same length
    correct: true
  - text: In both tasks, the list should be sorted first
    note: Sorting would move the houses and the letters, so the neighbours would change.
  reference_answer: 'Five houses in a row, eight characters in a row: in both cases a frame of fixed size visits all
    candidates.'
  difficulty: 2
- key: add-one-drop-one-recall-1-reason
  concept: add-one-drop-one
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A window of fixed size moves one place to the right. What changes inside it?
  options:
  - text: One item goes out on the left, and one comes in on the right
    correct: true
  - text: All of its items are replaced by the next ones
    note: That would be a jump by the whole size of the window.
  - text: One item comes in on the right, and all others stay
    note: Then the window would be one item longer than before.
  reference_answer: So the total needs one addition and one subtraction, however large the window is.
  difficulty: 1
- key: add-one-drop-one-recall-2-rebuild
  concept: add-one-drop-one
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A window holds `size` items. Now the item at place `end` comes in. Which place leaves the window?
  options:
  - text: '`end - size + 1`'
    note: 'This is the first place of the new window. Try it with `size` 1: the new item would leave at once.'
  - text: '`end - 1`'
    note: This item came in just before. It is the youngest one in the window.
  - text: '`end - size`'
    correct: true
  reference_answer: Before the move the window covers the places from `end - size` to `end - 1`. The oldest is `end
    - size`.
  difficulty: 2
- key: add-one-drop-one-solve-1-rebuild
  concept: add-one-drop-one
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    Return the place where the best stretch begins: `days` days in a row with the most steps. If several stretches are equal, return the earliest. `days` is at least 1 and never larger than the list.

    Example: `best_start([4, 1, 6, 5], 2)` returns `2`, because 6 + 5 is the largest total.

    Type the missing parts. In the first gap, one line does both: a day comes in, and a day goes out.
  code: true
  typed: true
  accept:
  - - -steps[end - days] + steps[end]
    - steps[end] - steps[-days + end]
    - (steps[end] - steps[end - days])
  - - best < total
  - - end + 1 - days
    - 1 + end - days
    - end - (days - 1)
    - 1 - days + end
    - -days + end + 1
    - (end - days) + 1
    - 1 + (end - days)
  text: |-
    def best_start(steps, days):
        total = sum(steps[:days])
        best, first = total, 0
        for end in range(days, len(steps)):
            total += {{steps[end] - steps[end - days]}}
            if {{total > best}}:
                best, first = total, {{end - days + 1}}
        return first
  decoys:
  - steps[end]
  - total >= best
  - end - days
  replies:
  - piece: steps[end]
    gap: 1
    note: No day ever goes out, so the total only grows. `best_start([9, 1, 1, 1], 2)` returns `2`.
  - piece: total >= best
    gap: 2
    note: With `>=` an equal later stretch takes over. `best_start([3, 3, 3], 1)` returns `2`, but the earliest is
      asked for.
  - piece: end - days
    gap: 3
    note: This is the day that has just gone out. `best_start([1, 5], 1)` returns `0`.
  reference_answer: The day at `end` comes in, and the day at `end - days` goes out. After that, the window begins
    one place later, at `end - days + 1`.
  difficulty: 4
- key: add-one-drop-one-solve-2-transfer
  concept: add-one-drop-one
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: 'A row in a theatre is a text: `"x"` is a taken seat and `"."` a free one. A group wants `size` seats side
    by side. The function should return how many people have to move at least. A comparison counts as 1 if it is true
    and as 0 if not. `fewest_to_move("xx.x..", 3)` should return `1`, but returns `2`. Find the line to fix.'
  code: true
  lines:
  - 'def fewest_to_move(seats, size):'
  - '    taken = seats[:size].count("x")'
  - '    fewest = taken'
  - '    for end in range(size, len(seats)):'
  - '        taken += seats[end] == "x"'
  - '        taken -= seats[end - 1] == "x"'
  - '        fewest = min(fewest, taken)'
  - '    return fewest'
  wrong: 5
  fix: '        taken -= seats[end - size] == "x"'
  decoys:
  - '        taken -= seats[0] == "x"'
  - '        taken -= seats[end - size + 1] == "x"'
  replies:
  - piece: '        taken -= seats[0] == "x"'
    note: Seat 0 leaves only once, at the first move. `fewest_to_move("x...x", 2)` returns `-1`, a number below zero.
  - piece: '        taken -= seats[end - size + 1] == "x"'
    note: This seat is the first one of the new window, so it stays. `fewest_to_move("x..", 2)` returns `1`, but the
      last two seats are free.
  reference_answer: 'The seat that leaves the window is the oldest one, at `end - size`. Counting works like adding
    up: a taken seat adds 1 when it comes in and takes 1 away when it goes out.'
  difficulty: 3
- key: add-one-drop-one-solve-3-reason
  concept: add-one-drop-one
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list has 1,000 numbers, and a window holds 100 of them. The first total takes 100 additions. Each move
    of the window takes one addition and one subtraction. How many of these operations are needed for all windows
    together?
  answer: 1900
  tolerance: 0
  unit: operations
  reference_answer: 'The window moves 1,000 - 100 = 900 times, and each move takes two operations: 100 + 1,800 = 1,900.
    Adding up each of the 901 windows again would take 90,100.'
  difficulty: 3
- key: window-edges-recall-1-reason
  concept: window-edges
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A list of n items has n - k + 1 windows of size k. Where does the + 1 come from?
  options:
  - text: The first window is there before any move
    correct: true
  - text: The last window is one item longer than the others
    note: All windows have exactly k items, the last one too.
  - text: Places are counted from 0 and not from 1
    note: The number of windows is the same, whichever number the first place gets.
  reference_answer: There are n - k moves. One window before the moves and one after each move make n - k + 1.
  difficulty: 2
- key: window-edges-recall-2-reason
  concept: window-edges
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: 'A program in Python lets a cell leave too early: it subtracts `cells[end - size]` when `end - size` is
    -1. What does Python do?'
  options:
  - text: It stops with an error at this line
    note: A place that is too large is an error. But -1 has a meaning in Python.
  - text: It subtracts 0, as there is no such cell
    note: Python never makes up a value for a list. What does `cells[-1]` stand for?
  - text: It subtracts the last cell of the list
    correct: true
  reference_answer: Negative places count from the end. So the total is wrong and no error warns you. The condition
    `end >= size` prevents it.
  difficulty: 2
- key: window-edges-solve-1-transfer
  concept: window-edges
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Everybody who enters a hall stays exactly `stay` hours. `arrivals` says how many people enter at the start of each hour. For each hour, return how many people are in the hall. Before the first hour it is empty, and `stay` is at least 1.

    Example: `in_the_hall([3, 1, 4, 2], 2)` returns `[3, 4, 5, 6]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - hour > stay - 1
    - stay <= hour
    - hour - stay >= 0
    - not hour < stay
    - stay - 1 < hour
    - hour + 1 > stay
  - - arrivals[-stay + hour]
  text: |-
    def in_the_hall(arrivals, stay):
        inside = 0
        result = []
        for hour in range(len(arrivals)):
            inside += arrivals[hour]
            if {{hour >= stay}}:
                inside -= {{arrivals[hour - stay]}}
            result.append(inside)
        return result
  decoys:
  - hour > stay
  - hour >= stay - 1
  - arrivals[0]
  replies:
  - piece: hour > stay
    gap: 1
    note: In hour 2 the first three people should go, but they stay. `in_the_hall([3, 1, 4, 2], 2)` returns `[3, 4,
      8, 9]`.
  - piece: hour >= stay - 1
    gap: 1
    note: In hour 1 this reads the place -1, which is the last hour of the list. `in_the_hall([3, 1, 4, 2], 2)` returns
      `[3, 2, 3, 4]`.
  - piece: arrivals[0]
    gap: 2
    note: The people from hour 0 can leave only once. `in_the_hall([3, 1, 4, 2], 2)` returns `[3, 4, 5, 4]`.
  reference_answer: The people in the hall came in during the last `stay` hours. In the first hours the window is
    not full, but the number still counts, so every hour gets a result.
  difficulty: 3
- key: window-edges-solve-2-rebuild
  concept: window-edges
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the largest total of `days` days in a row. The temperatures can be below zero,
    and `days` is never larger than the list. `warmest([-4, -2, -3], 2)` should return `-5`, but returns `0`. Find
    the line to fix.
  code: true
  lines:
  - 'def warmest(temps, days):'
  - '    total = sum(temps[:days])'
  - '    best = 0'
  - '    for end in range(days, len(temps)):'
  - '        total += temps[end] - temps[end - days]'
  - '        best = max(best, total)'
  - '    return best'
  wrong: 2
  fix: '    best = total'
  decoys:
  - '    best = temps[0]'
  - '    best = min(temps)'
  replies:
  - piece: '    best = temps[0]'
    note: This is one day and not a window of two. `warmest([-1, -5], 2)` returns `-1`, but the only total is -6.
  - piece: '    best = min(temps)'
    note: A total of two days can be lower than every single day. `warmest([-1, -5], 2)` returns `-5`, but the only
      total is -6.
  reference_answer: All totals are below zero, so the 0 from the start is never replaced, although no window has it.
    The first window is a real result, and it is the right start.
  difficulty: 3
- key: window-edges-solve-3-reason
  concept: window-edges
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You want the best 8 days in a row, but the list has only 5 days. A program begins with `total = sum(days[:8])`
    and returns the sum of all 5 days. What do you think of this answer?
  options:
  - text: It is right, because 5 days are the best that can be had
    note: The question was about 8 days in a row. Somebody would take this number for the total of a full window.
  - text: It is wrong, because no window of 8 days exists here
    correct: true
  - text: It cannot happen, because such a slice stops with an error
    note: A slice that reaches past the end just gives the items that are there.
  reference_answer: The code should test for this case and give a clear sign, such as `None` or an error. Which one
    is a decision that you make and write down.
  difficulty: 3
- key: fixed-size-window-connect-1-recognise
  concept: fixed-size-window
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: What is the first thing you would try for each question?
  groups:
    A frame of fixed size:
    - Which 14 days in a row had the most rain?
    - Does a song have 8 beats in a row that are silent?
    Two ends that move inwards:
    - Which two weights in a sorted list make 50 kg?
    A set of what was seen:
    - Is there any name that comes twice in the list?
    - Which name is the first to come back?
  replies:
  - piece: Which 14 days in a row had the most rain?
    note: Neighbours, and their number is given.
  - piece: Does a song have 8 beats in a row that are silent?
    note: Neighbours, and their number is given.
  - piece: Which two weights in a sorted list make 50 kg?
    note: The two can lie far apart, but the list is sorted.
  - piece: Is there any name that comes twice in the list?
    note: The two equal names can lie anywhere. You only need to know what came before.
  - piece: Which name is the first to come back?
    note: At each name you ask whether it was there before.
  reference_answer: 'Ask what a candidate looks like: a stretch of known length, a pair in a sorted list, or an item
    that was there before.'
  difficulty: 2
- key: add-one-drop-one-connect-1-reason
  concept: add-one-drop-one
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A running total over a receipt and the total of a moving window both change by a small step at each item.
    What does the window do that the running total does not?
  options:
  - text: It adds the next item to the result from before
    note: Both of them do that.
  - text: It starts again from 0 at every new place
    note: Then the work of the last step would be lost. That is what both patterns avoid.
  - text: It takes away an item that has become too old
    correct: true
  reference_answer: A running total covers everything from the start of the list. A window covers only the last few
    items, so each move needs a subtraction too.
  difficulty: 2
- key: fixed-size-window-distinguish-1
  concept: fixed-size-window
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A shop sold 9, 2, 8, 1, 7 and 3 lamps on six days. One person adds up the three best days. Another looks for the
    best three days in a row. By how many lamps is the first total larger?
  answer: 5
  tolerance: 0
  unit: lamps
  reference_answer: The three best days give 9 + 8 + 7 = 24. The windows give 19, 11, 16 and 11, so the best is 19. A window
    may use only neighbours.
  difficulty: 3
- key: add-one-drop-one-distinguish-1
  concept: add-one-drop-one
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A window of fixed size slides over a list of whole numbers. For each result, you keep only the old result, the number
    that comes in and the number that goes out. Is that always enough?
  groups:
    Enough:
    - The total of the window
    - How many numbers in it are even
    - How many zeros it holds
    Not enough:
    - The smallest number in it
    - The product of its numbers
  replies:
  - piece: The total of the window
    note: Subtract the one that goes and add the one that comes.
  - piece: How many numbers in it are even
    note: Count down if the one that goes is even, and up if the new one is.
  - piece: How many zeros it holds
    note: Count down for a zero that goes, up for a zero that comes.
  - piece: The smallest number in it
    note: If the smallest goes out, the old result does not name the next one.
  - piece: The product of its numbers
    note: After a 0 the product is 0, and no division brings the rest back.
  reference_answer: The update works when the effect of the item that leaves can be taken back out of the old result.
  difficulty: 3
- key: window-edges-distinguish-1
  concept: window-edges
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A list has 20 items, and a window holds 6. The first window is added up. Then `for end in range(6, 20)` makes the
    moves.
  text: 'There are {{15}} windows and {{14}} moves.

    The first move brings in the item at place {{6}}.

    The last move drops the item at place {{13}}.'
  decoys:
  - '20'
  - '5'
  replies:
  - piece: '20'
    gap: 1
    note: 'A window cannot start at each of the 20 places: the last five have too few items behind them.'
  - piece: '15'
    gap: 2
    note: 15 counts the windows. The first one needs no move.
  - piece: '5'
    gap: 3
    note: Place 5 is already in the first window.
  - piece: '14'
    gap: 4
    note: The last move brings in place 19 and drops place 19 - 6 = 13. Place 14 stays.
  reference_answer: n - k + 1 = 15 windows need n - k = 14 moves. `end` runs from 6 to 19, and the place that leaves is `end
    - 6`.
  difficulty: 3
---

## A frame of fixed size {#fixed-size-window}
<!-- locator: Idea 1 -->
<!-- concept: fixed-size-window -->
<!-- level: beginner -->

A spreadsheet has one column with the sales of each day. You cut a hole in a piece of card, just large enough for three cells, and lay it on the column. Through the hole you see three days in a row.

Now you slide the card down by **one** cell. You see three days again: two old ones and a new one. You slide it on until its lower edge reaches the last cell.

In this way you see every group of three neighbours, and you miss none.

What the parts stand for:

- the column is a **list**
- the card is a **window**: a stretch of neighbours in the list
- the size of the hole is the number of items, and it never changes

Two clues tell you that this pattern fits: the items must be **next to each other**, and their **number is given**.

<!-- level: intermediate -->

In code, the frame is two numbers: the place where it starts and its size. The slice `cells[start:start + size]` holds what you see.

```python
def window_totals(cells, size):
    totals = []
    for start in range(len(cells) - size + 1):
        totals.append(sum(cells[start:start + size]))
    return totals
```

For the cells 5, 2, 8, 3, 6 and size 3:

- start 0: 5 + 2 + 8 = 15
- start 1: 2 + 8 + 3 = 13
- start 2: 8 + 3 + 6 = 17

The last start is place 2, because places 2, 3 and 4 are the last three. In general it is `len(cells) - size`. `range` stops *before* its limit, so the limit is one higher.

An average needs no extra pattern. All windows have the same size, so the window with the largest total also has the largest average. Divide once, at the end.

<!-- level: advanced -->

A list of n items has n - k + 1 windows of size k. This version adds k numbers for each of them, so it takes k(n - k + 1) additions. That is most when k is about half of n. For n = 1,000 and k = 500 it is 500 × 501 = 250,500 additions. If k can grow with n, the time is O(n²). The next idea removes the factor k.

Check two words of the question before you use the frame:

- **"In a row."** Without it, the k largest numbers may come from anywhere. Then you sort, or keep the k largest in a heap.
- **"Exactly k."** If the length is open, such as "the longest stretch with a total of at most 50", a fixed frame does not know its size. The next lesson handles that case.

To compare averages with a goal, multiply in place of dividing: `total >= goal * size`. With integers, this stays exact.


## Add one, drop one {#add-one-drop-one}
<!-- locator: Idea 2 -->
<!-- concept: add-one-drop-one -->
<!-- level: beginner -->

You have added up the cells behind the card: 5, 2 and 8 make 15. Now you slide the card down by one cell.

Most of what you see is the same as before. The 2 and the 8 are still there. Only two things have happened:

- the 5 has disappeared at the top
- a 3 has appeared at the bottom

So you do not add everything up again. Take your 15, take away the 5, and add the 3. The new total is 13.

With a hole for three cells you save little. With a hole for a hundred cells, each move still takes two small steps: one cell goes, one cell comes. The other ninety-nine stay in your total and need no attention.

What the parts stand for: your note with the total is a **variable**, and each move of the card **updates** it.

<!-- level: intermediate -->

The first total is added up once. After that, each move changes it by two cells:

```python
def best_total(cells, size):
    total = sum(cells[:size])
    best = total
    for end in range(size, len(cells)):
        total += cells[end]
        total -= cells[end - size]
        best = max(best, total)
    return best
```

`end` is the place of the cell that comes in. Before the move, the window holds the `size` places in front of it, from `end - size` to `end - 1`. So the cell that leaves is `cells[end - size]`.

For 5, 2, 8, 3, 6 and size 3:

- at first: total 15, `best` 15
- end 3: add 3, drop `cells[0]`, which is 5. Total 13.
- end 4: add 6, drop `cells[1]`, which is 2. Total 17, `best` 17.

The typical slip is `cells[end - size + 1]`. That is the first cell of the *new* window, so it must stay.

<!-- level: advanced -->

Why the update is right: the windows ending at `end - 1` and at `end` share size - 1 cells. Their totals differ only by the cell that comes and the cell that goes.

The cost: k additions for the first total and 2 operations for each of the n - k moves. For n = 1,000 and k = 500 that is 500 + 1,000 = 1,500 in place of 250,500. The time is O(n) for every k, with O(1) extra memory.

The update needs an operation that can be **undone**. Sums and counts can. A maximum cannot: when the largest cell leaves, the note "the maximum was 9" does not tell you the second largest. A product fails as soon as a 0 is in the window.

With floating-point numbers, rounding errors can stay in the total. In Python, `1e16 + 1.0 - 1e16` gives `0.0`, not 1. So a window that moves from `1e16` to `1.0` may end with a wrong total. For exact work, use integers, for example cents, or `fractions.Fraction`.


## The first and the last frame {#window-edges}
<!-- locator: Idea 3 -->
<!-- concept: window-edges -->
<!-- level: beginner -->

At the top of the column, the card lies on the first three cells. This first total has to be added up in full, because there is no earlier total to change.

At the bottom, the card stops when its lower edge reaches the last cell. If you push it one cell further, the hole shows two numbers and an empty space. That is no group of three any more.

A column of 5 cells and a card for 3 give three positions: the first one and two moves.

There are two more cases to think about before you start:

- The card is exactly as long as the column. Then there is one position and no move.
- The card is longer than the column. Then there is no position at all, and you have to say what the answer should be.

<!-- level: intermediate -->

The edges can also be handled in one loop. The frame starts empty, and cells come in from place 0:

```python
def window_totals(cells, size):
    totals = []
    total = 0
    for end in range(len(cells)):
        total += cells[end]
        if end >= size:
            total -= cells[end - size]
        if end >= size - 1:
            totals.append(total)
    return totals
```

For 5, 2, 8, 3 and size 3:

- end 0 and end 1: the frame is not full. Nothing leaves, and nothing is written.
- end 2: the frame is full for the first time. Write 15.
- end 3: 3 comes in, `cells[0]` leaves. Write 13.

The two limits differ by one. The frame is **full** at `size - 1`, but the first cell **leaves** at `size`.

If the frame is longer than the column, the second `if` is never true, and the result is an empty list.

<!-- level: advanced -->

n - k + 1 windows are the first one and n - k moves. The loop `range(size, len(cells))` makes these moves. For k = n it runs zero times, and the first total is the answer. For k > n, `sum(cells[:size])` adds the whole list without an error, because a slice may reach past the end. So this version returns a total for a window that does not exist. Test for it, and decide what to return: an empty list, `None` or a `ValueError`.

Python gives no warning for a second mistake. If a cell leaves too early, the place `end - size` is -1, and `cells[-1]` is the *last* cell. No error appears, only a wrong total.

A third mistake is `best = 0` at the start. If all totals are negative, the answer is 0, and no window has it. Start with the first total.

**Where the picture breaks down:** a card can hang over the edge of the paper, and you see at once that the hole is half empty. Code does not notice. Each edge has to be written down as a condition.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, shows a window of constant size that keeps its minimum.
- [Floating-point arithmetic: issues and limitations](https://docs.python.org/3/tutorial/floatingpoint.html), in the Python tutorial.
- On LeetCode: Maximum Average Subarray I.
