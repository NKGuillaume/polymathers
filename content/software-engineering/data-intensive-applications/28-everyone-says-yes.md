---
slug: everyone-says-yes
title: Everyone must say yes
objectives:
- Trace two-phase commit when all agree and when one refuses
- Say who can go on and who must wait when the coordinator is gone
- Choose a design that needs no transaction over several systems
concepts:
- two-phase-commit
- in-doubt-transactions
- avoiding-distributed-transactions
exercises:
- key: two-phase-commit-do-1
  concept: two-phase-commit
  kind: check
  dimension: comprehension
  format: choice
  prompt: Four friends want to hire a boat, but only if all four come. The organiser asks them and wants to decide
    by the evening. Three say yes and keep the day free. The fourth has not answered by then. What should the organiser
    do?
  options:
  - text: Call it off and tell the three who said yes
    correct: true
  - text: Hire the boat, since most of the friends have agreed
    note: Then three are on the boat and one is not. The rule was all or none.
  - text: Wait for the fourth, and tell the three nothing yet
    note: They keep the day free and do not know for how long. The organiser wanted to decide by the evening.
  reference_answer: No answer counts as a no. And those who have promised must hear the decision, or they keep on
    waiting.
  difficulty: 1
- key: two-phase-commit-do-2
  concept: two-phase-commit
  kind: check
  dimension: application
  format: blanks
  prompt: A shop keeps its stock in one database and its payments in another. An order for one lamp must change both
    or neither. The stock is 10. A coordinator asks both databases to prepare.
  text: 'The stock database prepares the change from 10 to 9 and answers "yes".

    The payment database cannot book the payment and answers {{no}}.

    So the coordinator decides {{abort}} and tells both.

    The stock database {{undoes}} its change, and its stock is {{10}}.'
  decoys:
  - commit
  - '9'
  - keeps
  replies:
  - piece: commit
    gap: 2
    note: One of the two cannot do its part. Then there would be a lamp without a payment.
  - piece: '9'
    gap: 4
    note: The change was prepared and never committed.
  - piece: keeps
    gap: 3
    note: Its own part was fine. But the decision is for both.
  reference_answer: One "no" is enough. The stock database had to be ready for both decisions, and so it kept the
    old and the new value until it heard the result.
  difficulty: 2
- key: two-phase-commit-do-3
  concept: two-phase-commit
  kind: check
  dimension: application
  format: order
  prompt: An order changes two databases, stock and payments. All goes well. Put the steps of two-phase commit in
    order.
  items:
  - Both databases make their changes, without committing
  - 'The coordinator asks both: "Can you commit?"'
  - Both write their changes safely to disk and answer "yes"
  - The coordinator writes "commit" to its own log on disk
  - The coordinator tells both to commit
  - Both commit and release their locks
  decoys:
  - The stock database commits as soon as it has said "yes"
  replies:
  - piece: The stock database commits as soon as it has said "yes"
    note: It does not know yet what the payment database says. If that says no, the stock is wrong.
  - piece: The coordinator tells both to commit
    before: The coordinator writes "commit" to its own log on disk
    note: If it crashes after telling only one, it must still know its decision after the restart.
  - piece: Both write their changes safely to disk and answer "yes"
    before: 'The coordinator asks both: "Can you commit?"'
    note: A "yes" is the answer to this question.
  - piece: Both commit and release their locks
    before: The coordinator tells both to commit
    note: Until they hear the decision, they may not commit.
  reference_answer: The decision falls at one point only, when "commit" is safe in the log of the coordinator. Everything
    after it can be repeated until it is done.
  difficulty: 3
- key: two-phase-commit-do-4
  concept: two-phase-commit
  kind: check
  dimension: comprehension
  format: choice
  prompt: In two-phase commit, a database has answered "yes". What has it given up?
  options:
  - text: The right to answer any other queries
    note: It goes on working. Only the locks of this transaction remain.
  - text: The right to abort by itself later on
    correct: true
  - text: The right to keep the old values stored
    note: It needs them, in case the decision is "abort".
  reference_answer: Before the "yes", it could stop at any time. After it, the others rely on it. This is why it must
    have everything safe on disk before it answers.
  difficulty: 3
- key: in-doubt-transactions-do-1
  concept: in-doubt-transactions
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'An office has told the coordinator: "No, we cannot move on Friday." Now the coordinator does not answer
    the telephone. A customer would like to come on Friday. May the office say yes to the customer?'
  options:
  - text: No, since it has to wait for the call of the coordinator
    note: What could the coordinator still say? One "no" is enough to call it off.
  - text: Only if all the other offices have said "no" as well
    note: One "no" is enough. The votes of the others do not change the result.
  - text: Yes, since after its "no" the move cannot take place
    correct: true
  reference_answer: An office that has said no knows the result already. Only those who have said yes are tied to
    the call.
  difficulty: 2
