---
slug: two-doctors-on-call
title: Two doctors on call
objectives:
- Say which version of a row a transaction on a snapshot sees
- Explain why a consistent snapshot can still break a shared rule
- Compare three ways to enforce a rule over several rows
concepts:
- snapshot-isolation
- write-skew
- enforcing-shared-rules
exercises:
- key: snapshot-isolation-do-1
  concept: snapshot-isolation
  kind: check
  dimension: comprehension
  format: choice
  prompt: At 9:00, you take a photo of a shelf with 40 books and start to write a list from the photo. At 9:20, somebody
    borrows a book. At 9:40, your list is finished. How many books are on the list?
  options:
  - text: 39, as at 9:40
    note: You wrote the list from the photo. Has the photo changed?
  - text: 40, as at 9:00
    correct: true
  - text: It depends on how far you were at 9:20
    note: That would be so if you had stood at the shelf.
  reference_answer: The list fits one moment exactly, and it is 40 minutes old. Both facts are typical of a snapshot.
  difficulty: 1
- key: snapshot-isolation-do-2
  concept: snapshot-isolation
  kind: check
  dimension: application
  format: blanks
  prompt: A database keeps old versions of a row and notes when each was committed. BIR was set to 54 at moment 20.
    A report takes its snapshot at moment 31. At moment 35, a transaction sets BIR to 56 and commits.
  text: 'The report reads BIR and gets {{54}}, since the other version was committed {{after}} its snapshot.

    A new report starts at moment 40. It reads BIR and gets {{56}}.

    While the first report runs, the database has to keep {{2}} versions of this row.'
  decoys:
  - before
  - '1'
  - '55'
  replies:
  - piece: before
    gap: 2
    note: 35 is later than 31.
  - piece: '1'
    gap: 4
    note: If only the newest version were kept, what would the first report read?
  - piece: '55'
    gap: 1
    note: The report gets one version and not an average.
  - piece: '56'
    gap: 1
    note: This version was committed at moment 35. The snapshot is from moment 31.
  - piece: '54'
    gap: 3
    note: This report starts after the change was committed.
  reference_answer: Nothing was copied when the report started. It only remembers its moment and picks the right version
    of each row.
  difficulty: 2
- key: snapshot-isolation-do-3
  concept: snapshot-isolation
  kind: check
  dimension: application
  format: blanks
  prompt: 'A row has several versions. Each is a pair: the moment of its commit and the price. The oldest comes first.
    Return the price that a transaction sees if its snapshot was taken at the moment `snapshot`.


    Example: `visible([(5, 24), (13, 25)], 12)` returns `24`.


    Three pieces in the bank are mistakes.'
  text: "def visible(versions, snapshot):\n    seen = None\n    for committed, price in versions:\n        if {{committed\
    \ <= snapshot}}:\n            {{seen = price}}\n    return {{seen}}"
  decoys:
  - committed > snapshot
  - seen = committed
  - price
  code: true
  replies:
  - piece: committed > snapshot
    gap: 1
    note: This takes the versions that came after the photo. `visible([(5, 24), (13, 25)], 12)` returns `25`.
  - piece: seen = committed
    gap: 2
    note: This keeps the moment and not the price. `visible([(5, 24), (13, 25)], 12)` returns `5`.
  - piece: price
    gap: 3
    note: This is always the last version in the list, whether it may be seen or not. `visible([(5, 24), (13, 25)],
      12)` returns `25`.
  reference_answer: Of all versions that were committed up to the snapshot, the newest one counts. If there is none,
    the row does not exist for this transaction.
  difficulty: 3
- key: snapshot-isolation-do-4
  concept: snapshot-isolation
  kind: check
  dimension: comprehension
  format: choice
  prompt: In PostgreSQL, a report runs for six hours in one transaction on a snapshot. The shop goes on selling. What
    is the price of this?
  options:
  - text: Sales have to wait until the report ends
    note: Writers do not wait for a reader on a snapshot.
  - text: The report becomes less and less exact
    note: It stays exact for the moment of its snapshot. It just gets older.
  - text: Old row versions cannot be cleaned up
    correct: true
  reference_answer: The report might still need the old versions, so the database must keep them. With many changes,
    the tables grow. So keep long reports off the main database, or cut them into parts.
  difficulty: 3
- key: write-skew-do-1
  concept: write-skew
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A museum has two guards, and one of them must always be at the door. At the same moment, each sees the
    other at the door and goes for a coffee. A visitor says: "Each of you should have looked twice." Would this have
    helped?'
  options:
  - text: Yes, the second look shows that the other has gone
    note: Only if the other has already left. Here, both leave at the same moment.
  - text: Yes, since one of them did not look carefully
    note: Both looked, and both were right about what they saw.
  - text: No, both could have seen each other twice
    correct: true
  reference_answer: More looking does not help if nothing has changed yet. The danger lies between the last look and
    the moment of leaving.
  difficulty: 1
