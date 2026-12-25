---
slug: two-hands-one-tally
title: Two hands on one tally
objectives:
- Say what an isolation level promises and what it leaves open
- Trace what read committed shows to two overlapping transactions
- Find the interleaving that loses an update, and choose a remedy
concepts:
- isolation-levels
- read-committed-isolation
- lost-updates
exercises:
- key: isolation-levels-do-1
  concept: isolation-levels
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two cashiers share one sheet with the total of the day. It says 50 dollars. One has taken 20 and the other
    30. Both read 50 at the same moment. Then each writes their own new total over the old one. What does the sheet
    say in the end?
  options:
  - text: 100 dollars, since both amounts have been added
    note: Each has added only their own amount to 50. Nobody has worked out 100.
  - text: 50 dollars, since the two writes cancel out
    note: Each write replaces the number. None of them brings back 50.
  - text: 70 or 80 dollars, depending on who writes last
    correct: true
  reference_answer: The sheet should say 100. One amount is missing, although each cashier added up correctly. The
    trouble comes from the overlap.
  difficulty: 1
- key: isolation-levels-do-2
  concept: isolation-levels
  kind: check
  dimension: application
  format: blanks
  prompt: Store North has 30 lamps and store South has 12. A report reads one store and then the other. In between,
    a transaction moves 10 lamps from North to South and commits. The report sees each change as soon as it is committed.
  text: 'The report reads North: 30.

    The move sets the stores to 20 and 22 and commits.

    The report reads South: {{22}}.

    Its sum is {{52}}, but there were never more than {{42}} lamps.

    The sum would be right if the report ran {{before or after}} the move.'
  decoys:
  - '12'
  - '32'
  - during
  replies:
  - piece: '12'
    gap: 1
    note: That was the number before the move. The move has been committed since then.
  - piece: '32'
    gap: 2
    note: Add the two numbers that the report has read, 30 and the one above.
  - piece: '42'
    gap: 2
    note: That is the true sum. The report adds an old number and a new one.
  - piece: '52'
    gap: 3
    note: This is what the report says. Moving lamps does not make more of them.
  - piece: during
    gap: 4
    note: That is what happened here. One number is from before the move, and one is from after it.
  reference_answer: Both numbers were true at some moment, but not at the same moment. Each read was fine, and the
    sum was wrong.
  difficulty: 3
- key: isolation-levels-do-3
  concept: isolation-levels
  kind: check
  dimension: application
  format: order
  prompt: Each line says what a transaction may notice of others that run at the same time. Put the lines in order,
    from the weakest protection to the strongest.
  items:
  - You may read changes that are not committed
  - You read committed data, but each query may see newer data
  - All your queries see the data of one moment
  - The result is as if all transactions had run one by one
  replies:
  - piece: You read committed data, but each query may see newer data
    before: You may read changes that are not committed
    note: Whoever reads uncommitted changes may see values that are later undone. That is weaker than seeing committed
      data only.
  - piece: All your queries see the data of one moment
    before: You read committed data, but each query may see newer data
    note: If the data can change between two queries, a sum can mix old and new. One moment for all is a stronger
      promise.
  - piece: The result is as if all transactions had run one by one
    before: All your queries see the data of one moment
    note: Two transactions can see the same moment and still break a rule together. "One by one" excludes that too.
  reference_answer: Their names are read uncommitted, read committed, snapshot isolation and serialisable. Each one
    rules out more errors than the one before.
  difficulty: 3
- key: isolation-levels-do-4
  concept: isolation-levels
  kind: check
  dimension: comprehension
  format: choice
  prompt: The strongest level, serialisable, rules out all errors that come from overlap. Why do many databases start
    with a weaker level?
  options:
  - text: With it, the database forgets some committed transactions
    note: Forgetting is a matter of durability. All levels keep what is committed.
  - text: With it, transactions wait more or have to be repeated
    correct: true
  - text: With it, all of the users see data that is a day old
    note: No level delays data in this way.
  reference_answer: Protection has a price in speed. A weaker level is fine if you know what it lets through and your
    program can live with that.
  difficulty: 2
- key: read-committed-isolation-do-1
  concept: read-committed-isolation
  kind: check
  dimension: comprehension
  format: choice
  prompt: The sign on a shop door has two lines, one for opening and one for closing. Ana is changing both and has
    just written the new opening time. Now Ben comes and wants to put up other hours, also with two new lines. When
    should Ben start?
  options:
  - text: At once, with the line for closing
    note: Ana will write over it a moment later. Then the sign shows Ana's hours, or a mixture.
  - text: When both of Ana's lines are written
    correct: true
  - text: At once, over the new opening time
    note: Then Ana adds a closing time, and the sign shows Ben's opening and Ana's closing.
  reference_answer: Two changes that belong together must not mix with those of somebody else. The second writer waits
    until the first one is done.
  difficulty: 1
