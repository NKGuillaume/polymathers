---
slug: as-if-one-copy
title: As if there were one copy
objectives:
- State what a system promises if it behaves like a single copy
- Decide whether a small history of reads and writes respects real-time order
- Name the tasks that need this promise and what it costs
concepts:
- linearizability
- checking-a-history
- where-one-copy-matters
exercises:
- key: linearizability-do-1b
  concept: linearizability
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop has one price sheet on the wall. Between 10:00 and 10:05, a clerk changes a price on it from 24 to
    25. Ben looks at the sheet once, at 10:03. Nobody else looks. Which price can Ben see?
  options:
  - text: Only 24, since the clerk has not finished yet
    note: The clerk may have written the new number at 10:01 and then put the pen away.
  - text: Only 25, since the clerk began at 10:00
    note: The clerk may have looked for a pen until 10:04.
  - text: Either 24 or 25; both are in order
    correct: true
  reference_answer: The sheet changes at one moment between 10:00 and 10:05. Ben does not know this moment. So during
    the change, both answers are right. After it, only one is.
  difficulty: 1
- key: linearizability-do-2b
  concept: linearizability
  kind: check
  dimension: application
  format: blanks
  prompt: A leader has two followers. The price of ALD is 24 everywhere. Follow the times and fill in what the readers
    get.
  text: 'Second 0 to 4: a write sets the price to 25. The leader and follower 1 have it. Follower 2 does not have
    it yet.

    Second 5: Ana reads from follower 1 and gets {{25}}.

    Second 7: Ben reads from follower 2 and gets {{24}}.

    Ben''s read began {{after}} Ana''s read had ended.

    So this system does {{not behave}} like a single copy.'
  decoys:
  - '26'
  - before
  - behave
  replies:
  - piece: '26'
    gap: 1
    note: Nobody has written this number.
  - piece: before
    gap: 3
    note: Compare second 7 with second 5.
  - piece: behave
    gap: 4
    note: On one sheet, could the old price come back after somebody had seen the new one?
  - piece: '24'
    gap: 1
    note: Follower 1 has the new price already.
  - piece: '25'
    gap: 2
    note: The new price has not reached follower 2.
  reference_answer: Each follower gave its best answer. Only when the two answers are put side by side does the fault
    show.
  difficulty: 2
- key: linearizability-do-3
  concept: linearizability
  kind: check
  dimension: application
  format: order
  prompt: In a system that is not linearizable, a reader gets an old price. Put the events in order.
  items:
  - The leader stores the new price
  - Follower 1 receives the new price
  - Ana reads the new price from follower 1
  - Ana tells Ben about the new price
  - Ben reads the old price from follower 2
  decoys:
  - Follower 2 receives the new price
  replies:
  - piece: Follower 2 receives the new price
    note: Then Ben would get the new price from it.
  - piece: Follower 1 receives the new price
    before: The leader stores the new price
    note: In this system, all changes go through the leader first.
  - piece: Ana reads the new price from follower 1
    before: Follower 1 receives the new price
    note: Follower 1 can only give out what it has.
  - piece: Ana tells Ben about the new price
    before: Ana reads the new price from follower 1
    note: Until then, Ana does not know it.
  reference_answer: Ben's read began after Ana's had ended, and yet it returned an older value. If Ana had said nothing,
    nobody would have noticed. The promise was broken all the same.
  difficulty: 2
- key: linearizability-do-4
  concept: linearizability
  kind: check
  dimension: comprehension
  format: choice
  prompt: A system copies each write to all three copies *before* it says "done". Any copy may answer reads. A write
    is under way and has reached copy 1 but not copy 2. Is this system linearizable?
  options:
  - text: No, two reads during the write can go back in time
    correct: true
  - text: Yes, since after "done" all of the copies are the same
    note: After "done", yes. But what if Ana reads copy 1 now, and Ben reads copy 2 a moment later?
  - text: Yes, since the write has not yet been confirmed
    note: The promise holds during the write as well. Once a reader has seen the new value, nobody may get the old
      one.
  reference_answer: Waiting for all copies helps a great deal, but it does not close this gap. For example, the copies
    could refuse to answer until they know that the write is finished everywhere.
  difficulty: 4
- key: checking-a-history-do-1
  concept: checking-a-history
  kind: check
  dimension: comprehension
  format: choice
  prompt: One price sheet hangs in a room. The price on it is changed once, from 24 to 25. Ana is in the room from
    9:00 to 9:20 and reports 25. Ben is in the room from 9:10 to 9:30 and reports 24. Each of them looked at the sheet
    only once. Can both be right?
  options:
  - text: No, since Ana came first and saw the newer price
    note: Ana *entered* first. When did each of them look at the sheet?
  - text: Yes, if Ben looked at the sheet before Ana did
    correct: true
  - text: Yes, but only if there were two different sheets
    note: One sheet is enough. Both were in the room from 9:10 to 9:20.
  reference_answer: Say that Ben looks at 9:12, the price changes at 9:14 and Ana looks at 9:16. If visits overlap,
    the order of the looks is open.
  difficulty: 2