- key: in-doubt-transactions-do-2
  concept: in-doubt-transactions
  kind: check
  dimension: application
  format: blanks
  prompt: The databases for stock and payments have both answered "yes" for an order of the last lamp. The coordinator
    writes "commit" to its log and tells the payment database. Then it crashes, before it tells the stock database.
  text: 'The payment database {{commits}}.

    The stock database is {{in doubt}}. It may neither commit nor abort.

    Another order wants to change the row of the same lamp and has to {{wait}}.

    The coordinator starts again, reads its log, and sends {{"commit"}} to the stock database.'
  decoys:
  - '"abort"'
  - aborts
  - go on
  replies:
  - piece: '"abort"'
    gap: 4
    note: What is in the log? And what has the payment database done already?
  - piece: aborts
    gap: 1
    note: It has received the decision.
  - piece: go on
    gap: 3
    note: The row is still locked by the undecided transaction.
  - piece: in doubt
    gap: 1
    note: This database has heard the decision.
  reference_answer: The stock database could not have found the answer by itself. No rule was broken, but the lamp
    could not be sold or released until the coordinator came back.
  difficulty: 3
- key: in-doubt-transactions-do-3
  concept: in-doubt-transactions
  kind: check
  dimension: application
  format: sort
  prompt: The coordinator of a two-phase commit has crashed. Who can decide or finish without it, and who has to wait?
  groups:
    Can go on:
    - A database that has not voted yet
    - A database that has voted "no"
    - A database that has heard "commit"
    Has to wait:
    - A database that has voted "yes" and heard nothing
    - A transaction that wants a row locked by an undecided one
  replies:
  - piece: A database that has not voted yet
    note: It has promised nothing. It can abort, and then the result cannot be "commit".
  - piece: A database that has voted "no"
    note: With this vote, only one result is possible.
  - piece: A database that has heard "commit"
    note: It knows the decision and carries it out.
  - piece: A database that has voted "yes" and heard nothing
    note: Both results are still possible, and it has given up the right to choose.
  - piece: A transaction that wants a row locked by an undecided one
    note: It has nothing to do with the two-phase commit. It suffers all the same.
  reference_answer: The vote "yes" is the dividing line. Before it, a database is free. After it, only the decision
    can free it.
  difficulty: 3
- key: in-doubt-transactions-do-4
  concept: in-doubt-transactions
  kind: check
  dimension: comprehension
  format: choice
  prompt: A transaction has been in doubt for hours, because the coordinator is gone. An operator logs in to one database
    and forces it to abort. What is the danger?
  options:
  - text: Another database may have committed its part
    correct: true
  - text: The database loses all its other transactions too
    note: Only this one transaction is decided by hand.
  - text: The database can never take part in a commit again
    note: It works on as before.
  reference_answer: This is called a heuristic decision. It frees the locks and may break "all or nothing". So first
    find out what the others have done.
  difficulty: 3
- key: avoiding-distributed-transactions-do-1
  concept: avoiding-distributed-transactions
  kind: check
  dimension: comprehension
  format: choice
  prompt: A dentist's assistant files each new appointment together with a note "send a reminder". Later, the assistant
    works through the notes and crosses out each one that is done. One day, the assistant sends a reminder and is
    called away before crossing out the note. What may happen?
  options:
  - text: The patient may get no reminder for this appointment
    note: The reminder has been sent, and the note is still there.
  - text: The patient may get the same reminder twice
    correct: true
  - text: The appointment may be missing from the files
    note: It was filed before, together with the note.
  reference_answer: Notes that are filed with the order are never forgotten. But a note can be worked through twice.
    That is the usual price of this method.
  difficulty: 1
- key: avoiding-distributed-transactions-do-2
  concept: avoiding-distributed-transactions
  kind: check
  dimension: application
  format: blanks
  prompt: 'One transaction in the database of a shop saves order 620 and a row in the table `outbox`: "ask the warehouse
    to pack 620". A separate process, the relay, reads this table and sends the messages.'
  text: 'The relay sends the message. It crashes before it can mark the row as sent.

    After the restart, the row still looks unsent, so the relay sends the message {{again}}.

    The warehouse has received it {{2}} times.

    It must recognise the number {{620}} and pack only {{1}} parcel.'
  decoys:
  - '0'
  - never
  - the time of the message
  replies:
  - piece: '0'
    gap: 2
    note: The first message did arrive. Only the mark is missing.
  - piece: never
    gap: 1
    note: What does the relay see in the table?
  - piece: '0'
    gap: 4
    note: The customer has paid for an order.
  - piece: '2'
    gap: 4
    note: It is one order. Two messages speak of it.
  - piece: the time of the message
    gap: 3
    note: The two messages have different times. What do they have in common?
  reference_answer: The outbox makes sure that no message is missing. It does not make sure that none comes twice.
    The receiver has to handle that.
  difficulty: 2