- key: write-skew-do-2
  concept: write-skew
  kind: check
  dimension: application
  format: blanks
  prompt: A shop has two tills, and at least one must be open. The table `tills` has two rows, and both say "open".
    In PostgreSQL, two transactions run at the level *repeatable read*. Each counts the open tills. If the count is
    at least 2, Dana's transaction closes till 1, and Chidi's closes till 2.
  text: 'Dana''s transaction counts {{2}}. Chidi''s transaction counts the same.

    Dana''s transaction changes the row of {{till 1}}. Chidi''s transaction changes the row of {{till 2}}.

    Both commit. PostgreSQL reports {{no error}}.

    The number of open tills is now {{0}}.'
  decoys:
  - '1'
  - an error
  replies:
  - piece: '1'
    gap: 1
    note: Neither of the two has changed anything yet.
  - piece: '1'
    gap: 5
    note: Look at both rows. Which till is still open?
  - piece: an error
    gap: 4
    note: At this level, PostgreSQL checks whether two transactions changed the *same* row. Did they?
  - piece: till 2
    gap: 2
    note: That is the till that Chidi closes.
  reference_answer: Both snapshots were consistent and correct. The rule needs both rows together, and no single row
    was changed twice.
  difficulty: 2
- key: write-skew-do-3
  concept: write-skew
  kind: check
  dimension: application
  format: blanks
  prompt: Two transactions run on snapshots. Amir's transaction read that Berg is on call, and then signed Amir off.
    Berg's transaction read that Amir is on call, and then signed Berg off. Is there an order, one after the other,
    that gives the same result?
  text: 'Amir''s transaction still saw Berg on call. So it must have run {{before}} Berg''s transaction.

    Berg''s transaction still saw Amir on call. So Berg''s transaction must have run first.

    Both cannot be true. The two dependencies form a {{cycle}}.

    If Amir''s transaction had really run first, Berg''s transaction would have counted {{1}} and would have left
    Berg {{on call}}.'
  decoys:
  - after
  - '2'
  - off call
  replies:
  - piece: after
    gap: 1
    note: After Berg's transaction, Berg would be off call. But Amir's transaction saw Berg on call.
  - piece: '2'
    gap: 3
    note: Amir would already be signed off.
  - piece: off call
    gap: 4
    note: The rule asks for at least one doctor.
  reference_answer: Each one relied on a row that the other one changed. No order explains what both of them saw.
    This is the mark of write skew.
  difficulty: 4
- key: write-skew-do-4
  concept: write-skew
  kind: check
  dimension: comprehension
  format: choice
  prompt: A room must not be booked twice. Each booking looks for rows with the same room and time, finds none, and
    inserts a new row. A developer wants to lock all rows that the search finds. Does this help?
  options:
  - text: Yes, since a lock always stops the second one
    note: A lock is on a row. Which row would that be, when the room is still free?
  - text: No, since the search finds no rows to lock
    correct: true
  - text: No, since rows can be locked for reading only
    note: Rows can be locked for changes too. But there must be a row.
  reference_answer: The danger is a row that does not exist yet. It is called a *phantom*. You need a lock on something
    that exists already, such as the row of the room, or a rule in the database.
  difficulty: 3
- key: enforcing-shared-rules-do-1
  concept: enforcing-shared-rules
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two flatmates share one car. They want a double booking to be impossible, even if both book in a hurry.
    What helps most?
  options:
  - text: Two lists, which they compare on Sundays
    note: The comparison finds a double booking for Saturday after both have made plans.
  - text: A rule that everybody thinks twice before booking
    note: Both can think twice and still write down the same day.
  - text: A calendar with room for one name on each day
    correct: true
  reference_answer: The form itself has no place for a second name. A database can do the same with a uniqueness rule.
  difficulty: 1
- key: enforcing-shared-rules-do-2
  concept: enforcing-shared-rules
  kind: check
  dimension: application
  format: blanks
  prompt: One lamp is in stock. Each reservation is a row of its own. In PostgreSQL at *read committed*, each transaction
    first locks the row of the lamp in the table `stock`. Then it counts the reservations. If there are none, it inserts
    one. Ana's transaction gets the lock first.
  text: 'Ben''s transaction asks for the same lock and has to {{wait}}.

    Ana''s transaction counts {{0}} reservations, inserts a row and commits. This frees the lock.

    Now Ben''s transaction gets the lock and counts {{1}}.

    Ben''s order is {{refused}}.'
  decoys:
  - go on
  - '2'
  - accepted
  replies:
  - piece: go on
    gap: 1
    note: Two transactions cannot hold this lock at the same time.
  - piece: '2'
    gap: 3
    note: Only Ana's transaction has inserted a row so far.
  - piece: '1'
    gap: 2
    note: Nobody has inserted a reservation yet.
  - piece: '0'
    gap: 3
    note: Ana's row is committed, and Ben's count starts after that.
  - piece: accepted
    gap: 4
    note: There is one lamp, and it is taken.
  reference_answer: The row of the lamp is the one key. Both must have it *before* they count. It works only if every
    program that reserves lamps does the same.
  difficulty: 2
