---
slug: as-if-one-at-a-time
title: As if one at a time
objectives:
- Decide whether a result fits some order of the transactions
- Trace two-phase locking up to a deadlock
- Choose between locks and serialisable snapshots, and explain the cost
concepts:
- serialisability
- two-phase-locking
- serialisable-snapshots
exercises:
- key: serialisability-do-1
  concept: serialisability
  kind: check
  dimension: comprehension
  format: choice
  prompt: One cook covers a cake with chocolate. Another one puts 20 cherries on it. They work at the same time. Which
    cake shows that they got in each other's way?
  options:
  - text: All of the cherries are on the chocolate
    note: This cake looks as if the chocolate had come first and the cherries second.
  - text: All of the cherries are under the chocolate
    note: This cake looks as if the cherries had come first and the chocolate second.
  - text: 10 cherries on the chocolate and 10 under it
    correct: true
  reference_answer: Two cakes fit an order of the two jobs, and both count as right. The mixed one fits none.
  difficulty: 1
- key: serialisability-do-2
  concept: serialisability
  kind: check
  dimension: application
  format: blanks
  prompt: An account holds 60 dollars. Transaction A takes off 20. Transaction B doubles the balance. Each reads the
    balance, works out a new one and writes it.
  text: 'If A runs completely before B, the balance becomes {{80}}.

    If B runs completely before A, it becomes {{100}}.

    Now both read 60 first. A writes its result, and then B writes its own. The balance is {{120}}.

    This result fits neither order, so it is {{not serialisable}}.'
  decoys:
  - '40'
  - serialisable
  replies:
  - piece: '40'
    gap: 3
    note: This is what A writes. Who writes last?
  - piece: '40'
    gap: 1
    note: Then B still has to double it.
  - piece: '100'
    gap: 1
    note: That comes out if B runs first.
  - piece: '80'
    gap: 2
    note: That comes out if A runs first.
  - piece: '120'
    gap: 2
    note: A still has to take off 20.
  - piece: serialisable
    gap: 4
    note: Then it would have to be equal to one of the two results above.
  reference_answer: There may be several right results, one for each order. A result is wrong if no order leads to
    it.
  difficulty: 2
- key: serialisability-do-3
  concept: serialisability
  kind: check
  dimension: application
  format: blanks
  prompt: 'Several jobs change one number. A job is `(''add'', n)` or `(''times'', n)`. Return `True` if the final
    number fits some order of the jobs, one after the other.


    Example: `fits(100, [(''add'', 50), (''times'', 2)], 250)` returns `True`.


    Three pieces in the bank are mistakes.'
  text: "from itertools import permutations\n\ndef fits(start, jobs, result):\n    for order in {{permutations(jobs)}}:\n\
    \        value = {{start}}\n        for kind, n in order:\n            value = value + n if kind == 'add' else\
    \ value * n\n        if {{value == result}}:\n            return True\n    return {{False}}"
  decoys:
  - '[jobs]'
  - value != result
  - '0'
  code: true
  replies:
  - piece: '[jobs]'
    gap: 1
    note: This tries only the order in which the jobs are written. `fits(100, [('add', 50), ('times', 2)], 250)` returns
      `False`.
  - piece: '0'
    gap: 2
    note: The number starts at 100 and not at 0. `fits(100, [('add', 50), ('times', 2)], 250)` returns `False`.
  - piece: value != result
    gap: 3
    note: This is content with any order that gives another number. `fits(100, [('add', 50), ('times', 2)], 200)`
      returns `True`.
  reference_answer: One order that fits is enough. With 2 jobs there are 2 orders, with 10 jobs more than 3 million.
    So a database does not try them all. It prevents or detects the patterns that lead to trouble.
  difficulty: 4
- key: serialisability-do-4
  concept: serialisability
  kind: check
  dimension: comprehension
  format: choice
  prompt: One lamp is left. Ana and Ben both order it at nearly the same time. The database guarantees serialisable
    isolation. Who gets the lamp?
  options:
  - text: One of them, and the level does not say which
    correct: true
  - text: The one who was the first to click on the button
    note: A slow line may delay the first click. The level promises some order, and not the order of the clicks.
  - text: Neither of them, since the two orders are in conflict
    note: If one runs after the other, the first one gets the lamp.
  reference_answer: Both orders of the two are correct. If your shop has a rule about who comes first, your program
    must take care of it.
  difficulty: 2
- key: two-phase-locking-do-1
  concept: two-phase-locking
  kind: check
  dimension: comprehension
  format: choice
  prompt: Visitors may look at a room together. A painter needs it alone. Three visitors are inside, and a painter
    is waiting. Now one visitor leaves. What happens?
  options:
  - text: The painter starts, since the room is less full now
    note: Two people still rely on the room staying as it is.
  - text: The painter waits until the other two have left as well
    correct: true
  - text: The other two have to leave at once for the painter
    note: They came first, and they keep the room until they are done.
  reference_answer: One person who is still looking is enough to keep a painter out. With locks, even a transaction
    that only reads can hold up a writer.
  difficulty: 1
