---
slug: one-truth-many-views
title: One truth, many views
objectives:
- Draw how one system of record feeds several views
- Show how two writes from the same program drift apart, and prevent it
- Give every view a tested way back after a loss
concepts:
- composing-data-systems
- dual-write-problem
- view-recovery-paths
exercises:
- key: composing-data-systems-do-1
  concept: composing-data-systems
  kind: check
  dimension: comprehension
  format: choice
  prompt: A dairy writes each cheese into its production book. The labels in the shop are printed from the book, and
    the texts of the web page are copied from the labels. For cheese 218, the book says "sheep". The label and the
    web page both say "goat". What should be corrected?
  options:
  - text: The label and the web page, from the book
    correct: true
  - text: The book, since two papers out of three agree
    note: Copies have no vote. The web page only repeats the mistake of the label.
  - text: The label only, since the web page was not made from the book
    note: Its text came from the wrong label. It would go on saying "goat".
  reference_answer: If it is clear which record is the source, no argument is needed. A copy of a copy also takes
    over its mistakes, so it is better to make both from the book.
  difficulty: 1
- key: composing-data-systems-do-2
  concept: composing-data-systems
  kind: check
  dimension: application
  format: blanks
  prompt: A market data company keeps the closing prices in a PostgreSQL database. All changes flow through a log.
    A search index, a nightly report and a live dashboard read from it. At 16:30:00, the price of Alder is changed
    from 25 to 26. The dashboard is 1 second behind, the search index 5 seconds. The report is made at 2:00 the next
    morning.
  text: 'At 16:30:00, only the {{database}} has the price 26.

    At 16:30:03, the dashboard shows 26, and the search index shows {{25}}.

    At 18:00, the report still has the old price. It gets the new one at {{2:00}}.

    If two views disagree, the system of record is right.'
  decoys:
  - dashboard
  - '26'
  - '18:00'
  replies:
  - piece: dashboard
    gap: 1
    note: It reads from the log and is 1 second behind.
  - piece: '26'
    gap: 2
    note: The index is 5 seconds behind. Only 3 have passed.
  - piece: '18:00'
    gap: 3
    note: The report is made by a nightly job. Nothing happens to it before that.
  reference_answer: None of the views is broken. Each has its own delay, and the delay should be written down where
    users can see it.
  difficulty: 2
- key: composing-data-systems-do-3
  concept: composing-data-systems
  kind: check
  dimension: application
  format: sort
  prompt: A shop has a PostgreSQL database for orders and customers. Which of its other stores fits which need?
  groups:
    Search index:
    - Find all products with a word like "waterproof" in the text
    Data warehouse:
    - Compare the sales of three years by country
    - Find the products that are often bought together
    Cache in memory:
    - Show the same start page to 5,000 visitors per second
  replies:
  - piece: Find all products with a word like "waterproof" in the text
    note: Which store has a list of the places for each word?
  - piece: Compare the sales of three years by country
    note: This reads a few columns of millions of rows.
  - piece: Find the products that are often bought together
    note: This question goes through all orders. Nobody needs the answer within a millisecond.
  - piece: Show the same start page to 5,000 visitors per second
    note: The answer is always the same and has to come very fast.
  reference_answer: One database could do a little of everything. Special stores are worth it when one need has become
    too large, and each one costs work to keep in step.
  difficulty: 2
- key: composing-data-systems-do-4
  concept: composing-data-systems
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop with 300 orders a day uses one PostgreSQL database. A developer wants to add Kafka, a search index
    and a warehouse, "since large companies do it too". The database is fast enough for all questions. What do you
    advise?
  options:
  - text: Add all three now, since a later change would be impossible
    note: A log can be connected later. The tables stay as they are.
  - text: Stay with one database until a real need appears
    correct: true
  - text: Add only Kafka, since every system needs a log
    note: The database has a log inside. A second one is worth it when somebody else has to read it.
  reference_answer: Each further store must be run, watched and kept in step. One database that does everything well
    enough is simpler and always agrees with itself.
  difficulty: 2
- key: dual-write-problem-do-1
  concept: dual-write-problem
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A teacher keeps the marks in a notebook and also writes each one on a list at the door. On Friday, the
    teacher writes "Ben: 14" into the notebook. Then the bell rings, and the teacher runs off. What is the state on
    Monday?'
  options:
  - text: The notebook lacks the mark, and the list has it
    note: The notebook was first. The bell came between the two.
  - text: Both lack the mark, since the work was interrupted
    note: The first entry was finished. Being interrupted does not undo it.
  - text: The list at the door lacks the mark, and nobody knows
    correct: true
  reference_answer: Two places, two steps, and something in between. Nobody made a mistake that they could notice.
  difficulty: 1
