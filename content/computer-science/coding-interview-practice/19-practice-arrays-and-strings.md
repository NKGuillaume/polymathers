---
slug: practice-arrays-and-strings
title: 'Practice: arrays and strings'
objectives:
- Go through one whole task in six steps, from the question to the cost
- Say in one sentence what is true after every round of your loop
concepts:
- naming-the-pattern
- saying-the-invariant
exercises:
- key: naming-the-pattern-recall-1
  concept: naming-the-pattern
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You look for stretches with an average of exactly 60. What do you do with each level, and which sum do
    you look for then?
  typed: true
  text: Take {{60}} away from each level. Then look for stretches that add up to {{0}}.
  decoys:
  - '1'
  - '30'
  accept:
  - []
  - - zero
    - Zero
  reference_answer: Now the length of the stretch no longer matters.
  difficulty: 1
- key: naming-the-pattern-recall-2
  concept: naming-the-pattern
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: After 60 was taken away from each level, a window does not work any more. Why?
  typed: true
  text: Some values are now {{negative}}. So a longer stretch can have a {{smaller}} sum.
  decoys:
  - equal
  - sorted
  accept:
  - - Negative
    - below 0
    - below zero
    - less than 0
    - minus
  - - Smaller
    - lower
    - lesser
  reference_answer: The window shrinks when the sum is too large. Here, going on could also have made it smaller.
  difficulty: 1
- key: naming-the-pattern-apply-1
  concept: naming-the-pattern
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A hotel has 5,000 bookings. Each adds one guest to a range of nights. Return the fullest night. Which
    pattern do the signs point at?
  options:
  - text: Two marks for each booking, then one walk
    correct: true
  - text: A window that moves along all the nights
    note: No stretch of nights is asked for. The ranges are the changes, not the question.
  - text: A dictionary that counts all equal totals
    note: That helps with exact sums of neighbours. Here you need the largest value.
  reference_answer: 'Many changes to ranges, and one question at the end: marks at both ends.'
  difficulty: 2
- key: saying-the-invariant-recall-1
  concept: saying-the-invariant
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: An invariant is a sentence about your variables. When must it be true?
  typed: true
  text: Before the loop and after {{every}} round, and not only at the {{end}}.
  decoys:
  - first
  - start
  accept:
  - - Every
    - each
    - Each
    - any
  - - End
    - very end
    - finish
  reference_answer: Then the last round makes it true for the whole list.
  difficulty: 1
- key: saying-the-invariant-recall-2
  concept: saying-the-invariant
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You count stretches with a dictionary of running totals. What goes wrong if you store a total before you
    look it up?
  typed: true
  text: The total finds {{itself}}. That counts a stretch with {{no}} houses.
  decoys:
  - nothing
  - two
  accept:
  - - Itself
  - - 'No'
    - '0'
    - zero
  reference_answer: Look first, then store.
  difficulty: 1
- key: saying-the-invariant-apply-1
  concept: saying-the-invariant
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The noise levels are 59, 61, 60, 60. How many stretches of neighbouring houses have an average of exactly
    60? A single house counts too.
  answer: 6
  tolerance: 0
  unit: stretches
  reference_answer: The totals are 0, -1, 0, 0, 0. The 0 comes four times, and four things make 6 pairs.
  difficulty: 2
- key: naming-the-pattern-connect-1
  concept: naming-the-pattern
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Now Mia asks for the *longest* stretch with an average of exactly 60. The pattern is the same. Which sentence
    about `seen` fits now?
  options:
  - text: '`seen` holds the first place of each total'
    correct: true
  - text: '`seen` counts how often each total has come'
    note: A count does not say how long the stretch is.
  - text: '`seen` holds the last place of each total'
    note: Then you find the shortest stretch that ends here.
  reference_answer: The name of the pattern tells you which tools to use. The sentence tells you what to store in
    them.
  difficulty: 3
