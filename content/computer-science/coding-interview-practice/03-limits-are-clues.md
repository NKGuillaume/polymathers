---
slug: limits-are-clues
title: Limits are clues
objectives:
- Count the pairs in a list, and say whether a plan is fast enough for the limit
- Say what a promise about the input lets you leave out
concepts:
- limits-as-clues
- promises-in-the-input
exercises:
- key: limits-as-clues-recall-1
  concept: limits-as-clues
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You check every pair of n items once. How many pairs are there?
  typed: true
  text: Multiply n by {{n - 1}} and divide by {{2}}.
  decoys:
  - n + 1
  - '4'
  accept:
  - - n-1
    - N - 1
    - (n - 1)
    - n minus 1
    - n minus one
  - []
  reference_answer: Each item meets n - 1 others. That counts every pair from both sides, so take half.
  difficulty: 1
- key: limits-as-clues-recall-2
  concept: limits-as-clues
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How far can you trust a limit?
  typed: true
  text: A limit is only a {{hint}} about the cost that fits. Sometimes the number is there by {{habit}}.
  decoys:
  - proof
  - law
  accept:
  - - Hint
    - clue
    - Clue
    - sign
    - suggestion
    - tip
  - - Habit
    - chance
    - accident
    - default
  reference_answer: Use it to choose a plan, but keep checking that the plan is right.
  difficulty: 1
- key: limits-as-clues-apply-1
  concept: limits-as-clues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a chess club, each of 50 players plays every other player once. How many games are played?
  answer: 1225
  tolerance: 0
  unit: games
  reference_answer: 'Each game is a pair of players: 50 x 49 / 2 = 1,225.'
  difficulty: 2
- key: promises-in-the-input-recall-1
  concept: promises-in-the-input
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The positions of the houses are sorted. What does this give you?
  typed: true
  text: The closest two must be {{neighbours}}, so one {{walk}} is enough.
  decoys:
  - far apart
  - sort
  accept:
  - - Neighbours
    - neighbors
    - Neighbors
    - side by side
    - next to each other
    - adjacent
  - - Walk
    - pass
    - loop
    - scan
    - round
    - run
  reference_answer: Between two houses that are not neighbours stands another one, and it is at least as close.
  difficulty: 1
- key: promises-in-the-input-recall-2
  concept: promises-in-the-input
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You count how often each digit from 0 to 9 comes in a long number.
  typed: true
  text: The promise is that each value is a digit. So {{10}} counters are enough, however long the number is.
  decoys:
  - '9'
  - '100'
  reference_answer: The digits 0 to 9 are ten different values. The 0 counts too.
  difficulty: 1
- key: promises-in-the-input-apply-1
  concept: promises-in-the-input
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A list of dates is sorted, earliest first. You must return the latest date. Which plan uses the promise?
  options:
  - text: Return the last date in the list
    correct: true
  - text: Walk over the list and keep the latest date so far
    note: This gives the right date, but it does not use the order. The walk can be left out.
  - text: Compare each date with the next one
    note: Neighbours help you find small gaps. Here you need only one date.
  reference_answer: The order tells you where the latest date stands, so one look is enough.
  difficulty: 2
- key: promises-in-the-input-connect-1
  concept: promises-in-the-input
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"At most 100,000 positions. They are sorted. Return the smallest distance." Which plan uses both the
    limit and the promise?'
  options:
  - text: Compare each position with the next one
    correct: true
  - text: Compare every pair, since a sorted list is quick to read
    note: Order does not reduce the number of pairs. There are still about 5 billion.
  - text: Sort the positions, then compare each with the next one
    note: This is fast enough, but it does a job that the promise has already done.
  reference_answer: The limit rules out all pairs, and the promise makes the sorting unnecessary. One walk is left.
  difficulty: 3
- key: limits-as-clues-do-1
  concept: limits-as-clues
  kind: check
  dimension: application
  format: numeric
  prompt: There are 20 houses along a road. You compare every pair of them once. How many pairs are that?
  answer: 190
  tolerance: 0
  unit: pairs
  reference_answer: 20 x 19 / 2 = 190. If you got 380, each pair was counted from both sides.
  difficulty: 2
