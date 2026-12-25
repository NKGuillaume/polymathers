---
slug: the-change-ledger
title: The change ledger
objectives:
- Explain how many readers can use one log at their own pace
- Trace a database change into a search index, and rebuild the index when it is wrong
- Say what a compacted log still knows and what it has forgotten
concepts:
- append-only-event-logs
- change-data-capture
- log-compaction
exercises:
- key: append-only-event-logs-do-1
  concept: append-only-event-logs
  kind: check
  dimension: comprehension
  format: choice
  prompt: A theatre writes each change of its programme on a new line of a ledger. The ticket desk has read up to
    line 40, and the printer up to line 25. The web team is new and has read nothing. The ticket desk now reads line
    41. What changes for the others?
  options:
  - text: The printer must now read line 41 as well
    note: The printer still needs line 26 next. It goes on from there when it has time.
  - text: Line 41 is gone for the web team
    note: Reading does not remove a line. The web team can start with line 1.
  - text: Nothing, since each has its own bookmark
    correct: true
  reference_answer: The ledger is the same for all. Only the bookmarks differ, and each reader moves only its own.
  difficulty: 1
- key: append-only-event-logs-do-2
  concept: append-only-event-logs
  kind: check
  dimension: application
  format: blanks
  prompt: A log has 8 events at the offsets 0 to 7. The offset of a reader is the position that it will read next.
    The search service has the offset 6. The report service has the offset 3.
  text: 'The search service still has {{2}} events to read.

    The report service reads three events. Its offset is now {{6}}.

    A new event is added. It gets the offset {{8}}.

    To read everything again, the search service sets its own offset to {{0}}.'
  decoys:
  - '7'
  - '3'
  - '1'
  replies:
  - piece: '7'
    gap: 3
    note: This position is taken. The events so far are at 0 to 7.
  - piece: '3'
    gap: 1
    note: The offset 6 has not been read yet. Which events are at 6 and after it?
  - piece: '1'
    gap: 4
    note: The first event would be left out. Where does this log begin?
  - piece: '3'
    gap: 2
    note: This was the offset before reading.
  - piece: '1'
    gap: 1
    note: The next one to read is 6. Which is the last one in the log?
  - piece: '7'
    gap: 2
    note: It was at 3 and has read the events 3, 4 and 5.
  reference_answer: The log itself never changed except for the new event at the end. To go back is only a new number
    for one reader.
  difficulty: 2
- key: append-only-event-logs-do-3
  concept: append-only-event-logs
  kind: check
  dimension: application
  format: sort
  prompt: A shop can use two kinds of message broker. A queue hands each message to one worker and deletes it when
    the work is confirmed. A log keeps messages in order for a fixed time, and every service reads all of them. Sort
    the needs.
  groups:
    Queue:
    - Resize 5,000 pictures, in any order, each by one free worker
    - Once a picture is done, nobody needs its message again
    Log:
    - Search, reports and fraud checks each need every order
    - A service that is built next month reads the orders of this week
    - The changes to one price must be handled in the order in which they were made
  replies:
  - piece: Resize 5,000 pictures, in any order, each by one free worker
    note: Each task is for one worker, and one slow picture should not hold up the others.
  - piece: Once a picture is done, nobody needs its message again
    note: Is there any reason to keep it?
  - piece: Search, reports and fraud checks each need every order
    note: If the first service takes the message away, the other two never see it.
  - piece: A service that is built next month reads the orders of this week
    note: This is only possible if messages stay after they have been read.
  - piece: The changes to one price must be handled in the order in which they were made
    note: If two free workers take two changes at the same time, the older one may be finished last.
  reference_answer: A queue shares out *work*. A log shares *facts*. Many shops use both.
  difficulty: 3
- key: append-only-event-logs-do-4
  concept: append-only-event-logs
  kind: check
  dimension: comprehension
  format: choice
  prompt: A broker keeps events for 7 days. The report service has a fault and stands still for 9 days. Then it goes
    on from its old position. What is the situation?
  options:
  - text: Nothing is lost, since the log waits for its slowest reader
    note: This log deletes by age. It does not know or care who has read what.
  - text: The events of about 2 days are gone for it
    correct: true
  - text: All events of the 9 days are gone for it
    note: The last 7 days are still there. Only what is older has been deleted.
  reference_answer: A reader that is slower than the retention time loses data. So watch how far each reader is behind,
    the *consumer lag*, and raise an alarm early.
  difficulty: 2
- key: change-data-capture-do-1
  concept: change-data-capture
  kind: check
  dimension: comprehension
  format: choice
  prompt: In a theatre office, every change goes into a ledger before the wall plan is altered. The ticket desk and
    the printer read the ledger. A new colleague now plans the Sundays and follows the same rule. What must the colleague
    do so that the printer hears of a change on Sunday?
  options:
  - text: Nothing more, since the printer reads the ledger
    correct: true
  - text: Call the printer after each change on a Sunday
    note: That was the old way. One forgotten call, and the posters are wrong.
  - text: Keep a second ledger that is only for the printer
    note: Then each change must be written twice, and the two ledgers can differ.
  reference_answer: It does not matter who makes the change. All changes pass through one place, and the readers follow
    that place.
  difficulty: 1