- key: naming-the-pattern-do-1
  concept: naming-the-pattern
  kind: check
  dimension: application
  format: blanks
  prompt: 'Step 1, about 1 minute: say it back. The levels are 62, 58, 60, 57, 63, and the average must be exactly
    60.'
  text: |-
    In: a list of noise levels, and a {{goal}} such as 60.
    A stretch is made of {{neighbours}} in the list.
    Out: {{how many}} stretches have exactly this average.
  decoys:
  - the longest
  - any houses
  replies:
  - piece: the longest
    gap: 3
    note: Mia does not ask for one stretch. Read her last sentence again.
  - piece: any houses
    gap: 2
    note: The first and the last house alone are no stretch. What must lie between them?
  reference_answer: Now Mia can correct you, before you have written any code.
  difficulty: 2
- key: naming-the-pattern-do-2
  concept: naming-the-pattern
  kind: check
  dimension: application
  format: sort
  prompt: 'Step 2, about 1 minute: clarify. Which questions change the code?'
  groups:
    Changes the code:
    - Does a single house count as a stretch?
    - Must it be exactly 60, or only nearly?
    Changes nothing:
    - In which city is the street?
    - Were the levels measured at night?
  replies:
  - piece: Does a single house count as a stretch?
    note: If not, you must leave out each house with the level 60.
  - piece: Must it be exactly 60, or only nearly?
    note: '"Nearly" has no single total that you could look up.'
  - piece: In which city is the street?
    note: Whatever the answer is, the code stays the same.
  - piece: Were the levels measured at night?
    note: The code sees only numbers.
  reference_answer: 'Mia says: a single house counts, and it must be exactly 60.'
  difficulty: 2
- key: naming-the-pattern-do-3
  concept: naming-the-pattern
  kind: check
  dimension: application
  format: choice
  prompt: 'Step 3, about 2 minutes: shrink it. By mistake, some code counts only stretches that begin at the first
    house. Which list shows this?'
  options:
  - text: 62, 58, 60
    correct: true
  - text: 62, 58
    note: The only good stretch begins at the first house. Right and wrong code both say 1.
  - text: '60'
    note: One house, one stretch, and it is the first one. Both say 1.
  reference_answer: The right answer is 3, and the wrong code says 2. It misses the 60 that stands alone.
  difficulty: 2
- key: naming-the-pattern-solve-4
  concept: naming-the-pattern
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: You look for stretches with an average of exactly 4 in the list 5, 3, 6, 2. Change the question into one
    about sums.
  text: |-
    The 5 becomes {{1}}, and the 3 becomes {{-1}}.
    The 6 becomes {{2}}, and the 2 becomes {{-2}}.
    Now look for stretches that add up to {{0}}.
  decoys:
  - '4'
  - '3'
  replies:
  - piece: '4'
    gap: 5
    note: You have taken 4 away from each number. What is left of an average of 4?
  - piece: '1'
    gap: 2
    note: 3 is less than 4, so something is missing.
  - piece: '2'
    gap: 4
    note: 2 is less than 4, so something is missing.
  reference_answer: 5, 3 becomes 1 - 1 = 0, and 6, 2 becomes 2 - 2 = 0. All four together fit as well.
  difficulty: 2
- key: naming-the-pattern-solve-5
  concept: naming-the-pattern
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Which pattern do the signs point at?
  groups:
    A window:
    - The longest part of a path with at most 5 km
    - The fewest neighbouring shelves with 100 books or more
    Running totals:
    - How many stretches of gains and losses make 0?
    - How many runs of days have a mean of exactly 20?
    A place for each:
    - Which of the numbers 1 to n is missing?
    - Which of the tickets 1 to n comes twice?
  replies:
  - piece: The longest part of a path with at most 5 km
    note: Neighbours, a limit, and no length is negative.
  - piece: The fewest neighbouring shelves with 100 books or more
    note: Neighbours and a limit. One more shelf never means fewer books.
  - piece: How many stretches of gains and losses make 0?
    note: An exact sum, and some values are negative.
  - piece: How many runs of days have a mean of exactly 20?
    note: Take 20 away from each day, and it is a sum of 0.
  - piece: Which of the numbers 1 to n is missing?
    note: Each number names a place. One place stays without its number.
  - piece: Which of the tickets 1 to n comes twice?
    note: The second one finds its place already marked.
  reference_answer: 'Look for the words: neighbours, at most, exactly, 1 to n.'
  difficulty: 3