- key: enforcing-shared-rules-do-3
  concept: enforcing-shared-rules
  kind: check
  dimension: application
  format: blanks
  prompt: 'There are 3 lamps. Change how reservations are stored, so that the database itself refuses a fourth one:
    each reservation gets one of the units 1, 2 or 3. Different units may go to different customers, but no unit may
    be given away twice.


    Three pieces in the bank are mistakes.'
  text: "CREATE TABLE reservations (\n  item TEXT,\n  unit INTEGER CHECK ({{unit BETWEEN 1 AND 3}}),\n  customer TEXT,\n\
    \  {{UNIQUE (item, unit)}}\n);"
  decoys:
  - unit > 0
  - UNIQUE (item)
  - UNIQUE (item, customer)
  code: true
  replies:
  - piece: unit > 0
    gap: 1
    note: This accepts unit 4, and there are only 3 lamps.
  - piece: UNIQUE (item)
    gap: 2
    note: Then there can be only one reservation for lamps in all. Units 2 and 3 can never be reserved.
  - piece: UNIQUE (item, customer)
    gap: 2
    note: Ana and Ben are different customers, so both can get unit 1.
  reference_answer: The rule about a count has become a rule about single rows, and a database can enforce that at
    every isolation level. If two customers try the same unit, one of them gets an error and tries another unit.
  difficulty: 4
- key: enforcing-shared-rules-do-4
  concept: enforcing-shared-rules
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team protects its on-call rule with serialisable isolation. Sometimes PostgreSQL now stops a transaction
    with a serialisation error. What must the program do?
  options:
  - text: Repeat only the last write of the transaction
    note: The decision to write came from the old count. This count is what may be wrong now.
  - text: Repeat the whole transaction, with the check
    correct: true
  - text: Report to the doctor that signing off is not allowed
    note: Perhaps it is allowed. The error only says that this attempt overlapped with another.
  reference_answer: The second attempt reads the new state and decides again. Without such a loop, users see errors
    that are not theirs.
  difficulty: 3
- key: snapshot-isolation-recall-1
  concept: snapshot-isolation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A transaction runs under snapshot isolation. What do its queries see?
  options:
  - text: The data of one moment, plus its own changes
    correct: true
  - text: The newest committed data for each new query
    note: That is read committed.
  - text: All changes, including those not yet committed
    note: That would be a dirty read.
  reference_answer: The rest of the world stands still for this transaction. That is ideal for reports and backups.
  difficulty: 1
- key: snapshot-isolation-recall-2
  concept: snapshot-isolation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How can a database give every transaction its own snapshot without copying all data?
  options:
  - text: It lets only one transaction read at a time
    note: Then no snapshot would be needed, and all others would wait.
  - text: It keeps several versions of each changed row
    correct: true
  - text: It makes a full copy of all tables at each start
    note: With a large database, each transaction would take hours to start.
  reference_answer: This is called multiversion concurrency control, or MVCC. A transaction needs only a few numbers
    to know which versions it may see.
  difficulty: 2
- key: snapshot-isolation-solve-1
  concept: snapshot-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Savings holds 500 dollars and the current account 200. A report starts under snapshot isolation and reads
    savings. Then a transfer moves 100 dollars from savings to the current account and commits. Then the report reads
    the current account.
  typed: true
  accept:
  - []
  - []
  - []
  text: 'The report reads {{200}} for the current account.

    Its sum is {{700}}.

    If the report read savings once more now, it would get {{500}}.'
  decoys:
  - '300'
  - '800'
  - '400'
  replies:
  - piece: '300'
    gap: 1
    note: This is the value after the transfer. When was the snapshot taken?
  - piece: '800'
    gap: 2
    note: You would get this sum if you mixed the time before the transfer with the time after it.
  - piece: '400'
    gap: 3
    note: The transfer was committed after the snapshot.
  reference_answer: All reads come from before the transfer, so the sum is right. At read committed, the same report
    could have said 800.
  difficulty: 2
- key: snapshot-isolation-solve-2
  concept: snapshot-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In PostgreSQL, a report runs at the level *repeatable read* from 14:00 to 14:20. A manager complains that
    a sale of 14:10 is missing. The sale was committed. What do you answer?
  options:
  - text: The report shows the state of 14:00
    correct: true
  - text: The report will show it if it runs longer
    note: However long it runs, its snapshot stays the same.
  - text: The sale was lost and must be entered again
    note: It is in the database. The next report will show it.
  reference_answer: A snapshot is consistent, not current. The time of the snapshot belongs in the headline of the
    report.
  difficulty: 2
- key: snapshot-isolation-solve-3
  concept: snapshot-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer makes notes on snapshot isolation with several row versions. One line is wrong. Find it and
    fix it.
  lines:
  - Readers do not make writers wait
  - Writers do not make readers wait
  - Two writers of one row do not make each other wait
  - Old versions are removed when nobody needs them
  wrong: 2
  fix: A second writer of one row has to wait
  decoys:
  - A second writer of one row works on its own copy
  - A second writer of one row waits for all readers
  replies:
  - piece: A second writer of one row works on its own copy
    note: Then one of the two results would have to be thrown away in the end.
  - piece: A second writer of one row waits for all readers
    note: Readers have their old versions and are in nobody's way.
  reference_answer: Versions solve the trouble between readers and writers. Two writers of the same row still need
    a line. In PostgreSQL, the second one gets an error at the level repeatable read if the first one commits.
  difficulty: 3