- key: change-data-capture-do-2
  concept: change-data-capture
  kind: check
  dimension: application
  format: order
  prompt: A shop database feeds a search index through change data capture. The price of lamp 7 is changed from 40
    to 35. Put the steps in order.
  items:
  - The transaction writes the new price to the log of the database
  - The transaction commits
  - The capture service reads the committed change from the log
  - It adds an event with the key 7 to the topic
  - The index service reads the event
  - Searches find lamp 7 at the price 35
  decoys:
  - The shop code writes the price 35 to the index
  replies:
  - piece: The shop code writes the price 35 to the index
    note: In this design, the shop writes to one place only, the database.
  - piece: The transaction commits
    before: The transaction writes the new price to the log of the database
    note: You know this from write-ahead logging. The log record must be safe before the commit counts.
  - piece: The capture service reads the committed change from the log
    before: The transaction commits
    note: Before the commit, the change can still be rolled back. The index would then show a price that never existed.
  - piece: Searches find lamp 7 at the price 35
    before: The index service reads the event
    note: Until then, the index does not know about the change.
  reference_answer: Between step 2 and step 6, the index is behind. This is replication lag once more, with a search
    index as the follower.
  difficulty: 2
- key: change-data-capture-do-3
  concept: change-data-capture
  kind: check
  dimension: application
  format: blanks
  prompt: A new search index is to follow the table of companies. The database log is at position 500 when the capture
    service starts. The table has 3 rows. It reads all rows as they were at position 500, and then follows the log.
    At position 510, the sector of Alder is changed. At 520, a new company, Dogwood, is added.
  text: 'First, the service sends one event for each row that it finds, so {{3}} events.

    Then it reads the log from position {{500}} on.

    It finds the change to {{Alder}} and the new company.

    At the end, the index holds {{4}} companies.'
  decoys:
  - '510'
  - '0'
  - Dogwood
  - '5'
  replies:
  - piece: '510'
    gap: 2
    note: How would the service know that the next change is at 510? It has to start where its picture of the table
      ends.
  - piece: '0'
    gap: 2
    note: The rows already contain everything up to position 500. And the old parts of the log may be deleted.
  - piece: Dogwood
    gap: 3
    note: This is the new company. Which one was changed?
  - piece: '5'
    gap: 4
    note: A change to Alder replaces its entry. It does not add one.
  - piece: '4'
    gap: 1
    note: Dogwood does not exist yet when the rows are read.
  reference_answer: Snapshot first, then the changes from exactly that position. If the service had noted its position
    later, a change could fall into the gap.
  difficulty: 3
- key: change-data-capture-do-4
  concept: change-data-capture
  kind: check
  dimension: comprehension
  format: choice
  prompt: The search index follows the database through change data capture. A user changes the name of a company,
    goes to the search page at once and does not find the new name. A second later it is there. Is this a bug in the
    capture service?
  options:
  - text: Yes, since the commit must wait until the index has the change
    note: In this design it does not wait. That is why a slow index cannot slow down the database.
  - text: Yes, since events were delivered in the wrong order
    note: With a wrong order, the *old* name would stay. Here the right one appeared.
  - text: No, the index runs a little behind by design
    correct: true
  reference_answer: If the user must see the own change at once, show it from the database. This is the rule "read
    your own writes".
  difficulty: 2
- key: log-compaction-do-1
  concept: log-compaction
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A theatre ledger has these lines: 1 "Hamlet: 19:30", 2 "Faust: 20:00", 3 "Hamlet: 20:00", 4 "Medea: 18:00",
    5 "Hamlet: 20:15". A new usher only wants to know when each play starts now. Which lines are enough?'
  options:
  - text: Lines 1, 2 and 4
    note: Line 1 is the oldest time for Hamlet. It was changed twice after that.
  - text: Lines 3, 4 and 5
    note: Faust is missing, and Hamlet is there twice.
  - text: Lines 2, 4 and 5
    correct: true
  reference_answer: For each play, only the last line counts. The rest is history, which this reader does not need.
  difficulty: 1
- key: log-compaction-do-2
  concept: log-compaction
  kind: check
  dimension: application
  format: blanks
  prompt: 'A log holds the sector of each company. Each event has a key and a value: 0 (ALD, timber), 1 (BIR, energy),
    2 (ALD, energy), 3 (CED, retail), 4 (BIR, deleted), 5 (ALD, retail). The log is compacted: for each key, only
    the last event stays.'
  text: 'For ALD, only the event at offset {{5}} stays.

    For BIR, the event at offset {{4}} stays, a marker that says "deleted".

    The event of CED keeps its offset, {{3}}.

    Together, {{3 events}} are left.'
  decoys:
  - '0'
  - '2'
  - '1'
  - 6 events
  replies:
  - piece: '0'
    gap: 1
    note: This is the oldest event of ALD. Which one is the newest?
  - piece: '2'
    gap: 1
    note: After this one, ALD was changed once more.
  - piece: '1'
    gap: 2
    note: After offset 1, something else happened to BIR.
  - piece: '0'
    gap: 3
    note: Events are not numbered again. Bookmarks of readers would be wrong.
  - piece: 6 events
    gap: 4
    note: That is the log before compaction.
  - piece: '1'
    gap: 3
    note: At offset 1, there was an event of BIR.
  reference_answer: The gaps at 0, 1 and 2 are no problem. A reader that asks for offset 1 simply gets the next one
    that exists, 3.
  difficulty: 2
