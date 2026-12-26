---
slug: the-tree-of-calls
title: The tree of calls
objectives:
- Count the calls of a function that calls itself several times
- 'Name the memory that your code adds: copies, sets, and calls that wait'
concepts:
- call-tree-cost
- extra-memory
exercises:
- key: call-tree-cost-recall-1
  concept: call-tree-cost
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The code tries 3 kinds of weather for each of 10 days. How do the levels of the tree grow?
  typed: true
  text: Each level has {{3}} times as many calls as the level above. So the last level has 3 to the power of {{10}}
    calls.
  decoys:
  - '30'
  - '9'
  reference_answer: 1, 3, 9, 27 and so on. After 10 days this is 59,049.
  difficulty: 1
- key: call-tree-cost-recall-2
  concept: call-tree-cost
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where in this tree of calls are most of the calls?
  typed: true
  text: On the {{last}} level. It has more calls than all the levels above it {{together}}.
  decoys:
  - first
  - alone
  accept:
  - - Last
    - bottom
    - lowest
    - final
    - deepest
  - - Together
    - combined
    - added up
    - in total
    - added together
  reference_answer: The last level has 59,049 calls. All levels above it have 29,524 together.
  difficulty: 1
- key: call-tree-cost-apply-1
  concept: call-tree-cost
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The code tries 3 kinds of weather for each of 10 days. Now Mia wants 11 days. What happens to the number
    of calls?
  options:
  - text: It becomes about three times as large
    correct: true
  - text: It grows by about a tenth, like the days
    note: One more day is a whole new level, and it is larger than everything above it.
  - text: It grows by 3, one for each kind of weather
    note: Each of the 59,049 calls on the last level makes 3 new ones.
  reference_answer: The new level has 177,147 calls, three times as many as the level above it.
  difficulty: 2
- key: extra-memory-recall-1
  concept: extra-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What belongs to the extra memory of your code?
  typed: true
  text: Everything it needs on top of the {{input}}. Calls that are still {{waiting}} count too.
  decoys:
  - output
  - printed
  accept:
  - - Input
    - given list
    - data
    - given data
    - inputs
  - - Waiting
    - open
    - paused
    - running
    - unfinished
    - active
  reference_answer: Lists, sets and copies are easy to see. A waiting call is easy to forget.
  difficulty: 1
- key: extra-memory-recall-2
  concept: extra-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What does `prices[1:]` do in Python?
  typed: true
  text: It makes a {{copy}} of all items except the {{first}} one.
  decoys:
  - link
  - last
  accept:
  - - Copy
    - new list
    - second list
  - - First
    - 1st
  reference_answer: It looks like a view of the old list, but each item is copied.
  difficulty: 1
- key: extra-memory-apply-1
  concept: extra-memory
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A list has n names. Does any name come twice? Which plan needs no extra memory that grows with n?
  options:
  - text: Compare every pair of names in the list
    correct: true
  - text: Put the names into a set, one after the other
    note: The set can grow until it holds all n names.
  - text: Make a sorted copy and compare neighbours
    note: The copy has n names, however you use it afterwards.
  reference_answer: 'Comparing pairs needs only two places in the list. You pay with steps: about half of n squared.'
  difficulty: 2
- key: extra-memory-connect-1
  concept: extra-memory
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The diary code tries 3 kinds of weather for each of 10 days. It makes 88,573 calls. It finishes one branch
    before it begins the next. How many calls are open at the same time, at most?
  options:
  - text: 11, one on each level
    correct: true
  - text: 88,573, because each call is open until the end
    note: A call on the last level is done at once. Its place is free again for the next one.
  - text: 59,049, because the whole last level is open together
    note: The calls on one level run one after the other, not together.
  reference_answer: Steps count all calls in the tree. Memory counts only one path from the top to the bottom.
  difficulty: 3
- key: call-tree-cost-do-1
  concept: call-tree-cost
  kind: check
  dimension: application
  format: numeric
  prompt: A function calls itself twice, for heads and for tails. It does this for 4 throws of a coin. How many
    calls are there in all, with the first one?
  answer: 31
  tolerance: 0
  unit: calls
  reference_answer: The levels have 1, 2, 4, 8 and 16 calls. Together that is 31.
  difficulty: 2
