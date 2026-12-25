---
slug: every-possibility
title: Every possibility, once
objectives:
- Step from one order of some items to the next
- Search among many possibilities, and give up early on hopeless ones
concepts:
- generating-permutations
- backtracking-search
exercises:
- key: generating-permutations-recall-1
  concept: generating-permutations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In dictionary order, which row follows 1 4 3 2?
  options:
  - text: 2 1 3 4
    correct: true
  - text: 2 4 3 1
    note: The first item is right, but the rest has to start again from the smallest order.
  - text: 1 4 2 3
    note: This one comes before 1 4 3 2.
  reference_answer: The end 4 3 2 only falls, so the 1 must go up to 2. The rest is then 1 3 4.
  difficulty: 1
- key: generating-permutations-recall-2
  concept: generating-permutations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you recognise the last row in dictionary order?
  options:
  - text: It falls from the first item to the last
    correct: true
  - text: It rises from the first item to the last
    note: This is the first row.
  - text: Its first and last item have changed places
    note: For 1 2 3 4 that would be 4 2 3 1, and 4 3 2 1 comes later.
  reference_answer: If no item is smaller than its right neighbour, nothing can go up.
  difficulty: 1
- key: generating-permutations-apply-1
  concept: generating-permutations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this program print?
    ```python
    from itertools import permutations
    rows = [r for r in permutations([1, 2, 3, 4]) if r[0] == 2]
    print(len(rows))
    ```
  options:
  - text: '6'
    correct: true
  - text: '24'
    note: This is the number of all rows of four items.
  - text: '4'
    note: This is the number of choices for the first place, not of rows that begin with 2.
  reference_answer: With the 2 fixed in front, the other three items have $3! = 6$ orders.
  difficulty: 2
- key: backtracking-search-recall-1
  concept: backtracking-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the line `row.pop()` do in the search?
  options:
  - text: It undoes the last step before the next try
    correct: true
  - text: It ends the search as soon as one row is found
    note: The search goes on and finds all the rows.
  - text: It takes out the person at the start of the row
    note: '`pop()` without a number removes the last item.'
  reference_answer: Without the undo, the next try would begin with a row that is already spoilt.
  difficulty: 1
- key: backtracking-search-recall-2
  concept: backtracking-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When may a search cut off a branch?
  options:
  - text: If no solution can lie below it
    correct: true
  - text: If the branch has taken longer than others
    note: Time says nothing about whether a solution is there.
  - text: If one solution has been found in it already
    note: There may be more, if you are looking for all of them.
  reference_answer: Only then is it certain that nothing gets lost.
  difficulty: 1
- key: backtracking-search-apply-1
  concept: backtracking-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Five people, the same rule: neighbours in number may not sit side by side. The row so far is 2, 5, 3.
    How can it go on?'
  options:
  - text: With 1 only
    correct: true
  - text: With 1 or 4
    note: 4 is a neighbour of 3 in number, so it is forbidden.
  - text: It is a dead end
    note: 1 is still free, and it is not a neighbour of 3 in number.
  reference_answer: 1 and 4 are left. After 1 comes 4, and the row 2, 5, 3, 1, 4 is complete.
  difficulty: 2
- key: backtracking-search-connect-1
  concept: backtracking-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: Ten people, the same rule. A search tries all orders and checks each finished row. How many finished rows
    beginning with 1, 2 does backtracking spare you?
  answer: 40320
  tolerance: 0
  unit: rows
  reference_answer: The other 8 people have $8! = 40320$ orders, and all of them fail for the same reason. One check
    at the second place is enough.
  difficulty: 3
- key: generating-permutations-do-1
  concept: generating-permutations
  kind: check
  dimension: application
  format: order
  prompt: Put these rows in dictionary order.
  items:
  - 1 2 4 3
  - 1 3 2 4
  - 1 3 4 2
  - 1 4 2 3
  reference_answer: They follow each other directly. The left end changes as late as possible.
  difficulty: 2
- key: generating-permutations-do-2
  concept: generating-permutations
  kind: check
  dimension: application
  format: blanks
  prompt: Find the row that follows 2 4 3 1 in dictionary order.
  text: The end 4 3 1 only falls, so the {{2}} has to go up. It changes places with the {{3}}. Then turn the end
    round. The new row is {{3 1 2 4}}.
  decoys:
  - '4'
  - 3 4 2 1
  - 4 1 2 3
  reference_answer: After the swap the row is 3 4 2 1. Turning round 4 2 1 gives 1 2 4.
  difficulty: 2
- key: generating-permutations-solve-3
  concept: generating-permutations
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Turn the list a into the next one in dictionary order. The place i of the item that has to go up is already
    known. Find the wrong line and fix it.
  code: true
  lines:
  - j = len(a) - 1
  - 'while a[j] <= a[i]:'
  - '    j -= 1'
  - a[i], a[j] = a[j], a[i]
  - a.reverse()
  wrong: 4
  fix: a[i+1:] = reversed(a[i+1:])
  decoys:
  - a[i:] = reversed(a[i:])
  - a[:i] = reversed(a[:i])
  reference_answer: Only the part after place i has to start again from its smallest order.
  difficulty: 3
