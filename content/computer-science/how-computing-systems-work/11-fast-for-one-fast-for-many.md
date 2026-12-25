---
slug: fast-for-one-fast-for-many
title: Fast for one, fast for many
objectives:
- Work out how much work is under way at once, and how many places it needs
- Say what a faster part does for the whole time
- Choose the part that is worth improving
concepts:
- work-in-progress
- limit-of-a-speed-up
exercises:
- key: work-in-progress-do-1
  concept: work-in-progress
  kind: check
  dimension: comprehension
  format: numeric
  prompt: A car park gets 4 cars per minute, and each car stays 90 minutes. How many places does it need on average?
  answer: 360
  reference_answer: 4 cars per minute x 90 minutes = 360 cars.
  difficulty: 1
  tolerance: 0
- key: work-in-progress-do-2
  concept: work-in-progress
  kind: check
  dimension: application
  format: blanks
  prompt: A shop server gets 50 orders per second. Each one takes 200 milliseconds, and 1,000 milliseconds are one
    second.
  text: '200 milliseconds are {{0.2}} seconds.


    So {{10}} orders are under way at once.


    If each order takes twice as long, it is {{20}}.'
  decoys:
  - 10,000
  - '5'
  replies:
  - piece: 10,000
    gap: 2
    note: That is 50 x 200. But the orders come per second, and the 200 are milliseconds.
  - piece: '5'
    gap: 1
    note: 200 milliseconds are less than one second. Divide 200 by 1,000.
  - piece: '5'
    gap: 3
    note: Each order holds its place for longer, so more orders are under way, not fewer.
  reference_answer: 50 per second x 0.2 seconds = 10. Twice the time means twice the work under way.
  difficulty: 2
- key: work-in-progress-do-3
  concept: work-in-progress
  kind: check
  dimension: application
  format: sort
  prompt: Each server has 20 places. Are they enough on average?
  groups:
    Enough:
    - 100 per second, 0.1 seconds each
    - 5 per second, 3 seconds each
    Too few:
    - 300 per second, 0.1 seconds each
    - 50 per second, 1 second each
  replies:
  - piece: 100 per second, 0.1 seconds each
    note: 100 x 0.1 = 10.
  - piece: 5 per second, 3 seconds each
    note: 5 x 3 = 15. The time is long, but few arrive.
  - piece: 300 per second, 0.1 seconds each
    note: 300 x 0.1 = 30.
  - piece: 50 per second, 1 second each
    note: 50 x 1 = 50.
  reference_answer: Neither of the two numbers decides alone. Multiply them.
  difficulty: 2
- key: limit-of-a-speed-up-do-1
  concept: limit-of-a-speed-up
  kind: check
  dimension: application
  format: blanks
  prompt: 'To send a film, a phone needs 10 seconds: 6 to make the file smaller and 4 to send it. A new program
    makes files smaller three times as fast.'
  text: 'Making the file smaller now takes {{2}} seconds.


    The whole job takes {{6}} seconds.


    Even if the first part took no time, {{4}} seconds would remain.'
  decoys:
  - '3'
  - '3.3'
  replies:
  - piece: '3'
    gap: 1
    note: Three seconds less is not the same as three times as fast. Divide 6 by 3.
  - piece: '3.3'
    gap: 2
    note: That is 10 / 3. But only one of the two parts became faster.
  - piece: '4'
    gap: 2
    note: 4 seconds are for sending. Making the file smaller still takes some time too.
  reference_answer: 6 / 3 = 2, and the 4 seconds for sending stay as they are.
  difficulty: 1
