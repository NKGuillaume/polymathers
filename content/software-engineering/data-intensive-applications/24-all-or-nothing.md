---
slug: all-or-nothing
title: All or nothing
objectives:
- Trace what a transaction leaves behind after an error or a crash
- Say which ACID property covers a given failure
- Explain what a database has done when it answers "committed"
concepts:
- atomic-transactions
- acid-properties
- transaction-durability
exercises:
- key: atomic-transactions-do-1b
  concept: atomic-transactions
  kind: check
  dimension: comprehension
  format: choice
  prompt: Ana is to move from table 2 to table 5 at a dinner. A waiter crosses Ana's name off the list for table 2
    and is called away before writing it on the list for table 5. Nobody else knows about the move. What should a
    colleague do with the lists?
  options:
  - text: Write Ana's name on the list for table 2 again
    correct: true
  - text: Leave the lists, since the first step was done correctly
    note: The step is correct on its own. But now Ana is on no list and has no seat.
  - text: Write Ana's name on any list with a free chair
    note: Ana has a seat again, but nobody decided on this one. The plan said table 5.
  reference_answer: A half-done move is worse than none. With the old state back, the whole move can simply be made
    again.
  difficulty: 1
- key: atomic-transactions-do-2b
  concept: atomic-transactions
  kind: check
  dimension: application
  format: blanks
  prompt: Savings holds 300 dollars, and the current account holds 120. A transaction moves 50 dollars from savings
    to the current account. Finish the trace.
  text: 'The first write sets savings to {{250}}.

    At this moment, inside the transaction, both accounts together hold {{370}}.

    The machine crashes before the second write.

    After the restart, savings says {{300}}.

    The program has to {{start the transfer again}}.'
  decoys:
  - '420'
  - '170'
  - go on with the second write
  replies:
  - piece: '420'
    gap: 2
    note: That is the sum before and after a transfer. The second write is still missing.
  - piece: '170'
    gap: 1
    note: That is what the *current account* should hold in the end.
  - piece: '250'
    gap: 3
    note: This is the value of the unfinished transaction. Was it ever committed?
  - piece: '170'
    gap: 3
    note: The current account would get this value, and the second write never happened.
  - piece: go on with the second write
    gap: 4
    note: The first write has been undone. The second write alone would create 50 dollars out of nothing.
  reference_answer: Without a commit, the database puts back the old state. Nothing is half-done, so the whole transfer
    can simply run again.
  difficulty: 2
- key: atomic-transactions-do-3
  concept: atomic-transactions
  kind: check
  dimension: application
  format: blanks
  prompt: 'The table `accounts` has the rows `(''savings'', 500)` and `(''current'', 200)`. Move 100 dollars from
    savings to the current account, and make the result permanent.


    Two pieces in the bank are mistakes.'
  text: 'BEGIN;

    UPDATE accounts SET balance = {{balance - 100}} WHERE name = ''savings'';

    UPDATE accounts SET balance = {{balance + 100}} WHERE name = ''current'';

    {{COMMIT}};'
  decoys:
  - '100'
  - ROLLBACK
  code: true
  replies:
  - piece: '100'
    gap: 1
    note: This sets savings to 100 dollars, whatever was there before. 400 dollars should be left.
  - piece: '100'
    gap: 2
    note: This sets the current account to 100 dollars. Its 200 dollars are gone.
  - piece: balance + 100
    gap: 1
    note: Now savings grows to 600 dollars, although money should leave it.
  - piece: ROLLBACK
    gap: 3
    note: This undoes both writes. The accounts say 500 and 200 again.
  reference_answer: Each UPDATE changes one account. Nothing is permanent until COMMIT. If the program stops before
    it, both accounts keep their old values.
  difficulty: 3
- key: atomic-transactions-do-4
  concept: atomic-transactions
  kind: check
  dimension: comprehension
  format: choice
  prompt: A job loads the closing prices of 250 trading days into a table, all in one transaction. On day 240, one
    price is broken, and the transaction is rolled back. What is the best reason to use one transaction for each day?
  options:
  - text: Other programs would no longer see half a day of prices
    note: They do not see it now either. Until the commit, the new prices are hidden from them.
  - text: Short transactions are never rolled back by the database
    note: Any transaction can fail. The broken price on day 240 would still stop its day.
  - text: An error undoes one day, and each day is still complete
    correct: true
  reference_answer: Put into one transaction what must be true together. Here that is a day, not a year. More than
    that makes each error more expensive.
  difficulty: 3
