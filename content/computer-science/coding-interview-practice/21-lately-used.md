---
slug: lately-used
title: Lately used
objectives:
- Take a node out of a chain and put it at the front, without walking along the chain
- Combine a chain and a dictionary to keep the last few things that were used
concepts:
- two-way-links
- map-into-a-list
exercises:
- key: two-way-links-recall-1
  concept: two-way-links
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In a chain with links in both directions, which link does a node have besides `next`, and what does this
    save you?
  typed: true
  text: It has a link to the node {{before}} it. So you can take it out without a {{walk}} along the chain.
  decoys:
  - copy
  - behind
  accept:
  - - Before
    - in front of
    - ahead of
    - previous to
  - - Walk
    - search
    - loop
    - scan
    - traversal
  reference_answer: Both neighbours are known at once, wherever the node stands.
  difficulty: 1
- key: two-way-links-recall-2
  concept: two-way-links
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: B stands between A and C in a chain with `next` and `prev`. Now B is taken out. Which two links change?
  typed: true
  text: The `next` of {{A}} leads to C, and the `prev` of {{C}} leads to A.
  decoys:
  - B
  - front
  accept:
  - - a
  - - c
  reference_answer: The links of B itself may stay as they are. Nobody comes to B any more.
  difficulty: 1
- key: two-way-links-apply-1
  concept: two-way-links
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chain has the nodes 1 to 500, with links to the next node only. You hold node 300 and must take it out.
    You start at node 1 and read node after node, until you find the one before 300. How many nodes do you read?
  answer: 299
  tolerance: 0
  unit: nodes
  reference_answer: Node 299 is the one that leads to 300. With a link `prev`, node 300 would tell you at once.
  difficulty: 2
- key: map-into-a-list-recall-1
  concept: map-into-a-list
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In a store of the files used last, what does the dictionary give you for a name?
  typed: true
  text: It gives you the {{node}} of this name in the {{chain}}, so no walk is needed.
  decoys:
  - date
  - number of uses
  accept:
  - - Node
    - place
    - link
  - - Chain
    - list
    - linked list
  reference_answer: The dictionary finds, and the chain keeps the order.
  difficulty: 1
- key: map-into-a-list-recall-2
  concept: map-into-a-list
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The store is full, and a new file comes. Which file leaves, and from where?
  typed: true
  text: The {{last}} node of the chain leaves. Its entry in the {{dictionary}} must go too.
  decoys:
  - first
  - newest
  accept:
  - - Last
    - oldest
    - final
    - least recently used
  - - Dictionary
    - dict
    - map
  reference_answer: If the entry stayed, the dictionary would lead to a node that is no longer in the chain.
  difficulty: 1
- key: map-into-a-list-apply-1
  concept: map-into-a-list
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A store has room for 3 files and is empty. You open: red, blue, green, blue, pink, red, gold. How many
    times is a file thrown out?'
  answer: 3
  tolerance: 0
  unit: times
  reference_answer: pink pushes out red. Then red pushes out green, and gold pushes out blue. blue lived longer
    because it was opened twice.
  difficulty: 2
- key: map-into-a-list-connect-1
  concept: map-into-a-list
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Ben builds the store with a dictionary, but his chain has only links to the next node. Which step becomes
    slow?
  options:
  - text: Opening a file again that stands in the middle
    correct: true
  - text: Finding out whether some file is in the store or not
    note: The dictionary still answers this in one look.
  - text: Putting a new file first when there is room
    note: The front is known, and only links at the front change.
  reference_answer: The dictionary gives the node at once. But to take it out, Ben must walk to the node before
    it.
  difficulty: 3
- key: two-way-links-do-1
  concept: two-way-links
  kind: check
  dimension: application
  format: blanks
  prompt: 'A chain of songs has links in both directions: rain <-> moon <-> fire <-> gold. Now moon is taken out.
    Complete the notes.'
  text: |-
    The `next` of rain leads to {{fire}}
    The `prev` of fire leads to {{rain}}
    So {{2}} links of other nodes change
  decoys:
  - gold
  - '4'
  replies:
  - piece: gold
    gap: 1
    note: fire stays in the chain. Which node came right after moon?
  - piece: gold
    gap: 2
    note: '`prev` leads towards the front. Which node came right before moon?'
  - piece: '4'
    gap: 3
    note: moon itself has two links as well, but they may stay. Nobody comes to moon any more.
  reference_answer: The two neighbours join hands. gold notices nothing.
  difficulty: 2
