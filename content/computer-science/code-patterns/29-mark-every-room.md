---
slug: mark-every-room
title: Mark every room
objectives:
- Work out the neighbours of a square from its row and column
- Mark squares at the right moment, so that a search ends
- Count connected areas and explain why each one is counted once
concepts:
- grid-as-graph
- visited-marking
- counting-components
exercises:
- key: grid-as-graph-do-1-reason
  concept: grid-as-graph
  kind: check
  dimension: comprehension
  format: choice
  prompt: You stand in a room in the top left corner of the squared paper. The squares to the right, below and diagonally
    below are all rooms. How many rooms can you walk into with one step?
  options:
  - text: '2'
    correct: true
  - text: '3'
    note: Which of these three squares touches yours only at a corner?
  - text: '4'
    note: In the middle of the paper there are four squares around you. What lies above and to the left here?
  reference_answer: Only the rooms to the right and below are neighbours. The diagonal step leads through a corner,
    and on the other two sides the paper ends.
  difficulty: 1
- key: grid-as-graph-do-2-reason
  concept: grid-as-graph
  kind: check
  dimension: application
  format: blanks
  prompt: A grid has 3 rows and 4 columns, both counted from 0. You stand at row 2, column 1. Finish the list of the
    four steps.
  text: |-
    Up leads to row {{1}}, column 1
    Down leads to row {{3}}, and that is outside the grid
    Left leads to row 2, column {{0}}
    Right leads to row 2, column {{2}}
  replies:
  - piece: '3'
    gap: 1
    note: Row 0 is at the top. Does a step up make the row number larger or smaller?
  - piece: '1'
    gap: 2
    note: That would be a step up.
  - piece: '2'
    gap: 3
    note: Columns are counted from the left. Which one lies to the left of column 1?
  - piece: '0'
    gap: 4
    note: Column 0 lies to the left of column 1.
  reference_answer: The rows are 0, 1 and 2, so row 3 does not exist. A step up or down changes the row, and a step
    left or right changes the column.
  difficulty: 1
- key: grid-as-graph-do-3-rebuild
  concept: grid-as-graph
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return how many rooms are neighbours of the square at `row` and `col`. The plan is a list of rows. A `.` is a room, and a `#` is solid rock. Two rooms are neighbours if one is directly above, below, left or right of the other.

    Example: `rooms_around(["..#", "#..", "#.#"], 1, 1)` returns `3`.
  code: true
  text: |-
    def rooms_around(grid, row, col):
        count = 0
        for down, right in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            r, c = {{row + down}}, {{col + right}}
            if {{0 <= r < len(grid)}} and 0 <= c < len(grid[0]):
                if grid[r][c] == ".":
                    count += 1
        return count
  decoys:
  - r < len(grid)
  - 0 <= r <= len(grid)
  replies:
  - piece: r < len(grid)
    gap: 3
    note: From row 0, a step up gives row -1. Python takes this as the last row, and a room is there. `rooms_around([".",
      "#", "."], 0, 0)` returns `1`.
  - piece: 0 <= r <= len(grid)
    gap: 3
    note: The last row has the number `len(grid) - 1`. `rooms_around(["."], 0, 0)` stops with an `IndexError`.
  reference_answer: First work out the new square, then ask whether it exists, and only then look at it.
  difficulty: 2
- key: grid-as-graph-do-4-reason
  concept: grid-as-graph
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program works on a grid with 5 rows, numbered 0 to 4. For a step up from row 0 it reads `grid[-1][col]`
    without any test. What happens in Python?
  options:
  - text: It stops with an error, because row -1 does not exist
    note: That would happen in many other languages. In Python, -1 has a meaning for lists.
  - text: It reads nothing, and the square counts as rock
    note: Python always gives you a value or an error. Which row does -1 stand for?
  - text: It reads a square of row 4, without any warning
    correct: true
  reference_answer: A negative place counts from the end in Python. So the top edge is joined to the bottom edge by
    accident, and the result is quietly wrong.
  difficulty: 2
- key: visited-marking-do-1-reason
  concept: visited-marking
  kind: check
  dimension: comprehension
  format: choice
  prompt: Three rooms lie in a ring, so that each room has a door to both of the others. You start in the first room
    and mark each room as you enter it. You never enter a marked room. How many marks have you made when you cannot
    go on?
  options:
  - text: It never ends, because the rooms lie in a ring
    note: From the third room you see the first one again. What is behind this door now?
  - text: '3'
    correct: true
  - text: 2, because the last room is reached twice
    note: The second way to a room is stopped by the mark. The first way is not.
  reference_answer: Each room is entered once and gets one mark. The mark in the first room closes the ring.
  difficulty: 1
