---
slug: when-networks-fail
title: Agreeing in an unreliable world
objectives:
- Explain why a missing reply tells you so little
- Say why decisions need a majority
concepts:
- partial-failure
- consensus
exercises:
- key: partial-failure-recall-1
  concept: partial-failure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A request times out. What do you know?
  options:
  - text: Only that no reply arrived in time
    correct: true
  - text: That the request was not carried out
    note: It may have been, with the reply lost on the way.
  - text: That the other machine has crashed
    note: It may just be slow, or cut off from you.
  reference_answer: The cause cannot be told from the silence.
  difficulty: 1
- key: partial-failure-recall-2
  concept: partial-failure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is an idempotent operation?
  options:
  - text: One that may be done twice with the same effect
    correct: true
  - text: One that can never fail
    note: It can fail. Then you may safely try again.
  - text: One that is carried out on every machine
    note: The word says nothing about where it runs.
  reference_answer: Then a retry after a timeout does no harm.
  difficulty: 1
- key: partial-failure-apply-1
  concept: partial-failure
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A payment request times out. How do you retry without charging the customer twice?
  options:
  - text: Send the same request id again as before
    correct: true
  - text: Wait for an hour, then send a new request
    note: The first one may have been carried out long ago.
  - text: Ask the customer to pay again and refund any extra
    note: This makes a rare problem into a certain one for the customer.
  reference_answer: The server looks up the id and returns the first result.
  difficulty: 2
- key: consensus-recall-1
  concept: consensus
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a decision need a majority?
  options:
  - text: Any two majorities share at least one node
    correct: true
  - text: A majority is quicker to reach than one node
    note: It is slower. The point is safety.
  - text: The nodes in a minority are probably faulty
    note: They may be perfectly well, but cut off.
  reference_answer: The shared node prevents two different decisions.
  difficulty: 1
- key: consensus-recall-2
  concept: consensus
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How many of 5 nodes may fail with decisions still possible?
  options:
  - text: '2'
    correct: true
  - text: '1'
    note: Three nodes tolerate one. Five do better.
  - text: '4'
    note: One node alone is no majority of five.
  reference_answer: Three must remain, since three is a majority of five.
  difficulty: 1
- key: consensus-apply-1
  concept: consensus
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A cluster of 4 nodes is split into 2 and 2. What happens?
  options:
  - text: Neither side can decide anything
    correct: true
  - text: Both sides carry on
    note: Then they could make different decisions.
  - text: The side with the old leader carries on
    note: Being the leader is worth nothing without a majority.
  reference_answer: 'A majority of 4 is 3. This is why odd numbers are usual: 4 nodes tolerate no more failures
    than 3.'
  difficulty: 2
- key: consensus-connect-1
  concept: consensus
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The old leader freezes for a minute. A new one is elected. Then the old one wakes up and tries to write.
    What stops the damage?
  options:
  - text: Its writes carry an old term number, and the others refuse them
    correct: true
  - text: It notices at once that a minute has passed
    note: It may write before it looks at the clock.
  - text: Nothing is needed, since a leader never writes after a pause
    note: It does not know that it paused.
  reference_answer: A number that grows with each election acts as a fencing token.
  difficulty: 3
- key: partial-failure-do-1
  concept: partial-failure
  kind: check
  dimension: application
  format: sort
  prompt: Is it safe to do this twice?
  groups:
    Safe to repeat:
    - Set the price to 5
    - Delete the file with id 7
    Not safe to repeat:
    - Add 5 to the price
    - Send a payment of 20 euros
  reference_answer: 'The safe ones are idempotent: the second time changes nothing.'
  difficulty: 2
- key: partial-failure-do-2
  concept: partial-failure
  kind: check
  dimension: application
  format: blanks
  prompt: A request gets no reply. Complete the reasoning.
  text: The request may have been {{lost}}, or it may have been carried out and the {{reply}} was lost. So before
    trying again, make the request {{idempotent}}.
  decoys:
  - encrypted
  - clock
  reference_answer: 'A request id is the usual way: the server recognises a repeat.'
  difficulty: 2