- key: two-phase-locking-do-2
  concept: two-phase-locking
  kind: check
  dimension: application
  format: blanks
  prompt: 'A database uses two-phase locking. Reading needs a shared lock, and several transactions can hold one on
    the same row. Writing needs an exclusive lock, which nobody else may share. All locks are held until the end.
    Ana''s and Ben''s transactions both read the stock of the last lamp: 1.'
  text: 'Both transactions now hold a {{shared}} lock on the row.

    Ana''s transaction wants to write 0. For this it needs an {{exclusive}} lock.

    It has to wait, because {{Ben''s transaction}} has read this row too.

    Ben''s transaction wants to write 0 as well and waits for Ana''s. This is a {{deadlock}}.

    The database aborts one of them, and the other can go on.'
  decoys:
  - a third transaction
  - lost update
  replies:
  - piece: exclusive
    gap: 1
    note: So far, both have only been reading.
  - piece: shared
    gap: 2
    note: It has that one already. Now it wants to write.
  - piece: a third transaction
    gap: 3
    note: There are only two transactions here. Who else has read the row?
  - piece: lost update
    gap: 4
    note: That would need both of them to write. Here, both stand still.
  reference_answer: The shared locks prevent the lost update, and the price is an abort. The aborted transaction starts
    again and reads 0. A program that knows it will write can ask for the exclusive lock at once.
  difficulty: 3
- key: two-phase-locking-do-3
  concept: two-phase-locking
  kind: check
  dimension: application
  format: order
  prompt: A transaction sells a lamp under two-phase locking. It takes the exclusive lock right at the beginning.
    Put the steps in order.
  items:
  - Lock the row of the lamp
  - 'Read the stock: 1'
  - 'Write the stock: 0'
  - Commit
  - Release the lock
  decoys:
  - Release the lock, now that the stock has been read
  replies:
  - piece: Release the lock, now that the stock has been read
    note: Another order can now read 1 as well, and both sell the last lamp.
  - piece: 'Read the stock: 1'
    before: Lock the row of the lamp
    note: If you read first, another order may sell the lamp before you have the lock.
  - piece: Release the lock
    before: Commit
    note: Without the lock, others could read a 0 that might still be rolled back.
  reference_answer: The lock covers everything from the first read to the commit. This is strict two-phase locking,
    the usual form.
  difficulty: 2
- key: two-phase-locking-do-4
  concept: two-phase-locking
  kind: check
  dimension: comprehension
  format: choice
  prompt: A database with two-phase locking runs a report at noon. In one transaction, it reads all prices, which
    takes 10 minutes. What do programs notice that want to change prices?
  options:
  - text: Nothing, since a report changes no data
    note: It changes nothing, but it holds a shared lock on each row that it has read.
  - text: They get an error at once and must give up
    note: A lock makes others wait. An error comes only with a deadlock or a time limit.
  - text: They wait until the report has finished
    correct: true
  reference_answer: With row versions, readers and writers do not block each other. With these locks, they do. And
    behind each waiting writer, more may wait.
  difficulty: 2
- key: serialisable-snapshots-do-1
  concept: serialisable-snapshots
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two people decorate a house from the same photo, without waiting for each other. Ana chose a carpet to fit
    the walls of the hall. Ben has put a new lamp in the kitchen. In the evening, the coordinator checks who relied
    on what. What is the result?
  options:
  - text: Ben has to start again, since Ana was there first
    note: Did Ben rely on anything that Ana changed?
  - text: Both have to start again, since they overlapped
    note: Overlap alone does no harm. The coordinator looks for work that relied on old facts.
  - text: Both pieces of work are accepted
    correct: true
  reference_answer: Ana relied on the hall, and Ben changed the kitchen. If Ben had painted the hall, Ana's choice
    might no longer fit.
  difficulty: 1
- key: serialisable-snapshots-do-2
  concept: serialisable-snapshots
  kind: check
  dimension: application
  format: blanks
  prompt: A shop has two tills, both open, and at least one must stay open. PostgreSQL runs two transactions at the
    level *serializable*. Each counts the open tills on its snapshot and gets 2. Dana's then closes till 1, and Chidi's
    closes till 2. The database remembers who has read what.
  text: 'While they run, neither transaction has to {{wait}} for the other.

    Dana''s transaction commits. Chidi''s transaction relied on the row of {{till 1}}, which has changed, and the
    same is true the other way round.

    So Chidi''s transaction gets {{an error}}, and the program runs it again.

    Now it counts {{1}}, and till 2 {{stays open}}.'
  decoys:
  - '2'
  - is closed
  replies:
  - piece: '2'
    gap: 4
    note: This is a new snapshot. Till 1 is closed by now.
  - piece: is closed
    gap: 5
    note: The program checks the rule. How many tills would be left?
  - piece: till 1
    gap: 3
    note: What does the database tell the program, so that it knows it must try again?
  reference_answer: At the level repeatable read, PostgreSQL would have let both commit, and no till would be open.
  difficulty: 3