- key: dual-write-problem-do-2
  concept: dual-write-problem
  kind: check
  dimension: application
  format: blanks
  prompt: 'Two programs change the price of Alder at nearly the same time. Program A wants 25, and program B wants
    26. Each writes to the database first and then to the search index. The steps happen in this order: A writes to
    the database, B writes to the database, B writes to the index, A writes to the index.'
  text: 'After the first two steps, the database has {{26}}.

    After the third step, the index has 26 as well.

    After the fourth step, the index has {{25}}.

    Nobody got an error message. The two stores will stay different until {{the next change}} of this price.'
  decoys:
  - '24'
  - a few seconds later
  - both
  replies:
  - piece: '24'
    gap: 1
    note: Both programs have written to the database by now. Who was the last?
  - piece: a few seconds later
    gap: 3
    note: This is not a delay. Both writes have arrived, and nothing more is on its way.
  - piece: both
    gap: 2
    note: A store has one price for Alder. The later write replaces the earlier one.
  - piece: '25'
    gap: 1
    note: This was the first write. B came after it.
  - piece: '26'
    gap: 2
    note: That was before the fourth step. A replaces it.
  reference_answer: Each store has a right order of its own, and the two orders differ. No single program did anything
    wrong.
  difficulty: 3
- key: dual-write-problem-do-3
  concept: dual-write-problem
  kind: check
  dimension: application
  format: blanks
  prompt: A service must save a new closing price and also tell other systems about it. It writes the message into
    a table `outbox` of the same database, in the same transaction. Another program reads this table and sends the
    messages. The price of Alder changes from 25 to 26. Fill the gaps in the SQL.
  text: 'BEGIN;

    UPDATE prices SET close = 26 WHERE ticker = ''ALD'';

    {{INSERT INTO}} outbox (ticker, close) VALUES (''ALD'', {{26}});

    {{COMMIT}};'
  decoys:
  - UPDATE
  - '25'
  - ROLLBACK
  code: true
  replies:
  - piece: UPDATE
    gap: 1
    note: The database reports a syntax error. And in meaning, too, each change needs a row of its own in the outbox.
  - piece: '25'
    gap: 2
    note: Then the table says 26, and the message tells everybody 25.
  - piece: ROLLBACK
    gap: 3
    note: This throws away both changes. The price stays at 25, and no message is sent.
  reference_answer: Both rows are saved together or not at all. This is the *transactional outbox*. The sending can
    happen later, and be repeated.
  difficulty: 3
- key: dual-write-problem-do-4
  concept: dual-write-problem
  kind: check
  dimension: comprehension
  format: choice
  prompt: A developer has two writes, to the database and to the search index. "If the second one fails, I simply
    repeat it until it works." What does this plan overlook?
  options:
  - text: The program itself can crash before it repeats the write
    correct: true
  - text: A repeated write to the index would create a second entry
    note: The entry has the number of the company as its key. A second write replaces it.
  - text: The database would take back its own write in the meantime
    note: Its transaction was committed. Nothing takes it back.
  reference_answer: After the crash, nobody remembers that a write is missing. The task must be stored somewhere safe,
    in the same transaction as the data. That is the outbox, or the log of the database.
  difficulty: 3
- key: view-recovery-paths-do-1
  concept: view-recovery-paths
  kind: check
  dimension: comprehension
  format: choice
  prompt: A dairy writes a monthly statement from its production book. To save space, somebody has torn the pages
    of last March out of the book and burned them. Now the statement for March gets lost, too. What can the dairy
    do?
  options:
  - text: Write the statement again from the pages of April
    note: Those pages describe other cheeses.
  - text: Write the statement again, since it is only a copy
    note: A copy can be made again only as long as there is something to copy from.
  - text: Nothing, since the source for March is gone
    correct: true
  reference_answer: '"We can always make it again" is true only while the source is kept. For data, this is the question
    of how long you store the log and the raw records.'
  difficulty: 1
- key: view-recovery-paths-do-2
  concept: view-recovery-paths
  kind: check
  dimension: application
  format: sort
  prompt: A market data company has a database of prices as its system of record. The changes are also kept in a log
    for 7 days. Which way back fits which loss?
  groups:
    Restore a backup:
    - The disk of the price database is destroyed
    Build again from the source:
    - The search index was deleted by mistake
    - The report of last Tuesday has wrong sums because of a bug
    Read the log again from a checkpoint:
    - The machine of the live dashboard was started anew
  replies:
  - piece: The disk of the price database is destroyed
    note: From which source could you build the source?
  - piece: The search index was deleted by mistake
    note: The log has only 7 days. Where are all companies?
  - piece: The report of last Tuesday has wrong sums because of a bug
    note: The prices of Tuesday are still right. A restored report would have the same bug.
  - piece: The machine of the live dashboard was started anew
    note: Only a few minutes are missing. What is the shortest way?
  reference_answer: Each kind of store has its own way back. Write it down beside each view, together with the time
    that it takes.
  difficulty: 3