- key: visited-marking-do-2-rebuild
  concept: visited-marking
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return how many rooms can be reached from the square at `row` and `col`, counting this one too. If it is rock, return 0. The first call gets an empty set `seen`. The plan is a list of rows. A `.` is a room, and a `#` is solid rock. Two rooms are neighbours if one is directly above, below, left or right of the other.

    Example: `area(["..#", "#..", "#.#"], 0, 0, set())` returns `5`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def area(grid, row, col, seen):
        if not (0 <= row < len(grid) and 0 <= col < len(grid[0])):
            return 0
  - |2-
        if grid[row][col] == "#" or (row, col) in seen:
            return 0
  - '    seen.add((row, col))'
  - |2-
        size = 1
        for down, right in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            size += area(grid, row + down, col + right, seen)
  - '    return size'
  decoys:
  - |2-
        if grid[row][col] == "#":
            return 0
  - |2-
        size = 1
        for down, right in ((1, 0), (0, 1)):
            size += area(grid, row + down, col + right, seen)
  replies:
  - piece: |2-
          if grid[row][col] == "#":
              return 0
    note: The marks are made, but nobody looks at them. The two rooms call each other. `area([".."], 0, 0, set())`
      stops with a `RecursionError`.
  - piece: |2-
          size = 1
          for down, right in ((1, 0), (0, 1)):
              size += area(grid, row + down, col + right, seen)
    note: This goes only down and to the right. The rooms on the right side can be reached only by going up. `area([".#.",
      ".#.", "..."], 0, 0, set())` returns `5`.
  - piece: |2-
          size = 1
          for down, right in ((1, 0), (-1, 0), (0, 1), (0, -1)):
              size += area(grid, row + down, col + right, seen)
    before: '    seen.add((row, col))'
    note: Now a room is marked only when the walk comes back from its neighbours. The two rooms call each other. `area([".."],
      0, 0, set())` stops with a `RecursionError`.
  reference_answer: Turn away what is no new room, then mark, then go on. So every room is counted by exactly one
    call.
  difficulty: 3
- key: visited-marking-do-3-reason
  concept: visited-marking
  kind: check
  dimension: application
  format: blanks
  prompt: 'A breadth-first search runs on a row of four squares: room, room, rock, room. The columns are 0 to 3. It
    starts at column 1 and marks each room when it joins the queue. Finish the trace.'
  text: |-
    Start: marked 1, waiting 1
    Take {{1}}. Its left neighbour 0 is a new room and joins. Its right neighbour is {{rock}}
    Marked 0 and 1, waiting {{0}}
    Take 0. Its right neighbour is {{marked}}, so nobody joins
    The queue is empty. The room at column {{3}} was never reached
  decoys:
  - '2'
  replies:
  - piece: '0'
    gap: 1
    note: At this moment, only the start is in the queue.
  - piece: marked
    gap: 2
    note: The right neighbour of column 1 is column 2. What is there?
  - piece: '3'
    gap: 3
    note: Which room has just joined? From column 1 you can take only one step.
  - piece: rock
    gap: 4
    note: The right neighbour of column 0 is column 1, where the search began.
  - piece: '2'
    gap: 5
    note: Column 2 is rock. Which room lies behind it?
  reference_answer: The mark on room 1 stops the way back. The rock at column 2 cuts off the room at column 3.
  difficulty: 2
- key: visited-marking-do-4-reason
  concept: visited-marking
  kind: check
  dimension: comprehension
  format: choice
  prompt: A breadth-first search on a grid marks a room only when it **leaves** the queue. Before a neighbour joins,
    it tests whether the neighbour is marked. What goes wrong?
  options:
  - text: Rooms that lie further away are never found
    note: Every reachable room joins the queue at some time. The problem is that it may do so more than once.
  - text: The start is marked too early, so the search stops
    note: The start leaves the queue first, and its neighbours still join.
  - text: The same room can stand in the queue several times
    correct: true
  reference_answer: Two marked rooms can have the same neighbour. It has no mark yet while it waits, so both of them
    add it. If it is marked on joining, only the first one can.
  difficulty: 3
- key: counting-components-do-1-reason
  concept: counting-components
  kind: check
  dimension: comprehension
  format: choice
  prompt: You go through a plan square by square. At each room without a mark, you add one to your count and mark
    the whole part that belongs to it. One part has 12 rooms, and two other parts have 1 room each. What is your count
    at the end?
  options:
  - text: '3'
    correct: true
  - text: '14'
    note: That is the number of rooms. How many of the 12 rooms still have no mark when your finger comes to them?
  - text: '2'
    note: A single room without neighbours is a part as well.
  reference_answer: Each part is counted at its first room only. After that all its rooms are marked.
  difficulty: 1