- key: checking-a-history-do-2
  concept: checking-a-history
  kind: check
  dimension: application
  format: blanks
  prompt: 'The price is 24. A write of 25 lasts from second 2 to 8. These are the only operations: read 1 from 0 to
    3 gives 24, read 2 from 4 to 6 gives 25, and read 3 lasts from 7 to 9. Find out which value read 3 must return
    in a linearizable system.'
  text: 'Read 1 returned 24, so it took effect {{before}} the write.

    Read 2 returned 25, so it took effect {{after}} the write.

    Read 2 ended at second 6, and read 3 started at second {{7}}, so read 3 comes later than read 2.

    So read 3 must return {{25}}.'
  decoys:
  - at the same time as
  - '8'
  - '24'
  replies:
  - piece: at the same time as
    gap: 1
    note: Each operation gets its own moment. On which side of the write does a reader still see 24?
  - piece: '8'
    gap: 3
    note: This is when the write ended. When did read 3 begin?
  - piece: '24'
    gap: 4
    note: Then the price would go back after read 2 had seen 25.
  reference_answer: Read 3 overlaps the write. By itself, it could have returned 24. Read 2 settles the matter.
  difficulty: 3
- key: checking-a-history-do-3
  concept: checking-a-history
  kind: check
  dimension: application
  format: sort
  prompt: The price is 24 at the start. Each history below is complete, and the numbers are seconds. Which histories
    could come from a single copy, and which could not?
  groups:
    Possible with one copy:
    - Write 25 from 0 to 10, read 24 from 2 to 4, read 25 from 5 to 7
    - Write 25 from 0 to 3, read 24 from 2 to 6
    Not possible:
    - Write 25 from 0 to 10, read 25 from 2 to 4, read 24 from 5 to 7
    - Write 25 from 0 to 3, read 24 from 4 to 6
  replies:
  - piece: Write 25 from 0 to 10, read 24 from 2 to 4, read 25 from 5 to 7
    note: Let the write take effect between 4 and 5. Then both reads fit.
  - piece: Write 25 from 0 to 3, read 24 from 2 to 6
    note: The read overlaps the write from 2 to 3. It can take effect first.
  - piece: Write 25 from 0 to 10, read 25 from 2 to 4, read 24 from 5 to 7
    note: The new price was seen by second 4. What does the second read say?
  - piece: Write 25 from 0 to 3, read 24 from 4 to 6
    note: The write had ended before the read began.
  reference_answer: Look for a moment for each operation, inside its own time. If you find one for all, the history
    is linearizable. One single way is enough.
  difficulty: 3
- key: checking-a-history-do-4
  concept: checking-a-history
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A team runs a test with 10,000 operations. A checker finds that the history is linearizable. The team writes:
    "Our database is linearizable." What is wrong with this?'
  options:
  - text: The checker should have used the clocks of all the servers
    note: It needs the start and end as seen by the clients. The rest does not matter.
  - text: A history with 10,000 operations can never be linearizable
    note: It can. A single copy produces such histories of any length.
  - text: The test shows only that this one run had no fault
    correct: true
  reference_answer: One bad history proves a fault. A good history proves nothing about the next run. This is why
    such tests also cut networks and stop machines, to provoke rare cases.
  difficulty: 3
- key: where-one-copy-matters-do-1
  concept: where-one-copy-matters
  kind: check
  dimension: comprehension
  format: choice
  prompt: A cinema sells tickets at two counters. Each counter also has a poster with the films of the week. For which
    of these do both counters have to look at the same up-to-date list?
  options:
  - text: For the films on the poster
    note: If one poster is changed an hour later, nobody is harmed.
  - text: For the names of the staff at each counter
    note: Each counter needs only its own. The two do not get in each other's way.
  - text: For the seats that are still free
    correct: true
  reference_answer: 'If both counters sell seat 12, two people stand in front of one seat. Ask each time: what is
    the worst that an old value can do?'
  difficulty: 1
- key: where-one-copy-matters-do-2
  concept: where-one-copy-matters
  kind: check
  dimension: application
  format: blanks
  prompt: A shop asks for two pieces of information. Reading from the leader takes 80 ms, because it is far away.
    Reading from a copy nearby takes 5 ms, and the copy may be a few seconds behind. A page shows both pieces.
  text: 'The number of people who liked a lamp may be a little old, so it is read from {{the copy nearby}} and takes
    {{5}} ms.

    Whether the last lamp is still free is decided by {{the leader}}.

    Read one after the other, the two take {{85}} ms.'
  decoys:
  - '80'
  - both, and the first answer counts
  replies:
  - piece: '80'
    gap: 4
    note: Add both times.
  - piece: both, and the first answer counts
    gap: 3
    note: The copy nearby would nearly always be first, and it may be behind.
  - piece: the copy nearby
    gap: 3
    note: It may be a few seconds behind. Somebody else may have bought the lamp by then.
  - piece: the leader
    gap: 1
    note: This would work, and it would take 80 ms for a number that need not be exact.
  reference_answer: You need not choose one guarantee for the whole system. Choose it for each question.
  difficulty: 2
