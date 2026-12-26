---
slug: grids-with-a-rule
title: Grids with a rule
objectives:
- Find a key that is equal for exactly the squares on one line or in one box
- Walk round a grid from the edge to the middle without reading a square twice
concepts:
- grid-line-keys
- shrinking-borders
exercises:
- key: grid-line-keys-recall-1
  concept: grid-line-keys
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You go one square down and one to the right in a grid. What stays the same?
  typed: true
  text: Row {{minus}} column stays the same, because both grow by {{1}}.
  decoys:
  - plus
  - '2'
  accept:
  - - Minus
    - '-'
    - take away
  - []
  reference_answer: So `row - col` is a key for this falling line. On a rising line, `row + col` stays the same.
  difficulty: 1
- key: grid-line-keys-recall-2
  concept: grid-line-keys
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What makes a good key for a line in a grid?
  typed: true
  text: All squares on the line have the {{same}} key, and each other line has a {{different}} one.
  decoys:
  - longest
  - sorted
  accept:
  - - Same
    - equal
    - identical
  - - Different
    - distinct
    - separate
    - unique
  reference_answer: Test a key on two squares that belong together, and on two that do not.
  difficulty: 1
- key: grid-line-keys-apply-1
  concept: grid-line-keys
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A grid has 6 rows and 9 columns, both counted from 0. Its boxes have 2 rows and 3 columns each. The boxes
    are counted from 0, row by row, from left to right. In which box is the square in row 5, column 4?
  answer: 7
  tolerance: 0
  reference_answer: The square is in row 2 of the boxes and in column 1. Each row of boxes has 3 boxes, so 2 x 3
    + 1 = 7.
  difficulty: 2
- key: shrinking-borders-recall-1
  concept: shrinking-borders
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You read the top row of the unread part. What do you do with the border, and why?
  typed: true
  text: '`top` moves {{down}} by one, so that no square is read {{twice}}.'
  decoys:
  - up
  - first
  accept:
  - - Down
    - downwards
    - in
    - inwards
  - - Twice
    - again
    - two times
    - 2 times
  reference_answer: 'The border always tells the truth: from `top` on, everything is unread.'
  difficulty: 1
- key: shrinking-borders-recall-2
  concept: shrinking-borders
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Before you read the bottom row, you test whether an unread row is left. What could go wrong without this
    test?
  typed: true
  text: The unread part may be a {{single}} row. Then top and bottom are the {{same}} row, and it is read twice.
  decoys:
  - longer
  - first
  accept:
  - - Single
    - one
  - - Same
    - very same
  reference_answer: The same can happen with one column. Then the left side needs its own test.
  difficulty: 1
- key: shrinking-borders-apply-1
  concept: shrinking-borders
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A grid has 4 rows: 1 2 3, then 4 5 6, then 7 8 9, then 10 11 12. You start at 1 and read it clockwise,
    from the edge to the middle. Which number do you read last?'
  answer: 8
  tolerance: 0
  reference_answer: The edge is 1, 2, 3, 6, 9, 12, 11, 10, 7, 4. The column 5, 8 is left, and it is read downwards.
  difficulty: 2
- key: shrinking-borders-connect-1
  concept: shrinking-borders
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A grid has 7 rows and 7 columns, counted from 0. The walk reads one ring after the other. You want a key
    that is equal for exactly the squares of one ring. Which one fits?
  options:
  - text: The smallest of row, column, 6 - row and 6 - column
    correct: true
  - text: The smaller one of row and column
    note: This forgets the right side and the bottom. (3, 6) lies on the edge, but it gets 3.
  - text: The sum of the distances to all four sides
    note: Distances to opposite sides always add up to 6. So each square gets 12.
  reference_answer: The distance to the nearest side is 0 on the edge, 1 on the next ring, and 3 in the middle.
  difficulty: 3