- key: acid-properties-do-1
  concept: acid-properties
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop prints a receipt for a sale. Then the power fails, and after the restart the till knows nothing of
    the sale. Which habit would have prevented this?
  options:
  - text: Let only one cashier use the till at any one time
    note: This keeps cashiers from disturbing each other. There was only one sale here, and it was forgotten.
  - text: Refuse each sale with a price that is below zero
    note: This catches wrong entries. The sale was correct, and it was forgotten.
  - text: Store each sale safely before its receipt is printed
    correct: true
  reference_answer: Different accidents need different protection. ACID is a list of four promises, each against another
    kind of trouble.
  difficulty: 1
- key: acid-properties-do-2
  concept: acid-properties
  kind: check
  dimension: application
  format: blanks
  prompt: A shop sells lamps. Each line tells what went wrong and which property would have prevented it.
  text: 'An order is saved, the machine crashes, and the lamps are never taken off the stock: {{atomicity}} is missing.

    Lamps are moved between two stores. A count runs in the middle and misses 5 of them, although the move ends well:
    {{isolation}} is missing.

    A program sells 20 lamps in place of 2 and commits. The rule "at most 5 for each order" is a matter of {{consistency}}.

    The shop says "ordered", the power fails, and the order is gone: {{durability}} is missing.'
  decoys:
  - availability
  - speed
  replies:
  - piece: availability
    gap: 4
    note: The shop can be reached again. But an order that was confirmed is gone.
  - piece: availability
    gap: 1
    note: The shop was down for a moment, but the damage is the half-done order.
  - piece: speed
    gap: 2
    note: A faster count could still run in the middle.
  - piece: isolation
    gap: 1
    note: Nobody else was at work. The order itself stopped half-way.
  - piece: atomicity
    gap: 2
    note: The move was not left half-done. It went on and finished. Somebody only looked too early.
  - piece: durability
    gap: 3
    note: The wrong number was stored safely. That is the trouble.
  reference_answer: A is about half-done work, I about others at work at the same time, D about losing confirmed work.
    C is about your own rules, and the database knows only the rules that you tell it.
  difficulty: 3
- key: acid-properties-do-3
  concept: acid-properties
  kind: check
  dimension: application
  format: sort
  prompt: The C in ACID stands for rules that the data must keep. Some rules can be declared in the database, which
    then refuses each change that breaks them. Which ones?
  groups:
    The database can check it:
    - An account balance is never below 0
    - Each order number occurs only once
    - Each order belongs to a customer in the table
    Only the program or a person can know it:
    - The money goes to the account that Ana meant
    - The price is the one agreed on the telephone
  replies:
  - piece: An account balance is never below 0
    note: A CHECK rule on the column does this.
  - piece: Each order number occurs only once
    note: A UNIQUE rule does this.
  - piece: Each order belongs to a customer in the table
    note: A foreign key does this.
  - piece: The money goes to the account that Ana meant
    note: Every existing account looks fine to the database. Where would it learn what Ana meant?
  - piece: The price is the one agreed on the telephone
    note: The database sees a number. It did not hear the call.
  reference_answer: Declare each rule that can be declared. For the others, the database can only store faithfully
    what the program writes.
  difficulty: 2
- key: acid-properties-do-4
  concept: acid-properties
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two databases both say on their website that they are "ACID". You want to use one of them for bookings.
    What do you still have to find out?
  options:
  - text: How far each one keeps transactions apart by default
    correct: true
  - text: Whether each one can undo a transaction that failed
    note: That is atomicity, and the letters promise it in both.
  - text: Whether each one checks that a booking is really true
    note: No database can do that. It checks only the rules that you declare.
  reference_answer: Isolation comes in several levels, and the default is often not the strongest one. "ACID" does
    not tell you which level you get.
  difficulty: 3
- key: transaction-durability-do-1
  concept: transaction-durability
  kind: check
  dimension: comprehension
  format: choice
  prompt: A guest calls a restaurant and asks for a table on Friday. When may the waiter say "Your table is reserved"?
  options:
  - text: When the waiter has understood all of it
    note: If the waiter goes home ill, nobody else knows of the guest.
  - text: When it is in the reservation book
    correct: true
  - text: When the table has been laid on Friday
    note: That is certain too, but the guest wants an answer today.
  reference_answer: A confirmation is worth something if it no longer depends on the memory of one person. It need
    not wait until all the work is done.
  difficulty: 1
