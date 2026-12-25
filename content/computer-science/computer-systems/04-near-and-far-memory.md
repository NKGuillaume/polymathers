---
slug: near-and-far-memory
title: Near and far memory
objectives:
- Arrange loops and data so that fast memory is used well
- Count cache misses in a simple model
concepts:
- memory-locality
- cache-lines
exercises:
- key: memory-locality-recall-1
  concept: memory-locality
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is temporal locality?
  options:
  - text: Using the same data again soon
    correct: true
  - text: Using data that lies next to other data
    note: That is spatial locality.
  - text: Using data in the order of its age
    note: The age of data does not matter here.
  reference_answer: '"Temporal" is about time: used now, and soon again.'
  difficulty: 1
- key: memory-locality-recall-2
  concept: memory-locality
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these has good spatial locality?
  options:
  - text: Reading an array from start to end
    correct: true
  - text: Following links to nodes spread over memory
    note: Each step may lead to a far-off place.
  - text: Reading random entries of a very large table
    note: The next entry is hardly ever nearby.
  reference_answer: Each item lies directly beside the one before.
  difficulty: 1
- key: memory-locality-apply-1
  concept: memory-locality
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In C, `photo[y][x]` is stored row by row, and `y` is the row. You add up all the pixels of a very large
    picture. Which order is likely to be fastest?
  options:
  - text: Outer loop over `y`, inner loop over `x`
    correct: true
  - text: Outer loop over `x`, inner loop over `y`
    note: Every step of the inner loop jumps a whole row.
  - text: Either one, as the number of steps is equal
    note: The steps are equal in number, not in waiting time.
  reference_answer: The inner loop then walks along one row, from neighbour to neighbour.
  difficulty: 2
- key: cache-lines-recall-1
  concept: cache-lines
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is fetched from memory on a cache miss?
  options:
  - text: A whole line, often 64 bytes
    correct: true
  - text: Only the byte that was asked for
    note: Then the neighbours would each cost another trip.
  - text: The complete array that it belongs to
    note: The hardware knows nothing about arrays.
  reference_answer: This is why the neighbours are then quick to reach.
  difficulty: 1
- key: cache-lines-recall-2
  concept: cache-lines
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a conflict miss?
  options:
  - text: Too many lines compete for one set
    correct: true
  - text: Two threads change one variable at once
    note: That is a data race, which is another problem.
  - text: The data has never been loaded before
    note: That is a cold miss.
  reference_answer: The cache may have room elsewhere, but those lines are not allowed to go there.
  difficulty: 1
- key: cache-lines-apply-1
  concept: cache-lines
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A hit takes 4 cycles. 2% of the accesses miss, and each miss costs 200 cycles more. What is the average
    time of an access?
  answer: 8
  tolerance: 0
  unit: cycles
  reference_answer: $4 + 0.02 \times 200 = 8$. Two misses in a hundred have doubled the time.
  difficulty: 2
- key: cache-lines-connect-1
  concept: cache-lines
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A large array holds integers of 4 bytes, and a line has 64 bytes. Program A reads every integer. Program
    B reads only every 16th. The cache starts empty. How many lines does B fetch, compared with A?
  options:
  - text: Just as many
    correct: true
  - text: A sixteenth as many
    note: B uses a sixteenth of the *integers*, but it touches every line.
  - text: Sixteen times as many
    note: B cannot fetch more lines than the array has.
  reference_answer: 16 integers fill a line, so B takes one from each packet. It does far less work, but it waits
    for the same trips.
  difficulty: 3
- key: memory-locality-do-1
  concept: memory-locality
  kind: check
  dimension: application
  format: order
  prompt: Order the kinds of memory from the fastest to the slowest.
  items:
  - Register
  - First-level cache
  - Main memory
  - Solid-state disk
  - Spinning disk
  reference_answer: At each step down there is usually more room, and a longer wait.
  difficulty: 2
- key: memory-locality-do-2
  concept: memory-locality
  kind: check
  dimension: application
  format: sort
  prompt: Which kind of locality is it?
  groups:
    Temporal, the same again:
    - A loop counter, read in every round
    - One total, updated again and again
    Spatial, things nearby:
    - The pixels of a row, read from left to right
    - Two fields side by side in one record
  reference_answer: 'Time or space: used soon again, or lying close by.'
  difficulty: 2
- key: memory-locality-solve-3
  concept: memory-locality
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A picture with 1000 rows of 2000 pixels is stored row by row in one long array. This C code gets the right
    sum, but it jumps 1000 places at every step. Find the line and fix it.
  code: true
  lines:
  - for (int y = 0; y < 1000; y++)
  - '    for (int x = 0; x < 2000; x++)'
  - '        sum += pixels[x * 1000 + y];'
  - report(sum);
  wrong: 2
  fix: '        sum += pixels[y * 2000 + x];'
  decoys:
  - '        sum += pixels[y * 1000 + x];'
  - '        sum += pixels[x * 2000 + y];'
  reference_answer: Row y starts at y * 2000. Now each step of the inner loop goes to the direct neighbour. The
    first wrong answer counts some pixels twice, and the second leaves the array.
  difficulty: 2