- key: counting-components-do-2-reason
  concept: counting-components
  kind: check
  dimension: application
  format: blanks
  prompt: The plan has the rows `.#..` and `.##.`. A `.` is a room and a `#` is rock. The program goes through the
    squares row by row. At each unmarked room it adds 1 to `parts` and marks all rooms that can be reached from there.
    Finish the trace.
  text: |-
    Row 0, column 0: parts becomes {{1}}, and 2 rooms are marked
    Row 0, column 2: parts becomes {{2}}, and {{3}} rooms are marked by this walk
    Row 0, column 3: this room is already {{marked}}
    Row 1, columns 0 and 3: nothing new
  decoys:
  - new
  replies:
  - piece: '3'
    gap: 2
    note: Between column 0 and column 2 there is only rock. So this is the next part after the first one.
  - piece: '1'
    gap: 3
    note: From (0, 2) you can go to the right, and from there down.
  - piece: new
    gap: 4
    note: The walk that started at column 2 went to the right. What did it leave there?
  reference_answer: The first part has the rooms (0, 0) and (1, 0). The second one has (0, 2), (0, 3) and (1, 3).
  difficulty: 2
- key: counting-components-do-3-rebuild
  concept: counting-components
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return how many separate parts a plan has. The function `mark` marks a whole part. The plan is a list of rows. A `.` is a room, and a `#` is solid rock. Two rooms are neighbours if one is directly above, below, left or right of the other.

    Example: `parts(["..#.", ".##.", "#..#"])` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def mark(grid, row, col, seen):
        if 0 <= row < len(grid) and 0 <= col < len(grid[0]):
            if grid[row][col] == "." and (row, col) not in seen:
                seen.add((row, col))
                for down, right in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    mark(grid, row + down, col + right, seen)

    def parts(grid):
        seen, count = set(), 0
  - |2-
        for row in range(len(grid)):
            for col in range(len(grid[0])):
  - '            if grid[row][col] == "." and (row, col) not in seen:'
  - |2-
                    count += 1
                    mark(grid, row, col, seen)
  - '    return count'
  decoys:
  - '            if grid[row][col] == ".":'
  - |2-
                    count += 1
                    seen.add((row, col))
  replies:
  - piece: '            if grid[row][col] == ".":'
    note: This counts every room, although the second one belongs to the first. `parts([".."])` returns `2`.
  - piece: |2-
                      count += 1
                      seen.add((row, col))
    note: This marks only one room and not the whole part. `parts([".."])` returns `2`.
  reference_answer: The loop looks for rooms without a mark. Each one it finds is the first room of a new part.
  difficulty: 3
- key: counting-components-do-4-reason
  concept: counting-components
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'To count the separate parts of a grid, two loops go over all squares, and in the inner loop a search may
    start. A colleague says: "A loop, a loop and a search, so the time is the number of squares squared." Is that
    right?'
  options:
  - text: Yes, each search may walk through the whole grid
    note: One of them may. But what is left for the others after that?
  - text: No, all searches together enter each room only once
    correct: true
  - text: Yes, because the loops look at each square again
    note: The loops look at each square once more, and that takes one step. This adds up and does not multiply.
  reference_answer: 'The marks are shared by all searches. So the total work is about 4 looks for each room and one
    look for each square: O(rows * columns).'
  difficulty: 2
- key: grid-as-graph-recall-1-reason
  concept: grid-as-graph
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A grid can be searched like a graph, although no links are stored. Where do the links come from?
  options:
  - text: They are read from the values in the two squares
    note: The value says whether a square is open. It does not say which squares lie beside it.
  - text: They are worked out from the row and the column
    correct: true
  - text: They are found by comparing each square with all others
    note: That would be slow. The neighbours of a square are known at once.
  reference_answer: The neighbours of (r, c) are (r + 1, c), (r - 1, c), (r, c + 1) and (r, c - 1), if they are in
    the grid.
  difficulty: 1
- key: grid-as-graph-recall-2-reason
  concept: grid-as-graph
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A search on a grid tests a neighbour with `grid[r][c] == "."` and also with `0 <= r < len(grid)`. In which
    order must the tests come?
  options:
  - text: First the limits, then the value
    correct: true
  - text: First the value, then the limits
    note: For a square below the last row, the first test already stops the program with an `IndexError`.
  - text: The order makes no difference
    note: Python stops at the first False in an `and`. So the first test can protect the second one.
  reference_answer: You may read a square only when you know that it exists.
  difficulty: 1