- key: limit-of-a-speed-up-do-2
  concept: limit-of-a-speed-up
  kind: check
  dimension: application
  format: order
  prompt: 'A page takes 1,000 ms: 700 for the query, 200 for the pictures and 100 for the script. Order the changes
    by the time they save, the largest first.'
  items:
  - Query twice as fast
  - Pictures four times as fast
  - Script ten times as fast
  - Query one tenth shorter
  reference_answer: They save 350, 150, 90 and 70 ms. The largest factor, ten times, belongs to the smallest part.
  difficulty: 2
  replies:
  - piece: Pictures four times as fast
    before: Query twice as fast
    note: Four times as fast sounds like more. But it saves 150 of 200 ms, and the query saves 350 of 700.
  - piece: Script ten times as fast
    before: Query twice as fast
    note: Ten times as fast sounds like a lot. But the script takes only 100 ms, so it saves 90.
  - piece: Query one tenth shorter
    before: Script ten times as fast
    note: A tenth of 700 is 70. The script saves 90.
- key: limit-of-a-speed-up-do-3
  concept: limit-of-a-speed-up
  kind: check
  dimension: application
  format: fix
  prompt: A job takes `total` seconds, and one part of it takes `part` seconds. The function returns the new time
    if this part gets `factor` times as fast. But `new_time(12, 6, 3)` returns `14.0`, and the right answer is 8.0.
    Find the wrong line and repair it.
  lines:
  - 'def new_time(total, part, factor):'
  - '    faster = part / factor'
  - '    return total + faster'
  wrong: 2
  fix: '    return total - part + faster'
  decoys:
  - '    return total / factor'
  - '    return total - faster'
  replies:
  - piece: '    return total / factor'
    note: 'This makes the whole job faster, not one part: `new_time(12, 6, 3)` returns `4.0`.'
  - piece: '    return total - faster'
    note: 'This takes away the new time of the part, not the old one: `new_time(12, 6, 3)` returns `10.0`.'
  code: true
  reference_answer: 'Take the old time of the part out, and put the new time in: 12 - 6 + 2 = 8.'
  difficulty: 3
- key: work-in-progress-recall-1
  concept: work-in-progress
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: Work under way = how many {{arrive}} per second x the {{time}} for each one.
  decoys:
  - are refused
  - price
  replies:
  - piece: are refused
    gap: 1
    note: 'Look at the door: what fills the places?'
  - piece: price
    gap: 2
    note: Which number says how long a place is taken?
  typed: true
  accept:
  - - Arrive
    - ARRIVE
    - come
    - Come
    - COME
    - come in
    - Come in
    - enter
    - Enter
    - ENTER
    - start
    - Start
    - START
    - arrivals
    - Arrivals
    - ARRIVALS
    - requests arrive
    - Requests arrive
    - arrive on average
    - Arrive on average
  - - Time
    - TIME
    - duration
    - Duration
    - DURATION
    - seconds
    - Seconds
    - SECONDS
    - length
    - Length
    - LENGTH
    - time taken
    - Time taken
    - service time
    - Service time
    - time needed
    - Time needed
  reference_answer: The product says how many places you need on average.
  difficulty: 1
- key: work-in-progress-recall-2
  concept: work-in-progress
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: If each request takes twice as long and just as many arrive, {{twice}} as many are under way.
  decoys:
  - half
  replies:
  - piece: half
    gap: 1
    note: Each request keeps its place for longer. Does that free places, or take more of them?
  typed: true
  accept:
  - - Twice
    - TWICE
    - two times
    - Two times
    - 2 times
    - double
    - Double
    - DOUBLE
    - 2x
  reference_answer: Each one keeps its place for twice as long.
  difficulty: 1
- key: work-in-progress-apply-1
  concept: work-in-progress
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A photo app gets 40 photos per second. One worker needs 250 milliseconds for a photo and handles one at
    a time. How many workers are busy on average?
  answer: 10
  reference_answer: 250 milliseconds are 0.25 seconds, and 40 x 0.25 = 10. In practice, plan some more, because
    photos do not come evenly.
  difficulty: 2
  tolerance: 0