- key: limits-as-clues-do-2
  concept: limits-as-clues
  kind: check
  dimension: application
  format: sort
  prompt: Say that you can spend about 10 million steps. Is comparing every pair of houses still a good plan?
  groups:
    Every pair is fine:
    - At most 200 houses
    - At most 1,000 houses
    - 50 houses, up to a billion metres apart
    Too many pairs:
    - At most 100,000 houses
    - At most 1,000,000 houses
  replies:
  - piece: At most 200 houses
    note: 200 x 199 / 2 is 19,900.
  - piece: At most 1,000 houses
    note: 1,000 x 999 / 2 is 499,500, well below 10 million.
  - piece: 50 houses, up to a billion metres apart
    note: 'Count the houses, not the metres: 50 x 49 / 2 is 1,225.'
  - piece: At most 100,000 houses
    note: That makes about 5 billion pairs.
  - piece: At most 1,000,000 houses
    note: Ten times more houses make about 100 times more pairs than 100,000 houses do.
  reference_answer: Put the largest allowed number of items into n(n - 1)/2 and compare the result with what you
    can spend.
  difficulty: 2
- key: limits-as-clues-do-3
  concept: limits-as-clues
  kind: check
  dimension: application
  format: blanks
  prompt: A task allows 100,000 houses, in any order. Complete what Sam says.
  text: |-
    Checking all pairs takes about {{5 billion}} steps, which is too many.
    Sorting takes about {{1.7 million}} steps.
    After that, one walk over the {{neighbours}} is enough.
  decoys:
  - 10 billion
  - pairs
  replies:
  - piece: 10 billion
    gap: 1
    note: That is 100,000 x 100,000. It counts each pair twice.
  - piece: 1.7 million
    gap: 1
    note: This is too small for all pairs. Compute 100,000 x 99,999 / 2.
  - piece: pairs
    gap: 3
    note: Going over all pairs again would bring the 5 billion back.
  reference_answer: The limit rules out all pairs, and it leaves room for a sort.
  difficulty: 2
- key: limits-as-clues-solve-4
  concept: limits-as-clues
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A sorted list has 100,000 items. Put these jobs in order, from the fewest steps to the most.
  items:
  - Read the first item
  - Halve the list again and again to find one item
  - Walk over the list once
  - Compare every pair of items
  replies:
  - piece: Walk over the list once
    before: Halve the list again and again to find one item
    note: Halving takes about 17 looks. A walk takes 100,000.
  - piece: Compare every pair of items
    before: Walk over the list once
    note: Every pair makes about 5 billion steps.
  reference_answer: 1 step, about 17, 100,000, and about 5 billion.
  difficulty: 2
- key: limits-as-clues-solve-5
  concept: limits-as-clues
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: '"At most 100 houses. Positions go up to 1,000,000,000." Is comparing every pair fast enough?'
  options:
  - text: Yes, because 100 houses make only 4,950 pairs
    correct: true
  - text: No, because the positions go up to a billion
    note: A large position does not add a pair. Subtracting it is still one step.
  - text: No, because comparing every pair is always too slow
    note: It is slow for many items. For 100 it takes 4,950 steps.
  reference_answer: Ask which limit your plan depends on. All pairs depend on the number of items, not on how large
    the values are.
  difficulty: 3
- key: limits-as-clues-solve-6
  concept: limits-as-clues
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: '8 teams play a cup in which everybody meets everybody once: 28 games. Next year 300 teams want to join.
    What does this number tell you?'
  options:
  - text: The plan has to change, for example to small groups first
    correct: true
  - text: The same plan works if the season is a little longer
    note: 300 x 299 / 2 is 44,850 games. That is not a little longer.
  - text: The plan works, but it needs about 38 times as many games
    note: The teams grow about 38 times, but the pairs grow about 1,600 times.
  reference_answer: Pairs grow much faster than teams. The size of the input rules out a plan that was fine before.
  difficulty: 3
- key: promises-in-the-input-do-1
  concept: promises-in-the-input
  kind: check
  dimension: application
  format: blanks
  prompt: What does each promise give you? Complete the notes.
  text: |-
    "The prices are sorted": the two closest prices are {{neighbours}}.
    "All names are different": you need no rule for {{equal names}}.
    "Each value is a digit from 0 to 9": you need {{10 counters}}.
  decoys:
  - 9 counters
  - long names
  replies:
  - piece: 9 counters
    gap: 3
    note: 'Count the digits: 0, 1, 2 and so on up to 9.'
  - piece: long names
    gap: 2
    note: Different names can still be long. What can never happen now?
  reference_answer: 'Each promise removes a job: a search through all pairs, a special rule, a larger table.'
  difficulty: 2