- key: two-way-links-do-2
  concept: two-way-links
  kind: check
  dimension: application
  format: choice
  prompt: A new node should go right behind the fixed node `front`. Its own two links are set already. `next` leads
    to the node after, `prev` to the node before. Ben writes `front.next = node` first, and after that `front.next.prev
    = node`. What goes wrong?
  options:
  - text: The old first file still has `front` as the one before it
    correct: true
  - text: The new node is not reached from the front
    note: The first line does exactly this. Look at the second line again.
  - text: The old first file is lost, because no link leads to it now
    note: The link `next` of the new node leads to it. This link was set before.
  reference_answer: After the first line, `front.next` is the new node itself. So the second line gives this node
    a link to itself, and not the old first file.
  difficulty: 2
- key: two-way-links-do-3
  concept: two-way-links
  kind: check
  dimension: application
  format: fix
  prompt: '`line.nodes` leads from each name to its node. Taking B out should give `A <-> C`. But `take_out(A <->
    B <-> C, ''B'')` gives `forwards A, C, backwards C, B, A`. Find the line and repair it.'
  code: true
  lines:
  - 'def take_out(line, name):'
  - '    if name in line.nodes:'
  - '        node = line.nodes[name]'
  - '        node.prev.next = node.next'
  - '        node.next.prev = node'
  - '    return line'
  wrong: 4
  fix: '        node.next.prev = node.prev'
  decoys:
  - '        node.next.prev = None'
  - '        node.prev = node.next'
  replies:
  - piece: '        node.next.prev = None'
    note: Then nobody stands before C. For `A <-> B <-> C`, without B, it reads `forwards A, C, backwards C`.
  - piece: '        node.prev = node.next'
    note: This changes B, and B is leaving. C still leads back to B. For `A <-> B <-> C`, without B, it reads `forwards
      A, C, backwards C, B, C, ...`.
  reference_answer: From the front, all looked well. Only the walk backwards shows the mistake.
  difficulty: 2
- key: two-way-links-solve-4
  concept: two-way-links
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: '`line.front` and `line.end` are fixed nodes, and they hold no file. `next` leads to the node after, `prev`
    to the node before. `drop_last(A <-> B <-> C)` returns `A <-> B`. An empty line stays empty. Complete the code.'
  code: true
  text: |-
    def drop_last(line):
        last = line.end.prev
        if last is not line.front:
            last.{{prev}}.next = {{line.end}}
            line.end.prev = {{last.prev}}
        return line
  decoys:
  - next
  - last
  replies:
  - piece: next
    gap: 1
    note: What comes after the last file is `line.end`. For `A <-> B`, the line then reads `forwards A, B, backwards
      A`.
  - piece: last
    gap: 3
    note: '`line.end` leads back to `last` already. For `A <-> B`, the line then reads `forwards A, backwards B,
      A`.'
  reference_answer: The node before the last one and `line.end` become neighbours. The fixed node saves a test for
    the end.
  difficulty: 2
- key: two-way-links-solve-5
  concept: two-way-links
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: In which jobs is a link to the next node enough, and which ones need a link in both directions?
  groups:
    The next node is enough:
    - Print all the names once, from first to last
    - Add and take only at the front, like a pile
    Both directions:
    - Close any of 50 open tabs, and you hold its node
    - Go one page forward or one page back
  replies:
  - piece: Print all the names once, from first to last
    note: You go in one direction and never turn back.
  - piece: Add and take only at the front, like a pile
    note: The node after the first one is all you need.
  - piece: Close any of 50 open tabs, and you hold its node
    note: You must know the tab before it, without a walk.
  - piece: Go one page forward or one page back
    note: Each page must know the one before it.
  reference_answer: The second link costs memory and care. Use it when a job needs the node before.
  difficulty: 3
- key: two-way-links-solve-6
  concept: two-way-links
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Eight scouts walk in a row through the dark. Each one knows only the name of the scout in front and the
    name of the scout behind. Kim walks in the middle and wants to go home. What must happen so that the row stays
    together?
  options:
  - text: Kim tells each neighbour the name of the other one
    correct: true
  - text: Kim tells the leader, and the leader tells all the others
    note: Only two scouts lose a neighbour. Why should all of them learn something?
  - text: Kim tells the scout behind the name of the scout in front
    note: Now the scout behind knows. But whom does the scout in front call?
  reference_answer: Two links change, one in each direction. The other scouts notice nothing.
  difficulty: 3
- key: map-into-a-list-do-1
  concept: map-into-a-list
  kind: check
  dimension: application
  format: order
  prompt: The store is a chain with a dictionary beside it. The file plan stands somewhere in the chain, and you
    open it again. Put the steps in order. One is left over.
  items:
  - Look up plan in the dictionary
  - Take the node of plan out of the chain
  - Put this node right behind the front
  decoys:
  - Walk along the chain until plan comes
  replies:
  - piece: Walk along the chain until plan comes
    note: This is the slow way. What leads you to the node in one look?
  - piece: Put this node right behind the front
    before: Take the node of plan out of the chain
    note: Then the old neighbours would still lead to this node, and the chain would run in a circle.
  reference_answer: One look and a few links. The length of the chain does not matter.
  difficulty: 2
- key: map-into-a-list-do-2
  concept: map-into-a-list
  kind: check
  dimension: application
  format: blanks
  prompt: A store has room for three files. You open A, then B, then C. After that you open A again, and then the
    new file D. Complete the notes.
  text: |-
    After A, B, C the oldest file is {{A}}
    When A is opened again, the oldest is {{B}}
    D comes in, so this oldest file leaves. Now the oldest is {{C}}
  decoys:
  - D
  replies:
  - piece: D
    gap: 3
    note: D was opened just now, so it stands at the front.
  - piece: C
    gap: 2
    note: C was opened after B. Which of the two waits longer?
  - piece: B
    gap: 3
    note: B has just left the store.
  reference_answer: At the end, the chain is D, A, C. Opening A again saved it.
  difficulty: 2
- key: map-into-a-list-do-3
  concept: map-into-a-list
  kind: check
  dimension: application
  format: fix
  prompt: '`line.end` is the fixed node after the last file, and `line.nodes` is the dictionary from names to nodes.
    After `push_out(A <-> B <-> C)`, the line should read `A <-> B`. Instead, it reads `A <-> B, dictionary: A,
    C`. Find the line and repair it.'
  code: true
  lines:
  - 'def push_out(line):'
  - '    oldest = line.end.prev'
  - '    if oldest is not line.front:'
  - '        oldest.prev.next = line.end'
  - '        line.end.prev = oldest.prev'
  - '        del line.nodes[line.end.prev.value]'
  - '    return line'
  wrong: 5
  fix: '        del line.nodes[oldest.value]'
  decoys:
  - '        del line.nodes[oldest.prev.value]'
  - '        line.nodes.clear()'
  replies:
  - piece: '        del line.nodes[oldest.prev.value]'
    note: 'This is the file before the oldest one, and it stays. For `A <-> B` the line reads `A, dictionary: B`.'
  - piece: '        line.nodes.clear()'
    note: 'Now nobody is found any more. For `A <-> B` the line reads `A, dictionary: empty`.'
  reference_answer: After the links have changed, `line.end.prev` is another file. The name `oldest` still means
    the right one.
  difficulty: 2
- key: map-into-a-list-solve-4
  concept: map-into-a-list
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: '`remove(line, name)` takes a file out of the chain and out of the dictionary. `add_first(line, name)`
    puts one in at the front. `line.end.prev` is the last node. With room for 3, `open_file(A <-> B <-> C, ''D'',
    3)` returns `D <-> A <-> B`. The store never holds more files than `room`. Complete the code.'
  code: true
  text: |-
    def open_file(line, name, room):
        if name in line.nodes:
            remove(line, {{name}})
        elif len(line.nodes) == {{room}}:
            remove(line, {{line.end.prev.value}})
        add_first(line, name)
        return line
  decoys:
  - line.front.next.value
  - room - 1
  replies:
  - piece: line.front.next.value
    gap: 3
    note: This is the newest file. For `A <-> B`, the file C and room for 2, it returns `C <-> B`.
  - piece: room - 1
    gap: 2
    note: Then one place always stays free. For `A`, the file B and room for 2, it returns `B`.
  - piece: line.end.prev.value
    gap: 1
    note: This throws out the last file, not the one that is opened. For `A <-> B`, the file A and room for 2, it
      returns `A <-> A`.
  reference_answer: A known file changes its place. An unknown one may push out the last.
  difficulty: 2
- key: map-into-a-list-solve-5
  concept: map-into-a-list
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A store has a dictionary and a chain. Which part answers the question at once?
  groups:
    The dictionary:
    - Is the file plan in the store?
    - Where is the node of the file notes?
    The chain:
    - Which file was opened longest ago?
    - Which files were opened last, in order?
  replies:
  - piece: Is the file plan in the store?
    note: One look by name. The chain would have to be read.
  - piece: Where is the node of the file notes?
    note: This is what the dictionary stores for each name.
  - piece: Which file was opened longest ago?
    note: It stands last. The dictionary would not tell you.
  - piece: Which files were opened last, in order?
    note: The chain keeps the newest first.
  reference_answer: Questions about a name go to the dictionary, and questions about the order go to the chain.
  difficulty: 3
- key: map-into-a-list-solve-6
  concept: map-into-a-list
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: '200 people wait for a flat, in the order in which they applied. People often call and say: "I am Ana
    Berg. Please take me off." The order of the others must stay. What do you keep, so that you never read the whole
    list?'
  options:
  - text: A chain of cards, and a register from name to card
    correct: true
  - text: A numbered list, and a register from name to number
    note: If number 5 leaves, all the later numbers are wrong, and so is the register.
  - text: Only a register from name to the day of applying
    note: You find Ana at once. But who is next? You would have to compare all the days.
  reference_answer: The chain keeps the order, and the register finds the card. A card with two links can leave
    without any change to the others.
  difficulty: 3
---

## Links in both directions {#two-way-links}
<!-- locator: Idea 1 -->
<!-- concept: two-way-links -->
<!-- level: beginner -->

A menu shows the files you opened last, the newest first: map, plan, notes. Now you open plan again. It must leave the middle and go to the front.

In code, each file is a **node**, and `next` is the link to the node after it. That is not enough: plan does not know who stands **before** it, and Sam would have to walk from the front.

So each node gets a second link, `prev`, to the node before it. Now two changes take plan out:

- The `next` of map leads to notes.
- The `prev` of notes leads to map.

It is like a row of people who hold hands: one steps out, and the neighbours join hands. But a node must store who is next.

<!-- level: intermediate -->

The files map, plan, notes stand in a chain, the newest first. Each node has `next`, the link to the node after it, and `prev`, the link to the node before it. So plan can leave, or a new node can come first, without a walk along the chain:

```python
def take_out(node):
    left = node.prev
    right = node.next
    left.next = right
    right.prev = left

