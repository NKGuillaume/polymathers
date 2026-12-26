---
slug: later-and-in-groups
title: Later, and in groups
objectives:
- Say what a message like "accepted" promises and what it does not
- Decide what can be done later
- Choose how large a group should be, and how long it may wait
concepts:
- accepted-is-not-done
- size-of-a-batch
exercises:
- key: accepted-is-not-done-do-1
  concept: accepted-is-not-done
  kind: check
  dimension: application
  format: sort
  prompt: Which promise does the message make?
  groups:
    Accepted:
    - We have your photo and will print it
    - Your request has the number 512
    Done:
    - Your prints lie ready on shelf 4
    - The money is now in your account
  replies:
  - piece: We have your photo and will print it
    note: The printing is still to come.
  - piece: Your request has the number 512
    note: The number helps you to ask later. Nothing is finished yet.
  - piece: Your prints lie ready on shelf 4
    note: The work is finished.
  - piece: The money is now in your account
    note: You can already use it.
  reference_answer: Ask if there is still work to do after the message.
  difficulty: 1
- key: accepted-is-not-done-do-2
  concept: accepted-is-not-done
  kind: check
  dimension: application
  format: order
  prompt: A shop answers early and works later. Put the steps in order.
  items:
  - You send your order
  - The server stores the order
  - 'The server answers: accepted, number 512'
  - A worker packs the lamp
  - 'The page says: packed'
  replies:
  - piece: 'The server answers: accepted, number 512'
    before: The server stores the order
    note: If the server crashes now, you have a promise, but the order is gone.
  - piece: 'The page says: packed'
    before: A worker packs the lamp
    note: The page would promise something that has not happened yet.
  reference_answer: Each message comes after the thing that it promises.
  difficulty: 1
- key: accepted-is-not-done-do-3
  concept: accepted-is-not-done
  kind: check
  dimension: application
  format: blanks
  prompt: '`accepted` is the list of all orders that came in. `done` is the list of those that are packed. For example,
    `state(6, [5, 6], [5])` returns `"accepted"`.'
  text: "def state(number, accepted, done):\n    if number in {{done}}:\n        return \"packed\"\n    if number\
    \ in {{accepted}}:\n        return \"accepted\"\n    return \"unknown\""
  decoys:
  - number
  replies:
  - piece: accepted
    gap: 1
    note: 'Then each order that came in counts as packed: `state(6, [5, 6], [5])` returns `"packed"`.'
  - piece: done
    gap: 2
    note: 'Then an order that is not packed yet is not found: `state(6, [5, 6], [5])` returns `"unknown"`.'
  - piece: number
    gap: 1
    note: '`number` is one number, not a list. For `6`, Python stops with a `TypeError`.'
  code: true
  reference_answer: An order that is packed is in both lists. So ask for the stronger promise first.
  difficulty: 2
- key: size-of-a-batch-do-1
  concept: size-of-a-batch
  kind: check
  dimension: application
  format: blanks
  prompt: A washing machine needs 60 minutes for each run, no matter how full it is. You have 12 shirts.
  text: 'One shirt in each run: {{60}} minutes per shirt.


    6 shirts in each run: {{10}} minutes per shirt.


    All 12 in one run: {{5}} minutes per shirt.'
  decoys:
  - '720'
  replies:
  - piece: '720'
    gap: 1
    note: This is the time for all 12 shirts. What does one of them cost?
  - piece: '60'
    gap: 2
    note: The run takes 60 minutes, but 6 shirts share it.
  - piece: '10'
    gap: 3
    note: Here, 12 shirts share the 60 minutes.
  reference_answer: The 60 minutes are shared by all the shirts in a run.
  difficulty: 1
- key: size-of-a-batch-do-2
  concept: size-of-a-batch
  kind: check
  dimension: application
  format: blanks
  prompt: A new row arrives every 5 ms. The program waits until it has 20 rows and then stores them together.
  text: 'After the first row, {{19}} more rows have to come.


    So the first row waits {{95}} ms, and the last one waits {{0}} ms.'
  decoys:
  - '20'
  - '100'
  replies:
  - piece: '20'
    gap: 1
    note: The first row is already there. How many are missing?
  - piece: '100'
    gap: 2
    note: That would be 20 x 5. But only 19 rows are still to come.
  - piece: '95'
    gap: 3
    note: This is the wait of the first row. The last one makes the group full.
  reference_answer: 19 x 5 = 95. The last row makes the group full, and the group goes at once.
  difficulty: 2