- key: read-committed-isolation-do-2
  concept: read-committed-isolation
  kind: check
  dimension: application
  format: blanks
  prompt: The price of BIR is 54, and this is committed. The database is PostgreSQL at *read committed*. Transaction
    A sets the price to 56 but has not committed yet. Transaction B reads the price, and later reads it again.
  text: 'B reads the price and gets {{54}}. B does not have to wait for A.

    Now A commits.

    B, still in the same transaction, reads the price again and gets {{56}}.

    At read committed, two different answers in one transaction are {{allowed}}.'
  decoys:
  - '55'
  - forbidden
  replies:
  - piece: '55'
    gap: 1
    note: Nothing is averaged here. Which price is committed at this moment?
  - piece: '56'
    gap: 1
    note: A has not committed. If A fails now, 56 was never a valid price.
  - piece: '54'
    gap: 2
    note: That was right for the first query. The second query starts after A has committed.
  - piece: forbidden
    gap: 3
    note: B got a committed price both times. The level promises no more than that.
  reference_answer: Each query sees what was committed when the query began. In PostgreSQL, a reader is not blocked
    by a writer. It gets the last committed version.
  difficulty: 2
- key: read-committed-isolation-do-3
  concept: read-committed-isolation
  kind: check
  dimension: application
  format: blanks
  prompt: 'Two editors correct the closing price of ALD. The price is in one table and its source is in another, so
    each transaction writes two rows. The order of the four writes is:


    Editor 1 writes the price 25. Editor 2 writes the price 26. Editor 2 writes the source "estimate". Editor 1 writes
    the source "exchange".'
  text: 'Suppose that nobody has to wait. Then the tables end with the price {{26}} and the source {{exchange}}, and
    these two do not belong together.

    To prevent this, the database locks each changed row until the end of the transaction. So the first write of Editor
    2 has to {{wait}}.

    Editor 1 finishes. Then Editor 2 goes on, and the tables end with 26 and {{estimate}}.'
  decoys:
  - '25'
  - fail
  replies:
  - piece: '25'
    gap: 1
    note: Editor 2 wrote the price after Editor 1.
  - piece: fail
    gap: 3
    note: Editor 2 gets no error. The lock is free as soon as Editor 1 is done.
  - piece: estimate
    gap: 2
    note: Who wrote the source last, if nobody waits?
  - piece: exchange
    gap: 4
    note: Now both writes of Editor 2 come after both writes of Editor 1.
  reference_answer: Writing over a change that is not committed is called a *dirty write*. Row locks prevent it. The
    later editor still wins, but with both rows.
  difficulty: 4
- key: read-committed-isolation-do-4
  concept: read-committed-isolation
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program copies all tables of a shop, one query for each table, at *read committed*. This takes an hour,
    and the shop goes on selling. What can be wrong with the copy?
  options:
  - text: A payment whose order is missing
    correct: true
  - text: A price that was never committed
    note: Each query sees committed data only.
  - text: All sales of this hour are missing
    note: The tables that are copied last contain nearly all of them.
  reference_answer: The orders were copied at the beginning and the payments at the end. A sale in between is in one
    table and not in the other. A copy needs one moment for all tables.
  difficulty: 3
- key: lost-updates-do-1
  concept: lost-updates
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two friends save in one box. A list next to it says "40 dollars". Each puts in 10 dollars, and both go to
    the list at the same moment. What should each of them write, so that the list is right in any case?
  options:
  - text: '"+10" on a new line'
    correct: true
  - text: '"50" in place of the 40'
    note: Both write 50, and 10 dollars are missing from the list.
  - text: The new sum, after one more look at the list
    note: Both can take one more look before either of them writes. Both see 40 again.
  reference_answer: '"+10" says what has changed. It is right whatever the other one adds. A new sum is right only
    if nobody else has written meanwhile.'
  difficulty: 1
- key: lost-updates-do-2
  concept: lost-updates
  kind: check
  dimension: application
  format: blanks
  prompt: A shop has 10 lamps. Ana orders 1, and Ben orders 3 at the same time. The program for each order reads the
    stock, works out the new number in its own memory, and writes it.
  text: 'Ana''s program reads 10. Ben''s program reads 10.

    Ana''s program writes {{9}} and commits.

    Ben''s program writes 7 and commits.

    The stock says 7. With {{4}} lamps sold, it should be {{6}}.

    The update of {{Ana}} is lost.'
  decoys:
  - '3'
  - '7'
  - Ben
  replies:
  - piece: '3'
    gap: 2
    note: That is Ben's order. Ana has bought a lamp too.
  - piece: '6'
    gap: 1
    note: Ana's program has read 10 and knows only of its own order.
  - piece: '9'
    gap: 3
    note: Ben's lamps have left the shop too.
  - piece: '7'
    gap: 3
    note: That is what the stock says now. It leaves out one of the two orders.
  - piece: '7'
    gap: 1
    note: Ana has ordered 1 lamp.
  - piece: Ben
    gap: 4
    note: Ben's program wrote last. Whose number was replaced?
  reference_answer: Ben's program wrote a result that was based on an old 10. It never saw the 9 that it replaced.
    Nobody got an error.
  difficulty: 2
