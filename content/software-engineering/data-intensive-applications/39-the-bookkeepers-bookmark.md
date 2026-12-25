---
slug: the-bookkeepers-bookmark
title: The bookkeeper's bookmark
objectives:
- Explain what a stream processor has to remember, and what a crash takes from it
- Trace a restart from a checkpoint with exact positions and totals
- Say what "exactly once" covers and what it does not
concepts:
- stateful-stream-processing
- stream-checkpoints
- effectively-once-results
exercises:
- key: stateful-stream-processing-do-1
  concept: stateful-stream-processing
  kind: check
  dimension: comprehension
  format: choice
  prompt: Dana counts cars at a bridge and keeps the number in mind. After three hours, the count is 412. Then Dana
    falls ill, and Chidi takes over. Dana left no note. What can Chidi report about the whole day?
  options:
  - text: 412 cars and all further ones
    note: The number 412 was only in the mind of Dana. Chidi has never heard it.
  - text: The cars of the whole day, by counting faster
    note: The cars of the first three hours have gone. They cannot be counted again.
  - text: Only the cars from now on
    correct: true
  reference_answer: The number was the *state* of the count. If it lives in one place only, it is lost with that place.
    And here, the past cannot be played again.
  difficulty: 1
- key: stateful-stream-processing-do-2
  concept: stateful-stream-processing
  kind: check
  dimension: application
  format: blanks
  prompt: A stream processor keeps the shares traded so far for each company in its memory. It reads the trades (ALD,
    10), (BIR, 5), (ALD, 20), (ALD, 5).
  text: 'After the first trade, the state is ALD 10.

    After the second, it is ALD 10 and BIR {{5}}.

    After all four trades, ALD is at {{35}}.

    The state now has {{2 entries}}, one for each company.

    If the machine crashes now, the state in its memory is {{gone}}.'
  decoys:
  - '25'
  - 4 entries
  - '15'
  - safe
  replies:
  - piece: '25'
    gap: 2
    note: 20 + 5 = 25 leaves out the first trade.
  - piece: 4 entries
    gap: 3
    note: Four trades were read. How many different companies are there?
  - piece: '15'
    gap: 1
    note: This would be 10 + 5. But the two trades are of different companies.
  - piece: safe
    gap: 4
    note: Memory loses its contents when the machine stops.
  reference_answer: The state grows with the number of keys and not with the number of events. That is why it fits
    into memory for a long time.
  difficulty: 2
- key: stateful-stream-processing-do-3
  concept: stateful-stream-processing
  kind: check
  dimension: application
  format: sort
  prompt: A stream processor handles orders. Some tasks can be done by looking at the one order alone. For others,
    it must remember something from earlier orders. Sort the tasks.
  groups:
    No memory needed:
    - Leave out all orders below 10 dollars
    - Turn the amount from dollars into cents
    Must remember:
    - Count the orders of each customer
    - Find a second order from the same customer within a minute
    - Leave out an order that has come before
  replies:
  - piece: Leave out all orders below 10 dollars
    note: The amount is in the order itself.
  - piece: Turn the amount from dollars into cents
    note: A multiplication by 100 needs no other order.
  - piece: Count the orders of each customer
    note: What must you know in order to add 1?
  - piece: Find a second order from the same customer within a minute
    note: How would it know that this is the *second* one?
  - piece: Leave out an order that has come before
    note: To recognise a repeat, you need a list of what has been there.
  reference_answer: Tasks without memory are easy to restart. Everything in this lesson is about the others.
  difficulty: 2
- key: stateful-stream-processing-do-4
  concept: stateful-stream-processing
  kind: check
  dimension: comprehension
  format: choice
  prompt: A stream processor counts, for each visitor of a website, how many pages they have ever opened. It never
    deletes a counter. The site gets 1 million new visitors a month. What will go wrong first?
  options:
  - text: The state grows without an end
    correct: true
  - text: The counters become wrong after some months
    note: Each counter stays right. Their *number* is the trouble.
  - text: The events come in too fast after some months
    note: The number of events per second may stay the same. The counters pile up all the same.
  reference_answer: State needs an end. Count per window, or delete counters that have not been used for 90 days.
    In Flink, the latter is called a *time-to-live*.
  difficulty: 3
- key: stream-checkpoints-do-1
  concept: stream-checkpoints
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Ben counts how often the word "storm" occurs in a long book. At page 150, Ben is interrupted and forgets
    the number. There is a note from earlier, but water has run over it. It reads: "31 times, up to page ..." The
    page can no longer be read. What is the only safe way to go on?'
  options:
  - text: Go on at page 150 with the number 31
    note: The note is older. The storms between the lost page and page 150 would be missing.
  - text: Start on page 1 with the number 31
    note: The first 31 storms would be counted a second time.
  - text: Start on page 1 with the number 0
    correct: true
  reference_answer: A count without its position is worthless, however exact it is. Only both together are a point
    from which you can go on.
  difficulty: 1