- key: grid-as-graph-solve-1-transfer
  concept: grid-as-graph
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A knight in a game stands on a board with `size` rows and `size` columns, both counted from 0. In one move it goes two squares in one direction and one square to the side. Return how many squares it can move to from `row` and `col`.

    Examples: `knight_moves(8, 4, 4)` returns `8`, and `knight_moves(8, 0, 0)` returns `2`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - abs(b) != abs(a)
    - abs(a) + abs(b) == 3
    - abs(a * b) == 2
    - not abs(a) == abs(b)
    - a * a != b * b
  - - b + col
  - - c >= 0 and c < size
    - size > c >= 0
    - c in range(size)
    - -1 < c < size
  text: |-
    def knight_moves(size, row, col):
        count = 0
        for a in (-2, -1, 1, 2):
            for b in (-2, -1, 1, 2):
                if {{abs(a) != abs(b)}}:
                    r, c = row + a, {{col + b}}
                    if 0 <= r < size and {{0 <= c < size}}:
                        count += 1
        return count
  decoys:
  - a != b
  - col + a
  - c < size
  replies:
  - piece: a != b
    gap: 1
    note: This also allows steps like 2 down and 2 to the left, which is diagonal. `knight_moves(5, 2, 2)` returns
      `12`.
  - piece: col + a
    gap: 2
    note: Then both steps go equally far. `knight_moves(3, 0, 2)` returns `0`.
  - piece: c < size
    gap: 3
    note: Without a lower limit, squares to the left of the board count too. `knight_moves(3, 0, 0)` returns `4`.
  reference_answer: The board is a grid with other neighbours. The steps change, but the test for the edge stays the
    same.
  difficulty: 3
- key: grid-as-graph-solve-2-rebuild
  concept: grid-as-graph
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return how many doors a plan has. There is one door between any two neighbouring rooms.
    The plan is a list of rows. A `.` is a room, and a `#` is solid rock. Two rooms are neighbours if one is directly
    above, below, left or right of the other. `doors(["..", "#."])` should return `2`, but returns `4`. Find the line
    to fix.
  code: true
  lines:
  - |-
    def doors(grid):
        count = 0
  - |2-
        for r in range(len(grid)):
            for c in range(len(grid[0])):
  - '            for down, right in ((1, 0), (-1, 0), (0, 1), (0, -1)):'
  - '                a, b = r + down, c + right'
  - '                if 0 <= a < len(grid) and 0 <= b < len(grid[0]):'
  - '                    if grid[r][c] == grid[a][b] == ".":'
  - '                        count += 1'
  - '    return count'
  wrong: 2
  fix: '            for down, right in ((1, 0), (0, 1)):'
  decoys:
  - '            for down, right in ((1, 0), (-1, 0)):'
  - '            for down, right in ((1, 0), (1, 1)):'
  replies:
  - piece: '            for down, right in ((1, 0), (-1, 0)):'
    note: This looks only up and down, so the door between left and right is missed. `doors([".."])` returns `0`.
  - piece: '            for down, right in ((1, 0), (1, 1)):'
    note: The second step is diagonal, and there is no door through a corner. `doors([".."])` returns `0`.
  reference_answer: Every door is seen from both of its rooms. If you look only down and to the right, each door is
    counted once.
  difficulty: 3
- key: grid-as-graph-solve-3-recognise
  concept: grid-as-graph
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: the paint tool of a drawing program fills an area of one colour. Task B: a warehouse robot looks
    for all shelves that it can reach on a floor plan. What do the two share?'
  options:
  - text: Each square is looked at together with its whole row
    note: An area may bend and go through many rows. Which squares does the next step depend on?
  - text: The squares are sorted by their values before the search
    note: Sorting would tear the squares away from their places. But the places say who is beside whom.
  - text: Squares are linked with the squares right beside them
    correct: true
  reference_answer: In both, a step leads to a square beside this one if it is of the right kind. So both are searches
    on a graph that is drawn as a grid.
  difficulty: 2
- key: visited-marking-recall-1-reason
  concept: visited-marking
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A recursive search goes from room to room. When must it mark a room as visited?
  options:
  - text: Before it calls itself for the neighbours
    correct: true
  - text: After the calls for all neighbours have returned
    note: The neighbour looks back at this room at once. What would it see there?
  - text: When it meets the room for the second time
    note: Without a mark, how would it know that this is the second time?
  reference_answer: The neighbours look back while this call is still open. The mark must be there by then.
  difficulty: 1
- key: visited-marking-recall-2-reason
  concept: visited-marking
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A depth-first search on a tree with links from parents to children needs no marks. Why does a search on
    a grid need them?
  options:
  - text: A grid has more squares than a tree has nodes
    note: The number is not the point. A tiny grid of two rooms has the same problem.
  - text: A grid has no root where the search could begin
    note: You can start at any room. What happens after the first step?
  - text: In a grid, you can come back to the same square
    correct: true
  reference_answer: In a tree, exactly one way leads to each node, and no link leads back up. In a grid, every step
    can be taken in both directions, and there are circles.
  difficulty: 2
