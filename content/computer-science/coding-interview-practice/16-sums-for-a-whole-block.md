---
slug: sums-for-a-whole-block
title: Sums for a whole block
objectives:
- Get the sum of any block of a grid from four stored totals
- Carry out many changes to a list with two marks for each and one walk
concepts:
- rectangle-sums
- range-updates
exercises:
- key: rectangle-sums-recall-1
  concept: rectangle-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A table of totals helps you to add up any block of a grid. Which block does each stored total cover?
  typed: true
  text: One that begins in the {{top left}} corner of the grid.
  decoys:
  - middle
  - bottom right
  accept:
  - - Top left
    - upper left
    - top-left
    - upper-left
    - left top
  reference_answer: Because all of them begin at the same corner, one can be taken away from another.
  difficulty: 1
- key: rectangle-sums-recall-2
  concept: rectangle-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: From the whole, you take away the part above the block and the part beside it. Why is that not all?
  typed: true
  text: Their common corner was taken away {{twice}}. So you {{add}} it back once.
  decoys:
  - never
  - divide
  accept:
  - - Twice
    - two times
    - 2 times
  - - Add
    - put
  reference_answer: Whole, minus above, minus beside, plus corner.
  difficulty: 1
- key: rectangle-sums-apply-1
  concept: rectangle-sums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A grid has 4 rows and 5 columns, counted from 0. A table stores the total of each block that begins at
    the top left. Now the value in row 1, column 2 changes. How many of these 20 totals are wrong now?
  answer: 9
  tolerance: 0
  reference_answer: 'Every block that ends in row 1, 2 or 3 and in column 2, 3 or 4 contains the square: 3 x 3 =
    9.'
  difficulty: 2
- key: range-updates-recall-1
  concept: range-updates
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A change adds 5 to a whole range of places. Where do you write its two marks?
  typed: true
  text: +5 at the {{first}} place, and -5 one place {{after}} the last one.
  decoys:
  - before
  - middle
  accept:
  - - First
    - starting
  - - After
    - behind
    - past
    - beyond
  reference_answer: The last place still gets the 5. So it is taken back one place later.
  difficulty: 1
- key: range-updates-recall-2
  concept: range-updates
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: All the marks are written. How do you get the values?
  typed: true
  text: Walk along the marks {{once}}, and keep a running {{total}}.
  decoys:
  - twice
  - maximum
  accept:
  - - Once
    - one time
    - 1 time
  - - Total
    - sum
  reference_answer: Each value is the sum of all the marks up to its place.
  difficulty: 1
- key: range-updates-apply-1
  concept: range-updates
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The places 0 to 9 all hold 0. Add 4 to places 2 to 7. Add 3 to places 5 to 9. Take 1 away from places
    0 to 5. What does place 5 hold in the end?
  answer: 6
  tolerance: 0
  reference_answer: 'All three ranges contain place 5: 4 + 3 - 1 = 6. The third change ends exactly there, so it
    still counts.'
  difficulty: 2
- key: rectangle-sums-connect-1
  concept: rectangle-sums
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A row of beds gets water from 1,000 pipes. After that, there are 1,000 questions such as "How many litres
    went to beds 20 to 80 together?" Which plan is best?
  options:
  - text: Marks, one walk for the values, then stored totals
    correct: true
  - text: Stored totals first, and a correction for each pipe
    note: Each pipe changes nearly all the totals behind it. That is the slow way again.
  - text: Only the marks, and add up the marks from 20 to 80
    note: Marks are changes and not litres. The mark of a pipe that begins at bed 5 would be missing.
  reference_answer: 'Many changes first: marks. Many questions after that: stored totals. Each tool does its own
    half.'
  difficulty: 3