- key: transaction-durability-do-2
  concept: transaction-durability
  kind: check
  dimension: application
  format: blanks
  prompt: 'A database first writes each change to a log on disk. A transaction counts as committed when its commit
    record is in the log on disk. The shop has 10 lamps. For one order, the log is to receive three records:


    (1) lamps = 9, (2) save order 501, (3) commit'
  text: 'The machine crashes when records 1 and 2 are on disk, but not record 3.

    After the restart, the transaction counts as {{not committed}}, and the stock says {{10}} lamps.

    In a second run, record 3 is on disk as well. The machine crashes before the tables themselves are written to
    disk.

    After this restart, the stock says {{9}} lamps, and order 501 {{is there}}.'
  decoys:
  - committed
  - is missing
  replies:
  - piece: committed
    gap: 1
    note: Which record would show this? It never reached the disk.
  - piece: is missing
    gap: 4
    note: The commit record is on disk, so all changes of the transaction count.
  - piece: '9'
    gap: 2
    note: Record 1 is on disk. But a change without a commit does not count.
  - piece: '10'
    gap: 3
    note: The commit record is on disk this time.
  reference_answer: One record decides. Before it is on disk, the whole order is undone. After that, the whole order
    is restored from the log.
  difficulty: 3
- key: transaction-durability-do-3
  concept: transaction-durability
  kind: check
  dimension: application
  format: order
  prompt: A program commits a transaction. The database keeps a write-ahead log and writes the data files later, at
    a quiet moment. Put the events in order.
  items:
  - The program sends COMMIT
  - The database adds a commit record to the log in memory
  - The log is flushed to the disk
  - The program gets the answer "committed"
  - The changed pages are written to the data files
  decoys:
  - The program gets the answer "probably committed"
  replies:
  - piece: The program gets the answer "probably committed"
    note: A program could do nothing with such an answer. What could it tell the customer?
  - piece: The program gets the answer "committed"
    before: The log is flushed to the disk
    note: If the power fails between the two, the program has a promise that the database cannot keep.
  - piece: The changed pages are written to the data files
    before: The program gets the answer "committed"
    note: This works, but the program would wait for the slow part. The log on disk is already enough.
  reference_answer: The answer waits for one thing only, and that is the log on disk. The data files can be repaired
    from it.
  difficulty: 3
- key: transaction-durability-do-4
  concept: transaction-durability
  kind: check
  dimension: comprehension
  format: choice
  prompt: In PostgreSQL, the setting `synchronous_commit = off` lets the database answer "committed" before the log
    is on disk. This is faster. In a crash, the last few commits may be lost, but nothing is left half-done. Where
    is this a good trade?
  options:
  - text: Payments that are confirmed to customers
    note: A customer has a receipt, and after a crash the bank knows nothing of it.
  - text: Orders that the warehouse is told about at once
    note: The parcel would leave, and after a crash there may be no order for it.
  - text: Page views that are counted for a chart
    correct: true
  reference_answer: The question is what somebody has done because of your answer. A few missing page views hurt nobody.
  difficulty: 3
- key: atomic-transactions-recall-1
  concept: atomic-transactions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does atomicity mean here?
  options:
  - text: All of the writes happen or none
    correct: true
  - text: Each write is very small
    note: The word comes from "cannot be divided", not from size.
  - text: Only one user may write at a time
    note: Keeping users apart is isolation.
  reference_answer: It protects you from being left half-way.
  difficulty: 1
- key: atomic-transactions-recall-2b
  concept: atomic-transactions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a ROLLBACK do?
  options:
  - text: It undoes the last transaction that was committed
    note: What is committed stays. To reverse it, you need a new transaction.
  - text: It undoes the writes of the current transaction
    correct: true
  - text: It runs the current transaction again from the start
    note: It only cleans up. Trying again is the job of the program.
  reference_answer: After a rollback, the data looks as if the transaction had never begun.
  difficulty: 1
- key: atomic-transactions-apply-1
  concept: atomic-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An order is saved, and then a confirmation email is sent, all inside one transaction. The transaction rolls
    back at the end. What is the result?
  options:
  - text: An email about a missing order
    correct: true
  - text: Neither the order nor the email
    note: The database cannot call back an email.
  - text: An order without an email
    note: The order is what was rolled back.
  reference_answer: Record the email to be sent in the database, and send it after the commit.
  difficulty: 2
- key: atomic-transactions-solve-3
  concept: atomic-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This code moves money. Find the line that breaks "all or nothing", and fix it.
  lines:
  - Begin the transaction
  - Take 100 from account A
  - Commit, then begin a new transaction
  - Add 100 to account B
  - Commit
  wrong: 2
  fix: Check that account B exists
  decoys:
  - Wait for one second
  - Commit twice
  replies:
  - piece: Wait for one second
    note: Waiting is harmless, but it achieves nothing. What should be known before 100 is added to B?
  - piece: Commit twice
    note: The money has left account A for good at this point. A crash before the next line loses it.
  reference_answer: 'A commit in the middle makes the first half permanent. A crash after it loses 100. A check in
    the same place breaks nothing: if B is missing, everything can still be rolled back.'
  difficulty: 2
