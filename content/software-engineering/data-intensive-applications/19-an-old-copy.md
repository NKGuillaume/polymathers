---
slug: an-old-copy
title: An old copy
objectives:
- Say how far behind a copy is and what a reader sees
- Give users a view in which their own changes are there
- Name which guarantee is missing when a page behaves strangely
concepts:
- replication-lag
- read-your-own-writes
- monotonic-reads
exercises:
- key: replication-lag-do-1
  concept: replication-lag
  kind: check
  dimension: comprehension
  format: choice
  prompt: A firm prints copies of its directory every Friday at noon. The main directory can change at any time. For
    how long can a printed copy show an old phone number, if every print is on time?
  options:
  - text: For five days at most, one working week
    note: A number may change on Friday at one, just after the print. The next copy comes on the next Friday. Count
      the weekend as well.
  - text: For a few minutes, until the change is made
    note: The change is made in the main directory. The paper copy does not notice it.
  - text: For up to a week
    correct: true
  reference_answer: In the worst case a change just misses the print and waits a whole week. This wait is the lag,
    and the copy gives no sign of it.
  difficulty: 1
- key: replication-lag-do-2
  concept: replication-lag
  kind: check
  dimension: application
  format: blanks
  prompt: The city in Ana's profile is Lyon. At 10:00:00, Ana's change to Oslo is saved on the leader. Follower 1
    applies every change 2 seconds after the leader, and Follower 2 applies it 40 seconds after the leader. Nobody
    else changes anything.
  text: 'A read from Follower 1 at 10:00:01 returns {{Lyon}}.

    A read from Follower 1 at 10:00:05 returns {{Oslo}}.

    Follower 2 returns the new city only from {{10:00:40}} on.

    After that, all three copies are {{equal}}.'
  decoys:
  - '10:00:02'
  - different
  - an error
  replies:
  - piece: '10:00:02'
    gap: 3
    note: That is Follower 1. Follower 2 is much further behind.
  - piece: different
    gap: 4
    note: No new change comes, and the last one has now arrived everywhere.
  - piece: an error
    gap: 1
    note: A follower does not know that it is behind. It simply answers.
  - piece: Oslo
    gap: 1
    note: The change is one second old. How long does Follower 1 need?
  - piece: Lyon
    gap: 2
    note: 5 seconds have passed. Follower 1 needs 2.
  reference_answer: Between 10:00:02 and 10:00:40, two copies gave two different answers, and no machine was broken.
  difficulty: 2
- key: replication-lag-do-3
  concept: replication-lag
  kind: check
  dimension: application
  format: sort
  prompt: A shop reads from followers that copy from a leader. Users report strange things. Which of them can replication
    lag explain?
  groups:
    Lag explains it:
    - A new comment is missing and appears 3 seconds later
    - For some seconds, two pages show two prices for one lamp
    Look for another cause:
    - The leader itself returns the old price
    - The price is still wrong when all followers have caught up
  replies:
  - piece: A new comment is missing and appears 3 seconds later
    note: It came by itself, as soon as the copy had caught up.
  - piece: For some seconds, two pages show two prices for one lamp
    note: The two pages may have asked two different copies.
  - piece: The leader itself returns the old price
    note: The leader has every change first. Was the write ever made?
  - piece: The price is still wrong when all followers have caught up
    note: If nobody is behind any more, lag cannot be the reason.
  reference_answer: Lag heals by itself. If a value stays wrong, look at the write itself, at a cache or at the program.
  difficulty: 2
- key: replication-lag-do-4
  concept: replication-lag
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'The followers of a shop are usually less than 0.1 seconds behind. A developer writes: "Our copies are eventually
    consistent, so every change is there within a second." What is wrong with this sentence?'
  options:
  - text: The promise covers only the leader, not the followers
    note: 'It is about the copies: they become equal.'
  - text: The promise says nothing about how long it takes
    correct: true
  - text: The promise holds only while nobody reads from the copies
    note: Reading does not disturb the copying.
  reference_answer: A small lag today is an observation, not a promise. Under heavy load, or when the network is disturbed,
    0.1 seconds can become minutes. Ask what your program does then.
  difficulty: 3
- key: read-your-own-writes-do-1
  concept: read-your-own-writes
  kind: check
  dimension: comprehension
  format: choice
  prompt: You make two changes at the main office. For the first you get a slip with "entry 208", and for the second
    a slip with "entry 215". At a branch, the clerk looks at one slip and checks whether the branch has got that far.
    Which slip do you show, so that you see both changes?
  options:
  - text: The slip with 215
    correct: true
  - text: The slip with 208, since it was the first change
    note: A branch that has got as far as 210 would let you in. Your second change, 215, would be missing.
  - text: Either of them, since both changes are yours
    note: With 208, a branch at 210 is good enough. But at 210 it does not have your entry 215 yet.
  reference_answer: A branch copies the entries in order. If it has got as far as 215, it also has 208. So a program
    needs to remember only the latest number.
  difficulty: 1
