---
slug: near-far-and-a-copy
title: Near, far, and a copy close by
objectives:
- Put storage in order by distance and speed
- Estimate how long many far trips take
- Decide by counting whether a copy is worth it
concepts:
- distance-ladder
- when-a-copy-pays
exercises:
- key: distance-ladder-do-1
  concept: distance-ladder
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program in Rome needs 200 prices from a server in Sydney. One trip there and back takes 300 ms. What
    is the fastest way?
  options:
  - text: Ask for each price, one after the other
    note: 200 trips of 300 ms take 60 seconds.
  - text: Ask once for all 200 prices
    correct: true
  - text: Use a faster processor in Rome
    note: The program is not busy with sums. It waits for the signal.
  reference_answer: 'One trip instead of 200: about 0.3 seconds instead of 60. The prices are small, so it hardly
    matters how many come back at once.'
  difficulty: 1
- key: distance-ladder-do-2
  concept: distance-ladder
  kind: check
  dimension: application
  format: order
  prompt: Put these places in order, from the fastest to the slowest for one read.
  items:
  - The cache next to the processor
  - The main memory
  - The disk in the same computer
  - A server on another continent
  replies:
  - piece: The main memory
    before: The cache next to the processor
    note: The cache is smaller than the main memory, and closer.
  - piece: The disk in the same computer
    before: The main memory
    note: Programs are loaded from the disk into the main memory because that is much faster.
  - piece: A server on another continent
    before: The disk in the same computer
    note: The signal has to travel thousands of kilometres.
  reference_answer: The order is also the order of the distance, and the order from small to large.
  difficulty: 1
- key: distance-ladder-do-3
  concept: distance-ladder
  kind: check
  dimension: application
  format: blanks
  prompt: A program makes 1,000 reads, one after the other. One read takes 100 ns from the main memory, 0.1 ms from
    the disk, and 150 ms from another continent. 1 ms is 1,000,000 ns.
  text: 'From the main memory, all of them take {{0.1}} ms.


    From the disk, they take {{100}} ms.


    From another continent, they take {{150}} seconds.'
  decoys:
  - '10'
  - '15'
  replies:
  - piece: '10'
    gap: 2
    note: This would be 100 reads. 1,000 x 0.1 ms is ten times as much.
  - piece: '10'
    gap: 1
    note: 1,000 x 100 ns = 100,000 ns. A millisecond has 1,000,000 ns.
  - piece: '15'
    gap: 3
    note: This would be 100 reads. 1,000 x 150 ms = 150,000 ms.
  - piece: '100'
    gap: 1
    note: The unit is ms. 100,000 ns are less than one ms.
  reference_answer: 1,000 x 100 ns is 100,000 ns, and that is 0.1 ms. The same 1,000 reads from another continent
    take two and a half minutes.
  difficulty: 3
- key: when-a-copy-pays-do-1
  concept: when-a-copy-pays
  kind: check
  dimension: comprehension
  format: choice
  prompt: A sensor on a roof measures the temperature every minute. An app reads it once an hour. Does it pay to
    keep a copy of the last value in the app, for the next read?
  options:
  - text: Yes, reading a copy is always quicker
    note: It is quicker, but the value would be an hour old. The app would show a wrong temperature.
  - text: Yes, since the temperature on a roof changes slowly
    note: The original has changed 60 times before the next read.
  - text: No, the original changes before the next read
    correct: true
  reference_answer: Each copy would be read never or only when it is out of date. The app has to ask the sensor
    anyway.
  difficulty: 2
- key: when-a-copy-pays-do-2
  concept: when-a-copy-pays
  kind: check
  dimension: application
  format: blanks
  prompt: A trip to the original takes 200 ms. Making a copy takes 20 ms more, once. Reading it takes 2 ms. The
    original does not change.
  text: 'One read, with a copy: {{220}} ms.


    Five reads without a copy: {{1,000}} ms.


    Five reads with a copy: {{228}} ms.'
  decoys:
  - '230'
  - '208'
  replies:
  - piece: '230'
    gap: 3
    note: The first of the five reads goes to the original. How many are left for the copy?
  - piece: '208'
    gap: 3
    note: You have the trip and four quick reads. Making the copy takes time too.
  reference_answer: 'The first read pays for the trip and for the copy: 220. The other four cost 2 ms each.'
  difficulty: 2
