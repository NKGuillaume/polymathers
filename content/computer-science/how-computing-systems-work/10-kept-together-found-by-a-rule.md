---
slug: kept-together-found-by-a-rule
title: Kept together, found by a rule
objectives:
- Decide what should lie side by side by what is used at the same time
- Work out a place from a key, for a slot or a server
- Explain why a new server can make most keys move
concepts:
- stored-together
- place-from-the-key
exercises:
- key: stored-together-do-1
  concept: stored-together
  kind: check
  dimension: comprehension
  format: choice
  prompt: A phone shows 300 contacts by name. Each name is stored with a photo of 1 MB. The list needs 10 seconds
    to appear. Which change helps most?
  options:
  - text: Sort the contacts by name
    note: They come in a better order, but all the photos are still read.
  - text: Store the photos in a place of their own
    correct: true
  - text: Store the phone number next to the name too
    note: This makes each entry a little larger. The photos are still read.
  reference_answer: Then all 300 names lie side by side and are read at once. A photo is read only when somebody
    opens a contact.
  difficulty: 1
- key: stored-together-do-2
  concept: stored-together
  kind: check
  dimension: application
  format: blanks
  prompt: 100 sensors send their readings in turn, 60 each per day. A block holds 20 readings. A page shows one
    sensor for one day.
  text: 'Stored sensor by sensor, the 60 readings fill {{3}} blocks.


    Stored in order of time, no block holds two readings of the same sensor, so the page needs {{60}} blocks.


    That is {{20}} times as many reads.'
  decoys:
  - '100'
  - '6'
  replies:
  - piece: '100'
    gap: 2
    note: 100 is the number of sensors. How many readings does the page show, if each lies in another block?
  - piece: '6'
    gap: 1
    note: 60 readings, 20 in each block.
  - piece: '60'
    gap: 3
    note: Compare 60 reads with 3 reads.
  - piece: '20'
    gap: 1
    note: 20 readings fit into one block. How many blocks do 60 readings fill?
  reference_answer: In order of time, a block holds readings of 20 different sensors, and the page can use only
    one of them.
  difficulty: 2
- key: stored-together-do-3
  concept: stored-together
  kind: check
  dimension: application
  format: sort
  prompt: Should these two things be stored side by side, or in different places?
  groups:
    Side by side:
    - An order and its lines, always shown at once
    - A song title and its artist, both in the list
    In different places:
    - A film title in a list, and the film itself
    - A user name, and a letter that is opened once
  replies:
  - piece: An order and its lines, always shown at once
    note: Whoever reads one of them needs the other too.
  - piece: A song title and its artist, both in the list
    note: The list needs both for every song.
  - piece: A film title in a list, and the film itself
    note: The list would drag along thousands of megabytes.
  - piece: A user name, and a letter that is opened once
    note: The name is read all the time, and the letter hardly ever.
  reference_answer: Ask if both are read at the same moment.
  difficulty: 2
- key: place-from-the-key-do-1
  concept: place-from-the-key
  kind: check
  dimension: comprehension
  format: numeric
  prompt: 'A shop has 6 servers, numbered 0 to 5. The rule is: customer number divided by 6, and the remainder is
    the server. Which server has customer 45?'
  answer: 3
  reference_answer: 6 fits 7 times into 45, and that makes 42. The remainder is 3.
  difficulty: 1
  tolerance: 0
- key: place-from-the-key-do-2
  concept: place-from-the-key
  kind: check
  dimension: application
  format: blanks
  prompt: The place is the remainder after a division by the number of places. The number of places goes from 4
    to 5.
  text: 'Key 33: first place {{1}}, then place {{3}}.


    Key 41: place 1 both times, so it {{stays}}.'
  decoys:
  - '8'
  - moves
  replies:
  - piece: '8'
    gap: 1
    note: 4 fits 8 times into 33. What is left over?
  - piece: '8'
    gap: 2
    note: There are only 5 places now, from 0 to 4. Divide by 5 and take what is left.
  - piece: moves
    gap: 3
    note: Its old place and its new place have the same number.
  reference_answer: 33 = 8 x 4 + 1 and 33 = 6 x 5 + 3. 41 = 10 x 4 + 1 and 41 = 8 x 5 + 1.
  difficulty: 2