- key: where-one-copy-matters-do-3
  concept: where-one-copy-matters
  kind: check
  dimension: application
  format: sort
  prompt: Must everybody see one up-to-date value, or may a copy be a little behind?
  groups:
    Must be up to date:
    - Who holds the lock for the price import
    - Whether a user name is still free
    - Whether the balance covers this withdrawal
    May be a little behind:
    - How often a product page was viewed
    - A list of new recipes
    - The average rating of a lamp
  replies:
  - piece: Who holds the lock for the price import
    note: Two copies with different answers would give two workers the right.
  - piece: Whether a user name is still free
    note: Two copies that are behind could both say "free".
  - piece: Whether the balance covers this withdrawal
    note: With an old balance, the same money could be spent twice.
  - piece: How often a product page was viewed
    note: Nobody decides anything on the last few views.
  - piece: A list of new recipes
    note: A recipe that appears ten seconds later does no harm.
  - piece: The average rating of a lamp
    note: One rating more or less hardly changes the average.
  reference_answer: 'The first group has one thing in common: there can be only one winner, and the decision is final.'
  difficulty: 2
- key: where-one-copy-matters-do-4
  concept: where-one-copy-matters
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A service saves a new product photo in a store. Then it sends a message to a worker: "Make a small version
    of photo 77." The store is not linearizable. What can happen?'
  options:
  - text: The message gets lost, because the store is too slow
    note: The message goes through another system. It arrives very quickly, and that is the trouble.
  - text: The worker loads the old photo and shrinks that one
    correct: true
  - text: The photo is saved twice, once for each of the systems
    note: It is saved once. The question is which version the worker sees.
  reference_answer: 'There are two ways from the service to the worker: through the store and through the message.
    If the message is faster, the worker sees an old state. A version number in the message would help: the worker
    waits until it sees at least this version.'
  difficulty: 3
- key: linearizability-recall-1
  concept: linearizability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does linearizability promise?
  options:
  - text: The system answers within a fixed time
    note: It says nothing about speed, and usually costs some.
  - text: The system acts like a single copy
    correct: true
  - text: The system works while the network is split
    note: Some copies will then have to refuse to answer.
  reference_answer: After one person has seen the new value, no one gets the old one.
  difficulty: 1
- key: linearizability-recall-2b
  concept: linearizability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a linearizable system, at which moment does an operation seem to take effect?
  options:
  - text: At one moment between its start and its end
    correct: true
  - text: Always at the exact moment at which it is started
    note: The request may be on its way for a while. It cannot take effect before it arrives.
  - text: At any time, as long as all copies become equal in the end
    note: That is eventual consistency. It allows old values long after the end of the write.
  reference_answer: You need not know the moment. It is enough that such a moment exists for each operation.
  difficulty: 2
- key: linearizability-solve-1
  concept: linearizability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A write sets a price from 24 to 25. It starts at second 0 and ends at second 10. Ana reads from second 2
    to 4 and gets 25. Ben starts to read at second 6, while the write is still running. What must Ben get in a linearizable
    system?
  options:
  - text: '24'
    note: Ana has already seen the new price. Can it disappear again?
  - text: Either 24 or 25
    note: This would be right if nobody had read before Ben.
  - text: '25'
    correct: true
  reference_answer: Ana's read shows that the write had taken effect by second 4. From then on, 25 is the value for
    everybody, although the writer has not heard "done" yet.
  difficulty: 3
- key: linearizability-solve-2
  concept: linearizability
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A system behaves as if there were only one copy of the data. A write has set the stock from 5 to 4 and has
    been confirmed.
  typed: true
  accept:
  - - Linearizability
    - LINEARIZABILITY
    - linearisability
    - Linearisability
    - LINEARISABILITY
    - linearizable
    - Linearizable
    - LINEARIZABLE
    - linearisable
    - Linearisable
    - LINEARISABLE
    - atomic consistency
    - Atomic consistency
    - ATOMIC CONSISTENCY
    - strong consistency
    - Strong consistency
    - STRONG CONSISTENCY
  - - four
    - Four
    - FOUR
  - - Stale
    - STALE
    - old
    - Old
    - OLD
    - outdated
    - Outdated
    - OUTDATED
    - out of date
    - Out of date
    - OUT OF DATE
    - a stale read
    - A stale read
    - A STALE READ
    - stale read
    - Stale read
    - STALE READ
    - obsolete
    - Obsolete
    - OBSOLETE
    - an old value
    - An old value
    - AN OLD VALUE
  text: 'This property of the system is called {{linearizability}}.

    Every read that starts after the confirmation returns {{4}} or a newer value.

    A read that returns 5 now would be called {{stale}}.'
  decoys:
  - serialisability
  - '5'
  - fresh
  replies:
  - piece: serialisability
    gap: 1
    note: This word is about transactions that seem to run one after another, in some order. It does not promise the
      newest value.
  - piece: '5'
    gap: 2
    note: This was the value before the confirmed write.
  - piece: fresh
    gap: 3
    note: The value 5 is out of date.
  reference_answer: Another name for the same promise is *strong consistency*, but this name is used loosely. If somebody
    uses it, ask what exactly is meant.
  difficulty: 2