- key: when-a-copy-pays-do-3
  concept: when-a-copy-pays
  kind: check
  dimension: application
  format: sort
  prompt: Is it worth keeping a copy close to the reader?
  groups:
    Worth it:
    - The logo of a shop, on every page
    - A list of towns, used daily, changed yearly
    Not worth it:
    - A price that changes before each read
    - A page that one person opens once
  replies:
  - piece: The logo of a shop, on every page
    note: Read all the time, and it hardly ever changes.
  - piece: A list of towns, used daily, changed yearly
    note: There are hundreds of reads between two changes.
  - piece: A price that changes before each read
    note: No copy is ever read while it is still right.
  - piece: A page that one person opens once
    note: There is no second read.
  reference_answer: 'Ask two things: how often is it read, and how often does it change?'
  difficulty: 2
- key: distance-ladder-recall-1
  concept: distance-ladder
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Think of the ladder from the processor to another continent. Type the two missing words.
  text: Storage that is close to the processor is fast but {{small}}. Storage that is far away is large but {{slow}}.
  decoys:
  - safe
  - empty
  replies:
  - piece: safe
    gap: 1
    note: Close storage is not safer. What is its price for being fast?
  - piece: empty
    gap: 2
    note: Large storage is usually full of data. What is the trouble with it?
  typed: true
  accept:
  - - Small
    - SMALL
    - tiny
    - Tiny
    - TINY
    - little
    - Little
    - LITTLE
    - limited
    - Limited
    - LIMITED
    - smaller
    - Smaller
    - SMALLER
    - expensive
    - Expensive
    - EXPENSIVE
    - costly
    - Costly
    - COSTLY
  - - Slow
    - SLOW
    - slower
    - Slower
    - SLOWER
    - far slower
    - Far slower
    - much slower
    - Much slower
  reference_answer: No single storage is close, large and fast. So computers use several, one behind the other.
  difficulty: 1
- key: distance-ladder-recall-2
  concept: distance-ladder
  kind: end_check
  stage: recall
  dimension: recall
  format: fix
  prompt: Four rules about storage. Find the wrong one and repair it.
  lines:
  - Close storage answers quickly.
  - Larger storage is usually farther away.
  - For many things, make many far trips.
  - Far trips are mostly waiting.
  wrong: 2
  fix: For many things, make one far trip.
  decoys:
  - For many things, buy a faster processor.
  - For many things, make each trip shorter.
  replies:
  - piece: For many things, buy a faster processor.
    note: The program waits for the signal. The processor has nothing to do meanwhile.
  - piece: For many things, make each trip shorter.
    note: You cannot move the other continent. You can only go there less often.
  reference_answer: A far trip costs nearly the same for one thing as for many small ones.
  difficulty: 2
- key: distance-ladder-apply-1
  concept: distance-ladder
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page needs 40 small files from one server. A trip there and back takes 50 ms. Today, the files are fetched
    one after the other. How many ms does the page save if one trip brings all 40?
  answer: 1950
  reference_answer: 40 trips take 2,000 ms, and one trip takes 50 ms. The files are small, so their size hardly
    counts.
  difficulty: 2
  tolerance: 0
- key: distance-ladder-apply-2
  concept: distance-ladder
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: An app is quick in the office in Oslo, where the server stands. In Brazil, each click takes 5 seconds.
    A click makes 25 requests, one after the other. Which change helps most?
  options:
  - text: A server with a faster processor
    note: In Oslo, the same server answers quickly. The time goes into the way.
  - text: Phones with more memory
    note: The phones wait for answers. More memory does not shorten the trips.
  - text: One request in place of the 25
    correct: true
  reference_answer: 25 trips of about 200 ms are 5 seconds. With one trip, the way is paid once.
  difficulty: 3
- key: distance-ladder-distinguish-1
  concept: distance-ladder
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The time for one trip is not the same as the amount that arrives per second. A user far away from the
    server gets a line that carries ten times as much per second. The distance stays the same.
  groups:
    Much quicker now:
    - Download a film of 5 GB
    - Send 2,000 large photos
    About the same:
    - Ask for one price
    - 30 tiny questions, one after the other
  replies:
  - piece: Download a film of 5 GB
    note: Most of the time goes into the amount of data.
  - piece: Send 2,000 large photos
    note: Here too, the amount counts.
  - piece: Ask for one price
    note: A tiny answer. Nearly all the time is the way there and back.
  - piece: 30 tiny questions, one after the other
    note: These are 30 trips, and each is as long as before.
  reference_answer: A wider road does not make the way shorter. For small questions, only fewer trips or a closer
    place help.
  difficulty: 3
- key: distance-ladder-transfer-1
  concept: distance-ladder
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A signal to a vehicle on Mars takes 12 minutes, and its answer takes 12 minutes too. The vehicle has to
    drive around 20 stones. Which plan is best?
  options:
  - text: Send one plan for all 20 stones, and let the vehicle react
    correct: true
  - text: Send one command for each stone, and wait for a picture each time
    note: 20 trips of 24 minutes are 8 hours of waiting.
  - text: Send stronger signals, so that they arrive sooner
    note: A stronger signal is easier to hear, but it is not faster than light.
  reference_answer: The trip is long, and nothing can shorten it. So make few trips and put much into each of them.
  difficulty: 4
