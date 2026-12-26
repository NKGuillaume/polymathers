---
slug: key-value-store
title: A key-value store
objectives:
- Place the copies of a value so that no single failure takes them all
- Keep taking writes while a server is down, and know the price
concepts:
- copies-along-the-ring
- hinted-handoff
exercises:
- key: copies-along-the-ring-do-1
  concept: copies-along-the-ring
  kind: check
  dimension: application
  format: blanks
  prompt: The servers stand at A 10, B 30, C 50, D 70 and E 90. Each key gets three copies on the next three servers.
    After 99 comes 0.
  text: 'The copies of a key at 55 go to {{D, E, A}}.


    The copies of a key at 95 go to {{A, B, C}}.'
  decoys:
  - C, D, E
  - D, E
  - E, A, B
  replies:
  - piece: C, D, E
    gap: 1
    note: C stands at 50, and that is before 55.
  - piece: D, E
    gap: 1
    note: These are only two. The ring goes on after 99.
  - piece: E, A, B
    gap: 2
    note: E stands at 90, and that is before 95.
  reference_answer: Go to the first server at or after the key, then on to the next two.
  difficulty: 2
- key: copies-along-the-ring-do-2
  concept: copies-along-the-ring
  kind: check
  setting: review
  dimension: application
  format: fix
  prompt: Three copies of each basket must survive a fire in one building. Find the line that breaks this and fix
    it.
  lines:
  - 'Copy 1: server C, Berlin'
  - 'Copy 2: server D, Paris'
  - 'Copy 3: server E, Paris'
  - Saved when two copies confirm
  wrong: 2
  fix: 'Copy 3: server A, Rome'
  decoys:
  - 'Copy 3: server F, Berlin'
  - 'Copy 3: a second disk in server D'
  replies:
  - piece: 'Copy 3: server F, Berlin'
    note: Then a fire in Berlin takes two of the three copies.
  - piece: 'Copy 3: a second disk in server D'
    note: This disk is in Paris too, and even in the same machine.
  reference_answer: Now each building has only one copy, and a fire leaves two.
  difficulty: 2
- key: hinted-handoff-do-1
  concept: hinted-handoff
  kind: check
  dimension: application
  format: order
  prompt: The copies belong on C, D and E, and C is down. Put the steps in order.
  items:
  - A write for the basket arrives
  - A saves it with the note "for C"
  - C is running again
  - A hands the basket over to C
  - A deletes its own copy
  replies:
  - piece: A saves it with the note "for C"
    before: A write for the basket arrives
    note: There is nothing to save yet.
  - piece: C is running again
    before: A saves it with the note "for C"
    note: If C were running, nobody would have to stand in for it.
  - piece: A hands the basket over to C
    before: C is running again
    note: C cannot take anything while it is down.
  - piece: A deletes its own copy
    before: A hands the basket over to C
    note: If A deletes first and C breaks again, this copy is lost.
  reference_answer: The stand-in keeps its copy until the right server has it.
  difficulty: 1
- key: hinted-handoff-do-2
  concept: hinted-handoff
  kind: check
  dimension: application
  format: blanks
  prompt: The ring is A, B, C, D, E, and after E comes A. The copies of a key belong on B, C and D. Now C is down.
  text: 'The stand-in is server {{E}}.


    Its note says: "for {{C}}".


    The value is on {{3}} running servers.'
  decoys:
  - A
  - B
  - D
  - '2'
  - '4'
  replies:
  - piece: A
    gap: 1
    note: Go on along the ring after D. Who comes next?
  - piece: B
    gap: 1
    note: B has its own copy already.
  - piece: D
    gap: 2
    note: D is running and has its own copy.
  - piece: '2'
    gap: 3
    note: B and D have it. Who else took it?
  - piece: '4'
    gap: 3
    note: C is down, so do not count it.
  reference_answer: B and D save it as usual, and E takes the copy of C.
  difficulty: 2