- key: log-compaction-do-3
  concept: log-compaction
  kind: check
  dimension: application
  format: blanks
  prompt: This Python function compacts a small log. The input is a list of (key, value), and the place in the list
    is the offset. The result has one entry (offset, key, value) for each key, in the order of the log. `compact([("ALD",
    24), ("BIR", 50), ("ALD", 25)])` returns `[(1, "BIR", 50), (2, "ALD", 25)]`. Fill the gaps.
  text: "def compact(log):\n    last = {}\n    for offset, (key, value) in enumerate(log):\n        last[{{key}}]\
    \ = {{offset}}\n    return [(i, *log[i]) for i in {{sorted(last.values())}}]"
  decoys:
  - value
  - last.values()
  code: true
  replies:
  - piece: value
    gap: 1
    note: Then two prices of ALD count as two different things. For `[("ALD", 24), ("BIR", 50), ("ALD", 25)]` it returns
      `[(0, "ALD", 24), (1, "BIR", 50), (2, "ALD", 25)]`.
  - piece: last.values()
    gap: 3
    note: A dictionary keeps the order in which its keys were first seen. For `[("ALD", 24), ("BIR", 50), ("ALD",
      25)]` it returns `[(2, "ALD", 25), (1, "BIR", 50)]`, which is not the order of the log.
  reference_answer: The last offset of each key overwrites the earlier ones. Kafka does something similar in the background,
    with a table of the last offset for each key.
  difficulty: 3
- key: log-compaction-do-4
  concept: log-compaction
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A bank keeps a log of account movements with the account as the key: "+100", "-30", "+50". To save space,
    a developer turns on log compaction. What is the result?'
  options:
  - text: The balance of each account is left in place of its movements
    note: Compaction does not add anything up. It throws away all but the newest event.
  - text: Only the last movement of each account is left
    correct: true
  - text: Nothing is lost, since the older movements are no longer needed
    note: The balance is the sum of *all* movements. +50 alone does not say that the account holds 120.
  reference_answer: Compaction is right when each event has the *complete* new state, such as "the price is 25". It
    destroys data when each event is only a difference.
  difficulty: 3
- key: append-only-event-logs-recall-1
  concept: append-only-event-logs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the *offset* of a consumer say in a log such as Kafka?
  options:
  - text: The time between an event and its arrival at the consumer
    note: That would be a delay in seconds. An offset is a place in the log.
  - text: The number of consumers that have read the event
    note: The log does not count its readers. Each has its own offset.
  - text: The position of the next event that it will read
    correct: true
  reference_answer: After a restart, the consumer goes on from its stored offset.
  difficulty: 1
- key: append-only-event-logs-recall-2
  concept: append-only-event-logs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to an event in a log when a consumer has read it?
  options:
  - text: It stays until its retention time is over
    correct: true
  - text: It is deleted as soon as all known consumers have read it
    note: A consumer that joins tomorrow may want it too. The log goes by age or size.
  - text: It is moved behind the newest event
    note: The order and the positions never change.
  reference_answer: So reading is free of side effects, and any consumer can go back.
  difficulty: 1
- key: append-only-event-logs-solve-1
  concept: append-only-event-logs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A consumer was switched off. It is now at offset 1,200, and the log ends at 4,200. When it runs, it handles
    500 events per second. Meanwhile, 200 new events arrive per second. After how many seconds has it caught up?
  answer: 10
  tolerance: 0
  unit: seconds
  reference_answer: It is 3,000 events behind and gains 500 - 200 = 300 per second. 3,000 ÷ 300 = 10.
  difficulty: 3
- key: append-only-event-logs-solve-2
  concept: append-only-event-logs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A Kafka topic has 4 partitions. Price changes are sent without a key, so they are spread over the partitions.
    Alder changes from 24 to 25 and then to 26. A consumer sometimes ends up with 25. What is the best repair?
  options:
  - text: Let the consumer wait 5 seconds before each change
    note: A change can be held up for longer than that. Waiting makes the error rarer and all prices late.
  - text: Send each change with the company as its key
    correct: true
  - text: Add more partitions, so that each one is less busy
    note: Then the changes to Alder are spread even more widely.
  reference_answer: Kafka keeps the order only within one partition. Events with the same key go to the same partition,
    so the changes to Alder stay in order.
  difficulty: 3
