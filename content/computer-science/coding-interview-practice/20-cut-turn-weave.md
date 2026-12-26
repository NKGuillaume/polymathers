---
slug: cut-turn-weave
title: Cut, turn, weave
objectives:
- Bring the last nodes of a chain between the first ones, in three stages
- Turn a section in the middle of a chain without losing the rest
concepts:
- weaving-two-chains
- reversing-a-section
exercises:
- key: weaving-two-chains-recall-1
  concept: weaving-two-chains
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The chain 1 to 6 is to become 1, 6, 2, 5, 3, 4, only by changing links. What are the three stages?
  typed: true
  text: Cut the chain in the {{middle}}, {{turn}} the second part, then weave the two.
  decoys:
  - end
  - sort
  accept:
  - - Middle
    - centre
    - center
  - - Turn
    - reverse
    - flip
    - turn round
    - turn around
  reference_answer: Then one part gives 1, 2, 3, and the other gives 6, 5, 4.
  difficulty: 1
- key: weaving-two-chains-recall-2
  concept: weaving-two-chains
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Why is the second part turned before the weaving?
  typed: true
  text: Links lead only {{forward}}. After the turn, the {{last}} node of the old chain comes first in its part.
  decoys:
  - backward
  - middle
  accept:
  - - Forward
    - forwards
    - ahead
    - one way
    - in one direction
    - to the next node
  - - Last
    - final
  reference_answer: Otherwise you would have to walk to the end again for each node.
  difficulty: 1
- key: weaving-two-chains-apply-1
  concept: weaving-two-chains
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chain holds the values 1 to 100. You cut it in the middle, turn the second part and weave the two. The
    result begins 1, 100, 2, 99. Which value stands at the 50th place?
  answer: 76
  tolerance: 0
  reference_answer: 'The odd places hold 1, 2, 3 and so on. The even places hold 100, 99, 98 and so on. The 50th
    place is the 25th even one: 100 - 24 = 76.'
  difficulty: 2
- key: reversing-a-section-recall-1
  concept: reversing-a-section
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You want to turn places 3 to 5 of a chain. Which two nodes outside the section must you keep hold of?
  typed: true
  text: The node just {{before}} the section, and the node just {{after}} it.
  decoys:
  - first
  - inside
  accept:
  - - Before
    - in front of
    - ahead of
  - - After
    - behind
    - following
  reference_answer: The section must be joined to both of them again.
  difficulty: 1
- key: reversing-a-section-recall-2
  concept: reversing-a-section
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A section is turned. What happens to its old first node?
  typed: true
  text: It is now the {{last}} node of the section. So its link must lead to the node {{after}} the section.
  decoys:
  - largest
  - before
  accept:
  - - Last
    - final
  - - After
    - behind
    - following
  reference_answer: And the node before the section gets a link to the old last node.
  difficulty: 1
- key: reversing-a-section-apply-1
  concept: reversing-a-section
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chain holds the values 1 to 9. You turn places 3 to 7. Which value stands at place 4 after that?
  answer: 6
  tolerance: 0
  reference_answer: Places 3 to 7 now hold 7, 6, 5, 4, 3. Place 4 is the second of them.
  difficulty: 2
- key: reversing-a-section-connect-1
  concept: reversing-a-section
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A chain has 8 nodes. "Cut, turn, weave" has a middle stage. If you never made the cut, which turn of a
    section would do the same work?
  options:
  - text: Turn places 5 to 8, with nothing after them
    correct: true
  - text: Turn places 4 to 8, so that both parts share node 4
    note: Node 4 belongs to the first part. That part is 1, 2, 3, 4.
  - text: Turn places 1 to 8, because all nodes move
    note: Then the first part would be turned too, and the photo would begin with 8.
  reference_answer: The second part is a section that reaches the end. The link after it is `None`.
  difficulty: 3