- key: copies-along-the-ring-recall-1
  concept: copies-along-the-ring
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: The three copies of a value belong on three different servers, in different {{buildings}}.
  decoys:
  - folders
  accept:
  - - Buildings
    - BUILDINGS
    - places
    - Places
    - PLACES
    - zones
    - Zones
    - ZONES
    - data centres
    - Data centres
    - data centers
    - Data centers
    - locations
    - Locations
    - LOCATIONS
    - cities
    - Cities
    - CITIES
    - towns
    - Towns
    - TOWNS
    - rooms
    - Rooms
    - ROOMS
    - sites
    - Sites
    - SITES
    - regions
    - Regions
    - REGIONS
    - houses
    - Houses
    - HOUSES
    - racks
    - Racks
    - RACKS
  replies:
  - piece: folders
    gap: 1
    note: Three folders can be on the same disk.
  reference_answer: Then one fire or one power cut cannot take them all.
  difficulty: 1
- key: copies-along-the-ring-recall-2
  concept: copies-along-the-ring
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Each value has three copies. Type the missing number, as a word or a figure.
  typed: true
  text: A write counts as saved when {{two}} of the three servers have confirmed it.
  decoys:
  - one
  accept:
  - - Two
    - TWO
    - '2'
    - at least two
    - At least two
    - at least 2
    - At least 2
  replies:
  - piece: one
    gap: 1
    note: If this one breaks right away, the write is lost.
  reference_answer: So one slow or broken server does not hold up the customer.
  difficulty: 1
- key: copies-along-the-ring-apply-1
  concept: copies-along-the-ring
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A store holds 400 million baskets of 5 KB each. Each basket is saved three times. How many TB is that?
    1 TB is a billion KB.
  answer: 6
  tolerance: 0
  unit: TB
  reference_answer: 400 million x 5 KB = 2 billion KB = 2 TB, and three copies make 6 TB.
  difficulty: 2
- key: copies-along-the-ring-apply-2
  concept: copies-along-the-ring
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A new version of the shop has a bug. It empties the baskets of 1,000 customers. Each basket has three
    copies. What can bring them back?
  options:
  - text: A backup from last night
    correct: true
  - text: The third copy on the ring
    note: The bug wrote empty baskets, and all three copies took them over.
  - text: A read from two servers
    note: Both have the same empty basket.
  reference_answer: Copies help against broken machines. Against wrong writes, you need an older state.
  difficulty: 3
- key: copies-along-the-ring-distinguish-1
  concept: copies-along-the-ring
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does a second copy on another server help here?
  groups:
    It helps:
    - The disk of one server breaks
    - One building loses its power
    It does not help:
    - A program deletes the wrong keys
    - A bug saves wrong prices
  replies:
  - piece: The disk of one server breaks
    note: The other server still has the value.
  - piece: One building loses its power
    note: It helps if the other copy is in another building.
  - piece: A program deletes the wrong keys
    note: The other copy deletes them too.
  - piece: A bug saves wrong prices
    note: The other copy gets the same wrong prices.
  reference_answer: A copy protects you from the loss of a machine, not from a wrong order that every machine obeys.
  difficulty: 2
- key: copies-along-the-ring-transfer-1
  concept: copies-along-the-ring
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A family wants to keep its photos safe. The house could burn down, and a disk could break. Which plan
    covers both?
  options:
  - text: Three disks in the same cupboard
    note: A fire takes the whole cupboard.
  - text: One very good disk at a friend's house
    note: If this disk breaks, there is no other copy.
  - text: One disk at home, one at a friend's house
    correct: true
  reference_answer: Two copies cover a broken disk, and two places cover a fire.
  difficulty: 1
- key: hinted-handoff-recall-1
  concept: hinted-handoff
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: The stand-in saves the value with a {{note}} that says for whom it is.
  decoys:
  - price
  accept:
  - - Note
    - NOTE
    - hint
    - Hint
    - HINT
    - label
    - Label
    - LABEL
    - name
    - Name
    - NAME
    - message
    - Message
    - MESSAGE
    - mark
    - Mark
    - MARK
    - tag
    - Tag
    - TAG
    - remark
    - Remark
    - REMARK
    - marker
    - Marker
    - MARKER
    - reminder
    - Reminder
    - REMINDER
  replies:
  - piece: price
    gap: 1
    note: How does it know later where the value belongs?
  reference_answer: Without it, nobody would hand the value over.
  difficulty: 1