- key: grid-line-keys-do-1
  concept: grid-line-keys
  kind: check
  dimension: application
  format: blanks
  prompt: Rows and columns are counted from 0. Complete the keys for the square in row 2, column 5.
  text: |-
    Falling line: row minus column is {{-3}}.
    Rising line: row plus column is {{7}}.
    Boxes of 3 by 3, counted from 0: it lies in row 0 of the boxes, and in column {{1}}.
  decoys:
  - '3'
  - '2'
  replies:
  - piece: '3'
    gap: 1
    note: 'This is column minus row. The order counts: 2 - 5.'
  - piece: '2'
    gap: 3
    note: 2 is what is left over when you divide 5 by 3. Count the whole boxes before it.
  - piece: '1'
    gap: 2
    note: Add the row and the column.
  reference_answer: Three keys for one square. Each says to which line or box it belongs.
  difficulty: 2
- key: grid-line-keys-do-2
  concept: grid-line-keys
  kind: check
  dimension: application
  format: sort
  prompt: Rows and columns are counted from 0. On which kind of line do the two squares lie together?
  groups:
    Falling:
    - (1, 4) and (3, 6)
    - (0, 2) and (5, 7)
    Rising:
    - (1, 4) and (3, 2)
    - (6, 0) and (2, 4)
    Neither:
    - (1, 4) and (2, 6)
    - (3, 3) and (4, 1)
  replies:
  - piece: (1, 4) and (3, 6)
    note: 1 - 4 and 3 - 6 are both -3.
  - piece: (0, 2) and (5, 7)
    note: 0 - 2 and 5 - 7 are both -2.
  - piece: (1, 4) and (3, 2)
    note: 1 + 4 and 3 + 2 are both 5.
  - piece: (6, 0) and (2, 4)
    note: 6 + 0 and 2 + 4 are both 6.
  - piece: (1, 4) and (2, 6)
    note: The differences are -3 and -4, and the sums are 5 and 8.
  - piece: (3, 3) and (4, 1)
    note: The differences are 0 and 3, and the sums are 6 and 5.
  reference_answer: You need no drawing. Two small sums decide it.
  difficulty: 2
- key: grid-line-keys-do-3
  concept: grid-line-keys
  kind: check
  dimension: application
  format: fix
  prompt: A grid of 9 by 9 has boxes of 3 by 3. The boxes are counted from 0, row by row. `box_of(4, 7)` must return
    `5`, but it returns `11`. Find the line and repair it.
  code: true
  lines:
  - 'def box_of(row, col):'
  - '    down = row // 3'
  - '    across = col // 3'
  - '    return down * 9 + across'
  wrong: 3
  fix: '    return down * 3 + across'
  decoys:
  - '    return down + across'
  - '    return across * 3 + down'
  replies:
  - piece: '    return down + across'
    note: Many boxes would share a number. For row `4`, column 7 this returns `3`, and box 3 lies elsewhere.
  - piece: '    return across * 3 + down'
    note: This counts the boxes column by column. For row `4`, column 7 it returns `7`.
  reference_answer: Above this box lies one full row with 3 boxes, and not with 9.
  difficulty: 2
- key: grid-line-keys-solve-4
  concept: grid-line-keys
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: '`busiest_line([(0, 1), (1, 2), (3, 2)])` returns `2`, the most red tiles on one falling line. Put the
    lines in order. Two lines are left over.'
  code: true
  items:
  - 'def busiest_line(red):'
  - '    count = {}'
  - '    for row, col in red:'
  - '        key = row - col'
  - '        count[key] = count.get(key, 0) + 1'
  - '    return max(count.values(), default=0)'
  decoys:
  - '        key = row + col'
  - '        key = abs(row - col)'
  replies:
  - piece: '        key = row + col'
    note: This is the key for rising lines. For `[(0, 1), (1, 2), (3, 2)]` it returns `1`.
  - piece: '        key = abs(row - col)'
    note: -1 and 1 become equal, but they are two lines. For `[(0, 1), (1, 2), (3, 2)]` it returns `3`.
  reference_answer: One counter for each line, and the key finds the counter.
  difficulty: 2
