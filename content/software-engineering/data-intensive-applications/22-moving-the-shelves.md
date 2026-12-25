---
slug: moving-the-shelves
title: Moving the shelves
objectives:
- Compute how many records move when a node joins
- Follow a request to the right node while the map is changing
- Plan the move of a shard without stopping reads and writes
concepts:
- rebalancing-shards
- shard-request-routing
- live-shard-moves
exercises:
- key: rebalancing-shards-do-1
  concept: rebalancing-shards
  kind: check
  dimension: comprehension
  format: choice
  prompt: A library has 12 shelves in 4 rooms, 3 in each. A shelf is always moved as a whole. Now two more rooms open,
    and in the end all 6 rooms should have the same number of shelves. How many shelves have to be moved, at least?
  options:
  - text: 4 shelves
    correct: true
  - text: 6 shelves
    note: 12 shelves in 6 rooms make 2 for each room. Two new rooms do not need 6 shelves.
  - text: All 12 shelves
    note: The old rooms may keep most of their shelves. Only what the new rooms need has to move.
  reference_answer: Each room ends with 2 shelves, so the two new rooms need 4. Each old room gives one away. No book
    changes its shelf.
  difficulty: 1
- key: rebalancing-shards-do-2
  concept: rebalancing-shards
  kind: check
  dimension: application
  format: blanks
  prompt: A store places each key on the node "hash mod number of nodes". It grows from 3 nodes to 4. The nodes are
    numbered from 0. Take the hashes 5, 8 and 14. With 3 nodes, all three are on node 2.
  text: 'With 4 nodes, hash 5 belongs on node {{1}}, and hash 8 on node {{0}}.

    Hash 14 {{stays}} on node 2.

    Of all hashes from 0 to 11, only {{3}} keep their node.'
  decoys:
  - '9'
  - moves away
  - '2'
  replies:
  - piece: '9'
    gap: 4
    note: That is how many have to move.
  - piece: moves away
    gap: 3
    note: 14 divided by 4 is 3, and what is left?
  - piece: '2'
    gap: 1
    note: What is left when 5 is divided by 4?
  - piece: '2'
    gap: 2
    note: 8 can be divided by 4 without a remainder.
  - piece: '2'
    gap: 4
    note: Compare the two remainders for 0, 1 and 2, and then for 3 and higher.
  reference_answer: Only 0, 1 and 2 have the same remainder for 3 and for 4. 9 of 12 keys move, though the new node
    needs only 3 of 12.
  difficulty: 3
- key: rebalancing-shards-do-3
  concept: rebalancing-shards
  kind: check
  dimension: application
  format: blanks
  prompt: 'A store uses "hash mod number of nodes". Count how many of the given hashes change their node when the
    number of nodes goes from `old` to `new`.


    Example: `moved([5, 8, 14], 3, 4)` returns `2`.


    Three pieces in the bank are mistakes.'
  text: "def moved(hashes, old, new):\n    count = 0\n    for h in hashes:\n        if h % old {{!=}} {{h % new}}:\n\
    \            count = {{count + 1}}\n    return count"
  decoys:
  - ==
  - h % old
  - count + h
  code: true
  replies:
  - piece: ==
    gap: 1
    note: This counts the keys that stay. `moved([5, 8, 14], 3, 4)` returns `1`.
  - piece: h % old
    gap: 2
    note: This compares the old node with itself. `moved([5, 8, 14], 3, 4)` returns `0`.
  - piece: count + h
    gap: 3
    note: This adds up the hashes and does not count them. `moved([5, 8, 14], 3, 4)` returns `13`.
  reference_answer: With the hashes 0 to 11, the function returns 9. From 10 nodes to 11, about 10 of 11 keys move.
  difficulty: 3
- key: rebalancing-shards-do-4
  concept: rebalancing-shards
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team fixes the number of shards at 8, for ever. It begins with 2 nodes. The data grows, and one day the
    team wants to spread it over 12 nodes. What is the difficulty?
  options:
  - text: Each key would get a new shard number each time a node is added
    note: The number of shards stays 8, so the shard of a key stays the same.
  - text: Four of the nodes would get no shard at all
    correct: true
  - text: Two shards on one node would mix up their keys
    note: A node can hold many shards. In the beginning, each holds 4.
  reference_answer: A shard cannot be on half a node, so 8 shards fill at most 8 nodes. But a million shards would
    not be good either, since each one costs some memory and work. The number has to fit the size that you expect.
  difficulty: 3
