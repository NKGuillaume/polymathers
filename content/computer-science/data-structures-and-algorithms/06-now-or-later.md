---
slug: now-or-later
title: Best now, or best overall
objectives:
- Give a case where the greedy choice fails
- Turn a slow recursion into a table of stored answers
concepts:
- greedy-algorithms
- dynamic-programming
exercises:
- key: greedy-algorithms-recall-1
  concept: greedy-algorithms
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is typical of a greedy algorithm?
  options:
  - text: It takes the best choice now and keeps it
    correct: true
  - text: It tries every choice and keeps the best
    note: That is exhaustive search. It is right, but often far too slow.
  - text: It takes a choice, and undoes it if it fails
    note: That is backtracking. Greedy never goes back.
  reference_answer: This makes it fast, and at times wrong.
  difficulty: 1
- key: greedy-algorithms-recall-2
  concept: greedy-algorithms
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How can you show that a greedy rule is wrong?
  options:
  - text: Find one case with a better answer
    correct: true
  - text: Show that it gives different results at times
    note: Different inputs should give different results.
  - text: Show that it is slower than other methods
    note: Speed says nothing about whether the answer is right.
  reference_answer: A single counterexample is enough.
  difficulty: 1
- key: greedy-algorithms-apply-1
  concept: greedy-algorithms
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The coins are 1, 5 and 8, and you must pay 10. How many coins does the greedy method use?
  answer: 3
  tolerance: 0
  reference_answer: 'It takes 8, then 1 and 1: three coins. Two coins of 5 would be better, so greedy fails here.'
  difficulty: 2
- key: dynamic-programming-recall-1
  concept: dynamic-programming
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does dynamic programming store?
  options:
  - text: The answers to smaller problems
    correct: true
  - text: The choices that turned out wrong
    note: Those are not needed. The best answers to the parts are.
  - text: The input, in a compressed form
    note: Compression has nothing to do with it.
  reference_answer: Each small problem is solved once, and then only looked up.
  difficulty: 1
- key: dynamic-programming-recall-2
  concept: dynamic-programming
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does storing results help most?
  options:
  - text: When the same small problems come back
    correct: true
  - text: When every small problem is different
    note: Then no stored answer would be used again.
  - text: When the program has just one problem
    note: Without repeated parts, there is nothing to reuse.
  reference_answer: Overlapping subproblems are what makes the notes worthwhile.
  difficulty: 1
