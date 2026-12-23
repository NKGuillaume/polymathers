---
slug: batches-and-streams
title: Batches and streams
objectives:
- Tell a batch job from a stream
- Explain how a log of events keeps systems in step
concepts:
- batch-processing
- event-streams
exercises:
- key: batch-processing-recall-1
  concept: batch-processing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a batch job do with its input?
  options:
  - text: Reads it and leaves it as it is
    correct: true
  - text: Changes it in place
    note: Then the job could not be run again safely.
  - text: Waits for it to arrive piece by piece, for ever
    note: That is stream processing.
  reference_answer: A fixed input can be processed again at any time.
  difficulty: 1
- key: batch-processing-recall-2
  concept: batch-processing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the shuffle step in MapReduce do?
  options:
  - text: It groups the values by their key
    correct: true
  - text: It puts the records in random order
    note: The name misleads. The records end up grouped and sorted.
  - text: It adds up the values
    note: That happens in the reduce step.
  reference_answer: Reduce can then handle each key on its own.
  difficulty: 1
- key: batch-processing-apply-1
  concept: batch-processing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A nightly job wrote wrong totals because of a bug. What is the best repair?
  options:
  - text: Fix the bug and run the job again
    correct: true
  - text: Correct the wrong totals by hand
    note: You might miss some, and tomorrow the bug is back.
  - text: Restore the input from a backup first
    note: The input was never changed.
  reference_answer: Output that can be derived again can be thrown away.
  difficulty: 2
- key: event-streams-recall-1
  concept: event-streams
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is an offset in a log-based broker?
  options:
  - text: How far a consumer has read
    correct: true
  - text: The delay between two events
    note: That would be a time, not a position.
  - text: The number of consumers of the log
    note: Each consumer has an offset of its own.
  reference_answer: After a crash, the consumer carries on from there.
  difficulty: 1
- key: event-streams-recall-2
  concept: event-streams
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to an event in a log after one consumer has read it?
  options:
  - text: It stays there for other readers
    correct: true
  - text: It is deleted from the log
    note: Traditional queues do this. A log does not.
  - text: It is moved to the end of the log
    note: The order never changes.
  reference_answer: Many readers can use the same log, each at its own pace.
  difficulty: 1
- key: event-streams-apply-1
  concept: event-streams
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your code saves an order to the database and then to the search index. Now and then the second write fails.
    What is the sturdier design?
  options:
  - text: Save to the database, and let the index follow its log
    correct: true
  - text: Write to the index first, and then to the database
    note: The second write can still fail, only the other way round.
  - text: Do both writes at exactly the same time
    note: One can still fail while the other succeeds.
  reference_answer: With one source of truth, the index can always catch up.
  difficulty: 2
- key: event-streams-connect-1
  concept: event-streams
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A search index built from an event log turns out to have a bug from last month. How do you repair it?
  options:
  - text: Read the log again from the start with the fixed code
    correct: true
  - text: Wait, since new events will correct the old entries
    note: Entries that do not change would stay wrong for ever.
  - text: Restore the index from last night's backup
    note: Last night's index has the same bug.
  reference_answer: A log that you can replay turns a stream into a batch job whenever you need one.
  difficulty: 3
- key: batch-processing-do-1
  concept: batch-processing
  kind: check
  dimension: application
  format: order
  prompt: Count the words in a million files with MapReduce.
  items:
  - Read each file and write (word, 1) for each word
  - Bring all pairs with the same word together
  - Add up the ones for each word
  - Write the totals to a new file
  reference_answer: Map, shuffle, reduce, and leave the input as it was.
  difficulty: 2
- key: batch-processing-do-2
  concept: batch-processing
  kind: check
  dimension: application
  format: sort
  prompt: Batch job or online service?
  groups:
    Batch:
    - Works through all of last month's sales
    - Judged by throughput
    Online:
    - Shows one customer's basket
    - Judged by response time
  reference_answer: Nobody is waiting for a batch job, so it is allowed to take hours.
  difficulty: 2
- key: batch-processing-solve-3
  concept: batch-processing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A nightly job is hard to repeat after an error. Find the reason and fix it.
  lines:
  - Read yesterday's orders
  - Work out the total for each shop
  - Delete the orders that were counted
  - Write the totals to a new table
  wrong: 2
  fix: Leave the orders as they are
  decoys:
  - Add the orders to the next day's
  - Count the orders twice
  reference_answer: If the input is still there, the job can always be run again.
  difficulty: 2
