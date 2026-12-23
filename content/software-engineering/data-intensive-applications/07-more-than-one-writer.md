---
slug: more-than-one-writer
title: More than one writer
objectives:
- Spot a write conflict and choose how to settle it
- Work out how many copies to write to and read from
concepts:
- write-conflicts
- quorum-reads-and-writes
exercises:
- key: write-conflicts-recall-1
  concept: write-conflicts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When are two writes concurrent?
  options:
  - text: When neither knew about the other
    correct: true
  - text: When they happen in the same second
    note: They may be hours apart, if both sides were offline.
  - text: When they are made by the same person
    note: Who made them plays no part.
  reference_answer: Knowledge counts, not the time on the clock.
  difficulty: 1
- key: write-conflicts-recall-2
  concept: write-conflicts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the danger of "last write wins"?
  options:
  - text: A change is lost, and nobody is told
    correct: true
  - text: The copies never become equal
    note: They do. All of them keep the same winner.
  - text: Every write has to wait for a person
    note: It runs by itself, which is its attraction.
  reference_answer: Both writers were told "saved", but only one change survives.
  difficulty: 1
- key: write-conflicts-apply-1
  concept: write-conflicts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A notes app works offline on a phone and a laptop. Two notes were *added*, one on each. What is the best
    way to settle it?
  options:
  - text: Keep both notes
    correct: true
  - text: Keep the one with the later timestamp
    note: This throws away a note for no reason.
  - text: Refuse to sync until one is deleted
    note: The two notes do not get in each other's way.
  reference_answer: Additions merge well. Only changes to the *same* note need a decision.
  difficulty: 2
- key: quorum-reads-and-writes-recall-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must be true so that reads and writes overlap?
  options:
  - text: $w + r > n$
    correct: true
  - text: $w + r = n$
    note: Then the two groups can be entirely separate.
  - text: $w > r$
    note: With $n = 5$, $w = 2$ and $r = 1$ they can miss each other.
  reference_answer: Then there are not enough copies for two separate groups.
  difficulty: 1
- key: quorum-reads-and-writes-recall-2
  concept: quorum-reads-and-writes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is read repair?
  options:
  - text: A reader brings an old copy up to date
    correct: true
  - text: A reader waits until all of the copies are equal
    note: The answer is given without waiting for this.
  - text: A reader asks the leader for the correct value
    note: There is no leader in this design.
  reference_answer: The reader saw both the old and the new value, so it can pass on the new one.
  difficulty: 1
- key: quorum-reads-and-writes-apply-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A store keeps 5 copies, and each write waits for 4 of them. How many copies must a read ask, at least,
    so as to meet the latest write?
  answer: 2
  tolerance: 0
  unit: copies
  reference_answer: $4 + 2 = 6$, which is more than 5. Only one copy can be missing the write, so two cannot both
    be old.
  difficulty: 2
- key: quorum-reads-and-writes-connect-1
  concept: quorum-reads-and-writes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A store uses $n = 3$, $w = 2$, $r = 2$. Two clients write different values for the same key at the same
    moment, and each copy keeps every version that it receives. Both writes succeed. What does the overlap guarantee?
  options:
  - text: That a reader can see the conflict, not who is right
    correct: true
  - text: That the second write is refused by the copies
    note: No copy knows about the other write in time.
  - text: That both values are merged into a single one
    note: Merging is an extra step, which someone has to define.
  reference_answer: The overlap helps to *find* the newest versions. Settling a conflict is a separate task.
  difficulty: 3
- key: write-conflicts-do-1
  concept: write-conflicts
  kind: check
  dimension: application
  format: sort
  prompt: Are the two changes concurrent?
  groups:
    Concurrent:
    - Both phones were offline and changed the same title
    - Two leaders each took a change before hearing of the other
    Not concurrent:
    - Kim read the new title and then shortened it
    - A change was copied to the laptop, and edited there an hour later
  reference_answer: Ask whether the second person knew about the first change.
  difficulty: 2
- key: write-conflicts-do-2
  concept: write-conflicts
  kind: check
  dimension: application
  format: blanks
  prompt: Copy A and copy B hold a set of tags. Both started with "red". Then A added "blue", and B added "green".
    Nothing was removed.
  text: Merging the sets gives {{three}} tags. Last write wins would leave {{two}} tags, and {{one}} added tag would
    be lost.
  decoys:
  - four
  - 'no'
  reference_answer: The merged set has red, blue and green. If one whole set wins, the tag added to the other set
    is gone.
  difficulty: 2
- key: write-conflicts-solve-3
  concept: write-conflicts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Two copies counted visits while they were apart. Both started at 10. A counted 3 more, and B counted 2
    more, so the total should be 15. Find the line to fix.
  code: true
  lines:
  - start = 10
  - a = start + 3
  - b = start + 2
  - total = max(a, b)
  - print(total)
  wrong: 3
  fix: total = start + (a - start) + (b - start)
  decoys:
  - total = a + b
  - total = min(a, b)
  reference_answer: Taking the larger one loses the visits of the other. Adding both counts the first ten twice.
    What must be merged is the *changes*.
  difficulty: 3