- key: serialisable-snapshots-do-3
  concept: serialisable-snapshots
  kind: check
  dimension: application
  format: order
  prompt: A program reserves a lamp with serialisable isolation. The database may refuse an attempt with a serialisation
    error. Put the steps of a correct program in order.
  items:
  - Begin a new transaction
  - Read how many lamps are free
  - Insert the reservation if one is free
  - Try to commit
  - After a serialisation error, go back to the first step
  decoys:
  - After a serialisation error, try only the commit again
  replies:
  - piece: After a serialisation error, try only the commit again
    note: This transaction is over. And its decision came from a number that may be out of date.
  - piece: Read how many lamps are free
    before: Begin a new transaction
    note: The number must be read inside the transaction. Otherwise the database does not know that you relied on
      it.
  - piece: Try to commit
    before: Insert the reservation if one is free
    note: Then the reservation would come after the end of the transaction.
  reference_answer: Every attempt reads again and decides again. Limit the number of attempts, and wait a short random
    time in between.
  difficulty: 2
- key: serialisable-snapshots-do-4
  concept: serialisable-snapshots
  kind: check
  dimension: comprehension
  format: choice
  prompt: PostgreSQL sometimes aborts a transaction at the level *serializable* although a fitting order would have
    existed. Why was it built like this?
  options:
  - text: An exact check is impossible, even with unlimited memory
    note: It is possible. Researchers have built it. It has to keep track of more.
  - text: An exact check would cost more than some extra retries
    correct: true
  - text: An aborted transaction would have destroyed some data
    note: In these cases it would have done no harm. The database could not be sure.
  reference_answer: It looks for a dangerous pattern that is part of every real cycle. Sometimes the pattern appears
    without a cycle. An unneeded retry costs time, but the data stays right.
  difficulty: 4
- key: serialisability-recall-1
  concept: serialisability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is the result of overlapping transactions serialisable?
  options:
  - text: If all transactions have read the same snapshot
    note: Two doctors with the same snapshot can still both sign off.
  - text: If some order, one by one, gives the same result
    correct: true
  - text: If each order, one by one, gives the same result
    note: One order is enough. Adding 50 and doubling give two different results, and both are right.
  reference_answer: The word comes from "series". It does not say that the transactions really ran in a series.
  difficulty: 2
- key: serialisability-recall-2
  concept: serialisability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: May transactions overlap in a database with serialisable isolation?
  options:
  - text: Yes, if the result is the same as without overlap
    correct: true
  - text: No, the database has to run them one at a time
    note: That is one way to do it. Locks and checks allow overlap and give the same promise.
  - text: Yes, and small errors in the result are accepted
    note: No error from overlap is accepted at this level.
  reference_answer: The promise is about the result. How the database keeps it is its own affair.
  difficulty: 1
- key: serialisability-solve-1
  concept: serialisability
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A store has 10 lamps. Transaction A sells 4 of them. Transaction B doubles the stock, since a large delivery
    has come. Each reads the stock, works out the new number and writes it.
  typed: true
  accept:
  - - twelve
    - Twelve
    - TWELVE
  - []
  - - six
    - Six
    - SIX
  - - 'No'
    - 'NO'
    - it does not
    - It does not
    - IT DOES NOT
    - none
    - None
    - NONE
    - n
    - N
    - never
    - Never
    - NEVER
  text: 'Order A, then B: the stock becomes {{12}}.

    Order B, then A: the stock becomes {{16}}.

    If both read 10 first, and A writes last, the stock becomes {{6}}.

    Does this last result fit any order? Answer yes or no: {{no}}.'
  decoys:
  - '20'
  - 'yes'
  replies:
  - piece: '20'
    gap: 2
    note: The delivery is in, but 4 lamps still have to be taken off.
  - piece: '20'
    gap: 3
    note: That is what B writes. Here, A writes last.
  - piece: '16'
    gap: 1
    note: Take off 4 first, then double.
  - piece: '12'
    gap: 2
    note: Double first, then take off 4.
  - piece: 'yes'
    gap: 4
    note: Compare the last number with the two above.
  reference_answer: The delivery of B has disappeared. A lost update is one of the errors that serialisable isolation
    rules out.
  difficulty: 2
- key: serialisability-solve-2
  concept: serialisability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: One way to get serialisable isolation is to really run all transactions one after another, on a single thread.
    For which work is this a good choice?
  options:
  - text: Reports that read millions of rows from a slow disk
    note: Everybody else would wait until the report is done.
  - text: Transactions that wait for a person to click "Pay"
    note: The whole database would stand still while the person thinks.
  - text: Many short transactions on data in memory
    correct: true
  reference_answer: If each transaction takes a fraction of a millisecond, the line moves quickly, and no locks are
    needed. One slow transaction stops all the others.
  difficulty: 3