- key: rectangle-sums-do-1
  concept: rectangle-sums
  kind: check
  dimension: application
  format: blanks
  prompt: A table stores the total of the first rows and columns of a grid. You want the block of rows 2 to 4 and
    columns 1 to 3, all counted from 0. Which stored totals do you need?
  text: |-
    The whole: the first {{5}} rows and the first 4 columns.
    Take away the part above: the first {{2}} rows and the first 4 columns.
    Take away the part beside: the first 5 rows and the first {{1}} column.
    Add the corner: the first 2 rows and the first column.
  decoys:
  - '4'
  - '3'
  replies:
  - piece: '4'
    gap: 1
    note: Rows 0 to 4 are five rows. With 4, the last row of the block is missing.
  - piece: '3'
    gap: 1
    note: This is the height of the block. But the stored total begins at row 0.
  - piece: '3'
    gap: 2
    note: Row 2 belongs to the block. How many rows lie above it?
  reference_answer: Count how many rows and columns come before the block, and how many there are up to its end.
  difficulty: 2
- key: rectangle-sums-do-2
  concept: rectangle-sums
  kind: check
  dimension: application
  format: numeric
  prompt: 'Stored totals of a grid: 57 up to the end of the block, 20 for the part above it, 24 for the part beside
    it, 9 for their common corner. What is the sum of the block?'
  answer: 22
  tolerance: 0
  reference_answer: '57 - 20 - 24 = 13, and then the corner comes back: 13 + 9 = 22.'
  difficulty: 2