- key: visited-marking-solve-1-transfer
  concept: visited-marking
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Somebody has a list of phone numbers for each person: `calls[p]` names the people whom `p` calls when there is news. Return how many people hear the news in the end if `start` hears it first. Count `start` too.

    Example: `reached({"Ana": ["Ben"], "Ben": ["Ana", "Cy"], "Cy": [], "Dee": ["Ana"]}, "Ana")` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - not other in informed
  - - informed |= {other}
    - informed.update([other])
    - informed.update({other})
  - []
  text: |-
    def reached(calls, start):
        informed = {start}
        waiting = [start]
        while waiting:
            person = waiting.pop()
            for other in calls[person]:
                if {{other not in informed}}:
                    {{informed.add(other)}}
                    waiting.append(other)
        return {{len(informed)}}
  decoys:
  - other in informed
  - informed.add(person)
  - len(waiting)
  replies:
  - piece: other in informed
    gap: 1
    note: 'This passes the news only to people who know it already. `reached({"Ana": ["Ben"], "Ben": []}, "Ana")`
      returns `1`.'
  - piece: informed.add(person)
    gap: 2
    note: 'This person is in the set already. The new one gets no mark. `reached({"Ana": ["Ben"], "Ben": []}, "Ana")`
      returns `1`.'
  - piece: len(waiting)
    gap: 3
    note: 'At the end nobody is waiting any more. `reached({"Ana": ["Ben"], "Ben": []}, "Ana")` returns `0`.'
  reference_answer: People in place of rooms, and calls in place of doors. The mark is made when somebody joins the
    list, so nobody joins twice.
  difficulty: 3
- key: visited-marking-solve-2-rebuild
  concept: visited-marking
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the number of steps on the shortest way from the top left room to the bottom
    right room, or -1 if there is no way. The first square is always a room. The plan is a list of rows. A `.` is
    a room, and a `#` is solid rock. Two rooms are neighbours if one is directly above, below, left or right of the
    other. For `way_out(["..", "##"])` it should return `-1`, but the loop `never ends`. Find the line to fix.
  code: true
  lines:
  - |-
    from collections import deque

    def way_out(grid):
        waiting, seen = deque([(0, 0, 0)]), {(0, 0)}
  - |2-
        while waiting:
            row, col, steps = waiting.popleft()
  - |2-
            if (row, col) == (len(grid) - 1, len(grid[0]) - 1):
                return steps
  - '        for r, c in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):'
  - '            if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] == ".":'
  - |2-
                    seen.add((r, c))
                    waiting.append((r, c, steps + 1))
  - '    return -1'
  wrong: 4
  fix: '            if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] == "." and (r, c) not in seen:'
  decoys:
  - '            if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] == "." and (row, col) not in seen:'
  - '            if grid[r][c] == "." and (r, c) not in seen:'
  replies:
  - piece: '            if 0 <= r < len(grid) and 0 <= c < len(grid[0]) and grid[r][c] == "." and (row, col) not in
      seen:'
    note: The room where you stand always has a mark, so no neighbour ever joins. `way_out([".."])` returns `-1`.
  - piece: '            if grid[r][c] == "." and (r, c) not in seen:'
    note: Now nobody asks whether the square is in the grid. `way_out([".."])` stops with an `IndexError`.
  reference_answer: The marks are made, but nobody looked at them. So two rooms side by side added each other again
    and again.
  difficulty: 4
- key: visited-marking-solve-3-reason
  concept: visited-marking
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A grid has 3 rows and 3 columns, and all 9 squares are rooms. A search enters each room once and then looks
    at each of its neighbours that lie in the grid. How many looks at a neighbour are there in all?
  answer: 24
  tolerance: 0
  reference_answer: 'The 4 corners have 2 neighbours each, the 4 squares in the middle of an edge have 3, and the
    centre has 4: 8 + 12 + 4 = 24.'
  difficulty: 3
- key: counting-components-recall-1-reason
  concept: counting-components
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program counts the separate parts of a grid. What does it count?
  options:
  - text: How many rooms get a mark in all the walks
    note: That is the number of rooms. A part with many rooms is still one part.
  - text: How often it has to start a new walk
    correct: true
  - text: How many rooms have no neighbour at all
    note: These are only the parts with a single room.
  reference_answer: A walk marks the whole part. So a new start is needed only at a part that nobody has entered yet.
  difficulty: 1
- key: counting-components-recall-2-reason
  concept: counting-components
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program counts separate parts with two loops over a grid. Where must the set of marked rooms be created?
  options:
  - text: In the inner loop, for each square
    note: Then the marks of the earlier walks are gone, and each room counts as a new part.
  - text: In the outer loop, for each row
    note: Then a part that covers two rows would be counted again in the second row.
  - text: Once, before both loops
    correct: true
  reference_answer: All walks must share the same marks. Only then does the loop see that a room belongs to a part
    that has been counted.
  difficulty: 1