- key: view-recovery-paths-do-3
  concept: view-recovery-paths
  kind: check
  dimension: application
  format: order
  prompt: The search index of a shop has wrong entries because of a bug. Customers use it all the time. Put the steps
    of the repair in order.
  items:
  - Fix the bug in the program that builds the index
  - Build a second index from the database
  - Let the second index follow the log until it has caught up
  - Compare samples and counts with the database
  - Point the searches at the second index
  - Delete the old index
  decoys:
  - Delete the old index and tell the customers to wait
  replies:
  - piece: Delete the old index and tell the customers to wait
    note: The old one has some wrong entries. No index at all would be worse.
  - piece: Build a second index from the database
    before: Fix the bug in the program that builds the index
    note: Then the new index would have the same wrong entries.
  - piece: Compare samples and counts with the database
    before: Let the second index follow the log until it has caught up
    note: Before that, every recent change would look like an error.
  - piece: Point the searches at the second index
    before: Compare samples and counts with the database
    note: If something is wrong, customers would find it before you do.
  - piece: Delete the old index
    before: Point the searches at the second index
    note: As long as customers use the old one, it is needed. And it is your way back if the new one fails.
  - piece: Let the second index follow the log until it has caught up
    before: Build a second index from the database
    note: It can only follow the changes when it has a starting state.
  reference_answer: At no moment did a customer see an empty page. Building beside, comparing and switching works
    for almost every view.
  difficulty: 3
- key: view-recovery-paths-do-4
  concept: view-recovery-paths
  kind: check
  dimension: comprehension
  format: choice
  prompt: Users of a search page can attach private notes to companies. The notes are stored only in the search index.
    All other data in the index comes from the database. A bug forces the team to build the index again. What is the
    difficulty?
  options:
  - text: The notes would be lost, since the index is their only place
    correct: true
  - text: None, since a search index is always derived data
    note: Not here. Which other store has the notes?
  - text: The notes would make the new index much slower to build
    note: They are a small part of the data. The question is where they should come from.
  reference_answer: The index has quietly become a system of record. Move the notes into the database first, and let
    the index follow.
  difficulty: 3
- key: composing-data-systems-recall-1
  concept: composing-data-systems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a system with one database and three views, what makes the database the *system of record*?
  options:
  - text: If the two disagree, the database is right by definition
    correct: true
  - text: It answers questions faster than any of the three views do
    note: Views are often faster. That is why they are built.
  - text: It is the one store that is never changed after the first write
    note: It is changed all the time. The changes start here.
  reference_answer: All changes enter the system at this place. The views only follow.
  difficulty: 1
- key: composing-data-systems-recall-2
  concept: composing-data-systems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean that views are *eventually consistent* with the database?
  options:
  - text: They always show the same state at the same moment
    note: That would need waiting at each write. Here, the views follow later.
  - text: They may differ for ever, as long as nobody complains
    note: A view that never catches up has a fault.
  - text: When no new changes come, they reach the same state
    correct: true
  reference_answer: '"Eventually" gives no time limit. So measure the delay and set an alarm for it.'
  difficulty: 2
- key: composing-data-systems-solve-1
  concept: composing-data-systems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A market data company adds a fourth view: alarms for users when a price passes a limit. The three existing
    views read from a log of price changes. What does the team have to change in the service that writes the prices?'
  options:
  - text: It must call the alarm service after each change
    note: Then the writer has to know every reader, and a slow alarm service holds up the prices.
  - text: Nothing, since the new view reads the same log
    correct: true
  - text: It must write each price to a second table for alarms
    note: The change is in the log already. A second table would be one more thing to keep in step.
  reference_answer: The writer does not know its readers. That is why such a system can grow without changes at its
    centre.
  difficulty: 2
- key: composing-data-systems-solve-2
  concept: composing-data-systems
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team describes the way of its data. Find the line that breaks the plan and fix it.
  lines:
  - Orders are written to the database
  - The change log carries each change to the search index
  - The support team corrects wrong entries directly in the search index
  - The nightly report is made from the database
  wrong: 2
  fix: The support team corrects wrong entries in the database
  decoys:
  - The support team corrects wrong entries in the nightly report
  - The support team corrects wrong entries in the index and tells the others
  replies:
  - piece: The support team corrects wrong entries in the nightly report
    note: The report is made anew each night. The correction would be gone the next morning.
  - piece: The support team corrects wrong entries in the index and tells the others
    note: The database still has the wrong value. The next change or rebuild brings it back.
  reference_answer: Data flows in one direction. A correction at the source reaches all views, and a correction in
    a view is lost sooner or later.
  difficulty: 2
- key: composing-data-systems-solve-3
  concept: composing-data-systems
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A shop has an order database. A search index and a dashboard are fed from it.
  typed: true
  accept:
  - - Record
    - RECORD
    - records
    - Records
    - RECORDS
    - truth
    - Truth
    - TRUTH
  - - Derived
    - DERIVED
    - copied
    - Copied
    - COPIED
    - secondary
    - Secondary
    - SECONDARY
    - a derived
    - A derived
    - A DERIVED
    - derivative
    - Derivative
    - DERIVATIVE
    - computed
    - Computed
    - COMPUTED
  - - Lag
    - LAG
    - delay
    - Delay
    - DELAY
    - latency
    - Latency
    - LATENCY
    - replication lag
    - Replication lag
    - REPLICATION LAG
    - the lag
    - The lag
    - THE LAG
    - staleness
    - Staleness
    - STALENESS
    - consumer lag
    - Consumer lag
    - CONSUMER LAG
  text: 'The database is the system of {{record}}.

    The index and the dashboard are {{derived}} data: they can be made again from the database.

    Changes reach them a little later. How far a view is behind is called its {{lag}}.'
  decoys:
  - backup
  - original
  - size
  replies:
  - piece: backup
    gap: 1
    note: A backup is a copy for emergencies. What do we call the source that counts?
  - piece: original
    gap: 2
    note: These two were made from something else.
  - piece: size
    gap: 3
    note: Here, it is about time.
  reference_answer: For each store, you should be able to say which of the two it is. If nobody can, there will be
    trouble at the first disagreement.
  difficulty: 2