- key: weaving-two-chains-do-1
  concept: weaving-two-chains
  kind: check
  dimension: application
  format: blanks
  prompt: The chain 1 -> 2 -> 3 -> 4 -> 5 -> 6 goes through the three stages. Complete the notes.
  text: |-
    Cut: 1 -> 2 -> 3 and 4 -> 5 -> 6
    Turn: the second part now begins with {{6}}
    Weave: after 1 and 6 comes {{2}}, and then {{5}}
    At the very end stands {{4}}
  decoys:
  - '3'
  - '1'
  replies:
  - piece: '3'
    gap: 4
    note: 3 is the last of its part, but the other part still has a turn after it.
  - piece: '3'
    gap: 2
    note: The first part goes on in its old order. Which node comes after 1?
  - piece: '4'
    gap: 1
    note: This is where the second part began *before* the turn.
  reference_answer: The result is 1, 6, 2, 5, 3, 4. With an even number of nodes, both parts are equally long.
  difficulty: 2
- key: weaving-two-chains-do-2
  concept: weaving-two-chains
  kind: check
  dimension: application
  format: order
  prompt: '`weave` lets two chains take turns. `a` has as many nodes as `b`, or one more. `next` is the link to
    the following node. `weave(1 -> 2 -> 3 -> None, 5 -> 4 -> None)` returns `1 -> 5 -> 2 -> 4 -> 3 -> None`. Put
    the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def weave(a, b):'
  - '    first = a'
  - '    while b is not None:'
  - '        rest = a.next'
  - '        a.next = b'
  - '        a, b = b, rest'
  - '    return first'
  decoys:
  - '        a, b = rest, b'
  - '    return a'
  replies:
  - piece: '        a, b = rest, b'
    note: '`a` must be the end of the woven part, and that is the node from `b`. For `1 -> 2 -> None` and `3 ->
      None` this stops with an `AttributeError`.'
  - piece: '    return a'
    note: At the end, `a` is the last node. For `1 -> 2 -> None` and `3 -> None` this returns `2 -> None`.
  reference_answer: Save the rest, set the link, change roles. Without `rest`, the first chain is lost at the first
    link.
  difficulty: 2
- key: weaving-two-chains-do-3
  concept: weaving-two-chains
  kind: check
  dimension: application
  format: choice
  prompt: Ben forgets the cut. The chain is 1 -> 2 -> 3 -> 4. He turns 3 -> 4 into 4 -> 3, but node 2 still has
    its old link to 3. What does he say in his test by hand?
  options:
  - text: '"I have 4, 3 and 1, 2, 3, so node 3 is in both."'
    correct: true
  - text: '"I have 4, 3 and 1, 2, so all four nodes are there."'
    note: Follow the link of node 2. Who has changed it?
  - text: '"I have 4, 3 and 1, 2, 3, 4, so the first is as before."'
    note: Node 3 is the end of the turned part now. Its link leads to `None`.
  reference_answer: The last node of the first part needs the link `None`, or the two chains share a node.
  difficulty: 2
- key: weaving-two-chains-solve-4
  concept: weaving-two-chains
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Here either of the two chains may be the longer one, and its rest stays at the end. `weave(1 -> None,
    7 -> 8 -> 9 -> None)` must return `1 -> 7 -> 8 -> 9 -> None`, but it returns `1 -> 7 -> None`. Find the line
    and repair it.
  code: true
  lines:
  - 'def weave(a, b):'
  - '    first = a or b'
  - '    while a and b:'
  - '        rest_a, rest_b = a.next, b.next'
  - '        a.next = b'
  - '        b.next = rest_a'
  - '        a, b = rest_a, rest_b'
  - '    return first'
  wrong: 5
  fix: '        b.next = rest_a or rest_b'
  decoys:
  - '        b.next = rest_b'
  - '        b.next = a'
  replies:
  - piece: '        b.next = rest_b'
    note: This leaves the first chain and does not come back. For `1 -> 2 -> None` and `7 -> None` it returns `1
      -> 7 -> None`.
  - piece: '        b.next = a'
    note: The node `a` already leads to `b`, so this makes a circle. For `1 -> None` and `7 -> None` it returns
      `1 -> 7 -> back to 1`.
  reference_answer: If the first chain has no more nodes, the link must lead to the rest of the second one.
  difficulty: 2
- key: weaving-two-chains-solve-5
  concept: weaving-two-chains
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Two chains become one. When do they simply take turns, and when must you compare the values?
  groups:
    Take turns:
    - Two teams enter the hall, one player from each at a time
    - Questions and answers, stored apart, become one text
    Compare the values:
    - Two price lists, each sorted, become one sorted list
    - The calendars of two people become one day in order
  replies:
  - piece: Two teams enter the hall, one player from each at a time
    note: The next one always comes from the other team, whatever the names are.
  - piece: Questions and answers, stored apart, become one text
    note: After each question comes its answer. Nothing is compared.
  - piece: Two price lists, each sorted, become one sorted list
    note: Two low prices in a row can come from the same list.
  - piece: The calendars of two people become one day in order
    note: One person can have three meetings before the other has one.
  reference_answer: Weaving looks only at whose turn it is. Merging sorted lists looks at the values.
  difficulty: 3
- key: weaving-two-chains-solve-6
  concept: weaving-two-chains
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Does a chain read the same from both ends, like 3, 8, 8, 3? You want to find out without a copy. Which
    stages of "cut, turn, weave" help?
  options:
  - text: Cut and turn. Then walk along both parts and compare
    correct: true
  - text: Only cut. Then walk along both parts and compare
    note: For 3, 8, 8, 3 this compares 3 with 8. The first node must meet the *last* one.
  - text: Only turn. Then compare the turned chain with the old one
    note: The links of the old chain are gone after the turn. There is nothing left to compare with.
  reference_answer: After the turn, the last node comes first in its part. So both walks go inwards from the two
    ends.
  difficulty: 3
- key: reversing-a-section-do-1
  concept: reversing-a-section
  kind: check
  dimension: application
  format: blanks
  prompt: In the chain A -> B -> C -> D -> E -> F, places 3 to 5 are to be turned. The result is A, B, E, D, C,
    F. Which links are there at the end?
  text: |-
    B gets a link to {{E}}
    E gets a link to {{D}}
    D gets a link to {{C}}
    C gets a link to {{F}}
  decoys:
  - B
  - A
  replies:
  - piece: C
    gap: 1
    note: This is the old link of B. Which node comes first in the turned section?
  - piece: B
    gap: 4
    note: B stands before the section. Where must the chain go on after it?
  - piece: F
    gap: 1
    note: Then the whole section would be lost.
  reference_answer: Two links turn round inside the section, and two links join its ends to B and F.
  difficulty: 2
- key: reversing-a-section-do-2
  concept: reversing-a-section
  kind: check
  dimension: application
  format: blanks
  prompt: '`turn(head, first, last)` turns the places `first` to `last`, counted from 1. `next` is the link to the
    following node. `turn(1 -> 2 -> 3 -> 4 -> 5 -> None, 2, 4)` returns `1 -> 4 -> 3 -> 2 -> 5 -> None`. Complete
    the code.'
  code: true
  text: |-
    def turn(head, first, last):
        if head is None:
            return None
        stand_in = Node(0, head)
        left = stand_in
        for _ in range(first - 1):
            left = left.next
        before, here = None, left.next
        for _ in range(last - first + 1):
            rest = here.next
            here.next = {{before}}
            before, here = here, rest
        left.next.next = {{here}}
        left.next = before
        return {{stand_in.next}}
  decoys:
  - head
  - rest.next
  replies:
  - piece: head
    gap: 3
    note: If the section begins at place 1, `head` is no longer first. For `1 -> 2 -> None` and the places 1 to
      2, this returns `1 -> None`.
  - piece: rest.next
    gap: 2
    note: This skips the node after the section. For `1 -> 2 -> 3 -> None` and the places 1 to 2, it returns `2
      -> 1 -> None`.
  reference_answer: Inside, each link turns round. Then the old first node leads to the node after the section,
    and `left` to the new first one.
  difficulty: 2
- key: reversing-a-section-do-3
  concept: reversing-a-section
  kind: check
  dimension: application
  format: choice
  prompt: 'The section 2, 3, 4 of the chain 1 to 5 is turned: 4 -> 3 -> 2. Node 1 still has its old link to 2, and
    `left` is node 1. Ben first writes `left.next = before`, and `before` is 4. Then he writes `left.next.next =
    here`, and `here` is 5. What is the chain now?'
  options:
  - text: 1 -> 4 -> 5
    correct: true
  - text: 1 -> 4 -> 3 -> 2 -> 5
    note: This is the goal. But after the first line, which node is `left.next`?
  - text: 1 -> 2 -> 5
    note: Then node 1 would still have its old link. Ben has changed it already.
  reference_answer: '`left.next` is now node 4, so node 4 gets the link to 5. Nothing leads to 3 and 2 any more.'
  difficulty: 2
- key: reversing-a-section-solve-4
  concept: reversing-a-section
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'Another way: again and again, take the node after `end` and put it first in the section. The chain begins
    with a fixed node 0, and the section begins after it. `lift(0 -> 1 -> 2 -> 3 -> 4 -> None, 2)` must return `0
    -> 3 -> 2 -> 1 -> 4 -> None`, but it returns `0 -> 3 -> 1 -> 4 -> None`. Find the line and repair it.'
  code: true
  lines:
  - 'def lift(left, times):'
  - '    end = left.next'
  - '    for _ in range(times):'
  - '        moved = end.next'
  - '        end.next = moved.next'
  - '        moved.next = end'
  - '        left.next = moved'
  - '    return left'
  wrong: 5
  fix: '        moved.next = left.next'
  decoys:
  - '        moved.next = left'
  - '        moved.next = end.next'
  replies:
  - piece: '        moved.next = left'
    note: This leads back to the node before the section. For `0 -> 1 -> 2 -> None` and one time, it returns `0
      -> 2 -> back to 0`.
  - piece: '        moved.next = end.next'
    note: This leads past the whole section. For `0 -> 1 -> 2 -> None` and one time, it returns `0 -> 2 -> None`.
  reference_answer: The first time, `end` and `left.next` are the same node. From the second time on, the section
    begins with another one.
  difficulty: 2
- key: reversing-a-section-solve-5
  concept: reversing-a-section
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A chain has 6 nodes, and a section is turned. In which cases does the chain begin with another node after
    that?
  groups:
    Another first node:
    - Places 1 to 3 are turned
    - Places 1 to 6 are turned
    The same first node:
    - Places 2 to 6 are turned
    - Places 1 to 1 are turned
  replies:
  - piece: Places 1 to 3 are turned
    note: The section begins at the first node. Now node 3 stands there.
  - piece: Places 1 to 6 are turned
    note: The whole chain is the section, so the last node comes first.
  - piece: Places 2 to 6 are turned
    note: Place 1 lies outside the section, so nothing happens to it.
  - piece: Places 1 to 1 are turned
    note: A section with one node looks the same after the turn.
  reference_answer: If the first node can change, a stand-in before it saves you a special case.
  difficulty: 3
- key: reversing-a-section-solve-6
  concept: reversing-a-section
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: Ten different books stand in a row on a shelf. You take out books 4 to 8 as one block, turn the block
    round and put it back. At how many spots do two books now touch that did not touch before?
  answer: 2
  tolerance: 0
  unit: spots
  reference_answer: Inside the block, the same books touch as before. Only at its two ends are there new neighbours.
  difficulty: 3
---

## Two chains take turns {#weaving-two-chains}
<!-- locator: Idea 1 -->
<!-- concept: weaving-two-chains -->
<!-- level: beginner -->

Five people line up for a photo. Each one knows only who comes next: 1 -> 2 -> 3 -> 4 -> 5. Mia wants the order 1, 5, 2, 4, 3.

In code, each person is a **node**, and `next` is the link to the node that comes after it. Nobody can walk backwards. So Sam works in three stages:

- **Cut** in the middle: 1 -> 2 -> 3 and 4 -> 5.
- **Turn** the second part: 5 -> 4.
- **Weave**: the two chains take turns: 1, 5, 2, 4, 3.

No node is copied. Only links change.

It is like a zip that joins two rows. But a zip needs equal rows. Here one chain may be longer.

<!-- level: intermediate -->

1 -> 2 -> 3 -> 4 -> 5 is to become 1, 5, 2, 4, 3. Each node holds a `value` and `next`, the link to the node after it. No link leads backwards, so work in three stages:

- **Cut** in the middle: 1 -> 2 -> 3 and 4 -> 5.
- **Turn** the second part: 5 -> 4.
- **Weave** the two:

```python
def weave(a, b):
    if a is None:
        return b
    first = a
    while b is not None:
        rest = a.next
        a.next = b
        a, b = b, rest
    return first