- key: linearizability-solve-3
  concept: linearizability
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Ana signs up for the user name "ana". Two people could get the same name with this plan. Find the line that
    allows it and fix it.
  lines:
  - Ana types in the name
  - The nearest copy checks that the name is free
  - If the name is taken, Ana sees a message
  - If the name is free, the account is made
  wrong: 1
  fix: The leader checks and stores the name in one step
  decoys:
  - The nearest copy checks the name twice in a row
  - Two copies check the name, and one "free" is enough
  replies:
  - piece: The nearest copy checks the name twice in a row
    note: If the copy is behind, it gives the same old answer twice.
  - piece: Two copies check the name, and one "free" is enough
    note: One of them may be behind, and its "free" counts.
  reference_answer: Copies can be behind, and two of them may both say "free". One place has to decide, and checking
    and storing must not be separated.
  difficulty: 3
- key: checking-a-history-recall-1
  concept: checking-a-history
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: 'Two operations do not overlap: the first ended before the second began. What does linearizability demand?'
  options:
  - text: The first must take effect before the second
    correct: true
  - text: They may take effect in any order you like
    note: That is true of operations that overlap.
  - text: They must both have been sent by the same client
    note: The rule holds for all clients. That is what makes it strong.
  reference_answer: This is called real-time order. Overlapping operations may go either way.
  difficulty: 1
- key: checking-a-history-recall-2
  concept: checking-a-history
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A history contains overlapping operations. When is it linearizable?
  options:
  - text: If all of the possible orders lead to the same results
    note: One order that fits is enough. The others need not fit.
  - text: If one valid order exists that respects real time
    correct: true
  - text: If the operations took effect in the order of their starts
    note: Of two overlapping operations, the one that started later may take effect first.
  reference_answer: '"Valid" means that each read returns the value of the latest write before it in this order.'
  difficulty: 2
- key: checking-a-history-solve-1
  concept: checking-a-history
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The price is 24. One client writes 25 from second 1 to 3, and then 26 from second 5 to 9. Another client
    reads from second 6 to 8. Which values may this read return in a linearizable system?
  options:
  - text: 25 or 26
    correct: true
  - text: Only 26
    note: The second write is still running until second 9. It may take effect after the read.
  - text: 24, 25 or 26
    note: The write of 25 had ended at second 3, before the read began. So 24 is over.
  reference_answer: The read overlaps the second write, so it may come before or after it. The first write lies wholly
    in the past.
  difficulty: 3
- key: checking-a-history-solve-2
  concept: checking-a-history
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: 'The price is 24. Two clients write at the same time: 25 from second 0 to 10, and 26 from second 2 to 8.
    After that, Ana reads from 11 to 12 and Ben from 13 to 14. There are no other operations. Which pairs of results
    are possible with a single copy?'
  groups:
    Possible:
    - Ana gets 25, and Ben gets 25
    - Ana gets 26, and Ben gets 26
    Not possible:
    - Ana gets 25, and Ben gets 26
    - Ana gets 26, and Ben gets 25
    - Ana gets 24, and Ben gets 24
  replies:
  - piece: Ana gets 25, and Ben gets 25
    note: The two writes overlap. So 26 may have been written first and 25 second.
  - piece: Ana gets 26, and Ben gets 26
    note: The two writes overlap. 25 may have been written first and 26 second.
  - piece: Ana gets 25, and Ben gets 26
    note: Between the two reads nobody writes. How could the price change?
  - piece: Ana gets 26, and Ben gets 25
    note: Both writes ended before Ana read. The value cannot change after that.
  - piece: Ana gets 24, and Ben gets 24
    note: Both writes were confirmed long before.
  reference_answer: Which write wins is open, since they overlap. But there must be *one* winner for everybody.
  difficulty: 3
- key: checking-a-history-solve-3
  concept: checking-a-history
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The price is 24. A client sends "write 25" and gets a timeout. The history does not show when the write
    took effect, or whether it ever did. Later, there are two reads, one after the other.
  typed: true
  accept:
  - - Possible
    - POSSIBLE
    - allowed
    - Allowed
    - ALLOWED
    - ok
    - Ok
    - OK
    - okay
    - Okay
    - OKAY
    - fine
    - Fine
    - FINE
    - valid
    - Valid
    - VALID
    - in order
    - In order
    - IN ORDER
    - correct
    - Correct
    - CORRECT
    - linearizable
    - Linearizable
    - LINEARIZABLE
    - legal
    - Legal
    - LEGAL
    - permitted
    - Permitted
    - PERMITTED
    - all right
    - All right
    - ALL RIGHT
  - - Between
    - BETWEEN
    - in between
    - In between
    - IN BETWEEN
    - after read 1
    - After read 1
    - AFTER READ 1
    - after the first read
    - After the first read
    - AFTER THE FIRST READ
    - amid
    - Amid
    - AMID
    - before read 2
    - Before read 2
    - BEFORE READ 2
    - before the second read
    - Before the second read
    - BEFORE THE SECOND READ
    - before the second
    - Before the second
    - BEFORE THE SECOND
  - []
  text: 'Both reads return 24. That is {{possible}}, since the write may never have arrived.

    Read 1 returns 24 and read 2 returns 25. That is also allowed, since the write may have arrived {{between}} the
    two reads.

    Read 1 returns 25 and read 2 returns {{24}}. This breaks linearizability.'
  decoys:
  - impossible
  - before
  - '25'
  replies:
  - piece: impossible
    gap: 1
    note: What does a timeout tell you about the request?
  - piece: before
    gap: 2
    note: Then read 1 would have seen the new price.
  - piece: '25'
    gap: 3
    note: Then the price would have been 25 the whole time. That is in order.
  reference_answer: 'After a timeout, the write stays open for ever: it may take effect at any later moment. A checker
    has to try all of these cases. But a value that was seen must not disappear.'
  difficulty: 3