- key: place-from-the-key-do-3
  concept: place-from-the-key
  kind: check
  dimension: application
  format: fix
  prompt: The function counts how many keys have to move if the number of places goes from `old` to `new`. But `moved([12,
    21, 27, 38], 4, 5)` returns `4`, and the right answer is 3. In Python, `%` gives the remainder of a division,
    and `//` says how often the number fits. Find the wrong line and repair it.
  lines:
  - 'def moved(keys, old, new):'
  - '    count = 0'
  - '    for key in keys:'
  - '        if key % old != key // new:'
  - '            count = count + 1'
  - '    return count'
  wrong: 3
  fix: '        if key % old != key % new:'
  decoys:
  - '        if key % old == key % new:'
  - '        if old != new:'
  replies:
  - piece: '        if key % old == key % new:'
    note: 'This counts the keys that stay: `moved([12, 21, 27, 38], 4, 5)` returns `1`.'
  - piece: '        if old != new:'
    note: This does not look at the key at all. `moved([12, 21, 27, 38], 4, 4)` is right, but `moved([12, 21, 27,
      38], 4, 5)` returns `4`.
  code: true
  reference_answer: The place is the remainder, in the old and in the new rule. So `%` belongs on both sides.
  difficulty: 3
- key: stored-together-recall-1
  concept: stored-together
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: Store {{together}} what is {{used}} at the same time.
  decoys:
  - twice
  - written
  replies:
  - piece: twice
    gap: 1
    note: Storing something twice can help, but it is not the rule. Where should things lie?
  - piece: written
    gap: 2
    note: Being written at the same time does not help the reader.
  typed: true
  accept:
  - - Together
    - TOGETHER
    - side by side
    - Side by side
    - close together
    - Close together
    - next to each other
    - Next to each other
    - in one place
    - In one place
    - in the same place
    - In the same place
    - near
    - Near
    - NEAR
    - close
    - Close
    - CLOSE
    - nearby
    - Nearby
    - NEARBY
  - - Used
    - USED
    - needed
    - Needed
    - NEEDED
    - read
    - Read
    - READ
    - use
    - Use
    - USE
  reference_answer: What lies side by side comes with a single read.
  difficulty: 1
- key: stored-together-recall-2
  concept: stored-together
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: A disk does not hand over single values. It always reads a whole {{block}}, so the neighbours come along.
  decoys:
  - file
  replies:
  - piece: file
    gap: 1
    note: A file can be very large. The disk reads it in smaller pieces of a fixed size.
  typed: true
  accept:
  - - Block
    - BLOCK
    - blocks
    - Blocks
    - BLOCKS
    - page
    - Page
    - PAGE
    - sector
    - Sector
    - SECTOR
    - chunk
    - Chunk
    - CHUNK
  reference_answer: This is why it matters what lies next to what.
  difficulty: 1
- key: stored-together-apply-1
  concept: stored-together
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A page needs one order with its customer and 6 order lines: 8 entries. Today, each entry lies in another
    block, and the blocks are read one after the other. One read takes 100 microseconds. How many microseconds are
    saved if all 8 lie in one block?'
  answer: 700
  reference_answer: 8 reads take 800 microseconds, and one read takes 100.
  difficulty: 2
  tolerance: 0
- key: stored-together-apply-2
  concept: stored-together
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A shop stores 10 million orders, each with 50 fields side by side. This is good for the order page. Each
    night, a report adds up the field `price` of all orders, and it takes hours. What helps the report most?
  options:
  - text: A copy in which all prices lie side by side
    correct: true
  - text: All the orders of one customer side by side
    note: The report would still read 50 fields for each order.
  - text: A larger screen for the result of the report
    note: The time goes into reading, not into showing.
  reference_answer: The report uses one field of 50. In the copy, a block is full of prices, and nothing is read
    in vain. The copy has to be kept up to date.
  difficulty: 3