- key: counting-components-solve-1-transfer
  concept: counting-components
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A photo from the air shows houses as `#` and empty land as `.`. Houses that touch each other above, below, left or right form a block. Return the number of houses in the largest block, or 0 if there are no houses.

    Example: `largest_block(["##.", "#..", "..#"])` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - seen.update([(r, c)])
    - seen.update({(r, c)})
  - []
  - - max(size(r, c), best)
  text: |-
    def largest_block(photo):
        seen = set()

        def size(r, c):
            if not (0 <= r < len(photo) and 0 <= c < len(photo[0])):
                return 0
            if photo[r][c] == "." or (r, c) in seen:
                return 0
            {{seen.add((r, c))}}
            return {{1}} + size(r + 1, c) + size(r - 1, c) + size(r, c + 1) + size(r, c - 1)

        best = 0
        for r in range(len(photo)):
            for c in range(len(photo[0])):
                best = {{max(best, size(r, c))}}
        return best
  decoys:
  - seen.add(r)
  - '0'
  - best + size(r, c)
  replies:
  - piece: seen.add(r)
    gap: 1
    note: The set needs row and column together. Here no pair is ever found in it, and the houses call each other.
      `largest_block(["##"])` stops with a `RecursionError`.
  - piece: '0'
    gap: 2
    note: Then the house itself is never counted. `largest_block(["#"])` returns `0`.
  - piece: best + size(r, c)
    gap: 3
    note: This adds the blocks together. `largest_block(["#.#"])` returns `2`.
  reference_answer: Each walk returns the size of its block. A call for a marked house returns 0, so it cannot spoil
    the largest size.
  difficulty: 4
- key: counting-components-solve-2-rebuild
  concept: counting-components
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'The people of a club know each other: `knows[p]` lists the people whom `p` knows, and it always holds in
    both directions. This function should return the number of groups that have no contact with each other. `groups({"Ana":
    ["Ben"], "Ben": ["Ana"], "Cy": []})` should return `2`, but returns `3`. Find the line to fix.'
  code: true
  lines:
  - |-
    def groups(knows):
        seen, count = set(), 0
  - |2-
        for person in knows:
            if person not in seen:
  - |2-
                count += 1
                seen.add(person)
                waiting = [person]
  - '            while waiting:'
  - '                for other in knows[waiting.pop()]:'
  - '                    if other not in seen:'
  - |2-
                            seen.add(person)
                            waiting.append(other)
  - '    return count'
  wrong: 6
  fix: |2-
                            seen.add(other)
                            waiting.append(other)
  decoys:
  - '                        seen.add(other)'
  - '                        waiting.append(other)'
  replies:
  - piece: '                        seen.add(other)'
    note: 'Then Ben is never asked, and Cy is left over. `groups({"Ana": ["Ben"], "Ben": ["Ana", "Cy"], "Cy": ["Ben"]})`
      returns `2`.'
  - piece: '                        waiting.append(other)'
    note: 'Ben gets a turn but no mark, so the outer loop counts Ben as a new group. `groups({"Ana": ["Ben"], "Ben":
      ["Ana"]})` returns `2`.'
  reference_answer: The mark must go to the person who joins the list. Then the whole group is marked before the outer
    loop goes on.
  difficulty: 3
- key: counting-components-solve-3-recognise
  concept: counting-components
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: which computers in an office can send data to each other, and how many separate networks are there?
    Task B: how many lakes does a map show? What do both tasks count?'
  options:
  - text: Groups in which everybody can be reached from everybody
    correct: true
  - text: Pairs that lie next to each other
    note: A lake with four squares has several such pairs, but it is one lake.
  - text: Places where a walk comes to a dead end
    note: One lake can have many dead ends or none. How often do you have to start anew?
  reference_answer: Start at one member, mark everything you can reach, and count one group. Then go on with the first
    one without a mark.
  difficulty: 2
- key: visited-marking-connect-1-reason
  concept: visited-marking
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: To find a loop in a chain of nodes, a slow and a fast pointer are enough, without any marks. Why does this
    trick not replace the marks in a grid?
  options:
  - text: In a grid, the squares hold no values to compare
    note: The trick never looks at values. It asks whether both pointers are at the same node.
  - text: In a grid, a square can have more than one next square
    correct: true
  - text: In a grid, a loop has more squares than in a chain
    note: The length of a loop does not matter for the two pointers.
  reference_answer: The trick needs exactly one next step, so that both follow the same way. With several ways out,
    the search must remember where it has been.
  difficulty: 3
- key: counting-components-connect-1-recognise
  concept: counting-components
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You search a grid for the way with the fewest steps from one room to another. Then you want to know how
    many separate parts the grid has. Which search do the two tasks need?
  options:
  - text: Both need a queue, because a grid is searched in both
    note: For the count, does it matter in which order the rooms of a part are marked?
  - text: The first needs a queue, for the second a stack works too
    correct: true
  - text: The first works with a stack, the second needs a queue
    note: A stack follows one way to its end. Is the first way it finds to the goal always the shortest?
  reference_answer: Fewest steps means level by level. For a count, only the marks matter, and every order marks the
    same rooms.
  difficulty: 2
- key: grid-as-graph-distinguish-1
  concept: grid-as-graph
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A program works out the neighbours of a room from its row and column: up, down, left, right. The plan
    now changes in one of four ways. After which change can the links no longer all be worked out from the position
    alone?'
  options:
  - text: The plan grows to 1,000 by 1,000 squares
    note: The rule for neighbours is the same, whatever the size.
  - text: Diagonal steps are allowed as well
    note: Four more steps are still worked out from row and column.
  - text: Some rooms are filled in with rock
    note: The program already reads each square and skips rock.
  - text: Ladders join listed pairs of far rooms
    correct: true
  reference_answer: Neighbours that follow from a rule about rows and columns can be computed. Links between arbitrary
    squares must be stored.
  difficulty: 3
- key: visited-marking-distinguish-1
  concept: visited-marking
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The grid has 2 rows and 2 columns, all rooms. A breadth-first search starts top left and lets a neighbour
    join if it is not marked. Compare marking a room when it joins with marking it when it leaves. Count for the
    whole search.
  text: 'Mark on leaving: the far corner joins {{2}} times

    Mark on leaving: rooms are taken out {{5}} times

    Mark on joining: rooms are taken out {{4}} times'
  decoys:
  - '3'
  - '6'
  replies:
  - piece: '3'
    gap: 1
    note: Only two rooms lie beside the far corner, and each lets it join once.
  - piece: '6'
    gap: 2
    note: There are four rooms, and only one of them joins twice.
  - piece: '5'
    gap: 3
    note: With the mark set at once, the second neighbour sees it and adds nothing.
  reference_answer: Marked on leaving, the far corner is added by both of its neighbours. Marked on joining, each
    room is in the queue once.
  difficulty: 3
- key: counting-components-distinguish-1
  concept: counting-components
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The plan has the rows `..#.#`, `.##.#` and `##...`. A `.` is a room and a `#` is rock. Rooms are linked
    up, down, left and right only. Give three different counts.
  text: 'Separate parts: {{2}}

    Rooms in all: {{8}}

    Rooms in the largest part: {{5}}'
  decoys:
  - '3'
  - '15'
  replies:
  - piece: '3'
    gap: 1
    note: The three rooms at the top left form one part. All the other rooms connect through the bottom row.
  - piece: '15'
    gap: 2
    note: That is the number of squares. Rock is not a room.
  - piece: '3'
    gap: 3
    note: The walk that starts at row 0, column 3 goes down and along the bottom row.
  reference_answer: Each new walk adds 1 to the number of parts. The rooms that one walk marks give the size of
    that part.
  difficulty: 3