- key: shard-request-routing-do-1
  concept: shard-request-routing
  kind: check
  dimension: comprehension
  format: choice
  prompt: A library often moves its shelves between rooms. All 400 visitors an hour ask at one desk where their shelf
    is, and there is a long queue. What makes the queue shorter, and still brings everybody to the right shelf?
  options:
  - text: Visitors go to the room of last time, and moved shelves leave no sign
    note: The queue is gone, but after a move visitors stand in the wrong room, and nothing tells them where to go.
  - text: Visitors carry a list of the rooms, and moved shelves leave a sign
    correct: true
  - text: The desk no longer gets told about moves, so that it has less to do
    note: Then the desk sends people to rooms from which the shelf has gone. And the queue is still there.
  reference_answer: Most visitors now go straight to the right room. If a list is old, the sign costs one detour and
    nobody is misled.
  difficulty: 1
- key: shard-request-routing-do-2
  concept: shard-request-routing
  kind: check
  dimension: application
  format: blanks
  prompt: Clients of a store keep a map that says on which node each shard is. Each change gives the map a new version.
    In version 41, shard 7 is on node 2. Then shard 7 moves to node 4, and this is version 42. A client still has
    version 41 and wants to read a key in shard 7.
  text: 'The client sends the request to node {{2}}.

    This node no longer has the shard. It answers: "Shard 7 is on node {{4}}."

    The client asks there and gets the value. It needed two requests.

    It now loads version {{42}} of the map. Its next request for shard 7 needs {{only one}}.'
  decoys:
  - '7'
  - '41'
  - two again
  replies:
  - piece: '7'
    gap: 1
    note: That is the shard. Look at the map that the client has.
  - piece: '7'
    gap: 2
    note: That is the shard, not the node.
  - piece: '41'
    gap: 3
    note: That one is out of date. This is how the detour came about.
  - piece: two again
    gap: 4
    note: It now knows the right node.
  - piece: '4'
    gap: 1
    note: The client does not know this yet.
  reference_answer: An old map is not a disaster, as long as the wrong node says "not here". It costs one detour.
    It would be bad if node 2 answered with old data.
  difficulty: 3
- key: shard-request-routing-do-3
  concept: shard-request-routing
  kind: check
  dimension: application
  format: order
  prompt: A router stands between the programs and the nodes of a store. It keeps the map of shards. Follow a read
    of the key "ALD". One piece is not needed. Leave it out.
  items:
  - The router computes the hash of "ALD"
  - From the hash, it gets the shard number
  - In the map, it looks up the node for this shard
  - It sends the read to this node
  - The node checks that it still has the shard, and answers
  decoys:
  - The router asks each node whether it has "ALD"
  replies:
  - piece: The router asks each node whether it has "ALD"
    note: With the map, one question to one node is enough.
  - piece: In the map, it looks up the node for this shard
    before: From the hash, it gets the shard number
    note: The map lists shards and not keys. Which line should be looked up?
  - piece: From the hash, it gets the shard number
    before: The router computes the hash of "ALD"
    note: The shard number comes out of the hash.
  - piece: It sends the read to this node
    before: In the map, it looks up the node for this shard
    note: To which node?
  reference_answer: The first two steps are pure computing and never change. Only the map changes when shards move.
  difficulty: 2
- key: shard-request-routing-do-4
  concept: shard-request-routing
  kind: check
  dimension: comprehension
  format: choice
  prompt: Shard 7 has just moved from node 2 to node 4. Router A knows this. Router B still has the old map and goes
    on sending writes for shard 7 to node 2. What prevents damage?
  options:
  - text: Router B notices by itself that its map is too old to be used
    note: How would it? The old map looks complete.
  - text: Node 2 takes the writes, and later both nodes are compared
    note: Then shard 7 has two leaders, and the writes may contradict each other.
  - text: Node 2 refuses writes for a shard it has given away
    correct: true
  reference_answer: 'You can never change all maps in the same instant. So the last check belongs to the node: am
    I still in charge of this shard?'
  difficulty: 3
- key: live-shard-moves-do-1
  concept: live-shard-moves
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A library moves a shelf. In the morning, the list of the shelf is copied for the new building. On it stands:
    "Book 30: borrowed." At noon, book 30 comes back. The changes of the day are noted, but in the evening nobody
    carries them out in the new building. What does the new list say about book 30?'
  options:
  - text: It is borrowed, although it is back
    correct: true
  - text: It is back, since it came back on this day
    note: The return stands only among the notes of the day. Nobody has carried it over to the new list.
  - text: Nothing, since it changed during the move
    note: It was on the list that was copied in the morning, so it is on the new list too.
  reference_answer: 'A copy shows the moment at which it was made. So you need two steps: make the copy, and then
    apply all changes made since.'
  difficulty: 1