- key: write-skew-recall-1
  concept: write-skew
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is write skew?
  options:
  - text: Two transactions change one row, and one change is lost
    note: That is a lost update.
  - text: One transaction reads a change that is not committed yet
    note: That is a dirty read.
  - text: Two transactions break a rule by changing different rows
    correct: true
  reference_answer: Both read the same facts, each changes something else, and only the two changes together do harm.
  difficulty: 2
- key: write-skew-recall-2
  concept: write-skew
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Snapshot isolation stops two transactions that change the same row. Why does it not stop write skew?
  options:
  - text: The two transactions write to different rows
    correct: true
  - text: The two transactions see uncommitted data
    note: Both see committed data only, and it is consistent.
  - text: The two transactions run one after the other
    note: Then the second would see the first change, and the rule would hold.
  reference_answer: The conflict lies between what one has read and what the other has written. Plain snapshot isolation
    does not look at that.
  difficulty: 2
- key: write-skew-solve-1
  concept: write-skew
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two transactions run under snapshot isolation and overlap. Each checks a rule that covers several rows,
    and then changes one row. Complete the explanation of write skew.
  typed: true
  accept:
  - - Snapshot
    - SNAPSHOT
    - view
    - View
    - VIEW
    - state
    - State
    - STATE
    - version
    - Version
    - VERSION
    - picture
    - Picture
    - PICTURE
    - copy
    - Copy
    - COPY
    - image
    - Image
    - IMAGE
    - snap shot
    - Snap shot
    - SNAP SHOT
    - snapshots
    - Snapshots
    - SNAPSHOTS
  - - Different
    - DIFFERENT
    - distinct
    - Distinct
    - DISTINCT
    - separate
    - Separate
    - SEPARATE
    - two different
    - Two different
    - TWO DIFFERENT
    - other
    - Other
    - OTHER
    - various
    - Various
    - VARIOUS
    - differing
    - Differing
    - DIFFERING
    - two separate
    - Two separate
    - TWO SEPARATE
    - unrelated
    - Unrelated
    - UNRELATED
    - disjoint
    - Disjoint
    - DISJOINT
  - - Constraint
    - CONSTRAINT
    - invariant
    - Invariant
    - INVARIANT
    - rule
    - Rule
    - RULE
    - condition
    - Condition
    - CONDITION
    - business rule
    - Business rule
    - BUSINESS RULE
    - requirement
    - Requirement
    - REQUIREMENT
    - constraints
    - Constraints
    - CONSTRAINTS
    - rules
    - Rules
    - RULES
    - invariants
    - Invariants
    - INVARIANTS
    - integrity rule
    - Integrity rule
    - INTEGRITY RULE
    - integrity constraint
    - Integrity constraint
    - INTEGRITY CONSTRAINT
  text: 'Both transactions read a consistent {{snapshot}} of the data.

    They then update {{different}} rows, so the database sees no conflict between the writes.

    Together, they may break a shared {{constraint}}.'
  decoys:
  - log
  - the same
  - index
  replies:
  - piece: log
    gap: 1
    note: A log lists changes one after another. What shows the data of one moment?
  - piece: the same
    gap: 2
    note: Then the database would notice that one row was changed twice.
  - piece: index
    gap: 3
    note: An index only helps to find rows. What can two sensible decisions break together?
  reference_answer: Seeing a consistent state is not enough. The state must also stay true until you commit.
  difficulty: 2
- key: write-skew-solve-2
  concept: write-skew
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: One lamp is left. Each reservation is a row of its own. Two transactions overlap under snapshot isolation.
    Each counts the reservations, finds 0, and inserts one row. How many reservations can there be when both are finished,
    if the database allows everything that snapshot isolation allows?
  options:
  - text: 1, because the second one sees the first
    note: The second one looks at its snapshot. There, the count is still 0.
  - text: 2, and no error is reported
    correct: true
  - text: 0, because the two stop each other
    note: They insert two different rows, so neither one is in the way of the other.
  reference_answer: Under snapshot isolation, both commit. If they had run one after the other, the second would have
    counted 1 and stopped.
  difficulty: 3
- key: write-skew-solve-3
  concept: write-skew
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer says: "We use snapshot isolation. Every transaction sees consistent data, so nothing can go
    wrong." Which case shows that this is false?'
  options:
  - text: Two guests each insert a booking for one room
    correct: true
  - text: A report runs while money is moved
    note: The report sees one moment, so its sum is right.
  - text: A price is read and then rolled back
    note: A snapshot contains committed data only.
  reference_answer: Both guests see a free room, and each inserts a row of their own. Consistent reads do not make
    the common result consistent.
  difficulty: 2
