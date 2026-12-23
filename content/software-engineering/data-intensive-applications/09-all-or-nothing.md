---
slug: all-or-nothing
title: Transactions
objectives:
- Explain what atomicity protects you from
- Recognise a lost update and write skew
concepts:
- atomic-transactions
- isolation-levels
exercises:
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
- key: atomic-transactions-recall-2
  concept: atomic-transactions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which letter of ACID says that committed data survives a crash?
  options:
  - text: D, for durability
    correct: true
  - text: A, for atomicity
    note: That is about all or nothing.
  - text: C, for consistency
    note: That is about your rules for the data.
  reference_answer: After COMMIT, the data has been stored safely.
  difficulty: 1
- key: atomic-transactions-apply-1
  concept: atomic-transactions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An order is saved, and then a confirmation email is sent, all inside one transaction. The transaction
    rolls back at the end. What is the result?
  options:
  - text: An email about a missing order
    correct: true
  - text: Neither the order nor the email
    note: The database cannot call back an email.
  - text: An order without an email
    note: The order is what was rolled back.
  reference_answer: Record the email to be sent in the database, and send it after the commit.
  difficulty: 2
- key: isolation-levels-recall-1
  concept: isolation-levels
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does serializable isolation guarantee?
  options:
  - text: The result is as if they ran one at a time
    correct: true
  - text: Transactions really do run one at a time
    note: They may overlap, as long as the result looks the same.
  - text: No transaction is ever aborted
    note: Some methods abort transactions in order to keep the promise.
  reference_answer: It is the strongest level, and the easiest to reason about.
  difficulty: 1
- key: isolation-levels-recall-2
  concept: isolation-levels
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a lost update?
  options:
  - text: One write replaces another it never saw
    correct: true
  - text: A write that is lost when the disk fails
    note: That would be a failure of durability.
  - text: A write that is rolled back
    note: A rollback is on purpose, and leaves nothing half-done.
  reference_answer: The second write is based on an old value.
  difficulty: 1
- key: isolation-levels-apply-1
  concept: isolation-levels
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two workers both read stock = 1, both sell, and both write stock = 0. Which statement avoids this?
  options:
  - text: Subtract 1 from stock where stock is above 0
    correct: true
  - text: Update stock to 0 once more, to be sure
    note: The item has already been sold twice.
  - text: Read the stock twice before writing
    note: Both workers can still read 1 both times.
  reference_answer: The check and the change are now one step, so the second worker finds no stock to take.
  difficulty: 2
- key: isolation-levels-connect-1
  concept: isolation-levels
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A meeting room must never be double-booked. Each booking checks for overlaps, then adds a *new row*, under
    snapshot isolation. Is that safe?
  options:
  - text: No, since both can add a row for the same time
    correct: true
  - text: Yes, since a transaction is all or nothing
    note: Atomicity does not stop two transactions from both succeeding.
  - text: Yes, since neither one overwrites the other's row
    note: That is just why the database notices no conflict.
  reference_answer: This is write skew. Use serializable isolation, or a constraint that forbids overlaps.
  difficulty: 3
- key: atomic-transactions-do-1
  concept: atomic-transactions
  kind: check
  dimension: application
  format: order
  prompt: Move 100 euros safely.
  items:
  - Begin the transaction
  - Take 100 from the first account
  - Add 100 to the second account
  - Commit
  reference_answer: Until the commit, a crash undoes everything. After it, everything is permanent.
  difficulty: 2
- key: atomic-transactions-do-2
  concept: atomic-transactions
  kind: check
  dimension: application
  format: sort
  prompt: Which letter of ACID is it?
  groups:
    Atomicity:
    - No half-done transfer after an error
    Isolation:
    - Two bookings at once do not disturb each other
    Durability:
    - Committed data is still there after a power cut
  reference_answer: The C, consistency, is mostly about rules that your own code must keep.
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
  reference_answer: A commit in the middle makes the first half permanent. A crash after it loses 100 euros.
  difficulty: 2