- key: naming-the-pattern-solve-6
  concept: naming-the-pattern
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: In your kitchen, the lamp is off and the fridge is silent. The neighbours have light. What do you think
    of first, and what do you do?
  options:
  - text: The fuse for the kitchen, so I look at the fuse box
    correct: true
  - text: A broken lamp, so I go out and buy a new one at once
    note: This explains only one of the signs. Why is the fridge silent?
  - text: No power in the whole street, so I wait
    note: Then the neighbours would have no light either.
  reference_answer: One name that fits all the signs, and then a quick test.
  difficulty: 3
- key: saying-the-invariant-do-1
  concept: saying-the-invariant
  kind: check
  dimension: application
  format: blanks
  prompt: 'Step 4, about 2 minutes: plan. Say the slow version, the repeated question and the swap.'
  text: |-
    Slow: try every first house with every {{last}} house.
    Repeated question: how often has this {{running total}} come before?
    Swap: keep the counts in a {{dictionary}}.
  decoys:
  - window
  - single level
  replies:
  - piece: window
    gap: 3
    note: Some values are negative now, so a window does not know when to shrink.
  - piece: single level
    gap: 2
    note: Equal levels tell you nothing about the houses between them.
  reference_answer: 'Slow: about n squared stretches. Swapped: one look for each house.'
  difficulty: 2
- key: saying-the-invariant-do-2
  concept: saying-the-invariant
  kind: check
  dimension: application
  format: order
  prompt: 'Step 5, about 4 minutes: code. `calm([62, 58, 60], 60)` returns `3`. Put the lines in order. Two lines
    are left over.'
  code: true
  items:
  - 'def calm(levels, goal):'
  - '    seen, total, found = {0: 1}, 0, 0'
  - '    for level in levels:'
  - '        total = total + level - goal'
  - '        earlier = seen.get(total, 0)'
  - '        found, seen[total] = found + earlier, earlier + 1'
  - '    return found'
  decoys:
  - '    seen, total, found = {}, 0, 0'
  - '        total = total + level'
  replies:
  - piece: '    seen, total, found = {}, 0, 0'
    note: Then the 0 before the first house is missing. For `[62, 58, 60]` this returns `1`.
  - piece: '        total = total + level'
    note: Without the goal, only a sum of 0 would count. For `[62, 58, 60]` this returns `0`.
  reference_answer: After every round, `found` counts the good stretches that end here or earlier.
  difficulty: 2
- key: saying-the-invariant-do-3
  concept: saying-the-invariant
  kind: check
  dimension: application
  format: fix
  prompt: 'Step 6, about 2 minutes: show it. A trace by hand gives `2` for `calm([62, 58, 60], 60)`, but the right
    answer is `3`. Find the line and repair it.'
  code: true
  lines:
  - 'def calm(levels, goal):'
  - '    seen, total, found = {0: 1}, 0, 0'
  - '    for level in levels:'
  - '        total = total + level - goal'
  - '        found = found + seen.get(total, 0)'
  - '        seen[total] = 1'
  - '    return found'
  wrong: 5
  fix: '        seen[total] = seen.get(total, 0) + 1'
  decoys:
  - '        seen[level] = seen.get(level, 0) + 1'
  - '        seen[total] = seen.get(total, 1) + 1'
  replies:
  - piece: '        seen[level] = seen.get(level, 0) + 1'
    note: You look for totals, so you must store totals. For `[62, 58, 60]` this still returns `2`.
  - piece: '        seen[total] = seen.get(total, 1) + 1'
    note: A total that never came has the count 0, not 1. For `[62, 60]` this returns `2`, but only one stretch
      is good.
  reference_answer: '"`seen` counts all totals so far" was not true: the 0 had come twice, and `seen` said 1.'
  difficulty: 2