- key: stored-together-distinguish-1
  concept: stored-together
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Two ways to read faster: a copy close by makes the way shorter, and storing together makes fewer trips.
    Sort the cases.'
  groups:
    A copy close by:
    - The browser keeps a logo on your laptop
    - A second server in Brazil for readers there
    Stored together:
    - All the lines of an order lie in one block
    - All names in one file, without the photos
  replies:
  - piece: The browser keeps a logo on your laptop
    note: The logo no longer comes from far away.
  - piece: A second server in Brazil for readers there
    note: The same data, on a shorter way.
  - piece: All the lines of an order lie in one block
    note: One read in place of many.
  - piece: All names in one file, without the photos
    note: One read brings many names.
  reference_answer: The first changes how far the reader has to go. The second changes how often.
  difficulty: 3
- key: stored-together-transfer-1
  concept: stored-together
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: In an emergency, a hospital team needs 12 things quickly. They lie in 12 cupboards, each of them neatly
    sorted by kind. What helps most?
  options:
  - text: One trolley on which all 12 things lie ready
    correct: true
  - text: Larger labels on each of the 12 cupboards
    note: The team still has to go to 12 places.
  - text: All the cupboards in the order of the alphabet
    note: This helps to find one cupboard. There are still 12 ways to go.
  reference_answer: The things are used at the same moment, so they belong in one place. The cupboards stay as they
    are for other work.
  difficulty: 3
- key: place-from-the-key-recall-1
  concept: place-from-the-key
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: A rule works out the {{place}} from the {{key}}, so nobody has to search.
  decoys:
  - price
  - time
  replies:
  - piece: price
    gap: 1
    note: The rule is there to find something. What do you need to know for that?
  - piece: time
    gap: 2
    note: The time changes. The rule needs something that always belongs to the same entry.
  typed: true
  accept:
  - - Place
    - PLACE
    - slot
    - Slot
    - SLOT
    - position
    - Position
    - POSITION
    - location
    - Location
    - LOCATION
    - shelf
    - Shelf
    - SHELF
    - server
    - Server
    - SERVER
    - address
    - Address
    - ADDRESS
    - places
    - Places
    - PLACES
    - spot
    - Spot
    - SPOT
  - - Key
    - KEY
    - keys
    - Keys
    - KEYS
    - number
    - Number
    - NUMBER
    - name
    - Name
    - NAME
    - id
    - Id
    - ID
  reference_answer: The rule and the key are enough. No list of places is needed.
  difficulty: 1
- key: place-from-the-key-recall-2
  concept: place-from-the-key
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The place of each key is the remainder after a division by the number of servers. Type the missing word.
  text: If a server is added, most keys have to {{move}}.
  decoys:
  - wait
  replies:
  - piece: wait
    gap: 1
    note: What happens to a key if the rule now gives another place?
  typed: true
  accept:
  - - Move
    - MOVE
    - be moved
    - Be moved
    - moved
    - Moved
    - MOVED
    - change place
    - Change place
    - change places
    - Change places
    - change their place
    - Change their place
    - change server
    - Change server
    - change servers
    - Change servers
    - change
    - Change
    - CHANGE
    - relocate
    - Relocate
    - RELOCATE
    - be relocated
    - Be relocated
    - moving
    - Moving
    - MOVING
  reference_answer: The rule divides by another number now, so most remainders change.
  difficulty: 1
- key: place-from-the-key-apply-1
  concept: place-from-the-key
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The keys 0 to 11 lie in 2 places. The rule is the remainder after a division by the number of places.
    Now there are 3 places. How many of the 12 keys have to move?
  answer: 8
  reference_answer: Only the keys 0, 1, 6 and 7 have the same remainder both times. The other 8 move. Only 4 would
    have to move to fill the new place evenly.
  difficulty: 3
  tolerance: 0