- key: atomic-transactions-solve-4
  concept: atomic-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A shop has 10 lamps. One transaction saves order 501, sets the stock to 9 and then tries to save the payment.
    The payment is refused with an error, and the program sends ROLLBACK.
  typed: true
  accept:
  - - ten
    - Ten
    - TEN
  - - none
    - None
    - NONE
    - no rows
    - No rows
    - NO ROWS
    - zero
    - Zero
    - ZERO
  - - Atomicity
    - ATOMICITY
    - atomic
    - Atomic
    - ATOMIC
    - atomicness
    - Atomicness
    - ATOMICNESS
    - the atomicity
    - The atomicity
    - THE ATOMICITY
    - A
    - a
    - all or nothing
    - All or nothing
    - ALL OR NOTHING
    - atomic commit
    - Atomic commit
    - ATOMIC COMMIT
  text: 'The stock table now says {{10}}.

    The number of rows saved for order 501 is {{0}}.

    The property that guarantees this is called {{atomicity}}.'
  decoys:
  - '9'
  - '1'
  - durability
  replies:
  - piece: '9'
    gap: 1
    note: This was the value inside the transaction. It has been undone.
  - piece: '1'
    gap: 2
    note: The order was written by the same transaction as the payment.
  - piece: durability
    gap: 3
    note: That property is about data that *was* committed.
  reference_answer: The order and the stock had no error of their own. They are undone all the same, because they
    belong to the same transaction.
  difficulty: 2
- key: acid-properties-recall-1
  concept: acid-properties
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which trouble does isolation deal with?
  options:
  - text: Transactions that stop half-way through
    note: That is a matter of atomicity.
  - text: Transactions that run at the same time
    correct: true
  - text: Transactions that are forgotten in a crash
    note: That is a matter of durability.
  reference_answer: Isolation controls what overlapping transactions may notice of each other.
  difficulty: 1
- key: acid-properties-recall-2
  concept: acid-properties
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which letter of ACID depends most on rules that you write down yourself?
  options:
  - text: C, for consistency
    correct: true
  - text: A, for atomicity
    note: The database can undo a transaction without knowing what your data means.
  - text: D, for durability
    note: Storing something safely needs no knowledge of your rules.
  reference_answer: The database checks the rules that you declare. It cannot guess the others.
  difficulty: 1
- key: acid-properties-solve-1
  concept: acid-properties
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: In a bank, transfers must not change the sum of all accounts. The sum is 900 dollars. A program takes 100
    dollars from Ana, adds 90 to Ben by mistake, and commits. No rule has been declared in the database, and there
    is no crash.
  typed: true
  accept:
  - []
  - - Atomicity
    - ATOMICITY
    - A
    - a
    - atomic
    - Atomic
    - ATOMIC
    - the atomicity
    - The atomicity
    - THE ATOMICITY
    - all or nothing
    - All or nothing
    - ALL OR NOTHING
  - - Consistency
    - CONSISTENCY
    - C
    - c
    - consistent
    - Consistent
    - CONSISTENT
    - the consistency
    - The consistency
    - THE CONSISTENCY
  text: 'The sum of all accounts is now {{890}}.

    All writes of the transaction took effect together, so {{atomicity}} was kept.

    The property that was broken is {{consistency}}.'
  decoys:
  - '900'
  - isolation
  - durability
  replies:
  - piece: '900'
    gap: 1
    note: 100 dollars left Ana's account. How many arrived?
  - piece: isolation
    gap: 3
    note: No other transaction was running.
  - piece: durability
    gap: 3
    note: The wrong result is stored safely.
  - piece: atomicity
    gap: 3
    note: Both writes took effect. Neither is missing.
  reference_answer: A transaction can be complete, separate and safe on disk, and still wrong. The database did what
    the program told it to do.
  difficulty: 3