- key: dual-write-problem-recall-1
  concept: dual-write-problem
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *dual write*?
  options:
  - text: A database writes each change to its log and to its table, for safety
    note: This happens inside one system, which can repair itself from its log.
  - text: A program writes the same change to two systems, one after the other
    correct: true
  - text: Two programs write to one system at the same time
    note: That is a concurrent write. Transactions can handle it.
  reference_answer: There is no transaction around the two writes. So one can fail alone, and two programs can overtake
    each other.
  difficulty: 1
- key: dual-write-problem-recall-2
  concept: dual-write-problem
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is stored in the *outbox table* of the transactional outbox pattern?
  options:
  - text: Messages that still have to be sent
    correct: true
  - text: Messages that have come in from other services
    note: That would be an inbox. It helps to recognise repeats.
  - text: Copies of the rows as a backup
    note: The table holds messages for others. After sending, they can be deleted.
  reference_answer: The rows are written in the same transaction as the data. A second program sends them on.
  difficulty: 1
- key: dual-write-problem-solve-1
  concept: dual-write-problem
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop saves each order in PostgreSQL and then sends an event to a broker. After some months, the warehouse
    has 12 orders fewer than the database. There were no error messages. What is the most likely reason?
  options:
  - text: The broker deletes a small part of all events
    note: Brokers keep what they have confirmed. Look first at events that never got there.
  - text: The database had saved 12 orders twice by mistake
    note: Then the database would be wrong. But the orders in it are real ones.
  - text: The program was stopped between the two steps
    correct: true
  reference_answer: Each new release stops the program for a moment. A few orders at a time fall into the gap. No
    one sees an error, because nobody is left to report it.
  difficulty: 3
- key: dual-write-problem-solve-2
  concept: dual-write-problem
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A shop replaces its dual write by an outbox. A customer places an order. Put the steps in order.
  items:
  - The service begins a transaction
  - It inserts the order, and with it a message into the outbox
  - The transaction commits
  - The relay program finds the message in the outbox
  - The relay sends the message to the broker
  - The relay marks the message as sent
  decoys:
  - The service sends the message to the broker itself
  replies:
  - piece: The service sends the message to the broker itself
    note: Then there are two writes again, without a common transaction.
  - piece: The relay marks the message as sent
    before: The relay sends the message to the broker
    note: 'If it crashed between the two, the message would be lost: marked and never sent.'
  - piece: The relay program finds the message in the outbox
    before: The transaction commits
    note: Before the commit, other programs cannot see the row.
  - piece: The transaction commits
    before: It inserts the order, and with it a message into the outbox
    note: After the commit, a new row would no longer belong to this transaction.
  reference_answer: If the relay crashes between sending and marking, it sends the message once more. So the readers
    must be able to handle repeats.
  difficulty: 3
- key: dual-write-problem-solve-3
  concept: dual-write-problem
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The database and the search index of a shop differ because two programs overtook each other. A developer
    proposes: "All programs write to the index first, and then to the database." Does this solve the problem?'
  options:
  - text: Yes, since the database has the last word in each case
    note: The index does not learn about this last word. It can still have the price of the other program.
  - text: No, the order between two programs is still open
    correct: true
  - text: Yes, since all of the programs use the same order now
    note: They did so before as well. Inside each program, the order was never the trouble.
  reference_answer: A single place must decide the order of all changes. Let everybody write to the database only,
    and let the index follow its log.
  difficulty: 3
- key: dual-write-problem-solve-4
  concept: dual-write-problem
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A service saves an order and must also tell the warehouse about it. A colleague explains the pattern that
    the team uses.
  typed: true
  accept:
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
    - transactions
    - Transactions
    - TRANSACTIONS
    - atomic transaction
    - Atomic transaction
    - ATOMIC TRANSACTION
    - local transaction
    - Local transaction
    - LOCAL TRANSACTION
  - - Outbox
    - OUTBOX
    - out box
    - Out box
    - OUT BOX
    - out-box
    - Out-box
    - OUT-BOX
    - outbox table
    - Outbox table
    - OUTBOX TABLE
    - transactional outbox
    - Transactional outbox
    - TRANSACTIONAL OUTBOX
    - message outbox
    - Message outbox
    - MESSAGE OUTBOX
  - - Twice
    - TWICE
    - two times
    - Two times
    - TWO TIMES
    - again
    - Again
    - AGAIN
    - more than once
    - More than once
    - MORE THAN ONCE
    - 2 times
    - 2 TIMES
    - a second time
    - A second time
    - A SECOND TIME
    - repeatedly
    - Repeatedly
    - REPEATEDLY
    - once more
    - Once more
    - ONCE MORE
    - multiple times
    - Multiple times
    - MULTIPLE TIMES
  text: 'Order and message are written to the same database in one {{transaction}}.

    The table for the messages is called the {{outbox}}.

    A second program sends the messages on. After a crash, it may send a message {{twice}}, so the warehouse checks
    the order number.'
  decoys:
  - inbox
  - file
  - never
  replies:
  - piece: inbox
    gap: 2
    note: This would be for messages that come in.
  - piece: file
    gap: 1
    note: What makes sure that two rows are saved together or not at all?
  - piece: never
    gap: 3
    note: The message stays in the table until it is marked as sent. So it cannot be forgotten.
  reference_answer: The pattern turns "one of the two may be missing" into "the message may come twice". The second
    problem is easy to solve.
  difficulty: 2