- key: read-your-own-writes-do-2
  concept: read-your-own-writes
  kind: check
  dimension: application
  format: blanks
  prompt: 'Ana changes the city in the profile from Lyon to Oslo. The leader answers: "saved, position 208". Ana''s
    browser remembers the 208. Follower 1 has applied everything up to 207, and Follower 2 has everything up to 210.
    The rule: a follower may answer a user only if it has reached the position that the browser sends along.'
  text: 'Follower 1 may not answer Ana, because its 207 is below {{208}}.

    Follower 2 may answer. It shows {{Oslo}}.

    Ben has changed nothing. Follower 1 may answer Ben and shows Ana''s city as {{Lyon}}.

    When Follower 1 applies one more record, it {{may answer Ana too}}.'
  decoys:
  - '210'
  - an error
  - still has to send Ana away
  replies:
  - piece: '210'
    gap: 1
    note: 210 is how far Follower 2 has got. Which number did Ana get?
  - piece: an error
    gap: 3
    note: The rule asks for a position only if the user has one. Ben has none.
  - piece: still has to send Ana away
    gap: 4
    note: 207 and one more is 208.
  - piece: Oslo
    gap: 3
    note: Follower 1 has not applied Ana's change.
  reference_answer: 'Only the person who made the change is protected. That is enough: Ben does not know that there
    is something newer.'
  difficulty: 3