- key: append-only-event-logs-solve-3
  concept: append-only-event-logs
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes how a team adds a new fraud check to a running shop. The orders are in a log that
    keeps events for 30 days. Find the line that is wrong and fix it.
  lines:
  - The fraud check gets a consumer group of its own
  - It starts at the oldest event that is still in the log
  - The other services must stop while it reads the old orders
  - When it has caught up, it goes on with new orders
  wrong: 2
  fix: The other services go on reading at their own positions
  decoys:
  - The other services go back to the oldest event as well
  - The other services read more slowly, so that it can catch up
  replies:
  - piece: The other services go back to the oldest event as well
    note: Their positions are their own. They would do all their work a second time.
  - piece: The other services read more slowly, so that it can catch up
    note: They need not adapt. Whoever reads old events takes nothing away from them.
  reference_answer: New readers can be added without asking anybody. That is one of the main reasons for using a log
    between services.
  difficulty: 2
- key: append-only-event-logs-solve-4
  concept: append-only-event-logs
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team explains to a new colleague how the services of the shop share their events.
  typed: true
  accept:
  - - End
    - END
    - tail
    - Tail
    - TAIL
    - back
    - Back
    - BACK
    - bottom
    - Bottom
    - BOTTOM
    - last position
    - Last position
    - LAST POSITION
    - head
    - Head
    - HEAD
  - - Offset
    - OFFSET
    - consumer offset
    - Consumer offset
    - CONSUMER OFFSET
    - read position
    - Read position
    - READ POSITION
    - offsets
    - Offsets
    - OFFSETS
    - an offset
    - An offset
    - AN OFFSET
  - - Lag
    - LAG
    - consumer lag
    - Consumer lag
    - CONSUMER LAG
    - delay
    - Delay
    - DELAY
    - backlog
    - Backlog
    - BACKLOG
    - a lag
    - A lag
    - A LAG
  - - Retention
    - RETENTION
    - storage
    - Storage
    - STORAGE
    - keeping
    - Keeping
    - KEEPING
    - retaining
    - Retaining
    - RETAINING
    - storing
    - Storing
    - STORING
    - retained
    - Retained
    - RETAINED
  text: 'New events are only ever added at the {{end}} of the log.

    Each service remembers its own position, the {{offset}}.

    How far a service is behind the newest event is called its {{lag}}.

    An event is deleted when it is older than the {{retention}} time.'
  decoys:
  - start
  - key
  - reaction
  replies:
  - piece: start
    gap: 1
    note: If old positions moved, all bookmarks would be wrong.
  - piece: key
    gap: 2
    note: The key says which partition an event belongs to.
  - piece: reaction
    gap: 4
    note: The log does not wait for a reaction. It deletes by age.
  reference_answer: Other systems use the same ideas, sometimes under other names.
  difficulty: 2
- key: change-data-capture-recall-1
  concept: change-data-capture
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Where does log-based *change data capture* find the changes?
  options:
  - text: In the code of each application that writes to the database
    note: Then each new application could forget it. The log contains the changes of all of them.
  - text: In the log that the database writes for itself
    correct: true
  - text: In a comparison of the whole table every few minutes
    note: This exists too, but it is slow, and it misses whatever changed twice in between.
  reference_answer: PostgreSQL offers this under the name *logical decoding*. MySQL has the binlog.
  difficulty: 1
- key: change-data-capture-recall-2
  concept: change-data-capture
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does change data capture usually begin with a *snapshot* of the table?
  options:
  - text: The snapshot is faster to search than the table
    note: Nobody searches it. It is the starting state of the copy.
  - text: The database must be stopped before the log can be read
    note: Databases can show a consistent state while they go on working.
  - text: The log no longer has the whole history
    correct: true
  reference_answer: A row that was last changed three years ago is no longer in the log. Without a snapshot, it would
    never reach the copy.
  difficulty: 2
- key: change-data-capture-solve-1
  concept: change-data-capture
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: After a faulty release, the search index has wrong sectors for about 5% of the companies. The bug is fixed.
    The database is right. What is the safest way to repair the index?
  options:
  - text: Build a second index from the database and switch over when it is complete
    correct: true
  - text: Wait until each of the companies has been changed in the database once more, so that new events come
    note: Some companies may not change for years. Their sector would stay wrong until then.
  - text: Empty the index that is in use and fill it again from the start while the users keep searching
    note: Until it is full again, searches would miss companies.
  reference_answer: The index is derived data. Build the new one beside the old one, compare, switch, and delete the
    old one.
  difficulty: 3
- key: change-data-capture-solve-2
  concept: change-data-capture
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A capture service stores its position in the log every 10 seconds. It crashes 8 seconds after the last time.
    After the restart, it goes on from the stored position. What do the consumers see?
  options:
  - text: A gap of 8 seconds in the changes
    note: The service goes *back* to the stored position. Nothing after it is skipped.
  - text: Some changes a second time
    correct: true
  - text: All changes since the first day
    note: Only the part after the stored position is sent again.
  reference_answer: This is *at least once*. A consumer that writes "the price of lamp 7 is 35" can do it twice without
    harm. One that adds up amounts cannot.
  difficulty: 2
