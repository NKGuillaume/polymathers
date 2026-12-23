---
slug: time-and-order
title: Time and order
objectives:
- Say what a clock can and cannot tell you
- Decide when a system must behave like a single copy
concepts:
- unreliable-clocks
- linearizability
exercises:
- key: unreliable-clocks-recall-1
  concept: unreliable-clocks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which clock should measure how long a request took?
  options:
  - text: The monotonic clock
    correct: true
  - text: The time-of-day clock
    note: It may be corrected in between, and even give a negative time.
  - text: The clock of the other machine
    note: Then two clocks that do not agree are mixed.
  reference_answer: It only moves forwards, and you compare it only with itself.
  difficulty: 1
- key: unreliable-clocks-recall-2
  concept: unreliable-clocks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a Lamport clock count?
  options:
  - text: Events
    correct: true
  - text: Seconds since 1970
    note: That is the time-of-day clock on most systems.
  - text: Machines in the network
    note: Their number plays no part.
  reference_answer: It gives the order, not the time of day.
  difficulty: 1
- key: unreliable-clocks-apply-1
  concept: unreliable-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A clock runs 100 millionths too fast. By how many seconds is it wrong after one day of 86,400 seconds?
  answer: 8.64
  tolerance: 0.05
  unit: seconds
  reference_answer: 86,400 × 0.0001 = 8.64. Without regular correction, this adds up to about a minute in a week.
  difficulty: 2
- key: linearizability-recall-1
  concept: linearizability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does linearizability promise?
  options:
  - text: The system acts like a single copy
    correct: true
  - text: The system answers within a fixed time
    note: It says nothing about speed, and usually costs some.
  - text: The system works while the network is split
    note: Some copies will then have to refuse to answer.
  reference_answer: After one person has seen the new value, no one gets the old one.
  difficulty: 1
- key: linearizability-recall-2
  concept: linearizability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these needs linearizability?
  options:
  - text: Giving each user name to only one person
    correct: true
  - text: Showing how many people like a photo
    note: A number that is a little old does no harm.
  - text: Suggesting films for this evening
    note: Nobody notices whether the list is a minute old.
  reference_answer: Two copies that decide separately could both say "still free".
  difficulty: 1
- key: linearizability-apply-1
  concept: linearizability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Mia sees a new price, and tells Jon. Jon *then* loads the page and sees the old price. What does this
    prove?
  options:
  - text: The system is not linearizable
    correct: true
  - text: The system has lost the new price
    note: Another copy still has it, and Jon's copy will catch up.
  - text: The system has mixed up two clocks
    note: A copy that is behind explains it. No clock is needed.
  reference_answer: Jon's read began after Mia's had ended, so it may not return an older value.
  difficulty: 2
- key: linearizability-connect-1
  concept: linearizability
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two servers each give the same user name to a different person. The team wants to let the earlier timestamp
    win. What is wrong with this?
  options:
  - text: Clocks differ, and both people were already told "yes"
    correct: true
  - text: Timestamps take up too much space for every name
    note: A few bytes do not matter here.
  - text: Two people never choose the same name at one moment
    note: With many users, it will happen sooner or later.
  reference_answer: The name must be decided *before* anybody is told yes. This takes a single copy, or agreement
    among the copies.
  difficulty: 3
- key: unreliable-clocks-do-1
  concept: unreliable-clocks
  kind: check
  dimension: application
  format: sort
  prompt: Which clock is right for the job?
  groups:
    Time-of-day clock:
    - Show the date on an invoice
    - Send a reminder at 9:00 on Monday
    Monotonic clock:
    - Measure how long a search took
    - Give up after waiting for 30 seconds
  reference_answer: A date needs the time of day. A length of time needs a clock that never jumps.
  difficulty: 2
- key: unreliable-clocks-do-2
  concept: unreliable-clocks
  kind: check
  dimension: application
  format: blanks
  prompt: Each node has a Lamport counter. A receiver takes the larger of its own and the received number, and adds
    1.
  text: Node A has 5 and sends a message with that number. Node B has 2. When the message arrives, B sets its counter
    to {{6}}. The next event on B gets {{7}}.
  decoys:
  - '3'
  - '5'
  - '8'
  reference_answer: The larger of 2 and 5 is 5, plus 1 makes 6. So the arrival has a higher number than the sending.
  difficulty: 2
- key: unreliable-clocks-solve-3
  concept: unreliable-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This measures how long a task took. If the clock is corrected in the meantime, the result can be wrong,
    even below zero. Find the line to fix.
  code: true
  lines:
  - import time
  - clock = time.time
  - start = clock()
  - sum(range(1000))
  - print(clock() - start >= 0)
  wrong: 1
  fix: clock = time.monotonic
  decoys:
  - clock = time.localtime
  - clock = time.ctime
  reference_answer: '`time.monotonic` only moves forwards. `time.time` is set from outside and can jump.'
  difficulty: 3