- key: view-recovery-paths-recall-1
  concept: view-recovery-paths
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What belongs to the *recovery path* of a view?
  options:
  - text: The names of all users who read the view every day
    note: Good to know in an emergency, but it does not bring the view back.
  - text: The source, the steps, and the time that they take
    correct: true
  - text: A daily backup of the view, even if it could be rebuilt
    note: A backup is one possible way. For derived data, it is often not needed.
  reference_answer: And it should have been tried. A path that nobody has walked is only a hope.
  difficulty: 1
- key: view-recovery-paths-recall-2
  concept: view-recovery-paths
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a system of record need a backup, even if it has three followers with the same data?
  options:
  - text: A wrong deletion reaches the followers at once
    correct: true
  - text: Followers are always too slow to be of any use
    note: They help if a machine fails. A mistake is another matter.
  - text: Followers store only a part of the rows
    note: A follower has all rows, but always in the newest state.
  reference_answer: Replication protects against broken machines. A backup lets you go back to the time before the
    mistake.
  difficulty: 2
- key: view-recovery-paths-solve-1
  concept: view-recovery-paths
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A search index has 60 million documents. A rebuild from the database handles 20,000 documents per second.
    How many minutes does the rebuild take, without the time for catching up?
  answer: 50
  tolerance: 0
  unit: minutes
  reference_answer: 60,000,000 ÷ 20,000 = 3,000 seconds, and 3,000 ÷ 60 = 50 minutes. Know this number before the
    day on which you need it.
  difficulty: 2
- key: view-recovery-paths-solve-2
  concept: view-recovery-paths
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A team wants to build a view again from its change log. The log keeps events for 7 days. The oldest company
    has not been changed for 3 years. What is the result if they read the log from its start?
  options:
  - text: All companies are there, but with old values
    note: What is in the log is recent. The trouble is what is *not* in it.
  - text: All companies are there, since each change is in the log
    note: Only the changes of 7 days are there. The rest has been deleted.
  - text: Companies without a recent change are missing
    correct: true
  reference_answer: 'Two ways out: begin with a snapshot of the database, or keep a compacted log, which has the last
    state of every key.'
  difficulty: 3
- key: view-recovery-paths-solve-3
  concept: view-recovery-paths
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team writes down how each part of its system comes back after a loss. Find the line that would not work
    and fix it.
  lines:
  - 'Price database: from the nightly backup and its archived log'
  - 'Search index: from a new snapshot of the price database'
  - 'Live dashboard: from its last checkpoint and the log'
  - 'Nightly report: from the search index'
  wrong: 3
  fix: 'Nightly report: from the price database'
  decoys:
  - 'Nightly report: from the live dashboard'
  - 'Nightly report: from last night''s report'
  replies:
  - piece: 'Nightly report: from the live dashboard'
    note: The dashboard shows the prices of now. The report is about a whole day.
  - piece: 'Nightly report: from last night''s report'
    note: That one is about another day.
  reference_answer: A view should be built from the source and not from another view that is itself behind or incomplete.
    Otherwise, errors are passed on.
  difficulty: 3
- key: view-recovery-paths-solve-4
  concept: view-recovery-paths
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team tests once a month whether it can bring back its data after a loss.
  typed: true
  accept:
  - - Backup
    - BACKUP
    - back-up
    - Back-up
    - BACK-UP
    - back up
    - Back up
    - BACK UP
    - backups
    - Backups
    - BACKUPS
    - a backup
    - A backup
    - A BACKUP
    - snapshot
    - Snapshot
    - SNAPSHOT
    - backup copy
    - Backup copy
    - BACKUP COPY
    - copy
    - Copy
    - COPY
  - - Rebuilt
    - REBUILT
    - built
    - Built
    - BUILT
    - recreated
    - Recreated
    - RECREATED
    - re-created
    - Re-created
    - RE-CREATED
    - regenerated
    - Regenerated
    - REGENERATED
    - remade
    - Remade
    - REMADE
    - made again
    - Made again
    - MADE AGAIN
    - built again
    - Built again
    - BUILT AGAIN
    - derived
    - Derived
    - DERIVED
    - recomputed
    - Recomputed
    - RECOMPUTED
    - created
    - Created
    - CREATED
    - computed
    - Computed
    - COMPUTED
    - generated
    - Generated
    - GENERATED
  - - Compares
    - COMPARES
    - checks
    - Checks
    - CHECKS
    - verifies
    - Verifies
    - VERIFIES
    - matches
    - Matches
    - MATCHES
    - reconciles
    - Reconciles
    - RECONCILES
    - tests
    - Tests
    - TESTS
    - counts
    - Counts
    - COUNTS
    - validates
    - Validates
    - VALIDATES
  text: 'The system of record comes back from a {{backup}}, since there is no other source for it.

    Each derived view is {{rebuilt}} from the system of record.

    Before users see the new view, the team {{compares}} its number of rows with the source.'
  decoys:
  - view
  - deleted
  - hides
  replies:
  - piece: view
    gap: 1
    note: Views are made from the system of record and often have only a part of it.
  - piece: deleted
    gap: 2
    note: What happens to the view after that?
  - piece: hides
    gap: 3
    note: How would you find out whether some rows are missing?
  reference_answer: The test also shows how long everything takes. That is often the most surprising result.
  difficulty: 2