- key: write-skew-solve-4
  concept: write-skew
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Several pairs of transactions overlap. Each pair causes an error. Which kind of error is it?
  groups:
    Lost update:
    - Both read the stock 10 and write 9 to its row
    - Both load one customer card and save all of it
    Write skew:
    - Each books the last seat with a new row of its own
    - Each takes 80 dollars from one of two accounts that must hold 100 together
    - Each of two guards sees the other on duty and signs off
  replies:
  - piece: Both read the stock 10 and write 9 to its row
    note: Both write to one row. The second write covers the first.
  - piece: Both load one customer card and save all of it
    note: Both write to one card.
  - piece: Each books the last seat with a new row of its own
    note: Both rows are kept. Nothing was overwritten.
  - piece: Each takes 80 dollars from one of two accounts that must hold 100 together
    note: Both withdrawals are stored, in two rows. The sum is what breaks.
  - piece: Each of two guards sees the other on duty and signs off
    note: Each changes only their own row.
  reference_answer: Ask whether they wrote the same thing. If so, one write is lost. If they wrote different things
    and a common rule is broken, it is write skew.
  difficulty: 2
- key: enforcing-shared-rules-recall-1
  concept: enforcing-shared-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A rule covers several rows. Why can the row that a transaction changes be the wrong one to lock?
  options:
  - text: A transaction is not able to lock any of the rows that it changes
    note: It locks them anyway. That does not help if the other one uses another row.
  - text: A lock on a row stops working when the transaction reads another row
    note: It lasts until the end of the transaction.
  - text: The other transaction changes another row and never meets the lock
    correct: true
  reference_answer: The lock must be on something that all of them need, such as the one row of the shift or of the
    product.
  difficulty: 2
- key: enforcing-shared-rules-recall-2
  concept: enforcing-shared-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these makes the database refuse a double booking at every isolation level?
  options:
  - text: A uniqueness rule on room and time slot
    correct: true
  - text: A count of the bookings before each insert
    note: Under weak levels, two transactions can count at the same time.
  - text: A comment in the code that explains the rule
    note: The database does not read it.
  reference_answer: A declared rule holds for each program and each level. It works if you can say the rule about
    single rows.
  difficulty: 2
- key: enforcing-shared-rules-solve-1
  concept: enforcing-shared-rules
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop sells a few items of which only one or two are left. It has a table `stock` with the number of units.
    No item may be sold twice. Many orders come at the same time. Which design is the simplest that is safe at *read
    committed* in PostgreSQL?
  options:
  - text: Read the units, and write the new number if it is above 0
    note: Two orders can read 1 at the same time. Both write 0, and both have sold the lamp.
  - text: Take 1 off in one statement, only where units are above 0
    correct: true
  - text: Insert the order, then count and delete it if it is too many
    note: Two orders can insert at once, count each other and both give up. Or each misses the other.
  reference_answer: The check and the change are one step on one row. If no row was changed, the item is sold out.
    Save the order in the same transaction.
  difficulty: 3
- key: enforcing-shared-rules-solve-2
  concept: enforcing-shared-rules
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A hotel stores each booking as a row of its own, and room 12 must not be booked twice for one night. In
    PostgreSQL at *read committed*, two guests may ask at the same moment. Put the steps of a safe transaction in
    order.
  items:
  - Begin a transaction
  - Lock the row of room 12 in the table of rooms
  - Search for bookings of room 12 for this night
  - If there are none, insert the booking
  - Commit
  decoys:
  - Lock the bookings that the search has found
  replies:
  - piece: Lock the bookings that the search has found
    note: For a free room, the search finds none. Both guests lock nothing, and both go on.
  - piece: Search for bookings of room 12 for this night
    before: Lock the row of room 12 in the table of rooms
    note: Another guest may insert a booking after your search and before your lock. You would not see it.
  - piece: Lock the row of room 12 in the table of rooms
    before: Begin a transaction
    note: The lock lasts until the end of its transaction. Without a transaction around all steps, it is gone at once.
  reference_answer: The row of the room is what both guests share. The lock comes before the search, so the second
    guest searches after the first one has committed.
  difficulty: 3