- key: call-tree-cost-do-2
  concept: call-tree-cost
  kind: check
  dimension: application
  format: blanks
  prompt: The code tries sun, cloud and rain for each of 4 days. Complete Sam's notes about the tree of calls.
  text: |-
    Each call makes {{3}} new calls, until no day is left.
    The last level has {{81}} calls.
    All levels together have {{121}} calls.
  decoys:
  - '12'
  - '4'
  replies:
  - piece: '12'
    gap: 2
    note: 3 x 4 would fit if each level added 3 calls. But each level has 3 times as many as the one above.
  - piece: '4'
    gap: 1
    note: That is the number of days, so it gives the number of steps down. How many choices has a day?
  - piece: '81'
    gap: 3
    note: These are only the calls at the bottom. The calls above them ran as well.
  reference_answer: 1 + 3 + 9 + 27 + 81 = 121. The last level alone has more than half of them.
  difficulty: 2
- key: call-tree-cost-do-3
  concept: call-tree-cost
  kind: check
  dimension: application
  format: order
  prompt: '`count_calls(3, 2)` returns `13`: 3 branches, 2 steps down, so 1 + 3 + 9. Put the lines in order. One
    line is left over.'
  code: true
  items:
  - 'def count_calls(branches, depth):'
  - '    calls = level = 1'
  - '    for _ in range(depth):'
  - '        level = level * branches'
  - '        calls = calls + level'
  - '    return calls'
  decoys:
  - '        level = level + branches'
  replies:
  - piece: '        level = level + branches'
    note: A level has 3 *times* as many calls, not 3 more. For `3` and 2 this returns `12`.
  - piece: '        calls = calls + level'
    before: '        level = level * branches'
    note: Now the first level counts twice and the last one is missing. For `3` and 2 this returns `5`.
  reference_answer: First work out the next level, then add it to the total.
  difficulty: 2
- key: call-tree-cost-solve-4
  concept: call-tree-cost
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '`diaries(1)` must return `[''S'', ''C'', ''R'']`, but it returns `[]`. Find the line and repair it.'
  code: true
  lines:
  - 'def diaries(days):'
  - '    if days == 0:'
  - '        return []'
  - '    longer = []'
  - '    for weather in "SCR":'
  - '        for rest in diaries(days - 1):'
  - '            longer.append(weather + rest)'
  - '    return longer'
  wrong: 2
  fix: '        return [""]'
  decoys:
  - '        return ["S", "C", "R"]'
  - '        return None'
  replies:
  - piece: '        return ["S", "C", "R"]'
    note: That adds one more day at the end. For `1` day it returns `['SS', 'SC', 'SR', 'CS', 'CC', 'CR', 'RS',
      'RC', 'RR']`.
  - piece: '        return None'
    note: The inner loop needs a list to go through. This gives a `TypeError`.
  reference_answer: 'For 0 days there is one diary: the empty one. With no diary at the bottom, there is nothing
    to make longer.'
  difficulty: 2
- key: call-tree-cost-solve-5
  concept: call-tree-cost
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: What do the calls look like when you draw them?
  groups:
    A chain:
    - It calls itself once, with n - 1
    - It calls itself once, with half of n
    A tree that gets wider:
    - It calls itself twice, with n - 1
    - It calls itself once for each of 3 choices
  replies:
  - piece: It calls itself once, with n - 1
    note: 'One call below each call: every level has just one.'
  - piece: It calls itself once, with half of n
    note: Still only one call on each level. This chain is even shorter.
  - piece: It calls itself twice, with n - 1
    note: '1, 2, 4, 8: each level is twice as wide.'
  - piece: It calls itself once for each of 3 choices
    note: Three choices mean three calls below each call.
  reference_answer: Count the calls that one call makes. With one it is a chain, with more it is a tree.
  difficulty: 3
- key: call-tree-cost-solve-6
  concept: call-tree-cost
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: You send a message to 4 people. Each of them sends it to 4 new people, and so on. How many people get
    it in the fifth round?
  answer: 1024
  tolerance: 0
  unit: people
  reference_answer: 4, 16, 64, 256, 1,024. Each person is a call with 4 branches.
  difficulty: 3