- key: stream-checkpoints-do-2
  concept: stream-checkpoints
  kind: check
  dimension: application
  format: blanks
  prompt: 'A processor adds up the traded shares of each company. The log has these trades: offset 0 (ALD, 10), 1
    (BIR, 5), 2 (ALD, 20), 3 (ALD, 5), 4 (BIR, 15), 5 (ALD, 10), 6 (BIR, 5), 7 (ALD, 30). After the trade at offset
    3, it saves a checkpoint. After the trade at offset 5, it crashes.'
  text: 'The checkpoint says: next offset {{4}}, ALD 35, BIR 5.

    Just before the crash, the memory says ALD {{45}} and BIR 20.

    After the restart, the processor begins with ALD {{35}} and reads the trades at offset 4 and 5 again.

    At the end of the log, ALD is at {{75}} and BIR at 25.'
  decoys:
  - '3'
  - '6'
  - '85'
  - '20'
  replies:
  - piece: '3'
    gap: 1
    note: The trade at offset 3 is already in the totals. Which one comes next?
  - piece: '6'
    gap: 1
    note: This is where it stood at the crash. The checkpoint is older.
  - piece: '85'
    gap: 4
    note: This would count the trade at offset 5 twice.
  - piece: '45'
    gap: 3
    note: This number was only in the memory of the crashed machine.
  - piece: '35'
    gap: 2
    note: This was the total at the checkpoint. The trade at offset 5 came after it.
  - piece: '20'
    gap: 3
    note: This is the trade at offset 2 alone.
  reference_answer: The trades at offset 4 and 5 were *processed* twice. In the result, each one counts once, since
    the first time was forgotten together with the totals.
  difficulty: 3
- key: stream-checkpoints-do-3
  concept: stream-checkpoints
  kind: check
  dimension: application
  format: blanks
  prompt: 'This Python function works out the total after a restart. `events` is the log with the amounts. The checkpoint
    is a pair: the next position to read and the total so far. `recover([10, 20, 5, 15], (2, 30))` returns `50`. Fill
    the gaps.'
  text: "def recover(events, checkpoint):\n    position, total = {{checkpoint}}\n    for amount in events[{{position:}}]:\n\
    \        total += amount\n    return total"
  decoys:
  - 0, checkpoint[1]
  - 'position + 1:'
  - :position
  code: true
  replies:
  - piece: 0, checkpoint[1]
    gap: 1
    note: This keeps the old total and reads the log from the start. For `[10, 20, 5, 15]` it returns `80`, since
      10 and 20 are counted twice.
  - piece: 'position + 1:'
    gap: 2
    note: The position is the next one to *read*. This skips one event, and for `[10, 20, 5, 15]` it returns `45`.
  - piece: :position
    gap: 2
    note: These are the events *before* the checkpoint. For `[10, 20, 5, 15]` it returns `60`.
  reference_answer: Total and position are restored together, and then the rest of the log is read. If you mix an
    old one with a new one, events are lost or counted twice.
  difficulty: 3
- key: stream-checkpoints-do-4
  concept: stream-checkpoints
  kind: check
  dimension: comprehension
  format: choice
  prompt: A processor saves a checkpoint every 10 minutes. After a crash, the restart takes too long, because up to
    10 minutes of events must be read again. The team changes the interval to 5 seconds. The state has 200 GB. What
    is the risk?
  options:
  - text: The processor is busy with saving most of the time
    correct: true
  - text: After a crash, more events have to be read again than before
    note: 'With a shorter interval, there are *fewer*: at most those of about 5 seconds.'
  - text: The totals become less exact with each checkpoint
    note: A checkpoint is a copy. It does not change the totals.
  reference_answer: A short interval gives a quick recovery and costs more work in normal times. Saving only what
    has changed since the last checkpoint helps a lot.
  difficulty: 3
- key: effectively-once-results-do-1
  concept: effectively-once-results
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A clerk goes through a list of 100 addresses, posts a catalogue to each one and keeps count in the head.
    A note says "up to address 60: 60 catalogues". At address 75, the clerk forgets the count, goes back to the note
    and carries on from address 61, posting as before. How many people get two catalogues?'
  options:
  - text: '0'
    note: The count goes back to 60. Do the catalogues that are in the post come back as well?
  - text: '15'
    correct: true
  - text: '75'
    note: The addresses 1 to 60 are not visited again.
  reference_answer: The final count says 100, which is the number of addresses. But 115 catalogues were posted. What
    is on your own desk can be reset. What has left the house cannot.
  difficulty: 2
- key: effectively-once-results-do-2
  concept: effectively-once-results
  kind: check
  dimension: application
  format: blanks
  prompt: 'A processor writes the total of each company to a table. It has no transaction that covers both the table
    and its checkpoint. The checkpoint says: next offset 4, BIR 5. The trade at offset 4 is (BIR, 15). The processor
    has handled it once, crashes and handles it a second time. Compare two ways of writing.'
  text: 'Way 1 sends "add 15 to BIR". The table goes from 5 to 20, and after the repeat to {{35}}.

    Way 2 sends "BIR is 20". After the repeat, the table shows {{20}}.

    A write that can be repeated without changing the result is called {{idempotent}}.

    Way {{2}} is the right one here.'
  decoys:
  - '5'
  - atomic
  - '1'
  replies:
  - piece: '5'
    gap: 2
    note: This was the total before the trade.
  - piece: atomic
    gap: 3
    note: This means "all or nothing". Here, the word is for "twice is the same as once".
  - piece: '1'
    gap: 4
    note: After a repeat, this way counts the 15 shares twice.
  - piece: '20'
    gap: 1
    note: It was at 20 after the first time. Then the same message comes once more.
  - piece: '35'
    gap: 2
    note: Way 2 does not add anything. It sets a value.
  reference_answer: The processor sets its own total back to 5 after the crash, and gets 20 again. If the table takes
    over the *total*, it is right in the end.
  difficulty: 2