- key: view-recovery-paths-solve-5
  concept: view-recovery-paths
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The database has 10,000 companies, and the search index has 9,997. The capture service reports no errors
    and no delay. What is the best next step?
  options:
  - text: Add the three companies to the index by hand
    note: The numbers agree again, and the fault goes on losing companies.
  - text: Find out why the three are missing
    correct: true
  - text: Wait until the index has caught up
    note: The delay is zero. Nothing more is on its way.
  reference_answer: A regular comparison finds what no error message shows. When the reason is fixed, build the index
    again.
  difficulty: 3
- key: composing-data-systems-connect-1
  concept: composing-data-systems
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: PostgreSQL keeps an index in step with its table. A company keeps an Elasticsearch index in step with the
    same table through a change log. What is the main difference for a reader?
  options:
  - text: The index inside the database is a system of record
    note: It is derived from the table too, and can be built again with one command.
  - text: The index outside the database cannot be built again
    note: It can, from a snapshot of the table and the log.
  - text: The index inside the database is never behind the table
    correct: true
  reference_answer: PostgreSQL changes the table and its index in the same transaction. With a separate system, you
    give this up and gain a store that is made for one job.
  difficulty: 4
- key: dual-write-problem-connect-2
  concept: dual-write-problem
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two-phase commit could write to a database and to a broker in one distributed transaction. Why do many teams
    use an outbox instead?
  options:
  - text: If the coordinator fails, two-phase commit can block both systems
    correct: true
  - text: Two-phase commit allows one system to commit while the other one aborts
    note: It was made to prevent just this. Its price lies elsewhere.
  - text: An outbox makes both systems show the change at the same moment
    note: With an outbox, the broker gets the message a little later.
  reference_answer: Both systems must also support the same protocol for it. The outbox needs only a normal
    transaction in one database and readers that can handle repeats.
  difficulty: 4
- key: composing-data-systems-distinguish-1
  concept: composing-data-systems
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A team sorts differences between the database and its views into normal lag and faults. The search index
    is usually 5 seconds behind, and the report is made at 2:00. Fix the wrong rule.
  lines:
  - 'Dashboard misses a change of 1 s ago: lag'
  - 'Report misses a change of 9:00 today: lag'
  - 'Index misses a company of last week: lag'
  - 'Index shows a price never stored: fault'
  wrong: 2
  fix: 'Index misses a company of last week: fault'
  decoys:
  - 'Index misses a company of last week: wait'
  - 'Index misses a company of last week: copy the index to the database'
  replies:
  - piece: 'Index misses a company of last week: wait'
    note: A week is far beyond 5 seconds. Waiting will not bring it.
  - piece: 'Index misses a company of last week: copy the index to the database'
    note: The database is the system of record, so repairs never go that way.
  reference_answer: Lag ends by itself within the known delay. A difference that is far older than that delay points
    to a fault.
  difficulty: 3
- key: composing-data-systems-transfer-1
  concept: composing-data-systems
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A page shows data from two views of the same change log. The dashboard has read to position 812, the search
    index to position 790. A user has just made the change at position 800 and wants both to show it.
  text: 'The page has to wait for {{the search index}}.

    It is {{10}} positions short of the change.

    At that moment it is {{22}} positions behind the dashboard.'
  decoys:
  - the dashboard
  - '12'
  - '790'
  replies:
  - piece: the dashboard
    gap: 1
    note: It has read to 812, past the change.
  - piece: '12'
    gap: 2
    note: 12 is how far the dashboard is past the change.
  - piece: '12'
    gap: 3
    note: 812 minus 790 is 22.
  reference_answer: Each view tells how far it has read. The reader waits for the one that has not reached the change.
  difficulty: 3
- key: dual-write-problem-distinguish-1
  concept: dual-write-problem
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A database and a search index show different prices for a lamp. Which causes will be put right without
    anybody doing anything, if no further change is made?
  groups:
    Goes away by itself:
    - The index reads the change log slowly
    - The indexing service is being restarted
    Stays:
    - The program died between its two writes
    - Two programs wrote in opposite orders
  replies:
  - piece: The index reads the change log slowly
    note: The change waits in the log and arrives.
  - piece: The indexing service is being restarted
    note: It goes on from its position in the log.
  - piece: The program died between its two writes
    note: Nobody knows that the second write is missing.
  - piece: Two programs wrote in opposite orders
    note: Both writes arrived. No further one is due.
  reference_answer: A delayed view still receives the change. A lost or overtaken write is never sent again.
  difficulty: 3