- key: serialisability-solve-3
  concept: serialisability
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Two transactions overlap. Each one, run alone, checks its rule before it writes. Which end results could
    also come from running them one after the other?
  groups:
    Fits an order:
    - Two doctors want to sign off, and one stays on call
    - Two guests want one room, and one of them gets it
    Fits no order:
    - Two doctors want to sign off, and none stays on call
    - Two orders each take 1 from 10 lamps, and 9 are left
    - One seat is free, and two people have a ticket for it
  replies:
  - piece: Two doctors want to sign off, and one stays on call
    note: The second doctor sees that the first one has left, and stays.
  - piece: Two guests want one room, and one of them gets it
    note: The second guest finds the room taken.
  - piece: Two doctors want to sign off, and none stays on call
    note: The second one would have seen that nobody else is there.
  - piece: Two orders each take 1 from 10 lamps, and 9 are left
    note: The second order would have started from 9.
  - piece: One seat is free, and two people have a ticket for it
    note: The second person would have found no free seat.
  reference_answer: Play it through, one after the other, in both orders. If a result never comes out, the overlap
    has caused it.
  difficulty: 2
- key: two-phase-locking-recall-1
  concept: two-phase-locking
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the two phases of two-phase locking?
  options:
  - text: First only take locks, then only release them
    correct: true
  - text: First lock for reading, then lock for writing
    note: Both kinds of lock belong to the first phase.
  - text: First ask all databases, then tell them to commit
    note: That is two-phase *commit*, which deals with something else.
  reference_answer: After the first release, a transaction may take no new lock. In practice, nearly all locks are
    held until the commit.
  difficulty: 2
- key: two-phase-locking-recall-2
  concept: two-phase-locking
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Under two-phase locking, one transaction holds a shared lock on a row. What can another one do?
  options:
  - text: Change the row, but not read it
    note: A change needs an exclusive lock, and that cannot be shared with anybody.
  - text: Read the row, but not change it
    correct: true
  - text: Neither read nor change the row
    note: That would be so if the lock were exclusive.
  reference_answer: Shared locks get along with each other. An exclusive lock gets along with none.
  difficulty: 1
- key: two-phase-locking-solve-1
  concept: two-phase-locking
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Transaction A has an exclusive lock on the row ALD and wants the row BIR. Transaction B has an exclusive
    lock on BIR and wants ALD. Both hold their locks until they commit.
  typed: true
  accept:
  - - Deadlock
    - DEADLOCK
    - dead lock
    - Dead lock
    - DEAD LOCK
    - deadlocks
    - Deadlocks
    - DEADLOCKS
    - deadly embrace
    - Deadly embrace
    - DEADLY EMBRACE
  - - One
    - ONE
    - '1'
    - exactly one
    - Exactly one
    - EXACTLY ONE
    - either one
    - Either one
    - EITHER ONE
    - only one
    - Only one
    - ONLY ONE
  - - Same
    - SAME
    - identical
    - Identical
    - IDENTICAL
    - equal
    - Equal
    - EQUAL
    - fixed
    - Fixed
    - FIXED
    - agreed
    - Agreed
    - AGREED
    - alphabetical
    - Alphabetical
    - ALPHABETICAL
    - consistent
    - Consistent
    - CONSISTENT
  text: 'Neither can go on. This is called a {{deadlock}}.

    The database ends it by aborting {{one}} of the two transactions.

    It would not have happened if both had locked the rows in the {{same}} order.'
  decoys:
  - both
  - opposite
  - snapshot
  replies:
  - piece: both
    gap: 2
    note: It is enough if one gives up its locks. The other can then finish.
  - piece: opposite
    gap: 3
    note: That is what they did. A began with ALD and B with BIR.
  - piece: snapshot
    gap: 1
    note: A snapshot is a view of the data. Here, two transactions wait for each other.
  reference_answer: If everybody locks in the order of the alphabet, the second one waits at ALD and holds nothing
    that the first one needs.
  difficulty: 2
- key: two-phase-locking-solve-2
  concept: two-phase-locking
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two guests want room 12 for Friday. Each transaction first searches for bookings of this room and day and
    finds none. Then it inserts a row. The database uses locks to be serialisable. What must it lock?
  options:
  - text: The searched range, also rows that do not exist yet
    correct: true
  - text: All of the booking rows that the search has found
    note: The search found none, so nothing would be locked, and both could insert.
  - text: Only the new row that each transaction inserts
    note: These are two different rows. The locks would never meet.
  reference_answer: SQL Server calls this a range lock. It covers the keys that a search has looked at, so an insert
    into this range has to wait.
  difficulty: 4
- key: two-phase-locking-solve-3
  concept: two-phase-locking
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer moves 100 dollars with locks. A report that adds up both accounts, and takes its locks properly,
    sometimes shows 100 dollars too little. Find the wrong line and fix it.
  lines:
  - Lock savings and take off 100
  - Release the lock on savings
  - Lock the current account and add 100
  - Commit and release all locks
  wrong: 1
  fix: Keep the lock on savings
  decoys:
  - Commit the first half
  - Release the lock on savings and take it again
  replies:
  - piece: Commit the first half
    note: Then everybody can see that 100 dollars are missing, and a crash would make this permanent.
  - piece: Release the lock on savings and take it again
    note: Between the two, the report can slip in and read 400.
  reference_answer: After releasing the first lock, the transaction takes another one. That breaks the rule of the
    two phases, and the report can run in the gap.
  difficulty: 3