---

## The plan of a mine is a graph without lines {#grid-as-graph}
<!-- locator: Idea 1 -->
<!-- concept: grid-as-graph -->
<!-- level: beginner -->

A mine from long ago is drawn on squared paper. Each square is a **room** or solid **rock**. From a room you can walk into the room above, below, left or right of it, if there is one. You cannot walk through a corner.

Nobody has drawn any lines between the rooms. You do not need them. Stand in a room and look at the four squares around you. That tells you where you can go.

Two things can stop you:

- the square is rock
- there is no square, because you stand at the edge of the paper

If you follow the open rooms, you walk through the mine just as you walk through a family tree: along one passage to its end, then back to the last room with an open way.

What the parts stand for:

- a room is a **node**
- a step to one of the four squares is a **link**
- the paper is a **grid**, and you find a square by its row and its column

<!-- level: intermediate -->

In code, the grid is a list of rows, and `grid[row][col]` is one square. The rows are counted from the top and the columns from the left, both from 0.

```python
def open_neighbours(grid, row, col):
    found = []
    for down, right in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        r, c = row + down, col + right
        if 0 <= r < len(grid) and 0 <= c < len(grid[0]):
            if grid[r][c] == ".":
                found.append((r, c))
    return found
```

Take the rows `..#`, `#..` and `#.#`. Stand in room (1, 1), in the middle:

- Below is (2, 1), a room.
- Above is (0, 1), a room.
- On the right is (1, 2), a room.
- On the left is (1, 0), rock.

The order of the two tests matters. First ask whether the square exists, and only then look at it.

In Python, the lower limit needs special care. `grid[-1]` is not an error. It is the **last** row. Without `0 <= r`, a step up from the top row lands in the bottom row, and the result is wrong without any warning.

<!-- level: advanced -->

A graph is often stored as a dictionary of lists. Here that would be a waste: each square has at most four links, and you can work them out in O(1). Such a graph is called **implicit**. The states of a puzzle are another example.

A grid with R rows and C columns has at most R · C nodes. Between neighbours in a row there are R · (C - 1) links, and between neighbours in a column (R - 1) · C. That is fewer than 2 · R · C links. So "O(nodes + links)" becomes O(R · C).

The rule for neighbours belongs to the task. With diagonal steps, a square has up to eight neighbours. On a map that is joined at its left and right edge, the last column is a neighbour of the first one. Then `(col + 1) % C` is right on purpose. Read the task twice: a different rule changes which rooms belong together.


## The chalk mark comes first {#visited-marking}
<!-- locator: Idea 2 -->
<!-- concept: visited-marking -->
<!-- level: beginner -->