- key: enforcing-shared-rules-solve-3
  concept: enforcing-shared-rules
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A clinic stores the number of doctors on call in one row, with the rule `CHECK (doctors >= 1)`. The number
    is 2. In PostgreSQL at *read committed*, two doctors sign off at the same time. Each transaction takes 1 off the
    number.
  typed: true
  accept:
  - - one
    - One
    - ONE
  - - Wait
    - WAIT
    - queue
    - Queue
    - QUEUE
    - be blocked
    - Be blocked
    - BE BLOCKED
    - block
    - Block
    - BLOCK
    - pause
    - Pause
    - PAUSE
    - stop
    - Stop
    - STOP
    - hold
    - Hold
    - HOLD
  - - zero
    - Zero
    - ZERO
  - - Refuses
    - REFUSES
    - rejects
    - Rejects
    - REJECTS
    - forbids
    - Forbids
    - FORBIDS
    - blocks
    - Blocks
    - BLOCKS
    - prevents
    - Prevents
    - PREVENTS
    - stops
    - Stops
    - STOPS
    - denies
    - Denies
    - DENIES
    - refuse
    - Refuse
    - REFUSE
    - reject
    - Reject
    - REJECT
    - prohibits
    - Prohibits
    - PROHIBITS
    - fails
    - Fails
    - FAILS
    - disallows
    - Disallows
    - DISALLOWS
    - declines
    - Declines
    - DECLINES
  text: 'The first transaction makes the number {{1}}.

    The second one has to {{wait}} for the row until the first one commits.

    Then it tries to make the number {{0}}, and the rule {{refuses}} this.'
  decoys:
  - '2'
  - continue
  - allows
  replies:
  - piece: '2'
    gap: 1
    note: One doctor has signed off.
  - piece: continue
    gap: 2
    note: Two transactions cannot change one row at the same time.
  - piece: '1'
    gap: 3
    note: The first transaction has been committed. What is one less than the number now?
  - piece: allows
    gap: 4
    note: The rule asks for at least 1.
  reference_answer: The shared rule now lives in one row, so both transactions must meet there. The price is that
    the number must be changed each time a doctor comes or goes.
  difficulty: 3
- key: write-skew-connect-1
  concept: write-skew
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Transactions A and B both sold the last lamp. In case 1, both wrote 0 to the row of the lamp. In case 2,
    both inserted a reservation. PostgreSQL runs at *repeatable read*. In which case does it stop one of them by itself?
  options:
  - text: Only in case 1, where both change one row
    correct: true
  - text: Only in case 2, where both insert a new row
    note: Two new rows are not in each other's way. This is write skew, and this level lets it through.
  - text: In both, since both start from a snapshot
    note: The snapshot decides what they read. The check looks at rows that were changed.
  reference_answer: At this level, a lost update leads to an error, and write skew does not. So how you store the
    rule decides whether the level helps you.
  difficulty: 4
- key: enforcing-shared-rules-connect-2
  concept: enforcing-shared-rules
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop has two leaders, one in Europe and one in Asia. Each accepts reservations. The table has a uniqueness
    rule on item and unit. Ana reserves unit 1 in Europe, and Ben reserves unit 1 in Asia before the two have exchanged
    their data. What happens?
  options:
  - text: Asia refuses Ben, since the rule holds everywhere
    note: Asia has not heard of Ana's reservation. It can check only what it has.
  - text: Both leaders refuse until they can reach each other
    note: Then they would have to ask each other for each write. These leaders do not.
  - text: Each leader accepts, and the conflict shows up later
    correct: true
  reference_answer: A rule protects as far as the database that checks it can see. For the last lamp, one place has
    to decide.
  difficulty: 4
- key: snapshot-isolation-distinguish-1
  concept: snapshot-isolation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these does snapshot isolation rule out, and which can still happen under it, although serialisable
    isolation would stop them?
  groups:
    Ruled out:
    - A report sees half of a transfer
    - A read of a change that is later rolled back
    Can still happen:
    - Both doctors on call sign off
    - One free room gets two new booking rows
  replies:
  - piece: A report sees half of a transfer
    note: All its reads come from one moment.
  - piece: A read of a change that is later rolled back
    note: A snapshot holds committed data only.
  - piece: Both doctors on call sign off
    note: Each writes another row, so no clash is seen.
  - piece: One free room gets two new booking rows
    note: Each search found nothing, and the two rows differ.
  reference_answer: A snapshot gives every read one committed moment. It does not notice that a decision rests on data
    that others are changing.
  difficulty: 3
- key: snapshot-isolation-transfer-1
  concept: snapshot-isolation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A row has versions committed at moments 2, 5, 9, 14, 17, 21 and 30. It is now moment 40. Two old transactions
    still run, with snapshots at 10 and 20. No other old snapshot exists. Which versions can be cleaned away?
  options:
  - text: 2, 5, 14 and 21
    correct: true
  - text: 2, 5, 9, 14, 17 and 21
    note: 9 and 17 are what the two old snapshots see.
  - text: Only 2 and 5
    note: 'No snapshot sees 14 or 21 either: 17 is newer than 14 at 20, and 21 is too new for it.'
  reference_answer: The snapshot at 10 needs version 9, that at 20 needs 17, and new ones need 30. No one can see the
    others.
  difficulty: 3
- key: write-skew-distinguish-1
  concept: write-skew
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which cases are read skew, and which are write skew?
  groups:
    Read skew:
    - A report counts 100 dollars twice during a transfer
    - A backup has an order's new items and its old total
    Write skew:
    - Both guards read "two on duty" and both leave
    - Two payments from two accounts break a joint limit
  replies:
  - piece: A report counts 100 dollars twice during a transfer
    note: The accounts are right. Only the report is wrong.
  - piece: A backup has an order's new items and its old total
    note: The database is right. The copy mixes two moments.
  - piece: Both guards read "two on duty" and both leave
    note: The rule is now broken in the data.
  - piece: Two payments from two accounts break a joint limit
    note: Each was allowed on what it read. Together they are not.
  reference_answer: Read skew is a wrong view of data that is fine. Write skew leaves the data itself breaking a rule.
  difficulty: 3