- key: serialisable-snapshots-recall-1
  concept: serialisable-snapshots
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do two-phase locking and serialisable snapshot isolation differ in their basic idea?
  options:
  - text: One is for reading, and the other one is for writing
    note: Both cover reads and writes.
  - text: One is serialisable, and the other one is nearly so
    note: Both are truly serialisable.
  - text: One makes others wait, the other checks and aborts
    correct: true
  reference_answer: Locks expect trouble and are called pessimistic. The check at the end hopes for the best and is
    called optimistic.
  difficulty: 2
- key: serialisable-snapshots-recall-2
  concept: serialisable-snapshots
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does serialisable snapshot isolation add to plain snapshot isolation?
  options:
  - text: It tracks who changed what others have read
    correct: true
  - text: It copies the whole database for each transaction
    note: Both use row versions, and no copy is needed.
  - text: It lets each transaction see uncommitted changes
    note: Neither of the two allows dirty reads.
  reference_answer: Plain snapshot isolation compares only what was written. Write skew needs the comparison of reads
    with writes.
  difficulty: 2
- key: serialisable-snapshots-solve-1
  concept: serialisable-snapshots
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Describe how PostgreSQL runs transactions at the level *serializable*.
  typed: true
  accept:
  - - Snapshot
    - SNAPSHOT
    - view
    - View
    - VIEW
    - snap shot
    - Snap shot
    - SNAP SHOT
    - consistent snapshot
    - Consistent snapshot
    - CONSISTENT SNAPSHOT
    - version
    - Version
    - VERSION
    - picture
    - Picture
    - PICTURE
  - - Wait
    - WAIT
    - block
    - Block
    - BLOCK
    - be blocked
    - Be blocked
    - BE BLOCKED
    - stop
    - Stop
    - STOP
    - pause
    - Pause
    - PAUSE
    - queue
    - Queue
    - QUEUE
    - hold
    - Hold
    - HOLD
  - - Aborts
    - ABORTS
    - cancels
    - Cancels
    - CANCELS
    - rolls back
    - Rolls back
    - ROLLS BACK
    - stops
    - Stops
    - STOPS
    - kills
    - Kills
    - KILLS
    - ends
    - Ends
    - ENDS
    - abort
    - Abort
    - ABORT
    - rejects
    - Rejects
    - REJECTS
    - refuses
    - Refuses
    - REFUSES
    - terminates
    - Terminates
    - TERMINATES
    - fails
    - Fails
    - FAILS
    - undoes
    - Undoes
    - UNDOES
  - - Retry
    - RETRY
    - repeat
    - Repeat
    - REPEAT
    - redo
    - Redo
    - REDO
    - rerun
    - Rerun
    - RERUN
    - run
    - Run
    - RUN
    - restart
    - Restart
    - RESTART
    - start
    - Start
    - START
    - try
    - Try
    - TRY
    - re-run
    - Re-run
    - RE-RUN
    - run again
    - Run again
    - RUN AGAIN
    - try again
    - Try again
    - TRY AGAIN
  text: 'Each transaction reads from a {{snapshot}}, so it sees one moment.

    A read never makes a writer {{wait}}.

    If a dangerous pattern of reads and writes appears, the database {{aborts}} one of the transactions, and the program
    must {{retry}} it.'
  decoys:
  - log
  - commits
  - ignore
  replies:
  - piece: log
    gap: 1
    note: What shows the state of all rows at one moment?
  - piece: commits
    gap: 3
    note: Then the rule that both relied on could be broken.
  - piece: ignore
    gap: 4
    note: Its changes were not saved. The customer still wants the lamp.
  reference_answer: It is snapshot isolation with a watch over reads and writes, and with one more reason for an error.
  difficulty: 2
- key: serialisable-snapshots-solve-2
  concept: serialisable-snapshots
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A team can protect a rule with a lock on one row, or with serialisable snapshots and retries. Which one
    suits each case better?
  groups:
    A lock on one row:
    - 300 orders per second for the same single lamp
    - Every request raises the same counter by 1
    Snapshots and retries:
    - A rule over five tables that two users seldom touch together
    - Long reading transactions next to a few small writes
  replies:
  - piece: 300 orders per second for the same single lamp
    note: With retries, nearly all attempts would collide and be repeated. In a line, each one is done once.
  - piece: Every request raises the same counter by 1
    note: Each pair that overlaps is in conflict.
  - piece: A rule over five tables that two users seldom touch together
    note: With locks, each program must know exactly what to lock in five tables. Collisions are rare here.
  - piece: Long reading transactions next to a few small writes
    note: Locks held by long reads would make the writes wait.
  reference_answer: Ask how often two transactions really collide. Rare collisions favour retries. Constant ones favour
    a line.
  difficulty: 3
- key: serialisable-snapshots-solve-3
  concept: serialisable-snapshots
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A shop runs 1,000 transactions at the serialisable level. 200 of them are aborted at the first attempt.
    Of these, 40 are aborted at the second attempt too, and of these, 8 at the third. Then all succeed. How many attempts
    did the database run?
  answer: 1248
  tolerance: 0
  unit: attempts
  reference_answer: 1,000 + 200 + 40 + 8 = 1,248. That is about 25% more work. If the machine is already at its limit,
    retries make it slower, and slower transactions overlap more. So limit retries and wait in between.
  difficulty: 3
