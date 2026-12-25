---
slug: copies-of-data
title: The office and its branches
objectives:
- Follow a write through the logs of a leader and its followers
- Say what waiting for a follower protects and what it costs
- Plan a failover and name what can go wrong in it
concepts:
- leader-replication
- synchronous-replication
- leader-failover
exercises:
- key: leader-replication-do-1b
  concept: leader-replication
  kind: check
  dimension: comprehension
  format: choice
  prompt: A firm has a head office and two branches, each with a copy of the price list. All changes go to the head
    office, which passes them on. Now the firm opens two more branches with copies. What can it do more of?
  options:
  - text: Answer questions about prices
    correct: true
  - text: Take in changes of prices
    note: Each change still goes through the one head office. And now it has to pass each change on to four branches,
      not two.
  - text: Both, since there are more offices
    note: The new branches may answer questions, but they may not take changes. That is still the job of one office.
  reference_answer: Followers share the reading. The writing stays with one leader, however many followers there are.
  difficulty: 1
- key: leader-replication-do-2b
  concept: leader-replication
  kind: check
  dimension: application
  format: blanks
  prompt: 'A leader writes each price change into its log. The followers apply the log in the same order. The log
    holds:


    position 101: ALD = 22

    position 102: BIR = 54

    position 103: ALD = 24


    Follower 1 has applied everything up to 103. Follower 2 has applied everything up to 101. Now a program sends
    ALD = 25 to the leader.'
  text: 'The leader writes the change into its log at position {{104}}.

    Follower 1 applies it. A read of ALD there now returns {{25}}.

    Follower 2 is still at 101. A read of ALD there returns {{22}}.

    The next record that Follower 2 applies is the one at position {{102}}.'
  decoys:
  - '24'
  - '103'
  - '105'
  replies:
  - piece: '24'
    gap: 2
    note: 24 stands at position 103. Follower 1 has already gone one record further.
  - piece: '24'
    gap: 3
    note: 24 stands at position 103. Follower 2 has not got that far.
  - piece: '103'
    gap: 1
    note: Position 103 is taken by ALD = 24.
  - piece: '103'
    gap: 4
    note: Then Follower 2 would never hear of BIR = 54.
  - piece: '105'
    gap: 1
    note: The last record so far is at 103. No position is left out.
  reference_answer: If you know how far a follower has got in the log, you know what it answers. A follower shows
    the state of the leader at an earlier moment.
  difficulty: 3
- key: leader-replication-do-3b
  concept: leader-replication
  kind: check
  dimension: application
  format: order
  prompt: A database has one leader. It must get a new, empty follower, and programs go on writing all the time. At
    this moment the log has reached position 500. Put the steps in order. One piece is not needed. Leave it out.
  items:
  - The leader makes a snapshot of its data as of position 500
  - The new follower loads the snapshot
  - The new follower asks for all changes after position 500
  - It applies them until it has caught up
  - It begins to answer reads
  decoys:
  - All programs stop writing until the copy is finished
  replies:
  - piece: All programs stop writing until the copy is finished
    note: The log keeps every change that is made meanwhile. Nobody has to stop.
  - piece: The new follower asks for all changes after position 500
    before: The new follower loads the snapshot
    note: The changes after 500 build on the data before 500, and the follower does not have that data yet.
  - piece: It begins to answer reads
    before: It applies them until it has caught up
    note: It would answer with data that may be hours old.
  reference_answer: A snapshot is only useful together with its position. The position says where to go on in the
    log. A follower that was switched off for an hour comes back in the same way, without the snapshot.
  difficulty: 3
- key: leader-replication-do-4b
  concept: leader-replication
  kind: check
  dimension: comprehension
  format: choice
  prompt: A leader does not send the results of a change to its followers. It sends the command itself, and each follower
    runs it again. One command is "set the time of this order to the current time". The followers run it 2 seconds
    after the leader. What happens?
  options:
  - text: Nothing, since all of them run the commands in the same order
    note: The order is right. But this command gives another result each time it is run.
  - text: The followers refuse the command, since it is 2 seconds old
    note: The command is valid at any time. It runs without an error.
  - text: The followers store another time than the leader
    correct: true
  reference_answer: So most databases send the changed rows, or the changed bytes, and not the command. A command
    that uses the clock or a random number does not give the same result twice.
  difficulty: 3
- key: synchronous-replication-do-1
  concept: synchronous-replication
  kind: check
  dimension: comprehension
  format: choice
  prompt: You call the head office of a firm with four branches. The clerk writes down your new address, waits until
    branch 1 has confirmed its copy, and says "saved". A minute later, the head office and branch 1 both burn down.
    Is your address safe?
  options:
  - text: Yes, since the clerk had said "saved"
    note: '"Saved" meant: it stands in two books. Both of these books are gone now.'
  - text: Not for certain
    correct: true
  - text: Yes, since three branches are left
    note: Nobody waited for these three. Perhaps the address was still on its way to them.
  reference_answer: The promise covers the loss of one place. For two losses, the clerk would have to wait for two
    branches, and the call would take longer still.
  difficulty: 1