- key: place-from-the-key-apply-2
  concept: place-from-the-key
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A team keeps quick copies of its data on 10 cache servers. The server is the remainder of the key divided
    by 10. On Monday, an eleventh server comes, and the rule now divides by 11. Within minutes, the database behind
    the cache is overloaded. Why?
  options:
  - text: The eleventh server is slower than the ten old ones.
    note: It gets only one key in eleven. That cannot overload the database.
  - text: Most keys now lead to a server that does not have them.
    correct: true
  - text: Eleven servers send more questions than ten would.
    note: The number of questions from the users is the same as before.
  reference_answer: About 10 of 11 keys get a new place. The copies are still there, but on the wrong server. So
    nearly every read goes to the database.
  difficulty: 3
- key: place-from-the-key-distinguish-1
  concept: place-from-the-key
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A place can come from a rule, or it can be looked up in a list. Sort the statements.
  groups:
    Rule:
    - Nobody has to store where each thing lies
    - A new number of places moves most things
    List:
    - One single thing can be moved to any place
    - Each new thing needs a new line
  replies:
  - piece: Nobody has to store where each thing lies
    note: The place is worked out again each time.
  - piece: A new number of places moves most things
    note: The number of places is a part of the rule.
  - piece: One single thing can be moved to any place
    note: You only change its line in the list.
  - piece: Each new thing needs a new line
    note: The list has to be kept up to date.
  reference_answer: 'A rule needs no memory, but it is stiff. A list is flexible, but somebody has to keep it. Large
    systems use both: a rule for the group, and a short list for the groups.'
  difficulty: 3
- key: place-from-the-key-transfer-1
  concept: place-from-the-key
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A school has 3 buses. A pupil takes the bus with the remainder of the pupil number divided by 3. In May,
    a fourth bus comes, and the school divides by 4. Now most pupils have another bus, and many are lost. What would
    have been better from the start?
  options:
  - text: Use the birthday of the pupil in place of the number.
    note: The division by the number of buses is still there, so most would change too.
  - text: Tell the parents about the new rule a week earlier.
    note: Fewer pupils would get lost, but as many would have to change.
  - text: Make 24 fixed groups, and list which bus takes which group.
    correct: true
  reference_answer: The group of a pupil never changes. For the fourth bus, only 6 of the 24 groups move, and nobody
    else.
  difficulty: 4
- key: place-from-the-key-connect-1
  concept: place-from-the-key
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: Orders lie on 4 servers. The rule divides a number by 4, and the remainder is the server. Customer 10
    has the orders 101, 102, 103 and 104. A page shows all four orders.
  text: 'If the rule uses the order number, the page has to ask {{4}} servers.


    If the rule uses the customer number, all four orders lie on server {{2}}, and the page asks {{1}} server.'
  decoys:
  - '10'
  - '3'
  replies:
  - piece: '10'
    gap: 2
    note: 10 is the number of the customer. Divide it by 4 and take what is left.
  - piece: '3'
    gap: 1
    note: The remainders are 1, 2, 3 and 0. Server 0 counts too.
  - piece: '3'
    gap: 2
    note: 10 = 2 x 4 + 2. What is left?
  - piece: '4'
    gap: 3
    note: All four orders have the same customer number.
  reference_answer: The remainders of 101 to 104 are 1, 2, 3 and 0. The remainder of 10 is 2. The rule decides what
    lies together, so give it the key that belongs to the most frequent question.
  difficulty: 4
---

## One bag for lunch {#stored-together}
<!-- locator: Idea 1 -->
<!-- concept: stored-together -->
<!-- level: beginner -->

A phone lists the names of 300 recipes. But each name is stored next to a large photo. So the phone reads all the photos too, and the list is slow.

A disk does not hand over single words. It reads a whole **block**, and the neighbours come along.