- key: lost-updates-do-3
  concept: lost-updates
  kind: check
  dimension: application
  format: blanks
  prompt: 'The table `stock` has the columns `item` and `units`. An order takes 2 lamps, but only if there are enough.
    Write one statement that is safe even if two orders arrive together. `units` must never fall below 0.


    Three pieces in the bank are mistakes.'
  text: 'UPDATE stock

    SET units = {{units - 2}}

    WHERE item = ''lamp'' AND {{units >= 2}};'
  decoys:
  - '8'
  - units >= 0
  - units > 2
  code: true
  replies:
  - piece: '8'
    gap: 1
    note: The program has read 10 and worked out 8 on its own. If somebody else has sold lamps since then, that sale
      is overwritten.
  - piece: units >= 0
    gap: 2
    note: With 1 lamp left, this lets the order through, and the stock becomes -1.
  - piece: units > 2
    gap: 2
    note: With exactly 2 lamps left, the order is refused, although there are enough.
  - piece: units >= 2
    gap: 1
    note: This is a question whose answer is yes or no. The stock needs a number.
  reference_answer: 'The check and the change are one statement. If a second order arrives, it waits for the row.
    PostgreSQL then checks the condition again with the new number. The program looks at how many rows were changed:
    1 means sold, 0 means not enough.'
  difficulty: 3
- key: lost-updates-do-4
  concept: lost-updates
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two employees may edit the same long product description. A person opens it, works on it for ten minutes
    and saves. How do you prevent lost updates here?
  options:
  - text: Keep a lock on the row until the person saves
    note: If the person goes to lunch, nobody else can save the text for an hour.
  - text: Save only if the version is still the one that was opened
    correct: true
  - text: Let the database add the new text to the old one
    note: For a number, "take 1 off" makes sense. A corrected text cannot be added to the old one.
  reference_answer: The table keeps a version number. If it has changed since the text was opened, the save changes
    no row, and the person is told. This is often called *optimistic locking*.
  difficulty: 3
- key: isolation-levels-recall-1
  concept: isolation-levels
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does serialisable isolation guarantee?
  options:
  - text: The result is as if they ran one at a time
    correct: true
  - text: Transactions really do run one at a time
    note: They may overlap, as long as the result looks the same.
  - text: No transaction is ever aborted by the database
    note: Some methods abort transactions in order to keep the promise.
  reference_answer: It is the strongest level, and the easiest to reason about.
  difficulty: 1
- key: isolation-levels-recall-2
  concept: isolation-levels
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an isolation level tell you?
  options:
  - text: How many transactions the database can run in one second
    note: A stronger level can cost speed, but the level itself is not a number of transactions.
  - text: Which users are allowed to read or change a certain table
    note: That is a matter of access rights.
  - text: Which effects of other running transactions you may notice
    correct: true
  reference_answer: A level is a list of errors that cannot happen. All other errors are your own concern.
  difficulty: 1
- key: isolation-levels-solve-1
  concept: isolation-levels
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A report asks twice, in one transaction, how many seats are free. The first answer is 5. Then a booking
    sets the number to 4 and commits. Then the report asks again.
  typed: true
  accept:
  - - four
    - Four
    - FOUR
  - - five
    - Five
    - FIVE
  - - Committed
    - COMMITTED
    - commited
    - Commited
    - COMMITED
    - comitted
    - Comitted
    - COMITTED
    - committed isolation
    - Committed isolation
    - COMMITTED ISOLATION
  text: 'If each query sees all that is committed so far, the second answer is {{4}}.

    If the whole transaction sees the data of one moment, the second answer is {{5}}.

    The first behaviour is called read {{committed}}, and the second is called snapshot isolation.'
  decoys:
  - '9'
  - uncommitted
  replies:
  - piece: '9'
    gap: 1
    note: The number of seats is replaced, not added up.
  - piece: uncommitted
    gap: 3
    note: The booking had been committed when the report asked again.
  - piece: '5'
    gap: 1
    note: The booking was committed before the second question.
  - piece: '4'
    gap: 2
    note: The booking came after the moment that the report looks at.
  reference_answer: Neither answer is a mistake of the database. Each is what its level promises.
  difficulty: 2