- key: effectively-once-results-do-3
  concept: effectively-once-results
  kind: check
  dimension: application
  format: fix
  prompt: A program reads trades from a log and keeps the totals in a PostgreSQL database. It also stores there which
    offset comes next. Find the step that can lead to double counting and fix it.
  lines:
  - Read the next offset from the database and fetch that trade from the log
  - Begin a transaction and add the shares to the total
  - Commit, and then store the next offset in a second transaction
  - Go back to the first step
  wrong: 2
  fix: Store the next offset in the same transaction, and then commit
  decoys:
  - Store the next offset in a first transaction, and then commit the total
  - Commit, wait for 5 seconds, and then store the next offset
  replies:
  - piece: Store the next offset in a first transaction, and then commit the total
    note: If the program crashes between the two, the trade is skipped. The total is too low.
  - piece: Commit, wait for 5 seconds, and then store the next offset
    note: The gap in which a crash does harm is now even longer.
  reference_answer: Total and position change together or not at all. No other tool is needed, only one transaction
    in one database.
  difficulty: 3
- key: effectively-once-results-do-4
  concept: effectively-once-results
  kind: check
  dimension: comprehension
  format: choice
  prompt: A stream processor promises "exactly once". A team uses it to send a text message for each large trade,
    through the service of another company. That service accepts each request it gets. What does the promise cover?
  options:
  - text: Each text message, since it is part of the same job
    note: After a crash, the job reads some trades again and sends their messages again.
  - text: Nothing, since "exactly once" is only an advertising phrase
    note: 'It does mean something: totals inside the job are right even after a crash.'
  - text: The state of the processor, but not the text messages
    correct: true
  reference_answer: If the service accepts a key for each message, such as the number of the trade, it can recognise
    the repeat. Otherwise, some messages may come twice.
  difficulty: 3
- key: stateful-stream-processing-recall-1
  concept: stateful-stream-processing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the *state* of a stream processor?
  options:
  - text: Whether it is running or has stopped
    note: That is the status of the program. State means data here.
  - text: What it remembers from earlier events
    correct: true
  - text: The events that have not been read yet
    note: Those are in the log, and the processor does not know them.
  reference_answer: 'Examples: a total for each company, the open windows, a list of numbers already seen.'
  difficulty: 1
- key: stateful-stream-processing-recall-2
  concept: stateful-stream-processing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a stream processor often keep its state on its own machine and not in a remote database?
  options:
  - text: Asking over the network for each event would be too slow
    correct: true
  - text: A local state is safe from crashes, a remote one is not
    note: It is the other way round. The local state is lost with the machine and needs a copy elsewhere.
  - text: A remote database cannot store totals
    note: 'It can. The trouble is the number of questions: one or more for each event.'
  reference_answer: At 100,000 events per second, even 1 ms per question is too much if they are asked one after the
    other. So the state is local, and a copy is saved from time to time.
  difficulty: 2
- key: stateful-stream-processing-solve-1
  concept: stateful-stream-processing
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A stream processor adds up the sales of each of 2,000 products in each of 50 shops. It handles 3 million
    sales a day. Every product is sold in every shop. How many totals does its state hold?
  answer: 100000
  tolerance: 0
  unit: totals
  reference_answer: 2,000 × 50 = 100,000. The number of sales plays no part, since each sale only changes a total
    that exists.
  difficulty: 2
- key: stateful-stream-processing-solve-2
  concept: stateful-stream-processing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A job counts trades per company on 4 machines. The trades are dealt out by company, so that each machine
    always gets the same companies. A developer suggests: "Send each trade to the machine with the least work." What
    would happen to the counts?'
  options:
  - text: The counts would be right and ready sooner
    note: The load would be even. But the trades of Alder would be counted on four machines.
  - text: The counts would be four times too high
    note: Each trade still goes to one machine only. Nothing is counted four times.
  - text: Each machine would have only a part of each count
    correct: true
  reference_answer: This is the shuffle from batch processing. State for a key works only if all events with this
    key come to the same place.
  difficulty: 3
- key: stateful-stream-processing-solve-3
  concept: stateful-stream-processing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A processor joins two streams: orders and payments with the same order number. An order usually comes first,
    and its payment follows after up to 30 minutes. What must the processor keep?'
  options:
  - text: The payments of the last 30 days
    note: A payment is matched as soon as it comes. For which side does the other have to wait?
  - text: The orders that are waiting for their payment
    correct: true
  - text: Nothing, since both have the same number
    note: When the payment comes, the order has already gone past in its stream.
  reference_answer: It should also give up at some time. An order that has had no payment after an hour is sent out
    as "not paid" and deleted from the state.
  difficulty: 3