- key: change-data-capture-solve-3
  concept: change-data-capture
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team explains its search index in a design review. Find the claim that is wrong and fix it.
  lines:
  - The database is the system of record
  - The capture service reads the log of the database
  - A change is in the index as soon as the transaction commits
  - If the index is lost, it can be built again from the database
  wrong: 2
  fix: A change is in the index some time after the commit
  decoys:
  - A change is in the index some time before the commit
  - A change is in the index if the shop also writes it there
  replies:
  - piece: A change is in the index some time before the commit
    note: Then a change that is rolled back would be found by searches.
  - piece: A change is in the index if the shop also writes it there
    note: That would be a second way into the index. The two could contradict each other.
  reference_answer: The index is an asynchronous follower. It is behind, often by less than a second and after a fault
    by much more.
  difficulty: 2
- key: change-data-capture-solve-4
  concept: change-data-capture
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A capture service for PostgreSQL uses a *replication slot*. This tells the database to keep all log files
    that the service has not read yet. The service is switched off on Friday and forgotten. What is the danger?
  options:
  - text: The disk of the database fills up with old log files
    correct: true
  - text: The database forgets the changes that were made since Friday
    note: The changes are in the tables and in the log. The slot sees to it that they are kept.
  - text: The database stops all writes until the service is back again
    note: Writes go on. That is just why the kept log grows.
  reference_answer: A slot that nobody reads can fill the disk. Watch its size, and drop slots that
    are no longer in use.
  difficulty: 3
- key: log-compaction-recall-1
  concept: log-compaction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a *compacted* log promise for each key?
  options:
  - text: Exactly the first and the newest event are still there
    note: The first event has no special role. It goes when a newer one comes.
  - text: All events are still there, but stored in less space
    note: That would be compression. Compaction removes events.
  - text: At least the newest event is still there
    correct: true
  reference_answer: '"At least" matters: the cleaning runs in the background, so for a while, older events can be
    there as well.'
  difficulty: 1
- key: log-compaction-recall-2
  concept: log-compaction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *tombstone* in a compacted log?
  options:
  - text: An event that marks a key as deleted
    correct: true
  - text: The gap that is left when an old event is removed
    note: A gap holds nothing. A tombstone is a real event with a key and an empty value.
  - text: The last event before the log was cleaned
    note: Cleaning leaves no such mark in the log.
  reference_answer: Without it, the last value of a deleted key would stay in the log for ever, and each new copy
    would bring the key back to life.
  difficulty: 1
- key: log-compaction-solve-1
  concept: log-compaction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A compacted Kafka topic keeps tombstones for 24 hours. A copy of the table is built from this topic. The
    copy was already up to date on Monday. Then its service is off until Thursday. On Tuesday, company 8 is deleted.
    What can happen when the service goes on from its old position?
  options:
  - text: Company 8 is deleted twice in the copy
    note: A second deletion would do no harm. The risk is that none arrives.
  - text: Company 8 stays in the copy
    correct: true
  - text: All companies are missing from the copy
    note: The copy still has its state of Monday, and nothing has emptied it.
  reference_answer: The marker may have been cleaned away before the service saw it. After a longer break, build the
    copy again from an empty state.
  difficulty: 4
- key: log-compaction-solve-2
  concept: log-compaction
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which topics can be compacted by key, and which must keep every event?
  groups:
    Compact:
    - 'Key: customer. Value: the full current address'
    - 'Key: setting. Value: its current value'
    Keep every event:
    - 'Key: product. Value: how many pieces were sold just now'
    - 'Key: user. Value: a page that the user has opened'
  replies:
  - piece: 'Key: customer. Value: the full current address'
    note: Does somebody who delivers a parcel today need the old addresses?
  - piece: 'Key: setting. Value: its current value'
    note: Each event replaces the one before it completely.
  - piece: 'Key: product. Value: how many pieces were sold just now'
    note: The total needs each sale. The last one alone says little.
  - piece: 'Key: user. Value: a page that the user has opened'
    note: Each opened page is a fact of its own. None replaces the other.
  reference_answer: 'Ask: does the new event make the old one worthless? Only then may the old one go.'
  difficulty: 2
- key: log-compaction-solve-3
  concept: log-compaction
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team feeds a cache from a topic in which each event has the full current state of one product.
  typed: true
  accept:
  - - Newest
    - NEWEST
    - latest
    - Latest
    - LATEST
    - last
    - Last
    - LAST
    - most recent
    - Most recent
    - MOST RECENT
    - youngest
    - Youngest
    - YOUNGEST
    - final
    - Final
    - FINAL
  - - Current
    - CURRENT
    - latest
    - Latest
    - LATEST
    - newest
    - Newest
    - NEWEST
    - present
    - Present
    - PRESENT
    - full
    - Full
    - FULL
    - complete
    - Complete
    - COMPLETE
    - up-to-date
    - Up-to-date
    - UP-TO-DATE
    - up to date
    - Up to date
    - UP TO DATE
    - most recent
    - Most recent
    - MOST RECENT
    - last
    - Last
    - LAST
  - - Tombstone
    - TOMBSTONE
    - tomb stone
    - Tomb stone
    - TOMB STONE
    - delete marker
    - Delete marker
    - DELETE MARKER
    - deletion marker
    - Deletion marker
    - DELETION MARKER
    - null value
    - Null value
    - NULL VALUE
    - 'null'
    - 'Null'
    - 'NULL'
    - null message
    - Null message
    - NULL MESSAGE
    - tombstone event
    - Tombstone event
    - TOMBSTONE EVENT
    - marker
    - Marker
    - MARKER
    - a tombstone
    - A tombstone
    - A TOMBSTONE
  text: 'The topic is cleaned so that the {{newest}} event of each product is kept.

    So a new cache can read the topic from the beginning and gets the {{current}} state of every product, without
    a copy from the database.

    A deleted product is marked by a special event, a {{tombstone}}.'
  decoys:
  - oldest
  - former
  - snapshot
  replies:
  - piece: oldest
    gap: 1
    note: Then the cache would show the first price of each product.
  - piece: former
    gap: 2
    note: What does the last event of each product say about it?
  - piece: snapshot
    gap: 3
    note: That is a full copy at one moment. Here, it is a marker for a single key.
  reference_answer: 'A compacted topic is a log and a table at the same time: small enough to read in full, and always
    followed by the changes.'
  difficulty: 2