- key: rectangle-sums-do-3
  concept: rectangle-sums
  kind: check
  dimension: application
  format: fix
  prompt: '`t` holds the stored totals of the grid 2, 1 and 4, 5. `block([[0, 0, 0], [0, 2, 3], [0, 6, 12]], 1,
    2, 1, 2)` must return `5`, but it returns `3`. Find the line and repair it.'
  code: true
  lines:
  - 'def block(t, r1, r2, c1, c2):'
  - '    whole = t[r2][c2]'
  - '    above = t[r1][c2]'
  - '    beside = t[r2][c1]'
  - '    corner = 0'
  - '    return whole - above - beside + corner'
  wrong: 4
  fix: '    corner = t[r1][c1]'
  decoys:
  - '    corner = t[r2][c2]'
  - '    corner = -t[r1][c1]'
  replies:
  - piece: '    corner = t[r2][c2]'
    note: This is the whole once more. For `[[0, 0, 0], [0, 2, 3], [0, 6, 12]]` it returns `15`.
  - piece: '    corner = -t[r1][c1]'
    note: Now the corner is taken away three times. For `[[0, 0, 0], [0, 2, 3], [0, 6, 12]]` it returns `1`.
  reference_answer: 12 - 3 - 6 takes the 2 away twice. 3 + 2 = 5, and that is the last square of the grid.
  difficulty: 2
- key: rectangle-sums-solve-4
  concept: rectangle-sums
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: '`t[r][c]` is the total of the first `r` rows and `c` columns. `totals([[2, 1], [4, 5]])` returns `[[0,
    0, 0], [0, 2, 3], [0, 6, 12]]`. Complete the code that builds the table.'
  code: true
  text: |-
    def totals(grid):
        rows, cols = len(grid), len(grid[0])
        t = [[0] * (cols + 1) for _ in range(rows + 1)]
        for r in range(rows):
            for c in range(cols):
                above = {{t[r][c + 1]}}
                beside = t[r + 1][c]
                corner = {{t[r][c]}}
                t[r + 1][c + 1] = above + beside {{- corner}} + grid[r][c]
        return t
  decoys:
  - + corner
  - grid[r][c + 1]
  replies:
  - piece: + corner
    gap: 3
    note: The corner is in both parts already, so it must go away once. For `[[2, 1], [4, 5]]` this returns `[[0,
      0, 0], [0, 2, 3], [0, 6, 16]]`.
  - piece: grid[r][c + 1]
    gap: 1
    note: You need a total here, not a single value. For `[[2, 1], [4, 5]]` this stops with an `IndexError`.
  reference_answer: The totals above and beside both contain the corner. Added up, they count it twice.
  difficulty: 2
- key: rectangle-sums-solve-5
  concept: rectangle-sums
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: You have a table of totals from the top left corner, and nothing else. Which questions about a block can
    four looks answer?
  groups:
    Four looks answer it:
    - How many tickets were sold in the block?
    - What is the average of the block?
    They do not:
    - What is the highest number in the block?
    - Does any section of the block have 0 tickets?
  replies:
  - piece: How many tickets were sold in the block?
    note: 'This is a sum: whole, minus two parts, plus the corner.'
  - piece: What is the average of the block?
    note: The sum, divided by the number of sections. You know its rows and columns.
  - piece: What is the highest number in the block?
    note: A block with the sum 10 can hold 10 and 0, or 5 and 5.
  - piece: Does any section of the block have 0 tickets?
    note: The sum does not show how the tickets are spread.
  reference_answer: Totals know sums, and what follows from a sum. They do not know the single values.
  difficulty: 3
- key: rectangle-sums-solve-6
  concept: rectangle-sums
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: 24 guests come to a dinner. 10 of them eat no meat, and 8 eat no nuts. 3 guests are in both of these groups.
    How many guests eat everything?
  answer: 9
  tolerance: 0
  unit: guests
  reference_answer: '24 - 10 - 8 takes the 3 guests away twice. So they are added back once: 6 + 3 = 9.'
  difficulty: 3
- key: range-updates-do-1
  concept: range-updates
  kind: check
  dimension: application
  format: blanks
  prompt: There are six places, 0 to 5, and they all hold 0. Job 1 adds 4 to places 1 and 2. Job 2 adds 3 to places
    2 to 4. Complete the notes.
  text: |-
    Mark at place 2: {{3}}
    Mark at place 3: {{-4}}
    Mark at place 5: {{-3}}
    Value of place 2 after the walk: {{7}}
  decoys:
  - '4'
  - '0'
  replies:
  - piece: '7'
    gap: 1
    note: This is the value after the walk. Which job *begins* at place 2?
  - piece: '4'
    gap: 1
    note: Job 1 begins at place 1, so its mark stands there.
  - piece: '0'
    gap: 2
    note: Something ends just before place 3. Which job reaches only to place 2?
  - piece: '3'
    gap: 4
    note: Job 1 is still on at place 2, because 2 is its last place.
  reference_answer: The marks are 0, 4, 3, -4, 0, -3. The running total is 0, 4, 7, 3, 3, 0.
  difficulty: 2
- key: range-updates-do-2
  concept: range-updates
  kind: check
  dimension: application
  format: fix
  prompt: The job `(1, 2, 5)` adds 5 to the places 1 and 2. `after(4, [(1, 2, 5)])` must return `[0, 5, 5, 0]`,
    but it returns `[0, 5, 0, 0]`. Find the line and repair it.
  code: true
  lines:
  - 'def after(n, jobs):'
  - '    marks = [0] * (n + 1)'
  - '    for first, last, extra in jobs:'
  - '        marks[first] += extra'
  - '        marks[last] -= extra'
  - '    for place in range(1, n):'
  - '        marks[place] += marks[place - 1]'
  - '    return marks[:n]'
  wrong: 4
  fix: '        marks[last + 1] -= extra'
  decoys:
  - '        marks[last + 1] += extra'
  - '        marks[last + 1] = 0'
  replies:
  - piece: '        marks[last + 1] += extra'
    note: The change must be taken back, not added once more. For `4` places it returns `[0, 5, 5, 10]`.
  - piece: '        marks[last + 1] = 0'
    note: Nothing takes the 5 back. For `4` places it returns `[0, 5, 5, 5]`.
  reference_answer: Place 2 is the last one that gets the 5. So the 5 is taken back at place 3.
  difficulty: 2
- key: range-updates-do-3
  concept: range-updates
  kind: check
  dimension: application
  format: choice
  prompt: 'A job adds 5 to places 1 to 3. The marks are written, but nobody has walked along them yet. Ben reads
    0 at place 2 and says: "Here a 5 is missing." What is right?'
  options:
  - text: 'Nothing is missing: the walk brings the 5 to place 2'
    correct: true
  - text: 'Ben is right: each place from 1 to 3 needs a mark'
    note: Then the walk would add 5 three times. Place 3 would hold 15.
  - text: 'Ben is right: the 5 belongs in the middle of the range'
    note: The mark says where a change *begins*. This job begins at place 1.
  reference_answer: 'A mark is not a value. It says: "From here on, 5 more."'
  difficulty: 2
- key: range-updates-solve-4
  concept: range-updates
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: The marks are ready. `first_wet([0, 5, 2, 0, -5, 0, -2], 6)` returns `2`, the first bed with at least
    6 litres. Put the lines in order. Two lines are left over.
  code: true
  items:
  - 'def first_wet(marks, limit):'
  - '    total = 0'
  - '    for bed, mark in enumerate(marks):'
  - '        total = total + mark'
  - '        if total >= limit:'
  - '            return bed'
  - '    return None'
  decoys:
  - '        total = mark'
  - '        if mark >= limit:'
  replies:
  - piece: '        total = mark'
    note: This forgets all the marks before it. For `[0, 5, 2, 0, -5, 0, -2]` it returns `None`.
  - piece: '        if mark >= limit:'
    note: A mark is only the change at this bed. For `[0, 5, 2, 0, -5, 0, -2]` it returns `None`.
  reference_answer: The total is 0, 5, 7 and so on. At bed 2 it reaches the limit for the first time.
  difficulty: 2
- key: range-updates-solve-5
  concept: range-updates
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: 'Which tool fits: stored totals, or marks at both ends?'
  groups:
    Stored totals:
    - The sales are fixed, and many questions ask for sums
    - Each day's rain is known. How much fell from May to July?
    Marks at both ends:
    - 500 sales each lower the price for some days. List all prices
    - Each guest books several nights. How full is each night?
  replies:
  - piece: The sales are fixed, and many questions ask for sums
    note: The values stay. Each question is about a range.
  - piece: Each day's rain is known. How much fell from May to July?
    note: One range, one sum, and nothing changes.
  - piece: 500 sales each lower the price for some days. List all prices
    note: Each sale is a change to a range, and the prices are read at the end.
  - piece: Each guest books several nights. How full is each night?
    note: Each booking adds 1 to a range of nights.
  reference_answer: Ask what comes in ranges. If the *questions* do, store totals. If the *changes* do, use marks.
  difficulty: 3
- key: range-updates-solve-6
  concept: range-updates
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: In a text of 1,000 words, the words 10 to 500 should be bold. How do you store this with little work?
  options:
  - text: '"Bold on" before word 10, "bold off" after word 500'
    correct: true
  - text: A note "bold" at each of the 491 words
    note: 'This works, but it is the slow way: one note for each place.'
  - text: '"Bold on" before word 10, and nothing else'
    note: Then all words up to the end are bold.
  reference_answer: Two marks and one walk. Whoever reads the text from the start knows at each word whether it
    is bold.
  difficulty: 3
---

## Four corners are enough {#rectangle-sums}
<!-- locator: Idea 1 -->
<!-- concept: rectangle-sums -->
<!-- level: beginner -->

A small hall has 3 rows of 3 sections. The tickets sold are 2, 1, 3 in the first row, then 4, 5, 1, then 1, 2, 5. Mia asks again and again: "How many are in *this* block?"

Sam prepares a table with the total of each block that begins in the **top left** corner.

Mia points at the four sections at the bottom right. The whole hall has 24, the row above the block 6, and the column beside it 7. 24 - 6 - 7 = 11. But the corner section, with 2 tickets, was taken away **twice**. So Sam adds it back once: 13. Check: 5 + 1 + 2 + 5 = 13.

Cut a strip off the top of a paper, and one off its left side: the corner goes only once. Numbers let you take it away twice.

<!-- level: intermediate -->

The tickets sold in a hall are 2, 1, 3, then 4, 5, 1, then 1, 2, 5. How many are in the four sections at the bottom right?

`t[r][c]` stores the total of the first `r` rows and the first `c` columns. Any block from row `r1` up to but not including `r2`, and the same for the columns, needs only **four** of these totals:

```python
def block(t, r1, r2, c1, c2):
    whole = t[r2][c2]
    above = t[r1][c2]
    beside = t[r2][c1]
    corner = t[r1][c1]
    return (whole - above - beside
            + corner)
