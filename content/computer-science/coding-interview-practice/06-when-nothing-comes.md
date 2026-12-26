---
slug: when-nothing-comes
title: When nothing comes
objectives:
- Drop one demand of a hard task, solve the rest, and put the demand back
- Split a task by asking what the last step of a finished answer could have been
concepts:
- easier-version-first
- start-from-the-last-step
exercises:
- key: easier-version-first-recall-1
  concept: easier-version-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You are stuck and want an easier version. What do you do first, and what must follow at the end?
  typed: true
  text: Drop one {{demand}} and solve the rest. At the end, put it {{back}}.
  decoys:
  - answer
  - aside
  accept:
  - - Demand
    - requirement
    - condition
    - rule
    - constraint
    - restriction
  - - Back
    - back in
    - in again
  reference_answer: The easier version is only a step. The full task is solved when the demand is back.
  difficulty: 1
- key: easier-version-first-recall-2
  concept: easier-version-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The task is the largest square of free seats in a hall. Sam's easier version has only one row.
  typed: true
  text: In one row, Sam looks for the longest {{run}} of free seats. With two rows, a place counts only if it is
    free in {{both}}.
  decoys:
  - first
  - none
  accept:
  - - Run
    - stretch
    - sequence
    - series
    - streak
    - line
    - chain
  - - Both
    - both rows
    - each
    - each row
  reference_answer: One row is a task that Sam can already solve. Then the rows come back, one after the other.
  difficulty: 1
- key: easier-version-first-apply-1
  concept: easier-version-first
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A hall has two rows. `1` is a free seat. The rows are `11101` and `01111`. What is the side of the largest
    square of free seats?
  answer: 2
  tolerance: 0
  reference_answer: 'Free in both rows: `01101`. The longest run is 2, and there are 2 rows. So the side is 2.'
  difficulty: 2
- key: start-from-the-last-step-recall-1
  concept: start-from-the-last-step
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You start from the last step. What does each possible last step leave behind?
  typed: true
  text: Each one leaves a {{smaller}} task of the {{same}} kind.
  decoys:
  - larger
  - other
  accept:
  - - Smaller
    - shorter
    - easier
    - simpler
    - reduced
  - - Same
    - original
  reference_answer: Because the kind is the same, you can ask the same question again, until nothing is left.
  difficulty: 1
- key: start-from-the-last-step-recall-2
  concept: start-from-the-last-step
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You know how many shelves end with a short board, and how many end with a long one. How do you get the
    number of all shelves?
  typed: true
  text: You {{add}} the two numbers, because each shelf has exactly {{one}} last board.
  decoys:
  - multiply
  - two
  accept:
  - - Add
    - add up
    - sum
    - sum up
  - - One
    - a single
  reference_answer: No shelf is missing, and no shelf is in both groups. So the two numbers add up to all of them.
  difficulty: 1
- key: start-from-the-last-step-apply-1
  concept: start-from-the-last-step
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You plant 4 tulips in a row. Each is red or white, and no two red ones may be neighbours. For 2 tulips
    there are 3 ways, and for 3 tulips there are 5. How many are there for 4?
  answer: 8
  tolerance: 0
  unit: ways
  reference_answer: 'If the last one is white, the 3 before it are free: 5 ways. If it is red, a white one stands
    before it, and 2 are free: 3 ways.'
  difficulty: 2
- key: start-from-the-last-step-connect-1
  concept: start-from-the-last-step
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Boards of 2 dm and 3 dm have different prices. Return the lowest price of a shelf of 10 dm. Sam drops
    the prices first and finds the two possible last boards. How do the prices come back?
  options:
  - text: Add the last board's price in each case, take the cheaper
    correct: true
  - text: Add the prices of both cases together
    note: A shelf has only one last board. Adding fits when you count ways, not when you choose.
  - text: Take the case whose last board is cheaper
    note: The boards before it cost something too. A cheap last board can stand after expensive ones.
  reference_answer: The easier version showed the two cases. With prices, each case costs its last board plus the
    cheapest shelf before it.
  difficulty: 3
- key: easier-version-first-do-1
  concept: easier-version-first
  kind: check
  dimension: application
  format: sort
  prompt: 'The task: the largest square of free seats in a hall. Which of these can you build on?'
  groups:
    A step towards the task:
    - The longest run of free seats in one row
    - The largest square in a hall with two rows
    - Is there any square of 2 by 2 free seats?
    Leads elsewhere:
    - How many seats the hall has
    - The free seat nearest to the door
  replies:
  - piece: The longest run of free seats in one row
    note: Only the depth is dropped. Later you put the other rows back.
  - piece: The largest square in a hall with two rows
    note: This is the same task in a small hall.
  - piece: Is there any square of 2 by 2 free seats?
    note: '"The largest" is dropped. If you can test for side 2, you can test for side 3.'
  - piece: How many seats the hall has
    note: This does not even look at which seats are free.
  - piece: The free seat nearest to the door
    note: This is about one seat. No square grows out of it.
  reference_answer: 'An easier version keeps the heart of the task: free seats that stand together.'
  difficulty: 2