- key: extra-memory-do-1
  concept: extra-memory
  kind: check
  dimension: application
  format: sort
  prompt: The list `prices` has n items. Which line needs extra memory that grows with n?
  groups:
    Grows with n:
    - '`rest = prices[1:]`'
    - '`seen = set(prices)`'
    - '`line = sorted(prices)`'
    Stays the same:
    - '`best = max(best, price)`'
    - '`counts = [0] * 10`'
    - '`total = total + price`'
  replies:
  - piece: '`rest = prices[1:]`'
    note: This copies n - 1 prices into a new list.
  - piece: '`seen = set(prices)`'
    note: If all prices differ, the set holds n of them.
  - piece: '`line = sorted(prices)`'
    note: '`sorted` returns a new list with n items.'
  - piece: '`best = max(best, price)`'
    note: One number takes the place of another.
  - piece: '`counts = [0] * 10`'
    note: Ten counters, however long the list is.
  - piece: '`total = total + price`'
    note: This is still a single number.
  reference_answer: Ask what happens to the memory if the list is ten times as long.
  difficulty: 2
- key: extra-memory-do-2
  concept: extra-memory
  kind: check
  dimension: application
  format: numeric
  prompt: The function adds up 10 prices, and each call hands over `prices[1:]`. How many prices are copied in all?
  answer: 45
  tolerance: 0
  unit: prices
  reference_answer: 9 + 8 + 7 and so on down to 0 is 45. It is the shrinking loop from the last lesson again.
  difficulty: 2
- key: extra-memory-do-3
  concept: extra-memory
  kind: check
  dimension: application
  format: order
  prompt: '`total([4, 6, 5], 0)` returns `15` and copies no list. Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def total(prices, start):'
  - '    if start == len(prices):'
  - '        return 0'
  - '    rest = total(prices, start + 1)'
  - '    return prices[start] + rest'
  decoys:
  - '    rest = total(prices, start)'
  - '    return prices[0] + rest'
  replies:
  - piece: '    rest = total(prices, start)'
    note: The start never moves, so the calls never end. Python stops with a `RecursionError`.
  - piece: '    return prices[0] + rest'
    note: This adds the first price each time. For `[4, 6, 5]` it returns `12`.
  reference_answer: Each call gets the same list and one more number. The number says where to go on.
  difficulty: 2
- key: extra-memory-solve-4
  concept: extra-memory
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A list has 1,000 different names. Put these in order, from the least extra memory to the most.
  items:
  - One running total
  - A counter for each of the 26 letters
  - A set of all the names
  - A list of all pairs of names
  replies:
  - piece: A set of all the names
    before: A counter for each of the 26 letters
    note: The set holds 1,000 names. The letters stay 26, however long the list is.
  - piece: A list of all pairs of names
    before: A set of all the names
    note: 1,000 names make 499,500 pairs.
  reference_answer: 1, 26, 1,000 and 499,500 things to keep.
  difficulty: 2
- key: extra-memory-solve-5
  concept: extra-memory
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Does it cost more steps, or more memory that grows with the list?
  groups:
    More steps:
    - Read the list a second time
    - Compare every pair in the list
    More memory:
    - Keep a copy of the list
    - Note each name in a set
  replies:
  - piece: Read the list a second time
    note: Nothing new is kept. The same list is read again.
  - piece: Compare every pair in the list
    note: You need only two places at a time, but many looks.
  - piece: Keep a copy of the list
    note: The copy is there until you give it up.
  - piece: Note each name in a set
    note: The set grows. In return, each later question takes one look.
  reference_answer: The two are different prices. Often you pay one of them to save the other.
  difficulty: 3
- key: extra-memory-solve-6
  concept: extra-memory
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A cook follows a recipe with 12 steps. After each step, the cook writes the steps that are left on a new
    sheet. How does the cook save the most paper?
  options:
  - text: Move a marker down the one recipe
    correct: true
  - text: Write a new sheet only after every second step
    note: That is about half of the sheets. But the steps are still copied again and again.
  - text: Throw each old sheet away at once
    note: Then only one is on the table, but just as many are written.
  reference_answer: The recipe never changes. Only the place changes, and a marker is enough for that. In code,
    the marker is the start number.
  difficulty: 3
---

## Few levels, many calls {#call-tree-cost}
<!-- locator: Idea 1 -->
<!-- concept: call-tree-cost -->
<!-- level: beginner -->

