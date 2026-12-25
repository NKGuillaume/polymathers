---
slug: when-a-copy-fails
title: When a copy fails
objectives:
- Plan a takeover, and work out how long it takes
- Choose, for each operation, between an error and an old value
concepts:
- failover-patterns
- consistency-choices
exercises:
- key: failover-patterns-recall-1
  concept: failover-patterns
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a heartbeat between servers?
  options:
  - text: A regular signal that says "I am alive"
    correct: true
  - text: A test of how many users are online
    note: It is about the server, not about its users.
  - text: A full copy of the data, sent each hour
    note: That is a backup.
  reference_answer: When several beats in a row are missing, the other side acts.
  difficulty: 1
- key: failover-patterns-recall-2
  concept: failover-patterns
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a standby "hot"?
  options:
  - text: It is already running and ready to take over
    correct: true
  - text: It takes half of the users all the time
    note: That is active-active.
  - text: It must be switched on and loaded first
    note: That is a cold standby.
  reference_answer: A hot standby shortens the outage, but costs money while it waits.
  difficulty: 1
- key: failover-patterns-apply-1
  concept: failover-patterns
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two active servers share the load equally. Each is 40% busy. One fails. How busy is the other, in percent?
  answer: 80
  tolerance: 0
  unit: '%'
  reference_answer: It just copes. If each had been 60% busy, the one that is left would need 120%.
  difficulty: 2
- key: consistency-choices-recall-1
  concept: consistency-choices
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does CAP force you to choose between an error and an old value?
  options:
  - text: When the network between the copies fails
    correct: true
  - text: When two users read the same value at once
    note: Two reads never disturb each other.
  - text: When the disk of a server is almost full
    note: That is a problem of space, not of agreement.
  reference_answer: While the copies can talk, they can agree, though it takes time.
  difficulty: 1
- key: consistency-choices-recall-2
  concept: consistency-choices
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does eventual consistency promise?
  options:
  - text: The copies agree some time after the last write
    correct: true
  - text: The copies agree at every single moment
    note: That is close to strong consistency.
  - text: The copies never need to agree on anything
    note: Then they would not be copies.
  reference_answer: '"Eventually" has no fixed limit, but it is usually less than a second.'
  difficulty: 1
- key: consistency-choices-apply-1
  concept: consistency-choices
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A clinic has one bed left, and the link between its two booking sites is down. Booking the bed twice is
    far worse than a delay. What should a site do that cannot reach the other?
  options:
  - text: Refuse the booking until it can confirm it
    correct: true
  - text: Book the bed, and compare the lists tomorrow
    note: By then, two patients may have come for one bed.
  - text: Book the bed if the last known list shows it free
    note: That list may be old. The other site may have just booked it.
  reference_answer: The harm decides. Here, an error is better than a wrong answer.
  difficulty: 2
- key: failover-patterns-connect-1
  concept: failover-patterns
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Leader A loses its link to the others but goes on running. The others make B the leader. Now both accept
    orders. What should have prevented this?
  options:
  - text: A stops accepting writes when it loses the majority
    correct: true
  - text: B takes over sooner, after only one missing heartbeat
    note: Then two leaders would be more frequent, not less.
  - text: A sends its heartbeats twice as often as before
    note: They would be lost just the same, since the link is down.
  reference_answer: A leader without a majority must choose an error, as a CP system does. Fencing also locks it
    out from outside.
  difficulty: 3
- key: failover-patterns-do-1
  concept: failover-patterns
  kind: check
  dimension: application
  format: order
  prompt: The active server fails. Put the takeover in order.
  items:
  - The heartbeats stop
  - The standby counts three missing beats
  - The old server is shut out, in case it is still alive
  - The standby takes over the address
  - Requests reach the new server
  reference_answer: Shut the old one out first. Otherwise two servers might write at the same time.
  difficulty: 2
- key: failover-patterns-do-2
  concept: failover-patterns
  kind: check
  dimension: application
  format: blanks
  prompt: A beat comes every 2 seconds. After 5 missing beats the switch begins, and it takes 10 seconds. Fill the
    gaps so that the program prints 20.
  code: true
  text: |-
    beat, missed, switch = 2, 5, 10
    detect = {{beat}} {{*}} missed
    print(detect {{+}} switch)
  decoys:
  - switch
  - '-'
  - /
  reference_answer: Ten seconds to notice the failure, and ten to switch.
  difficulty: 2