- key: live-shard-moves-do-2
  concept: live-shard-moves
  kind: check
  dimension: application
  format: blanks
  prompt: Shard 7 moves from node 2 to node 4. Node 2 makes a snapshot at log position 300 and sends it. Meanwhile,
    programs go on writing to node 2. When the snapshot has arrived, the log is at 340. While node 4 applies the missing
    records, 3 more are written. Then writes are held for a moment.
  text: 'After loading the snapshot, node 4 asks for all records after position {{300}}.

    It first applies {{40}} records, and then the last 3.

    Now both nodes are at position {{343}}, and the map is changed.

    The next write goes to {{node 4}} and gets the position {{344}}.'
  decoys:
  - '340'
  - '43'
  - node 2
  replies:
  - piece: '340'
    gap: 1
    note: Then the 40 records that were written during the copying would be missing.
  - piece: '340'
    gap: 3
    note: 3 more records were written after that.
  - piece: '43'
    gap: 2
    note: That is all of them. The last 3 are named separately.
  - piece: node 2
    gap: 4
    note: It has just given the shard away.
  - piece: '43'
    gap: 3
    note: 43 records were written in all. Which position did the log begin from?
  reference_answer: 'You know this from a new follower: snapshot, then the log. What is new is the last step, in which
    the follower becomes the leader and the old one lets go.'
  difficulty: 3
- key: live-shard-moves-do-3
  concept: live-shard-moves
  kind: check
  dimension: application
  format: order
  prompt: A shard moves from an old node to a new one while programs go on reading and writing. The pause for writes
    must be as short as possible. Put the steps in order. One piece is dangerous. Leave it out.
  items:
  - The new node loads a snapshot of the shard
  - The new node applies the changes that were made meanwhile
  - The old node holds new writes for a moment
  - The new node applies the last few changes
  - The map is changed to the new node, and writes go on there
  - The old node deletes its copy
  decoys:
  - The old node deletes its copy to save space during the move
  replies:
  - piece: The old node deletes its copy to save space during the move
    note: If the move fails half-way, nobody has the whole shard.
  - piece: The map is changed to the new node, and writes go on there
    before: The new node applies the last few changes
    note: The writes that are still missing would be lost, or come too late.
  - piece: The old node holds new writes for a moment
    before: The new node applies the changes that were made meanwhile
    note: Then the programs would have to wait during all of the catching up.
  - piece: The new node applies the last few changes
    before: The old node holds new writes for a moment
    note: As long as writes come in, there is no "last" one.
  - piece: The old node deletes its copy
    before: The map is changed to the new node, and writes go on there
    note: Until then, the old node still has to answer.
  reference_answer: The long part, the copying, goes on beside the normal work. Only the short pause in the middle
    touches the programs.
  difficulty: 3
- key: live-shard-moves-do-4
  concept: live-shard-moves
  kind: check
  dimension: comprehension
  format: choice
  prompt: A store moves shards by itself. If a node answers too slowly, it is taken for dead, and its shards are copied
    to the others. One evening the load is very high, and node 3 becomes slow. What can happen?
  options:
  - text: The load falls, because node 3 has been taken out and no longer needs any power
    note: The requests for its shards remain. Now fewer nodes have to answer them and copy as well.
  - text: Nothing, because copying shards costs neither disk nor network
    note: Whole shards are read, sent and written.
  - text: The copying makes the others slow too, and more are taken for dead
    correct: true
  reference_answer: The automatic help makes the trouble larger. So many teams let the system make a proposal and
    a person confirm it, or they limit how much may move at once.
  difficulty: 3
- key: rebalancing-shards-recall-1
  concept: rebalancing-shards
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is "hash mod number of nodes" a bad rule for placing records?
  options:
  - text: When the number of nodes changes, most records have to move
    correct: true
  - text: The rule puts most of the records onto the first of the nodes
    note: With a good hash, the remainders are spread evenly.
  - text: To compute the remainder takes a lot of time for each record
    note: It is one of the quickest sums that there are.
  reference_answer: The rule is fine as long as nothing changes. But nodes are added, and nodes fail.
  difficulty: 1
- key: rebalancing-shards-recall-2
  concept: rebalancing-shards
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A store has a fixed number of shards, many more than nodes. A node is added. What changes?
  options:
  - text: Each shard gives a part of its keys away
    note: The keys in a shard stay together. The shard moves as a whole.
  - text: All keys are given new shard numbers
    note: The step from key to shard does not depend on the nodes.
  - text: Some whole shards move to the new node
    correct: true
  reference_answer: 'There are two steps: key to shard, and shard to node. Only the second one changes.'
  difficulty: 1
- key: rebalancing-shards-solve-1
  concept: rebalancing-shards
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A store has 1,200 shards of equal size, spread evenly over 10 nodes. Two nodes are added. Afterwards all
    12 nodes hold the same number of shards, and no shard moves without need. How many shards move?
  answer: 200
  tolerance: 0
  unit: shards
  reference_answer: 1,200 ÷ 12 = 100 shards for each node. The two new nodes need 100 each, so 200 move. Each old
    node goes from 120 to 100. That is one sixth of the data, and all other shards stay where they are.
  difficulty: 3