- key: promises-in-the-input-do-2
  concept: promises-in-the-input
  kind: check
  dimension: application
  format: order
  prompt: The positions are sorted. `closest([3, 8, 10, 17])` returns `2`. Put the lines in order. Two lines are
    left over.
  code: true
  items:
  - 'def closest(houses):'
  - '    best = houses[1] - houses[0]'
  - '    for i in range(2, len(houses)):'
  - '        gap = houses[i] - houses[i - 1]'
  - '        best = min(best, gap)'
  - '    return best'
  decoys:
  - '        best = max(best, gap)'
  - '        gap = houses[i - 1] - houses[i]'
  replies:
  - piece: '        best = max(best, gap)'
    note: This keeps the largest gap. For `[3, 8, 10, 17]` it returns `7`.
  - piece: '        gap = houses[i - 1] - houses[i]'
    note: In a sorted list the left house has the smaller number. For `[3, 8, 10, 17]` this returns `-7`.
  reference_answer: Start with the first gap, then let each house look at the one before it. The order of the list
    makes every gap 0 or more.
  difficulty: 2
- key: promises-in-the-input-do-3
  concept: promises-in-the-input
  kind: check
  dimension: application
  format: choice
  prompt: A colleague calls the same function with 8, 3, 10. That list is not sorted. The code subtracts each house
    from the next one and keeps the smallest result. What does it return?
  options:
  - text: '`-5`'
    correct: true
  - text: '`2`'
    note: This is the true smallest distance, between 8 and 10. But those two are not neighbours in the list.
  - text: An error message
    note: Nothing in the code checks the order. It subtracts and goes on.
  reference_answer: 3 - 8 is -5, and 10 - 3 is 7. The smaller one is -5. A broken promise can give a wrong answer
    without any warning.
  difficulty: 2
- key: promises-in-the-input-solve-4
  concept: promises-in-the-input
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each item is a digit from 0 to 9. The function returns how often each digit comes. But `count_digits([9,
    0, 9])` stops with an `IndexError`. Find the line and repair it.
  code: true
  lines:
  - 'def count_digits(digits):'
  - '    counts = [0] * 9'
  - '    for d in digits:'
  - '        counts[d] += 1'
  - '    return counts'
  wrong: 1
  fix: '    counts = [0] * 10'
  decoys:
  - '    counts = [0] * len(digits)'
  - '    counts = []'
  replies:
  - piece: '    counts = [0] * len(digits)'
    note: The size depends on the possible values, not on the length. `[9, 0, 9]` still gives an `IndexError`.
  - piece: '    counts = []'
    note: An empty list has no place to count in. This gives an `IndexError` at the first digit.
  reference_answer: The promise "0 to 9" allows ten different values, at places 0 to 9. So ten counters are enough
    for a list of any length.
  difficulty: 2
- key: promises-in-the-input-solve-5
  concept: promises-in-the-input
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A task shows the example 12, 5, 31, 8. It says nothing else about the numbers. May your code rely on all
    numbers being different?
  options:
  - text: No, one example cannot promise that
    correct: true
  - text: Yes, because no number comes twice in the example
    note: The next list may well have two equal numbers.
  - text: Yes, if the code gives the right result for this example
    note: The code can pass this example and still fail on 5, 5.
  reference_answer: A promise is said about every input. What you only see in an example is a reason to ask.
  difficulty: 3
- key: promises-in-the-input-solve-6
  concept: promises-in-the-input
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A box holds 1,000 letters, sorted by street name. You need the letters for one street. What does the order
    let you leave out?
  options:
  - text: Reading most of the letters
    correct: true
  - text: Reading any street names at all
    note: You still have to look at some, to see if you are too far left or right.
  - text: Checking if someone has mixed up the box
    note: The order does not check itself. If the box was mixed up, you may miss a letter.
  reference_answer: Open the box in the middle, and you know in which half to go on. The order saves nearly all
    the reading, as long as it is true.
  difficulty: 3