- key: grid-line-keys-solve-5
  concept: grid-line-keys
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Two squares of a grid are given. Is a key from row and column enough, or must you walk from square to
    square?
  groups:
    A key is enough:
    - Do they lie in the same column?
    - Do they lie in the same box of 3 by 3?
    You must walk:
    - Can you get from one to the other round the rocks?
    - Do they belong to the same patch of red tiles?
  replies:
  - piece: Do they lie in the same column?
    note: Compare the two column numbers.
  - piece: Do they lie in the same box of 3 by 3?
    note: Two divisions for each square tell you.
  - piece: Can you get from one to the other round the rocks?
    note: This depends on all the squares between them.
  - piece: Do they belong to the same patch of red tiles?
    note: The patch can have any shape, so no formula knows it.
  reference_answer: A key works when the place alone decides. What stands in the other squares must not matter.
  difficulty: 3
- key: grid-line-keys-solve-6
  concept: grid-line-keys
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: The days of a year are counted from 0, and day 0 is a Monday. Which value is equal for exactly the days
    of the same week?
  options:
  - text: '`day // 7`'
    correct: true
  - text: '`day % 7`'
    note: This is equal for all Mondays, whatever their week.
  - text: '`day - 7`'
    note: This is the same day one week earlier. Each day gets a value of its own.
  reference_answer: Days 0 to 6 give 0, and days 7 to 13 give 1. A week is a box with 7 squares.
  difficulty: 3
- key: shrinking-borders-do-1
  concept: shrinking-borders
  kind: check
  dimension: application
  format: order
  prompt: One round of the walk begins at the top left and goes clockwise. Put its steps in order. One step is left
    over.
  items:
  - Read the top row, and move `top` down
  - Read the right side, and move `right` to the left
  - 'If a row is left: read the bottom, and move `bottom` up'
  - 'If a column is left: read the left side, and move `left`'
  decoys:
  - Move all four borders in by one
  replies:
  - piece: Move all four borders in by one
    note: Each border moves after its own side. If all move at once, the corners are read twice or never.
  - piece: Read the right side, and move `right` to the left
    before: Read the top row, and move `top` down
    note: The walk begins at the top left and goes to the right first.
  - piece: 'If a row is left: read the bottom, and move `bottom` up'
    before: Read the right side, and move `right` to the left
    note: Clockwise, the right side comes before the bottom.
  - piece: 'If a column is left: read the left side, and move `left`'
    before: 'If a row is left: read the bottom, and move `bottom` up'
    note: Clockwise, the bottom comes before the left side.
  reference_answer: Read a side, move its border. After four sides, the same steps begin again further in.
  difficulty: 2
- key: shrinking-borders-do-2
  concept: shrinking-borders
  kind: check
  dimension: application
  format: choice
  prompt: In the middle of a walk, the borders are `top` 2, `bottom` 2, `left` 1 and `right` 3. What must the walk
    still read?
  options:
  - text: Three squares, each of them once
    correct: true
  - text: Three squares, and two of them again on the way back
    note: This happens when the test before the bottom row is missing.
  - text: Nothing, because `top` and `bottom` are equal
    note: Both borders still count as unread. If they are equal, one row is left.
  reference_answer: Row 2, columns 1, 2 and 3. The top side reads them, and then no row is left.
  difficulty: 2