- key: dynamic-programming-apply-1
  concept: dynamic-programming
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    ways = [1, 1]
    for n in range(2, 6):
        ways.append(ways[n - 1] + ways[n - 2])
    print(ways[5])
    ```
  options:
  - text: '8'
    correct: true
  - text: '5'
    note: That is `ways[4]`, one step too early.
  - text: '13'
    note: That would be `ways[6]`, one step too far.
  reference_answer: The list grows as 1, 1, 2, 3, 5, 8. It counts the ways to climb 5 stairs in steps of 1 or 2.
  difficulty: 2
- key: dynamic-programming-connect-1
  concept: dynamic-programming
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The coins are 1, 30 and 40, and the amount is 60. Why does the table find 2 coins where greedy finds 21?
  options:
  - text: It compares all coins at every amount
    correct: true
  - text: It starts with the smallest coin, not the biggest
    note: Starting with 1 would use even more coins. The order is not the point.
  - text: It goes back and undoes the choice of 40
    note: Nothing is undone. The table knew the best answer for 30 before it reached 60.
  reference_answer: The table holds the best answer for 20, 30 and 59, and picks the best of the three routes.
  difficulty: 3
- key: greedy-algorithms-do-1
  concept: greedy-algorithms
  kind: check
  dimension: application
  format: blanks
  prompt: The coins are 1, 7 and 10. You pay 14 the greedy way.
  text: Greedy first takes {{10}}, and then {{four}} coins of 1. That is 5 coins. The best answer is {{two}} coins
    of 7.
  decoys:
  - '14'
  - three
  - six
  reference_answer: The biggest coin looked good, but it led away from the best answer.
  difficulty: 2
- key: greedy-algorithms-do-2
  concept: greedy-algorithms
  kind: check
  dimension: application
  format: order
  prompt: You want as many meetings as possible in one room. Put the greedy method in order.
  items:
  - Sort the meetings by the time they end
  - Take the first one
  - Skip those that overlap with it
  - Take the next one that is left, and repeat
  reference_answer: The one that ends first leaves the most room for the others.
  difficulty: 2
- key: greedy-algorithms-solve-3
  concept: greedy-algorithms
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The program should fit as many meetings as possible into one room. The answer is 2, but it prints 1. Find
    the line to fix.
  code: true
  lines:
  - meetings = [(9, 17), (10, 11), (12, 13)]
  - 'meetings.sort(key=lambda m: m[0])'
  - end = count = 0
  - 'for start, stop in meetings:'
  - '    if start >= end: count += 1; end = stop'
  - print(count)
  wrong: 1
  fix: 'meetings.sort(key=lambda m: m[1])'
  decoys:
  - 'meetings.sort(key=lambda m: m[0] - m[1])'
  - meetings.sort(reverse=False)
  reference_answer: The meeting that starts first blocks the whole day. Sort by the end, which is the second number.
  difficulty: 3
- key: dynamic-programming-do-1
  concept: dynamic-programming
  kind: check
  dimension: application
  format: sort
  prompt: Does storing results help?
  groups:
    Helps:
    - The same smaller problem comes up many times
    - Many routes pass through the same crossing
    Does not help:
    - Each part is different and is needed once
    - You only add up a list
  reference_answer: Notes pay off only if you read them again.
  difficulty: 2
- key: dynamic-programming-do-2
  concept: dynamic-programming
  kind: check
  dimension: application
  format: blanks
  prompt: This is Fibonacci with a notebook. Fill the gaps so that it prints 55.
  code: true
  text: |-
    notes = {0: 0, 1: 1}
    def fib(n):
        if n not in {{notes}}:
            notes[n] = fib(n - 1) {{+}} fib(n - 2)
        return {{notes[n]}}
    print(fib(10))
  decoys:
  - '-'
  - n
  - fib
  reference_answer: Each number is worked out once, written down, and then only read.
  difficulty: 2
- key: dynamic-programming-solve-3
  concept: dynamic-programming
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Build the table for the number of ways to climb 4 stairs in steps of 1 or 2. The program should print
    5.
  code: true
  items:
  - ways = [1, 1]
  - 'for n in range(2, 5):'
  - '    one = ways[n - 1]'
  - '    ways.append(one + ways[n - 2])'
  - print(ways[4])
  reference_answer: The two known answers come first. Each new one is built from the two before it.
  difficulty: 3
- key: greedy-algorithms-distinguish-1
  concept: greedy-algorithms
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is each greedy rule always right, or can it give a worse answer than the best?
  groups:
    Always best:
    - 'Most meetings: the one that ends first'
    - 'Coins 1, 5, 10: the biggest that fits'
    Can fail:
    - 'Most meetings: the shortest one first'
    - 'Coins 1, 30, 40: the biggest that fits'
    - 'Most meetings: the earliest start first'
  replies:
  - piece: 'Most meetings: the one that ends first'
    note: Ending early leaves the most room for the rest. This can be proved.
  - piece: 'Coins 1, 5, 10: the biggest that fits'
    note: Each coin is a whole multiple of the smaller ones, so swapping small coins for a big one never hurts.
  - piece: 'Most meetings: the shortest one first'
    note: A short meeting can sit across the border of two others and block both.
  - piece: 'Coins 1, 30, 40: the biggest that fits'
    note: For 60 it takes 40 and twenty 1s, though two 30s will do.
  - piece: 'Most meetings: the earliest start first'
    note: One long early meeting can block the whole day.
  reference_answer: A greedy rule is right only if it can be proved. One counterexample is enough to show that it
    is not.
  difficulty: 3
- key: greedy-algorithms-transfer-1
  concept: greedy-algorithms
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: An electric van can drive 200 km on a full battery and starts full. The trip is 500 km, with chargers
    at km 90, 180, 250, 320 and 410. It always drives to the farthest charger it can reach. How many times does
    it stop to charge?
  answer: 2
  tolerance: 0
  unit: stops
  reference_answer: It reaches km 180 first, then km 320, and from there the 180 km to the end are within range.
  difficulty: 3
- key: dynamic-programming-distinguish-1
  concept: dynamic-programming
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Both styles store answers. Does each statement fit memoisation (top-down) or a table (bottom-up)?
  groups:
    Memoisation:
    - A function calls itself and checks a dictionary
    - Solves only the cases that are asked for
    - A large input can hit the recursion limit
    Table:
    - A loop fills a list from the smallest case
    - Can often keep just the last few values
  replies:
  - piece: A function calls itself and checks a dictionary
    note: The calls of the function show that this works from the top down.
  - piece: Solves only the cases that are asked for
    note: A call is made only when a case is needed. A loop fills every case on its way.
  - piece: A large input can hit the recursion limit
    note: Only the recursive style piles up calls.
  - piece: A loop fills a list from the smallest case
    note: No call waits for another. The smaller answers are already there.
  - piece: Can often keep just the last few values
    note: A loop knows which answers come next, so older ones can be dropped.
  reference_answer: Memoisation keeps the recursion and looks an answer up before working it out. A table has no
    recursion and fills the answers from the smallest upwards.
  difficulty: 3
- key: dynamic-programming-transfer-1
  concept: dynamic-programming
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A warehouse floor is a grid of 3 rows and 4 columns. A robot starts top left, moves only right or down,
    and must reach bottom right. The square in the second row, second column is blocked. How many routes are there?
  answer: 4
  tolerance: 0
  unit: routes
  reference_answer: 'Write in each square the number of ways to reach it: the number above plus the number to the
    left, and 0 on the blocked square. The last square gets 4.'
  difficulty: 3
---

## Take the biggest coin first {#greedy-algorithms}
<!-- locator: Idea 1 -->
<!-- concept: greedy-algorithms -->
<!-- level: beginner -->

You have to pay 80 cents with as few coins as you can. You take the biggest coin that fits: 50. Then 20. Then 10. Three coins, done. You never went back to change your mind.

That is a **greedy** method: take what looks best now, and go on.

But suppose the coins are 1, 30 and 40, and you must pay 60. Greedy takes 40, and then twenty coins of 1. That is 21 coins. Two coins of 30 would have been enough!

So greedy is fast, but it is not always right.

<!-- level: intermediate -->

A **greedy algorithm** builds the answer step by step, always takes the choice that looks best by a simple rule, and never undoes one.

A case where it is provably right is fitting as many meetings as possible into one room. The rule: take the meeting that *ends* first, drop those that overlap, repeat.

```python
meetings = [(9, 12), (9, 10), (10, 11), (11, 13)]
end = 0
count = 0
for start, stop in sorted(meetings, key=lambda m: m[1]):
    if start >= end:
        count += 1
        end = stop