- key: cache-lines-do-1
  concept: cache-lines
  kind: check
  dimension: application
  format: blanks
  prompt: A line has 64 bytes, and a number has 8. The array starts at the start of a line, and the cache is empty.
    In this simple model, nothing is fetched ahead.
  text: One line holds {{8}} numbers. Reading 800 numbers in order causes {{100}} misses and {{700}} hits.
  decoys:
  - '64'
  - '800'
  - '72'
  reference_answer: One miss for each line, and then seven hits in the same line.
  difficulty: 2
- key: cache-lines-do-2
  concept: cache-lines
  kind: check
  dimension: application
  format: sort
  prompt: A small cache has 4 places. A line goes to the place given by the remainder of its number divided by 4.
    Where do these lines go?
  groups:
    Place 0:
    - Line 8
    - Line 12
    Place 1:
    - Line 5
    - Line 13
    Place 3:
    - Line 7
    - Line 11
  reference_answer: Lines 8 and 12 push each other out, even while place 2 is empty.
  difficulty: 2
- key: cache-lines-solve-3
  concept: cache-lines
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The same cache with 4 places. A program reads the lines 0, 4, 0, 4. Find the wrong statement and fix it.
  lines:
  - The first read of line 0 is a miss, since the cache is empty.
  - Line 4 also belongs to place 0, and pushes line 0 out.
  - The second read of line 0 is a hit.
  - With two places in each set, both lines could stay.
  wrong: 2
  fix: The second read of line 0 is a miss.
  decoys:
  - The second read of line 0 uses place 1.
  - The second read of line 0 is not allowed.
  reference_answer: 'These are conflict misses: three places are empty, and the two lines still fight for one.'
  difficulty: 2
- key: memory-locality-distinguish-1
  concept: memory-locality
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is each change faster mainly because it does fewer steps, or because the data is nearer?
  groups:
    Fewer steps:
    - Use binary search, not a full scan
    - Look names up in a hash table, not a list
    - Stop the search at the first match
    Nearer data:
    - Loop row by row, not column by column
    - Sum an array copy of a list, many times
  replies:
  - piece: Loop row by row, not column by column
    note: The same items are added, but neighbour after neighbour.
  - piece: Sum an array copy of a list, many times
    note: Each sum still visits every item, now side by side.
  - piece: Use binary search, not a full scan
    note: It looks at far fewer items, even though it jumps about.
  - piece: Look names up in a hash table, not a list
    note: It goes almost straight to the name.
  - piece: Stop the search at the first match
    note: The items after the match are never looked at.
  reference_answer: Locality keeps the work and shortens the waiting. A better algorithm removes work, whatever
    the memory does.
  difficulty: 3
- key: memory-locality-transfer-1
  concept: memory-locality
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A sensor log is far too big for any cache. A script reads it all to find the highest value, again for
    the lowest, and again for the total. What uses locality better?
  options:
  - text: One pass that does all three jobs
    correct: true
  - text: The same three passes, total first
    note: Whichever goes first, the log is still fetched three times.
  - text: Three passes, each one run backwards
    note: The neighbours are still read in turn, three times over.
  - text: Three passes over three copies of it
    note: That is more data to fetch, and no value is used again sooner.
  reference_answer: Each reading is fetched once and used three times straight away. That is temporal locality.
  difficulty: 3
- key: cache-lines-distinguish-1
  concept: cache-lines
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What kind of miss is it? Nothing is fetched ahead.
  groups:
    Cold:
    - The first ever read of a file's buffer
    - A new array's first line is read
    Capacity:
    - A second pass over 1 MB, with a 32 KB cache
    - A filter reads 100 MB again from the start
    Conflict:
    - Two lines evict each other; the other sets are empty
    - Rows exactly 4 KB apart fight over one set
  replies:
  - piece: The first ever read of a file's buffer
    note: It was never in the cache, so no cache size helps.
  - piece: A new array's first line is read
    note: A first use always misses.
  - piece: A second pass over 1 MB, with a 32 KB cache
    note: The data in use is far larger than the cache.
  - piece: A filter reads 100 MB again from the start
    note: By the time it starts again, the start is long gone.
  - piece: Two lines evict each other; the other sets are empty
    note: There is room, but these two lines may not use it.
  - piece: Rows exactly 4 KB apart fight over one set
    note: Their addresses pick the same set.
  reference_answer: 'Cold: never loaded before. Capacity: more data in use than the cache holds. Conflict: room
    elsewhere, but not in the set that is needed.'
  difficulty: 3