- key: linearizability-do-1
  concept: linearizability
  kind: check
  dimension: application
  format: sort
  prompt: Must everybody see the same value at once, or may a copy be a little behind?
  groups:
    Must be the same:
    - Who holds the lock
    - Whether the last seat is still free
    May be behind:
    - The number of views of a film
    - A list of new recipes
  reference_answer: Where two people must not both win, the copies have to agree first.
  difficulty: 2
- key: linearizability-do-2
  concept: linearizability
  kind: check
  dimension: application
  format: order
  prompt: In a system that is *not* linearizable, a reader gets an old value. Put the events in order.
  items:
  - The leader stores the new price
  - Follower 1 receives the new price
  - Mia reads the new price from follower 1
  - Mia tells Jon about it
  - Jon reads the old price from follower 2
  reference_answer: Follower 2 is still behind. Jon's read began after Mia's had ended, and yet it returned an older
    value.
  difficulty: 2
- key: linearizability-solve-3
  concept: linearizability
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for signing up. Two people could get the same user name. Find the line to fix.
  lines:
  - The user types a name.
  - The nearest copy checks that the name is free.
  - If it is taken, the user sees a message.
  - If it is free, the account is made.
  wrong: 1
  fix: The leader checks and stores the name in a single step.
  decoys:
  - The nearest copy checks the name twice.
  - Two copies check the name, and one yes is enough.
  reference_answer: Copies can be behind, and two of them may both say "free". One place has to decide, and checking
    and storing must not be separated.
  difficulty: 3
---

## Whose watch is right? {#unreliable-clocks}
<!-- locator: Idea 1 -->
<!-- concept: unreliable-clocks -->
<!-- level: beginner -->

Two friends each write down when something happened. One writes 10:03, the other 10:02. So the second event came first?

Perhaps not. One watch may simply be slow.

And if someone corrects their watch, it jumps. A film that began at 10:05 may seem to end at 10:04.

What can you trust? *Cause.* A reply comes after its question, whatever the watches say. If you want to know the order, number the messages, and do not look at the watch.

<!-- level: intermediate -->

A computer has two kinds of clock:

- **Time-of-day clock**: gives the date and time. It is set over the network with **NTP**, and can jump backwards. In Python: `time.time()`.
- **Monotonic clock**: only moves forwards. Use it to measure how long something took. Its value means nothing on another machine. In Python: `time.monotonic()`.

Clocks also **drift**. An error of 50 millionths sounds small, but over a day of 86,400 seconds it makes more than 4 seconds.

So timestamps from two machines cannot safely decide which write came last. A **logical clock** counts events in place of seconds.

<!-- level: advanced -->

A **Lamport clock** is a counter on each node. Add 1 for each event, and send the number with each message. A receiver sets its counter to the larger of its own and the received one, plus 1. So an effect always has a higher number than its cause. The reverse does not hold: a higher number does not prove a cause.

Another way is to be honest about the error. Google's Spanner database gets each time as an *interval*, from the earliest to the latest possible moment. It waits until the uncertainty has passed before it makes a write visible. This needs very good clocks, so that the wait is short.


## As if there were only one {#linearizability}
<!-- locator: Idea 2 -->
<!-- concept: linearizability -->
<!-- level: beginner -->

Two people wait for an exam result. Both look at the same website, on their own phones. One calls out: "The results are here!" The other loads the page a moment *later*, and sees: "No results yet."

How can that be? The website has several copies, and the second phone reached one that was behind.

If the website behaved like *one single sheet of paper* on a wall, this could not happen. Once one person has read the new text, everybody who looks after that reads it too.

<!-- level: intermediate -->

**Linearizability** means: the system behaves as if there were a single copy, and each operation happened at one moment between its start and its end. Once *any* read has returned the new value, all later reads return it.

You need it when there can be only one:

- a **lock**, or one leader
- a **unique** user name
- the last seat, or a balance that must not go below zero

It costs time, since copies must talk to each other before they answer. If the network is split, some of them cannot answer at all. For likes on a photo, that is not worth it.

<!-- level: advanced -->

The name is easily confused with **serialisability**. That is about *transactions* with several objects: the result is as if they had run one after another, in *some* order. Linearizability is about *single* objects and *real time*. A system can have either without the other.

A quorum with $w + r > n$ does not give it by itself. While a write is still spreading, one reader may meet the new value, and a later reader two old copies.

A weaker aim is **causal consistency**: only the order of cause and effect is kept. An answer never appears before its question, but unrelated events may be seen in a different order. It works without waiting for other data centres.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapters on the trouble with distributed systems, and on consistency and consensus.
- [Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) by Leslie Lamport, 1978.
- [Linearizability](https://jepsen.io/consistency/models/linearizable), a short and exact description by Jepsen.