- key: serialisable-snapshots-solve-4
  concept: serialisable-snapshots
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'In PostgreSQL, a shop keeps a rule over several rows with transactions at the level *serializable*. An
    old script changes the same rows at *read committed*. A developer says: "The shop checks the rule, so it is safe."
    Is this right?'
  options:
  - text: Yes, one serialisable side is enough
    note: The database compares only transactions that all run at this level.
  - text: No, the script is not included in the check
    correct: true
  - text: No, the script makes the shop wait for ever
    note: The script holds its locks only until it commits. Waiting is not the danger here.
  reference_answer: The PostgreSQL manual asks for this level for all writes, and for all reads that need consistent
    data. One program that does not follow can break the rule for all.
  difficulty: 4
- key: serialisability-connect-2
  concept: serialisability
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'The manual of a database describes its level "serializable" like this: each transaction reads from a snapshot
    taken at its start, and a transaction gets an error if it changes a row that was changed since then. Nothing else
    is checked. Is a rule such as "at least one doctor on call" safe?'
  options:
  - text: Yes, since the level is called "serializable"
    note: The name does not count. What the text describes is snapshot isolation.
  - text: Yes, since both read from a clean snapshot
    note: Both snapshots say that two doctors are on call. That is the trouble.
  - text: No, since each doctor changes a different row
    correct: true
  reference_answer: Only two changes to the same row are noticed. Write skew gets through. Read what a level checks,
    and test it with two sessions.
  difficulty: 4
- key: two-phase-locking-connect-1
  concept: two-phase-locking
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A database uses two-phase locking. Usually, a row is locked for 2 ms. Today, one transaction holds the lock
    on a popular row for 3 seconds. What do you see in the p99 of the response times?
  options:
  - text: It rises sharply, since many wait for one row
    correct: true
  - text: It stays the same, since only one was slow
    note: One transaction was slow. But how many wanted the row in these 3 seconds?
  - text: It falls, since fewer transactions run now
    note: Fewer are finished per second. Those that wait have a long response time.
  reference_answer: With 100 requests per second for this row, about 300 are in line after 3 seconds. The median may
    look normal if most requests use other rows. So keep transactions with locks short.
  difficulty: 3
- key: serialisability-distinguish-1
  concept: serialisability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: x and y are both 5. Transaction A sets x to y + 1. Transaction B sets y to x + 1. Which end results fit running
    them one after the other?
  groups:
    Fits an order:
    - x = 6, y = 7
    - x = 7, y = 6
    Fits no order:
    - x = 6, y = 6
    - x = 7, y = 7
  replies:
  - piece: x = 6, y = 7
    note: A runs first, then B reads 6.
  - piece: x = 7, y = 6
    note: B runs first, then A reads 6.
  - piece: x = 6, y = 6
    note: Both must have read the old 5. In any order, the second reads a 6.
  - piece: x = 7, y = 7
    note: Each would have to run after the other.
  reference_answer: A first gives x = 6 and then y = 7. B first gives y = 6 and then x = 7. Both reading the old 5 gives
    6 and 6, which snapshot isolation allows and serialisable isolation does not.
  difficulty: 3
- key: serialisability-transfer-1
  concept: serialisability
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A game score is 10. Three transactions run under serialisable isolation: add 10, double, and take off 5. All
    commit. How many different final scores are possible?'
  answer: 4
  tolerance: 0
  unit: scores
  reference_answer: The six orders give 35, 30, 25, 25, 30 and 20. That makes 4 different results, and each of them is
    correct.
  difficulty: 3
- key: two-phase-locking-distinguish-1
  concept: two-phase-locking
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'Two names sound alike: two-phase locking and two-phase commit.'
  text: 'A writer waits until the readers of a row are done: two-phase {{locking}}. Several databases vote and then follow
    one decision: two-phase {{commit}}. After its first released lock, a transaction {{takes no new one}}. After voting
    yes, a database {{has to wait}} for the decision.'
  decoys:
  - may abort alone
  - locks them again
  replies:
  - piece: may abort alone
    gap: 4
    note: With its yes it gave up that right.
  - piece: locks them again
    gap: 3
    note: Then there would be no second phase of releasing only.
  - piece: commit
    gap: 1
    note: A vote does not make a writer wait for a reader.
  reference_answer: Two-phase locking keeps overlapping transactions apart. Two-phase commit makes several databases reach
    one decision.
  difficulty: 3
- key: two-phase-locking-transfer-1
  concept: two-phase-locking
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: Two transactions take exclusive locks one at a time, in the order shown, and keep them until they commit. A,
    B and C are rows. Which pairs can end in a deadlock?
  groups:
    Can deadlock:
    - A then B, and B then A
    - A, B, C, and C then A
    Cannot:
    - A then B, and A then B
    - A then B, and B then C
    - A, B, C, and A then C
  replies:
  - piece: A then B, and B then A
    note: Each can get its first row and then wait for the other's.
  - piece: A, B, C, and C then A
    note: One holds A, the other C, and each goes on to want it.
  - piece: A then B, and A then B
    note: Both start with A. The second waits there and holds nothing.
  - piece: A then B, and B then C
    note: Only B is shared, so only one of them can ever wait.
  - piece: A, B, C, and A then C
    note: Both start with A, so the second holds nothing while it waits.
  reference_answer: 'A deadlock needs a circle of waiting: each holds a row that the other still wants. Locking shared
    rows in the same order rules that out.'
  difficulty: 3