- key: synchronous-replication-do-2
  concept: synchronous-replication
  kind: check
  dimension: application
  format: blanks
  prompt: A leader needs 2 ms to store a write. Then it sends the write to both followers at the same moment. Follower
    1 is in the same building, and its confirmation arrives 3 ms later. Follower 2 is on another continent, and its
    confirmation arrives 80 ms later. When does the program hear "saved"?
  text: 'If the leader waits for no follower: after {{2}} ms.

    If it waits for Follower 1: after {{5}} ms.

    If it waits for both: after {{82}} ms.

    If it waits for both and Follower 2 is switched off: {{not at all}}, until somebody steps in.'
  decoys:
  - '85'
  - '3'
  - after 5 ms
  replies:
  - piece: '85'
    gap: 3
    note: The leader sends to both at the same moment. The two waits run side by side and are not added.
  - piece: '3'
    gap: 2
    note: Before it sends anything, the leader stores the write itself.
  - piece: '3'
    gap: 1
    note: 3 ms is the time for the follower. Here nobody waits for it.
  - piece: after 5 ms
    gap: 4
    note: Follower 1 confirms after 5 ms. But the leader needs both confirmations.
  reference_answer: The slowest machine that you wait for sets the speed. And if it is gone, the wait has no end.
  difficulty: 3
- key: synchronous-replication-do-3
  concept: synchronous-replication
  kind: check
  dimension: application
  format: sort
  prompt: A leader waits for Follower 1 before it says "saved". It does not wait for Follower 2. The leader's log
    has reached position 108. Follower 1 has everything up to 107, and Follower 2 has everything up to 105. Now the
    leader burns down. Where are the records?
  groups:
    On both followers:
    - 'Position 104: BIR = 54'
    - 'Position 105: ALD = 25'
    Only on Follower 1:
    - 'Position 106: CED = 80'
    - 'Position 107: ALD = 26'
    On neither:
    - 'Position 108: BIR = 55'
  replies:
  - piece: 'Position 104: BIR = 54'
    note: Both followers have got past 104.
  - piece: 'Position 105: ALD = 25'
    note: Follower 2 has everything up to 105, and 105 belongs to it.
  - piece: 'Position 106: CED = 80'
    note: Compare 106 with 105 and with 107.
  - piece: 'Position 107: ALD = 26'
    note: Follower 1 has everything up to 107, and 107 belongs to it.
  - piece: 'Position 108: BIR = 55'
    note: Only the leader had got this far.
  reference_answer: Record 108 is gone, but nobody was told that it was saved. The program got no answer and has to
    ask or try again. If Follower 1 takes over, no promise is broken. If Follower 2 took over, two confirmed writes
    would be lost.
  difficulty: 3
- key: synchronous-replication-do-4
  concept: synchronous-replication
  kind: check
  dimension: comprehension
  format: choice
  prompt: A database has one leader and one follower. The leader may say "saved" only when this follower has confirmed.
    At 2 in the morning, the follower breaks down. The leader is healthy. What happens to new writes?
  options:
  - text: They get stuck until somebody steps in
    correct: true
  - text: They go on as before, since the leader is healthy
    note: The leader can store them, but it may not say "saved" without the follower.
  - text: They are thrown away, since there is no second copy
    note: The leader still has them in its log. Only the answer is missing.
  reference_answer: With one follower that must confirm, two machines can now stop the writes in place of one. So
    people use several followers and wait for any one of them.
  difficulty: 3
- key: leader-failover-do-1
  concept: leader-failover
  kind: check
  dimension: comprehension
  format: choice
  prompt: The head office does not answer, and a branch is going to take over. Before it does, it sends somebody to
    lock the door of the head office and to cut its telephone line. What is this good for?
  options:
  - text: It keeps two offices from taking changes at once
    correct: true
  - text: It saves the pages that no branch has received yet
    note: A lock brings no page to a branch. What was not sent is still missing there.
  - text: It helps the head office to answer again sooner
    note: With a locked door and no line, it can answer nobody.
  reference_answer: 'Perhaps the head office works on, and only its telephone had a fault. After the lock, it no longer
    matters which story is true: only one office takes changes.'
  difficulty: 1
- key: leader-failover-do-2
  concept: leader-failover
  kind: check
  dimension: application
  format: blanks
  prompt: A leader did not wait for its followers. It crashes when its log has reached position 108. Follower 1 has
    everything up to 107, and Follower 2 has everything up to 105. The team wants to lose as little as possible.
  text: 'The new leader should be {{Follower 1}}.

    The first new write there gets the position {{108}}.

    The write that the old leader had at the same position is now {{missing}}.

    Follower 2 asks the new leader for everything after position {{105}}.'
  decoys:
  - Follower 2
  - '109'
  - '107'
  - in both logs
  replies:
  - piece: Follower 2
    gap: 1
    note: It ends at 105. The records 106 and 107 would be lost too.
  - piece: '109'
    gap: 2
    note: Follower 1 does not know that there was a record 108.
  - piece: '107'
    gap: 2
    note: Follower 1 already has a record at 107.
  - piece: '107'
    gap: 4
    note: Follower 2 has not seen 106 and 107 yet.
  - piece: in both logs
    gap: 3
    note: It had not been sent to anybody when the leader crashed.
  reference_answer: 'Now there are two different records with the position 108: one on the disk of the old leader,
    and one on the new leader. If the old machine comes back, its 108 has to go.'
  difficulty: 3