- key: log-compaction-solve-4
  concept: log-compaction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A topic holds the current price of each of 500 products. On average, each price changes 200 times a year.
    The topic has just been fully compacted, and no product was deleted. How many events does it hold?
  answer: 500
  tolerance: 0
  unit: events
  reference_answer: 'One event for each key: 500. Without compaction, it would grow by 500 × 200 = 100,000 events
    a year.'
  difficulty: 2
- key: change-data-capture-connect-2
  concept: change-data-capture
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: An event-sourced shop writes events such as "customer moved" as its system of record. Another shop changes
    rows in tables, and change data capture turns this into events. What do the events of the second shop usually
    lack?
  options:
  - text: The new values of the row
    note: Each event has the row as it is after the change.
  - text: The order of the changes
    note: The capture service passes them on in the order in which they were committed.
  - text: The reason for the change
    correct: true
  reference_answer: '"Address changed" can mean a move or a corrected typing error. Change data capture sees the row
    and not the intention. In return, the first shop had to be built around events from the start.'
  difficulty: 3
- key: log-compaction-connect-1
  concept: log-compaction
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A log-structured storage engine merges its segment files. A message broker compacts a topic by key. What
    is the same in both?
  options:
  - text: Of several values for a key, the newest is kept
    correct: true
  - text: The files are sorted by key after the work
    note: This is true for sorted segment files. A compacted topic stays in the order of its offsets.
  - text: Readers must wait until the work is finished
    note: Both work in the background, on copies, while others go on reading.
  reference_answer: 'Both use tombstones for deletions, too, and for the same reason: a deletion must be written down,
    or the old value comes back.'
  difficulty: 3
- key: append-only-event-logs-distinguish-1
  concept: append-only-event-logs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A topic has 6 partitions. The services `search` and `reports` each have a consumer group of their own.
    Within a group, each partition goes to exactly one member.
  text: '`search` has 3 members, so each gets {{2}} partitions.

    `reports` has 1 member, which reads {{6}} partitions.

    If `search` grows to 9 members, {{3}} of them have no work.'
  decoys:
  - '1'
  - '9'
  - '0'
  replies:
  - piece: '1'
    gap: 1
    note: 6 partitions are shared by 3 members.
  - piece: '0'
    gap: 3
    note: A partition is not split between members.
  reference_answer: Members of one group share the partitions. Different groups each read everything.
  difficulty: 3
- key: append-only-event-logs-transfer-1
  concept: append-only-event-logs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A topic of meter readings has 4 partitions, and 2,000 readings a second arrive, spread evenly. One machine
    handles 300 a second. The team runs 8 machines in one consumer group. By how many readings does the lag grow
    in one minute?
  answer: 48000
  tolerance: 0
  unit: readings
  reference_answer: 'Only 4 of the 8 machines get a partition: 1,200 a second. The lag grows by 800 a second, which
    is 48,000 a minute.'
  difficulty: 3
- key: change-data-capture-distinguish-1
  concept: change-data-capture
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A team compares two ways to follow a table. One asks every minute for the rows changed since the last
    question. The other is log-based change data capture. Which change does the first way never see?
  options:
  - text: A row that was added and is still there
    note: It exists and is new, so the question returns it.
  - text: A row that was deleted
    correct: true
  - text: A row that was changed once
    note: It exists and its change is new.
  reference_answer: A deleted row is no longer there to be asked for. The log of the database still records the
    deletion.
  difficulty: 3
- key: change-data-capture-transfer-1
  concept: change-data-capture
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A service copies product prices into a cache. After a crash, older events arrive again. `doc` holds the
    price and the log position `pos` it came from. Events at position 10 (price 40), 20 (price 35) and 10 again
    must leave 35. Fix the line.
  code: true
  lines:
  - 'def apply(doc, event):'
  - '    if event[''pos''] > 0:'
  - '        doc.update(event)'
  - '    return doc'
  wrong: 1
  fix: '    if event[''pos''] > doc[''pos'']:'
  decoys:
  - '    if event[''pos''] != doc[''pos'']:'
  - '    if event[''pos''] < doc[''pos'']:'
  replies:
  - piece: '    if event[''pos''] != doc[''pos'']:'
    note: The old event at position 10 differs from 20, so the price goes back to 40.
  - piece: '    if event[''pos''] < doc[''pos'']:'
    note: No newer event is ever applied to the cache.
  reference_answer: An event counts only if it comes from a later position than the one already applied.
  difficulty: 3