- key: stateful-stream-processing-solve-4
  concept: stateful-stream-processing
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team explains why its stream processor needs a plan for crashes.
  typed: true
  accept:
  - - Memory
    - MEMORY
    - ram
    - Ram
    - RAM
    - main memory
    - Main memory
    - MAIN MEMORY
    - its memory
    - Its memory
    - ITS MEMORY
    - local memory
    - Local memory
    - LOCAL MEMORY
    - the memory
    - The memory
    - THE MEMORY
    - working memory
    - Working memory
    - WORKING MEMORY
  - - State
    - STATE
    - the state
    - The state
    - THE STATE
    - program state
    - Program state
    - PROGRAM STATE
    - local state
    - Local state
    - LOCAL STATE
    - states
    - States
    - STATES
  - - Key
    - KEY
    - keys
    - Keys
    - KEYS
    - partition key
    - Partition key
    - PARTITION KEY
    - partitioning key
    - Partitioning key
    - PARTITIONING KEY
    - a key
    - A key
    - A KEY
    - ticker
    - Ticker
    - TICKER
    - company
    - Company
    - COMPANY
  text: 'The program keeps a running total for each company in {{memory}}.

    Everything that it remembers from earlier events is called its {{state}}.

    All events with the same {{key}}, here the company, must go to the same machine.'
  decoys:
  - offset
  - time
  replies:
  - piece: offset
    gap: 2
    note: This is the position in the log. It is only one number.
  - piece: time
    gap: 3
    note: Two trades at the same time can belong to different companies.
  reference_answer: A program without state could simply be started again. This one would begin with all totals at
    zero.
  difficulty: 2
- key: stream-checkpoints-recall-1
  concept: stream-checkpoints
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must a checkpoint of a stream processor contain?
  options:
  - text: The state and all events that have been read so far
    note: The events are still in the log. One position is enough to find them.
  - text: The position in the input and the time of the last crash
    note: Then the totals would have to be worked out again from the first event.
  - text: The state and the position in the input that belongs to it
    correct: true
  reference_answer: Both must be from the same moment. This is what makes a checkpoint more than a backup.
  difficulty: 1
- key: stream-checkpoints-recall-2
  concept: stream-checkpoints
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must the input of a stream processor offer, so that a restart from a checkpoint works?
  options:
  - text: It must deliver each event only a single time
    note: Then the events after the checkpoint would be gone after a crash.
  - text: It must be possible to read old events again
    correct: true
  - text: It must stop sending while a checkpoint is saved
    note: Events may go on arriving. In a log, they simply wait.
  reference_answer: A log with offsets can do this. A sensor that sends each value once cannot, so its values are
    first written to a log.
  difficulty: 2
- key: stream-checkpoints-solve-1
  concept: stream-checkpoints
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A processor saves a checkpoint every 60 seconds and reads 500 events per second. It crashes 40 seconds after
    the last checkpoint. The checkpoint is restored. How many events that were processed before the crash are read
    a second time?
  answer: 20000
  tolerance: 0
  unit: events
  reference_answer: 40 × 500 = 20,000. In the worst case, just before the next checkpoint, it would be nearly 30,000.
  difficulty: 2
- key: stream-checkpoints-solve-2
  concept: stream-checkpoints
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: After a restart, the total of Birch is 15 shares too high. The log has one trade of 15 shares, at offset
    4. The program saves its totals after each event, and its offset only every 5 seconds. What happened?
  options:
  - text: The saved total was newer than the saved offset
    correct: true
  - text: The saved offset was newer than the saved total
    note: Then the trade would have been skipped, and the total would be 15 too *low*.
  - text: The trade was written into the log twice
    note: The log has it once, at offset 4.
  reference_answer: The total already contained the trade at offset 4, and the old offset led the program there again.
    Save the two together, in one step.
  difficulty: 3
- key: stream-checkpoints-solve-3
  concept: stream-checkpoints
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A stream processor adds up amounts from a log. It crashes and is started again. Put the events in order.
  items:
  - It saves next offset 100 and total 5,000
  - It reads offsets 100 to 119 and reaches the total 5,600
  - It crashes
  - It loads next offset 100 and total 5,000
  - It reads offsets 100 to 119 once more
  - It goes on with offset 120 and total 5,600
  decoys:
  - It loads next offset 120 and total 5,000
  replies:
  - piece: It loads next offset 120 and total 5,000
    note: These two numbers do not belong together. 600 would be missing from the total.
  - piece: It loads next offset 100 and total 5,000
    before: It crashes
    note: As long as it runs, it has the newer numbers in memory.
  - piece: It reads offsets 100 to 119 once more
    before: It loads next offset 100 and total 5,000
    note: First it needs the starting point. Without it, it would not know where to read.
  - piece: It crashes
    before: It reads offsets 100 to 119 and reaches the total 5,600
    note: If it had crashed directly after saving, nothing would have to be read once more.
  reference_answer: After the repeat, the program is exactly where it was. That only works because the same events
    give the same total again.
  difficulty: 2
- key: stream-checkpoints-solve-4
  concept: stream-checkpoints
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A job runs on several machines. Markers called *barriers* travel through the stream together with the events.
    Each machine saves its state when the marker comes past. What are the markers good for?
  options:
  - text: All parts save the state at the same moment
    note: The marker reaches one machine later than the other. That is fine.
  - text: All parts stop until the whole checkpoint is saved
    note: The work goes on. Stopping everything is what the markers avoid.
  - text: All parts save the state after the same events
    correct: true
  reference_answer: Events before the marker belong to the checkpoint, and events after it do not. This is how Flink
    gets one consistent picture without a common clock.
  difficulty: 4