- key: shrinking-borders-do-3
  concept: shrinking-borders
  kind: check
  dimension: application
  format: fix
  prompt: '`edge` reads the outer ring of a grid, clockwise. Each row has at least two squares. `edge([[5, 6, 7]])`
    must return `[5, 6, 7]`, but it returns `[5, 6, 7, 6, 5]`. Find the line and repair it.'
  code: true
  lines:
  - 'def edge(grid):'
  - '    path = grid[0] + [row[-1] for row in grid[1:]]'
  - '    if len(grid) >= 1:'
  - '        path += grid[-1][:-1][::-1]'
  - '    path += [row[0] for row in grid[1:-1][::-1]]'
  - '    return path'
  wrong: 2
  fix: '    if len(grid) > 1:'
  decoys:
  - '    if len(grid) > 2:'
  - '    if len(grid[0]) > 1:'
  replies:
  - piece: '    if len(grid) > 2:'
    note: With two rows, the bottom is a row of its own. For `[[1, 2], [3, 4]]` this returns `[1, 2, 4]`.
  - piece: '    if len(grid[0]) > 1:'
    note: This counts the columns. For `[[5, 6, 7]]` it still returns `[5, 6, 7, 6, 5]`.
  reference_answer: With a single row, the bottom row is the top row. There must be a second row before you read
    one.
  difficulty: 2
- key: shrinking-borders-solve-4
  concept: shrinking-borders
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: '`walk_round([[1, 2, 3], [4, 5, 6]])` returns `[1, 2, 3, 6, 5, 4]`. Complete the walk from the edge to
    the middle.'
  code: true
  text: |-
    def walk_round(grid):
        top, left, path = 0, 0, []
        bottom, right = len(grid) - 1, len(grid[0]) - 1
        while top <= bottom and left <= right:
            path += grid[top][left:right + 1]
            top = {{top + 1}}
            for row in grid[top:bottom + 1]:
                path.append(row[right])
            right = {{right - 1}}
            if {{top <= bottom}}:
                path += grid[bottom][left:right + 1][::-1]
                bottom = bottom - 1
            if left <= right:
                for row in grid[top:bottom + 1][::-1]:
                    path.append(row[left])
                left = left + 1
        return path
  decoys:
  - left <= right
  - right + 1
  replies:
  - piece: left <= right
    gap: 3
    note: This asks for a column, but the bottom side needs a row. For `[[1, 2, 3]]` it returns `[1, 2, 3, 2, 1]`.
  - piece: right + 1
    gap: 2
    note: This border must move in, not out. For `[[1, 2, 3], [4, 5, 6]]` it returns `[1, 2, 3, 6, 6, 5, 4]`.
  reference_answer: Each border moves as soon as its side is read, and the next side already uses the new value.
  difficulty: 2
- key: shrinking-borders-solve-5
  concept: shrinking-borders
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Are four borders enough, or do you need a mark for each square that is read?
  groups:
    Four borders:
    - Read a full grid ring by ring
    - Read only the two outer rings
    A mark for each square:
    - Walk through rooms with rocks in the way
    - Turn right at each red tile, and stop at a known square
  replies:
  - piece: Read a full grid ring by ring
    note: The unread part is always a rectangle.
  - piece: Read only the two outer rings
    note: This is the same walk, stopped after two rounds.
  - piece: Walk through rooms with rocks in the way
    note: The rooms you have seen can have any shape.
  - piece: Turn right at each red tile, and stop at a known square
    note: The tiles decide the way, so four numbers cannot describe it.
  reference_answer: Four borders can describe only a rectangle. For any other shape, you need marks.
  difficulty: 3
- key: shrinking-borders-solve-6
  concept: shrinking-borders
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A terrace has 9 rows of 6 stone slabs. Each day, you take away all the slabs at the edge of what is left.
    On which day do you take away the last slab?
  answer: 3
  tolerance: 0
  reference_answer: 9 by 6, then 7 by 4, then 5 by 2. On the third day, the last two columns are both at the edge.
  difficulty: 3
---

## A name for each line {#grid-line-keys}
<!-- locator: Idea 1 -->
<!-- concept: grid-line-keys -->
<!-- level: beginner -->

A floor has 9 rows of 9 tiles. Rows and columns are counted from 0. Some tiles are red. Mia asks: "Do two red tiles lie on the same falling line?" A falling line goes down and to the right.

Sam looks at one such line: (2, 5), (3, 6), (4, 7). Each step adds 1 to the row and 1 to the column. So row **minus** column stays the same: -3.

So -3 is the **key** of this line. Red tiles with the same key share a line, and each other line has a different key.