- key: log-compaction-distinguish-1
  concept: log-compaction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A topic holds prices. Key A was written once, on day 1, with 30. Key B was written on day 1 with 40 and
    on day 9 with 50. It is day 10, and each cleaning rule has done its work.
  text: 'With deletion after 7 days, A is {{gone}} and B shows {{50}}.

    With compaction, A shows {{30}} and the topic holds {{2}} events.'
  decoys:
  - '40'
  - '3'
  - '1'
  replies:
  - piece: '40'
    gap: 2
    note: The event with 40 is 9 days old.
  - piece: '3'
    gap: 4
    note: The first event of B has a newer one, so it is removed.
  - piece: '1'
    gap: 4
    note: A keeps its only event, however old it is.
  reference_answer: Deletion by age looks at how old an event is. Compaction looks at whether a newer event has
    the same key.
  difficulty: 3
- key: log-compaction-transfer-1
  concept: log-compaction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'An app builds its table of user settings from a compacted topic. An event is a pair of key and value.
    The value None is a tombstone, and 0 is a real setting. `load([(''a'', 5), (''b'', 7), (''c'', 0), (''b'', None)])`
    returns `{''a'': 5, ''c'': 0}`.'
  code: true
  text: "def load(events):\n    table = {}\n    for key, value in events:\n        if value {{is None}}:\n     \
    \       table.{{pop(key, None)}}\n        else:\n            table[key] = {{value}}\n    return table"
  decoys:
  - == 0
  - pop(value, None)
  - key
  replies:
  - piece: == 0
    gap: 1
    note: This removes c, which is set to 0, and keeps b with None.
  - piece: pop(value, None)
    gap: 2
    note: The value of a tombstone is None, so b stays.
  - piece: key
    gap: 3
    note: The table then maps each key to itself.
  reference_answer: A tombstone removes the key. Testing with `is None` keeps values such as 0.
  difficulty: 3
---

## One ledger, many readers {#append-only-event-logs}
<!-- locator: Idea 1 -->
<!-- concept: append-only-event-logs -->
<!-- level: beginner -->

A theatre changes its programme almost every day. A play starts later. Another one is cancelled.

The office writes every change into a ledger, one line below the other. Old lines are never touched. Each line has a number.

Several departments need to know the changes. The ticket desk looks into the ledger every hour. The printer comes once a week. Each department has its own **bookmark**. It shows which line comes next.

Nobody has to wait for anybody else. The printer can be ill for a week. After that, it goes on at its bookmark.

And when a line has been read, it stays. A new department can begin on the first page.

In a data system:

- The ledger is a **log**. New events are only added at the end.
- The number of a line is its **offset**.
- A department is a **consumer**, a program that reads the log.

<!-- level: intermediate -->

The ledger is now a topic in **Kafka**, a widely used log. It has events at the offsets 0 to 7.

- *Search* has the offset 6. It will read event 6 next.
- *Reports* has the offset 3. It is five events behind. This is its **lag**.
- *Fraud* is new and starts at 0.

A reader stores one number and nothing else. The log does not record who has read which event.

**Compare this with a queue.** There, each message goes to one worker and is deleted afterwards. That is good for sharing out tasks. In a log, every consumer sees every event.

**More than one partition.** A large topic is split into partitions. Each is a log with its own offsets. Kafka keeps the order only *within* a partition. Events with the same key, such as ALD, go to the same partition, so the changes to one company stay in order.

**Retention.** The log cannot grow for ever. A topic is set to keep events for some days, or up to some size. What is older is deleted, whether it has been read or not.

<!-- level: advanced -->

**Consumer groups.** Several machines can share the work of one consumer. Kafka gives each partition to exactly one member of the group. So with 4 partitions, at most 4 members have work. The number of partitions limits how far you can spread it.

**One slow event holds up the rest.** Within a partition, a consumer works through the events one after the other. If event 5 takes a minute, 6 and 7 wait. A queue that hands single messages to free workers does not have this problem. Newer versions of Kafka offer such queues too, as *share groups*. They give up the strict order in return.

**How many copies?** Each partition has a leader and followers, as in replicated logs. An event can be read when the followers that are in step have it.

**Changing the number of partitions** moves keys. Kafka chooses the partition from the hash of the key and the number of partitions. If you add some, new events of ALD may go to another partition than the old ones, and their order is no longer certain.


## The database writes its own ledger {#change-data-capture}
<!-- locator: Idea 2 -->
<!-- concept: change-data-capture -->
<!-- level: beginner -->

In the theatre office hangs the wall plan. It shows the programme as it is now. When something changes, the secretary changes the plan.

At first, the secretary also called the ticket desk, the printer and the web team. That went wrong. One day somebody forgot a call, and the printer made 500 posters with the wrong time.