- key: avoiding-distributed-transactions-do-3
  concept: avoiding-distributed-transactions
  kind: check
  dimension: application
  format: order
  prompt: An order goes through three systems, and each step is a transaction of its own. If a later step fails, the
    earlier ones are undone by new steps, in reverse order. The lamp is reserved before any money is charged. The
    courier refuses this order. Put the events in order.
  items:
  - The stock reserves the lamp
  - The bank charges 50 dollars
  - The courier refuses the address
  - The bank refunds 50 dollars
  - The stock releases the lamp
  decoys:
  - The bank deletes the charge
  replies:
  - piece: The bank deletes the charge
    note: The charge is committed and stands on the statement of the customer. It can only be balanced by another
      entry.
  - piece: The bank refunds 50 dollars
    before: The courier refuses the address
    note: Until then, there is no reason for a refund.
  - piece: The bank charges 50 dollars
    before: The stock reserves the lamp
    note: Reserve first. Otherwise you may charge for a lamp that is not there.
  reference_answer: Such a chain is called a *saga*. The steps that undo something are called compensations. They
    are new transactions, and they can fail too, so they must be repeated until they succeed.
  difficulty: 2
- key: avoiding-distributed-transactions-do-4
  concept: avoiding-distributed-transactions
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team replaces a transaction over three systems by a saga with compensations. What does it lose?
  options:
  - text: The steps of the order can no longer be repeated safely
    note: They can, if each step recognises an order that it has already handled.
  - text: An order that fails can no longer be taken back at all
    note: Compensations do that. A refund balances a charge.
  - text: Others can see an order that is later taken back
    correct: true
  reference_answer: A saga gives up isolation. For a while, the lamp is reserved and the money is charged, although
    the order will fail. Ask whether somebody could act on this state.
  difficulty: 3
- key: two-phase-commit-recall-1
  concept: two-phase-commit
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens in the two phases of two-phase commit?
  options:
  - text: First everybody votes, then all follow one decision
    correct: true
  - text: First one database commits, and then the others copy it
    note: If a later one could not follow, the first could not take its commit back.
  - text: First all locks are taken, and then all are released
    note: That is two-phase *locking*.
  reference_answer: The names of the phases are prepare and commit.
  difficulty: 1
- key: two-phase-commit-recall-2
  concept: two-phase-commit
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: At which moment is the result of a two-phase commit fixed as "commit"?
  options:
  - text: When the last database has written its "yes" to disk
    note: All could commit now. But the coordinator might crash before deciding, and then the result is abort.
  - text: When the last database has committed its own part
    note: By then, others may have committed long ago. The decision came before that.
  - text: When the coordinator has "commit" in its log on disk
    correct: true
  reference_answer: From this moment, there is no way back. If the coordinator crashes, it reads its log and repeats
    the message.
  difficulty: 3