def put_first(front, node):
    second = front.next
    node.prev = front
    node.next = second
    second.prev = node
    front.next = node
```

`front` is a fixed node before the first file, and `end` is one after the last. So `left` and `right` always exist.

People in a row who hold hands do the same: one steps out, and the neighbours join hands. But a node must store who is next to it.

<!-- level: advanced -->

**What the second link costs:** one more link to store in each node, and more links to keep right. Leaving changes 2 links. Joining sets 4.

**Why two fixed nodes?** Without them, the first and the last file have a missing neighbour. Then `take_out` needs a test for each end. With `front` and `end`, even an empty chain has two nodes, and there is no special case.

**A common mistake** is to change `next` and to forget `prev`. The chain looks right from the front, and wrong from the end. So check by hand in **both** directions.

**When one direction is enough:** you only add and take at the front, or you always come along the chain anyway and can remember the node before.


## Found fast, kept in order {#map-into-a-list}
<!-- locator: Idea 2 -->
<!-- concept: map-into-a-list -->
<!-- level: beginner -->

The menu has room for three files. Two questions come up all the time:

- **Where is plan?** A dictionary answers at once: it leads from each name to its **node** in the chain.
- **Which file was not opened for the longest time?** In the chain, it always stands last.

So Sam keeps both. A file that is opened again is found in the dictionary, taken out and put first. If a new file comes and the menu is full, the last one leaves: out of the chain **and** out of the dictionary.

It is like a pile of books by the bed: what you read goes on top. But in a pile you must search, and the dictionary knows the place.

<!-- level: intermediate -->

Room for three files. map, plan, notes stand in the chain, the newest first. **The chain keeps the order, and a dictionary leads from each name to its node.**

- **plan is opened again:** find its node in the dictionary, take it out, put it first.
- **todo is new, and there is no room:** the last file must go. Then put todo first and store its node.

```python
def push_out(nodes, end):
    oldest = end.prev
    take_out(oldest)
    del nodes[oldest.value]