- key: stream-checkpoints-solve-5
  concept: stream-checkpoints
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes how a job recovers from a crash. Find the line that would lead to wrong totals and
    fix it.
  lines:
  - Take the last checkpoint that was completed
  - Load the totals from it
  - Start reading at the newest event in the log
  - Go on saving checkpoints as before
  wrong: 2
  fix: Start reading at the offset in the checkpoint
  decoys:
  - Start reading at the first event in the log
  - Start reading one event after the offset in the checkpoint
  replies:
  - piece: Start reading at the first event in the log
    note: The loaded totals already contain the events from before the checkpoint. They would count twice.
  - piece: Start reading one event after the offset in the checkpoint
    note: If the checkpoint names the next event to read, this one would be missing.
  reference_answer: Totals and offset come from the same checkpoint. All events between the checkpoint and the crash
    are read a second time.
  difficulty: 2
- key: effectively-once-results-recall-1
  concept: effectively-once-results
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "exactly once" mean in the documentation of Flink?
  options:
  - text: Each event affects the state managed by Flink once
    correct: true
  - text: Each event is processed once, even after a crash
    note: After a crash, events are read again. Flink says itself that this is not what is meant.
  - text: Each event is sent over the network once
    note: Networks repeat packets all the time. No one can promise this.
  reference_answer: 'Many people prefer the name "effectively once": the work may be done twice, but the *effect*
    is there once.'
  difficulty: 2
- key: effectively-once-results-recall-2
  concept: effectively-once-results
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you need so that "exactly once" reaches from the source to the output?
  options:
  - text: A network that loses no messages, and machines that never crash or stop for any reason
    note: If you had that, nobody would need the promise. It is made for crashes.
  - text: An input that can be read again, and an output that takes repeats or transactions
    correct: true
  - text: A fast checkpoint, and a slow input
    note: Speed makes repeats rarer. A single one is enough to break the promise.
  reference_answer: 'Flink names just these two conditions: sources that can be replayed, and sinks that are transactional
    or idempotent.'
  difficulty: 2
- key: effectively-once-results-solve-1
  concept: effectively-once-results
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A stream job crashes and repeats its last 100 events. Which of its outputs are right afterwards without
    further help, and which are not?
  groups:
    Right after the repeat:
    - Row "total of company 7" is set to a new value
    - File "sales-10-00.csv" is written again under the same name
    Wrong after the repeat:
    - 1 is added to a counter in a remote cache
    - An email is sent for each event
    - A new row without a key is added to a table
  replies:
  - piece: Row "total of company 7" is set to a new value
    note: What does the row show if the same value is set twice?
  - piece: File "sales-10-00.csv" is written again under the same name
    note: The second file replaces the first one, with the same contents.
  - piece: 1 is added to a counter in a remote cache
    note: The cache knows nothing about the crash. What does it do with 100 repeats?
  - piece: An email is sent for each event
    note: The first emails have already been read.
  - piece: A new row without a key is added to a table
    note: How could the table notice that this row was there before?
  reference_answer: To *set* something can be repeated, to *add* something cannot. Give rows and emails a key made
    from the event, and the receiver can refuse the second one.
  difficulty: 2
- key: effectively-once-results-solve-2
  concept: effectively-once-results
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A job reads from a Kafka topic, adds up, and writes totals to another Kafka topic in transactions. The team
    sees some totals twice in a program that reads the second topic. The job had crashed in the middle of a transaction.
    What should they look at first?
  options:
  - text: Whether the reader is set to see only committed data
    correct: true
  - text: Whether the first topic contains the trades twice
    note: Then the totals would be too high. Here, the right totals appear two times.
  - text: Whether the second topic has enough partitions for the load
    note: The number of partitions decides about speed and order, not about repeats.
  reference_answer: By default, a Kafka consumer also returns messages of transactions that were aborted. With `isolation.level`
    set to `read_committed`, it does not.
  difficulty: 4
- key: effectively-once-results-solve-3
  concept: effectively-once-results
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A job writes to Kafka in transactions that are committed together with its checkpoints. A checkpoint is
    made every 5 minutes. Readers of the output see only committed data. They complain about old numbers. Why?
  options:
  - text: Results are written twice, and that takes twice as long
    note: Without a crash, each result is written once.
  - text: Results wait until all readers have confirmed them
    note: Kafka does not wait for readers before it commits.
  - text: Results become visible only with the next checkpoint
    correct: true
  reference_answer: 'This is the price of exactly once with transactions: the delay is as long as the interval. With
    idempotent writes, results could be shown at once.'
  difficulty: 3