- key: when-a-copy-pays-recall-1
  concept: when-a-copy-pays
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: A copy close by pays only if it is {{read}} several times before the original {{changes}}.
  decoys:
  - deleted
  - grows
  replies:
  - piece: deleted
    gap: 1
    note: Deleting a copy saves nothing. What do you do with it to save time?
  - piece: grows
    gap: 2
    note: The size is not the point. When is the copy no longer right?
  typed: true
  accept:
  - - Read
    - READ
    - used
    - Used
    - USED
    - needed
    - Needed
    - NEEDED
    - looked at
    - Looked at
    - opened
    - Opened
    - OPENED
    - reused
    - Reused
    - REUSED
  - - Changes
    - CHANGES
    - is changed
    - Is changed
    - changed
    - Changed
    - CHANGED
    - has changed
    - Has changed
    - gets changed
    - Gets changed
    - is updated
    - Is updated
    - updates
    - Updates
    - UPDATES
    - change
    - Change
    - CHANGE
  reference_answer: The first read pays for making the copy. Only the later ones save time.
  difficulty: 1
- key: when-a-copy-pays-recall-2
  concept: when-a-copy-pays
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A copy is made at the first read. After that, the same thing is read 9 more times, and only then does
    the original change. How many of the 10 reads can use the copy?
  answer: 9
  reference_answer: The first read has to go to the original. All the later ones find the copy, as long as the original
    stays the same.
  difficulty: 1
  tolerance: 0
- key: when-a-copy-pays-apply-1
  concept: when-a-copy-pays
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A trip to the original takes 80 ms, and making a copy takes 8 ms more, once. Reading the copy takes 1
    ms. A value is read 20 times before it changes. How many ms do the 20 reads take with the copy?
  answer: 107
  reference_answer: '80 + 8 for the first read, and 19 x 1 for the others: 107 ms. Without the copy, it would be
    1,600 ms.'
  difficulty: 2
  tolerance: 0
- key: when-a-copy-pays-apply-2
  concept: when-a-copy-pays
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A news site is slow. You may add a copy close to the readers for one thing first. Which one brings the
    most?
  options:
  - text: The private inbox, opened about once between two changes
    note: Then nearly every read finds a copy that is out of date.
  - text: The front page, read 5,000 times between two changes
    correct: true
  - text: A million old articles, each read about once a year
    note: That is many reads in total, but no copy is used twice within a short time.
  reference_answer: 4,999 of 5,000 reads can use the same copy. What counts is how often the same thing is read
    before it changes.
  difficulty: 3
- key: when-a-copy-pays-distinguish-1
  concept: when-a-copy-pays
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A copy close by is for speed. A backup is a copy for safety. Sort the statements.
  groups:
    Copy for speed:
    - It lies close to the reader
    - You can delete it, and nothing is lost
    Backup:
    - It lies far away from the original
    - It is useful even if nobody ever reads it
  replies:
  - piece: It lies close to the reader
    note: The short way makes it quick.
  - piece: You can delete it, and nothing is lost
    note: The original is still there. The next read is only slower.
  - piece: It lies far away from the original
    note: A fire must not destroy both of them.
  - piece: It is useful even if nobody ever reads it
    note: It is there for the day on which the original is lost.
  reference_answer: Both are copies, but they are made for different reasons. A copy for speed pays only if it is
    read often.
  difficulty: 3
- key: when-a-copy-pays-transfer-1
  concept: when-a-copy-pays
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A firm can pay for the translation of one text into Finnish. Which text is worth it most?
  options:
  - text: The lunch menu, new each day, for two Finnish guests
    note: Tomorrow, the translation is worthless.
  - text: A letter to one Finnish customer, read once
    note: The work is done for a single reading.
  - text: The safety rules, read by each of 300 new workers
    correct: true
  reference_answer: A translation costs work once and saves work at each reading. It pays if many people read it
    before the text changes.
  difficulty: 3
- key: when-a-copy-pays-connect-1
  concept: when-a-copy-pays
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: A table of prices lies in Sydney, and one trip from Rome takes 300 ms. Making a copy in Rome takes 9 ms
    more, once. Reading it takes 1 ms. The prices change once an hour.
  text: 'With 100 reads an hour, always going to Sydney takes {{30}} seconds an hour.


    With a copy, the 100 reads take {{408}} ms.


    With one read an hour, the copy makes this read {{slower}}.'
  decoys:
  - '3'
  - '309'
  - faster
  replies:
  - piece: '3'
    gap: 1
    note: 100 x 300 ms = 30,000 ms. A second has 1,000 ms.
  - piece: '309'
    gap: 2
    note: This is only the first read. The other 99 read the copy, 1 ms each.
  - piece: faster
    gap: 3
    note: A single read has to go to Sydney, and then the copy is made as well.
  reference_answer: 'The way to Sydney is long, so each saved trip counts: 300 + 9 + 99 = 408 ms. But with a single
    read, there is no trip to save.'
  difficulty: 4
