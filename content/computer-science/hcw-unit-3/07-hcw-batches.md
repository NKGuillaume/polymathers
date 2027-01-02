---
slug: hcw-batches
title: Working in batches
objectives:
- Work out what a batch saves and how long the first item waits
- Choose a batch size for a given purpose
concepts:
- hcw-batch
exercises:
- key: a-hundred-scores
  concept: hcw-batch
  kind: check
  dimension: application
  format: steps
  solved:
  - How many trips are there? Each costs the fixed part once.
  - Total = trips × fixed cost + items × cost per item.
  - 'Smaller case: 10 scores in batches of 5: 2 × 10 + 10 × 1 = 30 ms.'
  parts:
  - kind: number
    ask: 'One at a time: how many ms in total?'
    right: 1100
    slips:
    - t: 1000
      note: Each score also costs 1 ms.
    - t: 110
      note: That’s with a single trip.
    reply: 100 × 10 + 100 × 1.
  - kind: number
    ask: 'In batches of 20: how many ms in total?'
    right: 150
    slips:
    - t: 1100
      note: There are only 5 trips now.
    - t: 50
      note: The scores themselves cost time, too.
    reply: 5 × 10 + 100 × 1.
  - kind: number
    ask: 'All 100 at once: how many ms in total?'
    right: 110
    slips:
    - t: 10
      note: The scores themselves cost time, too.
    reply: 1 × 10 + 100 × 1. From 20 to 100, you gain only another 40 ms.
  prompt: Saving costs 10 ms for each trip to the disk, plus 1 ms for each score. You have 100 scores.
  reference_answer: 1,100, then 150, then 110 ms.
  difficulty: 2
- key: a-hundred-scores-2
  concept: hcw-batch
  kind: check
  dimension: application
  format: steps
  solved:
  - How many trips are there? Each costs the fixed part once.
  - Total = trips × fixed cost + items × cost per item.
  - 'Smaller case: 10 scores in batches of 5: 2 × 10 + 10 × 1 = 30 ms.'
  parts:
  - kind: number
    ask: 'One at a time: how many minutes in total?'
    right: 1920
    slips:
    - t: 1800
      note: Each parcel also costs 2 minutes.
    - t: 150
      note: That’s with a single trip.
    reply: 60 × 30 + 60 × 2.
  - kind: number
    ask: 'In loads of 20: how many minutes in total?'
    right: 210
    slips:
    - t: 90
      note: The parcels themselves cost time, too.
    - t: 1920
      note: There are only 3 trips now.
    reply: 3 × 30 + 60 × 2.
  - kind: number
    ask: 'All 60 at once: how many minutes in total?'
    right: 150
    slips:
    - t: 30
      note: The parcels themselves cost time, too.
    reply: 1 × 30 + 60 × 2. From 20 to 60, you gain only another 60 minutes.
  prompt: A parcel van needs 30 minutes to drive to the village and back, plus 2 minutes for each parcel. There
    are 60 parcels.
  reference_answer: 1,920, then 210, then 150 minutes.
  difficulty: 2
  case_of: a-hundred-scores
- key: how-large-a-batch
  concept: hcw-batch
  kind: check
  dimension: application
  format: sort
  groups:
    Large batches:
    - Copying last year’s photos overnight
    - Sending a monthly report to 50,000 people
    Small, or none:
    - Letters in a chat
    - A fire alarm from a sensor
    - A payment at the till
  replies:
  - piece: A payment at the till
    note: The customer is standing there, and the payment mustn’t get lost.
  - piece: Copying last year’s photos overnight
    note: Nobody waits for a single photo.
  prompt: How large should the batches be?
  reference_answer: Is somebody waiting for the single item? Then keep it small.
  difficulty: 2