- key: isolation-levels-do-1
  concept: isolation-levels
  kind: check
  dimension: application
  format: order
  prompt: Two workers cause a lost update. Put the events in order.
  items:
  - 'Worker A reads the counter: 5'
  - 'Worker B reads the counter: 5'
  - Worker A writes 6
  - Worker B writes 6, and A's change is lost
  reference_answer: Both worked from the same old value. The counter should be 7.
  difficulty: 2
- key: isolation-levels-do-2
  concept: isolation-levels
  kind: check
  dimension: application
  format: order
  prompt: Put these isolation levels in order, from the weakest to the strongest.
  items:
  - Read committed
  - Snapshot isolation
  - Serializable
  reference_answer: Stronger levels rule out more errors, and usually cost more.
  difficulty: 2
- key: isolation-levels-solve-3
  concept: isolation-levels
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which kind of error is it?
  groups:
    Lost update:
    - Two editors save the same page, and one version disappears
    Write skew:
    - Two doctors each see that the other is on call, and both sign off
  reference_answer: In a lost update both write the same thing. In write skew they write different things and together
    break a rule.
  difficulty: 2
---

## All of it or none of it {#atomic-transactions}
<!-- locator: Idea 1 -->
<!-- concept: atomic-transactions -->
<!-- level: beginner -->

You move 100 euros from savings to your current account. Step one takes the money out. Then the power fails. Step two never runs. Where is your money?

A **transaction** ties the steps together. Either both happen, or it is as if neither had. There is no "half".

If anything goes wrong, the database rolls everything back, and you can safely try again.

<!-- level: intermediate -->

The letters **ACID**:

- **Atomicity**: all the writes take effect, or none does.
- **Consistency**: your own rules hold, such as "debits equal credits". This is mostly the job of your code.
- **Isolation**: transactions that run at the same time do not get in each other's way.
- **Durability**: once committed, data survives a crash.

`BEGIN` starts a transaction. `COMMIT` makes it permanent. `ROLLBACK` undoes it.

<!-- level: advanced -->

Retrying is not always harmless. If the commit worked but the reply was lost, a retry does the work twice, unless you remove duplicates, for instance by means of a unique request id. And if the cause was overload, retries add to it: limit them and wait longer each time.

Side effects outside the database, such as an email, are not rolled back. A common answer is the **outbox** pattern: write "send this email" into a table in the same transaction, and let another process send it later.


## Two people, one seat {#isolation-levels}
<!-- locator: Idea 2 -->
<!-- concept: isolation-levels -->
<!-- level: beginner -->

Two people look at the same cinema seat. Both see "free". Both click "book". Now there is one seat and two tickets.

Each did everything right. The trouble is that they did it *at the same time*.

Databases can keep transactions apart as if they ran one after another. But strict separation costs speed. So there are levels, and with weaker levels you must know what can go wrong.

<!-- level: intermediate -->

From weak to strong:

- **Read committed**: you never see data that is not committed yet.
- **Snapshot isolation**: your transaction sees the whole database as it was at one moment.
- **Serializable**: the result is the same as if transactions had run one at a time.

A **lost update**: two transactions read 5, both add 1, both write 6. It should be 7. Remedies: an atomic update such as `SET n = n + 1`, or a lock with `SELECT ... FOR UPDATE`.

<!-- level: advanced -->

**Write skew** slips through snapshot isolation. Two doctors are on call, and one must always stay. At the same moment both check "are there two of us?", see yes, and sign off. They changed *different* rows, so no update is lost, and yet the rule is broken.

Names are unreliable. "Repeatable read" means snapshot isolation in PostgreSQL, and something different in other databases. Serializable can be reached by really running one at a time, by two-phase locking, or by serializable snapshot isolation, which lets transactions run and aborts those that would conflict.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on transactions.
- [PostgreSQL: Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html).