- key: event-streams-do-1
  concept: event-streams
  kind: check
  dimension: application
  format: order
  prompt: A consumer reads from a log and crashes. Put the events in order.
  items:
  - It reads event 41 and handles it
  - It stores its offset, 41
  - It crashes and is started again
  - It carries on with event 42
  reference_answer: The offset tells it where to go on. Without it, the consumer would have to start over.
  difficulty: 2
- key: event-streams-do-2
  concept: event-streams
  kind: check
  dimension: application
  format: sort
  prompt: Queue that deletes, or log that keeps?
  groups:
    Log:
    - A new consumer can read last week's events
    - Several systems read the same events
    Queue:
    - A message is gone once it has been handled
  reference_answer: A log is like a diary. A queue is like a pile of tasks.
  difficulty: 2
- key: event-streams-solve-3
  concept: event-streams
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Sales per hour show a strange peak at 9:00. Find the wrong choice and fix it.
  lines:
  - Shop tills send each sale as an event.
  - Some tills were offline overnight and sent their sales at 9:00.
  - Sales are counted in the hour in which the event arrived.
  - The report is corrected when late events come in.
  wrong: 2
  fix: Sales are counted in the hour in which the sale took place.
  decoys:
  - Sales from tills that were offline are thrown away.
  - Sales are counted once a day only.
  reference_answer: Use event time, not processing time. The peak was in the network, not in the shops.
  difficulty: 2
---

## The whole pile at once {#batch-processing}
<!-- locator: Idea 1 -->
<!-- concept: batch-processing -->
<!-- level: beginner -->

Once a month, an accountant takes all the receipts, sorts them, and writes a summary. The receipts themselves stay as they are.

If there is a mistake in the summary, no harm is done: throw it away and do it again from the same receipts.

That is batch processing. A big, finished pile goes in. A new result comes out. The original is never touched.

<!-- level: intermediate -->

A batch job reads a **bounded** input and writes a new output. What counts is **throughput**, not the time of one request.

**MapReduce** has three steps:

1. **Map**: take a key and a value out of each record.
2. **Shuffle**: bring all values with the same key together, by sorting.
3. **Reduce**: combine the values of each key.

To count words: map gives (word, 1), the shuffle groups by word, and reduce adds up. Newer engines such as Spark keep results in memory between steps.

<!-- level: advanced -->

Because inputs are immutable and jobs have no side effects, a failed task can simply be run again, and its partial output is thrown away. The same property protects you from people: if a bug wrote bad output, go back to the old code and run it again. A database that was updated in place gives you no such chance.

Skew matters here too: one key with a huge number of values makes one reducer run long after the rest have finished. A job is only as quick as its slowest task.


## It never stops {#event-streams}
<!-- locator: Idea 2 -->
<!-- concept: event-streams -->
<!-- level: beginner -->

A river does not wait until all the water has arrived.

Orders, clicks and sensor readings arrive all the time. If you wait for the nightly job, you learn about a fraud a day late. A **stream** handles each event as it comes.

A helpful picture is a diary. Each event is written on the next line, and nothing is erased. Anyone can read along at their own pace, and a newcomer can start on page one.

<!-- level: intermediate -->

A **log-based broker** such as Kafka appends events to a log. Each consumer remembers its **offset**, the place up to which it has read. Reading does not delete anything, so many consumers can use the same log, and any of them can go back.

**Change data capture** turns a database's changes into a stream. A search index, a cache and a data warehouse can all follow it. This avoids **dual writes**, where your code writes to two systems and one of the writes fails.

To count over time, use **windows**, such as "per minute".

<!-- level: advanced -->

Tell **event time** (when it happened) from **processing time** (when you saw it). A phone that was offline sends yesterday's events today. A window by processing time would show a peak that never took place. So decide how long to wait for stragglers, and what to do about those that come later still.

"Exactly once" really means effectively once: events may be handled again after a crash, but the result is as if they had not. This is done with idempotent writes, or by storing the offset and the output in the same transaction. Keeping events as the source of truth is called **event sourcing**.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapters on batch processing and on stream processing.
- [The Log: what every software engineer should know](https://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying) by Jay Kreps.