- key: work-in-progress-apply-2
  concept: work-in-progress
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A shop gets 10 orders per second and has 30 places for orders under way. Each order asks a payment service,
    which normally answers in 0.2 seconds. Today it needs 4 seconds. What happens?
  options:
  - text: 'Nothing much: the shop itself is as fast as before.'
    note: Each order keeps its place in the shop until the payment service answers.
  - text: All places fill up, and new orders have to wait.
    correct: true
  - text: Fewer orders arrive, as each one takes longer.
    note: People press the button as often as before. Only the answer comes later.
  reference_answer: Normally, 10 x 0.2 = 2 orders are under way. Now it would be 10 x 4 = 40, but there are only
    30 places.
  difficulty: 3
- key: work-in-progress-distinguish-1
  concept: work-in-progress
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Two ways out if too much work is under way: make the time for each one shorter, or add places. Sort the
    changes.'
  groups:
    Shorter time for each:
    - 'A query gets an index: 5 ms, not 50 ms'
    - The cashier gets a quicker card reader
    More places:
    - The shop opens a second cash desk
    - A second server runs the same program
  replies:
  - piece: 'A query gets an index: 5 ms, not 50 ms'
    note: Each request keeps its place for a shorter time.
  - piece: The cashier gets a quicker card reader
    note: Each customer is done sooner.
  - piece: The shop opens a second cash desk
    note: Each customer takes as long as before, but two are served at once.
  - piece: A second server runs the same program
    note: One request is not quicker, but more fit in at once.
  reference_answer: With a shorter time, less work is under way. With more places, there is room for more.
  difficulty: 3
- key: work-in-progress-transfer-1
  concept: work-in-progress
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A warehouse sends out 500 parcels per day, and just as many come in. On average, 2,000 parcels lie inside.
    How many days does a parcel stay there on average?
  answer: 4
  reference_answer: 'The same rule, read backwards: parcels inside = parcels per day x days. So 2,000 = 500 x 4.'
  difficulty: 4
  tolerance: 0
- key: limit-of-a-speed-up-recall-1
  concept: limit-of-a-speed-up
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: Making one part faster helps only as much as that part's {{share}} of the whole time.
  decoys:
  - order
  replies:
  - piece: order
    gap: 1
    note: It does not matter if the part comes first or last. What does matter?
  typed: true
  accept:
  - - Share
    - SHARE
    - portion
    - Portion
    - PORTION
    - fraction
    - Fraction
    - FRACTION
    - percentage
    - Percentage
    - PERCENTAGE
    - proportion
    - Proportion
    - PROPORTION
    - part
    - Part
    - PART
    - percent
    - Percent
    - PERCENT
    - size
    - Size
    - SIZE
    - amount
    - Amount
    - AMOUNT
  reference_answer: A small part can never save much, however fast it gets.
  difficulty: 1
- key: limit-of-a-speed-up-recall-2
  concept: limit-of-a-speed-up
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: One part takes 30% of the time of a program. You make it as fast as you like. At most, how many percent
    of the whole time can you save?
  answer: 30
  reference_answer: If the part took no time at all, its 30% would be gone. The other 70% stay.
  difficulty: 1
  tolerance: 0
- key: limit-of-a-speed-up-apply-1
  concept: limit-of-a-speed-up
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A nightly report takes 60 minutes: 15 to load the data and 45 to add them up. Adding up can be shared
    evenly by 5 computers. Loading cannot be shared. How many minutes does the report take then?'
  answer: 24
  reference_answer: Adding up takes 45 / 5 = 9 minutes, and loading still takes 15.
  difficulty: 2
  tolerance: 0