- key: backtracking-search-do-1
  concept: backtracking-search
  kind: check
  dimension: application
  format: blanks
  prompt: Four people, numbers 1 to 4. Neighbours in number may not sit side by side. The row begins with 1.
  text: Next to 1 you may put {{3}} or 4. The row 1, 4 can go on with {{2}}. In the end, {{0}} complete rows begin
    with 1.
  decoys:
  - '1'
  - '5'
  reference_answer: 1, 3 is a dead end at once, and 1, 4, 2 fails as 3 is a neighbour of 2.
  difficulty: 2
- key: backtracking-search-do-2
  concept: backtracking-search
  kind: check
  dimension: application
  format: sort
  prompt: Five people, the same rule. Should the search go on from here, or turn back?
  groups:
    Go on:
    - 2, 4, 1
    - 3, 5
    Turn back:
    - 4, 5
    - 3, 1, 2
    - 5, 3, 4
  reference_answer: 'The last pair decides: 4 and 5, 1 and 2, 3 and 4 are neighbours in number.'
  difficulty: 2
- key: backtracking-search-solve-3
  concept: backtracking-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The search should print every allowed row. Find the wrong line and fix it.
  code: true
  lines:
  - 'def seat(row, n):'
  - '    if len(row) == n:'
  - '        print(row)'
  - '    for p in range(1, n + 1):'
  - '        if p not in row and (not row or abs(p - row[-1]) > 1):'
  - '            row.append(p)'
  - '            seat(row, n)'
  - '            row.clear()'
  wrong: 7
  fix: '            row.pop()'
  decoys:
  - '            row.pop(0)'
  - '            row.remove(n)'
  reference_answer: Undo exactly the last step. Clearing the row throws away the earlier steps too.
  difficulty: 2
- key: generating-permutations-distinguish-1
  concept: generating-permutations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is each count a count of permutations, where every item is used exactly once, or may items repeat?
  groups:
    Each item used once:
    - Orders in which 4 speakers can talk
    - Ways to line up 4 books on a shelf
    Items may repeat:
    - Door codes of 4 digits
    - Answer sheets of 4 true or false items
  replies:
  - piece: Orders in which 4 speakers can talk
    note: Nobody speaks twice, so there are 4 x 3 x 2 x 1 orders.
  - piece: Ways to line up 4 books on a shelf
    note: A book cannot stand in two places.
  - piece: Door codes of 4 digits
    note: A code such as 7777 is allowed, so there are 10 x 10 x 10 x 10.
  - piece: Answer sheets of 4 true or false items
    note: You may answer true every time, so there are 2 x 2 x 2 x 2.
  reference_answer: In a permutation a used item is gone. If the same choice is open again at the next place, it
    is not a permutation.
  difficulty: 3
- key: generating-permutations-transfer-1
  concept: generating-permutations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A puzzle asks for the smallest number that is larger than 2653 and uses the same four digits, each once.
    What is it?
  answer: 3256
  tolerance: 0
  reference_answer: 'The end 653 only falls, so the 2 in front of it has to go up. It swaps with the 3, the smallest
    larger digit, and the rest is turned round: 3256.'
  difficulty: 3
- key: backtracking-search-distinguish-1
  concept: backtracking-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In the shirt puzzle with 4 people, is each rule for cutting a branch safe, or can it lose a solution?
  groups:
    Safe to cut:
    - The last two numbers differ by 1
    - No unused number may sit next to the last
    Can lose solutions:
    - The last number is smaller than the one before
    - The row begins with an even number
  replies:
  - piece: The last two numbers differ by 1
    note: Those two stay side by side in every longer row, so all of them break the rule.
  - piece: No unused number may sit next to the last
    note: While the row is not full, somebody has to sit there. Nobody can.
  - piece: The last number is smaller than the one before
    note: The answer 2, 4, 1, 3 goes down from 4 to 1.
  - piece: The row begins with an even number
    note: The answer 2, 4, 1, 3 begins with 2.
  reference_answer: A cut is safe only if no full row can grow from the start that is dropped. A guess about what
    looks unlikely is not enough.
  difficulty: 3