**What lies together is read together. So store together what is used together.** Here, put all the names in one place and the photos in another.

You pack a lunch bag in this way: sandwich, drink and napkin go into one bag, because you need them at the same time.

The picture stops here: a sandwich can lie in only one bag. Data can be stored twice, but then each change is made twice as well.

<!-- level: intermediate -->

A page shows the last 8 orders of Ana. A disk does not hand over single orders. It reads a whole **block**, and here a block holds 10 orders.

- Stored in order of time, her orders lie between those of other people, in 8 blocks: 8 reads.
- Stored by customer, they lie side by side: one read, or two if they cross an edge.

**What lies together is read together. So store together what is used together.**

But then "all orders of today" lie all over the disk.

A lunch bag is packed in this way: sandwich, drink and napkin together. But a sandwich can lie in only one bag. Data can be stored twice, and then each change is made twice.

<!-- level: advanced -->

**At every size.** A processor reads lines of 64 bytes or so, and a disk reads blocks of some thousand bytes. A database on many machines keeps the orders of one customer on one machine.

**Rows or columns?** An order page needs all fields of one order. A yearly report needs one field of all orders, such as the price. Some databases are built for the first, others for the second.

**What grows.** If a whole chat is stored in one piece, it is one day too large to read for a single line.

**Where the picture breaks down:** you see what is in a bag. A program pays for the whole block, used or not.

The idea returns in **Designing Data-Intensive Applications**, with [tables and documents](concept:relational-and-document-models).


## The shelf is in the number {#place-from-the-key}
<!-- locator: Idea 2 -->
<!-- concept: place-from-the-key -->
<!-- level: beginner -->

A parcel shop has 10 shelves, 0 to 9. A parcel goes to the shelf with the last digit of its number. Parcel 4,817 lies on shelf 7.

**A rule works out the place from the key. But if the number of places changes, most things have to move.**

A program uses the remainder of a division. With 4 servers, customer 27 belongs to server 3, because 27 divided by 4 leaves 3. With 5 servers, it leaves 2.

Two steps are better: the rule leads to one of 100 fixed groups, and a list says which server has which group. A new server takes over a few groups.

The picture stops here: a clerk may look on the next shelf too. A program says "not found".

<!-- level: intermediate -->

A shop has 4 servers. A customer number divided by 4 leaves a remainder, in Python `key % 4`. This is the server. Then a fifth server comes.

| key | of 4 | of 5 | result |
|---|---|---|---|
| 12 | 0 | 2 | moves |
| 21 | 1 | 1 | stays |
| 27 | 3 | 2 | moves |

**A rule works out the place from the key. But if the number of places changes, most things have to move.** Of the keys 0 to 19, 16 move.

Two steps are better: the rule leads to one of 100 fixed groups, and a list says which server has which group. A new server takes over a few groups.

A parcel shop can use the last digit as the shelf. A clerk also looks on the next shelf. A program says "not found".

<!-- level: advanced -->

**Small and large.** A Python dictionary works out a slot from the key. When it gets too full, it takes a larger table and places every entry again. In one memory, this is quick. Between servers, it is not.

**Neighbours are torn apart.** The keys 20 and 21 land in different places. This is good for an even load and bad for ranges.

**Choose the key well.** With the order number in the rule, the orders of one customer lie on all servers. With the *customer* number, they lie on one.

**Where the picture breaks down:** the last digits of parcel numbers are spread evenly. Real keys may not be, so programs first mix them with a hash function.

The idea returns in **Designing Data-Intensive Applications**, with [moving shards](concept:rebalancing-shards).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[Designing Data-Intensive Applications](/pathways/data-intensive-applications) goes on from here: whole records or split tables, many machines, and how to move data between them. [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) shows the same rule inside a dictionary, and what happens if two keys get the same slot.

- [How are dictionaries implemented?](https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented-in-cpython) in the Python documentation: from a key to a slot.
- [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/): fixed groups, called slots, and a list of who has which.