- key: isolation-levels-solve-2
  concept: isolation-levels
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program runs on PostgreSQL at the level "repeatable read". It is moved to MySQL with InnoDB, which has
    a level with the same name. A developer says that the program needs no check. What is the problem?
  options:
  - text: The same name can stand for different guarantees
    correct: true
  - text: MySQL has no isolation levels that could be compared
    note: It has four, and "repeatable read" is even its default.
  - text: Repeatable read is only about how fast a query runs
    note: An isolation level is about what transactions notice of each other.
  reference_answer: If a row has changed since your snapshot, PostgreSQL refuses your update at this level with an
    error. The MySQL manual says that its snapshot covers reads, while an update can touch rows that others committed
    later. So look up what a level does in *your* database.
  difficulty: 4
- key: isolation-levels-solve-3
  concept: isolation-levels
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A database runs at *read committed*. It shows only committed data, and each query sees what is committed
    when the query starts. Which of these can still happen?
  groups:
    Cannot happen:
    - You read a price that is later rolled back
    - You see an order whose transaction failed
    Can still happen:
    - Two equal queries in a transaction give two results
    - A sum mixes an account before and one after a transfer
    - Two programs read 10, and both write 9
  replies:
  - piece: You read a price that is later rolled back
    note: Such a price was never committed.
  - piece: You see an order whose transaction failed
    note: A failed transaction commits nothing.
  - piece: Two equal queries in a transaction give two results
    note: Somebody may commit between the two queries.
  - piece: A sum mixes an account before and one after a transfer
    note: Two queries, two moments. Both see committed data.
  - piece: Two programs read 10, and both write 9
    note: The 10 was committed, so both may read it.
  reference_answer: Read committed protects you from unfinished work. It does not protect you from changes between
    your own steps.
  difficulty: 3
- key: read-committed-isolation-recall-1
  concept: read-committed-isolation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the isolation level *read committed* protect you from?
  options:
  - text: Getting two answers to the same query in one transaction
    note: This can happen, if somebody commits between the two queries.
  - text: Changing a value that somebody else has read before you
    note: Reading leaves no mark that would stop you at this level.
  - text: Reading or overwriting changes that are not committed
    correct: true
  reference_answer: These two errors are called dirty read and dirty write.
  difficulty: 2
- key: read-committed-isolation-recall-2
  concept: read-committed-isolation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In PostgreSQL, one transaction has changed a row and not committed yet. Another one reads this row with
    a plain query. What happens?
  options:
  - text: It waits until the first one commits
    note: PostgreSQL keeps several versions of a row, so a plain query need not wait.
  - text: It gets the last committed version at once
    correct: true
  - text: It gets the new version at once
    note: PostgreSQL never shows uncommitted changes of others, not even at its weakest level.
  reference_answer: Readers do not wait for writers, and writers do not wait for readers.
  difficulty: 2
- key: read-committed-isolation-solve-1
  concept: read-committed-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The price of BIR is 54. Transaction A sets it to 55 and commits. Transaction C sets it to 550 by mistake
    and has not committed. Transaction B reads the price at *read committed*. Then C is rolled back.
  typed: true
  accept:
  - []
  - []
  - - Dirty
    - DIRTY
    - unclean
    - Unclean
    - UNCLEAN
    - uncommitted
    - Uncommitted
    - UNCOMMITTED
  text: 'B has read the price {{55}}.

    In a database that allows reads of uncommitted data, B could have read {{550}}.

    That kind of read is called a {{dirty}} read.'
  decoys:
  - '54'
  - committed
  replies:
  - piece: '54'
    gap: 1
    note: A has changed this price and has committed the change.
  - piece: committed
    gap: 3
    note: 550 was never committed.
  - piece: '550'
    gap: 1
    note: C has not committed.
  - piece: '55'
    gap: 2
    note: The last write came from C.
  reference_answer: Without the protection, B might have sold at a price that officially never existed.
  difficulty: 2
- key: read-committed-isolation-solve-2
  concept: read-committed-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer makes notes on *read committed* in PostgreSQL. One line is wrong. Find it and fix it.
  lines:
  - A query sees no uncommitted changes of others
  - A second writer of a row waits for the first one
  - Two queries in a transaction always see the same data
  - A plain query does not wait for writers
  wrong: 2
  fix: Two queries in a transaction may see different data
  decoys:
  - Two queries in a transaction see the data from its start
  - Two queries in a transaction see their own changes after the commit only
  replies:
  - piece: Two queries in a transaction see the data from its start
    note: That describes the level repeatable read in PostgreSQL. Here, each query looks at a moment of its own.
  - piece: Two queries in a transaction see their own changes after the commit only
    note: A transaction sees its own changes at once.
  reference_answer: At read committed, each statement gets a fresh view of what is committed. If your steps must see
    one moment, choose a stronger level.
  difficulty: 3
- key: read-committed-isolation-solve-3
  concept: read-committed-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A monthly report needs 12 queries, and its numbers must fit together. The shop must go on selling meanwhile.
    What do you do?
  options:
  - text: Run all 12 at read committed, one right after the other
    note: Even a few milliseconds between two queries are enough for a sale.
  - text: Lock all tables of the shop until the report is done
    note: The numbers would fit, but nobody could sell anything until then.
  - text: Run all 12 in one transaction that sees one moment
    correct: true
  reference_answer: In PostgreSQL this is the level repeatable read. The sales go on, and the report does not notice
    them.
  difficulty: 2