- key: rebalancing-shards-solve-2
  concept: rebalancing-shards
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a growing database. One line makes each growth very costly. Find it and fix it.
  lines:
  - We start with 10 machines.
  - 'A key goes to the machine: hash(key) mod number of machines.'
  - Each machine holds its part on disk.
  - If the disks fill up, we add a machine.
  wrong: 1
  fix: A key goes to one of 1,000 fixed shards, by hash.
  decoys:
  - A key goes to a machine that is picked at random.
  - A key goes to the machine with the most free space.
  replies:
  - piece: A key goes to a machine that is picked at random.
    note: Then nobody can find the key again.
  - piece: A key goes to the machine with the most free space.
    note: That may be another one tomorrow. Where would a reader look for the key?
  reference_answer: With "mod 10", going to 11 machines moves about 10 of 11 keys. With 1,000 fixed shards, about
    91 whole shards move to the new machine.
  difficulty: 2
- key: rebalancing-shards-solve-3
  concept: rebalancing-shards
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A store splits its data by key range. When a shard reaches 10 GB, it is cut in the middle. A new table starts
    with one empty shard. Type the missing parts.
  typed: true
  accept:
  - - two
    - Two
    - TWO
  - - 5 GB
    - 5 gb
    - five
    - Five
    - FIVE
  - - a single
    - A single
    - A SINGLE
    - one single
    - One single
    - ONE SINGLE
    - one
    - One
    - ONE
  - - ten
    - Ten
    - TEN
  text: 'The first cut makes {{2}} shards of {{5}} GB each.

    Before that, all writes for this table went to {{1}} node, even if the store has 20 nodes.

    Later there are 80 GB of data, and a shard holds 8 GB on average. That makes {{10}} shards.'
  decoys:
  - '8'
  - '20'
  - '0'
  replies:
  - piece: '10'
    gap: 2
    note: That is the size before the cut.
  - piece: '20'
    gap: 3
    note: There is only one shard. On how many nodes is its leader?
  - piece: '20'
    gap: 4
    note: Divide 80 by 8. The number of nodes does not matter.
  - piece: '0'
    gap: 3
    note: The empty shard is on some node.
  - piece: '8'
    gap: 4
    note: 8 GB is the size of a shard. How many of them make 80 GB?
  reference_answer: The number of shards grows with the data. The price is a slow start on one node. If you know the
    keys, you can cut an empty table in advance.
  difficulty: 3
- key: shard-request-routing-recall-1
  concept: shard-request-routing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a client or router need in order to send a request to the right node?
  options:
  - text: A map that says which node holds which shard
    correct: true
  - text: A full list that says which node holds which single key
    note: That would be as long as the data itself. The key leads to the shard by a rule.
  - text: A copy of all the data, so that it can answer by itself
    note: Then no shards would be needed.
  reference_answer: 'The map is small: one line for each shard. But it has to be kept up to date.'
  difficulty: 1
- key: shard-request-routing-recall-2
  concept: shard-request-routing
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  prompt: There are several places in which the map of shards can be kept. Which description fits which design?
  groups:
    Client knows the map:
    - No extra stop on the way
    - Each program needs a library that understands the map
    Router in between:
    - Programs talk to one address and know no shards
    - One more machine that every request passes
  replies:
  - piece: No extra stop on the way
    note: Who can go straight to the right node?
  - piece: Each program needs a library that understands the map
    note: If the client does the work, it needs the code for it.
  - piece: Programs talk to one address and know no shards
    note: Who then finds the right node for them?
  - piece: One more machine that every request passes
    note: It costs a little time, and it must not fail.
  reference_answer: 'There is a third way: ask any node, and it passes the request on or tells you where to go. Cassandra
    passes on, and Redis Cluster tells you.'
  difficulty: 2
- key: shard-request-routing-solve-1
  concept: shard-request-routing
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: 'In Redis Cluster, a node that cannot serve a key gives one of two answers:


    MOVED: the slot of this key now belongs to another node, for good.

    ASK: the slot is just being moved, and this key is probably already on the other node.


    What should the client do?'
  groups:
    After MOVED:
    - Correct its map for this slot
    - Send later requests for the slot to the new node
    After ASK:
    - Ask the other node this one time
    - Send later requests for the slot to the old node first
  replies:
  - piece: Correct its map for this slot
    note: Which answer says that the change is final?
  - piece: Send later requests for the slot to the new node
    note: This is right only if the slot has a new owner.
  - piece: Ask the other node this one time
    note: While the move goes on, some keys are here and some are there.
  - piece: Send later requests for the slot to the old node first
    note: Until the move is finished, the old node is still the owner.
  reference_answer: If clients changed their map after each ASK, they would send requests to a node that is not yet
    the owner. That is why there are two different answers.
  difficulty: 4