- key: dual-write-problem-transfer-1
  concept: dual-write-problem
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A bike rental saves each rental in its database. A message must then reach the service that opens the
    bike lock, even if the app crashes at any point. Which design makes sure of this?
  options:
  - text: Save the rental, then retry the send until done
    note: The retries end when the app crashes.
  - text: Save both in one transaction, then relay
    correct: true
  - text: Send the message first, then save the rental
    note: A crash in between opens a bike with no rental.
  reference_answer: The rental and the message are stored together or not at all. A relay can send the stored message
    after any crash.
  difficulty: 3
- key: view-recovery-paths-distinguish-1
  concept: view-recovery-paths
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A database has a follower that is up to date, a nightly backup with an archived log, and a search index made from it. Which
    way back fits each loss?
  groups:
    Switch to the follower:
    - The disk of the leader dies
    - The leader's power supply burns out
    Restore from the backup:
    - A script has deleted all old orders
    - A bug has overwritten all addresses
    Rebuild from the database:
    - The search index files are corrupt
    - The index was dropped by mistake
  replies:
  - piece: The disk of the leader dies
    note: The follower has the data.
  - piece: The leader's power supply burns out
    note: The data on the follower is up to date.
  - piece: A script has deleted all old orders
    note: The follower has deleted them too.
  - piece: A bug has overwritten all addresses
    note: The follower holds the same wrong values.
  - piece: The search index files are corrupt
    note: The index is derived data.
  - piece: The index was dropped by mistake
    note: The source still has everything.
  reference_answer: A follower repeats every change, mistakes included. A backup goes back in time. A derived view
    is built again from its source.
  difficulty: 3
- key: view-recovery-paths-transfer-1
  concept: view-recovery-paths
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A new view is built from a snapshot of 36 million rows at 20,000 rows per second. Meanwhile, 200 changes
    per second arrive in the log. Afterwards the view applies 2,000 changes per second while new ones keep arriving.
    How many seconds does it then need to catch up?
  answer: 200
  tolerance: 0
  unit: seconds
  reference_answer: 'The snapshot takes 1,800 seconds, so 360,000 changes wait. The backlog shrinks by 1,800 a second:
    200 seconds.'
  difficulty: 3
---

## One book, many papers {#composing-data-systems}
<!-- locator: Idea 1 -->
<!-- concept: composing-data-systems -->
<!-- level: beginner -->

A small dairy makes cheese. Each cheese gets a line in the production book: number, date, kind of milk.

Many other papers are written from this book. The shop prints labels. The driver gets a list for the day. The accountant gets a statement each month.

Everybody has the paper that suits them. The driver does not have to read a thick book, and the accountant does not need the kind of milk.

Sometimes two papers disagree. Then nobody argues. They look into the **book**. It is the source, and the others are copies of parts of it.

It is the same with data:

- The book is the **system of record**.
- The labels, the list and the statement are **views**, made for one purpose each. They are **derived data**.
- The arrows go in one direction, from the book to the papers. Nobody corrects a cheese on the list of the driver.

<!-- level: intermediate -->

The dairy becomes a market data company. The book is a PostgreSQL database with companies and closing prices. One store cannot do everything well, so there are three views.

| view | made for | fed by | behind by |
|---|---|---|---|
| search index | words and phrases | change log | 5 seconds |
| nightly report | sums over years | batch job | up to a day |
| live dashboard | prices of now | change log, stream | 1 second |

Follow one change. At 16:30:00, the price of Alder goes from 25 to 26 and is **committed** in the database. The log carries the change on. At 16:30:01, the dashboard has it. At 16:30:05, the search index has it. At 2:00, the report has it.

In between, the views disagree. This is no error, as long as two things are clear: which store is **right**, and how far each view may be **behind**.

A new view, such as price alarms, reads the same log. The service that writes the prices does not change.

<!-- level: advanced -->

**One big database, turned inside out.** Inside PostgreSQL, a table feeds its indexes. In a company, a database feeds a search engine and a warehouse. The roles are alike: a source, a log, and views that follow it. `CREATE INDEX CONCURRENTLY` in PostgreSQL even works like the start of a new search index: it reads the existing rows while writes go on, and then takes care of the changes that came in meanwhile.

**What is lost.** Inside one database, the index is changed in the same transaction. Between systems, there is a delay. A user can see the new price on the dashboard and the old one in the search.

**What is gained.** Each store fits its job, and a slow search engine does not hold up the prices.

**Order across views.** If a reader needs two views to match, let both show up to which log position they have read. Then the reader can wait until the slower one is far enough.

**When not to do it.** Every further store needs people who run it. If one database is fast enough, it is the better design.


## Two papers written by hand {#dual-write-problem}
<!-- locator: Idea 2 -->
<!-- concept: dual-write-problem -->
<!-- level: beginner -->