- key: easier-version-first-do-2
  concept: easier-version-first
  kind: check
  dimension: application
  format: blanks
  prompt: 'Two other rows: the front row is `11110`, and the back row is `01111`. Complete Sam''s notes.'
  text: |-
    Free in both rows: {{01110}}
    The longest run there is {{3}} seats long.
    So the largest square in these two rows has side {{2}}.
  decoys:
  - '11111'
  - '4'
  replies:
  - piece: '11111'
    gap: 1
    note: These places are free in at least one row. A square needs both.
  - piece: '4'
    gap: 2
    note: Each row alone has a run of 4. But the two runs do not stand in the same places.
  - piece: '3'
    gap: 3
    note: A square of side 3 needs three rows. Here there are two.
  reference_answer: A square needs enough places side by side and enough rows. The smaller number decides.
  difficulty: 2
- key: easier-version-first-do-3
  concept: easier-version-first
  kind: check
  dimension: application
  format: order
  prompt: '`two_rows([1, 1, 0, 1, 1], [1, 1, 1, 1, 0])` returns `2`, the longest run of places that are free in
    both rows. Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def two_rows(front, back):'
  - '    best = run = 0'
  - '    for a, b in zip(front, back):'
  - '        run = run + 1 if a and b else 0'
  - '        best = max(best, run)'
  - '    return best'
  decoys:
  - '        run = run + 1 if a or b else 0'
  - '        best = run'
  replies:
  - piece: '        run = run + 1 if a or b else 0'
    note: One free seat is not enough. For `[1, 1, 0, 1, 1]` and the back row this returns `5`.
  - piece: '        best = run'
    note: This forgets a longer run from before. For `[1, 1, 0, 1, 1]` and the back row it returns `0`.
  reference_answer: 'The code for one row would say `if a`. The second row comes back with two words: `and b`.'
  difficulty: 2
- key: easier-version-first-solve-4
  concept: easier-version-first
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Sam wants the largest square of free seats. Put the steps in order, from the easier version to the full
    task.
  items:
  - Take one row of the hall
  - Find the longest run of free seats in it
  - Take two rows, and keep places free in both
  - Look for a run of at least 2 in them
  - Go on with three rows, four rows and more
  decoys:
  - Add up the longest runs of all rows
  replies:
  - piece: Add up the longest runs of all rows
    note: The runs can stand in different places. Their sum says nothing about a square.
  - piece: Take two rows, and keep places free in both
    before: Take one row of the hall
    note: Two rows are the harder version. Begin with one.
  - piece: Go on with three rows, four rows and more
    before: Take two rows, and keep places free in both
    note: Put the rows back one at a time. Two come before three.
  reference_answer: Solve one row, then put the rows back one at a time.
  difficulty: 2
- key: easier-version-first-solve-5
  concept: easier-version-first
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: 'The task: the longest stretch of days on which it never got colder, with one exception allowed. Which
    easier version helps most?'
  options:
  - text: Allow no exception
    correct: true
  - text: Allow any number of exceptions
    note: Then every list is one long stretch. The answer is always all days, and you learn nothing.
  - text: Find the warmest day
    note: This is easy, but it is another task. It does not look at stretches.
  reference_answer: Without the exception you still measure stretches. Then you ask what one exception can join.
  difficulty: 3
- key: easier-version-first-solve-6
  concept: easier-version-first
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You translate a song. The text must keep its meaning, rhyme, and fit the melody. You are stuck at the
    first line. Which easier version can you build on?
  options:
  - text: Write down the meaning first, without rhymes
    correct: true
  - text: Translate a different song that has no rhymes
    note: That is easier, but nothing of it goes into this song.
  - text: Keep all three demands and look only at line 1
    note: The first line is where you are stuck. All demands are still there.
  reference_answer: One demand less, and what you write is a start for the real text. The rhymes come back later.
  difficulty: 3