- key: leader-failover-do-3
  concept: leader-failover
  kind: check
  dimension: application
  format: order
  prompt: Follower 1 has the longest log and is to take over from a leader that no longer answers. Nobody knows whether
    the old leader is dead. Put the steps in order. One piece is dangerous. Leave it out.
  items:
  - The leader has not answered for 30 seconds
  - The power of the old leader is cut, in case it is still running
  - Follower 1 begins to accept writes
  - The programs get the address of Follower 1
  - The next day, the old leader is started again as a follower
  decoys:
  - The next day, the old leader is started again as the leader
  replies:
  - piece: The next day, the old leader is started again as the leader
    note: Then two machines accept writes, and the old one lacks a whole day.
  - piece: Follower 1 begins to accept writes
    before: The power of the old leader is cut, in case it is still running
    note: If the old leader is only slow, two machines now accept writes.
  - piece: The programs get the address of Follower 1
    before: Follower 1 begins to accept writes
    note: Their writes would be refused, since a follower takes no writes from programs.
  reference_answer: Cutting the power sounds rough. But it is the only way to be sure if the machine does not answer.
    This is called fencing.
  difficulty: 3
- key: leader-failover-do-4
  concept: leader-failover
  kind: check
  dimension: comprehension
  format: choice
  prompt: Under heavy load, a leader sometimes pauses for 10 seconds and then goes on. A team lets a follower take
    over after 5 seconds of silence, "so that breakdowns are short". What should they expect?
  options:
  - text: Shorter breakdowns, and no drawback that matters
    note: Each needless change interrupts all writes and can lose the latest ones.
  - text: Changes of leader although nothing is broken
    correct: true
  - text: Less load, since the work is now shared
    note: The new leader has to take all the writes alone, just as the old one did.
  reference_answer: A short limit brings false alarms, and a long limit brings long breakdowns. There is no value
    that is right for everybody. And an overloaded system gets a failover just when it can least bear one.
  difficulty: 3
- key: leader-replication-recall-1
  concept: leader-replication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In leader-based replication, where do writes go?
  options:
  - text: To whichever copy is nearest
    note: Then copies would receive changes in different orders.
  - text: To the leader, which passes them on
    correct: true
  - text: To all of the copies at once, sent by the client
    note: That describes systems without a leader.
  reference_answer: One machine decides the order, and the others follow it.
  difficulty: 1
- key: leader-replication-recall-2
  concept: leader-replication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the risk of asynchronous replication?
  options:
  - text: Each write has to wait for the slowest follower
    note: That is the cost of synchronous replication.
  - text: Followers apply the latest changes in some random order
    note: They follow the leader's order, only later.
  - text: Writes not yet copied are lost if the leader dies
    correct: true
  reference_answer: The leader said "done" before anybody else had the data.
  difficulty: 1
- key: leader-replication-apply-1
  concept: leader-replication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A service has 1 leader and 4 followers. Adding 5 more followers will mostly increase what?
  options:
  - text: How many reads it can serve
    correct: true
  - text: How many writes it can take
    note: Every write still goes through the one leader.
  - text: How much data it can hold
    note: Each copy still holds all of it.
  reference_answer: Replication multiplies readers. For more writes or more data, the data has to be split over machines,
    which is the subject of a later lesson.
  difficulty: 2
- key: leader-replication-solve-1
  concept: leader-replication
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A database has 1 leader and 4 followers. Each of the 5 machines can handle 10,000 operations per second.
    There are 2,000 writes per second, and every machine has to apply all of them. A write costs as much as a read.
    How many reads per second can the 5 machines serve together?
  answer: 40000
  tolerance: 0
  unit: reads per second
  reference_answer: Each machine spends 2,000 of its 10,000 operations on writes and has 8,000 left. 5 × 8,000 = 40,000.
    If the writes grew to 10,000 per second, no machine could serve a single read, however many followers there are.
  difficulty: 3
- key: leader-replication-solve-3
  concept: leader-replication
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: The leader has crashed. Put the failover in order.
  items:
  - The followers notice that the leader no longer answers
  - They agree on a new leader
  - Clients are told to send writes to the new leader
  - Hours later, the old leader comes back and becomes a follower
  replies:
  - piece: Clients are told to send writes to the new leader
    before: They agree on a new leader
    note: Which address would the clients be given?
  - piece: They agree on a new leader
    before: The followers notice that the leader no longer answers
    note: Without a reason to change, there would be two leaders.
  reference_answer: The last step matters. If the old leader still thinks it is in charge, two machines accept writes.
  difficulty: 2
