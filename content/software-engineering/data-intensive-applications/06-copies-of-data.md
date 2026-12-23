---
slug: copies-of-data
title: Keeping copies
objectives:
- Describe how a leader and its followers share the work
- Recognise the problems that replication lag causes
concepts:
- leader-replication
- replication-lag
exercises:
- key: leader-replication-recall-1
  concept: leader-replication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In leader-based replication, where do writes go?
  options:
  - text: To the leader, which passes them on
    correct: true
  - text: To whichever copy is nearest
    note: Then copies would receive changes in different orders.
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
  - text: Writes not yet copied are lost if the leader dies
    correct: true
  - text: Each write has to wait for the slowest follower
    note: That is the cost of synchronous replication.
  - text: Followers apply the changes in random order
    note: They follow the leader's order, only later.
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
  reference_answer: Replication multiplies readers. For more writes or more data, you need partitioning.
  difficulty: 2
- key: replication-lag-recall-1
  concept: replication-lag
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is replication lag?
  options:
  - text: The time until a follower has a change
    correct: true
  - text: The time the leader takes to store a write
    note: That is part of the write itself.
  - text: The time a client needs to reach the server
    note: That is network latency.
  reference_answer: During the delay, a follower gives old answers.
  difficulty: 1
- key: replication-lag-recall-2
  concept: replication-lag
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "eventual consistency" promise?
  options:
  - text: If writing stops, the copies become equal
    correct: true
  - text: All copies are the same at every moment
    note: That is far stronger, and costs more.
  - text: Every read returns the latest write
    note: A read may well return an old value.
  reference_answer: It says nothing about how long that takes.
  difficulty: 1
- key: replication-lag-apply-1
  concept: replication-lag
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Users change their profile picture and still see the old one after reloading. What is the smallest good
    fix?
  options:
  - text: Read a user's own profile from the leader
    correct: true
  - text: Send all reads by everybody to the leader
    note: This works, but throws away the benefit of the followers.
  - text: Show a message asking people to reload again
    note: The next follower may be behind as well.
  reference_answer: Only the person who made the change needs to see it at once.
  difficulty: 2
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
  - text: They are safe, because the follower asks the old leader for them
    note: The old leader is dead.
  - text: They are applied twice
    note: The new leader never received them at all.
  reference_answer: With asynchronous copies, lag is not only a reading problem. At failover it turns into lost
    data.
  difficulty: 3
- key: leader-replication-do-1
  concept: leader-replication
  kind: check
  dimension: application
  format: order
  prompt: Follow a write through a system with one leader and asynchronous followers.
  items:
  - The client sends the write to the leader
  - The leader stores it
  - The leader tells the client that it is done
  - The followers receive the change and apply it
  reference_answer: The client hears "done" before the followers have the data. That is quick, and a little risky.
  difficulty: 2
- key: leader-replication-do-2
  concept: leader-replication
  kind: check
  dimension: application
  format: sort
  prompt: Which way of copying does each statement describe?
  groups:
    Synchronous:
    - The leader waits for the follower
    - A slow follower slows every write
    Asynchronous:
    - The leader does not wait
    - The latest writes may be lost in a crash
  reference_answer: You trade speed against the risk of losing data.
  difficulty: 2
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
  - The old leader comes back, and becomes a follower
  reference_answer: The last step matters. If the old leader still thinks it is in charge, two machines accept writes.
  difficulty: 2
- key: replication-lag-do-1
  concept: replication-lag
  kind: check
  dimension: application
  format: sort
  prompt: Name each problem.
  groups:
    Not reading your own write:
    - You post a comment, reload, and it is missing
    Reads going back in time:
    - You see a comment, reload, and it has gone
    Wrong order:
    - You see an answer before its question
  reference_answer: All three come from followers that are behind by different amounts.
  difficulty: 2
- key: replication-lag-do-2
  concept: replication-lag
  kind: check
  dimension: application
  format: blanks
  prompt: Choose the remedy for each problem.
  text: To see your own change, read it from the {{leader}} for a while. To stop going back in time, always use
    the {{same replica}}. If all writing stops, the copies {{become equal}}.
  decoys:
  - slowest follower
  - nearest user
  - drift apart
  reference_answer: The last sentence is the promise of eventual consistency.
  difficulty: 2
- key: replication-lag-solve-3
  concept: replication-lag
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a comment section. Find the line that causes confusion, and fix it.
  lines:
  - Comments are written to the leader.
  - Other people's comments are read from any follower.
  - Your own new comment is read from any follower.
  - After a minute, all your reads go to followers again.
  wrong: 2
  fix: Your own new comment is read from the leader.
  decoys:
  - Your own new comment is written to a follower.
  - Your own new comment is hidden for a minute.
  reference_answer: Only the writer notices that the copy is behind, so only the writer needs the leader.
  difficulty: 2
---

## One writes, the others follow {#leader-replication}
<!-- locator: Idea 1 -->
<!-- concept: leader-replication -->
<!-- level: beginner -->

A teacher writes on the board, and the pupils copy it into their notebooks. If you want to know what the lesson said, ask any pupil. If you want to *change* the lesson, tell the teacher.

That is **leader-based replication**. One machine, the leader, takes all changes. The others, the followers, copy them in the same order.

Why bother? If one machine dies, copies remain. And many machines can answer questions at the same time.

<!-- level: intermediate -->

The leader writes each change to a **replication log**. Followers apply it in the same order.

- **Synchronous**: the leader waits until the follower has it. Safe, but one slow follower holds up every write.
- **Asynchronous**: the leader does not wait. Quick, but the latest writes can be lost if the leader dies.

In practice one follower is often synchronous and the rest are not.

When the leader fails, a follower takes over. This is **failover**: notice the failure, choose a new leader, send clients to it.

<!-- level: advanced -->

Failover is where the damage is done. If the timeout is short, a busy leader is declared dead for no reason. If it is long, the outage is long. If the old leader comes back and still thinks it is in charge, two machines accept writes. This is **split brain**.

There are other designs. With several leaders, each data centre takes writes, and conflicts must be resolved. Without any leader, as in Dynamo-style stores, a client writes to several nodes and reads from several. If $w + r > n$, the two sets overlap, so a read should meet the latest write, though edge cases remain.


## The copy that is a moment behind {#replication-lag}
<!-- locator: Idea 2 -->
<!-- concept: replication-lag -->
<!-- level: beginner -->

You post a comment and reload the page. Your comment is gone! You post it again. Now it is there twice.

What happened? You *wrote* to the leader. Then you *read* from a follower that had not heard the news yet. It was a second behind.

Nothing is broken. Wait a little, and all the copies agree. But a second is long enough to confuse people.

<!-- level: intermediate -->

If writing stops, all followers catch up in the end. This is **eventual consistency**. Until then, three problems are common:

- **Reading your own writes**: after posting, you do not see your own post. Remedy: read your own data from the leader for a while.
- **Monotonic reads**: you see a comment, reload, and it has gone, since the second follower is further behind. Remedy: always send the same user to the same replica.
- **Consistent prefix**: an answer appears before its question. Remedy: keep related writes in the same partition.

<!-- level: advanced -->

"Eventual" sets no limit. Under heavy load or a network fault, lag can grow from milliseconds to minutes. Ask what your application does when the lag is an hour. If the answer is "something bad", you need a stronger guarantee, not better luck.

Reading your own writes gets harder with several devices: the phone does not know when the laptop last wrote. One approach is to give each write a position in the log. The client sends the last position it has seen, and a replica answers only when it has reached it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on replication.
- [PostgreSQL: High availability and replication](https://www.postgresql.org/docs/current/high-availability.html).