- key: failover-patterns-solve-3
  concept: failover-patterns
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for two servers. Find the line that makes the plan fail, and fix it.
  lines:
  - Both servers are active and share the load.
  - Each can handle 1,000 requests a second.
  - At the peak, 1,600 requests a second arrive in total.
  - If one fails, the other must carry the whole peak.
  wrong: 2
  fix: At the peak, 900 requests a second arrive in total.
  decoys:
  - At the peak, 1,200 requests a second arrive in total.
  - At the peak, 2,000 requests a second arrive in total.
  reference_answer: After a failure, one server with room for 1,000 is left. The peak must stay below that.
  difficulty: 3
- key: consistency-choices-do-1
  concept: consistency-choices
  kind: check
  dimension: application
  format: sort
  prompt: The link between two data centres is down. What should a cut-off copy do?
  groups:
    Answer with an error:
    - Take money from an account
    - Sell the last room in a hotel
    Answer with what it has:
    - Show the number of likes
    - Put a book into the basket
  reference_answer: 'Ask which is worse for this operation: no answer, or a wrong one.'
  difficulty: 2
- key: consistency-choices-do-2
  concept: consistency-choices
  kind: check
  dimension: application
  format: blanks
  prompt: During a partition, a copy cannot reach the others. Fill the gaps.
  text: A CP copy that cannot confirm a value answers with {{an error}}. An AP copy answers with {{the last value
    it knows}}. When the link is back, the {{AP}} side may have two versions to join.
  decoys:
  - a password
  - the value of tomorrow
  - DNS
  reference_answer: CP refuses, so nothing can drift apart. AP goes on, and repairs later.
  difficulty: 2
- key: consistency-choices-solve-3
  concept: consistency-choices
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The link was down, and both copies of a basket changed. Joined, they must keep every item. The program
    should print ['book', 'mug', 'pen']. Find the line to fix.
  code: true
  lines:
  - a = {"book", "pen"}
  - b = {"book", "mug"}
  - basket = a.intersection(b)
  - print(sorted(basket))
  wrong: 2
  fix: basket = a.union(b)
  decoys:
  - basket = a.difference(b)
  - basket = a.symmetric_difference(b)
  reference_answer: 'The union keeps what is in either copy. The price: an item that was removed on one side can
    come back.'
  difficulty: 3
- key: failover-patterns-distinguish-1
  concept: failover-patterns
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A shop backs up its data every night at 02:00. At 14:00 the disk dies. The shop restores the backup and
    is open again at 17:00. Fill in the hours that each limit is about.
  text: |-
    The RPO is about these {{12}} hours of lost data
    The RTO is about these {{3}} hours of outage
  decoys:
  - '15'
  - '14'
  replies:
  - piece: '15'
    note: 02:00 to 17:00 mixes the lost data and the outage.
  - piece: '14'
    note: Data up to 02:00 is in the backup, so only what came after it is lost.
  reference_answer: The RPO limits how much recent data may be lost. The RTO limits how long you may be down.
  difficulty: 3
- key: failover-patterns-transfer-1
  concept: failover-patterns
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A fish farm's oxygen pump has a standby controller. It acts after 3 heartbeats are missing, so it notices
    a failure after at most 3 beat intervals. Switching takes 12 seconds. The fish can wait 30 seconds. What is
    the longest beat interval that is safe?
  answer: 6
  tolerance: 0
  unit: seconds
  reference_answer: 3 x interval + 12 must be at most 30, so the interval is at most 6 seconds.
  difficulty: 3
- key: consistency-choices-distinguish-1
  concept: consistency-choices
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which kind of consistency is described?
  groups:
    Strong:
    - A paid seat shows as taken on the very next read
    - A finished transfer shows at every branch
    Eventual:
    - Some friends see your new photo seconds late
    - Two cities show different like counts for a bit
    Weak:
    - Lost sound in a live call is never heard
    - A lost player position in a game is skipped
  replies:
  - piece: A paid seat shows as taken on the very next read
    note: No read after the write misses it.
  - piece: A finished transfer shows at every branch
    note: Every later read has it.
  - piece: Some friends see your new photo seconds late
    note: All of them see it in the end.
  - piece: Two cities show different like counts for a bit
    note: The copies agree a little later.
  - piece: Lost sound in a live call is never heard
    note: It is not sent again later.
  - piece: A lost player position in a game is skipped
    note: Newer positions replace it, and it is never seen.
  reference_answer: 'Strong: every finished write is seen. Eventual: it is seen a little later. Weak: it may never
    be seen.'
  difficulty: 3