- key: write-skew-transfer-1
  concept: write-skew
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A team's budget is 1,000 dollars, and 700 are spent. Two transactions run under snapshot isolation and overlap.
    Each adds up the expense rows, sees room for 200, and inserts its own row of 200. What is the total spent afterwards?
  answer: 1100
  tolerance: 0
  unit: dollars
  reference_answer: Both saw 700, and the two new rows do not collide. 700 + 200 + 200 = 1,100, which is over the budget.
  difficulty: 3
- key: enforcing-shared-rules-distinguish-1
  concept: enforcing-shared-rules
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A new colleague writes a script that inserts bookings. It takes no locks and sets no isolation level. Which
    protection still stops it from booking a room twice for a night?
  options:
  - text: '`UNIQUE (room, night)` on the bookings'
    correct: true
  - text: The app locks the room's row before booking
    note: The script never asks for that lock.
  - text: The app books at the level serializable
    note: The script runs at a weaker level and is not tracked in the same way.
  reference_answer: A declared constraint is checked for every writer. A lock or an isolation level helps only the programs
    that use it.
  difficulty: 3
- key: enforcing-shared-rules-transfer-1
  concept: enforcing-shared-rules
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: An album may have many photos but at most one cover (`is_cover = 1`). Other albums have covers of their own.
    The database must refuse a second cover. Find the wrong line and fix it.
  code: true
  lines:
  - CREATE UNIQUE INDEX one_cover
  - ON photos (album, id)
  - WHERE is_cover = 1;
  wrong: 1
  fix: ON photos (album)
  decoys:
  - ON photos (is_cover)
  - ON photos (id, is_cover)
  replies:
  - piece: ON photos (is_cover)
    note: Then only one album in the whole table can have a cover.
  - piece: ON photos (id, is_cover)
    note: Each photo has its own `id`, so two covers in one album both pass.
  reference_answer: A unique index over only the cover rows allows one such row per album and leaves ordinary photos alone.
  difficulty: 3
---

## A photo of the data {#snapshot-isolation}
<!-- locator: Idea 1 -->
<!-- concept: snapshot-isolation -->
<!-- level: beginner -->

A big noticeboard hangs in a hall. All day, people pin up notes, move them and take them down. You want to count them. It takes half an hour.

If you count at the board, a note may move from the part that you have not seen to the part that you have finished. You miss it.

So you take a **photo** and count at your desk. The photo shows the board at one moment. Your number is right for that moment.

And nobody had to stop. You are not in the way of the others, and they are not in yours.

A database can do this for each transaction. The photo is called a **snapshot**, and the behaviour is called **snapshot isolation**.

There is one catch. The photo does not change, but the board does. If you decide something from the photo, the board may say something else by then.

<!-- level: intermediate -->

The database takes no real photo. It keeps **versions**. Each version of a row carries a mark that says when it was committed.

1. At moment 5, ALD = 24 is committed.
2. At moment 12, a report starts. Its snapshot is 12.
3. At moment 13, ALD = 25 is committed. The old version stays.
4. The report reads ALD. The version of 13 is too new. It takes the one of 5 and gets 24.
5. A transaction that starts at moment 14 gets 25.

The rule is: *of all versions committed up to my snapshot, take the newest.* My own changes count as well.

So readers and writers do not wait for each other. This method is called **multiversion concurrency control**, or MVCC.

Two *writers* of the same row are another matter. In PostgreSQL at repeatable read, the second one waits. If the first commits, the second gets an error and must start again.

<!-- level: advanced -->

**In PostgreSQL**, the level is called *repeatable read*. The snapshot is taken at the first query and not at `BEGIN`. A snapshot is a list of transactions that were finished at this moment, not a time on a clock. In SQL Server, the level is called *snapshot*, and it has to be allowed for each database first.

**The cost.** Each update leaves an old version behind. PostgreSQL cleans up with `VACUUM`, but not while a transaction could still need the version. One forgotten transaction can make tables grow for days.

**What it is good for.** Reports, exports and backups. A transaction that only reads never gets a serialisation error at this level in PostgreSQL.

**What it does not promise.** All that you read belongs together. But it says nothing about whether it is still true when you commit.

**Where the picture breaks down:** a photo lies on your desk, and nobody else is affected. A transaction usually writes something back to the board, and it does so on the basis of the old photo. This is where the next idea begins.


## Each was right, and nobody is there {#write-skew}
<!-- locator: Idea 2 -->
<!-- concept: write-skew -->
<!-- level: beginner -->

A clinic has a rule. At least one doctor must be on call at night.

Tonight, Dr Amir and Dr Berg are on call. Both feel ill.

- Dr Amir looks at the list. Two names. "One may go." Dr Amir crosses out Amir.
- At the same moment, Dr Berg looks at the list. Two names. "One may go." Dr Berg crosses out Berg.

Now nobody is on call.