- key: saying-the-invariant-do-4
  concept: saying-the-invariant
  kind: check
  dimension: application
  format: blanks
  prompt: 'Step 6 goes on, about 1 minute: say what it costs. There are n houses.'
  text: |-
    Each house is read {{once}}.
    Each look into the dictionary takes one step, {{on average}}.
    So the time is {{O(n)}}, and the dictionary holds at most n + 1 totals.
  decoys:
  - O(n²)
  - at worst
  replies:
  - piece: O(n²)
    gap: 3
    note: That is the slow version. How many looks does each house need now?
  - piece: at worst
    gap: 2
    note: At worst, all totals share a slot, and one look reads many of them.
  reference_answer: What you count, how often, and which case you mean. The Big O comes last.
  difficulty: 2
- key: saying-the-invariant-solve-5
  concept: saying-the-invariant
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A loop should find the lowest temperature of a list. Sam says: "After each round, `low` is the lowest
    temperature so far." The code begins with `low = 0`. Where does the sentence fail?'
  options:
  - text: 'At the start: for 5, 8, 6 the 0 is too low'
    correct: true
  - text: 'In a round: comparing `low` with the next one is wrong'
    note: Taking the smaller of the two keeps the sentence true, if it was true before.
  - text: 'At the end: the last temperature is never read'
    note: The loop reads each one. The mistake is there before the first round.
  reference_answer: Begin with the first temperature. Then the sentence is true from the start.
  difficulty: 2
- key: saying-the-invariant-solve-6
  concept: saying-the-invariant
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: The loop counts good stretches. Which sentences are true after every round, and which are not?
  groups:
    After every round:
    - '`found` counts the good stretches so far'
    - '`seen` counts the totals so far'
    Not after every round:
    - '`found` is the answer for the whole street'
    - '`total` is 0'
  replies:
  - piece: '`found` counts the good stretches so far'
    note: This holds after the first house, and after the last one.
  - piece: '`seen` counts the totals so far'
    note: Each round adds one total to it, so it stays true.
  - piece: '`found` is the answer for the whole street'
    note: This is true at the end. After the first house, it is only a hope.
  - piece: '`total` is 0'
    note: That happens when a stretch from the first house is good, and not in each round.
  reference_answer: '"So far" is the useful part. At the end, it means everything.'
  difficulty: 3
- key: saying-the-invariant-solve-7
  concept: saying-the-invariant
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You count the coins in a large box, and the phone rings again and again. What do you do so that you never
    have to start again?
  options:
  - text: Lay each counted coin to the left, and note the sum so far
    correct: true
  - text: Count on to the end, and write down the sum when all is done
    note: That helps only at the end. A call in the middle costs you everything.
  - text: Remember how many coins you have counted so far
    note: 37 coins, but which ones, and what are they worth?
  reference_answer: '"The sum on the paper is the sum of the coins on the left." This is true after every coin.'
  difficulty: 3
---

## Three signs, one name {#naming-the-pattern}
<!-- locator: Idea 1 -->
<!-- concept: naming-the-pattern -->
<!-- level: beginner -->

Mia: "Here are the noise levels of five houses in a street: 62, 58, 60, 57, 63. How many stretches of neighbouring houses have an average of exactly 60?"

Sam notes the **signs**: neighbours, how many, exactly. The average is awkward, because it needs the length. So Sam takes 60 away from each level: 2, -2, 0, -3, 3. Now the question is: "Which stretches add up to **0**?"

First guess: a window. But some values are **negative** now, so a longer stretch can have a **smaller** sum, and the window does not know when to shrink. Second guess: running totals and a dictionary. That fits all the signs.