- key: shard-request-routing-solve-2
  concept: shard-request-routing
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A web shop has a store with 3 nodes. The map in version 8 says that shard 5 is on node 1. Node 1 is overloaded,
    so shard 5 is moved to node 3, and the map gets version 9. A program that still uses version 8 wants to read a
    key in shard 5. Type the missing parts.
  typed: true
  accept:
  - - node 1
    - Node 1
    - NODE 1
    - one
    - One
    - ONE
  - - two
    - Two
    - TWO
  - - version 9
    - Version 9
    - VERSION 9
    - nine
    - Nine
    - NINE
  text: 'The program first asks node {{1}}, which answers: "Not here, ask node 3."

    In total, this read needs {{2}} requests.

    After the program has loaded version {{9}} of the map, it asks node 3 directly.'
  decoys:
  - '5'
  - '8'
  replies:
  - piece: '5'
    gap: 1
    note: That is the number of the shard.
  - piece: '8'
    gap: 3
    note: That is the version which caused the detour.
  - piece: '1'
    gap: 2
    note: The first node could not answer. The second one did.
  reference_answer: The detour happens once for each program and shard. After that, all is as quick as before.
  difficulty: 2
- key: shard-request-routing-solve-3
  concept: shard-request-routing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A company has programs in five languages. The teams want to know nothing about shards. The store must also
    be able to move shards at any time. Which design fits best?
  options:
  - text: A list of the nodes in the settings of each program
    note: Each move would then need a change in every program.
  - text: A small group of routers in front of the store
    correct: true
  - text: A library for each language that reads the map
    note: That works, but somebody has to write and update five libraries.
  - text: Each program sends each request to all of the nodes
    note: Each node then has the whole load, and splitting the data was for nothing.
  reference_answer: The routers know the map, and the programs know only one address. MongoDB works like this with
    its program mongos. There should be several routers, so that one failure does not stop everything.
  difficulty: 3
- key: live-shard-moves-recall-1
  concept: live-shard-moves
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is a snapshot alone not enough to move a shard that is in use?
  options:
  - text: A snapshot contains only the names of the keys, not the values
    note: It contains the full data as of one position.
  - text: During the copying, new writes arrive at the old node
    correct: true
  - text: A snapshot can be read only by the node that has made it
    note: It is made to be sent to another node.
  reference_answer: The snapshot shows the past. The log brings the new node from there to now.
  difficulty: 1
- key: live-shard-moves-recall-2
  concept: live-shard-moves
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: During the move of a shard, there is one short moment in which writes have to wait. Which one?
  options:
  - text: The whole time while the snapshot is copied
    note: Meanwhile the old node goes on taking writes.
  - text: The time in which the old copy is deleted
    note: By then, the new node is already in charge.
  - text: The moment in which the new node takes over
    correct: true
  reference_answer: The last records have to arrive before the first new write. Otherwise two nodes would accept writes,
    or some would be missing.
  difficulty: 1
- key: live-shard-moves-solve-1
  concept: live-shard-moves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A shard of 200 GB is moved. So that users notice nothing, the copying is limited to 50 MB per second. (1
    GB is 1,000 MB.) How many seconds does the copying take?
  answer: 4000
  tolerance: 0
  unit: seconds
  reference_answer: 200,000 MB ÷ 50 = 4,000 seconds, or about 67 minutes. If 100 writes per second arrive meanwhile,
    the log grows by 400,000 records that the new node has to catch up with. Small shards are easier to move.
  difficulty: 2
- key: live-shard-moves-solve-2
  concept: live-shard-moves
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team writes a plan to move a shard from node A to node B. With this plan, writes get lost. Find the line
    and fix it.
  lines:
  - Copy a snapshot from A to B.
  - Send B all changes since the snapshot.
  - Change the map to B, and let A finish its open writes.
  - A week later, delete the copy on A.
  wrong: 2
  fix: Stop writes on A, send B the rest, then change the map to B.
  decoys:
  - Change the map to B first, and then copy the snapshot.
  - Change the map to B, and let both nodes accept writes for a day.
  replies:
  - piece: Change the map to B first, and then copy the snapshot.
    note: Requests would meet a node that has no data yet.
  - piece: Change the map to B, and let both nodes accept writes for a day.
    note: Then the shard has two leaders, and each lacks the writes of the other.
  reference_answer: Writes that A still accepts after the change never reach B. Between "A stops" and "B begins",
    there must be no overlap.
  difficulty: 3