- key: acid-properties-solve-2
  concept: acid-properties
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which property does each promise describe?
  groups:
    Atomicity:
    - If the third of five writes fails, the first two are undone
    - An order is never saved without its items after an error
    Isolation:
    - A running report does not notice a transfer in progress
    Durability:
    - A confirmed booking is still there after a power cut
    - The answer "saved" is not sent before the data is on disk
  replies:
  - piece: If the third of five writes fails, the first two are undone
    note: This is about work that stops half-way.
  - piece: An order is never saved without its items after an error
    note: The order and its items must appear together or not at all.
  - piece: A running report does not notice a transfer in progress
    note: Two things happen at the same time here.
  - piece: A confirmed booking is still there after a power cut
    note: The booking was complete. The question is whether it survives.
  - piece: The answer "saved" is not sent before the data is on disk
    note: This is about what a confirmation is worth.
  reference_answer: Ask what threatens the data. An error half-way calls for A, somebody else at work for I, and a
    loss after the confirmation for D.
  difficulty: 2
- key: acid-properties-solve-3
  concept: acid-properties
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program saves an order with 2 items in one transaction. While it runs, a page shows the order with 1 item.
    One second later, the page shows both items. There was no error and no crash. Which property was missing?
  options:
  - text: Atomicity, since the order was only half there
    note: In the end, all of the order was there. Atomicity is about what remains after an error.
  - text: Durability, since an item was gone for a while
    note: The second item was not lost. It had not been committed yet.
  - text: Isolation, since the page saw unfinished work
    correct: true
  reference_answer: 'Atomicity asks: does the whole transaction take effect or nothing? Isolation asks: what do others
    see while it runs? Many people mix these up.'
  difficulty: 3
- key: transaction-durability-recall-1
  concept: transaction-durability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A database with full durability answers "committed". What has happened just before?
  options:
  - text: Its log of the changes was flushed to the disk
    correct: true
  - text: All changed tables were written to the disk
    note: That comes later. Until then, the log is enough to repair them.
  - text: Its changes were placed in the memory of the server
    note: Memory is empty after a power cut.
  reference_answer: The log is short and written in one piece. So waiting for it is much cheaper than waiting for
    all changed pages.
  difficulty: 2
- key: transaction-durability-recall-2
  concept: transaction-durability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A database on one machine has answered "committed" and has flushed its log to its only disk. Which event
    can still destroy the data?
  options:
  - text: The power fails one second later
    note: The log is on the disk, and a disk keeps its data without power.
  - text: The disk itself is destroyed
    correct: true
  - text: The database program crashes
    note: It starts again and reads its log.
  reference_answer: Durability on one disk is as good as that disk. Copies on other machines and backups cover the
    rest.
  difficulty: 2
- key: transaction-durability-solve-1
  concept: transaction-durability
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A disk needs 4 milliseconds to flush a log. A database handles one transaction after another, and each one
    waits for a flush of its own. How many transactions can it commit in one second at most?
  answer: 250
  tolerance: 0
  unit: transactions
  reference_answer: '1,000 ÷ 4 = 250. Databases get past this limit by *group commit*: transactions that arrive together
    share one flush. With 20 in each flush, the same disk allows 5,000.'
  difficulty: 3
- key: transaction-durability-solve-2
  concept: transaction-durability
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer writes down how a database should commit, so that a confirmed transaction survives a power cut.
    One line breaks this promise. Find it and fix it.
  lines:
  - Each change is written to the log
  - A commit adds a commit record to the log
  - The answer is sent when the record is in memory
  - The data files are written later
  - After a crash, the log is read again
  wrong: 2
  fix: The answer is sent when the record is on disk
  decoys:
  - The answer is sent when the program asks for it
  - The answer is sent one second after the record
  replies:
  - piece: The answer is sent when the program asks for it
    note: The program asks at once, and then nothing may be on disk yet.
  - piece: The answer is sent one second after the record
    note: Usually the log is on disk by then, but nobody has checked. A promise needs more than "usually".
  reference_answer: Everything else may happen later. Only the flush of the log has to come before the answer.
  difficulty: 3
- key: transaction-durability-solve-3
  concept: transaction-durability
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A PostgreSQL server runs with `synchronous_commit = off`, so it answers before the log is on disk. It has
    answered "committed" for the transactions 81, 82 and 83. The log on disk reaches as far as the end of 82. Now
    the power fails.
  typed: true
  accept:
  - []
  - - two
    - Two
    - TWO
  - - none
    - None
    - NONE
    - 'no'
    - 'No'
    - 'NO'
    - zero
    - Zero
    - ZERO
  - - Durability
    - DURABILITY
    - D
    - d
    - durable
    - Durable
    - DURABLE
    - the durability
    - The durability
    - THE DURABILITY
  text: 'After the restart, transaction {{83}} is missing.

    Of the three confirmed transactions, {{2}} are still there.

    Transactions that are left half-done: {{0}}.

    The property that was given up for speed is {{durability}}.'
  decoys:
  - '81'
  - '1'
  - atomicity
  replies:
  - piece: '81'
    gap: 1
    note: Its records are at the beginning of the log, and that part is on disk.
  - piece: '1'
    gap: 2
    note: The log on disk covers everything up to the end of 82.
  - piece: '1'
    gap: 3
    note: A transaction without its commit record on disk is undone completely.
  - piece: atomicity
    gap: 4
    note: No transaction is half-done. One is missing altogether.
  reference_answer: The setting risks the last commits, but not the order in the database. That is why it can be an
    honest choice for data that you can afford to lose.
  difficulty: 3