- key: partial-failure-solve-3
  concept: partial-failure
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A payment client is written like this. Find the risky step and fix it.
  lines:
  - Create a request id for this payment
  - Send the payment with the id
  - If there is no reply in 5 seconds, try again
  - Use a new request id for each try
  wrong: 3
  fix: Use the same request id for each try
  decoys:
  - Use a shorter wait for each try
  - Send the first try without an id
  reference_answer: With a new id, the server cannot tell a repeat from a second payment.
  difficulty: 2
- key: consensus-do-1
  concept: consensus
  kind: check
  dimension: application
  format: blanks
  prompt: A cluster has 5 nodes.
  text: A decision needs {{3}} votes. So the cluster still works if {{2}} nodes fail. Two groups of that size always
    {{share a node}}.
  decoys:
  - '5'
  - '4'
  - disagree
  reference_answer: The shared node keeps two groups from making two different decisions.
  difficulty: 2
- key: consensus-do-2
  concept: consensus
  kind: check
  dimension: application
  format: sort
  prompt: A network split cuts 5 nodes into groups of 3 and 2. What can each group do?
  groups:
    The group of 3:
    - Elect a leader
    - Accept writes
    The group of 2:
    - Wait until the network is back
  reference_answer: Only a majority may act. Otherwise there would be two leaders.
  difficulty: 2
- key: consensus-solve-3
  concept: consensus
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Order these clusters by how many failed nodes they tolerate, from the fewest to the most.
  items:
  - 2 nodes
  - 3 nodes
  - 5 nodes
  - 7 nodes
  reference_answer: They tolerate 0, 1, 2 and 3. More than half must remain.
  difficulty: 2
---

## No answer is not an answer {#partial-failure}
<!-- locator: Idea 1 -->
<!-- concept: partial-failure -->
<!-- level: beginner -->

You send a letter: "Please book the hotel." No reply comes. What happened?

- The letter was lost.
- They are on holiday.
- They booked it, and *their* reply was lost.

You cannot tell. If you send it again, you may end up with two rooms.

Computers on a network have just this problem. One machine alone mostly works or does not work. Among many, some parts are always in between.

<!-- level: intermediate -->

After a **timeout** you know only that no reply came in time. The request may have been lost, be waiting, or have been carried out.

So make operations **idempotent**: doing them twice has the same effect as doing them once. "Set the price to 5" is idempotent. "Add 5 to the price" is not. A unique **request id** lets the server recognise a repeat.

Clocks do not agree exactly either. Never rely on timestamps from two machines to decide which event came first.

<!-- level: advanced -->

A process can stop for many seconds at any point, for example during garbage collection or when a virtual machine is moved, and carry on without noticing. It may believe that it still holds a lock that has expired.

The protection is a **fencing token**: a number that grows with every lock granted. The storage refuses a write whose token is lower than one it has already seen. Checking the time before writing is not enough, since the pause can come between the check and the write.


## The majority decides {#consensus}
<!-- locator: Idea 2 -->
<!-- concept: consensus -->
<!-- level: beginner -->

Five friends are choosing a restaurant by message, and some phones are off. When is it decided? When **three** agree.

Why three? Because there cannot be two different groups of three among five people. Any two such groups share at least one person, and that person will not vote for two places.

If only two answer, they must wait. That is annoying, but better than two groups eating in two places.

<!-- level: intermediate -->

**Consensus** means that several nodes agree on one value, and never change their minds afterwards. It is used to elect a leader, to grant a lock, and to fix the order of a log.

A decision needs a **quorum**, usually a majority. With $2f + 1$ nodes you can lose $f$: 3 nodes tolerate 1, and 5 tolerate 2.

When a network is split, only the side with a majority can go on. This prevents **split brain**. Raft and Paxos are well-known algorithms, and etcd and ZooKeeper are services built for the purpose.

<!-- level: advanced -->

**Linearizability** makes a replicated system behave as if there were just one copy: once a read has returned the new value, no later read returns the old one. When the network splits, a system must give up either linearizability or availability on one side. This is the CAP theorem, and it says nothing about ordinary slowness, which is the more frequent trouble.

Fischer, Lynch and Paterson showed that in a fully asynchronous model no deterministic algorithm can always reach consensus if even one node may crash. Real systems get around this by using timeouts. They always stay safe, and make progress when the network behaves.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapters on the trouble with distributed systems, and on consistency and consensus.
- [The Raft consensus algorithm](https://raft.github.io/): with an interactive picture of how a leader is elected.
