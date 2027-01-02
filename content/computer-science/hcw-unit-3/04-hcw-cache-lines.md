---
slug: hcw-cache-lines
title: Cache lines
objectives:
- Count the trips to memory for a way of walking through data
- Arrange data so that one trip brings more of what you need
concepts:
- hcw-line
exercises:
- key: count-the-trips
  concept: hcw-line
  kind: check
  dimension: application
  format: steps
  solved:
  - How many numbers fit into one line? 64 ÷ 8 = 8.
  - 'Ask for each line: is anything in it needed? Then it costs one trip, for one number or for all.'
  - 'Smaller case: 16 numbers, every second one. Both lines are touched: 2 trips.'
  parts:
  - kind: number
    ask: How many numbers fit into one line?
    right: 8
    slips:
    - t: 64
      note: That’s bytes. One number takes 8 of them.
    reply: 64 ÷ 8 = 8.
  - kind: number
    ask: You read all 800. How many trips to memory?
    right: 100
    slips:
    - t: 800
      note: One trip brings 8 numbers.
    reply: 800 ÷ 8 = 100.
  - kind: number
    ask: You read only every eighth number, 100 in all. How many trips?
    right: 100
    slips:
    - t: 13
      note: The numbers you need aren’t next to each other.
    - t: 12.5
      note: The numbers you need aren’t next to each other.
    reply: Each one lies in a line of its own.
  prompt: A line holds 64 bytes, and a number takes 8 bytes. You have 800 numbers in a row, and none is in the cache
    yet.
  reference_answer: An eighth of the reads, and just as many trips.
  difficulty: 2
- key: count-the-trips-2
  concept: hcw-line
  kind: check
  dimension: application
  format: steps
  solved:
  - How many numbers fit into one line? 64 ÷ 8 = 8.
  - 'Ask for each line: is anything in it needed? Then it costs one trip, for one number or for all.'
  - 'Smaller case: 16 numbers, every second one. Both lines are touched: 2 trips.'
  parts:
  - kind: number
    ask: How many pixels fit into one line?
    right: 16
    slips:
    - t: 64
      note: That’s bytes. One pixel takes 4 of them.
    reply: 64 ÷ 4 = 16.
  - kind: number
    ask: You read all 1,600. How many trips to memory?
    right: 100
    slips:
    - t: 1600
      note: One trip brings 16 pixels.
    reply: 1,600 ÷ 16 = 100.
  - kind: number
    ask: You read only every fourth pixel, 400 in all. How many trips?
    right: 100
    slips:
    - t: 400
      note: Four of the pixels you need share a line.
    - t: 25
      note: Every line still has something you need in it.
    reply: Every line is still touched, for 4 pixels each.
  prompt: A line holds 64 bytes, and a pixel takes 4 bytes. You have 1,600 pixels in a row, and none is in the cache
    yet.
  reference_answer: A quarter of the reads, and just as many trips.
  difficulty: 2
  case_of: count-the-trips
- key: the-average-read
  concept: hcw-line
  kind: check
  dimension: application
  format: steps
  solved:
  - Every read costs the short time. Only misses cost the long time on top.
  - Work out 100 reads in total, and then divide.
  - 'Smaller case: 10 reads, 1 miss, 1 ns each and 100 ns extra: 110 ns, so 11 on average.'
  parts:
  - kind: number
    ask: You read a row of numbers, 8 to a line. Of 800 reads, 100 miss. How many ns in total?
    right: 10800
    slips:
    - t: 800
      note: That’s without the trips.
    - t: 10000
      note: That’s only the trips.
    reply: 800 × 1 + 100 × 100.
  - kind: number
    ask: Another program misses in 5 of 100 reads. How many ns does a read take on average?
    right: 6
    slips:
    - t: 5
      note: The 1 ns comes on top, for every read.
    - t: 50.5
      note: That’s halfway between 1 and 100. But misses are rare.
    reply: (100 × 1 + 5 × 100) ÷ 100 = 6.
  - kind: number
    ask: You get the misses down from 5 to 2 in 100. What’s the average now?
    right: 3
    slips:
    - t: 4
      note: Each miss fewer in 100 saves 1 ns on average.
    reply: (100 + 200) ÷ 100 = 3. Twice as fast.
  prompt: A read from the cache takes 1 ns. If the line isn’t there, 100 ns come on top.
  reference_answer: A few misses decide the average, because each one costs so much.
  difficulty: 2