A doctor also hears several signs before naming an illness. But you can test your guess in a minute.

**Now you:** solve it on paper first, and speak aloud. The times in the steps are only a suggestion.

<!-- level: intermediate -->

Mia: "Noise levels of five houses: 62, 58, 60, 57, 63. How many stretches of neighbouring houses have an average of exactly 60?"

**Collect the signs, name a pattern that fits all of them, and test it on a small example.**

- **Neighbours, how many, exactly:** a window, or running totals.
- **Average:** take 60 away from each level: 2, -2, 0, -3, 3. Now a good stretch adds up to 0.
- **Negative values:** a longer stretch can have a smaller sum. So a window fails.

What is left: running totals and a dictionary. A doctor waits for several signs too, before naming an illness. But you can test your guess in a minute.

**Now you:** solve it on paper first, and speak aloud. The times in the steps are only a suggestion.

<!-- level: advanced -->

Some signs, and what they point at:

- **Neighbours, a limit, nothing negative:** a window.
- **Neighbours, an exact sum:** running totals and a dictionary.
- **Many questions about blocks:** stored totals.
- **Many changes to ranges:** marks at both ends.
- **Numbers from 1 to n:** each has its own place.

Often you must change the question before a sign shows. "Average 60" became "sum 0" by one subtraction. "As many red as blue" becomes "sum 0" with +1 and -1.

A name is a guess. Test it on the smallest example that could break it. Say the guess aloud, with its reason: "Neighbours and an exact sum, so I think of running totals."

**Now you:** solve it on paper first, and speak aloud. The times in the steps are only a suggestion.


## One sentence for every round {#saying-the-invariant}
<!-- locator: Idea 2 -->
<!-- concept: saying-the-invariant -->
<!-- level: beginner -->

Sam walks along the street with a running total of the changed levels. A dictionary, `seen`, counts how often each total has come. When a total comes again, everything between the two adds up to 0.

Before typing, Sam says one sentence: "After **every** round, `found` counts all good stretches that end at this house or earlier, and `seen` counts all totals so far." That is an **invariant**: it stays true from round to round, and not only at the **end**.

The sentence helps at once. Should Sam store the total first, or look it up first? If it is stored first, it finds **itself**. That would be a stretch with **no** houses. So look first, then store.

It is like shopping with a list: "All I need up to aisle 3 is in the bag." At the last aisle, you have everything.

<!-- level: intermediate -->

Walk along the street with a running total of level minus 60. `seen` counts how often each total has come. If one comes again, the houses between add up to 0.

An **invariant** is **one sentence about your variables that is true before the loop and after every round**: "`found` counts the good stretches that end here or earlier, and `seen` counts all totals so far."

- **Before the loop:** only the 0 before the first house has come: `{0: 1}`.
- **In a round:** look up, then store. A total stored first finds itself, a stretch with no houses.
- **At the end:** "here or earlier" means the whole street, so `found` is the answer.

In a shop, you can say it after each aisle: "All I need up to here is in the bag."

<!-- level: advanced -->

How do you find the sentence? Take what you want at the end, and replace "the whole list" by "up to here". "All good stretches" becomes "all good stretches that end here or earlier".

If you cannot say it, one variable has no clear job yet. If a round breaks it, you have found the line with the mistake, before any test.

The sentence also changes with the question. If Mia asks for the *longest* stretch, counts do not help. Then `seen` must hold the **first** place of each total.

You need not say the word "invariant". "After each house, `found` is right for the street so far" does the same job.

An invariant shows that the result is right **if** the loop ends. That it ends is a second question. A `for` loop over a list always does.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Loop invariant](https://en.wikipedia.org/wiki/Loop_invariant), on Wikipedia: sentences that are true before and after each round of a loop.
- The lessons "The moving frame", "The backpack rule" and "Two receipts" in [Code Patterns](/pathways/code-patterns): windows, running totals, and how to choose between them.