Boxes of 3 by 3 have keys too. Count how many whole boxes come before the tile. For (4, 7) that is 1 above and 2 to the left.

Two cinema tickets with "row F" share a key as well. But a key must be the same for *exactly* the squares that belong together.

<!-- level: intermediate -->

A floor has 9 rows of 9 tiles, counted from 0. Do two red tiles lie on one falling line, down and to the right? One step along it adds 1 to the row and 1 to the column. So `row - col` never changes: (2, 5), (3, 6) and (4, 7) all give -3.

```python
def share_a_line(red):
    seen = set()
    for row, col in red:
        key = row - col
        if key in seen:
            return True
        seen.add(key)
    return False
```

A **key** is a value that is equal for exactly the squares that belong together. More keys:

- **Rising line:** `row + col`
- **Box of 3 by 3:** `row // 3` and `col // 3`. For (4, 7) this is 1 and 2.

"Row F" on a cinema ticket is such a key. But a label can also be too wide: "red" fits tiles from everywhere.

<!-- level: advanced -->

How do you find a key? Ask what one step changes, and look for a sum or a difference that stays the same.

- **One number for a box:** `row // 3 * 3 + col // 3`. Each row of boxes has 3 boxes, so (4, 7) lies in box 1 x 3 + 2 = 5.
- **Several rules at once:** row 3 and box 3 are both called 3. Use one set for each rule.
- **Keys below 0:** a set or a dictionary takes -3. In a list, `count[-3]` reads the third place from the end, without any error.

In a round, say why the key fits: "One step adds 1 to both, so the difference stays." The cost is one look for each red tile, however long the lines are.


## Round and round, inwards {#shrinking-borders}
<!-- locator: Idea 2 -->
<!-- concept: shrinking-borders -->
<!-- level: beginner -->

The numbers 1 to 12 stand in 3 rows of 4. Mia wants them in the order of a walk: along the edge, clockwise, and then inwards.

Sam keeps four **borders**: the first and the last row that are still unread, and the first and the last column. Sam reads the top row: 1, 2, 3, 4. This row is done, so the top border moves down by one. No square will be read twice.

Then come the right side, the bottom and the left side. That leaves only 6 and 7.

It is like peeling an onion. But the last layer of a grid can be a single row. Then top and bottom are the *same* row! So Sam first asks: "Is there still an unread row?"

<!-- level: intermediate -->

Read this grid clockwise, from the edge to the middle: 1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7.

```python
grid = [[1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12]]
```

Four **borders** say what is still unread: `top` and `bottom` for the rows, `left` and `right` for the columns. Read one side, then move its border in by one. Go on while `top <= bottom` and `left <= right`.

In the second round only 6 and 7 are left, a single row. The top side reads it, and `top` moves down. Now the bottom side needs a test:

```python
if top <= bottom:
    row = grid[bottom]
    side = row[left:right + 1]
    path += side[::-1]
    bottom = bottom - 1
```

Without the `if`, the 6 is read twice. An onion has a layer all round, but the last layer of a grid can be one row or one column.

<!-- level: advanced -->

One sentence keeps this code right: "Everything outside the borders is read, and nothing inside them is." Check it after each side, and not only after each round.

**Tests:** 3 by 4, one row, one column, one square. A grid of 3 by 3 is a bad test. Its middle is a single square, and `right` has moved past it when the bottom side comes. So a missing test for the row does not show.

**Cost:** each square is read once, so rows times columns. On top of the result you keep only four numbers.

**Another way:** walk until you meet a square that is read, and turn right. This needs a mark for each square.

In a round, say whether your borders still count as unread. Mixing the two is the usual slip.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Main diagonal](https://en.wikipedia.org/wiki/Main_diagonal), on Wikipedia: names for the slanted lines of a grid.
- [Integer division and remainder](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex), in the Python documentation: what `//` does.
- The lessons "The directory of values" and "Mark every room" in [Code Patterns](/pathways/code-patterns): keys for groups, and walks from square to square.