- key: the-average-read-2
  concept: hcw-line
  kind: check
  dimension: application
  format: steps
  solved:
  - Every read costs the short time. Only misses cost the long time on top.
  - Work out 100 reads in total, and then divide.
  - 'Smaller case: 10 reads, 1 miss, 1 ns each and 100 ns extra: 110 ns, so 11 on average.'
  parts:
  - kind: number
    ask: You look something up 50 times, and 5 times the book isn’t there. How many minutes in total?
    right: 250
    slips:
    - t: 50
      note: That’s without the walks.
    - t: 200
      note: That’s only the walks.
    reply: 50 × 1 + 5 × 40.
  - kind: number
    ask: How many minutes does one look-up take on average?
    right: 5
    slips:
    - t: 20.5
      note: That’s halfway between 1 and 40. But walks are rare.
    reply: 250 ÷ 50 = 5.
  - kind: number
    ask: A friend misses only 1 time in 50. What’s the friend’s average, in minutes?
    right: 1.8
    slips:
    - t: 1
      note: There’s still one walk in there.
    reply: (50 + 40) ÷ 50 = 1.8.
  prompt: A book on your desk takes 1 minute to open. If it isn’t there, fetching it from the library takes 40 minutes
    on top.
  reference_answer: A few walks decide the average, because each one costs so much.
  difficulty: 2
  case_of: the-average-read
- key: better-arranged
  concept: hcw-line
  kind: check
  dimension: application
  format: sort
  groups:
    Gets faster:
    - Add up all the prices
    - Find the highest price
    Does not:
    - Print name, text and price of product 7
    - Show one whole record after the other
  replies:
  - piece: Show one whole record after the other
    note: You need every byte of the line. Splitting it up means more trips, not fewer.
  - piece: Find the highest price
    note: It reads only prices, and then 8 of them come with each trip.
  prompt: A shop has a million products. Each record holds a name, a text, a price and a stock count, 64 bytes in
    all. Which loops get faster if the prices are kept in a list of their own?
  reference_answer: A list of its own helps if you need one field from many records.
  difficulty: 2
- key: better-arranged-2
  concept: hcw-line
  kind: check
  dimension: application
  format: sort
  groups:
    Gets faster:
    - Count the figures with no health left
    - Work out the average health
    Does not:
    - Draw a figure with its name and clothes
    - Save all the records completely
  replies:
  - piece: Draw a figure with its name and clothes
    note: Health isn’t even needed here.
  - piece: Count the figures with no health left
    note: It reads only health, and then many values come with each trip.
  prompt: A game has 100,000 figures. Each record holds position, name, clothes and health, 64 bytes in all. Which
    loops get faster if the health values are kept in a list of their own?
  reference_answer: A list of its own helps if you need one field from many records.
  difficulty: 2
  case_of: better-arranged
- key: line-recall-1
  concept: hcw-line
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: One trip, many bytes.
  difficulty: 1
  text: Memory is never fetched byte by byte, but in {{lines}} of mostly 64 bytes. So the {{neighbours}} come along
    for free. Count the {{trips}} and not the reads.
  decoys:
  - words
  - copies
  - results
- key: line-recall-2
  concept: hcw-line
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A line holds 64 bytes. A number takes 4 bytes. How many numbers does one trip bring at most?
  reference_answer: 64 ÷ 4.
  difficulty: 1
  answer: 16
  tolerance: 0
  unit: numbers