- key: hinted-handoff-recall-2
  concept: hinted-handoff
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: When the right server is running again, the stand-in {{hands}} the value over.
  decoys:
  - throws
  accept:
  - - Hands
    - HANDS
    - gives
    - Gives
    - GIVES
    - passes
    - Passes
    - PASSES
    - sends
    - Sends
    - SENDS
    - turns
    - Turns
    - TURNS
  replies:
  - piece: throws
    gap: 1
    note: The right server has missed this write. What does it need?
  reference_answer: After that, it can delete its own copy.
  difficulty: 1
- key: hinted-handoff-apply-1
  concept: hinted-handoff
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A server is down for 10 minutes. In this time, 200 writes a second would have gone to it. A stand-in keeps
    them all, and each has 5 KB. How many MB are waiting? 1 MB is 1,000 KB.
  answer: 600
  tolerance: 0
  unit: MB
  reference_answer: 10 x 60 x 200 = 120,000 writes, and 120,000 x 5 KB = 600,000 KB = 600 MB.
  difficulty: 2
- key: hinted-handoff-apply-2
  concept: hinted-handoff
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: 'Nia''s basket has two versions after a failure: {tent, lamp} and {tent, stove}. The shop must not lose
    anything that she has added. What should it do?'
  options:
  - text: Keep the version with the later time
    note: Then the lamp or the stove is lost.
  - text: 'Join them: tent, lamp and stove'
    correct: true
  - text: 'Keep only what is in both: the tent'
    note: Then both of her last additions are lost.
  reference_answer: Joining keeps every addition. At worst, something that she had removed comes back.
  difficulty: 2
- key: hinted-handoff-distinguish-1
  concept: hinted-handoff
  kind: end_check
  stage: distinguish
  setting: design
  dimension: analysis
  format: sort
  prompt: A part of the servers cannot be reached. Should the store take the write anyway, or refuse it?
  groups:
    Take it:
    - A product goes into a basket
    - A like for a photo
    Refuse it:
    - The last seat in a plane is sold
    - Money leaves an account
  replies:
  - piece: A product goes into a basket
    note: Two versions can be joined later.
  - piece: A like for a photo
    note: If one is counted later, nobody is harmed.
  - piece: The last seat in a plane is sold
    note: Both sides could sell it. This cannot be joined later.
  - piece: Money leaves an account
    note: Both sides could pay out the same money.
  reference_answer: Ask whether two versions can be joined afterwards without harm.
  difficulty: 3
- key: hinted-handoff-transfer-1
  concept: hinted-handoff
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A teacher is ill, and a colleague takes the homework of the class. What must the colleague do so that
    nothing is lost?
  options:
  - text: Keep the homework, and wait to be asked for it
    note: The teacher may not know that homework was handed in.
  - text: Ask the class to hand it in again next week
    note: Then the pupils do the work of the stand-in.
  - text: Write the class on it, and pass it on later
    correct: true
  reference_answer: The note says for whom it is, and the stand-in brings it back without being asked.
  difficulty: 1
- key: hinted-handoff-connect-1
  concept: hinted-handoff
  kind: end_check
  stage: connect
  setting: design
  dimension: synthesis
  format: choice
  prompt: The copies of a key belong on C, D and E, each in a different building. The building with C loses its
    power for an hour. Which server should stand in, so that a second power cut still leaves two copies?
  options:
  - text: The next one in a building without a copy
    correct: true
  - text: A second one in the same building as D
    note: If this building fails, two of the three copies are gone.
  - text: None, since D and E still have the value
    note: After a second power cut, only one copy would be left.
  reference_answer: 'The rule for copies holds for the stand-in as well: a different server, in a different building.'
  difficulty: 4
---

## Three copies, three places {#copies-along-the-ring}
<!-- locator: Idea 1 -->
<!-- concept: copies-along-the-ring -->
<!-- level: beginner -->