- key: leader-replication-solve-4
  concept: leader-replication
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A shop has a leader and two followers. The log of the leader holds:


    position 40: stock of lamps = 10

    position 41: stock of chairs = 4

    position 42: stock of lamps = 9

    position 43: stock of lamps = 8


    Follower A has applied everything up to 42, Follower B everything up to 41. Type the missing numbers.'
  typed: true
  accept:
  - - nine
    - Nine
    - NINE
  - - ten
    - Ten
    - TEN
  - - two
    - Two
    - TWO
  text: 'Follower A says that there are {{9}} lamps.

    Follower B says that there are {{10}} lamps.

    To be level with the leader, Follower B still has to apply {{2}} records.'
  decoys:
  - '8'
  - '4'
  - '1'
  replies:
  - piece: '8'
    gap: 1
    note: 8 stands at position 43. How far is Follower A?
  - piece: '8'
    gap: 2
    note: 8 stands at position 43. How far is Follower B?
  - piece: '4'
    gap: 2
    note: That is the number of chairs.
  - piece: '1'
    gap: 3
    note: One record is missing on Follower A. Follower B is one further behind.
  reference_answer: Neither follower is broken. Each one shows a state that the leader really had, only a little earlier.
  difficulty: 2
- key: synchronous-replication-recall-1
  concept: synchronous-replication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "synchronous replication" mean?
  options:
  - text: All copies change in the same instant, with no delay
    note: The follower gets the change after the leader. The point is when the program gets its answer.
  - text: The followers copy the data once a day at a fixed time
    note: That would be a backup. Here every single write is copied at once.
  - text: The leader waits for a follower before it says "saved"
    correct: true
  reference_answer: The program waits a little longer. In return, a confirmed write is stored in two places.
  difficulty: 1
- key: synchronous-replication-recall-2
  concept: synchronous-replication
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  prompt: A leader sends its writes to a follower. Which statement fits which way of copying?
  groups:
    Synchronous:
    - A slow follower slows down every write
    - A confirmed write is stored on two machines
    Asynchronous:
    - The leader answers at once
    - A confirmed write can be lost with the leader
  replies:
  - piece: A slow follower slows down every write
    note: Who is waiting for the follower here?
  - piece: A confirmed write is stored on two machines
    note: 'When was "saved" said: before or after the follower had the write?'
  - piece: The leader answers at once
    note: It can only do so if it waits for nobody.
  - piece: A confirmed write can be lost with the leader
    note: Then "saved" was said while the leader had the only copy.
  reference_answer: Both send the same log. They differ in the moment at which the program hears "saved".
  difficulty: 1
- key: synchronous-replication-solve-1
  concept: synchronous-replication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In PostgreSQL, a leader waits until a follower has written the record to its disk. A program writes ALD
    = 25, where 24 stood before. It hears "saved" and at once reads ALD from this same follower. What can it get?
  options:
  - text: 25 in every case, since the follower has confirmed the record
    note: It has confirmed that the record is on its disk. A read looks at the table, not at the log.
  - text: 24, since the record may be stored but not applied yet
    correct: true
  - text: An error, until the follower has applied the record
    note: A follower does not stop its readers. It answers with the state that it has applied.
  reference_answer: Received, stored and applied are three different moments. PostgreSQL has a stricter setting, remote_apply,
    with which the leader waits until the change can be read on the follower. The documentation warns that commits
    then take much longer.
  difficulty: 4
- key: synchronous-replication-solve-2
  concept: synchronous-replication
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A leader has three followers, A, B and C. It says "saved" as soon as any one of them has confirmed. Write
    number 60 is confirmed by B. A and C have the log up to 59. At this moment the leader is destroyed. Type the missing
    parts.
  typed: true
  accept:
  - - one
    - One
    - ONE
  - - b
    - follower B
    - Follower B
    - follower b
    - FOLLOWER B
  - []
  - - Lost
    - LOST
    - gone
    - Gone
    - GONE
    - missing
    - Missing
    - MISSING
    - not there
    - Not there
    - NOT THERE
    - deleted
    - Deleted
    - DELETED
    - forgotten
    - Forgotten
    - FORGOTTEN
  text: 'Write 60 is still stored on {{1}} follower.

    If the follower {{B}} takes over, no confirmed write is missing.

    If A takes over, its log ends with number {{59}}, and write 60 is {{lost}}, although the program was told "saved".'
  decoys:
  - '3'
  - A
  - '60'
  - safe
  replies:
  - piece: '3'
    gap: 1
    note: Only one of the three had to confirm.
  - piece: A
    gap: 2
    note: A has not received write 60.
  - piece: '60'
    gap: 3
    note: That is the write which A never received.
  - piece: safe
    gap: 4
    note: Who would still hand it out, if A leads and has never seen it?
  reference_answer: Waiting for any one follower is not enough by itself. The failover must also choose the follower
    that has the write.
  difficulty: 3