- key: how-large-a-batch-2
  concept: hcw-batch
  kind: check
  dimension: application
  format: sort
  groups:
    Large batches:
    - Counting page visits for a yearly chart
    - Moving an old archive to a new disk
    Small, or none:
    - Moves in an online chess game
    - Brake signals in a car
    - A call for help from a hiker
  replies:
  - piece: Moves in an online chess game
    note: Your opponent is waiting for this one move.
  - piece: Moving an old archive to a new disk
    note: Only the end of it all matters.
  prompt: How large should the batches be?
  reference_answer: Is somebody waiting for the single item? Then keep it small.
  difficulty: 2
  case_of: how-large-a-batch
- key: the-forgotten-score
  concept: hcw-batch
  kind: check
  dimension: application
  format: steps
  code:
  - waiting.push(score)
  - if (full()) saveAll()
  - showList()
  solved:
  - Who fills the batch? If nobody else comes, it’s never full.
  - Add a second rule that doesn’t depend on how many there are.
  - 'Smaller case: a bus that leaves only when it’s full. What happens on Sunday night?'
  parts:
  - kind: line
    ask: Tap the line that makes Ana wait.
    right: 2
    miss: Which line decides when the saving happens?
    reply: With a single player, there are never 20.
  - kind: fix
    ask: Repair it.
    text: if (full() {{|| waited(1000)}}) saveAll()
    tiles:
    - t: '&& waited(1000)'
      note: Then it has to be full **and** old, which is even stricter.
    - t: '|| full()'
      note: Asking the same thing twice changes nothing.
    reply: Full, or one second old, whichever comes first.
  - kind: choice
    ask: The power fails before the saving. What is lost at most?
    right:
    - The scores still waiting in memory
    wrong:
    - t: All the scores of the day
      note: Saved batches are on the disk.
    - t: Nothing, since each score was collected
      note: Collected in memory. What does memory keep without power?
    reply: At most one second of scores now. Before the repair, it could be a whole night.
  prompt: A game collects scores and saves them when 20 are there. At night, only Ana plays. Her score doesn’t appear
    in the list until morning.
  reference_answer: Every batch needs a size **and** a time limit.
  difficulty: 2
- key: the-forgotten-score-2
  concept: hcw-batch
  kind: check
  dimension: application
  format: steps
  code:
  - waiting.push(report)
  - if (full()) send()
  - restartApp()
  solved:
  - Who fills the batch? If nobody else comes, it’s never full.
  - Add a second rule that doesn’t depend on how many there are.
  - 'Smaller case: a bus that leaves only when it’s full. What happens on Sunday night?'
  parts:
  - kind: line
    ask: Tap the line that makes the reports wait.
    right: 2
    miss: Which line decides when they’re sent?
    reply: At two a week, 50 takes half a year.
  - kind: fix
    ask: Repair it.
    text: if (full() {{|| waited(1, "day")}}) send()
    tiles:
    - t: '&& waited(1, "day")'
      note: Then it has to be full **and** old, which is even stricter.
    - t: '|| full()'
      note: Asking the same thing twice changes nothing.
    reply: Full, or a day old, whichever comes first.
  - kind: choice
    ask: The phone falls into the sea. What is lost at most?
    right:
    - The reports still waiting on the phone
    wrong:
    - t: All the reports ever made
      note: The ones already sent are on the server.
    - t: Nothing, since each report was collected
      note: Collected on the phone. Where is the phone?
    reply: At most one day of reports now.
  prompt: An app collects error reports and sends them when 50 are there. Ben’s phone crashes twice a week. His
    reports arrive after half a year.
  reference_answer: Every batch needs a size **and** a time limit.
  difficulty: 2
  case_of: the-forgotten-score
- key: batch-recall-1
  concept: hcw-batch
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: Cheaper for all, slower for one.
  difficulty: 1
  text: A batch pays the {{fixed}} cost only once. In return, the first item has to {{wait}}, and a crash loses
    everything that isn’t {{saved}} yet.
  decoys:
  - average
  - hurry
  - read
- key: batch-recall-2
  concept: hcw-batch
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A trip costs 10 ms, and each item costs 1 ms. How many ms do 50 items take in batches of 10?
  reference_answer: 5 trips × 10 = 50, and 50 × 1 = 50.
  difficulty: 1
  answer: 100
  tolerance: 0
  unit: ms