- key: two-phase-commit-solve-1
  concept: two-phase-commit
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A coordinator has asked several databases to prepare. `votes` holds the answers that arrived in time. `asked`
    is the list of all databases that were asked. Return the decision.


    Example: `decide({''stock'': ''yes''}, [''stock'', ''payments''])` returns `''abort''`.


    Three pieces in the bank are mistakes.'
  text: "def decide(votes, asked):\n    answers = [votes.get(name) for name in {{asked}}]\n    if {{all}}(answer ==\
    \ 'yes' for answer in answers):\n        return 'commit'\n    return {{'abort'}}"
  decoys:
  - votes
  - any
  - '''wait'''
  code: true
  replies:
  - piece: votes
    gap: 1
    note: 'A database that did not answer is not noticed. `decide({''stock'': ''yes''}, [''stock'', ''payments''])`
      returns `''commit''`.'
  - piece: any
    gap: 2
    note: 'One "yes" is enough here. `decide({''stock'': ''yes'', ''payments'': ''no''}, [''stock'', ''payments''])`
      returns `''commit''`.'
  - piece: '''wait'''
    gap: 3
    note: 'The others hold their locks and need a decision. `decide({''stock'': ''yes'', ''payments'': ''no''}, [''stock'',
      ''payments''])` returns `''wait''`.'
  reference_answer: A missing answer counts as "no". As long as "commit" is not in its log, the coordinator may always
    decide to abort.
  difficulty: 3
- key: two-phase-commit-solve-2
  concept: two-phase-commit
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An order must change the database for stock and the database for payments, either both or neither. Which
    method is made for this?
  options:
  - text: Two-phase locking, since both rows must be protected from others
    note: Locks keep overlapping transactions apart. They do not make two databases reach the same end.
  - text: Two-phase commit, since several systems must decide alike
    correct: true
  - text: Snapshot isolation, since both must be read at the same moment
    note: A snapshot helps with reading. The question is who commits.
  reference_answer: The two names sound alike. Locking deals with transactions at the same time. Commit deals with
    one transaction in several places.
  difficulty: 2
- key: two-phase-commit-solve-3
  concept: two-phase-commit
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A coordinator asks three databases, A, B and C, to prepare. A and B answer "yes". C does not answer within
    the time limit.
  typed: true
  accept:
  - - Abort
    - ABORT
    - rollback
    - Rollback
    - ROLLBACK
    - roll back
    - Roll back
    - ROLL BACK
    - cancel
    - Cancel
    - CANCEL
    - stop
    - Stop
    - STOP
    - abort the transaction
    - Abort the transaction
    - ABORT THE TRANSACTION
    - abort it
    - Abort it
    - ABORT IT
    - undo
    - Undo
    - UNDO
  - - none
    - None
    - NONE
    - no database
    - No database
    - NO DATABASE
    - 'no'
    - 'No'
    - 'NO'
    - zero
    - Zero
    - ZERO
  - - A and B
    - a and b
    - A AND B
    - two
    - Two
    - TWO
  text: 'The coordinator decides to {{abort}}.

    The number of databases that keep the change is {{0}}.

    The number of databases that promised to commit and must now undo their work is {{2}}.'
  decoys:
  - commit
  - '1'
  - '3'
  replies:
  - piece: commit
    gap: 1
    note: Nobody knows whether C can do its part.
  - piece: '1'
    gap: 2
    note: All or none. A and B get the same decision as C.
  - piece: '3'
    gap: 3
    note: C never answered. Who has promised?
  reference_answer: C may have been slow and ready. The coordinator cannot know, so it takes the safe way. The program
    can start the whole transaction again.
  difficulty: 2
- key: in-doubt-transactions-recall-1
  concept: in-doubt-transactions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is a database "in doubt" during a two-phase commit?
  options:
  - text: Before its vote, until it has checked its data
    note: In this time, it can still abort without asking anybody.
  - text: After its "yes", until it hears the decision
    correct: true
  - text: After its "no", until all the others have voted
    note: With its "no", the result is certain.
  reference_answer: It knows that it is ready. It does not know whether everybody else was.
  difficulty: 2
- key: in-doubt-transactions-recall-2
  concept: in-doubt-transactions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a transaction in doubt disturb transactions that have nothing to do with it?
  options:
  - text: It keeps its locks until the decision arrives
    correct: true
  - text: It uses up all of the processor while it waits
    note: It does nothing at all while it waits.
  - text: It deletes the rows that it was going to change
    note: The old values are kept, since it may have to abort.
  reference_answer: If a popular row is locked, a whole part of the program can come to a stop.
  difficulty: 1
- key: in-doubt-transactions-solve-1
  concept: in-doubt-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A coordinator crashes and starts again. For one transaction, databases A and B have answered "yes" and are
    waiting. The log of the coordinator shows that this transaction began. It shows no decision.
  typed: true
  accept:
  - - Abort
    - ABORT
    - rollback
    - Rollback
    - ROLLBACK
    - roll back
    - Roll back
    - ROLL BACK
    - cancel
    - Cancel
    - CANCEL
    - abort it
    - Abort it
    - ABORT IT
    - abort the transaction
    - Abort the transaction
    - ABORT THE TRANSACTION
    - undo
    - Undo
    - UNDO
  - - Undo
    - UNDO
    - roll back
    - Roll back
    - ROLL BACK
    - rollback
    - Rollback
    - ROLLBACK
    - cancel
    - Cancel
    - CANCEL
    - discard
    - Discard
    - DISCARD
    - reverse
    - Reverse
    - REVERSE
    - drop
    - Drop
    - DROP
    - throw away
    - Throw away
    - THROW AWAY
    - abort
    - Abort
    - ABORT
    - revert
    - Revert
    - REVERT
    - delete
    - Delete
    - DELETE
  - - Locks
    - LOCKS
    - lock
    - Lock
    - LOCK
    - row locks
    - Row locks
    - ROW LOCKS
    - rows
    - Rows
    - ROWS
    - locked rows
    - Locked rows
    - LOCKED ROWS
  text: 'No database can have been told "commit", so the coordinator decides to {{abort}}.

    A and B {{undo}} their changes and release their {{locks}}.'
  decoys:
  - commit
  - keep
  - votes
  replies:
  - piece: commit
    gap: 1
    note: It has no record that both had voted "yes". What is safe in any case?
  - piece: keep
    gap: 2
    note: The decision is for both of them.
  - piece: votes
    gap: 3
    note: Their votes no longer matter. What has kept others waiting?
  reference_answer: The coordinator writes its decision before it sends it. So no record means that nobody has heard
    "commit". Then aborting is always safe.
  difficulty: 3
- key: in-doubt-transactions-solve-2
  concept: in-doubt-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An operator finds a prepared transaction in PostgreSQL that is three days old. It holds locks, and old row
    versions cannot be cleaned up. What should the operator do first?
  options:
  - text: Roll it back, since after three days it must have failed
    note: If the other database committed three days ago, the two no longer agree.
  - text: Restart PostgreSQL, since this ends all open transactions
    note: A prepared transaction is stored on disk and survives a restart. That is its purpose.
  - text: Find out what the coordinator or the other database decided
    correct: true
  reference_answer: After that, use COMMIT PREPARED or ROLLBACK PREPARED to match. The PostgreSQL manual warns against
    leaving transactions prepared for long.
  difficulty: 4
- key: in-doubt-transactions-solve-3
  concept: in-doubt-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A transaction in doubt holds the lock on the stock row of a popular lamp. The coordinator is down for 20
    minutes. Each second, 3 orders for this lamp arrive. How many orders find the row locked in this time?
  answer: 3600
  tolerance: 0
  unit: orders
  reference_answer: 20 minutes are 1,200 seconds, and 1,200 × 3 = 3,600. One missing message has stopped all sales
    of this lamp. In practice, the waiting orders would run into time limits long before.
  difficulty: 2
- key: avoiding-distributed-transactions-recall-1
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the idea of a transactional outbox?
  options:
  - text: Save the message in the same transaction as the data
    correct: true
  - text: Send the message first and save the data afterwards
    note: If saving fails, others have heard of something that does not exist.
  - text: Send the message inside the transaction, before the commit
    note: A rollback cannot call the message back.
  reference_answer: Data and message are now in one database, so one ordinary transaction covers both. Sending comes
    later.
  difficulty: 2
- key: avoiding-distributed-transactions-recall-2
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does a compensation differ from a rollback?
  options:
  - text: It removes all traces of the old transaction
    note: A rollback leaves no trace. A charge and its refund both stay on record.
  - text: It is a new transaction that balances an old one
    correct: true
  - text: It works only as long as nothing is committed
    note: It is needed for the very reason that something has been committed.
  reference_answer: After a rollback, nobody ever saw the change. Before a compensation, others may have seen it and
    acted on it.
  difficulty: 2
- key: avoiding-distributed-transactions-solve-1
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A shop saves an order and tells the warehouse. Sometimes the warehouse packs a parcel for an order that
    does not exist. Find the wrong line and fix it.
  lines:
  - Begin a transaction in the database of the shop
  - Save the order
  - Send the message to the warehouse
  - Commit
  - A separate process sends all messages not yet sent
  wrong: 2
  fix: Save the message in the outbox table
  decoys:
  - Send the message twice, to be safe
  - Ask the warehouse to wait for one minute
  replies:
  - piece: Send the message twice, to be safe
    note: If the commit fails, the warehouse now has two messages about a missing order.
  - piece: Ask the warehouse to wait for one minute
    note: Often this is enough. If the commit fails, the parcel is packed a minute later.
  reference_answer: The message left before it was certain that the order would be saved. In the outbox, the message
    is saved or undone together with the order.
  difficulty: 2
- key: avoiding-distributed-transactions-solve-2
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Orders and stock are two tables in the same PostgreSQL database. A developer suggests two-phase commit,
    so that both change together. What do you say?
  options:
  - text: One ordinary transaction is enough here
    correct: true
  - text: A saga with compensations is needed here
    note: That is for separate systems. Here it would only give up isolation.
  - text: It is right, since two tables are involved
    note: What counts is the number of systems that decide. Here it is one.
  reference_answer: Before you connect two systems, ask whether the data could live in one. Many hard problems disappear
    in this way.
  difficulty: 2
- key: avoiding-distributed-transactions-solve-3
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which tool fits each case?
  groups:
    Ordinary transaction:
    - An order and its items go into one database
    - Money moves between two rows of one table
    Outbox:
    - An order is saved, and then an email goes out
    - A saved order must reach a warehouse that is often offline
    Two-phase commit:
    - A distributed database changes rows in two of its shards at once
    - Two databases must commit alike, and both support prepare
  replies:
  - piece: An order and its items go into one database
    note: One database can decide this alone.
  - piece: Money moves between two rows of one table
    note: One database can decide this alone.
  - piece: An order is saved, and then an email goes out
    note: An email cannot be prepared and then rolled back.
  - piece: A saved order must reach a warehouse that is often offline
    note: If the order had to wait for the "yes" of the warehouse, the shop would stand still.
  - piece: A distributed database changes rows in two of its shards at once
    note: Both shards belong to one system that can run the protocol by itself.
  - piece: Two databases must commit alike, and both support prepare
    note: They can vote and wait. That is what the protocol needs.
  reference_answer: Use the simplest tool that fits. Inside one distributed database, two-phase commit works well,
    since the database can keep copies of the coordinator and of each shard.
  difficulty: 3
- key: avoiding-distributed-transactions-solve-4
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A trip needs a flight and a hotel, each with its own system. The program books the flight. Then the hotel
    says that it is full. No transaction covers both systems.
  typed: true
  accept:
  - - Rollback
    - ROLLBACK
    - roll back
    - Roll back
    - ROLL BACK
    - rolling back
    - Rolling back
    - ROLLING BACK
    - abort
    - Abort
    - ABORT
  - - Cancel
    - CANCEL
    - refund
    - Refund
    - REFUND
    - undo
    - Undo
    - UNDO
    - compensate
    - Compensate
    - COMPENSATE
    - compensate for
    - Compensate for
    - COMPENSATE FOR
    - reverse
    - Reverse
    - REVERSE
    - give back
    - Give back
    - GIVE BACK
    - release
    - Release
    - RELEASE
    - call off
    - Call off
    - CALL OFF
    - annul
    - Annul
    - ANNUL
  - - Saga
    - SAGA
    - sagas
    - Sagas
    - SAGAS
    - the saga pattern
    - The saga pattern
    - THE SAGA PATTERN
    - saga pattern
    - Saga pattern
    - SAGA PATTERN
  text: 'The flight is already committed, so a {{rollback}} is no longer possible.

    The program has to {{cancel}} the flight with a new transaction.

    Such a chain of transactions, in which later ones can undo earlier ones, is called a {{saga}}.'
  decoys:
  - commit
  - repeat
  - snapshot
  replies:
  - piece: commit
    gap: 1
    note: The commit has already taken place. What would undo it, as if it had never happened?
  - piece: repeat
    gap: 2
    note: A second flight does not help a traveller without a room.
  - piece: snapshot
    gap: 3
    note: A snapshot is a view of the data at one moment.
  reference_answer: It would be wiser to begin with the step that is most likely to fail, or with the one that is
    easiest to take back.
  difficulty: 2
- key: two-phase-commit-connect-1
  concept: two-phase-commit
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In one database, a commit record in the log decides whether a transaction counts. What plays this role in
    two-phase commit over several databases?
  options:
  - text: The first "yes" that a database writes to its log
    note: A "yes" is a promise. The result can still be "abort".
  - text: The last commit record that a database writes
    note: The result was fixed before that. This database only learns of it.
  - text: The decision in the log of the coordinator
    correct: true
  reference_answer: In both cases, one record in one place decides for many changes. The weak point is that everybody
    depends on this one place.
  difficulty: 3
- key: avoiding-distributed-transactions-connect-2
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A relay reads the outbox and sends each message at least once, so some come twice. The message says "take
    1 lamp off the stock for order 501". How does the stock service stay correct?
  options:
  - text: It takes the lamp off and saves the number a moment later
    note: If it crashes between the two, the repeated message takes off another lamp.
  - text: It saves order 501 as handled, together with the change
    correct: true
  - text: It ignores each message that looks like the one before it
    note: Another order may come in between, and then the repeated message is not recognised.
  reference_answer: The number of the order and the new stock go into one transaction. This is the same idea as the
    outbox, on the side of the receiver.
  difficulty: 3
- key: two-phase-commit-distinguish-1
  concept: two-phase-commit
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In each system below, one of the three other parties does not answer. Which one can then not finish?
  options:
  - text: A two-phase commit over 3 databases
    correct: true
  - text: A write to 3 copies that needs w = 2
    note: The other two copies give the two confirmations.
  - text: A leader that waits for any 1 of 3 followers
    note: One of the other two followers can confirm.
  reference_answer: Two-phase commit joins parts of one change, so no part may be missing. A quorum or a confirmation
    counts copies of the same data, so some are enough.
  difficulty: 3
- key: two-phase-commit-transfer-1
  concept: two-phase-commit
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A coordinator sends "prepare" to three databases at the same moment. Their "yes" answers arrive after 10, 30
    and 80 ms. It then needs 4 ms to flush the decision to its log. After how many milliseconds is the commit decided?
  answer: 84
  tolerance: 0
  unit: ms
  reference_answer: 'It must have all three votes, so it waits for the slowest: 80 ms, then 4 ms for the log.'
  difficulty: 3
- key: in-doubt-transactions-distinguish-1
  concept: in-doubt-transactions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each line is about transactions that wait. Which is a deadlock, and which a transaction in doubt?
  groups:
    Deadlock:
    - Each of two waits for a row the other has locked
    - The database aborts one of them on its own
    In doubt:
    - It voted yes and hears nothing from the coordinator
    - The database may not abort it, however long it takes
  replies:
  - piece: Each of two waits for a row the other has locked
    note: This is a circle of waiting.
  - piece: The database aborts one of them on its own
    note: It may do so, since neither has promised anything.
  - piece: It voted yes and hears nothing from the coordinator
    note: It waits for a message, not for a lock.
  - piece: The database may not abort it, however long it takes
    note: It has given up that right with its vote.
  reference_answer: A deadlock is a circle inside one database, which it can break itself. A transaction in doubt waits
    for a decision that only comes from outside.
  difficulty: 3
- key: in-doubt-transactions-transfer-1
  concept: in-doubt-transactions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: A, B and C take part in one two-phase commit. B has voted yes, and the coordinator is down. An operator looks
    at the others. What does each finding allow for B?
  groups:
    B can commit:
    - A has committed on the coordinator's order
    B can abort:
    - A voted no
    - C never received the request to prepare
    B must go on waiting:
    - A and C voted yes and heard nothing
  replies:
  - piece: A has committed on the coordinator's order
    note: That order is only given after a decision to commit.
  - piece: A voted no
    note: With one no, the decision cannot be commit.
  - piece: C never received the request to prepare
    note: Without C's vote, commit cannot have been decided.
  - piece: A and C voted yes and heard nothing
    note: The coordinator may have logged either decision, or none.
  reference_answer: A commit needs every yes, and an abort anywhere means there was no commit. If the others are also
    only prepared, the decision is known to the coordinator alone.
  difficulty: 3
- key: avoiding-distributed-transactions-distinguish-1
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A shop must tell its warehouse of each order. The warehouse system is offline for an hour. Design P uses two-phase
    commit between shop and warehouse. Design Q saves the order with a message in an outbox. Which can still accept orders?
  options:
  - text: Only Q
    correct: true
  - text: Only P
    note: P cannot get the warehouse's vote, so no order commits.
  - text: Both
    note: P needs the warehouse to answer before anything is saved for good.
  reference_answer: Two-phase commit needs every part at the moment of the order. An outbox needs only the shop's own
    database, and delivers later.
  difficulty: 3
- key: avoiding-distributed-transactions-transfer-1
  concept: avoiding-distributed-transactions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A relay sends outbox messages 1 to 500 in batches of 50. It marks a batch as sent after all of it has gone out.
    It crashes right after sending message 180, restarts and finishes.
  text: After the restart, the first message it sends is number {{151}}. {{30}} messages reach the receiver twice. In
    all there are {{530}} sends.
  decoys:
  - '181'
  - '50'
  - '500'
  replies:
  - piece: '181'
    gap: 1
    note: The relay only knows what it has marked, and that ends at 150.
  - piece: '50'
    gap: 2
    note: Only 151 to 180 had gone out before the crash.
  - piece: '500'
    gap: 3
    note: That is the number of messages, without the repeats.
  reference_answer: The fourth batch was not marked, so all of it goes again. Receivers must skip repeats.
  difficulty: 3
---

## The move of three offices {#two-phase-commit}
<!-- locator: Idea 1 -->
<!-- concept: two-phase-commit -->
<!-- level: beginner -->

Three offices share their work. They must move on the same day. If one of them stayed behind, nothing would work.

A coordinator organises this in two rounds.

**Round 1.** The coordinator calls each office. "Can you move on Friday? If you say yes, you must keep your word." Each office checks its plans and answers.

**Round 2.** If all have said yes, the coordinator writes "Friday" in the calendar and calls everybody again. "It is final." If one has said no, the coordinator calls everybody too. "It is off."

No office moves after round 1. A "yes" means that it *can*. It does not mean that it *will*.

For databases, this is called **two-phase commit**. The offices are databases that must change something together. The coordinator is a program. The two rounds are **prepare** and **commit**.

<!-- level: intermediate -->

The offices are now two databases, one for stock and one for payments. An order changes both. The coordinator is a program that also has a log on disk.

**Phase 1, prepare**

1. Both databases make their change without committing. Stock goes from 10 to 9.
2. The coordinator asks both whether they can commit.
3. Each writes all it needs to disk and answers "yes". From now on, it may not back out.

**The decision**

4. If all have said "yes", the coordinator writes **commit** to its log. If one says "no" or does not answer in time, it is **abort**.

**Phase 2, commit**

5. The coordinator tells both. If one cannot be reached, it tries again until it gets through.
6. Both commit and release their locks.

There are two points of no return. A database cannot go back after its "yes". The coordinator cannot go back after step 4.

This gives atomicity over several databases. It is not two-phase *locking*, which keeps overlapping transactions apart.

<!-- level: advanced -->

**What it costs.** With $n$ databases, there are about $4n$ messages. Each database gets a question, votes, hears the decision and confirms it. The databases and the coordinator must also flush their logs. All locks are held during these rounds. If the databases are far apart, each round takes a trip across the network.

**Every part must work.** Say that each of 5 systems can be reached 99.9% of the time, independently of the others. Then all 5 can be reached 99.5% of the time. A shared commit is only possible then.

**Two different worlds.**

- *Between different products*, a standard named XA connects databases and message brokers. PostgreSQL offers `PREPARE TRANSACTION`. Its manual says that this command is meant for transaction managers and not for ordinary programs. By default, the feature is off.
- *Inside one distributed database*, the makers control all of the parts. Spanner uses two-phase commit when a transaction writes to several splits of the data. Each split is kept in several copies, and so one lost machine need not stop the protocol.


## The second call does not come {#in-doubt-transactions}
<!-- locator: Idea 2 -->
<!-- concept: in-doubt-transactions -->
<!-- level: beginner -->

You work in one of the three offices. You have said "yes, we can move on Friday". Now you wait for the second call.

It does not come. You call the coordinator, and nobody answers.

You have two choices, and both can be wrong:

- If you **move**, the others may be staying, because one of them said no.
- If you **stay**, the others may be moving, because they were told "final".

You cannot find out by thinking. You have to wait and keep Friday free. If a customer wants Friday, you must say "I do not know yet".

You could ask the other offices. If one of them has had the second call, all is clear. But if they are waiting too, nobody knows.

A database in this position has a transaction **in doubt**. It keeps the rows locked and waits. Everybody else who needs these rows has to wait as well.

<!-- level: intermediate -->

The missing call, traced. Stock and payments have both said "yes".

1. The coordinator writes "commit" to its log.
2. It tells stock. Stock commits and is done.
3. The coordinator crashes. Payments has heard nothing.

**Who can go on, and who has to wait?**

- Stock is finished.
- Payments is **in doubt**. If it aborts, there is a lamp without a payment. It may not guess "commit" either, because it does not know whether stock said "yes".
- Each transaction that needs the locked payment row has to wait too.
- A database that had not voted yet could simply abort.

4. The coordinator starts again and reads its log. It finds "commit" and tells payments.

What if the log has no decision? Then nobody can have been told "commit". The coordinator decides **abort**.

So the databases never end with different results here. But they can stand still. Two-phase commit is called a **blocking** protocol.

<!-- level: advanced -->

**The log of the coordinator is part of your data.** Often the coordinator is a library inside an application server. If its disk is lost, transactions stay in doubt until a person decides. So it needs the same care as a database.

**Orphans in practice.** In PostgreSQL, a prepared transaction survives a restart, keeps its locks and prevents the cleaning up of old row versions. The view `pg_prepared_xacts` lists them. The manual calls it unwise to leave them for long.

**Deciding by hand.** An operator can force a commit or an abort. If the others decided differently, the data no longer agrees. This is called a *heuristic* decision.

**Can one do without the waiting?** Yes, if the decision does not live on one machine. In *Paxos Commit*, Gray and Lamport store it with several machines. The protocol goes on as long as a majority of them works. You will meet this idea under the name consensus.

**Where the picture breaks down:** an office would run out of patience and hire a lawyer. A database in doubt has no sense of time. It waits for days if nobody looks.


## File the note with the order {#avoiding-distributed-transactions}
<!-- locator: Idea 3 -->
<!-- concept: avoiding-distributed-transactions -->
<!-- level: beginner -->

A shop and its warehouse are in two towns. When the shop accepts an order, the warehouse has to know. The two can also do this without a common decision.

- The shop files the order and a note "tell the warehouse" **in the same folder, in one go**.
- Later, somebody goes through the notes and calls the warehouse for each.
- If the line is down, they try again tomorrow. The note is still there.

So the shop never waits for the warehouse. And no order is forgotten.

Sometimes the warehouse cannot deliver. Then the shop has to put it right. It writes to the customer and refunds the money. That is not as clean as if nothing had happened, but it is honest.

In a database, the folder with the notes is called an **outbox**. Putting something right afterwards is called a **compensation**.

<!-- level: intermediate -->

First ask whether you need several systems at all. If orders and stock are tables in **one** database, an ordinary transaction does the job.

If not, the note in the folder becomes a row:

1. One transaction saves order 501 and the outbox row "501 to warehouse".
2. After the commit, a **relay** reads the outbox and sends the message.
3. The relay marks the row as sent.

If the relay crashes between steps 2 and 3, it sends the message again. So messages arrive **at least once**. The warehouse remembers the numbers that it has handled, and it skips a second 501.

If several systems must each do a step, you build a **saga**. Each step is a transaction of its own, and for each one there is a compensation:

- reserve the lamp, or else release it
- charge 50 dollars, or else refund them
- book the courier, or else cancel

If step 3 fails, the compensations of steps 2 and 1 run.

<!-- level: advanced -->

**What you give up.** A saga has no isolation. Between the charge and the refund, everybody can see the charge. Others may act on a state that will be taken back. Common answers are a status such as "pending", or an order of steps in which the hard one comes early.

**What is not free.** Compensations can fail as well. They must be repeated, and so each of them must be safe to run twice. Some steps have no compensation. An email cannot be unsent. Put such steps last.

**Who guides the steps?** Either one program keeps the state of each order, or the services react to each other's messages. The first is easier to follow. The second has no central part, and it is hard to see where an order is stuck.

**Where people disagree.** Some teams avoid two-phase commit everywhere. But a distributed database that runs it for you, with copies of each part, spares you all of this work. The trouble lies in running it yourself between unrelated products.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on distributed transactions.
- [Consensus on transaction commit](https://arxiv.org/abs/cs/0408036): Gray and Lamport explain where two-phase commit blocks, and what helps.
- [PREPARE TRANSACTION](https://www.postgresql.org/docs/current/sql-prepare-transaction.html) in PostgreSQL: the first phase as a command, with clear warnings.
- [Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html): the pattern with a diagram and its pitfalls.