- key: size-of-a-batch-do-3
  concept: size-of-a-batch
  kind: check
  dimension: application
  format: fix
  prompt: The function cuts a list of rows into groups of `size` rows. But `groups([1, 2, 3, 4, 5], 2)` returns
    `[[1, 2], [], []]`. The right answer is [[1, 2], [3, 4], [5]]. Find the wrong line and repair it.
  lines:
  - 'def groups(rows, size):'
  - '    out = []'
  - '    for i in range(0, len(rows), size):'
  - '        out.append(rows[i:size])'
  - '    return out'
  wrong: 3
  fix: '        out.append(rows[i:i + size])'
  decoys:
  - '        out.append(rows[i:i + 1])'
  - '        out.append(rows[i:])'
  replies:
  - piece: '        out.append(rows[i:i + 1])'
    note: 'Each group gets only one row, and some rows are lost: `groups([1, 2, 3, 4, 5], 2)` returns `[[1], [3],
      [5]]`.'
  - piece: '        out.append(rows[i:])'
    note: 'Each group goes on to the end, so rows come twice: `groups([1, 2, 3, 4, 5], 2)` returns `[[1, 2, 3, 4,
      5], [3, 4, 5], [5]]`.'
  code: true
  reference_answer: A group starts at `i` and ends `size` places later. The last group may be smaller.
  difficulty: 3
- key: accepted-is-not-done-recall-1
  concept: accepted-is-not-done
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: 'A shop writes: "We have your order." Type the missing word.'
  text: This means that the order is accepted. It does not mean that the order is {{done}}.
  decoys:
  - known
  replies:
  - piece: known
    gap: 1
    note: The shop does know the order. What is still missing?
  typed: true
  accept:
  - - Done
    - DONE
    - packed
    - Packed
    - PACKED
    - finished
    - Finished
    - FINISHED
    - complete
    - Complete
    - COMPLETE
    - completed
    - Completed
    - COMPLETED
    - ready
    - Ready
    - READY
    - sent
    - Sent
    - SENT
    - shipped
    - Shipped
    - SHIPPED
    - fulfilled
    - Fulfilled
    - FULFILLED
    - processed
    - Processed
    - PROCESSED
  reference_answer: These are two promises, and the second one comes later.
  difficulty: 1
- key: accepted-is-not-done-recall-2
  concept: accepted-is-not-done
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: Before a server says "accepted", it must {{store}} the request safely.
  decoys:
  - finish
  replies:
  - piece: finish
    gap: 1
    note: Then it could say "done". For "accepted", less is enough.
  typed: true
  accept:
  - - Store
    - STORE
    - save
    - Save
    - SAVE
    - write down
    - Write down
    - record
    - Record
    - RECORD
    - keep
    - Keep
    - KEEP
    - note
    - Note
    - NOTE
    - persist
    - Persist
    - PERSIST
  reference_answer: Otherwise, a crash would break the promise.
  difficulty: 1
- key: accepted-is-not-done-apply-1
  concept: accepted-is-not-done
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A photo service has accepted 1,000 orders. 940 are done, and 25 have failed with a message. How many are
    still open?
  answer: 35
  reference_answer: 1,000 - 940 - 25 = 35. Each accepted order must end as done or as failed. Orders that stay open
    for days are a warning.
  difficulty: 1
  tolerance: 0
- key: accepted-is-not-done-apply-2
  concept: accepted-is-not-done
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: choice
  prompt: An app shows "Photo saved" as soon as a photo lies in the memory of the phone and waits to be sent. A
    phone falls into the water, and the photos are gone. What was wrong?
  options:
  - text: The people closed the app too early.
    note: The app told them that everything was fine. So they could not know better.
  - text: The app promised more than it had done.
    correct: true
  - text: The photos should have been made smaller.
    note: They would be sent sooner. But "saved" would still be wrong until then.
  reference_answer: The honest message is "waiting to be sent". "Saved" is right only when the photo is stored in
    a safe place.
  difficulty: 2
- key: accepted-is-not-done-distinguish-1
  concept: accepted-is-not-done
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Can the server answer "accepted" and do the work later, or does the person need the result at once?
  groups:
    Work later:
    - Send a newsletter to 10,000 people
    - Make a small film out of a long one
    Needs the result:
    - Is this password right?
    - Which seats are still free?
  replies:
  - piece: Send a newsletter to 10,000 people
    note: Nobody has to watch this.
  - piece: Make a small film out of a long one
    note: It takes minutes. A message at the end is enough.
  - piece: Is this password right?
    note: The next page depends on it.
  - piece: Which seats are still free?
    note: You cannot choose a seat without the answer.
  reference_answer: Ask if the next step can go on without the result.
  difficulty: 2
- key: accepted-is-not-done-transfer-1
  concept: accepted-is-not-done
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A clinic sends your blood to a laboratory. The laboratory writes: "Sample 88 has arrived." What do you
    know now?'
  options:
  - text: That your blood is healthy
    note: Nobody has looked at it yet. This would be the result.
  - text: That the test is finished
    note: The message is about the sample, not about the test.
  - text: That the sample was not lost
    correct: true
  reference_answer: 'The message promises one thing only: the sample is there. The number helps you to ask for the
    result later.'
  difficulty: 2
- key: size-of-a-batch-recall-1
  concept: size-of-a-batch
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: Handling things in groups saves effort for each one, but the {{first}} one has to wait for the {{last}}
    one.
  decoys:
  - cheapest
  - best
  replies:
  - piece: cheapest
    gap: 1
    note: The price does not matter here. Which one has been there the longest?
  - piece: best
    gap: 2
    note: When is the group complete?
  typed: true
  accept:
  - - First
    - FIRST
    - earliest
    - Earliest
    - EARLIEST
    - oldest
    - Oldest
    - OLDEST
  - - Last
    - LAST
    - latest
    - Latest
    - LATEST
    - final
    - Final
    - FINAL
    - newest
    - Newest
    - NEWEST
  reference_answer: The group is complete only when the last one is there.
  difficulty: 1
- key: size-of-a-batch-recall-2
  concept: size-of-a-batch
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A program collects rows into groups. Type the missing word.
  text: A group goes when it is full, or when a {{time}} limit is reached.
  decoys:
  - price
  replies:
  - piece: price
    gap: 1
    note: What gets too long if few rows arrive?
  typed: true
  accept:
  - - Time
    - TIME
    - waiting
    - Waiting
    - WAITING
    - waiting time
    - Waiting time
    - time-out
    - Time-out
    - timeout
    - Timeout
    - TIMEOUT
    - wait
    - Wait
    - WAIT
  reference_answer: So nobody waits without end in a quiet hour.
  difficulty: 1
- key: size-of-a-batch-apply-1
  concept: size-of-a-batch
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each trip to the database costs 10 ms, plus 1 ms for each row in it. How many ms does it take to store
    100 rows in groups of 25?
  answer: 140
  reference_answer: 4 trips x (10 + 25) = 140 ms. One by one, it would be 100 x 11 = 1,100 ms.
  difficulty: 2
  tolerance: 0
- key: size-of-a-batch-apply-2
  concept: size-of-a-batch
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A shop sends its orders to the warehouse in groups of 50. In the daytime, this works well. But an order
    from 23:00 arrives there only the next morning. What is the best repair?
  options:
  - text: Send a group also when one minute has passed
    correct: true
  - text: Send each order alone, by day and by night
    note: Then the many trips of the daytime come back, although groups work well there.
  - text: Send the orders in groups of 500
    note: Then a group takes even longer to get full.
  reference_answer: With two limits, the group is large when there is much to do and small when there is little.
  difficulty: 3
- key: size-of-a-batch-distinguish-1
  concept: size-of-a-batch
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Things can wait because a group is not full, or because others are in front of them. Which one is it?
  groups:
    Waits for a group:
    - The van leaves only when it is full
    - Rows are stored as soon as there are 100
    Waits in a line:
    - Eight people stand at the only cash desk
    - A print job waits for the one before it
  replies:
  - piece: The van leaves only when it is full
    note: More parcels make it leave sooner.
  - piece: Rows are stored as soon as there are 100
    note: With more rows per second, the wait gets shorter.
  - piece: Eight people stand at the only cash desk
    note: More people make this wait longer.
  - piece: A print job waits for the one before it
    note: A second printer would help here.
  reference_answer: For a group, a time limit helps. For a line, more places or shorter work helps.
  difficulty: 4
- key: size-of-a-batch-transfer-1
  concept: size-of-a-batch
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A small ferry has room for 20 cars and leaves only when it is full. A car arrives every 3 minutes. How
    many minutes does the first car wait?
  answer: 57
  reference_answer: 'After the first car, 19 more have to come: 19 x 3 = 57. A timetable is a time limit: the ferry
    leaves at 10:00, full or not.'
  difficulty: 3
  tolerance: 0
- key: size-of-a-batch-connect-1
  concept: size-of-a-batch
  kind: end_check
  stage: connect
  setting: design
  dimension: synthesis
  format: choice
  prompt: A server collects orders in memory and stores them in groups of 50. When may it tell a customer "accepted"?
  options:
  - text: When the order lies in the memory
    note: A crash would empty the memory, and the promise would be broken.
  - text: When the group with the order is stored
    correct: true
  - text: When the lamp of this customer is packed
    note: Then it could say "packed". The customer would wait for hours for nothing.
  reference_answer: The promise "accepted" needs a safe place, so the first customer of a group waits for the last
    one. With a time limit of some milliseconds, nobody notices.
  difficulty: 4
---

## Order 512, thank you {#accepted-is-not-done}
<!-- locator: Idea 1 -->
<!-- concept: accepted-is-not-done -->
<!-- level: beginner -->

You order a lamp at 10:00. The shop answers at once: "We have your order, number 512." At 15:00, a worker packs it. Only then does the page say "packed".

**"We have your order" and "your order is packed" are two promises. So say which one you make.**

The shop could also keep you waiting until the lamp is packed. But nobody looks at a page for five hours. So it answers early and works later.

For this, the shop must store the order safely *before* it answers.

The post office does this too. "We have your letter" does not mean "your friend has it".

The picture stops here: the post office may stay silent if a letter is lost. A program should tell you when the work fails.

<!-- level: intermediate -->

You order a lamp. This is what the server does:

| time | step | the page says |
|---|---|---|
| 10:00 | stores the order as number 512 | accepted |
| 15:00 | a worker packs the lamp | packed |

**"We have your order" and "your order is packed" are two promises. So say which one you make.** The answer comes at once, and the work follows later:

- Store the order safely *before* you say "accepted".
- Give it a number, so that people can ask how it is going.
- Bring each one to an end: done, or failed.

At the post office, "we have your letter" does not mean "your friend has it". But the post office may stay silent if a letter is lost. A program should tell you.

<!-- level: advanced -->

**On the web,** a server can answer with the number 202, "accepted". The request has come in, but the work may still fail.

**Many small promises.** Some chat apps show one tick for "our server has it" and two for "the other phone has it".

**When should you wait?** If the next step needs the result. "Is the password right?" cannot be answered later.

**What can go wrong?** If more orders come in than the workers can do, "later" gets later each day. So watch the oldest open order.

**Where the picture breaks down:** a letter needs a person to follow it. A program can look up the state of any order at any time.

The idea returns in **System Design**, with [message queues](concept:message-queues).


## The dishwasher and the first cup {#size-of-a-batch}
<!-- locator: Idea 2 -->
<!-- concept: size-of-a-batch -->
<!-- level: beginner -->

A dishwasher needs one hour, for one cup or for thirty. If you start it for each cup, thirty cups take thirty hours. If you wait until it is full, they take one hour.

But the first cup now stands there all day until the last one comes.

**Handling things in groups saves effort for each one, but the first has to wait for the last.** Such a group is called a **batch**.

A program does this when it stores data. One trip to the disk for 100 rows is much cheaper than 100 trips.

The picture stops here: a cup does not mind waiting. A customer does. So a program also has a time limit. The group goes when it is full, or when the time is up.

<!-- level: intermediate -->

A program stores rows in a database. Each trip costs 10 ms, plus 1 ms for each row in it. A new row arrives every 5 ms.

| rows in a group | cost per row | the first row waits |
|---|---|---|
| 1 | 11 ms | 0 ms |
| 10 | 2 ms | 45 ms |
| 100 | 1.1 ms | 495 ms |

**Handling things in groups saves effort for each one, but the first has to wait for the last.** Such a group is called a **batch**.

From 10 to 100 rows, you gain little, and the wait gets long.

A dishwasher runs only when it is full. But a cup does not mind waiting, and a customer does. So the group goes when it is full, *or* when a time limit is reached.

<!-- level: advanced -->

**Where else?** One truck for many parcels, one packet for many small messages, one bill for a whole month. Something costs the same for one as for many.

**A fault hits the whole group.** If one row of 100 is wrong, the database may refuse all 100. Then the program can cut the group in halves to find the bad row.

**What waits is not safe yet.** Rows that lie in memory until the group is full are lost in a crash. So do not say "accepted" too early.

**Where the picture breaks down:** a full dishwasher takes as long as an empty one. A group of data takes a little longer with each row.

The idea returns in **Designing Data-Intensive Applications**, with [a whole pile at once](concept:batch-processing).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[System Design](/pathways/system-design) goes on from here with queues: how work waits for a free worker, and what happens if a worker fails. [Designing Data-Intensive Applications](/pathways/data-intensive-applications) shows large nightly jobs, and systems that handle each event as it comes.

- [202 Accepted](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202) in the MDN Web Docs: the answer for "we have it, but it is not done".
- [SQLite questions, number 19](https://www.sqlite.org/faq.html#q19): why storing many rows together is so much quicker.