- key: live-shard-moves-solve-3
  concept: live-shard-moves
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A chat service moves a shard. The snapshot is from log position 1,000. When it has been loaded on the new
    node, the old node is at position 1,250. In the pause before the change-over, the log ends at 1,260. Type the
    missing numbers.
  typed: true
  accept:
  - - '1000'
    - 1 000
  - []
  - []
  text: 'The new node needs all records after position {{1,000}}.

    In total, it applies {{260}} records from the log.

    When the snapshot has just been loaded and the old node is at 1,250, the new node still lacks {{250}} messages.'
  decoys:
  - 1,260
  - '10'
  replies:
  - piece: 1,260
    gap: 1
    note: That is the end of the log. Where does the snapshot stop?
  - piece: '10'
    gap: 2
    note: Those are only the ones that came at the end. What about the ones before?
  - piece: '10'
    gap: 3
    note: Compare the snapshot with the position 1,250.
  - piece: '250'
    gap: 2
    note: 10 more came before the pause.
  reference_answer: The snapshot is always out of date when it arrives. The larger the shard, the more so.
  difficulty: 3
- key: rebalancing-shards-connect-1
  concept: rebalancing-shards
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A colleague says: "Splitting by hash, a fixed number of shards and moving whole shards, that is all the
    same thing." Which statement puts it right?'
  options:
  - text: The hash chooses the shard, and the move changes only its node
    correct: true
  - text: The hash chooses the node, and the number of shards does not matter
    note: Then every new node would change the place of most keys.
  - text: The move gives each key a new hash, so that the shards stay equally full
    note: The hash of a key never changes.
  reference_answer: Key to shard is a fixed computation. Shard to node is a list that may change. Keep the two apart,
    and most of the questions about growth become easy.
  difficulty: 3
- key: live-shard-moves-connect-1
  concept: live-shard-moves
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: During the move of a shard, the network breaks for a minute. The new node believes that it has taken over.
    The old node has not heard of this and goes on accepting writes. Which trouble that you know from failover is
    this?
  options:
  - text: 'Replication lag: the new node is a little behind the old one'
    note: Lag would heal by itself. Here, both nodes accept different writes.
  - text: 'Split brain: two nodes act as the leader of one shard'
    correct: true
  - text: 'A hot spot: too many of the writes go to one of the two nodes'
    note: The number of writes is not the trouble. Who is allowed to accept them?
  reference_answer: 'Each move of a shard contains a small, planned change of leader. So it needs the same care: the
    old one must be out before the new one begins, and one place must decide who is in charge.'
  difficulty: 4
- key: rebalancing-shards-distinguish-1
  concept: rebalancing-shards
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A store splits its keys into shards and places the shards on nodes. Rebalancing moves whole shards, so each
    key stays in its shard. Which step is not rebalancing, because it changes the shard of many keys?
  options:
  - text: Going from hash mod 8 to hash mod 12
    correct: true
  - text: A new node takes 100 of the 300 shards
    note: Each key is in the same shard as before.
  - text: A full node hands shard 7 to an empty one
    note: Shard 7 keeps its keys. Only its node changes.
  reference_answer: A new hash rule gives keys new shard numbers. The other steps only change where a shard lives.
  difficulty: 3
- key: rebalancing-shards-transfer-1
  concept: rebalancing-shards
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Three equal nodes hold 400 shards each. A fourth joins that is twice as strong as one of them. Shards are to
    be shared in proportion to strength, and no shard moves without need. How many shards move?
  answer: 480
  tolerance: 0
  unit: shards
  reference_answer: The strengths are 1, 1, 1 and 2, so 1,200 shards make 240 per unit. The new node takes 480, and each
    old node gives away 160.
  difficulty: 3
- key: shard-request-routing-distinguish-1
  concept: shard-request-routing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A review of a shop. Web servers keep no data, and the database is sharded by user. A load balancer spreads requests
    over equal machines. Find the line that treats a shard like one of those, and fix it.
  lines:
  - Any web server renders a page.
  - Any web server shrinks an upload.
  - Any database node reads Ana's inbox.
  - A router knows where each shard is.
  wrong: 2
  fix: The owner of Ana's shard reads it.
  decoys:
  - Any web server reads it from its disk.
  - The least busy database node reads it.
  replies:
  - piece: Any web server reads it from its disk.
    note: Web servers keep no data.
  - piece: The least busy database node reads it.
    note: Load does not decide this. Only one shard holds the inbox.
  reference_answer: A load balancer may pick any of several equals. Data of a shard is in one place, and routing has to
    find it.
  difficulty: 3
- key: shard-request-routing-transfer-1
  concept: shard-request-routing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A client's map says that shard 3 is on node 1. Since then it moved to node 2 and later to node 4. A node that
    gave a shard away answers only "moved to" the node it sent it to. How many requests does the client send to get its
    value?
  answer: 3
  tolerance: 0
  unit: requests
  reference_answer: Node 1 points to node 2, node 2 points to node 4, and node 4 answers. That is 3 requests. Then the
    client should reload the map.
  difficulty: 3