- key: effectively-once-results-solve-4
  concept: effectively-once-results
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team writes a job that counts orders and stores the results in a database.
  typed: true
  accept:
  - - Least
    - LEAST
    - a least
    - A least
    - A LEAST
    - the least
    - The least
    - THE LEAST
  - - Idempotent
    - IDEMPOTENT
    - idempotant
    - Idempotant
    - IDEMPOTANT
    - repeatable
    - Repeatable
    - REPEATABLE
    - an idempotent
    - An idempotent
    - AN IDEMPOTENT
    - idempotent write
    - Idempotent write
    - IDEMPOTENT WRITE
    - safe to repeat
    - Safe to repeat
    - SAFE TO REPEAT
    - repeat-safe
    - Repeat-safe
    - REPEAT-SAFE
  - - Transaction
    - TRANSACTION
    - database transaction
    - Database transaction
    - DATABASE TRANSACTION
    - a transaction
    - A transaction
    - A TRANSACTION
    - commit
    - Commit
    - COMMIT
    - atomic transaction
    - Atomic transaction
    - ATOMIC TRANSACTION
    - transactions
    - Transactions
    - TRANSACTIONS
  text: 'After a crash, the job reads some orders again. This guarantee is called at {{least}} once.

    So that a repeat does no harm, each write should be {{idempotent}}.

    One way: the database stores the number of the last order in the same {{transaction}} as the new count.'
  decoys:
  - most
  - slow
  - file
  replies:
  - piece: most
    gap: 1
    note: With this guarantee, orders can be lost but are never read again.
  - piece: slow
    gap: 2
    note: Speed does not help. What must be true if the write comes twice?
  - piece: file
    gap: 3
    note: A file can be written while the count is not. What keeps two changes together?
  reference_answer: 'Read at least once, write so that repeats have no effect: together, this gives a result as if
    each order had been counted once.'
  difficulty: 2
- key: stream-checkpoints-connect-1
  concept: stream-checkpoints
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A checkpoint of a stream processor and a follower of a database both rely on a log. What is the same when
    they recover from a crash?
  options:
  - text: They ask the leader for a full copy of the data and drop the log
    note: A full copy is needed only if the log no longer reaches back far enough.
  - text: They have a state and a position, and read on from there
    correct: true
  - text: They read the log from its first entry and build everything anew
    note: This would work, but it could take days. The saved state is there to avoid it.
  reference_answer: Snapshot plus log is one of the most useful patterns in data systems. You have now seen it in
    databases, in replication, in change data capture and here.
  difficulty: 3
- key: effectively-once-results-connect-2
  concept: effectively-once-results
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A payment service gets the idempotency key "order-812" with a request. A stream job writes its result under
    the key "ALD, window 10:00". Why do both work after a repeat?
  options:
  - text: The sender remembers that it has sent the message before
    note: The sender may have crashed and forgotten this. That is why it repeats the message.
  - text: The network throws away the second message with the same key
    note: The network knows nothing about keys. Both messages arrive.
  - text: The receiver can tell that it is the same thing again
    correct: true
  reference_answer: In both cases, the key comes from the *event* and not from the attempt. A random number made at
    each attempt would be useless.
  difficulty: 3
- key: stateful-stream-processing-distinguish-1
  concept: stateful-stream-processing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Four stream jobs run for years and never delete anything from their state. For which does the state stay
    small, and for which does it keep growing?
  groups:
    Stays small:
    - Sales for each of 200 countries
    - Highest speed on each of 40 roads
    Keeps growing:
    - Each order number seen so far
    - A page count for each new visit
  replies:
  - piece: Sales for each of 200 countries
    note: No more than 200 totals.
  - piece: Highest speed on each of 40 roads
    note: 40 numbers, however many cars pass.
  - piece: Each order number seen so far
    note: Every order adds an entry.
  - piece: A page count for each new visit
    note: Every visit adds a counter.
  reference_answer: State has one entry for each key. It grows without end when new keys keep coming.
  difficulty: 3
- key: stateful-stream-processing-transfer-1
  concept: stateful-stream-processing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A service limits requests. For each user it keeps a count for the current minute, and it deletes the count
    when the minute is over. In the busiest minute, 50,000 different users are active. An entry takes 200 bytes.
    How many MB of state is that? Use 1 MB = 1,000,000 bytes.
  answer: 10
  tolerance: 0
  unit: MB
  reference_answer: 50,000 entries of 200 bytes are 10,000,000 bytes, or 10 MB.
  difficulty: 3
- key: stream-checkpoints-distinguish-1
  concept: stream-checkpoints
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A Flink job has completed a checkpoint with next offset 200. In Kafka, the offset that Flink stores for
    watching progress says 250. The job crashes. From where does it read again?
  options:
  - text: From offset 250, the newer one in Kafka
    note: The saved totals do not contain the events 200 to 249, so they would be lost.
  - text: From offset 0, since the two numbers differ
    note: The difference is expected. The checkpoint is complete.
  - text: From offset 200, taken from the checkpoint
    correct: true
  reference_answer: Recovery needs the offset that belongs to the saved state. That is the one inside the checkpoint.
  difficulty: 3
- key: stream-checkpoints-transfer-1
  concept: stream-checkpoints
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A job reads meter values from a log that deletes events 24 hours after they are written. The job stops
    on Friday at 18:00, right after a checkpoint. It is started again on Monday at 9:00. Meters kept sending. For
    how many hours of events is the data gone?
  answer: 39
  tolerance: 0
  unit: hours
  reference_answer: On Monday at 9:00 the log reaches back to Sunday at 9:00. From Friday 18:00 until then are 39
    hours.
  difficulty: 3