Sam writes a weather diary for the future: each day has sun, cloud or rain. The code tries every possible diary for 10 days.

For the first day it calls itself 3 times, once for each kind of weather. Each of these calls does the same for the second day. That makes 9 calls, then 27, then 81.

After 10 days, the last level has 59,049 calls. That is more than all levels above it together. In all there are 88,573 calls.

Think of a family tree with the oldest person at the top: few levels, but many people at the bottom. In a real family, though, some have no children and some have five. Here each call makes exactly 3 new ones.

<!-- level: intermediate -->

The code writes every possible diary. Each day has sun, cloud or rain:

```python
def write(diary, days):
    if days == 0:
        print(diary)
        return
    for weather in "SCR":
        longer = diary + weather
        write(longer, days - 1)
```

Draw it as a **tree of calls**: below each call stand the calls that it makes. For 2 days, the levels have 1, 3 and 9 calls, so 13 in all.

Each level has 3 times as many calls as the one above. For 10 days, the last level has 3 to the power of 10 = 59,049 calls. That is more than all levels above it together. The total is 88,573.

A family tree has few levels and many people too. But families differ, and here each call branches in the same way.

<!-- level: advanced -->

Two numbers describe such a tree: how many **branches** each call has, and how many **levels** there are.

- **One branch:** a chain. n steps make about n calls.
- **Two branches, one step less each time:** about 2 to the power of n.
- **Two branches, half of the work each:** few levels, because halving ends soon. The last level has about n calls.

Then ask what one call costs, and multiply. Joining a letter to a diary copies the diary, so long diaries cost more.

Often the same call stands in the tree many times, as with the shelf of 10 dm. Store each answer, and only one call for each length does real work.


## What do you store on the way? {#extra-memory}
<!-- locator: Idea 2 -->
<!-- concept: extra-memory -->
<!-- level: beginner -->

Sam adds up 500 prices with a function that calls itself: take the first price, then add up the rest.

"The rest" looks harmless. But `prices[1:]` makes a **new list** with a copy of 499 prices. The next call copies 498, and so on. In all, 124,750 prices are copied, to add up 500.

It is like a shopping list that you write out again each time you cross out one thing. On paper you notice at once. A computer is so fast that you notice only when the list is long.

So ask: "What does my code need on top of the input?" This is its **extra memory**. Lists, sets and copies count. Calls that are still waiting count too.

<!-- level: intermediate -->

Add up 500 prices:

```python
def total(prices):
    if not prices:
        return 0
    rest = total(prices[1:])
    return prices[0] + rest
```

`prices[1:]` is a copy of all prices except the first one. So 499 are copied, then 498, down to 0: 124,750 in all. Each call waits for the next one and keeps its copy.

Hand over the same list and a start number, and nothing is copied. But 501 calls are open at the deepest point. A loop needs only one running total.

**Extra memory** is what your code needs on top of the input: lists and sets that it builds, copies, and calls that wait.

Rewriting a shopping list for each thing you cross out is just as wasteful. But a computer copies so fast that you notice it only on long lists.

<!-- level: advanced -->

Steps add up, but memory can be used again. So for memory, ask for the largest amount that is needed **at the same time**. The code for the weather diaries makes 88,573 calls. But it finishes one branch before the next, so at most 11 are open at once.

Three things to say in a round:

- **Does the result count?** People often name it separately: "A list of n names as the result, and nothing else that grows."
- **Do you change the input?** `prices.sort()` needs no second list for the result, but the caller's order is gone.
- **What do you buy with it?** The set of meals cost memory and saved a loop.

Python also stops at about 1,000 waiting calls.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Recursion](https://en.wikipedia.org/wiki/Recursion_(computer_science)), on Wikipedia: functions that call themselves once, and functions that do it several times.
- [Space complexity](https://en.wikipedia.org/wiki/Space_complexity), on Wikipedia: memory for the input, and memory on top of it.
- [Time complexity of built-in types](https://docs.python.org/3/builtins/time-complexity.html), in the Python documentation: what a slice, a copy and other steps cost.
- The lesson "Smaller, smaller, stop" in [Programming Foundations](/pathways/programming-foundations) explains recursion and waiting calls. "Adding up a long list" in [Discrete Mathematics](/pathways/discrete-mathematics) shows a formula for 1 + 3 + 9 and so on.