- key: synchronous-replication-solve-3
  concept: synchronous-replication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A shop stores two things: orders, about 5 per second, and page views, about 4,000 per second. The page
    views are used for a rough weekly chart. A follower stands in the same building. For which of the two should the
    leader wait for it?'
  options:
  - text: For both, because lost data is always bad
    note: 4,000 page views per second would each wait. Nobody would notice if a few were missing in the chart.
  - text: For neither, because a leader rarely crashes
    note: If it does, a customer has paid for an order that nobody knows.
  - text: For the orders, but not for the page views
    correct: true
  - text: For the page views, because there are more of them
    note: The number does not decide. What does one lost record cost?
  reference_answer: Ask for each kind of data what it costs to lose the last second. PostgreSQL lets you choose this
    for each transaction.
  difficulty: 3
- key: synchronous-replication-solve-4
  concept: synchronous-replication
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program saves its records one after the other over one connection. It sends the next one only when it
    has heard "saved". The leader needs 2 ms to store a record, and the confirmation of the follower takes another
    8 ms. How many records per second can this program save at most?
  answer: 100
  tolerance: 0
  unit: records per second
  reference_answer: 2 + 8 = 10 ms for each record, and 1,000 ÷ 10 = 100. Without waiting for the follower, it would
    be 500. Many programs at once, or many records in one transaction, share the wait and get much further.
  difficulty: 3
- key: leader-failover-recall-1
  concept: leader-failover
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is "split brain" in a database with a leader?
  options:
  - text: Two machines both accept writes as the leader
    correct: true
  - text: A follower answers with older data than the leader
    note: That is replication lag. It passes by itself.
  - text: The data is split over several machines on purpose
    note: That is sharding, and it is no fault.
  reference_answer: Each of them has a history of its own, and nobody can say which one is right.
  difficulty: 1
- key: leader-failover-recall-2
  concept: leader-failover
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Several followers could replace a leader that has crashed. Which one is the best choice?
  options:
  - text: The one that has answered the fewest reads
    note: How busy it was says nothing about how much data it has.
  - text: The one that is nearest to most of the users
    note: Speed can be improved later. Missing writes cannot be brought back.
  - text: The one that has got furthest in the log
    correct: true
  reference_answer: Everything that the new leader does not have is lost for the whole system.
  difficulty: 1
- key: leader-failover-solve-1
  concept: leader-failover
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The leader of a shop numbers its orders. It has given number 502 to Ana and 503 to Chidi, and it has told
    the warehouse, which has a database of its own. Then it crashes. The follower that takes over has only got orders
    up to 501. The next customer is Ben. Type the missing parts.
  typed: true
  accept:
  - - two
    - Two
    - TWO
  - - order 502
    - Order 502
    - ORDER 502
  - - ana
    - ANA
    - Ana's order
    - ana's order
    - ANA'S ORDER
  text: 'The new leader does not know {{2}} orders.

    It gives Ben the number {{502}}.

    In the warehouse, this number belongs to {{Ana}}.'
  decoys:
  - '1'
  - '504'
  - Ben
  - '503'
  replies:
  - piece: '1'
    gap: 1
    note: Count the orders after 501.
  - piece: '504'
    gap: 2
    note: The new leader has never heard of 502 and 503.
  - piece: '503'
    gap: 2
    note: Its last order is 501. It counts on from there.
  - piece: Ben
    gap: 3
    note: The warehouse got its data before the crash.
  reference_answer: Lost writes are worse if another system has already seen them. Ben may now get Ana's parcel. So
    the numbers should not be given out a second time.
  difficulty: 4
- key: leader-failover-solve-2
  concept: leader-failover
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A leader does not wait for its follower, which is 2 seconds behind. Programs write 50 records per second.
    The leader is destroyed. It takes 60 seconds until the follower has taken over, and during this time all writes
    are refused. How many records were reported as "saved" and are lost all the same?
  answer: 100
  tolerance: 0
  unit: records
  reference_answer: 2 seconds × 50 = 100. The 3,000 writes during the 60 seconds were refused. That is annoying, but
    the programs know about it and can try again. Nobody knows about the 100.
  difficulty: 3
- key: leader-failover-solve-3
  concept: leader-failover
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team writes down what happens when its leader fails. One line can lead to two leaders. Find it and fix
    it.
  lines:
  - If the leader is silent for 30 seconds, we act.
  - The follower with the longest log takes over.
  - The old leader may go on until its open writes are done.
  - All programs get the address of the new leader.
  wrong: 2
  fix: The old leader is cut off before the follower takes over.
  decoys:
  - The old leader is cut off one hour after the follower takes over.
  - The old leader keeps the customers that it already has.
  replies:
  - piece: The old leader is cut off one hour after the follower takes over.
    note: For one hour, both machines accept writes.
  - piece: The old leader keeps the customers that it already has.
    note: Then half of the customers have one truth and the rest have another.
  reference_answer: It is not enough to tell the old leader to stop. If it could be reached, there would hardly be
    a failover. It has to be cut off from outside, for example from the power, the network or the storage.
  difficulty: 3