- key: checking-a-history-solve-4
  concept: checking-a-history
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Three reads and one write all overlap each other completely: each of them runs from second 0 to second
    10. A checker tries every order of the four operations. How many orders are there?'
  answer: 24
  tolerance: 0
  unit: orders
  reference_answer: 4 × 3 × 2 × 1 = 24. With 10 overlapping operations there would be 3,628,800. This is why checking
    long histories with many overlaps is hard, and why testers keep the overlaps small.
  difficulty: 2
- key: where-one-copy-matters-recall-1
  concept: where-one-copy-matters
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these needs linearizability?
  options:
  - text: Showing how many people like a certain photo
    note: A number that is a little old does no harm.
  - text: Suggesting films for this evening
    note: Nobody notices whether the list is a minute old.
  - text: Giving each user name to only one person
    correct: true
  reference_answer: Two copies that decide separately could both say "still free".
  difficulty: 1
- key: where-one-copy-matters-recall-2
  concept: where-one-copy-matters
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does linearizability cost, even when nothing is broken?
  options:
  - text: Time, since copies have to talk before an answer
    correct: true
  - text: Disk space, since all old versions have to be kept
    note: Keeping versions is a feature of snapshots. One current value is enough here.
  - text: Precision, since the numbers have to be rounded off
    note: Values are not changed. Only the waiting gets longer.
  reference_answer: With copies on two continents, each such answer may take a trip across the sea. That is why many
    systems offer it only on request.
  difficulty: 1
- key: where-one-copy-matters-solve-1
  concept: where-one-copy-matters
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer claims: "Our database is linearizable, so our transactions cannot have write skew." Linearizability
    is a promise about single objects. What is right?'
  options:
  - text: Yes, since each reader always sees the newest values
    note: Both transactions may read the newest values and then change *different* rows.
  - text: No, write skew involves several rows at once
    correct: true
  - text: Yes, since linearizable is another word for serialisable
    note: One is about single objects and real time. The other is about whole transactions.
  reference_answer: Against write skew you need serialisable transactions. A system that has both is called strictly
    serialisable.
  difficulty: 3
- key: where-one-copy-matters-solve-2
  concept: where-one-copy-matters
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two properties are easily confused. Fill in the missing words.
  typed: true
  accept:
  - - Serialisability
    - SERIALISABILITY
    - serializability
    - Serializability
    - SERIALIZABILITY
    - serialisable
    - Serialisable
    - SERIALISABLE
    - serializable
    - Serializable
    - SERIALIZABLE
    - serialisable isolation
    - Serialisable isolation
    - SERIALISABLE ISOLATION
    - serializable isolation
    - Serializable isolation
    - SERIALIZABLE ISOLATION
  - - Linearizability
    - LINEARIZABILITY
    - linearisability
    - Linearisability
    - LINEARISABILITY
    - linearizable
    - Linearizable
    - LINEARIZABLE
    - linearisable
    - Linearisable
    - LINEARISABLE
    - atomic consistency
    - Atomic consistency
    - ATOMIC CONSISTENCY
    - strong consistency
    - Strong consistency
    - STRONG CONSISTENCY
  - - Serialisable
    - SERIALISABLE
    - serializable
    - Serializable
    - SERIALIZABLE
    - serialisability
    - Serialisability
    - SERIALISABILITY
    - serializability
    - Serializability
    - SERIALIZABILITY
    - serial
    - Serial
    - SERIAL
  text: 'Transactions over several rows act as if they had run one after another, in some order. This is called {{serialisability}}.

    Each single object acts as if it had one copy, and real time counts. This is called {{linearizability}}.

    A read on a snapshot can return an old value and still be part of a {{serialisable}} result.'
  decoys:
  - durability
  - atomicity
  - up-to-date
  replies:
  - piece: durability
    gap: 1
    note: This means that confirmed data survives a crash.
  - piece: atomicity
    gap: 2
    note: This means that a transaction takes effect as a whole or not at all.
  - piece: up-to-date
    gap: 3
    note: The value is old. Which promise only asks for *some* order of the transactions?
  reference_answer: 'Together, they give strict serialisability: one order for all transactions, and it matches real
    time.'
  difficulty: 3
- key: where-one-copy-matters-solve-3
  concept: where-one-copy-matters
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team decides how to read each kind of data. One decision is dangerous. Find it and fix it.
  lines:
  - Read the product description from the nearest copy
  - Read the number of views from the nearest copy
  - Read the holder of the import lock from the nearest copy
  - Read the user's own new address from the leader
  wrong: 2
  fix: Read the holder of the import lock from the leader
  decoys:
  - Read the holder of the import lock from a cache
  - Read the holder of the import lock from two copies and take either
  replies:
  - piece: Read the holder of the import lock from a cache
    note: A cache is one more copy that can be behind.
  - piece: Read the holder of the import lock from two copies and take either
    note: If the two disagree, a worker would sometimes believe the wrong one.
  reference_answer: If a copy is behind, a worker may see itself as the holder although another one took over long
    ago. And even the leader must first make sure that it is still the leader.
  difficulty: 2