- key: lost-updates-recall-1
  concept: lost-updates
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
  - text: A write that is rolled back after an error
    note: A rollback is on purpose, and leaves nothing half-done.
  reference_answer: The second write is based on an old value.
  difficulty: 1
- key: lost-updates-recall-2
  concept: lost-updates
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program reads a row with `SELECT ... FOR UPDATE` in PostgreSQL. What does this do?
  options:
  - text: Others who want to change the row must wait
    correct: true
  - text: It changes the row to the value it had before
    note: It changes nothing. It takes a lock.
  - text: Others can no longer read the row at all
    note: Plain queries still get the last committed version.
  reference_answer: The lock is held until the end of the transaction. So nobody can change the row between your read
    and your write.
  difficulty: 2
- key: lost-updates-solve-1
  concept: lost-updates
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A text has the version number 7. Ana and Ben both open it. Each saves with this rule: write the text and
    add 1 to the version, but only where the version is still 7. Ana saves first.'
  typed: true
  accept:
  - - eight
    - Eight
    - EIGHT
  - - none
    - None
    - NONE
    - 'no'
    - 'No'
    - 'NO'
    - zero rows
    - Zero rows
    - ZERO ROWS
    - zero
    - Zero
    - ZERO
  - - Update
    - UPDATE
    - updates
    - Updates
    - UPDATES
    - write
    - Write
    - WRITE
    - change
    - Change
    - CHANGE
    - edit
    - Edit
    - EDIT
    - save
    - Save
    - SAVE
  text: 'After Ana has saved, the version is {{8}}.

    Ben''s save changes {{0}} rows.

    So Ben''s program knows that it would have caused a lost {{update}}.'
  decoys:
  - '9'
  - '1'
  - version
  replies:
  - piece: '9'
    gap: 1
    note: Only one save has gone through so far.
  - piece: '1'
    gap: 2
    note: Is there still a row with version 7?
  - piece: version
    gap: 3
    note: The version is still there. What would have disappeared is Ana's change.
  reference_answer: The program has to look at the number of changed rows. If it ignores the 0, Ben believes that
    the text is saved.
  difficulty: 3