- key: live-shard-moves-distinguish-1
  concept: live-shard-moves
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A shard can get a new node by a planned live move, or by a failover after its node died. Records are copied
    asynchronously.
  text: While data is copied in a {{live move}}, the old node takes writes. At the end, writes are held until the target
    {{has every record}}. In a {{failover}}, records that were never sent {{may be lost}}.
  decoys:
  - has the snapshot
  - arrive later by themselves
  replies:
  - piece: has the snapshot
    gap: 2
    note: The writes made since the snapshot would be missing.
  - piece: arrive later by themselves
    gap: 4
    note: The node that had them is dead.
  - piece: failover
    gap: 1
    note: In a failover the old node no longer takes writes.
  reference_answer: A move has a healthy source, so it can wait until nothing is missing. A failover has to do without
    its source.
  difficulty: 3
- key: live-shard-moves-transfer-1
  concept: live-shard-moves
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: You move 90 GB to a new database while the old one stays in use. Copying the snapshot takes 900 seconds. Meanwhile
    2,000 changes arrive per second. The new side applies 10,000 per second, and the changes go on. How many seconds after
    the copy has it caught up?
  answer: 225
  tolerance: 0
  unit: seconds
  reference_answer: 900 × 2,000 = 1,800,000 changes wait. The gap shrinks by 10,000 - 2,000 = 8,000 per second, so it
    needs 225 seconds.
  difficulty: 3
---

## One more room {#rebalancing-shards}
<!-- locator: Idea 1 -->
<!-- concept: rebalancing-shards -->
<!-- level: beginner -->

A library has 3 rooms. The rule: divide the number of the book by 3. The remainder is the room. Book 7 stands in room 1, book 5 in room 2.

Now a fourth room opens. The new rule: divide by 4. Book 7 now belongs in room 3, and book 5 in room 1. Nearly every book has to be carried to another room, even between the old rooms. The library is closed for weeks.

There is a better way. Put the books on 12 numbered **shelves**. The shelf of a book never changes. Each room holds 4 shelves.

If a fourth room opens, carry one shelf from each old room into it. Now each room has 3 shelves. Only 3 of the 12 shelves have moved.

In a database, the shelves are **shards** and the rooms are **nodes**, which means machines. Carrying shelves is called **rebalancing**.

<!-- level: intermediate -->

The rooms and shelves in numbers. Take keys with the hashes 0 to 11.

**Rule 1: node = hash mod number of nodes.** From 3 nodes to 4:

- Hash 5: 5 mod 3 = 2, and 5 mod 4 = 1. It moves.
- Hash 8: from node 2 to node 0. It moves.
- Hash 14: 2 both times. It stays.

Of the 12 hashes, only 0, 1 and 2 stay. **9 of 12 move**, though the new node needs only 3 of 12.

**Rule 2: two steps.** The key gives the shard, and a list gives the node:

1. shard = hash mod 12. This never changes.
2. The list says: node 0 holds the shards 0, 3, 6 and 9, and so on.

For a fourth node, one shard leaves each old node. **3 of 12 move**, and all go to the new node. No less is possible if the nodes are to be equally full.

So choose many more shards than nodes, for example 1,000 for 10 nodes. An 11th node then takes over about 91 of them.

<!-- level: advanced -->

**Fixed number of shards.** Simple, but the number has to be chosen early. Too few shards leave nodes empty, and each shard too many costs memory. In Elasticsearch, the number of primary shards is set when an index is created. Another number needs another index. Redis Cluster has fixed the number at 16,384 slots.

**Shards that split.** With key ranges, a shard is cut when it gets too large. The number grows with the data. A new table begins with one shard on one node.

**Several ranges for each node.** In Cassandra, each node owns a number of ranges on a ring of hash values. A new node takes a part of the ranges from others. This is a form of *consistent hashing*. The word means that few keys move, not that copies agree.

**Not all nodes are equal.** A stronger machine can get more shards. And equal *numbers* of shards are not equal *load*, if one shard is hot.

**Where the picture breaks down:** a shelf is in one room at a time. A shard on the move is in two places for a while.


## Where is the shelf now? {#shard-request-routing}
<!-- locator: Idea 2 -->
<!-- concept: shard-request-routing -->
<!-- level: beginner -->

Shelves move between the rooms of the library. You want one book. How do you find it?

You know the number of the shelf, because the rule for that never changes. But in which room is the shelf today?

There are three ways:

- **Ask at the desk.** Somebody there has the current list and sends you to the right room.
- **Carry a list yourself.** Then you go straight to the room. But your list can be old.
- **Go into any room and ask.** Each room knows the list and tells you where to go.