print(count)  # 3
```

The cost is usually one sort and one pass: O(n log n). One counterexample is enough to show that a greedy rule is wrong.

<!-- level: advanced -->

How do you prove a greedy rule? A common tool is the **exchange argument**: take any best solution, and show that its first choice can be swapped for the greedy one without making it worse. Repeat, and the best solution has become the greedy one.

For the meetings this works, since the one that ends first leaves the most room for the others. "Shortest first" and "earliest start first" both sound sensible, and both fail.

When greedy is not exact, it may still be good enough. For set cover, the greedy answer is within a factor of about ln n of the best, and no efficient method is known to do much better in general.


## Write it down, use it again {#dynamic-programming}
<!-- locator: Idea 2 -->
<!-- concept: dynamic-programming -->
<!-- level: beginner -->

Ask a friend: "What is 1 + 1 + 1 + 1 + 1?" They count: 5. Now add "+ 1". They say 6 at once. They did not count again. They *remembered* the 5.

**Dynamic programming** is a big name for this. Split a problem into smaller ones. Solve each small one *once*, and write the answer down. When you need it again, look it up.

This helps when the same small problem comes back many times. Without notes, a program may solve it thousands of times.

<!-- level: intermediate -->

It fits when the **subproblems overlap** and the best answer can be built from best answers to smaller problems.

Fewest coins for an amount: for each amount `a`, try every coin as the last one, and add 1 to the stored answer for `a - coin`.

```python
def fewest(coins, total):
    best = [0]
    for a in range(1, total + 1):
        best.append(1 + min(best[a - c] for c in coins if c <= a))
    return best[total]

print(fewest([1, 30, 40], 60))  # 2
```

This is right for every set of coins that has a 1. The cost is O(total × number of coins).

The other style is **memoisation**: keep the recursion, and store each result in a dictionary, so that a repeated call returns at once.

<!-- level: advanced -->

Plain recursion for Fibonacci numbers repeats itself so much that `fib(30)` makes 2,692,537 calls. With stored answers it needs only 31 different ones.

Top-down (memoisation) only solves what is needed, but uses the call stack. Bottom-up (a table) has no recursion, and often lets you keep just the last row.

The hard part is choosing the **state**: what must be known to go on, and nothing more. Too much state, and there are too many cases. Note also that O(total × coins) depends on the *value* of the total, not on its number of digits. Such a cost is called pseudo-polynomial.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Algorithms, by Jeff Erickson](https://jeffe.cs.illinois.edu/teaching/algorithms/), chapters on dynamic programming and greedy algorithms.
- [functools.cache](https://docs.python.org/3/library/functools.html), in the Python documentation.