- key: lost-updates-solve-2
  concept: lost-updates
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'A row holds a text and a version. Save the new text only if nobody has saved since it was read. Return
    the row.


    Example: `save({''text'': ''a'', ''version'': 7}, 6, ''b'')` returns `{''text'': ''a'', ''version'': 7}`.


    Two pieces are mistakes. Leave them out.'
  items:
  - 'def save(row, read_version, text):'
  - "    if row['version'] != read_version:\n        return row"
  - '    row[''text''] = text'
  - "    row['version'] += 1\n    return row"
  code: true
  decoys:
  - "    row['version'] = read_version\n    return row"
  - "    if row['text'] != text:\n        return row"
  replies:
  - piece: "    row['version'] = read_version\n    return row"
    note: 'The version stays the same, so the next old save goes through too. `save({''text'': ''a'', ''version'':
      7}, 7, ''b'')` returns `{''text'': ''b'', ''version'': 7}`.'
  - piece: "    if row['text'] != text:\n        return row"
    note: 'This refuses every change of the text. `save({''text'': ''a'', ''version'': 7}, 7, ''b'')` returns `{''text'':
      ''a'', ''version'': 7}`.'
  - piece: '    row[''text''] = text'
    before: "    if row['version'] != read_version:\n        return row"
    note: 'The text is replaced before the check. `save({''text'': ''a'', ''version'': 7}, 6, ''b'')` returns `{''text'':
      ''b'', ''version'': 7}`.'
  reference_answer: In a real database, the check and the write must be one step, for example one update statement
    that also compares the version. Otherwise, somebody can save between the two.
  difficulty: 4
- key: lost-updates-solve-3
  concept: lost-updates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In PostgreSQL, two transactions run at the level *repeatable read*. Both read a stock of 10. The first writes
    9 and commits. Then the second tries to write 9 to the same row. What happens?
  options:
  - text: It writes 9, and one sale is not counted
    note: That happens at read committed. At this level, PostgreSQL notices that the row has changed since the snapshot.
  - text: PostgreSQL works out that 8 must be meant
    note: The database sees only a 9. It does not know that you took off 1.
  - text: It gets an error and must start again
    correct: true
  reference_answer: The error says "could not serialize access due to concurrent update". The program must repeat
    the whole transaction, with the read. Then it reads 9 and writes 8.
  difficulty: 3
- key: lost-updates-solve-4
  concept: lost-updates
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: In which cases is an update lost?
  groups:
    Lost update:
    - Two clerks open an address, and both save the whole form
    - Two workers read a list, add a name and write the list back
    No lost update:
    - Two programs each send "add 1 to the counter"
    - A clerk sees the price 25 and corrects it to 26
    - A price is changed, and the transaction is rolled back
  replies:
  - piece: Two clerks open an address, and both save the whole form
    note: The second form still contains the old values of all fields that the first clerk changed.
  - piece: Two workers read a list, add a name and write the list back
    note: The second list does not contain the first new name.
  - piece: Two programs each send "add 1 to the counter"
    note: Neither program sends a number that it has read before.
  - piece: A clerk sees the price 25 and corrects it to 26
    note: This clerk knew the value that is being replaced.
  - piece: A price is changed, and the transaction is rolled back
    note: This change was withdrawn on purpose.
  reference_answer: 'Look for three steps: read, work something out, write the result. If somebody else writes in
    between, their update is lost.'
  difficulty: 3
- key: isolation-levels-connect-1
  concept: isolation-levels
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Each of two transactions is atomic. Both read the stock 10, and both write 9. A developer asks how an update
    can be lost when each transaction happens completely or not at all. What is the answer?
  options:
  - text: One of the two was not atomic after all
    note: Both did all of their work. That is why the second one could replace the first.
  - text: Atomicity says nothing about other transactions
    correct: true
  - text: Atomicity only covers transactions with many writes
    note: It covers transactions with one write too. It would not help here either.
  reference_answer: Atomicity is about errors within one transaction. What happens between two of them is a matter
    of isolation.
  difficulty: 3
- key: lost-updates-connect-2
  concept: lost-updates
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A database has two leaders. Each accepts an order for a lamp, reads the stock 10 and writes 9. Later they
    exchange their writes. Why does a row lock on each leader not help?
  options:
  - text: Row locks work for reading and not for writing
    note: They are made for writing. But where is the lock?
  - text: A lock is given back before the row is written
    note: It is held until the end of the transaction.
  - text: Each leader locks only its own copy of the row
    correct: true
  reference_answer: Within one leader, the lock puts the two orders in a line. Between two leaders, nobody waits.
    That is why conflicts between leaders need another remedy, such as merging the changes.
  difficulty: 4
- key: isolation-levels-distinguish-1
  concept: isolation-levels
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: Notes on PostgreSQL. One line takes a level by its name and gets it wrong. Find it and fix it.
  lines:
  - Read committed is the default level.
  - Repeatable read works on one snapshot.
  - Read uncommitted shows unfinished work.
  - Serializable may abort a transaction.
  wrong: 2
  fix: Read uncommitted acts as read committed.
  decoys:
  - Read uncommitted acts as serializable.
  - Read uncommitted cannot be asked for.
  replies:
  - piece: Read uncommitted acts as serializable.
    note: It gives a weaker level than that, not the strongest.
  - piece: Read uncommitted cannot be asked for.
    note: It can be asked for. You get read committed.
  reference_answer: The names are not exact. PostgreSQL has no level that shows uncommitted data.
  difficulty: 3
- key: isolation-levels-transfer-1
  concept: isolation-levels
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Three museum rooms hold 40, 25 and 35 visitors. A report reads them in this order, one query each, at read committed.
    After the first query, a move of 10 from room 3 to room 1 commits. After the second, a move of 5 from room 1 to room
    2 commits. What total does it report?
  answer: 90
  tolerance: 0
  unit: visitors
  reference_answer: It reads 40, then 25, then 35 - 10 = 25, which makes 90. There were always 100 visitors.
  difficulty: 3
- key: read-committed-isolation-distinguish-1
  concept: read-committed-isolation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'A price is 24. A writes 25 and commits a little later. B, at read committed, reads twice in one transaction:
    once before A commits, and once at an unknown time after that first read. Which pairs can B get?'
  groups:
    Possible:
    - 24, then 24
    - 24, then 25
    Impossible:
    - 25, then 25
    - 25, then 24
  replies:
  - piece: 24, then 24
    note: The second read can also come before the commit.
  - piece: 24, then 25
    note: The second read can come after the commit.
  - piece: 25, then 25
    note: The first read comes before the commit, so it gets 24.
  - piece: 25, then 24
    note: The first read cannot see the 25.
  reference_answer: The first read cannot show uncommitted work. The second sees whatever is committed by then, so it
    may differ from the first.
  difficulty: 3
- key: read-committed-isolation-transfer-1
  concept: read-committed-isolation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: Shift 3 has no volunteer. In PostgreSQL at read committed, Ana and then Ben run `UPDATE shifts SET who = me
    WHERE id = 3 AND who IS NULL`, each with their own name. Ben runs it before Ana commits. Then Ana commits.
  text: Ben's update first has to {{wait}}. After Ana's commit it changes {{0}} rows. The shift belongs to {{Ana}}.
  decoys:
  - '1'
  - Ben
  - fail at once
  replies:
  - piece: fail at once
    gap: 1
    note: At this level a second writer of a row does not get an error. It waits.
  - piece: '1'
    gap: 2
    note: After Ana's commit, `who IS NULL` is false.
  - piece: Ben
    gap: 3
    note: Ben's update found nothing left to change.
  reference_answer: The second writer waits, then checks the condition again on the committed row. It no longer holds.
  difficulty: 3
- key: lost-updates-distinguish-1
  concept: lost-updates
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A database has no locks at all. Which cases are a dirty write, and which a lost update?
  groups:
    Dirty write:
    - Ben overwrites Ana's price before Ana commits
    - Ben moves a booking that Ana has not yet committed
    Lost update:
    - Both read 5 likes. Ana commits 6, then Ben writes 6
    - Ana reads a list, Ben saves to it, Ana saves her copy
  replies:
  - piece: Ben overwrites Ana's price before Ana commits
    note: Ana's change was not finished.
  - piece: Ben moves a booking that Ana has not yet committed
    note: Ben wrote over a row of an unfinished transaction.
  - piece: Both read 5 likes. Ana commits 6, then Ben writes 6
    note: Ana had committed. Ben's number came from an old read.
  - piece: Ana reads a list, Ben saves to it, Ana saves her copy
    note: Ben's save was complete. Ana's copy did not contain it.
  reference_answer: 'A dirty write lands on a change that is not committed yet. A lost update can happen although every
    write is committed before the next one starts: the writer worked from an old read.'
  difficulty: 3
- key: lost-updates-transfer-1
  concept: lost-updates
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Six programs each want to add one name to a list with a version number. In each round, all that remain read
    at the same moment, then each saves only if the version is unchanged. One succeeds, the others try again. How many
    saves are attempted in all?
  answer: 21
  tolerance: 0
  unit: attempts
  reference_answer: 6 + 5 + 4 + 3 + 2 + 1 = 21. Compare and set loses nothing, but under a crowd much work is repeated.
  difficulty: 3
---

## When work overlaps {#isolation-levels}
<!-- locator: Idea 1 -->
<!-- concept: isolation-levels -->
<!-- level: beginner -->

Two people count the visitors of a museum, each at another door. They share one sheet with a number.

For each visitor they read the number, add 1 and write the new number.

If one of them finishes before the other begins, all is well. The number goes from 10 to 11, and then to 12.

But if both read 10 at the same time, both write 11. One visitor is missing.

You could allow only one person at a time near the sheet. That is safe, but there will be a queue.

Databases have the same trouble. Thousands of transactions overlap. The database can keep them strictly apart, or it can let some of them mix and be faster.

How strictly it does this is the **isolation level**. A weak level is quick and lets some errors through. You have to know which ones.

<!-- level: intermediate -->

The two at the doors are two transactions. An isolation level says what each may notice of the other. Take a report that adds up 500 and 200 while a transfer moves 100:

1. The report reads savings: 500.
2. The transfer writes 400 and 300 and commits.
3. The report reads the current account: 300. Its sum is 800.

The right sum is 700. Whether this can happen depends on the level:

- **Read uncommitted:** you may even see changes that are not committed.
- **Read committed:** you see committed data only, but each query looks at a new moment. The 800 is possible.
- **Snapshot isolation:** all your queries look at one moment. The sum is 700.
- **Serialisable:** the result is as if the transactions had run one after another.

The errors have names too. The 800 is called **read skew**. Later in this lesson you meet the **lost update**, and in the next one **write skew**.

<!-- level: advanced -->

**The names are unreliable.** The SQL standard describes four levels by three errors that they must prevent. A well-known paper of 1995 showed that this description is ambiguous and leaves out important errors. Databases use the names in their own way:

- PostgreSQL has three different levels. If you ask for *read uncommitted*, you get read committed. Its *repeatable read* is snapshot isolation.
- MySQL with InnoDB starts with *repeatable read*. Plain reads use a snapshot, but an update can touch rows that were committed after it.
- Oracle has a level named *serializable* that works on a snapshot of the start of the transaction. The researchers who built the serialisable level of PostgreSQL point out that this is not truly serialisable.

So ask what a level prevents, not what it is called.

**The default matters most.** Few programs set a level. They run with what the database chooses, and that is read committed in PostgreSQL, Oracle and SQL Server.

**Errors from weak isolation are hard to find.** They need an unlucky moment. A test with one user never shows them.


## Only what is finished {#read-committed-isolation}
<!-- locator: Idea 2 -->
<!-- concept: read-committed-isolation -->
<!-- level: beginner -->

On the wall hangs the price list of the shop. A colleague is writing a new one at the desk. It is full of crossed-out numbers.

A customer asks for a price. You look at the wall and not at the desk. The new list does not count until it hangs on the wall.

That is one half of the rule: **read only what is finished**.

The other half is about writing. Two colleagues should not write on the same new list at the same time, or the prices of one stand next to the notes of the other. The second one waits until the first is done.

A database with **read committed** follows both halves:

- The list on the wall is the last **committed** version.
- The list on the desk is a change that is not committed.
- The wait is a **lock** on the row.

But look out. If you look at the wall twice, a new list may have been put up in between.

<!-- level: intermediate -->

The wall and the desk are two versions of a row. The price of ALD is 24. Read committed in PostgreSQL works like this:

1. A sets the price to 25. The database keeps both versions, 24 and 25, and locks the row for other writers.
2. B reads the price. A has not committed, so B gets 24. B does not wait.
3. A commits.
4. B reads again and gets 25.

Two errors are ruled out:

- **Dirty read:** seeing a change that is not committed. If A had failed after step 2, a 25 would have been a price that never existed.
- **Dirty write:** writing over a change that is not committed. If B had wanted to set the price to 26 in step 2, B would have waited for A.

One thing is not ruled out. B asked twice and got 24 and 25. This is a **non-repeatable read**. For one short query it does not matter. For a report of many queries it does.

<!-- level: advanced -->

**Each statement has its own moment.** In PostgreSQL at this level, a single query sees one consistent state, even if it runs for minutes. The next query sees a newer one. That is why you should let one query do as much of the work as possible.

**What an update does after waiting.** Say that the stock is 1, and two orders run `UPDATE stock SET units = units - 1 WHERE item = 'lamp' AND units > 0`. The second waits. When the first has committed, PostgreSQL checks the condition again on the new version of the row. The stock is 0, and so nothing is changed. The rule is kept without any extra lock.

**Another way to build it.** SQL Server can use locks for reads at this level. Then a reader waits for a writer. With the option `READ_COMMITTED_SNAPSHOT`, it reads versions instead.

**Where the picture breaks down:** everybody sees when a new list is put on the wall. A program is not told that the value it read a moment ago has changed. It goes on with the old one.


## The number you read is old {#lost-updates}
<!-- locator: Idea 3 -->
<!-- concept: lost-updates -->
<!-- level: beginner -->

The sheet says 10. Two visitors come in at two doors.

- Ana reads 10. Ana now thinks: 11.
- Ben reads 10. Ben now thinks: 11.
- Ana writes 11.
- Ben writes 11.

Two visitors came, and the number went up by 1. Ana's entry has disappeared. Ben did not see it and wrote over it.

Nobody made a mistake in adding up. The number in Ben's head was already **old** when it was written down.

There are three ways out:

- **Make a stroke** and write no number. Two strokes are always two.
- **Hold the pen.** Whoever wants to change the number takes the pen first. The other has to wait before reading.
- **Look again** before writing. If the number is no longer 10, start from the beginning.

This error is called a **lost update**. It can happen wherever a program reads, works something out and writes the result.

<!-- level: intermediate -->

The sheet is now a row: lamps, 10 units. Two orders arrive together at read committed:

1. Ana's order reads 10. Ben's order reads 10.
2. Ana's order writes 9 and commits.
3. Ben's order writes 9 and commits.

The stock says 9, and 2 lamps are sold. It should be 8. The three ways out:

- **Atomic update** (the stroke): `SET units = units - 1`. The database does the reading and the writing in one step.
- **Lock** (the pen): `SELECT ... FOR UPDATE`. Ben's read waits until Ana commits. Then it returns 9.
- **Compare and set** (look again): `... WHERE version = 7`. If nothing was changed, somebody else was faster.

Some databases also notice the error themselves. At repeatable read, PostgreSQL stops Ben's write with an error, and the program has to repeat the whole transaction.

Take the atomic update whenever the change can be said in one statement. It needs no second trip to the database.

<!-- level: advanced -->

**Where it hides.** Many libraries that turn rows into objects load an object, change it and save it. That is read, work out, write. Check whether your library offers a version field, and whether it is switched on.

**Do not count on the level.** PostgreSQL detects a lost update at repeatable read. According to its manual, MySQL reads from a snapshot at the level of this name, but its updates work on the newest committed row. An atomic update or an explicit lock works in both.

**Locks need an order.** If one transaction locks lamps and then desks, and another locks desks and then lamps, both can wait for each other for ever. The database ends such a **deadlock** by aborting one. Lock in the same order everywhere.

**Compare and set needs care.** Comparing the value itself can mislead. The stock may have gone from 10 to 9 and back to 10. A version number only grows, so it cannot be fooled in this way.

**Several leaders.** Locks and atomic updates protect one copy. With two leaders for one row, you are back at write conflicts.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on weak isolation levels.
- [Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) in PostgreSQL: each level with examples, and what an update does after waiting.
- [A critique of ANSI SQL isolation levels](https://arxiv.org/abs/cs/0701157): the paper of 1995 that put the errors and their names in order.