- key: quorum-reads-and-writes-do-1
  concept: quorum-reads-and-writes
  kind: check
  dimension: application
  format: sort
  prompt: There are 5 copies. Do the groups for writing and reading always overlap?
  groups:
    Always:
    - w = 3, r = 3
    - w = 5, r = 1
    - w = 4, r = 2
    Not always:
    - w = 3, r = 2
    - w = 1, r = 4
  reference_answer: Add w and r. Only a sum above 5 forces an overlap.
  difficulty: 2
- key: quorum-reads-and-writes-do-2
  concept: quorum-reads-and-writes
  kind: check
  dimension: application
  format: order
  prompt: A copy was down during a write, and is back now. Put the events of a read repair in order.
  items:
  - A reader asks two copies
  - One answers with version 7, the other with version 6
  - The reader takes version 7
  - The reader sends version 7 to the copy that is behind
  reference_answer: The version numbers show which answer is newer.
  difficulty: 2
- key: quorum-reads-and-writes-solve-3
  concept: quorum-reads-and-writes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: This read asks several copies and returns the newest value. Fill the gaps so that the program prints new.
  code: true
  text: |-
    answers = [{"version": 6, "value": "old"}, {"version": 7, "value": "new"}]
    newest = answers[0]
    for a in answers:
        if a[{{"version"}}] {{>}} newest["version"]:
            newest = {{a}}
    print(newest["value"])
  decoys:
  - <
  - '"value"'
  - answers
  reference_answer: The highest version wins, however many copies are still behind.
  difficulty: 3
---

## Two pens, one page {#write-conflicts}
<!-- locator: Idea 1 -->
<!-- concept: write-conflicts -->
<!-- level: beginner -->

Two sisters share a packing list on their phones. On the train, neither has a signal. One changes "tent" to "big tent". The other changes "tent" to "two tents".

In the evening, both phones are online again. Which one is right?

Neither sister did anything wrong. Neither could know about the other. But the list can only say one thing, or it must show both and ask.

This is a **conflict**. It appears whenever more than one place accepts changes.

<!-- level: intermediate -->

With **several leaders**, for example one in each data centre, or one on each phone, writes go on even when the connection is down. The price is conflicts. Two writes are **concurrent** if neither knew of the other. The clock time does not matter.

Ways to deal with them:

- **Avoid**: send all changes to one record to the same leader.
- **Last write wins**: keep the one with the highest timestamp. Simple, but the other change is lost without a word.
- **Merge**: combine both, for example two added items.
- **Ask**: keep both versions, and let a person or the application decide.

In the end, all copies must hold the same result. They have to **converge**.

<!-- level: advanced -->

How does a system know that two writes are concurrent? It gives each copy a counter. The list of these counters, a **version vector**, travels with the data. If one vector is at least as high everywhere, that version came later, and replaces the other. If each is higher somewhere, they conflict.

Deleting is awkward. If one copy deletes an item and another still has it, a simple merge brings it back. So a deletion is stored as a marker, a **tombstone**.

**CRDTs** are data types, such as counters, sets and texts, whose merge gives the same result in any order. They remove the technical conflict. They cannot know what the people *meant*: two bookings of the same room merge neatly into a double booking.


## Ask more than one {#quorum-reads-and-writes}
<!-- locator: Idea 2 -->
<!-- concept: quorum-reads-and-writes -->
<!-- level: beginner -->

You tell a piece of news to three of your five friends. The other two were not there.

Later, someone wants to know the news. If they ask only *one* friend, they may pick one who has not heard.

If they ask *three*, at least one of them knows. Why? Only two do not know, so three people cannot all be ignorant.

They will hear old news and new news, and take the newer one. No chief is needed.

<!-- level: intermediate -->

In a store **without a leader**, the client sends each write to all $n$ copies. It counts as done once $w$ have confirmed it. A read asks several copies, waits for $r$ answers, and takes the one with the highest version.

If

$$w + r > n$$

the two groups must share at least one copy, which has the latest write.

- $n = 3$, $w = 2$, $r = 2$: one copy may be down.
- $n = 5$, $w = 3$, $r = 3$: two copies may be down.

A copy that missed a write is brought up to date later: by **read repair**, when a reader notices the old value, or by a background process that compares copies.

<!-- level: advanced -->

The rule is not a full guarantee. Two concurrent writes still conflict. A write that reached fewer than $w$ copies is reported as failed, but is not undone, so later reads may or may not see it. And a read that runs *during* a write can get either value.

Some systems use a **sloppy quorum**: if the usual copies cannot be reached, others take the write for them and hand it over later. More writes succeed, but then the groups may not overlap at all.

Do not confuse this with a consensus quorum. There, the nodes *agree on one decision*. Here, they merely overlap.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on replication, on designs with several leaders or none.
- [Amazon's Dynamo](https://www.allthingsdistributed.com/2007/10/amazons_dynamo.html): the paper that made stores without a leader popular.
- [CRDT.tech](https://crdt.tech/): data types that merge by themselves.