- key: serialisable-snapshots-distinguish-1
  concept: serialisable-snapshots
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two doctors' transactions each read both rows of a list, then each changes its own row. Compare two-phase locking
    with PostgreSQL at the level serializable.
  text: With two-phase locking, Amir's write has to {{wait}} for Berg's read lock, and the two end in a {{deadlock}}.
    With serialisable snapshots both writes {{go through}}, and the second commit gets {{an error}}.
  decoys:
  - a warning
  - fail at once
  replies:
  - piece: fail at once
    gap: 3
    note: Neither writer is stopped while it works.
  - piece: a warning
    gap: 4
    note: The transaction is aborted, not just warned.
  - piece: go through
    gap: 1
    note: Berg holds a shared lock on the row.
  reference_answer: Locks stop a transaction before it can do harm. Serialisable snapshots let it go on and check before
    the commit.
  difficulty: 3
- key: serialisable-snapshots-transfer-1
  concept: serialisable-snapshots
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A booking program retries after a serialisation error. No lamp may be promised when none is free. On a retry
    it still sells a lamp that is gone. Find the line and fix it.
  code: true
  lines:
  - free = count_free(db)
  - 'for attempt in range(3):'
  - '    db.begin()'
  - '    if free > 0:'
  - '        db.reserve()'
  - '    if db.commit():'
  - '        break'
  wrong: 3
  fix: '    if count_free(db) > 0:'
  decoys:
  - '    if free >= 0:'
  - '    if count_free(db) >= 0:'
  replies:
  - piece: '    if free >= 0:'
    note: It still uses the old count, and it even reserves when that count is 0.
  - piece: '    if count_free(db) >= 0:'
    note: With 0 lamps free, this still reserves one.
  reference_answer: A retry must repeat the whole transaction, the reading too. The old count comes from a snapshot that
    was thrown away.
  difficulty: 3
---

## The coordinator's promise {#serialisability}
<!-- locator: Idea 1 -->
<!-- concept: serialisability -->
<!-- level: beginner -->

A house is being decorated. The coordinator has given all of the work to several people.

The safest plan is that one works after the other. Nobody is in anybody's way. But it takes weeks.

So the coordinator lets people overlap. One paints in the kitchen, and another one lays the floor in the bedroom. That does no harm.

In the hall, it does. If one paints the door while another one varnishes it, the result is a mess that no order of the two jobs would give.

So the coordinator makes one promise. **The house will look as if the jobs had been done one after another.** In which order is not fixed.

For databases, this is called **serialisable** isolation. The jobs are transactions. They may overlap, as long as the result fits some order.

What do you gain? You check that each transaction is right on its own. Then all of them together are right too.

<!-- level: intermediate -->

The house is now an account with 100 dollars. Transaction A adds 50, and transaction B doubles the balance.

- A, then B: (100 + 50) × 2 = **300**
- B, then A: 100 × 2 + 50 = **250**

Both results are correct. Now let the two overlap:

1. A reads 100. B reads 100.
2. A writes 150.
3. B writes 200.

**200** fits no order, so this execution is not serialisable. It is a lost update.

The two doctors are the same. One after the other, one doctor always stays on call. "Nobody on call" fits no order.

This is why the level is so useful. You do not need a list of errors such as dirty read, read skew, lost update and write skew. All of them are results that fit no order, so all of them are ruled out.

There are three known ways to build it: really run one at a time, use locks, or check for conflicts and abort.

<!-- level: advanced -->

**Really one at a time.** Redis runs the commands of a transaction one after another, without anything from other clients in between. This works because the data is in memory and each step is short. A transaction must never wait for a person or a network. To use more processor cores, the data is split, and a transaction that needs several parts gets expensive.

**What the promise leaves out.**

- *Which order?* Any one. The definition alone does not say that a transaction which was finished earlier also comes earlier in the order. Some databases promise this as well. It is a separate guarantee.
- *Is the transaction itself right?* If its code adds 10 in place of 100, then all orders give the wrong sum.
- *Things outside.* Emails that were sent by an aborted transaction stay sent.

**Is it worth it?** Many teams never turn it on, because of speed or habit. Then each developer has to know which errors can happen. That knowledge is costly too, and it is rarely complete.


## A key for each room {#two-phase-locking}
<!-- locator: Idea 2 -->
<!-- concept: two-phase-locking -->
<!-- level: beginner -->

The first way to keep the promise: the coordinator hands out keys.

- Whoever only wants to *look* at a room gets a visitor's key. Many visitors can be in a room together.
- Whoever wants to *change* something needs the room for themselves. They wait until all visitors have left, and nobody comes in while they work.

There is a second rule. You keep all of your keys until your whole job is done. If you gave back a key early, somebody could change the room, and your plan would no longer fit.