At first, the dairy did it differently. Whoever finished a cheese wrote it into the book *and* on the driver's list.

One evening, a worker wrote cheese 218 into the book. Then the milk boiled over. The worker ran to the stove and forgot the list. The driver left without the cheese. No one had noticed anything.

On another day, two workers were busy. The first one wrote "Cheese 219: 4 kilos" into the book. The second one weighed it again and corrected the book to 5 kilos. On the driver's list, they wrote in the other order: first 5, then 4. The book said 5, and the list said 4. Each of them had done everything right.

A program that writes the same change to two systems has the same problem. This is called a **dual write**.

The way out: write into *one* book only. The list is always made from the book.

<!-- level: intermediate -->

The two workers are now two programs, A and B. Each writes to the database, and then to the search index.

**Problem 1: a crash in between.** A writes the price 25 to the database and crashes. The index never hears of it.

**Problem 2: overtaking.**

1. A writes 25 to the database.
2. B writes 26 to the database. It now has 26.
3. B writes 26 to the index.
4. A writes 25 to the index. It now has **25**.

There is no error message. And unlike a delay, this does not go away by itself.

The cause is the same in both cases: no transaction covers the two systems, and nobody decides on *one* order.

**Two repairs:**

- **Change data capture.** The program writes only to the database. The index follows its log, and the log has one order.
- **Transactional outbox.** The program writes the data *and* a message to the same database, in one transaction. A second program, the relay, reads the table *outbox* and sends the messages.

<!-- level: advanced -->

**The outbox repeats.** The relay sends a message and then marks it as sent. If it crashes between the two, it sends the message again. So readers need to recognise repeats, for example by a message number. This is at least once, and not more.

**The order in the outbox.** Numbers from a sequence are given out *before* the commit. So message 8 can become visible while message 7 is still waiting for its commit. A relay that goes on with "all numbers above 8" then misses number 7. Reading the outbox through change data capture avoids this, because the log has the order of the commits.

**Can the receiver protect itself?** If each write carries the version from the database, the index can refuse older ones. Elasticsearch offers this as *external versioning*. It repairs the overtaking, but not the lost write.

**Two-phase commit** would cover both systems. Many of them do not support it, and a failed coordinator can block both.

**It hides everywhere.** Saving an order and sending an email is a dual write too.


## How do we get this paper back? {#view-recovery-paths}
<!-- locator: Idea 3 -->
<!-- concept: view-recovery-paths -->
<!-- level: beginner -->

A flood in the dairy. The production book is dry, since it was on the top shelf. All other papers are wet.

The team is calm. For each paper, a note hangs on the wall that says how to make it again:

- **Labels:** print from the book. One hour.
- **Driver's list:** copy the lines of today. Ten minutes.
- **Statement:** add up the month again. One day.

By the evening, almost everything is back.

And if the book had been wet? It cannot be made from the other papers. The driver's list knows nothing about the milk. So there is a copy of the book in another building.

One surprise remains. The driver had written the wishes of customers on the edge of the list: "Ring twice." These were nowhere else. They are lost.

For data systems, such a note is called a **recovery path**. Every view needs one, and so does the system of record.

<!-- level: intermediate -->

The notes on the wall become a table for the market data company.

| store | way back | time |
|---|---|---|
| price database | backup, then the archived log | 2 hours |
| search index | snapshot of the database, then the change log | 50 minutes |
| nightly report | run the batch job again | 20 minutes |
| live dashboard | last checkpoint, then the change log | 1 minute |

Only the first line needs a **backup**. The others are derived.

**Rebuild without a gap.** Do not empty a view that is in use:

1. Build a second one beside it.
2. Let it follow the log until it has caught up.
3. Compare: the number of rows, and some samples.
4. Switch the readers over. Keep the old one for some days.

**Check in normal times too.** If the database has 10,000 companies and the index 9,997, three were lost without any error message. A nightly comparison finds this.

**Look for notes on the edge.** Data that is stored only in a view is not derived. Move it to the source.

<!-- level: advanced -->

**Replication is no backup.** A wrong DELETE reaches all followers too, usually within moments. PostgreSQL can restore an older base backup and then replay its archived log up to a chosen moment, just before the mistake.

**Two numbers to agree on.** How much new data may be lost? How long may it take? They are called RPO and RTO, the recovery point and recovery time objectives. For derived views, the first is usually zero, because the source still has everything.

**The rebuild has to be possible.** It can fail when the log is too short, when the old code is gone, or when the source has only the newest state and the view shows history.

**A rebuild is also load.** Reading 60 million rows can slow down the main database. Read from a follower or limit the speed.

**Where the picture breaks down:** the dairy can close for a day and write its papers again in peace. In a data system, changes go on during the rebuild. The new view has to catch up with a source that does not stand still.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on combining data systems and on keeping derived data in step.
- [Pattern: transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html) by Chris Richardson: the problem, the solution and its drawbacks on one page.
- [Using logs to build a solid data infrastructure](https://martin.kleppmann.com/2015/05/27/logs-for-data-infrastructure.html) by Martin Kleppmann: dual writes, and why a log helps.
- [PostgreSQL: continuous archiving and point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html): the way back for a system of record.