- key: start-from-the-last-step-do-1
  concept: start-from-the-last-step
  kind: check
  dimension: application
  format: numeric
  prompt: Boards of 2 dm and 3 dm fill a shelf, and the order counts. There are 2 ways to fill 6 dm and 3 ways to
    fill 7 dm. How many ways are there to fill 9 dm?
  answer: 5
  tolerance: 0
  unit: ways
  reference_answer: After a last board of 2 dm, count the 3 ways for 7 dm. After one of 3 dm, count the 2 ways for
    6 dm. 3 + 2 = 5.
  difficulty: 2
- key: start-from-the-last-step-do-2
  concept: start-from-the-last-step
  kind: check
  dimension: application
  format: fix
  prompt: Sam explains how to count the ways for a shelf of 10 dm. One line is wrong. Find it and repair it.
  lines:
  - The last board is 2 dm or 3 dm long.
  - Before a last board of 2 dm, 8 dm were finished.
  - Before a last board of 3 dm, 7 dm were finished.
  - So I multiply the ways for 8 dm and for 7 dm.
  wrong: 3
  fix: So I add the ways for 8 dm and for 7 dm.
  decoys:
  - So I take the larger of the two numbers.
  - So I add 1 for each of the two last boards.
  replies:
  - piece: So I take the larger of the two numbers.
    note: This leaves out all shelves that end with the other board.
  - piece: So I add 1 for each of the two last boards.
    note: That gives 2. But 8 dm alone can already be filled in 4 ways.
  reference_answer: A shelf ends with one board or with the other, never with both. "Or" means adding.
  difficulty: 2
- key: start-from-the-last-step-do-3
  concept: start-from-the-last-step
  kind: check
  dimension: application
  format: blanks
  prompt: Now the boards are 2 dm and 5 dm long. `ways(7)` must return `2`, for 2, 5 and 5, 2. Complete the code.
  code: true
  text: |-
    def ways(length):
        if length == 0:
            return {{1}}
        if length < 0:
            return {{0}}
        return ways(length - 2) + {{ways(length - 5)}}
  decoys:
  - ways(length - 3)
  - '2'
  replies:
  - piece: '0'
    gap: 1
    note: 'Lay nothing, and 0 dm is filled: that is one way. With 0 here, `ways(7)` returns `0`.'
  - piece: ways(length - 3)
    gap: 3
    note: That fits a board of 3 dm. For `ways(7)` it returns `3`.
  - piece: '2'
    gap: 1
    note: There are two kinds of boards, but 0 dm needs none of them. With 2 here, `ways(7)` returns `4`.
  reference_answer: Each possible last board gives one call, and the call says how much was finished before it.
  difficulty: 2
- key: start-from-the-last-step-solve-4
  concept: start-from-the-last-step
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: You plant n tulips in a row, red or white. No two red ones may be neighbours. You count the ways and look
    at the last tulip. Complete the notes.
  text: |-
    If the last one is white, the {{n - 1}} tulips before it may be any allowed row.
    If the last one is red, the one before it must be {{white}}.
    Then the {{n - 2}} tulips before those two may be any allowed row.
  decoys:
  - red
  - n + 1
  replies:
  - piece: red
    gap: 2
    note: Two red ones would be neighbours, and that is not allowed.
  - piece: n - 2
    gap: 1
    note: Only one tulip is fixed here, the last one.
  - piece: n - 1
    gap: 3
    note: 'Two tulips are fixed now: the red one and the white one before it.'
  reference_answer: Two possible last steps, and each leaves the same question for a shorter row.
  difficulty: 2
- key: start-from-the-last-step-solve-5
  concept: start-from-the-last-step
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Two ways to go on when you are stuck. Which one does Sam use?
  groups:
    An easier version:
    - First I leave out the prices
    - First I take a hall with only one row
    The last step:
    - Which board was laid at the very end?
    - Who won the final game, and who played in it?
  replies:
  - piece: First I leave out the prices
    note: One demand is dropped and will come back later.
  - piece: First I take a hall with only one row
    note: Sam changes the task and makes it smaller by choice.
  - piece: Which board was laid at the very end?
    note: No demand is dropped. Sam looks at a finished shelf.
  - piece: Who won the final game, and who played in it?
    note: The question starts at the end of a finished cup.
  reference_answer: The easier version changes the task. The last step keeps the task and splits it.
  difficulty: 3
- key: start-from-the-last-step-solve-6
  concept: start-from-the-last-step
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You plan the quickest trip to a small town. Only two trains go there, one from Ulm and one from Linz.
    How do you start from the last step?
  options:
  - text: Find the quickest way to Ulm and to Linz, then compare
    correct: true
  - text: Find the quickest way to Ulm, and take it
    note: The other last train may be better. You must follow every possible last step.
  - text: Take the first train that leaves from here
    note: This starts from the first step, and it may lead somewhere else.
  reference_answer: The last train starts in Ulm or in Linz. So two smaller trips are left, plus the last train
    of each.
  difficulty: 3