- key: leader-failover-solve-4
  concept: leader-failover
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A leader and a follower stand in two cities. If the follower cannot reach the leader for a minute, it makes
    itself the leader. One night the line between the two cities breaks. Both machines are healthy, and customers
    can reach both. What happens?
  options:
  - text: The first leader stops, because it notices that the follower is gone
    note: Nobody has told it to do so. It only sees that a follower is missing.
  - text: The follower becomes a second leader, and the first goes on
    correct: true
  - text: Nothing changes, because both machines are healthy
    note: The follower cannot see that. For it, a broken line looks like a dead leader.
  reference_answer: Two machines alone cannot find out which of them is cut off. So people add a third place that
    has a vote, and only the side with two of three votes may lead. A later lesson is about such majorities.
  difficulty: 4
- key: leader-replication-connect-1
  concept: leader-replication
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The leader dies, and the follower that takes over was 2 seconds behind. What happened to the last 2 seconds
    of writes?
  options:
  - text: They are missing, although clients were told that they succeeded
    correct: true
  - text: They are safe, because the new leader asks the old one for them
    note: The old leader is dead.
  - text: They are applied twice, once from the logs of both of the leaders
    note: The new leader never received them at all.
  reference_answer: With asynchronous copies, lag is not only a reading problem. At failover it turns into lost data.
  difficulty: 3
- key: synchronous-replication-connect-1
  concept: synchronous-replication
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A single server forces each record of its write-ahead log to disk before it says "saved". So a confirmed
    write survives a crash and a restart. Why can it still make sense to wait for a follower as well?
  options:
  - text: The log on disk is empty after a restart
    note: What was forced to disk is still there. That is the reason for the log.
  - text: The follower can apply the log faster than the server
    note: Speed is not the reason. Waiting makes each write slower.
  - text: The disk itself may be lost, together with the log
    correct: true
  reference_answer: The log protects against a crash. The follower protects against the loss of the whole machine.
    They are two copies of the same records in two places.
  difficulty: 3
- key: leader-replication-distinguish-1
  concept: leader-replication
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A database has one leader and two followers. The followers apply every change within a second. There is also
    a copy of the data from last night, the backup. Which of the two helps?
  groups:
    A follower is enough:
    - The leader's disk breaks for good
    - Twice as many people want to read prices
    Only the backup has the old data:
    - A wrong command set all prices to 0 an hour ago
    - A table was deleted by mistake at noon
  replies:
  - piece: The leader's disk breaks for good
    note: A follower has the data up to the last second. The backup is a night old.
  - piece: Twice as many people want to read prices
    note: A follower can answer reads. A backup on a shelf answers nobody.
  - piece: A wrong command set all prices to 0 an hour ago
    note: The followers copied the command within a second.
  - piece: A table was deleted by mistake at noon
    note: The followers deleted it as well, just after the leader.
  reference_answer: A follower repeats whatever the leader does, the mistakes too. It protects against the loss of a machine.
    A backup keeps an older state.
  difficulty: 3
- key: leader-replication-transfer-1
  concept: leader-replication
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A news site keeps its articles on one leader, which sends every change to each follower itself. There are 500
    changes per second of 2 KB each. 1 MB is 1,000 KB.
  text: With 6 followers the leader sends {{6}} MB per second. Going to 10 followers adds {{4}} MB per second. With 10
    followers each change leaves the leader {{10}} times.
  decoys:
  - '1'
  - '60'
  - '600'
  replies:
  - piece: '1'
    gap: 1
    note: 1 MB per second is the stream to one follower.
  - piece: '10'
    gap: 2
    note: 10 MB is the new total. The question is what is added.
  - piece: '1'
    gap: 3
    note: The leader sends each change to every follower itself.
  reference_answer: Each follower is one more copy of the same stream, 1 MB per second. More followers serve more reads,
    and each one costs the leader something.
  difficulty: 3
- key: synchronous-replication-distinguish-1
  concept: synchronous-replication
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: A leader waits for Follower A before it says "saved". It does not wait for Follower B, which is 10 seconds behind.
    A answers within 5 ms. Put the events for one write in order. One piece is not needed. Leave it out.
  items:
  - The program sends ALD = 25
  - The leader stores it and sends it on
  - Follower A confirms that it has it
  - The program hears "saved"
  - Follower B receives the write
  decoys:
  - The leader waits until B confirms too
  replies:
  - piece: The leader waits until B confirms too
    note: B is the follower that the leader does not wait for.
  - piece: The program hears "saved"
    before: Follower A confirms that it has it
    note: Then the leader would not be waiting for A.
  - piece: Follower B receives the write
    before: The program hears "saved"
    note: B is 10 seconds behind, and nobody waits for it.
  - piece: Follower A confirms that it has it
    before: The leader stores it and sends it on
    note: A cannot confirm a record that was not sent yet.
  reference_answer: The leader is synchronous towards A and asynchronous towards B. Only A stands between the write and
    the answer.
  difficulty: 3