- key: atomic-transactions-connect-1
  concept: atomic-transactions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: One transaction inserts an order and three items into different pages on disk. Pages are written one by
    one. How can a crash between two pages still leave "all or nothing"?
  options:
  - text: One commit record in the log decides for all pages
    correct: true
  - text: The disk writes all four pages in one single step
    note: A disk cannot do that for pages in different places.
  - text: The database keeps the pages in memory for good
    note: Then nothing would survive the crash at all.
  reference_answer: The write-ahead log turns many writes into one decision. If the commit record is there, all changes
    are restored from the log. If not, none of them counts.
  difficulty: 3
- key: transaction-durability-connect-2
  concept: transaction-durability
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A leader flushes its log to disk and answers "committed". Its follower receives changes a little later.
    The leader's machine burns down before the last change is sent, and the follower takes over. What is true of the
    last transaction?
  options:
  - text: It is safe, since a committed transaction cannot be lost
    note: The commit was safe on the leader's disk, and this disk no longer exists.
  - text: It is half there, since the follower has the rest
    note: A follower applies a transaction only if it has received its commit.
  - text: It was durable on one machine and is lost
    correct: true
  reference_answer: How durable a commit is depends on what the leader waits for. If it waits for a follower too,
    the loss of one machine is covered, and each commit takes longer.
  difficulty: 4
- key: atomic-transactions-distinguish-1
  concept: atomic-transactions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A script runs two UPDATE statements without BEGIN, on a database that commits each statement by itself. The
    first changes 1,000 rows. The second touches 1,000 rows, and at row 600 it breaks a rule. What is left?
  options:
  - text: All of the first update, none of the second
    correct: true
  - text: All of the first, and 599 rows of the second
    note: One statement is itself all or nothing.
  - text: Neither update, since the script has failed
    note: The first one was committed as soon as it ended.
  reference_answer: Each statement is atomic on its own. Only a transaction around both would undo the first one too.
  difficulty: 3
- key: atomic-transactions-transfer-1
  concept: atomic-transactions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A job imports 1,000 rows, with one transaction for every 100 rows in order. Row 537 is broken. The job rolls
    back that transaction and stops. How many rows are in the table afterwards?
  answer: 500
  tolerance: 0
  unit: rows
  reference_answer: Five transactions of 100 rows had committed. The sixth, rows 501 to 600, is undone as a whole.
  difficulty: 3
- key: acid-properties-distinguish-1
  concept: acid-properties
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The word consistency has two common meanings. Which lines are about the C in ACID, and which about copies that
    agree?
  groups:
    The C in ACID:
    - A balance may never go below 0
    - Each order names a customer that exists
    Copies agreeing:
    - A follower still shows yesterday's price
    - Two copies hold version 8, one holds version 7
  replies:
  - piece: A balance may never go below 0
    note: A rule about the data itself. One machine is enough to break it.
  - piece: Each order names a customer that exists
    note: A rule between two tables, not between two copies.
  - piece: A follower still shows yesterday's price
    note: No rule is broken. One copy is behind.
  - piece: Two copies hold version 8, one holds version 7
    note: This is about copies of the same record.
  reference_answer: The C in ACID is about rules that the data must keep, even on one machine. In talk about replication
    it means that copies show the same.
  difficulty: 3
- key: acid-properties-transfer-1
  concept: acid-properties
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'A cinema table says how many seats are free. Booking takes 1 off. One seat is left and two bookings arrive:
    the first must pass and the second must be refused. Find the line and fix it.'
  code: true
  lines:
  - CREATE TABLE shows (
  - '  id INTEGER PRIMARY KEY,'
  - '  free INTEGER'
  - );
  wrong: 2
  fix: '  free INTEGER CHECK (free >= 0)'
  decoys:
  - '  free INTEGER CHECK (free > 0)'
  - '  free INTEGER CHECK (free <= 200)'
  replies:
  - piece: '  free INTEGER CHECK (free > 0)'
    note: Selling the last seat would leave 0, so the first booking is refused.
  - piece: '  free INTEGER CHECK (free <= 200)'
    note: Going from 0 to -1 is still allowed, so both bookings pass.
  reference_answer: The database keeps only rules that are declared. With `>= 0`, the last seat can be sold and nothing
    beyond it.
  difficulty: 3