- key: batch-apply-1
  concept: hcw-batch
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A message arrives every 10 ms. You send them in batches of 20. How many ms does the first message of a
    batch wait until the 20th is there?
  reference_answer: '19 more have to arrive: 19 × 10 = 190.'
  difficulty: 2
  answer: 190
  tolerance: 0
  unit: ms
- key: batch-apply-2
  concept: hcw-batch
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each call to a translation service takes 200 ms plus 5 ms per sentence. Somebody may wait 300 ms at most.
    How many sentences fit into one call?
  reference_answer: 300 − 200 = 100 ms are left, and 100 ÷ 5 = 20.
  difficulty: 2
  answer: 20
  tolerance: 0
  unit: sentences
- key: batch-distinguish-1
  concept: hcw-batch
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Saving one score takes 11 ms, and 10 of those are the trip. Two ideas: a disk that writes each score
    twice as fast, or batches of 10. Which one brings more?'
  reference_answer: First find out which part of the cost is large. Here it’s the trip, and a batch pays it once.
  difficulty: 3
  options:
  - text: The batches, since they share the trip
    correct: true
  - text: The disk, since it speeds up every score
    note: Writing takes only 1 of the 11 ms. The trip stays.
  - text: They bring the same
    note: 'Work it out for 10 scores: 105 ms, or 20 ms.'
- key: batch-transfer-1
  concept: hcw-batch
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: Your street collects shopping wishes, and one person drives to the shop for everybody. What happens if
    you wait for more wishes before each drive?
  reference_answer: Each trip is shared by more people, and the early ones wait longer.
  difficulty: 3
  groups:
    Goes down:
    - Trips per week
    - Fuel for each wish
    Goes up:
    - Waiting time for the first wish
    - Wishes lost if the list disappears
  replies:
  - piece: Wishes lost if the list disappears
    note: A longer list, a larger loss.
---

## One trip for many {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-batch -->
<!-- short -->

<!-- figure: 1 -->

### Make it larger
<!-- figure: 2 -->

### Hardly any gain
<!-- figure: 3 -->

<!-- task: a-hundred-scores -->

<!-- task: how-large-a-batch -->

## When nobody else comes {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-batch -->
<!-- short -->

### The last bus
<!-- figure: 4 -->

<!-- task: the-forgotten-score -->

### Tell a friend
A full bus is cheap for everybody. But the one who got on first has waited the longest.

Next puzzle: how does the program you write become something a core can run at all?

## Fixed cost and cost per item {#full-1}
<!-- locator: Full text -->

Many jobs have two costs: one for each trip, however much it carries, and one for each item. Trips to a disk are like that, and so are requests over a network, calls to a graphics chip, and drives to the shop.

Time = trips × fixed cost + items × cost per item.

If the fixed cost is large, batches help a lot at first. Doubling the batch halves the trips. Later there’s hardly anything left to halve.

You pay with waiting. If an item arrives every 10 ms, the first one in a batch of 20 waits 190 ms for the others. You also need memory for the items that are waiting.

## What can go wrong {#full-2}
<!-- locator: Full text -->

**Quiet times.** If only the size counts, the last items wait for ever. So add a time limit: send when it’s full, or when the oldest item has waited long enough.

**Crashes.** What’s waiting in memory is lost when the power fails. If that mustn’t happen, save first and answer “done” afterwards. Databases do this: they collect several commits for one trip to the disk, and nobody is told “saved” before it’s done.

**One bad item.** If one of 100 items is faulty, do the other 99 count? Decide that before it happens.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Write-ahead logging: commit_delay](https://www.postgresql.org/docs/current/runtime-config-wal.html) in the PostgreSQL manual: a database waits a moment so that several commits share one trip.
- [Batch processing in Kafka](https://kafka.apache.org/documentation/#producerconfigs_linger.ms) has both rules, a size and a time limit, as two settings.