- key: synchronous-replication-transfer-1
  concept: synchronous-replication
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A museum imports 2,000 records. Its leader waits for a follower at each commit, and each commit takes 10 ms
    of waiting. The program puts 50 records into each transaction and runs them one after the other. How many milliseconds
    does it wait for commits in all?
  answer: 400
  tolerance: 0
  unit: ms
  reference_answer: 2,000 ÷ 50 = 40 commits, and 40 × 10 ms = 400 ms. With one commit for each record it would be 20,000
    ms.
  difficulty: 3
- key: leader-failover-distinguish-1
  concept: leader-failover
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A database has one leader and two followers. Which events call for a failover, and after which does a machine
    only need to catch up?
  groups:
    Failover:
    - The leader's disk dies
    - The leader is taken away for a day of repair
    Only catching up:
    - A follower is restarted after an update
    - A follower's cable is pulled for an hour
  replies:
  - piece: The leader's disk dies
    note: Nobody can take writes until another machine leads.
  - piece: The leader is taken away for a day of repair
    note: Writes need a leader for that day.
  - piece: A follower is restarted after an update
    note: The leader goes on taking writes meanwhile.
  - piece: A follower's cable is pulled for an hour
    note: The leader is untouched. The follower asks for what it missed.
  reference_answer: Failover replaces the leader. A follower that was away goes on from its last position, and the writes
    never stopped.
  difficulty: 3
- key: leader-failover-transfer-1
  concept: leader-failover
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A leader of a ticket system dies. Programs keep new writes in a waiting line, 40 per second. After 45 seconds
    a follower has taken over. It can store 100 writes per second, and new writes still arrive. How many seconds after
    the takeover is the line empty?
  answer: 30
  tolerance: 0
  unit: seconds
  reference_answer: 45 × 40 = 1,800 writes wait. The line shrinks by 100 - 40 = 60 per second, and 1,800 ÷ 60 = 30.
  difficulty: 3
---

## One office takes the changes {#leader-replication}
<!-- locator: Idea 1 -->
<!-- concept: leader-replication -->
<!-- level: beginner -->

A firm has a head office and two branches. All three have a copy of the price list.

If everybody could change every copy, the lists would soon differ. So there is one rule. **Changes go to the head office only.**

The head office writes each change into a book and numbers it: 101, 102, 103. Then it sends the page to the branches. They copy the changes in the same order.

If you want to *know* a price, you can ask any branch.

In a database:

- The head office is the **leader**. It takes all writes.
- The branches are the **followers**. They hold copies and answer reads.
- The book is the **log**.

What do you get for it? If one machine burns, copies are left. And many machines can answer questions at the same time.

But a branch may not have received the latest page yet.

<!-- level: intermediate -->

The head office with its numbered book is the leader with its **replication log**. Follow one write:

1. A program sends ALD = 25 to the leader.
2. The leader appends it to its log at position 104 and changes its own table.
3. The record goes to the followers. Each one applies the records strictly in order.

Say that Follower 1 has applied 104 and Follower 2 is still at 101. Then a read of ALD gives 25 on the leader and on Follower 1, and 22 on Follower 2. A follower shows **the state of the leader at an earlier position**.

**A new follower** loads a snapshot that belongs to a known position, say 500. Then it asks for everything after 500. Nobody has to stop writing. A follower that was switched off goes on from its last position in the same way.

**What grows, and what does not:** more followers serve more reads. But each write still goes through the one leader and is then done again on each copy. And every copy holds all the data.

<!-- level: advanced -->

**What is in the log?** There are three common choices:

- *The commands.* Short, but a command that uses the clock or a random number gives another result on each copy.
- *The changed bytes.* PostgreSQL streams its write-ahead log. This is exact, but in general the leader and the follower must run the same major version.
- *The changed rows*, called logical or row-based. This can work between versions, and other programs can read it too.

**Old logs.** The leader cannot keep its log for ever. If a follower is away for too long, the records it needs are gone, and it must start again from a snapshot. If the leader keeps them for its sake, its disk can fill up.

**Writes cost everywhere.** With 2,000 writes per second and room for 10,000 operations, each follower has only 8,000 left for reads. The more writes there are, the less a further follower brings.

A leader is needed for each *set* of data, not for the whole system. Later you split the data, and each part has its own leader.


## Wait for the branch, or not? {#synchronous-replication}
<!-- locator: Idea 2 -->
<!-- concept: synchronous-replication -->
<!-- level: beginner -->

You call the head office with your new address. When may the clerk say "saved"?

**At once.** It stands in the book of the office. The call is short. But if the office burns down a minute later, your address is gone. And you were told that it was saved.

**After a branch has confirmed.** The clerk calls a branch, waits, and then says "saved". The call takes longer. But now two books have your address.