A mine is not a family tree. Passages can meet again. You leave a room, walk around a pillar of rock, and stand in the same room. Without a sign you would walk in circles for ever.

So you carry a piece of chalk and follow one rule: **mark the room at the moment you enter it.** Then look around and go on.

If you come to a door and see a mark behind it, you do not go in.

Why at the moment of entering, and not when you leave? Suppose you mark a room only when you are finished with it. You go into the next room and look back. The first room has no mark yet, so it looks new. You go in again, look at the next room, and it has no mark either. This never ends.

What the parts stand for:

- the chalk mark is an entry in a **set** of visited squares
- entering a room is the start of a call
- the rule "mark, then go on" is the order of two lines

<!-- level: intermediate -->

The set `seen` holds the pairs of row and column.

```python
def walk(grid, row, col, seen):
    if not (0 <= row < len(grid) and 0 <= col < len(grid[0])):
        return
    if grid[row][col] == "#" or (row, col) in seen:
        return
    seen.add((row, col))
    for down, right in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        walk(grid, row + down, col + right, seen)
```

The function first turns away everything that is no new room: outside, rock, already marked. Then it marks, and only then does it go on. After the call, `seen` holds all the rooms that you can reach from the start.

With two rooms side by side, (0, 0) and (0, 1):

- The call for (0, 0) marks it and calls (0, 1).
- The call for (0, 1) marks it and looks back at (0, 0). There is a mark, so this call returns at once.

If `seen.add` stood below the loop, the two rooms would call each other until Python stops with a `RecursionError`.

<!-- level: advanced -->

The same rule holds for a breadth-first search: mark a square when it **joins** the queue. If you mark it when it leaves, several neighbours can add it before its turn comes. The search still ends if you test again on taking a square out, but the queue holds the same square more than once.

**Cost:** each room is marked once, and it looks at four neighbours. So there are at most 4 · R · C steps between squares, and the time is O(R · C). The set takes O(R · C) memory.

If you may change the grid, you can write a `#` over each visited room and save the set. Ask first: the caller may still need the plan.

Recursion is risky here. A mine of 100 by 100 rooms without rock can lead to a path of 10,000 open calls, and CPython stops at about 1,000 by default. In real programs, use a list as a stack or a queue.


## Each new start is one more area {#counting-components}
<!-- locator: Idea 3 -->
<!-- concept: counting-components -->
<!-- level: beginner -->

Some parts of the mine are cut off from each other by rock. How many separate parts are there?

Go through the paper square by square, row by row, with your finger. At each square ask: is it a room **without** a mark?

- If not, move your finger on.
- If so, you have found a part that nobody has entered. Add one to your count. Then walk through this **whole** part and mark every room in it. After that, your finger goes on from where it was.

A large part has many rooms, but it is counted only once. When your finger comes to its second room, there is a mark already.

What the parts stand for:

- the finger is a loop over all squares
- the walk is a search with marks, as before
- a separate part is a **connected component**, often called an island
- the count is the number of times you had to start a new walk

<!-- level: intermediate -->

The outer loop finds the starts, and the walk does the rest.

```python
def count_parts(grid):
    seen = set()
    parts = 0
    for row in range(len(grid)):
        for col in range(len(grid[0])):
            if grid[row][col] == "." and (row, col) not in seen:
                parts += 1
                walk(grid, row, col, seen)
    return parts
```

Take the rows `..#.`, `.##.` and `#..#`:

- **Finger at (0, 0):** a new room. `parts` is 1. The walk marks (0, 0), (0, 1) and (1, 0).
- **(0, 1):** marked. **(0, 2):** rock.
- **(0, 3):** a new room. `parts` is 2. The walk marks (0, 3) and (1, 3).
- **(1, 0)** and **(1, 3):** marked.
- **(2, 1):** a new room. `parts` is 3. The walk marks (2, 1) and (2, 2).
- **(2, 2):** marked.

`seen` is created once, before both loops. A new set for each square would forget the marks, and every room would count as a part of its own.

<!-- level: advanced -->

Why is the count right? Two claims are needed. **Not too many:** a walk marks every room that can be reached from its start, so no second start falls into the same part. **Not too few:** the finger comes to every square, so each part has a first room at which a walk starts.

There are two loops and a walk inside, but the time is still O(R · C). The marks are shared, so all the walks together enter each room once. The loops add one look at each square.

The walk can bring back more than marks. If it returns the number of rooms that it has marked, you get the size of each part, and the largest one with `max`.

**Where the picture breaks down:** a person with the paper sees the separate parts at once. The program sees four squares at a time. It can know that a part is finished only when no unmarked neighbour is left anywhere in it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Flood fill](https://en.wikipedia.org/wiki/Flood_fill) on Wikipedia, the same idea as in the paint tool of a drawing program.
- [Component (graph theory)](https://en.wikipedia.org/wiki/Component_(graph_theory)) on Wikipedia, on connected parts of any graph.
- On LeetCode: Number of Islands.