- key: limit-of-a-speed-up-apply-2
  concept: limit-of-a-speed-up
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: choice
  prompt: A team made the search ten times as fast. The page took 2 seconds before, and now it takes 1.9. Nobody
    notices. What went wrong?
  options:
  - text: The search was only a small part of the 2 seconds.
    correct: true
  - text: The search should have become a hundred times as fast.
    note: The search now takes about 0.01 seconds. There is almost nothing left to save.
  - text: The team should have bought a second server for it.
    note: More places help when many come at once. They do not make one page quicker.
  reference_answer: The change saved 0.1 seconds, so the search took a little more than 0.1 seconds before. The
    other 1.9 seconds are somewhere else. Measure first.
  difficulty: 3
- key: limit-of-a-speed-up-distinguish-1
  concept: limit-of-a-speed-up
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: If parts run one after the other, each second counts. If they run at the same time, only the longest counts.
    Does the change make the whole job shorter?
  groups:
    Shorter:
    - '8 s, then 2 s: the 2 s part gets faster'
    - '8 s and 2 s at once: the 8 s part gets faster'
    No change:
    - '8 s and 2 s at once: the 2 s part gets faster'
    - 'Two parts of 5 s at once: one gets faster'
  replies:
  - piece: '8 s, then 2 s: the 2 s part gets faster'
    note: They run one after the other, so each second saved counts.
  - piece: '8 s and 2 s at once: the 8 s part gets faster'
    note: The job waits for the 8 seconds. So this helps.
  - piece: '8 s and 2 s at once: the 2 s part gets faster'
    note: The job still waits for the 8 seconds.
  - piece: 'Two parts of 5 s at once: one gets faster'
    note: The other one still takes 5 seconds.
  reference_answer: First ask how the parts run. Then look for the time that the job really waits for.
  difficulty: 4
- key: limit-of-a-speed-up-transfer-1
  concept: limit-of-a-speed-up
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: 'A visit to the doctor takes 90 minutes: 70 of waiting, 15 of talking and 5 for a form. Which change shortens
    the visit most?'
  options:
  - text: The doctor talks twice as fast
    note: This saves 7.5 minutes, and the talk gets worse.
  - text: The form can be filled in at home
    note: This removes a whole part, but it is only 5 minutes.
  - text: Better planning cuts the waiting by a fifth
    correct: true
  reference_answer: A fifth of 70 is 14 minutes. A small change to the largest part beats a large change to a small
    part.
  difficulty: 3
- key: limit-of-a-speed-up-connect-1
  concept: limit-of-a-speed-up
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: 'A server gets 100 requests per second. Each one takes 200 ms: 150 for the database and 50 for the rest.
    Then the database gets three times as fast.'
  text: 'Before, {{20}} requests are under way at once.


    Afterwards, a request takes {{100}} ms.


    Then {{10}} requests are under way at once.'
  decoys:
  - '67'
  - '7'
  replies:
  - piece: '67'
    gap: 2
    note: That is 200 / 3. But the 50 ms for the rest did not get faster.
  - piece: '7'
    gap: 3
    note: That would be right if the whole request were three times as fast.
  - piece: '10'
    gap: 1
    note: This is the number afterwards. Before, a request takes 0.2 seconds.
  reference_answer: 100 x 0.2 = 20. The database now takes 50 ms, so a request takes 50 + 50 = 100 ms, and 100 x
    0.1 = 10. The same machine has room for twice as many.
  difficulty: 4
---

## Sixty seats for two guests a minute {#work-in-progress}
<!-- locator: Idea 1 -->
<!-- concept: work-in-progress -->
<!-- level: beginner -->

Two guests come into a café each minute, and each one stays 30 minutes. After half an hour, as many leave as come in, and 60 guests are inside. So the café needs 60 seats.

**Work under way = how many arrive per second (or minute) x the time for each. It says how many places you need.**

If each guest stays only 15 minutes, 30 seats are enough, although just as many guests come.

A server has places too. If 300 requests arrive per second and each takes 0.1 seconds, 30 are under way at once.

The picture stops here: a guest who sees no free seat goes to another café. A request waits, and then its time gets longer.

<!-- level: intermediate -->