```

`end` is the fixed node after the last file, and `prev` is the link to the node before it. No step walks along the chain, so each takes O(1) on average.

A pile of books by the bed works like this: what you read goes on top. But in a pile you must search.

<!-- level: advanced -->

This store is called an **LRU cache**: *least recently used* goes out first.

**Why does the node store its name?** You reach the oldest file from the end of the chain, not from the dictionary. To delete its entry, you need its key.

**Cost:** each step takes one look into the dictionary and changes a few links. That is O(1) on average, because the dictionary is quick only on average. The memory grows with the room.

**Python has it ready:** an `OrderedDict` can move an entry to an end (`move_to_end`) and take the oldest out (`popitem(last=False)`). In a round, ask if you may use it.

**Another rule:** throw out what is used *least often*. Then the order of opening is not enough. You also need counts.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Linked list](https://en.wikipedia.org/wiki/Linked_list), on Wikipedia: links in both directions, and fixed nodes at the ends.
- [Cache replacement policies](https://en.wikipedia.org/wiki/Cache_replacement_policies), on Wikipedia: "least recently used" and other rules for what to throw out.
- [collections.OrderedDict](https://docs.python.org/3/library/collections.html), in the Python documentation: a dictionary that can move an entry to either end.
- The lesson "Copies close by" in [System Design](/pathways/system-design) shows where such a store is used. "Straight to the slot" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) explains dictionaries.