Sometimes two people block each other. Ana is in the kitchen and waits for the bath. Ben is in the bath and waits for the kitchen. The coordinator has to send one of them out to begin again.

In a database, the keys are **locks**. Keeping them until the end is called **two-phase locking**. Two people who wait for each other are in a **deadlock**.

<!-- level: intermediate -->

The keys are two kinds of lock:

- **Shared**, for reading. Many can hold it together.
- **Exclusive**, for writing. Only one can hold it, and nobody else may hold any lock on the row.

The rule of the two phases: first a transaction only takes locks, and then it only releases them. In practice, it keeps them until the commit.

The two doctors, step by step:

1. Amir's transaction reads both rows and gets two shared locks.
2. Berg's transaction reads both rows too. Shared locks get along.
3. Amir's wants to write the row Amir. It must wait, since Berg's holds a shared lock on it.
4. Berg's wants to write the row Berg and waits for Amir's.
5. **Deadlock.** The database aborts one, say Berg's. Its locks are free, and Amir's goes on and commits.
6. Berg's starts again, counts 1, and Berg stays on call.

The rule holds. The price is that step 3 made a writer wait for a reader.

<!-- level: advanced -->

**Rows that do not exist.** A lock on rows does not stop somebody from inserting a new one. At its level `SERIALIZABLE`, SQL Server locks the *range* of keys that a query has looked at. Without a fitting index, a database may have to lock much more, up to the whole table.

**Waiting spreads.** A long transaction holds its locks for a long time. Those who wait hold locks too. So one slow report can bring many others to a stop. The median of the response times may look fine while the slowest ones get very slow.

**Deadlocks are normal.** Your program needs a retry loop here as well. Locking in a fixed order makes them rarer.

**Two names that sound alike.** Two-phase *locking* keeps transactions apart within a database. Two-phase *commit* gets several databases to the same decision. They solve different problems, and a system can use both.

**Where it is used.** MySQL with InnoDB turns plain reads into locking reads at the level `SERIALIZABLE` when autocommit is off. PostgreSQL uses row versions and another method, which comes next.


## Check at the end {#serialisable-snapshots}
<!-- locator: Idea 3 -->
<!-- concept: serialisable-snapshots -->
<!-- level: beginner -->

The second way to keep the promise: the coordinator hands out no keys. Everybody gets a photo of the house and starts to work.

But the coordinator writes down two things. Who has *looked* at what? And who has *changed* what?

Before a piece of work is accepted, the coordinator compares the two lists. Has somebody relied on something that another person has changed meanwhile? And the other way round as well? Then one of the two pieces is thrown away, and this person starts again with a new photo.

Nobody ever stands in front of a locked door. If people rarely need the same things, nearly all work is accepted.

If everybody wants the same door, much work is thrown away. Then keys would be better.

In a database, this is called **serialisable snapshot isolation**, or SSI. The photo is the snapshot. The thrown-away work is a transaction that is aborted.

<!-- level: intermediate -->

The coordinator's two lists, for the two doctors at the level `SERIALIZABLE` in PostgreSQL:

1. Both transactions take a snapshot and read both rows. The database notes the reads. These notes block nobody.
2. Amir's writes the row Amir. Berg's has read it. Note: *Berg's relied on an old version.*
3. Berg's writes the row Berg. Amir's has read it. Note: *Amir's relied on an old version.*
4. Amir's commits.
5. Berg's cannot commit any more. It gets an error with the code 40001, a **serialisation failure**.
6. The program repeats it. The new snapshot shows one doctor on call, and Berg stays.

Compare the two ways:

- **Locks** expect a conflict, and so others *wait*. This is called **pessimistic**.
- **SSI** expects none and *checks*. This is called **optimistic**.

For the last lamp, the choice depends on the crowd. Few orders at once: SSI is quick. Hundreds per second for one row: a line is better than hundreds of retries.

<!-- level: advanced -->

**What PostgreSQL looks for.** It does not search for whole cycles. It looks for two such dependencies in a row, a pattern that is part of every real cycle. So it sometimes aborts a transaction that would have been harmless. The authors chose this because an exact check needs more bookkeeping.

**Rules for using it:**

- All transactions that touch the rule must run at this level.
- Every program needs a loop for the code 40001. It repeats the whole transaction, with a limit and a short random pause.
- Mark transactions that only read as `READ ONLY`. This saves work.
- Do not trust what you have read before your transaction has committed. It may still be aborted.

**What it costs.** Memory for the notes, and repeated work. Both grow with long transactions and with many conflicts.

**Where the picture breaks down:** a person who has to start again complains and remembers. An aborted transaction leaves no trace unless you count it. Watch the rate of retries, or you will notice the trouble only when the system is slow.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on serialisable isolation.
- [Serializable snapshot isolation in PostgreSQL](https://vldb.org/pvldb/vol5/p1850_danrkports_vldb2012.pdf): how the check works and what it costs.
- [Handling serialisation failures](https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html) in PostgreSQL: which errors call for a retry.
- [Isolation levels in SQL Server](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql): the same promise with locks on ranges.