- key: effectively-once-results-distinguish-1
  concept: effectively-once-results
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A sender passes payments to a receiver over an unreliable network. Which guarantee does each rule give?
  groups:
    At most once:
    - Send it once and never again
    - Delete it before sending, never resend
    At least once:
    - Resend until confirmed, book every copy
    - Delete only after a confirmation
    Exactly-once effect:
    - Resend, and drop a number seen before
    - Resend, and overwrite by payment number
  replies:
  - piece: Send it once and never again
    note: A lost message is never repeated.
  - piece: Delete it before sending, never resend
    note: After a crash there is nothing left to send.
  - piece: Resend until confirmed, book every copy
    note: A lost confirmation leads to a double booking.
  - piece: Delete only after a confirmation
    note: A crash before the deletion sends it again, and nothing filters it.
  - piece: Resend, and drop a number seen before
    note: The repeat arrives and changes nothing.
  - piece: Resend, and overwrite by payment number
    note: Writing the same payment again changes nothing.
  reference_answer: Sending once risks a loss. Repeating risks a double. Repeats that the receiver recognises give
    the effect of exactly once.
  difficulty: 3
- key: effectively-once-results-transfer-1
  concept: effectively-once-results
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A job books loyalty points and may see an order twice. The total is `sum(db.values())`. Orders 1 and 2
    are both by Ann and give 5 points each. Order 2 arrives twice. The total must be 10. Fix the wrong line.
  code: true
  lines:
  - 'def book(db, order):'
  - '    total = db.get(''all'', 0)'
  - '    db[''all''] = total + order[''pts'']'
  wrong: 2
  fix: '    db[order[''id'']] = order[''pts'']'
  decoys:
  - '    db[order[''user'']] = order[''pts'']'
  - '    db[order[''pts'']] = order[''pts'']'
  replies:
  - piece: '    db[order[''user'']] = order[''pts'']'
    note: Both orders of Ann share one entry, so the total is 5.
  - piece: '    db[order[''pts'']] = order[''pts'']'
    note: Both orders give 5 points and share one entry, so the total is 5.
  reference_answer: 'Writing under the order number is idempotent: a repeat writes the same entry, and another order
    gets its own.'
  difficulty: 3
---

## The sum in the head {#stateful-stream-processing}
<!-- locator: Idea 1 -->
<!-- concept: stateful-stream-processing -->
<!-- level: beginner -->

A bookkeeper sits in front of a long roll of paper. On it are amounts, and new ones are added at the end all the time.

The bookkeeper adds them up. After line 1, the sum is 10. After line 2, it is 15. For each new line, the bookkeeper needs only the sum so far and the new amount. The old lines are not needed any more.

The sum is only in the head. Then the bookkeeper gets a phone call and forgets it. All the work is lost, and somebody has to start again at line 1.

A program that adds up a stream has the same weak point. What it remembers from earlier events is called its **state**. This can be a sum, a list or a half-filled window.

A program without state is easy to replace. If it only turns dollars into cents, another machine can take over at once.

A program *with* state is only as safe as its memory.

<!-- level: intermediate -->

The roll of paper is now a log of trades. The processor keeps the shares traded so far for each company.

| offset | trade | state afterwards |
|---|---|---|
| 0 | ALD 10 | ALD 10 |
| 1 | BIR 5 | ALD 10, BIR 5 |
| 2 | ALD 20 | ALD 30, BIR 5 |
| 3 | ALD 5 | ALD 35, BIR 5 |

The state has one entry for each **key**, here the company. A million more trades of ALD do not make it larger.

**On several machines**, the keys are shared out. Every trade of ALD goes to the same machine, and only this machine has the total for ALD. You know this step as the shuffle.

**Where is the state?** On the machine itself, in memory or on its disk. To ask a remote database for each trade would take far too long.

So a crash is dangerous. If this machine fails, the 35 and the 5 are gone. The trades are still in the log. But to read them all again from offset 0 could take days.

<!-- level: advanced -->

**What needs state?**

- Totals and counts for each key.
- Open windows with their contents.
- Joins of two streams: one side has to wait for the other.
- Finding repeats: a list of numbers already seen.

**It can grow without an end.** A counter for each visitor is never finished. Limit state by windows, or by a time-to-live after which unused entries are deleted. Then the result changes a little: a visitor who comes back after a year is counted as new. Say so in the description of the numbers.

**It can become large.** Some jobs hold terabytes. Flink can keep the working state in RocksDB, a storage engine with sorted segment files, on the local disk. Reading it is slower than memory, but it need not fit into memory.

**It must move.** If you go from 4 machines to 6, keys change their place, and their state has to go with them. This is rebalancing, as with shards.

**It outlives the code.** A new version of the program must be able to read the state of the old one.


## The sum and the line number, together {#stream-checkpoints}
<!-- locator: Idea 2 -->
<!-- concept: stream-checkpoints -->
<!-- level: beginner -->

After the lost sum, the bookkeeper takes up a habit. Every so often, they write a note: **"Up to line 60, the sum is 900."**

At line 75, the telephone rings again, and the sum is gone. This time, it is not so bad. The bookkeeper takes the note, begins with 900 and reads from line 61.

The lines 61 to 75 are added a second time. The sum is still right, because the 900 do not contain them. The first time was forgotten together with the old sum.