- key: transaction-durability-distinguish-1
  concept: transaction-durability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A single database flushes its log to disk before it answers "committed", and the disk reports honestly. Which
    events does this alone protect a committed change from?
  groups:
    Protected:
    - The power fails
    - The database program is killed
    Not protected:
    - The disk is crushed
    - Someone commits a wrong DELETE
  replies:
  - piece: The power fails
    note: The log is on disk and is read at the restart.
  - piece: The database program is killed
    note: What was flushed does not depend on the program.
  - piece: The disk is crushed
    note: The log was only there.
  - piece: Someone commits a wrong DELETE
    note: The deletion is made durable as faithfully as any change.
  reference_answer: Durability covers a crash and a restart. A lost disk needs another copy, and a committed mistake needs
    an older one.
  difficulty: 3
- key: transaction-durability-transfer-1
  concept: transaction-durability
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A factory database records sensor events, each in its own transaction. A flush of the log takes 5 ms, and flushes
    run one after another. With group commit, one flush can carry up to 40 waiting commits. How many commits per second
    are possible at most?
  answer: 8000
  tolerance: 0
  unit: commits per second
  reference_answer: '1,000 ÷ 5 = 200 flushes per second, each with up to 40 commits: 8,000.'
  difficulty: 3
---

## The clerk who was called away {#atomic-transactions}
<!-- locator: Idea 1 -->
<!-- concept: atomic-transactions -->
<!-- level: beginner -->

A clerk keeps an account book. Ana sends 100 dollars to Ben.

The clerk takes 100 off Ana's page. Then the telephone rings, and the clerk has to leave. Ben's page was never changed.

Where are the 100 dollars now? Nowhere. Ana has lost them, and Ben has not got them.

A good office has a rule. A transfer is done completely, or the book goes back to how it was before.

In a database, this rule is called a **transaction**. You tell the database which steps belong together:

- **BEGIN** opens the transaction.
- **COMMIT** says that all is done and must stay.
- **ROLLBACK** says to forget all steps since the beginning.

If the machine crashes before the commit, the database does the rollback itself. Then the program can start again from a clean state.

<!-- level: intermediate -->

The clerk's rule, traced in a database. Savings holds 500 dollars, the current account 200.

1. `BEGIN`
2. Savings becomes 400. Only this transaction sees it. The sum is now 600.
3. The current account becomes 300. The sum is 700 again.
4. `COMMIT`. From now on, others see 400 and 300.

A crash, an error or a `ROLLBACK` at any point before step 4 leads back to 500 and 200. There is no state in between that could remain. This property is **atomicity**, from the Greek for "cannot be cut".

What do you gain? Without it, a program that gets an error would have to find out how far it had come and tidy up. With it, there are two cases only. The transaction is committed, or nothing has happened.

How does the database do it? It keeps enough information in its log to undo or ignore changes that were never committed.

<!-- level: advanced -->

**A failed statement.** In PostgreSQL, an error inside a transaction block puts the whole block into an aborted state. Further commands are refused until you roll back. A `SAVEPOINT` lets you go back to a point within the transaction. Other databases may undo only the failed statement, and then your program must decide what to do.

**One statement is a transaction too.** Without `BEGIN`, PostgreSQL wraps each statement into a transaction of its own. An update of 1,000 rows changes all of them or none.

**Size.** A long transaction holds its locks for a long time, and an error at the end throws away much work. Put into it what must be true together, and nothing else. Never wait for a person inside a transaction.

**The limit.** Atomicity ends at the edge of the database. An email, a call to another service or a printed receipt cannot be rolled back. Write down in the same transaction what has to be done, and do it after the commit.


## Four promises {#acid-properties}
<!-- locator: Idea 2 -->
<!-- concept: acid-properties -->
<!-- level: beginner -->

Four different things can go wrong while the clerk works on the account book:

- The clerk is called away in the middle. The transfer stays half-done.
- Two clerks work on the same page and disturb each other.
- The clerk makes a wrong entry, 10 in place of 100.
- The book is finished, the customer has a receipt, and then the book burns.

Each accident needs another protection. For databases, the four promises have the names **atomicity**, **consistency**, **isolation** and **durability**. Together they are called **ACID**.