---

## From one second to five years {#distance-ladder}
<!-- locator: Idea 1 -->
<!-- concept: distance-ladder -->
<!-- level: beginner -->

A photo on your phone opens at once. A photo on a server in Sydney takes a moment, as the signal has to travel there and back.

Inside the phone, there are steps too. Next to the processor lies a tiny, very fast storage, the cache. The main memory is larger and slower. The disk is larger and slower again.

**Small storage is close and fast. Large storage is far and slow.**

A hiker has such a ladder: a pocket, a backpack, the car, the house. The picture stops here: a backpack is only a little slower than a pocket. In a computer, each step can be a hundred times slower, or more.

So make few trips to far places, and bring many things at once.

<!-- level: intermediate -->

You open a photo from a server in Sydney. The second time, it is there at once: now it lies in your phone.

**Small storage is close and fast. Large storage is far and slow.** To feel the difference, stretch the times so that 1 nanosecond (ns) lasts 1 second.

| place | one read, about | stretched |
|---|---|---|
| cache | 1 ns | 1 second |
| main memory | 100 ns | 2 minutes |
| disk (SSD) | 100,000 ns | 1 day |
| other continent | 150,000,000 ns | 5 years |

A hiker has such a ladder: pocket, backpack, car, house. But a backpack is only a little slower than a pocket.

So count the far trips. 100 trips of 150 ms take 15 seconds. One trip for all 100 things takes 0.15 seconds.

<!-- level: advanced -->

**Why not one large, fast storage?** There is little room close to the processor, and fast memory costs more for each byte.

**A limit that money cannot move.** In glass fibre, light covers about 200,000 km in a second. To a place 10,000 km away and back, it needs 100 ms.

**Two different speeds.** The time for one trip is the **latency**. The amount that arrives per second is the **bandwidth**. A wider cable helps with a film, but not with a tiny question.

**Where the picture breaks down:** a hiker chooses what goes into the pocket. The hardware fills the cache by itself.

The idea returns in **Computer Systems**, as [locality](concept:memory-locality).


## Worth writing down? {#when-a-copy-pays}
<!-- locator: Idea 2 -->
<!-- concept: when-a-copy-pays -->
<!-- level: beginner -->

You call the same doctor every week. The number is in a thick book in the cellar. So you write it on a note next to the phone, and every later call is quicker.

For a number that you need only once, the note is wasted work. And if the number changes every week, the note is always wrong.

**A copy close by pays only if it is read several times before the original changes.**

A phone keeps the logo of a shop for the same reason: it is on every page and hardly ever changes.

The picture stops here: you notice when an old number does not work. A program just shows the old value. So it needs a rule for how old a copy may be.

<!-- level: intermediate -->

An app in Rome shows a price that lies in Sydney. One trip takes 300 ms. Making a copy takes 10 ms, once, and reading it 1 ms.

| reads | always far | with a copy |
|---|---|---|
| 1 | 300 | 310 |
| 2 | 600 | 311 |
| 10 | 3,000 | 319 |

With one read, the copy is a loss. From the second read on, it pays. If the price changes, you start again at one.

**A copy close by pays only if it is read several times before the original changes.**

It is like a phone number on a note. But you notice when an old number does not work. A program just shows the old price, so it needs a rule for how old a copy may be.

<!-- level: advanced -->

**Count the reads for each change.** With *r* reads between two changes, *r* - 1 of them can use the copy. With 2 reads, that is half. With 10, it is 90%.

**Many reads are not enough.** If a million people each open a different page once, no copy is used twice. What counts is how often the *same* thing is read.

**Other copies.** An index in a database is a copy of some columns in another order. It speeds up searches and has to be changed with every write.

**Where the picture breaks down:** a note is for one person. A copy near many users is shared, and their reads add up.

The idea returns in **System Design**, with [caching](concept:caching) and [old copies](concept:cache-invalidation).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[Computer Systems](/pathways/computer-systems) goes on from here with the memory inside one machine: why it pays to use things that lie next to each other. [System Design](/pathways/system-design) goes on with copies near the users, and with the question of how old a copy may be.

- [Latency numbers](https://colin-scott.github.io/personal_website/research/interactive_latency.html) by Colin Scott: the ladder in numbers, and how it changed over the years.
- [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) in the MDN Web Docs: how a browser decides if its copy is still good.