- key: where-one-copy-matters-solve-4
  concept: where-one-copy-matters
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The key-value store etcd offers two kinds of reads. The default is linearizable. The other one, called *serializable*
    there, is answered by one member alone and may be out of date. When is the second kind a good choice?
  options:
  - text: For a dashboard that is refreshed every 5 seconds
    correct: true
  - text: For a check of who is the current leader of a group
    note: An old answer could make two servers act as the leader.
  - text: For the test that comes before a user name is given out
    note: An old answer could give the same name to two people.
  reference_answer: 'The dashboard gets faster answers and may be a moment behind. Take care with the name: in etcd
    it stands for a possibly stale read, not for serialisable transactions.'
  difficulty: 3
- key: linearizability-connect-1b
  concept: linearizability
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A user saves a new address and must see it on the next page. Other users may see the old one for a few seconds.
    Which promise is enough?
  options:
  - text: Linearizability, for all users and for all copies
    note: It would work. But all readers would pay with waiting, and only one of them needs it.
  - text: Snapshot isolation, for each of the two page views
    note: The second snapshot may come from a copy that does not have the new address yet.
  - text: Read your own writes, for this user only
    correct: true
  reference_answer: Strong promises contain the weaker ones. Take the weakest one that prevents the harm you have
    in mind.
  difficulty: 2
- key: where-one-copy-matters-connect-2
  concept: where-one-copy-matters
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two events on different servers are concurrent if no chain of messages links them. A linearizable system
    still forbids some results for operations that no message links. What does it use beyond messages?
  options:
  - text: 'Lamport timestamps: which operation has a lower number'
    note: They follow the messages too. Without messages, they say nothing.
  - text: 'Real time: which operation ended before another began'
    correct: true
  - text: 'The names of the servers: which one comes first in the list'
    note: This gives an arbitrary order. It has nothing to do with when something happened.
  reference_answer: Ana may tell Ben about a new price by telephone, outside the system. Linearizability covers this
    as well, because it looks at real time. A promise based on messages alone does not.
  difficulty: 4
- key: linearizability-distinguish-1
  concept: linearizability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A database only promises that its copies become equal some time after writes stop. A linearizable one
    promises more. A write changes a price from 24 to 25. Which of these results may a linearizable database show?
  groups:
    Linearizable may:
    - A read during the write gets 24
    - A read during the write gets 25
    It may not:
    - A read after "done" gets 24
    - A read gets 24 after another got 25
  replies:
  - piece: A read during the write gets 24
    note: The write may not have taken effect yet.
  - piece: A read during the write gets 25
    note: The write may have taken effect already.
  - piece: A read after "done" gets 24
    note: The write ended before this read began.
  - piece: A read gets 24 after another got 25
    note: The later read may not go back, even while the write runs.
  reference_answer: While a write runs, either value may be seen. Once it is confirmed, or once any read has seen
    the new value, the old one is gone.
  difficulty: 3
- key: linearizability-transfer-1
  concept: linearizability
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A shop puts a cache in front of its database. At second 0, the cache loads the price 24 and keeps it for
    60 seconds. At second 10, a write of 25 to the database is confirmed. The write does not touch the cache. All
    reads go through the cache.
  text: 'A read at second 20 returns {{24}}.

    Reads first return the new price after second {{60}}.

    In between, this setup is {{not linearizable}}.'
  decoys:
  - '25'
  - '10'
  - linearizable
  replies:
  - piece: '25'
    gap: 1
    note: The cache still holds what it loaded at second 0.
  - piece: '10'
    gap: 2
    note: The database changes at second 10, but the cache is not told.
  - piece: linearizable
    note: A confirmed write is missing from later reads.
  reference_answer: The cache is a second copy that nobody updates. Until it expires, reads that start after the
    write still return the old price.
  difficulty: 3
- key: checking-a-history-distinguish-1
  concept: checking-a-history
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A history lists the start and end of two operations, in seconds. For which pairs is the order fixed by
    real time, and for which may a checker try both orders?
  groups:
    Order is fixed:
    - A from 0 to 2, B from 3 to 4
    - A from 6 to 7, B from 1 to 5
    Both orders allowed:
    - A from 0 to 4, B from 3 to 6
    - A from 2 to 9, B from 4 to 5
  replies:
  - piece: A from 0 to 2, B from 3 to 4
    note: A ended before B began.
  - piece: A from 6 to 7, B from 1 to 5
    note: B ended before A began, so B comes first.
  - piece: A from 0 to 4, B from 3 to 6
    note: They overlap from second 3 to 4.
  - piece: A from 2 to 9, B from 4 to 5
    note: A started earlier, but B runs entirely within it.
  reference_answer: The order is fixed only if one operation ended before the other began. Who started first does
    not decide it.
  difficulty: 3