- key: read-your-own-writes-do-3
  concept: read-your-own-writes
  kind: check
  dimension: application
  format: blanks
  prompt: 'Each follower has a name and a position in the log. A user has written something at the position `seen`.
    Return the names of all followers that may answer this user, in the given order.


    Example: `ready({''A'': 207, ''B'': 210, ''C'': 208}, 208)` returns `[''B'', ''C'']`.


    Three pieces in the bank are mistakes.'
  text: "def ready(positions, seen):\n    names = []\n    for name, position in positions.items():\n        if {{position}}\
    \ {{>=}} {{seen}}:\n            names.append({{name}})\n    return names"
  decoys:
  - '>'
  - len(names)
  - positions
  code: true
  replies:
  - piece: '>'
    gap: 2
    note: 'This refuses a follower that has got exactly as far as the write. `ready({''A'': 207, ''B'': 210, ''C'':
      208}, 208)` returns `[''B'']`.'
  - piece: len(names)
    gap: 3
    note: 'This compares with the number of names found so far. `ready({''A'': 207, ''B'': 210, ''C'': 208}, 208)`
      returns `[''A'', ''B'', ''C'']`.'
  - piece: positions
    gap: 4
    note: 'This collects the whole table again and again. `ready({''A'': 5}, 5)` returns `[{''A'': 5}]`.'
  reference_answer: A follower at 208 has applied the record 208, so equal is enough. If the list is empty, the program
    can wait a moment or ask the leader.
  difficulty: 3
- key: read-your-own-writes-do-4
  concept: read-your-own-writes
  kind: check
  dimension: comprehension
  format: choice
  prompt: Ana changes the city on the laptop. The browser there remembers the position 208 and sends it with each
    read. A minute later Ana opens the same profile on the phone and sees the old city. Why did the protection not
    help?
  options:
  - text: The phone always asks slower followers than the laptop does
    note: It may ask the same ones. What does it send along?
  - text: The change was saved only on the laptop, not on the leader
    note: The leader had confirmed it with a position.
  - text: The phone does not know the position 208
    correct: true
  reference_answer: The position belonged to one browser, not to Ana. To cover all devices, it must be kept in a place
    that both can read, for example with the login session on the server.
  difficulty: 3
- key: monotonic-reads-do-1
  concept: monotonic-reads
  kind: check
  dimension: comprehension
  format: choice
  prompt: In a match, the number of goals can only go up. Three people look first at one board and then at another.
    For whom does time run backwards?
  options:
  - text: For Ben, who sees 3 goals and then 2 goals
    correct: true
  - text: For Ana, who sees 1 goal and then 3 goals
    note: Ana has missed a step, but the second board is newer than the first. Time went forwards.
  - text: For Chidi, who sees 2 goals and then 2 goals
    note: Both boards show the same state. Nothing has gone back.
  reference_answer: 'The second board that Ben looked at is behind the first. Monotonic reads promise only this: after
    a newer state, you never see an older one.'
  difficulty: 1
- key: monotonic-reads-do-2
  concept: monotonic-reads
  kind: check
  dimension: application
  format: blanks
  prompt: 'The leader''s log contains, among other records:


    position 207: ALD = 22

    position 209: ALD = 24

    position 211: ALD = 25


    Follower 1 has applied everything up to 212. Follower 2 has applied everything up to 208. Ben loads the price
    page twice. The first time Follower 1 answers, the second time Follower 2.'
  text: 'The first page shows ALD at {{25}}.

    The second page shows ALD at {{22}}.

    For Ben, time seems to run {{backwards}}.

    If Ben''s browser remembers the position of the first answer, Follower 2 may answer only when it has reached {{212}}.'
  decoys:
  - '24'
  - '208'
  - faster
  replies:
  - piece: '24'
    gap: 2
    note: 24 stands at 209, and Follower 2 has only got to 208.
  - piece: '24'
    gap: 1
    note: 24 stands at 209. Follower 1 is further than that.
  - piece: '208'
    gap: 4
    note: Follower 2 is already there, and it shows an older price than the first page.
  - piece: faster
    gap: 3
    note: Compare the second price with the order of the log.
  reference_answer: Each answer alone is fine. Only the order of the two is wrong. The remedy is the same position
    trick, but this time with the position that was read and not the one that was written.
  difficulty: 3
- key: monotonic-reads-do-3
  concept: monotonic-reads
  kind: check
  dimension: application
  format: order
  prompt: 'Chidi asks in a chat: "Is ALD at 25?" The question is saved on shard 1. Two seconds later, Dana answers
    "Yes", and this is saved on shard 2. A reader uses followers. The follower of shard 1 is 5 seconds behind its
    leader. The follower of shard 2 is 1 second behind. In which order do these things happen?'
  items:
  - The question is saved on the leader of shard 1
  - The answer is saved on the leader of shard 2
  - The reader can see the answer
  - The reader can see the question
  replies:
  - piece: The reader can see the question
    before: The reader can see the answer
    note: The question becomes visible after 0 + 5 seconds, the answer after 2 + 1 seconds.
  - piece: The reader can see the answer
    before: The answer is saved on the leader of shard 2
    note: A follower only shows what its leader has already saved.
  - piece: The answer is saved on the leader of shard 2
    before: The question is saved on the leader of shard 1
    note: Dana answers two seconds after the question.
  reference_answer: For two seconds, the reader sees an answer without a question. Each shard is in order by itself,
    but nothing keeps order between the two.
  difficulty: 3
- key: monotonic-reads-do-4
  concept: monotonic-reads
  kind: check
  dimension: comprehension
  format: choice
  prompt: To avoid jumps back in time, a site always sends Ben to Follower 1. One day Follower 1 breaks down, and
    Ben is sent to Follower 2, which is further behind. What happens?
  options:
  - text: Nothing special, since both followers copy the same log
    note: They copy the same log, but they have not got equally far.
  - text: Ben can read nothing until Follower 1 is repaired
    note: Follower 2 is healthy and answers.
  - text: Ben can see an older state than before the switch
    correct: true
  reference_answer: The fixed follower was a simple means, and it ends with the follower. If the guarantee must hold
    in this case too, the position of the last read has to travel along.
  difficulty: 3
- key: replication-lag-recall-1
  concept: replication-lag
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is replication lag?
  options:
  - text: How long the leader needs to store a write
    note: That is part of the write itself.
  - text: How long a request travels to the server
    note: That is network latency.
  - text: How far a follower is behind the leader
    correct: true
  reference_answer: It can be measured as time or as a distance in the log. As long as it lasts, the follower gives
    old answers.
  difficulty: 1
- key: replication-lag-recall-2
  concept: replication-lag
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "eventual consistency" promise?
  options:
  - text: If writing stops, the copies become equal at some point
    correct: true
  - text: All copies hold the same data at every single moment
    note: That is far stronger, and costs more.
  - text: Every read returns the latest write, whichever copy is asked
    note: A read may well return an old value.
  reference_answer: It says nothing about how long that takes.
  difficulty: 1
- key: replication-lag-solve-1
  concept: replication-lag
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The log of a leader has reached position 9,000. A follower has applied everything up to 8,400. The leader
    has been writing 200 records per second for hours. About how many seconds old is the state that the follower shows?
  answer: 3
  tolerance: 0
  unit: seconds
  reference_answer: 9,000 - 8,400 = 600 records, and 600 ÷ 200 = 3. The follower shows what the leader looked like
    when it was at 8,400, which was 3 seconds ago.
  difficulty: 2
- key: replication-lag-solve-2
  concept: replication-lag
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A monitor shows how old the last change is that a follower has applied. At 3 in the morning it reports "45
    minutes" and wakes somebody up. The leader is at log position 7,120, and so is the follower. What is going on?
  options:
  - text: The follower is 45 minutes behind and has to be replaced
    note: Compare the two positions. Is there a record that the follower does not have?
  - text: Nothing is wrong. Nobody has written for 45 minutes
    correct: true
  - text: The leader has stopped sending its log to the follower
    note: Then the position of the leader would be ahead, unless there was nothing to send.
  reference_answer: The age of the last change grows whenever nobody writes. So compare the positions as well. In
    PostgreSQL you can ask both servers for their position in the log.
  difficulty: 4
- key: replication-lag-solve-3
  concept: replication-lag
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A bank shows whether an invoice is paid. Pages read from a follower that applies each change 3 seconds after
    the leader. At 12:00:00 the leader saves that the invoice of Dana changes from "open" to "paid". Type the missing
    parts.
  typed: true
  accept:
  - - Open
    - OPEN
    - unpaid
    - Unpaid
    - UNPAID
    - not paid
    - Not paid
    - NOT PAID
  - - Paid
    - PAID
  - - Leader
    - LEADER
    - main copy
    - Main copy
    - MAIN COPY
    - primary
    - Primary
    - PRIMARY
    - leading server
    - Leading server
    - LEADING SERVER
  text: 'A page loaded at 12:00:02 shows the invoice as {{open}}.

    A page loaded at 12:00:04 shows it as {{paid}}.

    At 12:00:02 the payment was already stored on the {{leader}}.'
  decoys:
  - nowhere
  - lost
  - follower
  replies:
  - piece: paid
    gap: 1
    note: After 2 seconds the change has not arrived yet.
  - piece: open
    gap: 2
    note: After 4 seconds the follower has the change.
  - piece: follower
    gap: 3
    note: The follower gets it at 12:00:03.
  - piece: nowhere
    gap: 3
    note: Where do writes go first?
  - piece: lost
    gap: 1
    note: Nothing is lost. The page shows the state from before the change.
  reference_answer: The payment was never in danger. Only the page was behind. But Dana sees "open" and may pay again.
  difficulty: 2
- key: replication-lag-solve-4
  concept: replication-lag
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A shop has a leader and followers that may be some seconds behind. Which reads can go to a follower, and
    which should go to the leader?
  groups:
    A follower will do:
    - The sales chart of last year
    - The page that describes a lamp
    Ask the leader:
    - The balance, just before a payout
    - The stock, just before the last lamp is sold
  replies:
  - piece: The sales chart of last year
    note: Do a few seconds matter for a year that is over?
  - piece: The page that describes a lamp
    note: If the text is 3 seconds old, nobody is harmed.
  - piece: The balance, just before a payout
    note: An old balance could allow a payout that is not covered.
  - piece: The stock, just before the last lamp is sold
    note: An old stock of 1 could be sold a second time.
  reference_answer: Ask what happens if the answer is some seconds old. If a decision depends on it that cannot be
    taken back, do not trust a copy.
  difficulty: 2
- key: read-your-own-writes-recall-1
  concept: read-your-own-writes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the guarantee "read your own writes" promise?
  options:
  - text: Everybody sees your changes as soon as they are saved
    note: It covers only the person who wrote. Others may see them later.
  - text: You always see the changes that you made yourself
    correct: true
  - text: You see all changes by all users, in the right order
    note: It says nothing about the changes of others.
  reference_answer: It is a small promise, and so it is cheap. Most readers can still be served by followers.
  difficulty: 1
- key: read-your-own-writes-recall-2
  concept: read-your-own-writes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these lets a user always see their own change, although the followers are behind?
  options:
  - text: Send every read to a follower chosen by chance
    note: Sooner or later it hits one that does not have the change.
  - text: Send each write to the leader twice, one right after the other
    note: The followers do not get it any sooner.
  - text: Send this user's reads to the leader for a while
    correct: true
  reference_answer: '"For a while" must be longer than the lag. If that is not certain, the log position of the write
    is the better choice.'
  difficulty: 1
- key: read-your-own-writes-solve-1
  concept: read-your-own-writes
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a comment section with one leader and several followers. Find the line that confuses users, and
    fix it.
  lines:
  - Comments are written to the leader.
  - Other people's comments are read from any follower.
  - Your own new comment is read from any follower.
  - Old articles are read from any follower.
  wrong: 2
  fix: Your own new comment is read from the leader.
  decoys:
  - Your own new comment is written to a follower.
  - Your own new comment is hidden from you for a minute.
  replies:
  - piece: Your own new comment is written to a follower.
    note: Followers take no writes from programs. They only copy the leader.
  - piece: Your own new comment is hidden from you for a minute.
    note: Then you think that it is lost and write it again.
  reference_answer: Only the writer notices that a copy is behind, so only the writer needs the leader.
  difficulty: 2
- key: read-your-own-writes-solve-2
  concept: read-your-own-writes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: After each change, a site reads a user's pages from the leader for 10 seconds, and after that from a follower
    again. Today the followers are 90 seconds behind. Ana changes a photo and looks at the page 20 seconds later.
    What does Ana see?
  options:
  - text: The old photo, since the 10 seconds were only a guess
    correct: true
  - text: The new photo, since more than 10 seconds have passed
    note: The clock of the site says nothing about how far the follower is.
  - text: An error, since the follower is too far behind to answer
    note: A follower does not refuse. It shows what it has.
  reference_answer: Ana sees the new photo first and the old one after 10 seconds, which is even more confusing. A
    fixed time works only as long as the lag stays below it. With the log position, the follower itself can tell.
  difficulty: 3
- key: read-your-own-writes-solve-3
  concept: read-your-own-writes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Chidi places an order. The leader saves it at position 5,012 and tells the browser this number. There are
    three followers. A has applied everything up to 5,007, B up to 5,015 and C up to 5,012. Chidi must see the order.
    Type the missing parts.
  typed: true
  accept:
  - - two
    - Two
    - TWO
  - - five
    - Five
    - FIVE
  - - Leader
    - LEADER
    - main copy
    - Main copy
    - MAIN COPY
    - primary
    - Primary
    - PRIMARY
  text: 'At this moment, {{2}} of the 3 followers may answer Chidi.

    Follower A first has to apply {{5}} more records.

    If no follower were ready, the program could wait or ask the {{leader}}.'
  decoys:
  - '1'
  - '3'
  - warehouse
  replies:
  - piece: '1'
    gap: 1
    note: C has reached exactly 5,012. Does it have the order?
  - piece: '3'
    gap: 1
    note: A has not reached 5,012 yet.
  - piece: '3'
    gap: 2
    note: Count from 5,007 to 5,012.
  - piece: warehouse
    gap: 3
    note: Which machine had the order first?
  reference_answer: B is further than needed, C has got just far enough, and A is still missing the order.
  difficulty: 2
- key: read-your-own-writes-solve-4
  concept: read-your-own-writes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Every logged-in user of a site can write, and nearly all of them write something every few seconds, as in
    a chat. A team wants to give them "read your own writes" by reading from the leader for a minute after each write.
    What will happen?
  options:
  - text: The followers become faster, because they have fewer writes to copy
    note: Each follower still has to apply every write.
  - text: Nearly all reads go to the leader, and the followers stand idle
    correct: true
  - text: Users see old messages, because the leader is behind its followers
    note: The leader is never behind. All changes start there.
  reference_answer: The method is good when few users write. If everybody writes, use log positions, or keep a copy
    of the own message in the browser until the server shows it.
  difficulty: 4
- key: monotonic-reads-recall-1
  concept: monotonic-reads
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do "monotonic reads" promise?
  options:
  - text: You always see the newest state that there is
    note: What you see may be old. It only never gets older.
  - text: You never see an older state after a newer one
    correct: true
  - text: You see your own changes as soon as you make them
    note: That is "read your own writes".
  reference_answer: The state that you see may stand still for a while, or move forward. It does not go back.
  difficulty: 1
- key: monotonic-reads-recall-2
  concept: monotonic-reads
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the guarantee "consistent prefix" promise?
  options:
  - text: If a reader has seen a value, they see it for ever, until they log out
    note: The value may change. The point is the order of the changes.
  - text: If a write was saved, all readers see it within the same second
    note: It says nothing about how quickly a write is seen.
  - text: If writes came in some order, readers see them in this order
    correct: true
  reference_answer: 'A reader sees the beginning of the history without gaps: the question before the answer. It is
    easy with one log, and hard if the data is split over several.'
  difficulty: 1
- key: monotonic-reads-solve-1
  concept: monotonic-reads
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Three guarantees can be missing when a site reads from followers. Which one is missing in each case?
  groups:
    Read your own writes:
    - You change your password hint, and the page shows the old one
    - You upload a photo, and your album is empty
    Monotonic reads:
    - You see 5 new reviews, reload, and there are only 3
    - A parcel is "delivered", and after a reload "on the way"
    Consistent prefix:
    - You read "Thanks for the tip!" and there is no tip yet
  replies:
  - piece: You change your password hint, and the page shows the old one
    note: Who made the change, and who misses it?
  - piece: You upload a photo, and your album is empty
    note: You wrote it yourself, and it is not there.
  - piece: You see 5 new reviews, reload, and there are only 3
    note: You did not write them. You had already seen more than this.
  - piece: A parcel is "delivered", and after a reload "on the way"
    note: You had already seen the newer state.
  - piece: You read "Thanks for the tip!" and there is no tip yet
    note: Two writes belong together, and the later one is seen first.
  reference_answer: 'Ask: did I write it myself, had I already seen something newer, or do two writes appear in the
    wrong order?'
  difficulty: 3
- key: monotonic-reads-solve-2
  concept: monotonic-reads
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'Three followers have reached different positions in the log: A is at 90, B is at 84, and C is at 87. A
    reader has just been served by C and must not go back in time. Type the missing parts.'
  typed: true
  accept:
  - - a
  - - b
  - - three
    - Three
    - THREE
  text: 'The next read can go to C again or to follower {{A}}.

    Follower {{B}} would show an older state.

    It has to apply {{3}} more records before it may answer this reader.'
  decoys:
  - '6'
  - '87'
  replies:
  - piece: B
    gap: 1
    note: Is 84 as far as 87?
  - piece: A
    gap: 2
    note: A is ahead of C. Its state is newer.
  - piece: '6'
    gap: 3
    note: That is the distance to A. The reader was served by C.
  - piece: '87'
    gap: 3
    note: That is the position. How many records are missing until then?
  reference_answer: The follower need not be the newest one. It must only be at least as far as the last one that
    this reader has seen.
  difficulty: 2
- key: monotonic-reads-solve-3
  concept: monotonic-reads
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A site has three followers, and each page view goes to one of them by chance. Readers complain that comments
    appear, disappear and appear again. What is the smallest change that helps?
  options:
  - text: Choose the follower by a hash of the user number
    correct: true
  - text: Send all reads of all users to the leader
    note: That works, but then the followers are of no use.
  - text: Add a fourth follower, so that each has less to do
    note: Then there is one more copy with an age of its own.
  reference_answer: The same user now always gets the same follower. The follower may be behind, but it does not jump
    back. If it fails, there can be one jump.
  difficulty: 2
- key: replication-lag-connect-1
  concept: replication-lag
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Ana changes a display name. The profile page reads from the leader and shows the new name. The search on
    the same site still finds only the old one. What explains this best?
  options:
  - text: The leader has not saved the change yet, but only shows it
    note: If it had not saved it, the profile page would not have it either.
  - text: The search index is derived data and is behind by itself
    correct: true
  - text: The guarantee "monotonic reads" is missing for the search
    note: Nobody has gone from a newer to an older state in the same place. What feeds the search?
  reference_answer: Reading from the leader helps only for data that the leader has. A search index, a cache or a
    report gets its data later, and each of them has a lag of its own.
  difficulty: 4
- key: read-your-own-writes-connect-1
  concept: read-your-own-writes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A team is tired of old reads. It sets the leader so that it says "saved" only when all 6 followers have
    applied the write. What do they pay?
  options:
  - text: Each write waits for the slowest of the six
    correct: true
  - text: Each read has to ask all six followers
    note: Reads can now go to any one of them.
  - text: A confirmed write can be lost with the leader
    note: 'On the contrary: it is on seven machines.'
  reference_answer: And if one follower breaks down, all writes stop. Lag is not removed by this. It is moved from
    the readers to the writers.
  difficulty: 4
- key: replication-lag-distinguish-1
  concept: replication-lag
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A follower stands in the same building. A read sent to it is answered within 2 ms. It applies each change 40
    seconds after the leader. At 9:00:00 the leader changes a price. A program reads from the follower at 9:00:10.
  text: The answer arrives after about {{2 ms}}. It shows the {{old}} price. The follower shows the new price from {{9:00:40}}
    on.
  decoys:
  - 40 seconds
  - new
  - '9:00:12'
  replies:
  - piece: 40 seconds
    gap: 1
    note: That is how far the follower is behind, not how long a request takes.
  - piece: new
    gap: 2
    note: Only 10 of the 40 seconds have passed.
  - piece: '9:00:12'
    gap: 3
    note: The quick answer to a request does not speed up the copying.
  reference_answer: How long a request takes and how old its answer is are two different things. A quick follower can
    be far behind.
  difficulty: 3
- key: replication-lag-transfer-1
  concept: replication-lag
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A shop's leader writes 500 records per second during a sale. A follower can apply only 300 per second. It was
    up to date when the sale began. After 10 minutes the sale ends, and the leader writes 100 per second. How many seconds
    later has the follower caught up?
  answer: 600
  tolerance: 0
  unit: seconds
  reference_answer: In the sale it falls behind by 200 × 600 = 120,000 records. Afterwards it gains 300 - 100 = 200 per
    second, so it needs 600 seconds.
  difficulty: 3
- key: read-your-own-writes-distinguish-1
  concept: read-your-own-writes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A site remembers for each user the log position of their last write. A follower may answer only if it has reached
    that position. Ben has never written. Ben sees 5 comments, reloads and sees 3. Why does the rule not stop this?
  options:
  - text: It keeps track only of writes, not of reads
    correct: true
  - text: The followers apply the comments in a random order
    note: A follower applies the log in order. The two followers have only got different distances.
  - text: Ben's position is too high for any follower to meet
    note: Ben has no position at all, so every follower may answer.
  reference_answer: Read your own writes protects what you wrote. That what you have seen does not vanish is monotonic
    reads, which needs the position of the last read.
  difficulty: 3
- key: read-your-own-writes-transfer-1
  concept: read-your-own-writes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A shopping list app keeps each login's last write position on the server. You add milk on your phone and then
    look at your watch, which uses the same login. Put the events in order. One piece is not needed. Leave it out.
  items:
  - The phone sends "add milk" to the leader
  - The leader saves it at position 90
  - The server notes 90 for your login
  - The watch asks for the list
  - A follower that has reached 90 answers
  decoys:
  - The watch sends the position it saved
  replies:
  - piece: The watch sends the position it saved
    note: The watch has written nothing, so it holds no position.
  - piece: The server notes 90 for your login
    before: The leader saves it at position 90
    note: The position exists only once the leader has saved the write.
  - piece: The watch asks for the list
    before: The server notes 90 for your login
    note: Then the server would not yet know which position to ask for.
  - piece: A follower that has reached 90 answers
    before: The watch asks for the list
    note: The follower is chosen for a request that has arrived.
  reference_answer: The position travels with the login and not with the device. So the watch is protected too.
  difficulty: 3
- key: monotonic-reads-distinguish-1
  concept: monotonic-reads
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'A price only goes up: 22, then 24, then 25. Each line shows what one reader saw, in order. Which lines break
    monotonic reads?'
  groups:
    Allowed:
    - 22, then 22, then 22
    - 22, then 25, then 25
    Broken:
    - 24, then 22
    - 25, then 25, then 24
  replies:
  - piece: 22, then 22, then 22
    note: The values are old, but they never go back.
  - piece: 22, then 25, then 25
    note: A step may be skipped.
  - piece: 24, then 22
    note: 22 is older than 24, which the reader had already seen.
  - piece: 25, then 25, then 24
    note: The last read is older than the two before it.
  reference_answer: Old data is allowed, and so is standing still. Only going back from a newer value to an older one
    is not.
  difficulty: 3
- key: monotonic-reads-transfer-1
  concept: monotonic-reads
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A browser keeps the highest log position that it has seen, so that no follower takes it back in time. Two pages
    load at once. The answer with 212 arrives first, then the one with 208. Find the line and fix it.
  code: true
  lines:
  - seen = 0
  - 'def note(position):'
  - '    global seen'
  - '    seen = position'
  wrong: 3
  fix: '    seen = max(seen, position)'
  decoys:
  - '    seen = min(seen, position)'
  - '    seen = seen + position'
  replies:
  - piece: '    seen = min(seen, position)'
    note: '`seen` starts at 0 and stays there, so any follower may answer.'
  - piece: '    seen = seen + position'
    note: After 212 and 208 it is 420. No follower has got that far.
  reference_answer: Answers can arrive out of order. The mark must only move forward, so it keeps the larger of the two.
  difficulty: 3
---

## The printed copy {#replication-lag}
<!-- locator: Idea 1 -->
<!-- concept: replication-lag -->
<!-- level: beginner -->

A firm has a main directory and printed copies of it. On Monday, Ben gets a new phone number. The main directory is changed at once. The printed copies are renewed on Friday.

On Wednesday you look at a printed copy. You find the old number. Nothing warns you. The page looks as good as ever.

Nobody has made a mistake. The copy is only **behind**.

In a database:

- The main directory is the leader.
- The printed copies are the followers.
- The days between Monday and Friday are the **lag**.

Usually the lag is much less than a second. But it can grow. If the leader is very busy or the network is bad, a copy can be minutes behind.

If nobody changes anything for a while, all copies become equal. But until then, two people can ask the same question and get two answers.

<!-- level: intermediate -->

The printed copy that is behind is a follower with **replication lag**. It has two measures:

- **In the log:** the leader is at 9,000 and the follower at 8,400. It is missing 600 records.
- **In time:** if the leader writes 200 records per second, that is about 3 seconds.

Trace one change. Ana's city changes from Lyon to Oslo at 10:00:00. Follower 1 is 2 seconds behind, and Follower 2 is 40 seconds behind.

- At 10:00:01, both followers still say Lyon.
- At 10:00:05, Follower 1 says Oslo and Follower 2 says Lyon.
- From 10:00:40 on, all say Oslo.

If writing stops, all copies become equal at some point. This promise is called **eventual consistency**. It sets no time limit.

So for each read, ask: what happens if the answer is some seconds old? For a sales chart, nothing. Before you sell the last lamp, it matters.

<!-- level: advanced -->

**What makes lag grow?** A follower that applies more slowly than the leader writes falls further and further behind. One very large transaction can hold up everything behind it. On a PostgreSQL follower, a long report can conflict with the changes that come in, and then either the replay waits or the report is cancelled.

**Measuring it.** The age of the last applied change is misleading: if nobody writes at night, it grows although nothing is missing. Compare positions as well. `pg_stat_replication` on the leader shows how far each follower has written, flushed and replayed the log.

**"Eventual" is weak.** A follower that is a week behind does not break the promise. What programs need is a stronger statement about what one user sees. The next two ideas are such statements. They are called **session guarantees**, because they hold for one user or one program, not for everybody.

Reading from the leader avoids the problem, but then the followers only stand by for a failover. For some teams, that is a good choice: one machine is often enough.


## My own change is missing {#read-your-own-writes}
<!-- locator: Idea 2 -->
<!-- concept: read-your-own-writes -->
<!-- level: beginner -->

You report your new address at the main office. Then you walk to the branch next door and ask for your file. It shows the old address.

You think: did they lose it? You go back and report it again.

A stranger who asks for your file at the branch would not notice anything. They do not know that there is something newer. Only *you* know it.

So only you need special treatment. For example:

- For your own file, you ask at the main office.
- Or you get a slip with a number: "Your change is entry 208." At the branch you show the slip. The clerk checks whether the branch has got as far as 208. If not, they send you on.

Programs do the same. The promise is called **read your own writes**. You see your own changes. Others may see them a little later.

<!-- level: intermediate -->

The slip with the number is the **position in the log**. This is how it works in a program:

1. Ana saves a new city. The leader answers "saved, position 208".
2. Ana's browser keeps the 208 and sends it with the next read.
3. Follower 1 is at 207. That is below 208, so it may not answer Ana.
4. Follower 2 is at 210. It has the change and answers: Oslo.

Ben has no number. For Ben, Follower 1 may answer, even though it still says Lyon.

There are simpler ways, which are less exact:

- **Read your own data from the leader.** This is good for a profile that only the owner can change.
- **Read from the leader for some time after a write**, say 10 seconds. This works only as long as the lag stays below 10 seconds.

If no follower has got far enough, wait a moment or ask the leader.

<!-- level: advanced -->

**Several devices.** Ana changes the city on the laptop and looks on the phone. The phone does not have the 208. Then the number must be kept on the server, with Ana's session.

**What systems offer.** In PostgreSQL, the leader can tell its current position, and a follower can tell what it has replayed. Version 19 added a command with which a follower waits until it has reached a given position. In MongoDB, sessions with *causal consistency* carry such times along. With read and write concern "majority", they give both read your own writes and monotonic reads.

**What the guarantee does not say:**

- It says nothing about others. Ana calls Ben and says "look at my profile", and Ben sees Lyon.
- It says nothing about data in other systems, such as a search index.

**The cost** depends on who writes. On a news site, few readers write anything, and nearly all reads can go to followers. In a chat, everybody writes all the time, and with the simple rule "leader for a minute" all reads end up at the leader.


## Back in time {#monotonic-reads}
<!-- locator: Idea 3 -->
<!-- concept: monotonic-reads -->
<!-- level: beginner -->

In the hall you read: "The match is moved to Friday." An hour later you pass the canteen. The notice there is older. It says: "The match is on Thursday."

What do you believe? You saw the *newer* one first and the *older* one second. For you, time went backwards.

If you had looked at only one board, this could not happen. It may be behind, but it only moves forward.

A website does the same to its readers. The first page comes from a fresh copy: 5 comments. You reload. The second page comes from an older copy: 3 comments. Two have vanished.

The promise that this does not happen is called **monotonic reads**.

There is a third strange case. You read "Thanks for the tip!", but there is no tip. The answer came before the question. The promise that this does not happen is called **consistent prefix**.

<!-- level: intermediate -->

The two notice boards are two followers with different lag. The leader's log holds ALD = 22 at 207, ALD = 24 at 209 and ALD = 25 at 211. Follower 1 is at 212, and Follower 2 is at 208.

Ben loads the page: Follower 1 says 25. Ben reloads: Follower 2 says 22. Both answers were once right, but their order is wrong.

**Monotonic reads** forbid this. After a newer state, a reader never sees an older one. Two means:

- Always send the same user to the same follower, for example by a hash of the user number.
- Remember the position of the last read. A follower that is not that far may not answer.

**Consistent prefix** is about several writes. A question is saved on shard 1, and the answer 2 seconds later on shard 2. The follower of shard 1 is 5 seconds behind, that of shard 2 only 1 second. So the answer is visible after 3 seconds and the question after 5. With *one* log this cannot happen, since a follower applies it in order.

<!-- level: advanced -->

**How they relate.** Neither of the two guarantees contains the other. With monotonic reads alone, your own comment may be missing. With "read your own writes" alone, comments by *others* may vanish on reload. A session usually wants both.

**A fixed follower is not a full solution.** If it fails, the user moves to another one that may be further behind.

**Consistent prefix over several shards.** Writes that belong together can be kept on one shard, for example a whole chat room. If that is not possible, the system must record what depends on what, or give out timestamps that respect it. This is costly, and many systems leave it to the application.

**These are weak guarantees on purpose.** Each of them allows old data. The strongest promise, that everybody sees the newest confirmed value, is called linearizability and has its own lesson. It costs waiting.

**Where the picture breaks down:** you remember what the notice in the hall said. A web server usually forgets each request at once. Somebody has to carry the memory: the browser, the session or the load balancer.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on problems with replication lag.
- [Hot standby](https://www.postgresql.org/docs/current/hot-standby.html) in PostgreSQL: reading from a follower, and what can get in its way.
- [Causal consistency](https://www.mongodb.com/docs/manual/core/causal-consistency-read-write-concerns/) in MongoDB: which settings give which guarantee.
- [Monotonic reads](https://jepsen.io/consistency/models/monotonic-reads): a short, exact definition with links to its neighbours.