- key: consistency-choices-transfer-1
  concept: consistency-choices
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A museum has two ticket gates, and a ticket may be shown at either. Each ticket must let in one person
    at most, even when the link between the gates is down. Fix the plan.
  lines:
  - Each ticket may be used once.
  - The link between the gates fails.
  - A gate admits any ticket it has not seen.
  - Guards help people who are turned away.
  wrong: 2
  fix: A gate admits only after asking the other.
  decoys:
  - A gate admits tickets unused before the failure.
  - A gate admits, and tells the other one later.
  replies:
  - piece: A gate admits tickets unused before the failure.
    note: The other gate may have let that ticket in since then.
  - piece: A gate admits, and tells the other one later.
    note: By then the second person is already inside.
  reference_answer: A cut-off gate cannot know what the other has just done. To be sure, it must refuse, which is
    the CP choice.
  difficulty: 3
---

## The second actor {#failover-patterns}
<!-- locator: Idea 1 -->
<!-- concept: failover-patterns -->
<!-- level: beginner -->

The lead actor falls ill in the middle of a play. A second actor knows the part.

If they wait behind the stage in costume, the play goes on after a minute. If they are asleep at home, it takes an hour.

There is another way. Two actors are on stage every night and share the work. If one is missing, the other does all of it, and had better have the strength.

One thing must never happen. The first actor feels better, walks back on, and now *two* people play the same king.

Systems with a spare server have the same choices, and the same danger.

<!-- level: intermediate -->

Two patterns:

- **Active-passive:** one server works, and a standby waits. A **hot** standby is already running. A **cold** one must start first.
- **Active-active:** all servers work and share the load. If one fails, the rest must be able to carry everything.

The standby listens to heartbeats, and takes over after several are missing:

```python
beat, missed, switch = 5, 3, 20  # seconds
print(beat * missed + switch)  # 35
```

Here the service is down for about 35 seconds.

Writes that were not yet copied are lost. In a **split brain**, the old server is still alive, and both accept writes. The cure is a majority vote, and shutting the old server out (**fencing**).

<!-- level: advanced -->

A short time limit finds failures sooner, but also takes a slow server for a dead one. Each needless takeover is a small outage of its own.

Two numbers make the plan clear. The **RTO** is how long you may be down, and the **RPO** is how much recent data you may lose. An RPO of zero needs synchronous copies, and so slower writes.

Users must also find the new server. The standby can take over the address, or the load balancer can switch. If you change a DNS entry, clients may use the old address until its TTL ends, and some for longer.

Active-active for servers without state is normal. For databases it means several leaders, and so write conflicts.

A takeover that was never tried will probably not work on the day. Practise it on purpose, at a quiet hour, and practise the way back too.


## Two desks, one broken phone line {#consistency-choices}
<!-- locator: Idea 2 -->
<!-- concept: consistency-choices -->
<!-- level: beginner -->

A theatre sells tickets at two desks. For each sale, they phone each other: "Row 4, seat 7 is gone."

Now the line is dead. A customer asks for a seat. The desk has two choices.

It can say, "Sorry, not now." No seat is sold twice, but the customer leaves.

Or it can sell anyway. The customer is happy, but perhaps the other desk has just sold the same seat.

There is no third choice while the line is dead. And it is not the same for everything. A programme leaflet can be sold at both desks without any risk.

<!-- level: intermediate -->

The **CAP theorem** is about copies of data when the network between them fails (a **partition**). A cut-off copy has two choices:

- **CP** (consistent): answer with an error. For money or the last room.
- **AP** (available): answer with what it has, and repair later. For likes or a basket.

While the network works, you choose how fresh a read must be:

- **Strong:** a read sees every finished write. Across the Atlantic, confirming it adds about 100 ms.
- **Eventual:** the copies agree a little later.
- **Weak:** a read may never see the write, like lost sound in a call.

Choose for each *operation*. One shop can keep its basket AP and its payment CP.

<!-- level: advanced -->

"Pick two of three" is a poor summary. You cannot choose to have no partitions, since networks fail whether you like it or not. In 2012, Eric Brewer called the phrase misleading himself. The choice is only between C and A, only during a partition, and it can differ for each part of a system.

The words are narrower than they sound. C means linearizable, and has nothing to do with the C in ACID. A means that *every* working copy answers, which is much stricter than "99.9% up". Many real databases are neither CP nor AP in this strict sense. So ask a product what it does when a leader is cut off, and do not trust the label.

AP has a cost that comes later. Somebody must write the code that joins two versions. For a basket, take all items from both. For a bank balance there is no such easy rule, which is why it is CP.

Even without a partition there is a trade: waiting for other copies costs time. This wider view is called **PACELC**.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Availability vs consistency](https://github.com/donnemartin/system-design-primer#availability-vs-consistency) and [Availability patterns](https://github.com/donnemartin/system-design-primer#availability-patterns), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
- [CAP twelve years later](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/) by Eric Brewer, who first proposed the idea.