---

## Drop one demand {#easier-version-first}
<!-- locator: Idea 1 -->
<!-- concept: easier-version-first -->
<!-- level: beginner -->

The task is to find the largest square of free seats in a hall. Sam has no idea.

So Sam makes it easier: "Suppose the hall had only one row." Then it is the longest run of free seats, and Sam can do that.

Now two rows. A place counts only if it is free in both rows. Again Sam looks for the longest run. Three rows work the same way.

This is an **easier version**: one demand is dropped, and later it is put back.

You learn a piano piece like this: first one hand, then the other. But two hands do not play together by themselves. That needs work too.

<!-- level: intermediate -->

A hall has three rows, and `1` is a free seat. Return the side of the largest square of free seats.

```text
front   11011
middle  11110
back    01111
```

Take only one row: find the longest run of free seats. Then put the rows back, and keep the places free in all of them:

- **Front and middle:** `11010`, longest run 2
- **Middle and back:** `01110`, longest run 3
- **All three:** `01010`, longest run 1

Two rows with a run of 2 or more hold a square of side 2. Three rows would need a run of 3. The answer is 2.

An **easier version** is the task with one demand dropped, so that you can solve it and build on it.

You learn a piano piece one hand at a time. But the hands do not join by themselves.

<!-- level: advanced -->

Which demand can you drop?

- **Size:** take one row.
- **A value:** leave out the prices for now.
- **An exception:** do not allow it yet.
- **The best one:** first ask only "Is there a square of side 2?"

Do not drop too much. The number of free seats is easy to find, but it says nothing about where they stand.

Say it aloud: "I solve it for one row first. Then I put the other rows back."

The result can be slow. A hall of 100 by 100 has 5,050 groups of neighbouring rows, with 100 places each: 505,000 places to look at. That is fine. A faster way exists, but this one is right.


## What came last? {#start-from-the-last-step}
<!-- locator: Idea 2 -->
<!-- concept: start-from-the-last-step -->
<!-- level: beginner -->

Sam lays boards of 2 dm and 3 dm end to end, to fill a shelf of 10 dm. In how many ways? The order counts: 2, 3 is not the same as 3, 2.

Sam looks at a finished shelf, and only at its last board. If it is 2 dm long, 8 dm were finished before it. If it is 3 dm long, 7 dm were.

So one large question becomes two smaller ones, for 8 dm and for 7 dm. Sam adds the two answers.

You do this with lost keys: "Where did I have them last?" But memory gives you one place. Here there are several last steps, and you need them all.

<!-- level: intermediate -->

Boards of 2 dm and 3 dm fill a shelf of 10 dm. Count the ways. The order counts. Look at the last board:

- **2 dm:** 8 dm were finished before it, in 4 ways.
- **3 dm:** 7 dm were finished before it, in 3 ways.

Each shelf has exactly one last board, so add: 4 + 3 = 7.

```python
def ways(length):
    if length == 0:
        return 1
    if length < 0:
        return 0
    last_2 = ways(length - 2)
    last_3 = ways(length - 3)
    return last_2 + last_3
```

A shelf of 0 dm is filled in one way: lay nothing.

To **start from the last step**, ask what the last step of a finished answer could be. Each possibility leaves a smaller task of the same kind.

With lost keys, you ask for the last place. There is only one. Here you follow every possible last step.

<!-- level: advanced -->

Check two things before you add:

- **Is every possible last step on your list?** If one is missing, some answers are never counted.
- **Can one answer have two of these last steps?** Then it is counted twice.

If you want the best answer, compare the possibilities. Do not add them.

Now the cost. The code for 10 dm asks for 8 dm and 7 dm, and both ask for 5 dm. That is a repeated question, so store its answer. Code Patterns builds such a table in "A note for every day".

If the last step tells you nothing, try the first one, or the largest piece. You need a step that every finished answer has.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to Solve It](https://en.wikipedia.org/wiki/How_to_Solve_It), on Wikipedia: a mathematician's advice for people who are stuck, with a simpler problem and working backwards among it.
- [Decomposition](https://en.wikipedia.org/wiki/Decomposition_(computer_science)), on Wikipedia: splitting a problem into parts.
- The lessons "Goals inside goals" and "See it another way" in [Human Problem Solving](/pathways/human-problem-solving), and "A note for every day" in [Code Patterns](/pathways/code-patterns).