- key: line-apply-1
  concept: hcw-line
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Records of 64 bytes each lie in a row, one per line. You need one 8-byte field from 1,000 of them. How
    many trips do you save if these fields lie next to each other instead?
  reference_answer: 1,000 trips before. Afterwards 1,000 ÷ 8 = 125.
  difficulty: 3
  answer: 875
  tolerance: 0
  unit: trips
- key: line-apply-2
  concept: hcw-line
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A list of a million numbers is stored in a row. A linked chain holds the same numbers, each cell somewhere
    in memory. Adding up the chain takes much longer. Why?
  reference_answer: In a row, one trip brings several numbers. In the chain, the neighbour in memory is something
    else.
  difficulty: 2
  options:
  - text: Each cell can cost a trip of its own
    correct: true
  - text: The chain needs more additions
    note: It’s a million additions in both.
  - text: Numbers in a chain are larger
    note: They’re the same numbers. Where do they lie?
- key: line-distinguish-1
  concept: hcw-line
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two programs read the same list. A reads the first 8 numbers 1,000 times. B reads 8,000 different numbers,
    once each and in order. Which one makes more trips?
  reference_answer: A needs one line. B needs 8,000 ÷ 8 = 1,000. Used **again** and lying **next to each other**
    are two separate reasons for a hit.
  difficulty: 3
  options:
  - text: B, with about 1,000 trips
    correct: true
  - text: A, since it reads the same ones over and over
    note: After the first trip they’re in the cache.
  - text: Both the same, since both read 8,000 times
    note: The reads are the same. How many different lines are there?
- key: line-transfer-1
  concept: hcw-line
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: Eggs come in boxes of ten, and the shop is far away. Which plans make good use of each trip?
  reference_answer: The trip costs the same, whether you use one egg or ten.
  difficulty: 3
  groups:
    Good use:
    - Bake two cakes with five eggs each today
    - Make ten omelettes this morning
    Poor use:
    - One egg today, and the other nine go bad
    - Buy a box for each single egg you need
  replies:
  - piece: Bake two cakes with five eggs each today
    note: Two jobs, one box.
---

## The whole box {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-line -->
<!-- short -->

<!-- figure: 1 -->

### Fewer and fewer
<!-- figure: 2 -->

### Where the time goes
<!-- figure: 3 -->

<!-- task: count-the-trips -->

<!-- task: the-average-read -->

## Who lies next to whom {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-line -->
<!-- short -->

### A million prices
<!-- figure: 4 -->

<!-- task: better-arranged -->

### Tell a friend
The shop sells eggs only by the box. So plan meals that use up the box.

Next puzzle: one core waits for its line. What if **two** cores need the same one?

## How a line gets into the cache {#full-1}
<!-- locator: Full text -->

When a core needs a byte that isn’t in the cache, the whole line around it is fetched: 64 bytes on most computers, 128 on some from Apple. After that, its neighbours are hits.

Average time per read = time of a hit + share of misses × extra time of a miss.

With 1 ns, 5% and 100 ns, that’s 1 + 0.05 × 100 = 6 ns. So a few misses more or less decide how fast a loop runs.

There are three reasons for a miss. The line was never there before. Or the data you’re working with is larger than the cache. Or too many lines want the same few places, because each line may go only to certain ones.

## What you can do {#full-2}
<!-- locator: Full text -->

**Walk in order.** In C and many other languages, a table is stored row by row. Let the inner loop go along the row.

**Keep together what you use together,** and keep apart what you don’t.

**Keep small what you go through often.** If it all fits into the cache, the order hardly matters.

Cores notice when you walk in order and fetch the next lines ahead of time. So real programs are often faster than this simple count says. The count still tells you which of two ways is better. Measure to find out by how much.

With several cores there’s a trap. If two of them keep changing **different** values in the **same** line, the line travels back and forth. That’s called false sharing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [CPU cache](https://en.wikipedia.org/wiki/CPU_cache) on Wikipedia: lines, sets and the kinds of misses.
- [What Every Programmer Should Know About Memory](https://lwn.net/Articles/250967/) is a long and thorough series, with measurements.