---

## How big can it get? {#limits-as-clues}
<!-- locator: Idea 1 -->
<!-- concept: limits-as-clues -->
<!-- level: beginner -->

Houses stand along a road. You want the two that are closest together.

One plan is to measure every pair. With 4 houses there are only 6 pairs. With 200 houses there are 19,900, and a computer still does that in a blink. With 100,000 houses there are about 5 billion pairs. Now you wait for minutes.

So the task tells you something when it says "at most 200 houses". It says: the simple plan will do.

Think of a friend with a suitcase. A small bag, and you guess a weekend. A huge one, and you guess a month. You may be wrong, because some people always take the big one.

<!-- level: intermediate -->

A task gives the positions of houses along a road: "Return the smallest distance between two of them. At most 200 houses."

Checking every pair of n houses takes n(n - 1)/2 steps:

- 200 houses: 200 x 199 / 2 = 19,900 pairs. Fine.
- 100,000 houses: 4,999,950,000 pairs. Too many. But sorting takes about 1.7 million steps, and then you compare only neighbours.

A **limit** is the largest input the task allows, and it hints at how many steps your plan may take. Count the houses here, not the metres.

A suitcase hints at the length of a trip. But some people always take the big one, and a limit, too, can be there by habit.

<!-- level: advanced -->

A rough rule for simple Python: about 10 million small steps in a second. On one laptop, 19,900 pairs took 0.002 seconds and 8 million pairs took 1 second. At that speed, 5 billion pairs take about 10 minutes. Sorting 100,000 numbers and comparing neighbours took 0.09 seconds. Your numbers will differ.

With 10 million steps to spend:

- all pairs work up to about 4,000 items
- sorting works up to several hundred thousand
- one walk works up to about 10 million

In a round, no limit may be given. Then ask: "How long can the list be?" And if the simple plan is fast enough, say so and use it.


## What do you get for free? {#promises-in-the-input}
<!-- locator: Idea 2 -->
<!-- concept: promises-in-the-input -->
<!-- level: beginner -->

The same road, but now the task says: "The positions are given in order, from left to right."

That is a present. The two closest houses must stand side by side, so you compare each house with the next one. No sorting, no pairs.

Think of a tidy kitchen drawer. The spoons are always on the left, so you reach in without looking.

But if somebody has mixed up the drawer, you pull out a fork. Your code can go wrong in the same way: it trusts the promise and does not check it.

So for each promise, say what it lets you leave out.

<!-- level: intermediate -->

The task now says: "The positions are sorted." Now the closest two must be neighbours. For 3, 8, 10, 17 the gaps are 5, 2 and 7, so the answer is 2. One walk, no sorting.

A **promise** is a fact that always holds for the input. It can save your code a job:

- **Sorted:** compare neighbours, or halve the search.
- **All different:** no rule for equal values.
- **Only digits 0 to 9:** ten counters are enough.

An example that *looks* sorted is not a promise.

In a tidy drawer you find a spoon without looking. The picture stops when the drawer is mixed up: you notice a fork, but code just gives a wrong answer.

<!-- level: advanced -->

Try it with a broken promise. For 8, 3, 10 the walk computes 3 - 8 = -5 and 10 - 3 = 7. The smallest is -5, which is no distance at all. The right answer is 2.

Should the code check the promise? Checking that a list is sorted takes one walk, so here it would not cost much. For a search that halves a sorted list it would: 17 looks for 100,000 items, against a check that reads them all. In a round, name the choice: "I rely on the order. Shall I check it?"

A promise that you did not use deserves a second look. Say it aloud: "I have not used that the list is sorted. What could that give me?"


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Time complexity](https://en.wikipedia.org/wiki/Time_complexity), on Wikipedia: common costs, with an example of each.
- [Precondition](https://en.wikipedia.org/wiki/Precondition), on Wikipedia: what may happen if a promise is broken.
- [Open Data Structures](https://opendatastructures.org/) by Pat Morin: a free textbook, with Big O in chapter 1.
- The lesson "Searching, and how work grows" in [Programming Foundations](/pathways/programming-foundations), and "Fast enough?" in [Code Patterns](/pathways/code-patterns).