Who made the mistake? Neither. Both checked the rule, and both saw the truth. But each relied on the other to stay.

If one had gone first, the second would have seen one name only and would have stayed.

In a database, the two doctors are two transactions. The list is a table with one row for each doctor. This error is called **write skew**. Both wrote something sensible, and only the two together broke the rule.

<!-- level: intermediate -->

The two doctors as transactions, both on a snapshot. The rows at the start: Amir on, Berg on.

1. Amir's transaction reads both rows. Two on call.
2. Berg's transaction reads both rows. Two on call.
3. Amir's transaction sets the row Amir to off.
4. Berg's transaction sets the row Berg to off.
5. Both commit without an error. The rows now say Amir off, Berg off.

Why does the database not notice? Under snapshot isolation, it checks whether two transactions have changed the **same** row. Here, each has changed its own.

The pattern has always three steps:

- **Read** several rows and check a rule.
- **Decide** from what you have read.
- **Write** something that changes the answer to step 1 for others.

You find it in room bookings, in limits on spending and in the last item of a stock. In a **lost update**, both write the same row, and one write disappears. In write skew, both writes stay.

<!-- level: advanced -->

**Why no order fits.** Amir's transaction relied on the row Berg, which the other one changed. So it must come first. Berg's transaction relied on the row Amir. So that one must come first too. The dependencies form a **cycle**. No order, one after the other, gives this result. The execution is not serialisable.

**Phantoms.** With reservations as rows of their own, the check reads rows that are *missing*. There is nothing that could be locked. An insert by one transaction changes the result of a search by another.

**It is not rare by nature.** The two transactions only need to overlap. On a busy evening, with the last ticket for a concert, they do.

**What people say about it.** Many developers believe that no dirty reads, no repeated reads with new results and no phantoms make a database serialisable. The authors of PostgreSQL's serialisable level call this a common misconception, and they use two doctors as the simplest counterexample.

**Which levels stop it?** In PostgreSQL, only `SERIALIZABLE`. In SQL Server, `SERIALIZABLE` does it with locks on ranges. Check your own database.


## One key for the list {#enforcing-shared-rules}
<!-- locator: Idea 3 -->
<!-- concept: enforcing-shared-rules -->
<!-- level: beginner -->

The clinic wants to be sure that its rule holds. There are three ways.

- **Check afterwards.** Everybody signs off as they like. An assistant compares what each of them relied on. If two decisions do not fit together, one is taken back, and this doctor must look again.
- **One key.** The list is in a locked box with one key. You need the key before you may look. The second doctor looks only when the first has finished.
- **Change the form.** The form gets a field "doctor on call tonight", and it must not be empty. Nobody can leave without writing another name there.

The first way costs repeated work. The second costs waiting. The third needs a clever form.

In a database, these are called **serialisable isolation**, a **lock on a shared record**, and a **constraint**. All three make sure that the second doctor decides with full knowledge.

<!-- level: intermediate -->

The three ways for the last lamp, when each reservation is a row of its own:

**1. Serialisable isolation with retries.** Both count 0 and insert. The database notices that each relied on what the other changed, and aborts one. Its program repeats the *whole* transaction, counts 1 and stops.

**2. Lock a shared record first.** The reservations of the lamp do not exist yet, but the lamp does.

- Ana's transaction locks the row of the lamp.
- Ben's transaction wants this lock and waits.
- Ana's counts 0, inserts and commits.
- Ben's gets the lock, counts 1 and stops.

**3. Store the rule in another way.** Number the units and declare `UNIQUE (item, unit)`. Or keep the number of free units in one row with `CHECK (units >= 0)`. Now both transactions must meet at one row or one key, and the database refuses the second.

Is the rule about one row or one key? Then choose 3. It holds for every program and every level.

<!-- level: advanced -->

**What each remedy asks of you:**

- *Serialisable:* all transactions that touch the rule must use this level, and all need a retry loop. Under heavy conflict, much work is repeated. You need no analysis of single cases.
- *Lock:* every program must take the same lock before it checks. One forgotten script breaks the rule. In PostgreSQL, use it at read committed. At repeatable read, your snapshot may be older than the lock, and then you count old data.
- *Constraint:* the strongest guard, but not every rule fits. In PostgreSQL, `CHECK` sees only its own row. For bookings that must not overlap, an exclusion constraint compares ranges of time.

**A counter is a copy.** The number of free units repeats what the reservations say. Change both in one transaction.

**Where the picture breaks down:** two doctors in a clinic might call each other before they leave. A database cannot rely on that. Transactions do not know of each other, and each acts on what it has read. What people settle with a phone call must be a lock, a check or a rule here.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on snapshot isolation and write skew.
- [Serializable snapshot isolation in PostgreSQL](https://vldb.org/pvldb/vol5/p1850_danrkports_vldb2012.pdf): section 2 explains write skew in two pages.
- [Data consistency checks at the application level](https://www.postgresql.org/docs/current/applevel-consistency.html) in PostgreSQL: serialisable transactions compared with explicit locks.
- [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) in PostgreSQL: what a rule can and cannot say.