And if the branch does not pick up? Then you wait, although the head office is fine.

In a database, the first way is called **asynchronous**, and the second **synchronous**.

Neither is better in every case. You choose between a quick answer and a promise that survives a fire. For an order you will wait. For a counter of page views you will not.

<!-- level: intermediate -->

The clerk who waits for a branch is a leader that waits for a confirmation. The question is always the same: **what must have happened before the program hears "saved"?**

Take a leader that stores a write in 2 ms. The confirmation of Follower 1 comes 3 ms later, and that of the distant Follower 2 comes 80 ms later.

- **Asynchronous:** answer after 2 ms. If the leader is lost now, so is the write.
- **Wait for Follower 1:** answer after 5 ms. The write is on two machines.
- **Wait for both:** answer after 82 ms. The slowest one sets the speed.

And if Follower 2 is switched off, waiting for both means waiting without end. So with each follower that *must* confirm, one more machine can stop all writes.

The usual middle way: **wait for any one of several followers.** One may fail, and the writes go on. This is often called semi-synchronous.

The program can be told "saved" only once. So choose for each kind of data what this word should mean.

<!-- level: advanced -->

**"Confirmed" has several meanings.** In PostgreSQL, `synchronous_commit` says what the leader waits for: the follower has received the record (`remote_write`), has forced it to disk (`on`), or has applied it so that readers see it (`remote_apply`). With `on`, a read on the follower right after "saved" can still show the old value.

**How many?** `synchronous_standby_names = 'ANY 1 (a, b, c)'` waits for one of three. The failover then has to find the follower that has the write. "Any one" does not say which one.

**What happens if nobody confirms?** Systems differ. PostgreSQL goes on waiting. MySQL with its semi-synchronous plugin falls back to asynchronous after a timeout. So the promise can disappear quietly, just when things go wrong. Watch for it.

**No answer is not "no".** If the leader dies while a program is waiting, the write may be on a follower or not. The program cannot know.

Waiting costs one trip to the follower and back. Between continents, that is tens of milliseconds or more for each commit, and no faster machine changes it.


## When the head office is silent {#leader-failover}
<!-- locator: Idea 3 -->
<!-- concept: leader-failover -->
<!-- level: beginner -->

One morning the head office does not answer. Changes pile up. A branch has to take over. This is called **failover**.

It sounds simple, but there are three hard questions.

**Is the office really gone?** Perhaps only the phone is broken, or everybody is very busy. If you act too soon, you replace an office that works.

**Which branch takes over?** The one with the most pages. Pages that no branch has received are lost.

**What if the old office wakes up?** It does not know that it was replaced. It goes on taking changes. Now there are two head offices with two price lists.

The last case is the worst. It is called **split brain**. So you have to make sure that the old office is really closed *before* the branch takes over.

<!-- level: intermediate -->

The silent head office is a leader that no longer answers. Follow a **failover** with positions. The leader did not wait for its followers. It crashed at 108. Follower 1 has 107, and Follower 2 has 105.

1. **Notice.** No sign of life for 30 seconds. Nobody can prove that the leader is dead. It is a guess based on silence.
2. **Choose.** Follower 1 has the longest log, so it loses the least. Record 108 is lost, although the program was told "saved".
3. **Shut out the old leader**, for example by cutting its power. This is called **fencing**.
4. **Switch.** Follower 1 accepts writes. Its next one gets position 108. Programs get the new address, and Follower 2 asks for everything after 105.
5. **Bring back the old one.** It has another record at 108. This record has to be thrown away before the machine can follow.

If step 3 is missing, both accept writes. Then there are two histories after 107, and nobody can join them without losing something.

<!-- level: advanced -->

**The timeout is a trade.** With 5 seconds, a leader that pauses for 10 is replaced for nothing. With 5 minutes, all writes stand still for 5 minutes.

**Numbers given out twice.** If the new leader is behind, it may give out order number 502 a second time. Other systems that already know the first 502 now mix up two customers.

**What the tools do.** PostgreSQL itself does not notice that a leader has failed. That is left to other tools. Its documentation warns that the old leader must be told that it is no longer the leader. `pg_rewind` brings an old leader back in line after the histories have split.

**By hand or automatic?** Some teams let a person decide, because a wrong failover can cost more than a few minutes of waiting. Teams disagree about this.

**Where the picture breaks down:** in a firm, people can look out of the window and see that the office has burnt down. A follower has only silence to go by, and silence has many causes. A safe choice needs a majority of machines that agree.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on replication with a single leader.
- [Log-shipping standby servers](https://www.postgresql.org/docs/current/warm-standby.html) in PostgreSQL: streaming, synchronous replication and its settings.
- [Failover](https://www.postgresql.org/docs/current/warm-standby-failover.html) in PostgreSQL: what the database leaves to you.
- [Semisynchronous replication](https://dev.mysql.com/doc/refman/8.4/en/replication-semisync.html) in MySQL: what happens after a timeout.