What if your list is old? You stand in room 2, and the shelf is gone. That is not bad, if there is a sign: "Shelf 7 is now in room 4." You take one detour and correct your list.

It would be bad if room 2 still had an old copy of the shelf and said nothing.

<!-- level: intermediate -->

The list of shelves is the **map of shards**. A read of the key ALD takes two steps:

1. Compute: hash of ALD, then the shard, say 7.
2. Look up: shard 7 is on node 2, says the map in version 41.

Step 1 never changes. Step 2 can go out of date. Say shard 7 has moved to node 4, which is version 42. A client with version 41 asks node 2. Node 2 answers "not here, ask node 4". The client asks there, gets its value and loads the new map. The next request goes straight to node 4.

Who keeps the map?

- **A router** in front of the store. Programs know one address. MongoDB works like this.
- **The client.** No extra stop, but each program needs a library that understands the map.
- **Every node.** You can ask any of them. Cassandra passes the request on. Redis Cluster answers with the right address.

In every design, one rule protects the data: **a node refuses requests for a shard that it no longer owns.**

<!-- level: advanced -->

**Who decides what the true map is?** If two nodes both believe that they own shard 7, data is lost. So the decision needs a place on which all agree. MongoDB keeps the map on config servers, which are replicated. Others use a consensus service such as ZooKeeper. In Redis Cluster, the nodes spread the news among themselves, which is called **gossip**. For a time, they may then have different views.

**Two kinds of "not here".** Redis Cluster separates them. MOVED means that the slot has a new owner, so correct your map. ASK means that the slot is just moving, so ask over there this one time, and come back here next time. If a client treated both alike, it would send requests to a node that is not yet the owner.

**Questions without a key.** If the request does not name the partition key, no map helps. All shards are asked.

**A router can become the narrow place.** It keeps no data, so you can run several of them. But each one can have an old map, and so the check at the node is still needed.


## Open during the move {#live-shard-moves}
<!-- locator: Idea 3 -->
<!-- concept: live-shard-moves -->
<!-- level: beginner -->

The library moves a shelf to another building. It takes all day. The library stays open, and people borrow and return books. How do you do it?

1. In the morning, you copy the list of the shelf. You begin to build the same shelf in the new building.
2. During the day, each change is noted: "Book 12 came back. Book 40 was borrowed."
3. In the evening, you carry out all noted changes in the new building.
4. Now you close the old shelf for one minute. The last two changes are carried out.
5. The sign is changed: "Shelf 7 is in the new building." It opens.
6. Later, you clear away the old shelf.

The library was closed for one minute, not for a day.

Take care with step 4. If both shelves were open at once, some books would be returned here and others there. Nobody would have a correct list.

<!-- level: intermediate -->

The list in the morning is a snapshot, and the notes of the day are the log. Shard 7 moves from node 2 to node 4:

1. Node 2 makes a snapshot at position **300** and sends it. It goes on taking writes.
2. When the copy has arrived, the log is at **340**. Node 4 applies the 40 missing records.
3. Meanwhile 3 more have come. Node 2 **holds new writes** for a moment.
4. Node 4 applies the last 3. Both are at **343**.
5. The map is changed: shard 7 is on node 4. The next write gets position **344** there.
6. Node 2 refuses requests for shard 7 and later deletes its copy.

Steps 1 and 2 take long, but nobody notices. Steps 3 to 5 are short.

This is how a new follower is set up, plus a planned change of leader. So the danger is the same too: node 2 has to stop **before** node 4 begins. The size of a shard matters as well. 200 GB at 50 MB per second take 4,000 seconds, more than an hour.

<!-- level: advanced -->

**What systems do.** MongoDB copies a range of keys in this way: during the move the source goes on serving, then the target catches up, and the change of owner is recorded on the config servers. The old documents are deleted afterwards. In Vitess, a system for sharded MySQL, reads can be switched before writes, so that the new shards are tested first.

**Automatic or by hand?** A system that moves shards by itself is convenient. But if it takes a slow node for a dead one, it starts to copy data in the middle of an overload. The trouble spreads. Two usual safeguards are a limit on how much moves at once, and a person who confirms.

**Long transactions.** A transaction that is open on the old node has to end or be broken off before the change. A long one can delay the pause.

**Going back.** After the change, new writes are only on the new node. If you find a fault then, you cannot simply return to the old copy. So Vitess by default also sends changes back to the old side after the switch.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the parts on rebalancing and on request routing.
- [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/): slots, MOVED and ASK, and how a slot moves.
- [The balancer](https://www.mongodb.com/docs/manual/core/sharding-balancer-administration/) in MongoDB: the steps of a move.
- [Resharding](https://vitess.io/docs/user-guides/configuration-advanced/resharding/) in Vitess: a move with separate switches for reads and writes.