Two guests come into a café each minute, and each one stays 30 minutes. Soon 60 are inside, and as many leave as come in. So it needs 60 seats.

**Work under way = how many arrive per second (or minute) x the time for each. It says how many places you need.**

| arrive | time for each | under way |
|---|---|---|
| 2 per minute | 30 minutes | 60 guests |
| 2 per minute | 15 minutes | 30 guests |
| 300 per second | 0.1 seconds | 30 requests |

Use the same unit twice: "per second" goes with seconds.

The result is an average, so plan some more seats.

The picture stops here: a guest who sees no free seat goes to another café. A request waits, and then its time gets longer.

<!-- level: advanced -->

**The name.** This is **Little's law**. It holds for averages over a long time, as long as the work does not pile up.

**Read it backwards.** A server with 20 places and 0.1 seconds for each request can finish at most 20 / 0.1 = 200 per second.

**A slow neighbour fills your house.** A shop asks a payment service. If the answer takes 2 seconds in place of 0.1, 20 times as many orders are under way, although no more people buy. So a slow service can do more harm than one that refuses at once.

**Where the picture breaks down:** a full café loses guests. A full server collects them.

The idea returns in **Designing Data-Intensive Applications**, with [why the line suddenly grows](concept:queueing-under-load).


## A faster train, the same walk {#limit-of-a-speed-up}
<!-- locator: Idea 2 -->
<!-- concept: limit-of-a-speed-up -->
<!-- level: beginner -->

A web page needs 1,000 milliseconds: 800 for the database and 200 for drawing.

You make the database twice as fast. Now the page needs 400 + 200 = 600 milliseconds. That is better, but not twice as fast.

You could also make the drawing ten times as fast. That saves only 180 milliseconds.

**Making one part faster helps only as much as that part's share of the time.** So measure first, and start with the largest part.

On a trip, you walk to the station and then take a train. Even the fastest train does not make the walk shorter.

The picture stops here: you cannot walk and ride at the same time. A program can sometimes do two parts at once.

<!-- level: intermediate -->

A web page needs 1,000 milliseconds (ms): 800 for the database and 200 for drawing.

| change | database | drawing | page |
|---|---|---|---|
| none | 800 | 200 | 1,000 |
| drawing 10 times as fast | 800 | 20 | 820 |
| database twice as fast | 400 | 200 | 600 |
| database takes no time | 0 | 200 | 200 |

**Making one part faster helps only as much as that part's share of the time.** So measure first, and start with the largest part. The last row is the limit: the 200 ms remain.

On a trip, even the fastest train does not make the walk to the station shorter. But you cannot walk and ride at once. A program can sometimes do two parts at the same time. Then the longer one counts.

<!-- level: advanced -->

**The name.** This is **Amdahl's law**. If a share *p* of the time becomes *s* times as fast, the new time is (1 - *p*) + *p* / *s* of the old one.

**More machines have a limit too.** Say 90% of a job can be shared out. With 10 processors, it is about 5.3 times as fast. With 1,000, it is 9.9 times as fast, and never 10. The other 10% decide.

**Measure again after each step.** Once the database is quick, drawing is the largest part.

**Where the picture breaks down:** the walk stays as it is. In a program, you can often remove a part altogether, for example with a copy close by.

The idea returns in **Designing Data-Intensive Applications**, with [finding the bottleneck](concept:finding-the-bottleneck).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[System Design](/pathways/system-design) goes on from here: the time for one request and the number of requests per second. [Designing Data-Intensive Applications](/pathways/data-intensive-applications) shows why a line suddenly grows and how to find the stage that holds up all the others.

- [Little's law](https://en.wikipedia.org/wiki/Little%27s_law) in Wikipedia: the rule behind the café, and when it holds.
- [Parallel performance basics](https://diveintosystems.org/book/C14-SharedMemory/performance_basics.html), from the free online textbook Dive into Systems: the limit of a speed-up, with many processors.