Then somebody noticed: beside the wall plan lies a ledger. The office has always written each change in there before touching the plan, for its own safety.

So the departments now read *this* ledger. The secretary makes no more calls. What is on the plan is in the ledger, and what is in the ledger reaches everybody.

A database is such a wall plan. Beside its tables, it writes a log of all changes. A service that reads this log and passes the changes on does **change data capture**, CDC for short.

<!-- level: intermediate -->

The wall plan is the table *companies* in PostgreSQL. The ledger is its write-ahead log, the WAL. A search index should follow it.

1. A transaction changes the sector of company 7 from *timber* to *energy* and **commits**.
2. The capture service, for example Debezium, reads the change from the WAL.
3. It adds an **event** to a Kafka topic. The key is 7. The value has the new row, the kind of change (*u* for update) and the position in the WAL.
4. The index service reads the event and replaces document 7.
5. A search for *energy* now finds Alder.

Between 1 and 5, the index is **behind**, usually for a short moment.

**How does it begin?** The WAL holds only recent changes. So the service first takes a **snapshot**. It notes the position in the WAL, reads all rows as they were at that moment, and then follows the log from there.

**What if the index is wrong?** It is derived data. Build a second index from a new snapshot or from the topic, let it catch up, and switch the searches over.

<!-- level: advanced -->

**At least once.** After a crash, the service goes on from its last stored position and may send some changes again. The PostgreSQL manual says so too: a slot can return to an earlier position, and the client has to cope. Writing document 7 twice does no harm. An event with an old position can be recognised and skipped.

**The slot.** PostgreSQL keeps the WAL for as long as a *replication slot* needs it, even if nobody is connected. A forgotten slot fills the disk of the main database.

**Tables become an interface.** Other teams now depend on your column names. If you rename one, their service breaks. Many teams therefore publish a separate, stable form of the event.

**No reasons.** CDC sees rows, not intentions. It shows that a price fell, and not that it was a sale.

**Other ways.** Triggers can write each change to a second table. This works in almost any database but makes every write slower. Asking for "all rows changed since 10:00" is simple, but it does not see deleted rows.


## The last line for each play {#log-compaction}
<!-- locator: Idea 3 -->
<!-- concept: log-compaction -->
<!-- level: beginner -->

The theatre ledger has 900 lines by now. A new usher only wants to know when each play starts *today*. For that, 900 lines are far too many.

Hamlet was moved six times. Only the last line about Hamlet matters.

So the office makes a shorter ledger. For each play, it keeps the **last** line and drops the older ones. The lines keep their numbers and their order. Now there are 40 lines left for 40 plays.

Now take a play that was cancelled. Its last line says "cancelled". That line has to stay for a while. Otherwise, a reader who comes a day later would never hear of it and would still sell tickets.

For a log, this is **log compaction**. The play is the **key**. The line "cancelled" is a **tombstone**, as you know it from storage engines.

A compacted log can no longer tell you what happened. It tells you how things are now.

<!-- level: intermediate -->

The plays become companies. A topic holds their sectors:

| offset | key | value |
|---|---|---|
| 0 | ALD | timber |
| 1 | BIR | energy |
| 2 | ALD | energy |
| 3 | CED | retail |
| 4 | BIR | (empty) |
| 5 | ALD | retail |

Compaction keeps the last event of each key: 3, 4 and 5. The **offsets do not change**, and neither does the order. A reader that asks for offset 1 gets 3.

Event 4 has an empty value. It is the **tombstone** of BIR. In Kafka, it stays for another 24 hours by default and is then removed. After that, BIR is gone from the log.

**What is it good for?** A new search index can read this topic from offset 0. It gets the current state of every company, and then all further changes. No new snapshot of the database is needed.

**When is it wrong?** When an event is only a difference. From "+100", "-30", "+50", compaction would leave "+50", and the balance is lost.

<!-- level: advanced -->

**What Kafka promises.** A reader that starts at the beginning sees at least the last state of each key, in the order in which the events were written. "At least" is meant literally. Cleaning runs from time to time, and the newest part of the log is not cleaned, so readers must cope with several events for a key.

**The 24-hour trap.** A copy that is behind by more than the setting `delete.retention.ms` can miss a tombstone. Then a deleted company lives on in the copy, and no later event will correct it. After a long break, start again with an *empty* copy.

**Compacted or complete?** Kafka can be set to do both, compact and delete by age. Then old keys disappear although nobody deleted them. For a topic from which you want to rebuild a table, this is a mistake.

**Where the picture breaks down:** the clerk makes the short ledger in one evening, and then it is finished. A broker cleans part by part while others read and write. At no moment does it promise that each key occurs only once.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on streams, with logs, change data capture and log compaction.
- [Kafka design: log compaction](https://kafka.apache.org/41/design/design/#log-compaction): what a compacted topic guarantees, in the words of its makers.
- [Debezium connector for PostgreSQL](https://debezium.io/documentation/reference/stable/connectors/postgresql.html): snapshots, the events for insert, update and delete, and what happens after a crash.
- [The Log](https://www.linkedin.com/blog/engineering/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying) by Jay Kreps: why a simple log can keep many systems in step.