- **Atomicity**: nothing stays half-done.
- **Consistency**: the entries follow your rules.
- **Isolation**: those who work at the same time do not disturb each other.
- **Durability**: what has been confirmed is not lost.

When something goes wrong with your data, ask which of the four accidents it was. Then you know where to look.

<!-- level: intermediate -->

The four accidents of the clerk, with the transfer of 100 dollars from 500 and 200:

- **Atomicity.** A crash after the first write would leave 400 and 200. The database goes back to 500 and 200.
- **Isolation.** A report that adds up the accounts in the middle would get 600. With good isolation, it gets 700.
- **Durability.** "Done" has been answered, then the power fails. After the restart, it must say 400 and 300.
- **Consistency.** The sum must stay 700, and no balance may be below 0.

The last one is different. The database cannot invent your rules. You can declare some of them:

- `CHECK (balance >= 0)`
- `UNIQUE` for an order number
- a foreign key from the order to its customer

Then each transaction that breaks one is refused. But if your program adds 10 in place of 100, and no rule forbids it, the database stores the mistake with great care.

<!-- level: advanced -->

**The letters are not equally strong.** Atomicity and durability mean much the same in most relational databases. Isolation does not. It comes in levels. PostgreSQL, Oracle and SQL Server start with *read committed*, and MySQL with its InnoDB engine starts with *repeatable read*. The next lessons show what these levels allow. So "ACID" on a website tells you little until you know the level.

**C was always a loose fit.** It describes the data, while the other three describe what the database does. Do not confuse it with "consistency" in talk about replicas. There, it is about copies that agree.

**What declared rules cannot say.** In PostgreSQL, a `CHECK` rule may look only at the row that is being changed. "At least one doctor is on call" concerns several rows. Such rules need more care, as you will see.

**Where the picture breaks down:** a clerk who finds a strange entry stops and thinks. A database never doubts an entry that breaks no declared rule.


## What "done" is worth {#transaction-durability}
<!-- locator: Idea 3 -->
<!-- concept: transaction-durability -->
<!-- level: beginner -->

A customer calls and orders a lamp. You say: "Your order is booked." What must be true at this moment?

If the order is only in your head, the promise is weak. Somebody distracts you, and the order is gone.

If it is on a slip in the order book, the promise is good. Anybody can look it up later.

You need not have packed the lamp yet. The note is enough.

A database works the same way:

- Your head is the **memory** of the machine. It is quick, and it is empty after a power cut.
- The order book is the **log on disk**.
- Packing the lamp is the change in the tables, which can wait.

So the database writes to its log, waits until the disk has it, and only then says "committed". This promise is called **durability**.

<!-- level: intermediate -->

The note in the order book is the **commit record** in the write-ahead log. A transfer writes three records:

1. savings = 400
2. current = 300
3. commit

Now let the machine crash at different moments:

- Only records 1 and 2 are on disk. There is no commit, so the changes do not count. The accounts say 500 and 200.
- Record 3 is on disk, but the tables are not. The database reads the log after the restart and restores 400 and 300.

So the third record is the **moment of decision**, for atomicity and for durability.

The order of events is strict. First the log is **flushed**, which means forced out of memory onto the disk. Then the program gets its answer. The tables follow later.

The flush is the slow part. If it takes 4 ms and each commit waits for a flush of its own, 250 commits per second are the limit. With **group commit**, many transactions share one flush.

<!-- level: advanced -->

**How far does the promise reach?** One disk survives a power cut and does not survive a fire. For that, you need a copy on another machine, and the leader must wait for it. Backups protect against another danger, a wrong command that is itself committed and copied everywhere.

**Lies on the way to the disk.** The operating system and the disk have caches of their own. The PostgreSQL manual warns of drives that report a write as done while it is still in a cache that loses its content without power.

**Durability is a setting.** In PostgreSQL, `synchronous_commit = off` answers before the flush. A crash can then lose the last commits, but the database stays free of half-done work. You can choose this for a single transaction. The manual advises against it if somebody outside acts on the answer.

**Where the picture breaks down:** you know whether you have written in your book. A database has to trust what the disk reports. So "durable" is a statement about certain failures, not about all.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on what transactions promise.
- [Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) in the PostgreSQL tutorial: a short start with savepoints.
- [Atomic commit in SQLite](https://www.sqlite.org/atomiccommit.html): step by step, how a file survives a power cut in the middle of a write.
- [Asynchronous commit](https://www.postgresql.org/docs/current/wal-async-commit.html) in PostgreSQL: what you gain and what you risk.