- key: cache-lines-transfer-1
  concept: cache-lines
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A game has 1000 players. Each record is 128 bytes and holds a 4-byte score. A loop adds up the scores.
    A line is 64 bytes, arrays start on a line, the cache starts empty, and nothing is fetched ahead.
  text: |-
    Reading the scores from the records costs {{1000}} misses.
    From an array of scores only, it costs {{63}} misses.
  decoys:
  - '2000'
  - '62'
  - '16'
  replies:
  - piece: '2000'
    note: Each record covers two lines, but the loop touches only the one with the score.
  - piece: '62'
    note: 62 lines hold 992 scores. The last 8 need one more line.
  - piece: '16'
    note: 16 is how many scores fit in a line, not how many lines are needed.
  reference_answer: With whole records, each score sits in a line of its own. Alone, 16 scores share a line, and
    1000 of them need 63 lines.
  difficulty: 3
---

## Salt beside the stove {#memory-locality}
<!-- locator: Idea 1 -->
<!-- concept: memory-locality -->
<!-- level: beginner -->

You cook. The salt stands beside the stove: one second. The flour is in the cellar: two minutes. Something from a far-off shop takes days.

You cannot keep everything beside the stove, as there is no room. So you keep there what you use **again and again**. And if you go down to the cellar, you bring up the things that stand **next to each other** and that you will need soon.

Computers have the same problem. Fast memory is small, and large memory is slow. A program that uses things in a good order hardly ever has to walk.

<!-- level: intermediate -->

Rough times, which differ between machines:

- register: under 1 nanosecond
- first cache: about 1 nanosecond
- main memory: about 100 nanoseconds
- solid-state disk: about 100 microseconds
- spinning disk: about 10 milliseconds

Two habits make this **memory hierarchy** work:

- **Temporal locality**: data used now is used again soon.
- **Spatial locality**: data nearby is used soon.

In C, a table `photo[y][x]` is stored row by row. If the inner loop runs over `x`, it visits neighbours. If it runs over `y`, it jumps a whole row each time. The same sum, the same number of steps, but on a large picture often several times slower.

<!-- level: advanced -->

Big O does not show this. Walking an array and walking a linked list are both $O(n)$, but the nodes of a list may be spread over memory, so each step can mean a wait. In practice, an array often wins even where the textbook favours a list.

The layout matters too. If a loop needs only the prices of a million products, an array of prices beats an array of complete product records.

The gain depends on the size: if all the data fits in a cache, the order hardly matters. Fortran and some other languages store tables column by column, so there the good order is the other one. In Python, a list holds references to objects, so for this effect you need arrays such as those of NumPy.


## Biscuits come in packets {#cache-lines}
<!-- locator: Idea 2 -->
<!-- concept: cache-lines -->
<!-- level: beginner -->

You would like one biscuit. The shop sells only packets of 16. So you walk there once, and carry home 16.

The next 15 biscuits cost you no walk at all.

But suppose you want one biscuit from each of 16 different packets. Now you walk 16 times, and most of what you carry home is never eaten.

The fast memory near the processor, the **cache**, works with such packets. They are called **lines**. Whoever uses the whole packet is fast.

<!-- level: intermediate -->

You know caching as keeping copies close by. Here the hardware does it, for every access. Memory is divided into **lines**, on most PCs of 64 bytes.

- **Hit**: the line is already there.
- **Miss**: the whole line is fetched, and an old one may have to go.

A line cannot go just anywhere. Its address selects a **set** with a few places. In the simplest cache, each set has one place.

Misses come in three kinds: **cold** (first use), **capacity** (too much data in use), and **conflict** (too many lines for one set).

Average time = hit time + miss rate × extra time per miss. With 1 ns, 5% and 100 ns, this gives $1 + 0.05 \times 100 = 6$ ns.

<!-- level: advanced -->

Real machines have several levels, and they fetch lines ahead when they detect a regular pattern (**prefetching**). So a simple count of misses gives the right picture, but not the exact time. Tools such as `perf` count real misses.

Conflicts can appear at strange sizes: if the rows of a table are exactly a power of two apart, many of them compete for the same sets, and a slightly larger row can be faster.

With several cores, lines cause **false sharing**. Two threads change two different variables that happen to lie in the same line. The line then travels back and forth between the cores, although no data is really shared. Some Apple processors use lines of 128 bytes, so do not build in the number 64 without need.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Computer Systems: A Programmer's Perspective, chapter 6, on the memory hierarchy. [The book's page](https://csapp.cs.cmu.edu/3e/home.html).
- [What every programmer should know about memory](https://lwn.net/Articles/250967/) by Ulrich Drepper, on LWN.net. From 2007, so take its numbers as history.