- key: backtracking-search-transfer-1
  concept: backtracking-search
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: |-
    This paints a map so that neighbours get different colours. The start is given:

    ```python
    next_to = {
        "A": ["E"],
        "B": ["C", "D"],
        "C": ["B", "D", "E"],
        "D": ["B", "C", "E"],
        "E": ["A", "C", "D"],
    }
    areas = ["A", "B", "C", "D", "E"]
    colour = {}

    def paint(i):
        if i == len(areas):
            return True
        area = areas[i]
    ```

    Put the rest of `paint` in order. One piece is not needed.
  code: true
  items:
  - '    for c in ["red", "green", "blue"]:'
  - '        if all(colour.get(n) != c for n in next_to[area]):'
  - '            colour[area] = c'
  - '            if paint(i + 1): return True'
  - '            del colour[area]'
  - '    return False'
  decoys:
  - '            colour.clear()'
  replies:
  - piece: '            colour.clear()'
    note: This wipes the choices of every level above, not just the choice made here.
  - piece: '            if paint(i + 1): return True'
    before: '            colour[area] = c'
    note: Colour the area before going deeper, or the next areas cannot see its colour.
  - piece: '            del colour[area]'
    before: '            if paint(i + 1): return True'
    note: The colour has to stay while the deeper search uses it.
  reference_answer: Choose a colour that fits, go deeper, and if that fails, take back only this one choice. After
    the last colour, report failure to the level above.
  difficulty: 3
---

## The next one, please {#generating-permutations}
<!-- locator: Idea 1 -->
<!-- concept: generating-permutations -->
<!-- level: beginner -->

In how many ways can 1, 2 and 3 stand in a row? Write them like words in a dictionary:

123, 132, 213, 231, 312, 321.

Six. None is missing, and none comes twice. But how do you find the next one without looking at a list?

Think of the counter in a car. It changes the right end as long as it can, and touches the left only when it must.

Here too. From 132, the end "32" is already as large as it can be. So the 1 has to go up: it becomes 2. The rest starts again from small: 13. The next is 213.

<!-- level: intermediate -->

Each order is a **permutation**. The step to the next one in dictionary order, shown for 1 3 5 4 2:

1. From the right, find the first item that is smaller than its right neighbour. Here it is the 3, since 5 4 2 only falls.
2. From the right, find the first item larger than it: the 4. Swap them: 1 4 5 3 2.
3. Turn round everything after that place: 1 4 2 3 5.

```python
def next_order(a):
    i = len(a) - 2
    while i >= 0 and a[i] >= a[i+1]:
        i -= 1
    if i < 0:
        return False
    j = len(a) - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
    a[i+1:] = reversed(a[i+1:])
    return True
```

If no such item exists, the row falls from start to end. That was the last order.

<!-- level: advanced -->

The method is old. It goes back to Narayana Pandita, in India in the fourteenth century, and has been found again many times since. It needs no memory of the orders already seen, because the current order says everything. If some items are equal, it gives each different row just once. Python's `itertools.permutations` goes by position, and so it repeats rows if items are equal.

There are other sequences with other virtues. In one, each order differs from the one before by a single swap of neighbours, which helps if a small change is cheap to evaluate.

No trick helps against the number itself. 10 items have 3,628,800 orders, which is easy. With 20 items, at a million orders per second, it would take about 77,000 years. The next idea is about not visiting them all.


## Turn back at the first dead end {#backtracking-search}
<!-- locator: Idea 2 -->
<!-- concept: backtracking-search -->
<!-- level: beginner -->

Four people have shirts with the numbers 1 to 4. They sit in a row. But neighbours in number must not sit side by side: 2 next to 3 is forbidden.

Try it. Begin with 1. Next to it, 3 is fine. Next to 3? 2 and 4 are both forbidden. A dead end!

Do not start from scratch. Get the 3 up again, and try 4. Then 2 works. Then 3 is forbidden. Back again.

So 1 cannot sit on the left end. Begin with 2, and you find 2, 4, 1, 3.

Going back one step at a time is **backtracking**.

<!-- level: intermediate -->

The search builds a row one place at a time, and checks each step at once:

```python
def seat(row, n):
    if len(row) == n:
        print(row)
        return
    for p in range(1, n + 1):
        if p not in row and (not row or abs(p - row[-1]) > 1):
            row.append(p)
            seat(row, n)
            row.pop()
```

Three parts belong to every backtracking search: a test for "complete", a loop over the possible next steps, and the **undo** (`row.pop()`), which restores the state before the next try.

`seat([], 4)` prints `[2, 4, 1, 3]` and `[3, 1, 4, 2]`. The calls form a tree, and dropping a bad start drops the whole branch below it. This is **pruning**. For 8 people the search makes 19,185 calls. Without the rule for neighbours there would be 109,601.

<!-- level: advanced -->

Pruning must be **safe**: cut a branch only if no solution can lie below it. A rule such as "this looks unlikely" is quick, but may lose solutions.

How much is saved depends on how early a failure shows. So it often pays to decide the most limited place first. In our example the rule is mild: with 10 people, 479,306 of the 3,628,800 rows are allowed, and any search that lists them all has to visit each. For the classic puzzle of 8 queens on a chessboard there are only 92 solutions, and pruning pays much more.

In the worst case the work still grows exponentially. Backtracking makes many puzzles, timetables and logic problems solvable in practice, but gives no promise about the next one.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Backtracking](https://jeffe.cs.illinois.edu/teaching/algorithms/book/02-backtracking.pdf), a chapter of the open textbook Algorithms by Jeff Erickson.
- [itertools](https://docs.python.org/3/library/itertools.html), the Python documentation, with ready-made permutations and combinations.