A shop keeps the basket of each customer under a key, such as `basket:nia`. In [a cache](concept:consistent-hashing), servers stand on a ring, and each key belongs to the next server. If that server dies, its entries are gone. For a cache this is fine: they are computed again.

Now one need changes: *nothing may be lost*. A basket cannot be computed again. So it is saved on the next three servers, not on one.

**Save each value on the next three servers of the ring, in different buildings.**

It is like a spare key: one at home, one with a neighbour, one with your aunt in another town.

The picture stops here: a spare key never changes. A basket does, so all three copies have to be updated.

<!-- level: intermediate -->

Five servers stand on a ring with positions 0 to 99: A at 10, B at 30, C at 50, D at 70, E at 90.

`basket:nia` falls on 35. Go on along the ring and take the next three: C, D, E. A key at 80 gets E, then round to A and B.

**Save each value on the next three servers of the ring, in different buildings.** In one building, a fire takes all three copies. So skip a server whose building has a copy already.

It is like spare keys with a neighbour and an aunt in another town. But baskets change, so a write goes to all three. It counts as saved when *two* have confirmed. Then one slow server holds up nobody.

<!-- level: advanced -->

**Why not wait for all three?** Then one broken server would stop every write to its keys. With two of three for writing *and* for reading, the two groups always share a server, so a read meets the newest write: see [quorum reads and writes](concept:quorum-reads-and-writes).

**What does it cost?** Three times the storage. 2 TB of baskets need 6 TB.

**Virtual nodes?** With them, one server has many places on the ring. So count three *different* machines.

**Is a copy a backup?** No. If a program deletes a basket by mistake, all three copies delete it.

**Where the picture breaks down:** you can ask your aunt whether she still has the key. Servers must compare their copies regularly, or nobody notices a lost one.


## A parcel for the neighbour {#hinted-handoff}
<!-- locator: Idea 2 -->
<!-- concept: hinted-handoff -->
<!-- level: beginner -->

Nia puts a tent into her basket. The copies belong on servers C, D and E. But C and D are down, and one copy is too few. Should the shop say "Please try again later"?

No, that is a lost sale. The next servers on the ring, A and B, take the copies for C and D. A adds a note: "This is for C." When C is back, A hands it over.

**If a server is down, another one takes the write, with a note, and hands it over later.**

It is like a parcel. You are out, so your neighbour takes it.

The picture stops here: you find a card at your door. C does not know what it missed, so A must come.

<!-- level: intermediate -->

The copies of `basket:nia` belong on C, D and E. C is down. The write goes on along the ring:

1. D and E save it as usual.
2. A, the next one, saves it with a note: "for C".
3. A asks now and then whether C is back.
4. C is back. A hands over the basket and deletes its own copy.

**If a server is down, another one takes the write, with a note, and hands it over later.** This is called **hinted handoff**. The customer notices nothing.

It is like a parcel that a neighbour takes for you. But a neighbour sees you come home. A has to ask C again and again. And if A breaks before that, its copy is lost.

<!-- level: advanced -->

**What is the price?** Reads. Two servers wrote the basket, and a read may ask two others that have an older one. "Two and two of three" no longer promises the newest value.

**Two different baskets?** Both sides may have taken writes. Then the shop joins them: everything in either one. A product that was removed may come back. For a basket this is better than a lost one.

**The server never comes back?** Then a new server gets a full copy from the others.

**When should a store refuse?** When a wrong value does more harm than a missing answer, as with the last seat in a plane.

**Where the picture breaks down:** a parcel exists once. Here, others have the same basket.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The cache and its ring come from "Design a query cache" in [System Design Interview Prep](/pathways/system-design-interview).

- [Dynamo: Amazon's Highly Available Key-value Store](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf), the paper from 2007: sections 4.3 and 4.6 describe the copies on the ring and hinted handoff.
- [Design a key-value cache](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/query_cache/README.md), in The System Design Primer by Donne Martin (CC BY 4.0): the cache whose need is changed here.