```

`block(t, 1, 3, 1, 3)` is 24 - 6 - 7 + 2 = 13. The part above and the part beside share a corner. It is taken away twice, so it is added back once.

If you cut both strips off a paper, the corner goes only once. Numbers do not warn you.

<!-- level: advanced -->

The same idea builds the table. The total up to a square is its own value, plus the total above, plus the total beside, minus the corner that both contain. A row and a column of zeros at the start save every `if` at the edge.

**Cost:** for R rows and C columns, the table takes about R x C steps, once. After that, each question takes 4 looks, whether the block has 4 squares or a million.

**When it does not fit:**

- **The values change.** One new value changes every total below and to the right of it.
- **You want the highest value.** A highest value cannot be taken away again.

In a round, test a block at the edge and a block of one square. A single square must give its own value back.


## On here, off there {#range-updates}
<!-- locator: Idea 2 -->
<!-- concept: range-updates -->
<!-- level: beginner -->

Six flower beds, numbered 0 to 5, get water from many pipes. Pipe A gives 5 litres to each of the beds 1 to 3. Pipe B gives 2 litres to the beds 2 to 5.

Ben adds the water at each bed of each pipe. Sam writes only **two marks** for a pipe. Pipe A: +5 at its first bed, 1, and -5 one place **after** its last, at 4. Pipe B: +2 at bed 2 and -2 at place 6, behind the last bed.

Then Sam walks along the marks **once**, with a running **total**: 0, 5, 7, 7, 2, 2. That is the water for each bed.

It is like the heating: "on at 6", "off at 9", and no note for each minute. But you know the result only after all the notes are written.

<!-- level: intermediate -->

Six beds, 0 to 5. Pipe A gives 5 litres to beds 1 to 3, pipe B gives 2 litres to beds 2 to 5. Do not walk along each pipe. **Write each change at its first place, and take it back right after its last place:**

```python
def water(n, pipes):
    marks = [0] * (n + 1)
    for first, last, extra in pipes:
        marks[first] += extra
        marks[last + 1] -= extra
    for bed in range(1, n):
        marks[bed] += marks[bed - 1]
    return marks[:n]
```

The marks are 0, 5, 2, 0, -5, 0, -2. One walk with a running total turns them into 0, 5, 7, 7, 2, 2.

Heating works like this too: one note for "on", one for "off", and none for the minutes between. But read the values only after the last note is written.

<!-- level: advanced -->

**Cost:** two marks for each change and one walk. With 1,000 pipes along up to 10,000 beds, this is about 12,000 steps in place of up to 10 million.

**Why `last + 1`?** The last bed still gets water. So the change ends one place later. The list needs one extra place for changes that reach the end.

**The other way round:** running totals turn marks into values. Differences of neighbours turn values into marks. So values that exist before the pipes come can be written as marks too.

**When it does not fit:** a question comes after each change. Then each question needs a new walk.

"One long booking" in Code Patterns sorts such events by time. Here the places are numbered, so nothing is sorted.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Summed-area table](https://en.wikipedia.org/wiki/Summed-area_table), on Wikipedia: the table of totals, as it is used for pictures.
- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, sections 9.1 and 9.4: sums of blocks, and changes to a whole range.
- The lessons "Two receipts" and "One long booking" in [Code Patterns](/pathways/code-patterns): running totals in one row, and plus and minus for people who come and go.