It is important that both numbers are on *one* note and belong together. "Line 75, sum 900" would lose fifteen lines. "Line 60, sum 1,100" would count them twice.

In a stream processor, this note is called a **checkpoint**. It holds the **state** and the **position** in the log. Reading the lines again is called **replay**.

<!-- level: intermediate -->

The note is now a checkpoint in a safe store, away from the machine. Offsets name the *next* trade to read.

The log: 0 ALD 10, 1 BIR 5, 2 ALD 20, 3 ALD 5, 4 BIR 15, 5 ALD 10, 6 BIR 5, 7 ALD 30.

1. After offset 3, the processor saves **next 4, ALD 35, BIR 5**.
2. It reads offsets 4 and 5. In memory: ALD 45, BIR 20.
3. It **crashes**. The memory is gone.
4. A new machine loads the checkpoint: next 4, ALD 35, BIR 5.
5. It reads 4 and 5 again: ALD 45, BIR 20.
6. It goes on with 6 and 7: **ALD 75, BIR 25**.

This is the same result as without a crash.

If the two parts come from different moments, it goes wrong:

- *Newer totals, older position:* start with ALD 45, BIR 20, and read from 4. The result is ALD 85 and BIR 40. **Counted twice.**
- *Older totals, newer position:* start with ALD 35, BIR 5, and read from 6. The result is ALD 65 and BIR 10. **Trades lost.**

<!-- level: advanced -->

**Many machines, one checkpoint.** Flink sends markers, called *barriers*, through the stream along with the events. When a marker has arrived on all inputs of an operator, the operator saves its state and passes the marker on. So all parts save their state after the same events, though not at the same moment. The idea goes back to an algorithm by Chandy and Lamport.

**Waiting for the slowest marker** can take long when the system is overloaded. *Unaligned* checkpoints overtake the waiting events and save these as well. The checkpoint gets larger.

**At least once, in the state itself.** You can tell Flink not to wait for all markers. Then some events are in the saved state and are read again after a crash. The totals can be too high.

**Do not confuse the two positions.** Flink also stores its offsets in Kafka, but only so that you can watch the progress. For recovery, it uses the offsets in its own checkpoint.

**The log must reach back.** If the log keeps events for 24 hours and a job is down for a weekend, the checkpoint is worthless.


## The letter that has left the house {#effectively-once-results}
<!-- locator: Idea 3 -->
<!-- concept: effectively-once-results -->
<!-- level: beginner -->

The bookkeeper has one more duty. For each amount above 500, a letter goes to the boss.

Line 70 has 800 dollars. The bookkeeper adds it up and posts the letter. At line 75, the sum is lost. Back to the note: line 60, sum 900.

At line 70, the bookkeeper adds the 800 again. The sum is right. But the bookkeeper also posts the letter again. The boss gets **two** letters about the same amount.

The note could reset the sum. It could not bring back a letter.

There are two ways out:

- Each letter names the line: "Line 70: 800 dollars." The boss sees that this letter is already there and throws the second one away.
- The letters stay in a tray until the next note is written. If something goes wrong before that, the tray is emptied.

Stream processors promise "exactly once". This is true for the sum. For the letters, it needs one of these two ways.

<!-- level: intermediate -->

The letters are now results that the processor sends to other systems. After a crash, it reads the trades at offsets 4 and 5 again. What happens to its output?

**Inside the job**, nothing goes wrong. The totals go back to the checkpoint. This is what Flink means by *exactly once*: each event affects the state that Flink manages once. It does *not* mean that each event is processed only once.

**Outside**, it depends on the receiver:

1. **Idempotent write.** "ALD is 45" can be sent twice. "Add 10 to ALD" cannot.
2. **Transaction with the checkpoint.** The output stays invisible until the checkpoint is complete. Flink can do this with Kafka. Readers must then ask for committed data only, and they see results later.
3. **Offset beside the result.** The program saves total and offset in one transaction of its own database. After a crash, it reads the offset there.
4. **None of these.** An email, or a call to a service without a key, can happen twice.

So always ask: exactly once, *from where to where*?

<!-- level: advanced -->

**Why not simply send once?** After a crash, the job cannot know whether its last message arrived. It can keep silent and risk a loss, which is *at most once*. Or it can repeat and risk a double: *at least once*. "Exactly once" is the second, with a receiver that makes repeats harmless.

**What Kafka covers.** A Kafka transaction can contain the output messages *and* the new offsets of the input. So reading from Kafka, computing and writing to Kafka can be exactly once. For other systems, the documentation says that this generally needs their cooperation.

**Two-phase commit again.** Flink's sink for Kafka prepares its transaction with the checkpoint and commits when the checkpoint is complete. If the job stays down for longer than Kafka's transaction timeout, the prepared output is lost.

**Same input, same output?** Idempotent writes rely on it. If the code uses the clock or a random number, the repeat writes something else.

**Where the picture breaks down:** the boss may notice two equal letters. A mail server does not. Without a key in the message, nobody downstream can tell a repeat from a second event.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on fault tolerance in stream processing.
- [Flink: fault tolerance](https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/fault_tolerance/): checkpoints, and what "exactly once" does and does not mean.
- [Kafka design: message delivery semantics](https://kafka.apache.org/41/design/design/#message-delivery-semantics): at most once, at least once and exactly once, step by step.