```

**The chains take turns: each node gets a link to the next free node of the other chain.** After each link, `a` and `b` change roles: `a` is the end of the woven part, and `b` is the chain whose turn it is.

A zip works like this, tooth by tooth. But a zip needs equal rows, and here one may be longer.

<!-- level: advanced -->

**Why turn first?** The new order needs 5, then 4. Links lead only forward, so you would walk to the end for each of them: about n squared steps. With one turn, all three stages together take about n steps, and no memory that grows.

**The cut is a change too.** The last node of the first part must get `next = None`. If you forget it, 3 still leads to 4, and the woven chain can run in a circle.

**One chain is longer.** When one chain is used up, the last link already leads to the rest of the other.

In a round, name the stages first: "Cut, turn, weave." Then write one small function for each. Code Patterns has the first two.


## A turn in the middle {#reversing-a-section}
<!-- locator: Idea 2 -->
<!-- concept: reversing-a-section -->
<!-- level: beginner -->

Now only a part of the line turns round: 1 -> 2 -> 3 -> 4 -> 5 becomes 1 -> 4 -> 3 -> 2 -> 5. `next` is the link to the node that comes after.

Sam first looks at the two neighbours of the section 2, 3, 4. Node 1 stands **before** it, and 5 comes **after** it.

Inside, Sam turns the links as usual: 4 -> 3 -> 2. Then Sam joins the two ends:

- 2 is now the last one in the section. It gets a link to **5**.
- 1 gets a link to **4**, the new first one.

It is like turning three carriages in a train. But a node without a link to it is gone for good.

<!-- level: intermediate -->

Turn places 2 to 4: 1 -> 2 -> 3 -> 4 -> 5 becomes 1 -> 4 -> 3 -> 2 -> 5. Here `left` is the node just before the section, and `count` is its length. `next` is the link to the following node:

```python
def turn_after(left, count):
    before, here = None, left.next
    for _ in range(count):
        rest = here.next
        here.next = before
        before, here = here, rest
    left.next.next = here
    left.next = before
```

**Turn the links inside, then join both ends to the neighbours.** After the loop, `before` is 4, the new first node, and `here` is 5, the node after the section. `left.next` is still 2, now the last node of the section. So 2 gets the link to 5, and then 1 gets the link to 4.

Three carriages can be turned like this in the middle of a train. But a node without a link to it is lost for good.

<!-- level: advanced -->

**The last two lines cannot change places.** `left.next` is the only way to node 2. If 1 is linked to 4 first, `left.next.next` is the link of 4 and no longer that of 2. Then 3 and 2 are lost.

**The section begins at place 1.** Then there is no node before it. Put a stand-in in front, `Node(0, head)`, and use it as `left`. At the end, return `stand_in.next`, because the first node may have changed.

**Test the borders:** one node, and the whole chain. If the section reaches the end, `here` is `None` after the loop, and that is the right link for the last node.

**Cost:** each node is visited at most once, so O(n), and no memory that grows.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Linked list](https://en.wikipedia.org/wiki/Linked_list), on Wikipedia: chains with links in one or both directions, and fixed nodes at the ends.
- The lessons "Turn the arrows", "Two runners" and "A first link for free" in [Code Patterns](/pathways/code-patterns): turning a whole chain, finding its middle, and a stand-in for the first node.