- key: checking-a-history-transfer-1
  concept: checking-a-history
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A like counter starts at 0. Three clients each add 1: from second 0 to 4, from 2 to 6 and from 8 to 12.
    All three adds are confirmed. A read runs from second 7 to 9. The counter behaves like a single copy.'
  text: 'The smallest value that the read may return is {{2}}.

    The largest value that it may return is {{3}}.'
  decoys:
  - '0'
  - '1'
  - '4'
  replies:
  - piece: '1'
    gap: 1
    note: Both of the first two adds ended before second 7.
  - piece: '0'
    gap: 1
    note: Confirmed adds that ended earlier cannot be missing.
  - piece: '4'
    gap: 2
    note: There are only three adds.
  reference_answer: The first two adds ended before the read began, so both count. The third overlaps the read and
    may count or not.
  difficulty: 3
- key: where-one-copy-matters-distinguish-1
  concept: where-one-copy-matters
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each task has to read the latest value. Which kind of case is it?
  groups:
    Lock or leader:
    - Which machine runs tonight's backup
    - Which server is the primary now
    Unique value:
    - Whether a short link is still unused
    - Whether an invoice number is free
    Limit:
    - Whether a card is under its daily cap
    - Whether a course has a free place
  replies:
  - piece: Which machine runs tonight's backup
    note: Only one machine may hold this job.
  - piece: Which server is the primary now
    note: This names the leader.
  - piece: Whether a short link is still unused
    note: The same link must not be given to two people.
  - piece: Whether an invoice number is free
    note: No two invoices may carry it.
  - piece: Whether a card is under its daily cap
    note: A sum must stay within a bound.
  - piece: Whether a course has a free place
    note: The number of places is the bound.
  reference_answer: A lock or leader names who may act. A unique value is given out only once. A limit is an amount
    that must not be passed.
  difficulty: 3
- key: where-one-copy-matters-transfer-1
  concept: where-one-copy-matters
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A tool saves a new price list in a store that is not linearizable. Then it sends a worker the message
    "apply the new list". The message is often faster than the copying inside the store. Which change makes sure
    that the worker loads the new list?
  options:
  - text: The worker waits 1 second before it reads
    note: The delay between copies has no sure upper limit.
  - text: The tool sends the same message a second time
    note: The second message can be faster than the copying too.
  - text: The worker reads the list from the leader
    correct: true
  - text: The worker reads from the copy nearest to it
    note: That copy may still hold the old list.
  reference_answer: The message overtakes the copying. Reading from the leader, which already has the write, closes
    this second path.
  difficulty: 3
---

## One price sheet on the wall {#linearizability}
<!-- locator: Idea 1 -->
<!-- concept: linearizability -->
<!-- level: beginner -->

A shop has one price sheet on the wall. The clerk crosses out 24, writes 25 and says "done".

From now on, everybody who looks at the sheet sees 25, or an even newer price. Nobody will ever see 24 again. That is so natural that no one thinks about it.

Then the shop grows. It hangs copies of the sheet in three rooms. The clerk changes them one by one.

Ana sees 25 in the first room and tells Ben about it. Ben goes to the third room and sees 24. "You are wrong", says Ben.

With one sheet, this could not have happened.

Databases keep copies too. Some of them promise to hide this completely. They behave **as if there were one copy**. As soon as a write is confirmed, every later reader sees the new value or a newer one. This promise is called **linearizability**.

<!-- level: intermediate -->

The sheets are now a leader and two followers. The price is 24 everywhere.

1. Seconds 0 to 4: a write sets the price to 25. The leader and follower 1 have it.
2. Seconds 5 to 6: Ana reads from follower 1 and gets **25**.
3. Seconds 7 to 8: Ben reads from follower 2 and gets **24**.

One copy could never give these answers. So the system is not linearizable.

The exact rule: each operation seems to take effect **at one moment between its start and its end**. All reads and writes together must then look like the use of one copy.

Two things follow:

- After a write has been confirmed, no read that starts later may return the old value.
- After *any* read has returned the new value, no read that starts later may return the old one. This holds even if the write is still running.

The second point is stricter than many people think. It is not enough that the copies become equal soon.

What the rule does not say: how fast the answer comes, or that there really is only one copy.

<!-- level: advanced -->

**Where the name comes from.** Herlihy and Wing described the property in 1990 for objects that several processes use at the same time. If each object is linearizable by itself, so are all of them together. That is why one may speak of "a linearizable key".

**How systems reach it.**

- *One leader answers everything.* This works only if the leader is still the leader. A paused one may be out of date without knowing it. So Raft lets the leader exchange a round of messages with a majority before it answers a read.
- *Consensus* puts all operations into one log.
- *Quorums* with $w + r > n$ are not enough by themselves, as you saw with version 9 in an earlier lesson. The reader has to write back what it has seen before it answers.

**What does not reach it.** Systems with several leaders do not, since both accept writes without asking. A cache in front of the database usually does not either.

**Words.** "Strong consistency" often means this, but not always. The C in ACID means something else entirely.


## The visitors' book {#checking-a-history}
<!-- locator: Idea 2 -->
<!-- concept: checking-a-history -->
<!-- level: beginner -->

Beside the price sheet lies a book. Each visitor writes down when they came in, when they left and which price they saw. The clerk writes down when the change began and ended.

An inspector reads the book. "Was there really only one sheet in this room?"

- The clerk: from 9:00 to 9:01, the price is changed from 24 to 25.
- Ana: in from 9:02 to 9:03, saw **25**.
- Ben: in from 9:04 to 9:05, saw **24**.

Ana had left before Ben came in. So Ana looked first. Then the price would have gone from 25 back to 24, and nobody changed it back. There must have been a second sheet.

If the visits had **overlapped**, the inspector would have to be more careful. Then nobody knows who looked first.

In computing, the book is called a **history**. It holds the start, the end and the result of each operation. Checking it means asking whether one copy could have given all of these answers.

<!-- level: intermediate -->

The inspector's method works for any small history. The price is 24 at the start. Numbers are seconds.

1. **Fixed order.** If one operation ends before another begins, it comes first.
2. **Free order.** If two overlap, try both.
3. **Test.** Each read must return the value of the latest write before it.

**History 1:** write 25 from 0 to 10, read 25 from 2 to 6, read 24 from 4 to 8.
The two reads overlap. Take the read of 24 first, then the write, then the read of 25. It fits, for example at seconds 4, 5 and 6. **Linearizable.**

**History 2:** write 25 from 0 to 10, read 25 from 2 to 4, read 24 from 6 to 8.
The first read ended before the second began, so its order is fixed. It returned 25, so the write comes before it. Then the second read must return 25 as well. It returned 24. **Not linearizable.**

The only difference is two seconds: in history 2, the reads no longer overlap.

For "linearizable", one order that fits is enough. For "not linearizable", you must show that none fits.

<!-- level: advanced -->

**How hard is it?** For arbitrary histories, the question is NP-complete. With ten operations that all overlap, there are already 3,628,800 orders. In practice, tools such as Porcupine and those of the Jepsen project cope well, because clients mostly send one request after the other, and because each key can be checked by itself.

**Operations without an answer.** If a write ends in a timeout, nobody knows whether it took effect. In the history, it has a start but no end. It may take effect at any later moment, or never. A checker must allow all of these cases. If you simply note it as "failed", you will accuse a correct database.

**What a test can show.** One bad history proves that the promise is broken. A thousand good ones prove nothing. For a proof, you need an argument about the algorithm.

**Whose time?** The start and end are measured at the clients, ideally on one machine with one clock. If you use the clocks of several machines, their differences can make a good history look bad.


## One key at the front desk {#where-one-copy-matters}
<!-- locator: Idea 3 -->
<!-- concept: where-one-copy-matters -->
<!-- level: beginner -->

Think of a small hotel with two front desks.

At both desks lie leaflets about the town. One desk gets the new leaflets on Monday, the other on Tuesday. Nobody minds.

At both desks, guests ask for room 12. There is only one key to it. If each desk kept its own list of free rooms, both could promise room 12 to a guest on the same evening. One of them would have to sleep in the hall.

So the desks share **one** list for the rooms. Before a desk gives out a key, it has to call the other one. That takes time. For the leaflets, nobody would do that.

It is the same with data. Most of it is like the leaflets. An old value does no harm. Some of it is like the key. There can be only one winner, and the decision is final.

Only for the second kind is it worth paying for "as if there were one copy".

<!-- level: intermediate -->

The room key stands for everything of which there can be only one. In a system, these are mostly four cases:

- **Locks and leaders.** If two copies name different holders, two workers write.
- **Unique values.** A user name, or a number for a payment.
- **Limits.** The last lamp, or a balance that must not fall below zero.
- **Two ways to the same place.** A service saves a photo and sends a message to a worker. If the message is faster, the worker loads the old photo.

**What it costs.** Say that a reader is 5 ms away from a copy and 80 ms from the leader. A read that must be up to date takes 80 ms and not 5. And if the leader cannot be reached, there is no answer at all.

**It is not serialisability.**

- *Serialisable* is about **transactions** with several objects. The result fits some order, and this order may lie in the past.
- *Linearizable* is about **one object** and real time.

A system can have either without the other. If it has both, it is called **strictly serialisable**.

<!-- level: advanced -->

**The price cannot be avoided.** Attiya and Welch showed that the time for linearizable operations depends on how uncertain the delays in the network are. A cleverer program does not get around this. So many systems give up the promise for speed, and not because they fear a broken network.

**Even memory does not have it.** On processors with several cores, one core may for a moment not see what another has written, unless the program asks for it with a special instruction. 

**Let users choose.** etcd reads are linearizable by default. A request can ask for a faster read that may be out of date. 

**A constraint can wait.** Sometimes even a limit may be broken for a short while. An airline sells more seats than it has, and pays if too many people come. If you can apologise, you need less coordination.

**Where the picture breaks down:** a real list on one desk can burn. "As if there were one copy" hides several copies, so that one of them may fail. The art is to have many copies and to look like one.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on linearizability.
- [Linearizability](https://jepsen.io/consistency/models/linearizable), a short and exact description by Jepsen.
- [Testing distributed systems for linearizability](https://anishathalye.com/testing-distributed-systems-for-linearizability/) by Anish Athalye: more histories to judge, with drawings and a program that checks them.
