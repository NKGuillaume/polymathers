---
slug: a-first-link-for-free
title: A first link for free
objectives:
- Use a dummy head when the first node may change
- Find a place counted from the end with two pointers and a fixed gap
- Remove a node by changing one link, and know when to move on
concepts:
- dummy-head-node
- fixed-gap-pointers
- rewiring-past-a-node
exercises:
- key: dummy-head-node-do-1-reason
  concept: dummy-head-node
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A garland has three paper rings, and all three are torn. You have hung a wire ring above the first one.
    For each torn ring you use the same move: hook the ring above it past the torn one. What do you have at the end?'
  options:
  - text: One paper ring that cannot be removed
    note: Each paper ring has a ring above it, even the last one that is left. Which ring is that?
  - text: An error, because the top ring has gone
    note: The top paper ring is no special case any more. The wire ring is above it.
  - text: The wire ring with nothing on it
    correct: true
  reference_answer: What hangs on the wire ring is the result, and here it is the empty garland. No extra rule was
    needed.
  difficulty: 1
- key: dummy-head-node-do-2-reason
  concept: dummy-head-node
  kind: check
  dimension: application
  format: blanks
  prompt: All 9s should be removed from 9 -> 2 -> 9 -> None. `here` starts at a dummy node in front of the chain.
    In each round, the next node is either removed, or `here` moves on to it. The loop ends when there is no next
    node. Finish the trace.
  text: |-
    Round 1: the next node is a 9 and goes. The dummy now points to node {{2}}
    Round 2: this node stays, and here moves on to it.
    Round 3: the last 9 goes. The link of node 2 is now {{None}}
    Number of nodes in the result: {{1}}
  decoys:
  - '9'
  - '3'
  replies:
  - piece: '9'
    gap: 1
    note: That is the node that has just been removed. Which one came behind it?
  - piece: '3'
    gap: 3
    note: The chain had three nodes at the start. The two 9s are gone.
  - piece: '2'
    gap: 2
    note: Node 2 would point to itself. What comes behind the last 9?
  reference_answer: 'The first and the last node were removed with the same line of code. The result is `dummy.next`:
    2 -> None.'
  difficulty: 2
- key: dummy-head-node-do-3-rebuild
  concept: dummy-head-node
  kind: check
  dimension: application
  format: order
  prompt: |-
    The values of a chain never fall. Insert a new node with `value` so that this stays true, and return the first node. `Node(value, next)` makes a new node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Examples: `insert(3 -> 5 -> 8 -> None, 6)` returns `3 -> 5 -> 6 -> 8 -> None`, and `insert(3 -> 5 -> 8 -> None, 1)` returns `1 -> 3 -> 5 -> 8 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def insert(head, value):
        dummy = Node(0, head)
        here = dummy
  - |2-
        while here.next is not None and here.next.value < value:
            here = here.next
  - '    here.next = Node(value, here.next)'
  - '    return dummy.next'
  decoys:
  - '    return head'
  - '    here = Node(value, here.next)'
  replies:
  - piece: '    return head'
    note: '`head` is still the old first node, and the new one lies in front of it. `insert(3 -> 5 -> None, 1)` returns
      `3 -> 5 -> None`.'
  - piece: '    here = Node(value, here.next)'
    note: This moves only the name `here`. No node of the chain points to the new one. `insert(3 -> 5 -> None, 4)`
      returns `3 -> 5 -> None`.
  - piece: '    here.next = Node(value, here.next)'
    before: |2-
          while here.next is not None and here.next.value < value:
              here = here.next
    note: The new node is put in before the right place has been looked for. `insert(3 -> 5 -> None, 4)` returns `4
      -> 3 -> 5 -> None`.
  reference_answer: If the new value is the smallest one, `here` stays at the dummy, and the new node becomes the
    first one.
  difficulty: 3
- key: dummy-head-node-do-4-recognise
  concept: dummy-head-node
  kind: check
  dimension: application
  format: sort
  prompt: A dummy node in front of a chain saves you a special case for the first node. In which tasks does it help?
  groups:
    A dummy helps:
    - Remove all nodes that hold a 0
    - Insert a value into a sorted chain
    - Remove a node counted from the end
    No dummy needed:
    - Count the nodes of a chain
    - Add 1 to the value of every node
  replies:
  - piece: Remove all nodes that hold a 0
    note: The first node may hold a 0. Then the chain begins with another node.
  - piece: Insert a value into a sorted chain
    note: The new value may be the smallest one. Then its node becomes the first.
  - piece: Remove a node counted from the end
    note: In a chain of 4 nodes, the fourth from the end is the first node.
  - piece: Count the nodes of a chain
    note: Counting changes no link. The first node stays the first.
  - piece: Add 1 to the value of every node
    note: Only values change here. All links stay as they are.
  reference_answer: 'The question is always the same: can another node become the first one?'
  difficulty: 2
- key: fixed-gap-pointers-do-1-reason
  concept: fixed-gap-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: A garland has 7 paper rings, numbered from the top. Above ring 1 hangs a wire ring. One hand holds the wire
    ring, and the other goes 3 rings ahead, to ring 3. Then both move down together until the lower hand holds ring
    7. Which ring does the upper hand hold?
  options:
  - text: Ring 4
    correct: true
  - text: Ring 5
    note: That is the third ring from the bottom. The upper hand is meant to stop one ring above it.
  - text: Ring 3
    note: The lower hand moves from ring 3 to ring 7. How many moves are that for the upper hand, too?
  reference_answer: Four common moves lead the upper hand from the wire ring to ring 4. Below it is ring 5, the third
    from the bottom.
  difficulty: 1
- key: fixed-gap-pointers-do-2-reason
  concept: fixed-gap-pointers
  kind: check
  dimension: application
  format: blanks
  prompt: The second node from the end should be removed from 3 -> 6 -> 7 -> 9 -> 12 -> None. `front` and `back` start
    at a dummy node in front of the 3. First, `front` takes two steps alone. Then both move together until `front`
    is at the last node. Finish the trace.
  text: |-
    After its two steps, front is at node {{6}}
    When front is at the last node, back is at node {{7}}
    The node behind back is removed. It holds the value {{9}}
    Now the node of back points to node {{12}}
  decoys:
  - '3'
  replies:
  - piece: '3'
    gap: 1
    note: The first step goes from the dummy to the 3. `front` takes two.
  - piece: '9'
    gap: 2
    note: That is the node to remove. `back` must stop one node before it.
  - piece: '7'
    gap: 4
    note: That would be a node that points to itself. Which node comes behind the one that was removed?
  reference_answer: 'From 6 to 12 there are three steps. `back` takes three steps too: from the dummy to 3, 6 and
    7.'
  difficulty: 2
- key: fixed-gap-pointers-do-3-rebuild
  concept: fixed-gap-pointers
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the **value** of a node counted from the end. For `n` = 1 that is the last value. The chain has at least `n` nodes, and `n` is at least 1. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `value_from_end(3 -> 5 -> 8 -> 9 -> None, 2)` returns `8`.
  code: true
  text: |-
    def value_from_end(head, n):
        front = back = head
        for _ in range({{n}}):
            front = front.next
        while {{front is not None}}:
            front = front.next
            back = {{back.next}}
        return back.value
  decoys:
  - front.next is not None
  - n + 1
  - front.next
  replies:
  - piece: front.next is not None
    gap: 2
    note: This stops one step earlier, as you would need it for removing a node. `value_from_end(3 -> 5 -> 8 -> None,
      2)` returns `3`.
  - piece: n + 1
    gap: 1
    note: Now the distance is one too large. `value_from_end(3 -> 5 -> 8 -> None, 2)` returns `3`.
  - piece: front.next
    gap: 3
    note: '`back` must keep its distance and take only one step. Here it runs past the end with `front`. `value_from_end(3
      -> 5 -> 8 -> None, 2)` stops with an `AttributeError`.'
  reference_answer: Here `back` should stop at the wanted node itself and not before it. So `front` runs on until
    it has gone past the end.
  difficulty: 3
- key: fixed-gap-pointers-do-4-reason
  concept: fixed-gap-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: To remove the fifth node from the end, a program first runs `front = front.next` five times. `front` starts
    at a dummy node in front of the chain. By mistake, somebody calls it with a chain of only three nodes. What happens?
  options:
  - text: The first node is removed
    note: '`front` would have to be at a real node for that. Where is it after four steps?'
  - text: The program stops with an error
    correct: true
  - text: The chain comes back unchanged
    note: Nothing in the program tests the length. Follow `front` step by step.
  reference_answer: Three steps lead to the last node, and the fourth one to None. The fifth step reads None.next,
    and that is an `AttributeError`.
  difficulty: 2
- key: rewiring-past-a-node-do-1-reason
  concept: rewiring-past-a-node
  kind: check
  dimension: comprehension
  format: choice
  prompt: A garland has the rings 1 to 6 from top to bottom. This time two rings in a row are torn, ring 4 and ring
    5. You want to take out both with a single move. Which ring do you open, and which ring do you hook it into?
  options:
  - text: Open ring 4 and hook it into ring 6
    note: Then ring 4 still hangs in ring 3, although it is torn.
  - text: Open ring 3 and hook it into ring 6
    correct: true
  - text: Open ring 3 and hook it into ring 5
    note: Then only ring 4 is out. Ring 5 is torn as well.
  reference_answer: The last good ring before the gap gets a new link to the first good ring behind it. It does not
    matter how many rings lie between them.
  difficulty: 1
- key: rewiring-past-a-node-do-2-reason
  concept: rewiring-past-a-node
  kind: check
  dimension: application
  format: blanks
  prompt: The chain is 50 -> 80 -> 10 -> 20 -> None, and `here` stands at node 80. Then the line `here.next = here.next.next`
    runs. Finish the sentences.
  text: |-
    Before the line runs, here.next is node {{10}}
    Before the line runs, here.next.next is node {{20}}
    After the line, a walk from node 50 passes this many nodes, with node 50: {{3}}
    Number of links that the line has changed: {{1}}
  decoys:
  - '80'
  - '4'
  - '2'
  replies:
  - piece: '80'
    gap: 1
    note: '`here` itself is at node 80. `here.next` is one step further.'
  - piece: '4'
    gap: 3
    note: There were four nodes before the line ran. One of them is no longer on the way.
  - piece: '2'
    gap: 4
    note: The removed node keeps its link. Which nodes have a new one?
  reference_answer: Only the link of node 80 is new. Node 10 still points to node 20, but no node points to node 10.
  difficulty: 2
- key: rewiring-past-a-node-do-3-rebuild
  concept: rewiring-past-a-node
  kind: check
  dimension: application
  format: order
  prompt: |-
    The values of a chain never fall, so equal values stand side by side. Keep only one node of each value. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `one_of_each(2 -> 2 -> 5 -> 5 -> 5 -> None)` returns `2 -> 5 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def one_of_each(head):
        here = head
  - '    while here is not None and here.next is not None:'
  - |2-
            if here.next.value == here.value:
                here.next = here.next.next
  - |2-
            else:
                here = here.next
  - '    return head'
  decoys:
  - '        here = here.next'
  - '    return here'
  replies:
  - piece: '        here = here.next'
    note: This moves on even after a removal, so the next node is never compared with the one before it. `one_of_each(2
      -> 2 -> 2 -> None)` returns `2 -> 2 -> None`.
  - piece: '    return here'
    note: '`here` has walked to the last node. `one_of_each(2 -> 5 -> None)` returns `5 -> None`.'
  reference_answer: '`here` is a node that stays. As long as the next one is equal, it goes. Only a different value
    lets `here` move on.'
  difficulty: 3
- key: rewiring-past-a-node-do-4-reason
  concept: rewiring-past-a-node
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'The values of a chain never fall. A function removes repeats and keeps the first node of each value. A
    colleague says: "You have forgotten the dummy head." Are they right?'
  options:
  - text: No, the first node always stays
    correct: true
  - text: Yes, the first node may be a repeat
    note: A repeat has an equal node before it. Which node comes before the first one?
  - text: Yes, every removal needs a dummy
    note: A removal needs the node before it. For which nodes is there none?
  reference_answer: A dummy is worth its line only if the head can change. Here the first node is always the first
    of its value.
  difficulty: 3
- key: dummy-head-node-recall-1-reason
  concept: dummy-head-node
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a dummy head do for a program that removes nodes from a chain?
  options:
  - text: It stores how many nodes the chain has
    note: The value of a dummy is never read. Its link is what counts.
  - text: It marks the place where the chain ends
    note: The end is marked by None. The dummy is at the other side.
  - text: It gives the first node a node before it
    correct: true
  reference_answer: A node is removed by changing the link of the node before it. With a dummy, this node always exists.
  difficulty: 1
- key: dummy-head-node-recall-2-reason
  concept: dummy-head-node
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A function works with `dummy = Node(0, head)` and removes some nodes. What should it return?
  options:
  - text: '`dummy.next`'
    correct: true
  - text: '`head`'
    note: '`head` still stands for the old first node. What if this one has been removed?'
  - text: '`dummy`'
    note: Then the result begins with a 0 that nobody has put into the chain.
  reference_answer: The link of the dummy always leads to the first node of the result. If nothing is left, it is
    None.
  difficulty: 1
- key: dummy-head-node-solve-1-rebuild
  concept: dummy-head-node
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should keep only the nodes with an odd value. `only_odd(2 -> 3 -> 4 -> 5 -> None)` should
    return `3 -> 5 -> None`, but returns `2 -> 3 -> 5 -> None`. Find the line to fix. `Node(0, head)` makes a node
    with the value 0 in front of the chain. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`,
    and the empty chain is `None`.
  code: true
  lines:
  - 'def only_odd(head):'
  - |2-
        dummy = Node(0, head)
        here = dummy
  - '    while here.next is not None:'
  - |2-
            if here.next.value % 2 == 0:
                here.next = here.next.next
  - |2-
            else:
                here = here.next
  - '    return head'
  wrong: 5
  fix: '    return dummy.next'
  decoys:
  - '    return dummy'
  - '    return here'
  replies:
  - piece: '    return dummy'
    note: The dummy itself does not belong to the result. `only_odd(3 -> 4 -> None)` returns `0 -> 3 -> None`.
  - piece: '    return here'
    note: '`here` has walked to the last node that stays. `only_odd(3 -> 5 -> None)` returns `5 -> None`.'
  reference_answer: The 2 has been removed, but `head` still stands for it, and it still points into the chain.
  difficulty: 2
- key: dummy-head-node-solve-2-transfer
  concept: dummy-head-node
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Somebody lets a friend in. Put a new node with `value` directly before the first node that holds `friend`. If nobody holds `friend`, the chain stays as it is. Use a dummy with the value 0. `Node(value, next)` makes a new node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `let_in(3 -> 5 -> 8 -> None, 5, 9)` returns `3 -> 9 -> 5 -> 8 -> None`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - Node(0, next=head)
    - Node(value=0, next=head)
    - (Node(0, head))
  - - friend != here.next.value
    - not here.next.value == friend
    - (here.next.value != friend)
    - not friend == here.next.value
  - - Node(value, next=here.next)
    - Node(value=value, next=here.next)
    - (Node(value, here.next))
  text: |-
    def let_in(head, friend, value):
        dummy = {{Node(0, head)}}
        here = dummy
        while here.next is not None and {{here.next.value != friend}}:
            here = here.next
        if here.next is not None:
            here.next = {{Node(value, here.next)}}
        return dummy.next
  decoys:
  - Node(0)
  - here.value != friend
  - Node(value)
  replies:
  - piece: Node(0)
    gap: 1
    note: This dummy has no link to the chain, so there is nothing to walk through. `let_in(3 -> 5 -> None, 5, 9)`
      returns `None`.
  - piece: here.value != friend
    gap: 2
    note: Now `here` stops at `friend` itself, and the new node comes behind it. `let_in(3 -> 5 -> None, 3, 9)` returns
      `3 -> 9 -> 5 -> None`.
  - piece: Node(value)
    gap: 3
    note: The new node has no link, so the rest of the chain is cut off. `let_in(3 -> 5 -> None, 3, 9)` returns `9
      -> None`.
  reference_answer: '`here` stops one node before `friend`. The new node takes over the old link, and `here` points
    to the new node.'
  difficulty: 4
- key: dummy-head-node-solve-3-recognise
  concept: dummy-head-node
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: guests with a cancelled booking are taken out of a waiting line, which is a chain. Task B: a new
    guest with a high rank is put into a chain that is sorted by rank. What do the two tasks share, so that a dummy
    head helps in both?'
  options:
  - text: Every node must be visited to the very end
    note: In task B you can stop as soon as you have found the place. Think about the start of the chain.
  - text: The number of nodes stays the same
    note: In task A it falls, and in task B it rises by one.
  - text: Another node may become the first one
    correct: true
  reference_answer: The first guest may cancel, and the new guest may have the highest rank. In both cases the head
    changes, and the dummy takes care of it.
  difficulty: 2
- key: fixed-gap-pointers-recall-1-reason
  concept: fixed-gap-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a program use two pointers with a fixed gap to find the third node from the end of a chain?
  options:
  - text: One of them walks from the end back to the start
    note: The links lead forward only. Both pointers walk in the same direction.
  - text: The end is unknown until one of them gets there
    correct: true
  - text: One of them runs at twice the speed of the other
    note: That would find the middle. Here both take one step at a time.
  reference_answer: When the front pointer finds the end, the other one is a known number of nodes behind it.
  difficulty: 1
- key: fixed-gap-pointers-recall-2-reason
  concept: fixed-gap-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two pointers walk through a chain with a fixed gap. The front one stops at the end. What must the back one
    hold if you want to **remove** a node?
  options:
  - text: The node that goes
    note: From this node you cannot change the link that leads to it.
  - text: The node behind the one that goes
    note: This one stays, but the link that must change lies before both of them.
  - text: The node before the one that goes
    correct: true
  reference_answer: A removal changes the link of the node before it. To read a value, the back pointer would stop
    at the node itself.
  difficulty: 1
- key: fixed-gap-pointers-solve-1-rebuild
  concept: fixed-gap-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    The last `k` wagons of a train are taken off and coupled to the front, in the same order. Return the new first node. `k` is at least 1 and smaller than the number of nodes. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `last_to_front(1 -> 2 -> 3 -> 4 -> 5 -> None, 2)` returns `4 -> 5 -> 1 -> 2 -> 3 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def last_to_front(head, k):
        front = back = head
        for _ in range(k):
            front = front.next
  - |2-
        while front.next is not None:
            front = front.next
            back = back.next
  - |2-
        new_head = back.next
        back.next = None
        front.next = head
  - '    return new_head'
  decoys:
  - |2-
        back.next = None
        new_head = back.next
        front.next = head
  - |2-
        while front is not None:
            front = front.next
            back = back.next
  replies:
  - piece: |2-
          back.next = None
          new_head = back.next
          front.next = head
    note: The link is cut before it has been saved. `last_to_front(3 -> 5 -> 8 -> None, 1)` returns `None`.
  - piece: |2-
          while front is not None:
              front = front.next
              back = back.next
    note: Now `front` ends at None, but the last wagon is needed for the new link. `last_to_front(3 -> 5 -> 8 -> None,
      1)` stops with an `AttributeError`.
  reference_answer: '`back` stops at the last wagon that stays behind. Save its link, cut there, and join the old
    end to the old start.'
  difficulty: 4
- key: fixed-gap-pointers-solve-2-rebuild
  concept: fixed-gap-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the chain of the last `n` nodes. `last_part(6 -> 7 -> 8 -> 9 -> None, 2)` should
    return `8 -> 9 -> None`, but returns `7 -> 8 -> 9 -> None`. Find the line to fix. The chain has at least `n` nodes.
    Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.
  code: true
  lines:
  - 'def last_part(head, n):'
  - '    front = back = head'
  - |2-
        for _ in range(n):
            front = front.next
  - '    while front.next is not None:'
  - |2-
            front = front.next
            back = back.next
  - '    return back'
  wrong: 3
  fix: '    while front is not None:'
  decoys:
  - '    while back is not None:'
  - '    while front is not None and front.next is not None:'
  replies:
  - piece: '    while back is not None:'
    note: '`front` is always further on, so it falls off the end first. `last_part(7 -> 8 -> 9 -> None, 2)` stops
      with an `AttributeError`.'
  - piece: '    while front is not None and front.next is not None:'
    note: The test for None is new, but the loop still stops at the last node. `last_part(7 -> 8 -> 9 -> None, 2)`
      returns `7 -> 8 -> 9 -> None`.
  reference_answer: The result starts at the node of `back` itself. So `front` has to run past the end, one step more
    than for a removal.
  difficulty: 3
- key: fixed-gap-pointers-solve-3-reason
  concept: fixed-gap-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chain has 40 nodes. The seventh node from the end should be removed. `front` and `back` both start at
    a dummy node in front of the chain. `front` takes 7 steps alone, then both move together until `front` is at the
    last node. How many steps does `back` take?
  answer: 33
  tolerance: 0
  unit: steps
  reference_answer: '`front` needs 40 steps from the dummy to the last node. 7 of them it takes alone, so 33 are common
    steps. `back` is at node 33, and node 34 is the seventh from the end.'
  difficulty: 3
- key: rewiring-past-a-node-recall-1-reason
  concept: rewiring-past-a-node
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a chain with links in one direction, you want to remove a node. Which link must change?
  options:
  - text: The link of the node before it
    correct: true
  - text: The link of the node itself
    note: You may change it, but the chain would still lead to this node.
  - text: The link of the node behind it
    note: This link leads further on. The way to the removed node comes from the other side.
  reference_answer: Only one link leads to the node. If this link leads past it, the node no longer belongs to the
    chain.
  difficulty: 1
- key: rewiring-past-a-node-recall-2-reason
  concept: rewiring-past-a-node
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A loop goes through a chain and removes nodes. Why must it not move on in the same round in which it has
    removed a node?
  options:
  - text: The removed node could still be needed
    note: It is out of the chain. Which node lies behind `here` now?
  - text: The new next node has not been tested yet
    correct: true
  - text: The link needs a round to take effect
    note: An assignment takes effect at once. The next line already sees the new link.
  reference_answer: If two nodes in a row have to go, moving on would jump onto the second one, and it would stay.
  difficulty: 2
- key: rewiring-past-a-node-solve-1-rebuild
  concept: rewiring-past-a-node
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Items that are sold out have the number 0 and should leave the chain. `in_stock(4 -> 0 -> 0 -> 5 -> None)`
    should return `4 -> 5 -> None`, but returns `4 -> 0 -> 5 -> None`. Find the line to fix. `Node(1, head)` makes
    a node with the value 1 in front of the chain. Each node has a `value` and a `next`. We write a chain as `3 ->
    5 -> None`, and the empty chain is `None`.
  code: true
  lines:
  - 'def in_stock(head):'
  - |2-
        dummy = Node(1, head)
        here = dummy
  - '    while here is not None and here.next is not None:'
  - |2-
            if here.next.value == 0:
                here.next = here.next.next
  - '        here = here.next'
  - '    return dummy.next'
  wrong: 4
  fix: |2-
            else:
                here = here.next
  decoys:
  - |2-
            else:
                here = dummy
  - |2-
            else:
                here.next = here.next.next
  replies:
  - piece: |2-
              else:
                  here = dummy
    note: This never gets past the first item that stays. For `in_stock(3 -> 0 -> None)` the loop `never ends`.
  - piece: |2-
              else:
                  here.next = here.next.next
    note: Now items that are in stock leave the chain too. `in_stock(3 -> 0 -> None)` returns `None`.
  reference_answer: Either remove or move on. After a removal, the new next node still has to be tested.
  difficulty: 3
- key: rewiring-past-a-node-solve-2-transfer
  concept: rewiring-past-a-node
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A hall has a line of chairs, and every second one is taken away. Remove the nodes 2, 4, 6 and so on. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `thin_out(1 -> 2 -> 3 -> 4 -> 5 -> None)` returns `1 -> 3 -> 5 -> None`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - (here.next.next)
  - - (here.next)
  - - (head)
  text: |-
    def thin_out(head):
        here = head
        while here is not None and here.next is not None:
            here.next = {{here.next.next}}
            here = {{here.next}}
        return {{head}}
  decoys:
  - here.next.next.next
  - here
  replies:
  - piece: here.next.next.next
    gap: 1
    note: This removes two nodes at once. `thin_out(1 -> 2 -> 3 -> 4 -> None)` returns `1 -> 4 -> None`.
  - piece: here.next.next
    gap: 2
    note: The old next node is already out. Two steps now jump over a node that should be the next `here`. `thin_out(1
      -> 2 -> 3 -> 4 -> None)` returns `1 -> 3 -> 4 -> None`.
  - piece: here
    gap: 3
    note: '`here` has walked to the end. `thin_out(1 -> 2 -> 3 -> None)` returns `3 -> None`.'
  reference_answer: After the removal, `here.next` is already the next node that stays. This time one step in the
    same round is right, because the place decides and not the value.
  difficulty: 3
- key: rewiring-past-a-node-solve-3-reason
  concept: rewiring-past-a-node
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer says: "I remove a node with `node = node.next`, where `node` stands for the one that must go.
    It is short, and it works." What does this line really do?'
  options:
  - text: It removes the node, but only if it is the last one
    note: For the last node, `node` becomes None. Does the node before it notice anything?
  - text: It moves a name and leaves the chain as it was
    correct: true
  - text: It removes the node and also everything behind it
    note: No link is overwritten here. A walk from the head finds all nodes.
  reference_answer: Only an assignment to a `.next` changes the chain. The node before the one that goes needs a new
    link.
  difficulty: 2
- key: rewiring-past-a-node-connect-1-reason
  concept: rewiring-past-a-node
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You go once through 100,000 items and take out 40,000 of them. In a chain you hook past each one. In a Python
    list you call `del` for each one. Why does the list take so much longer?
  options:
  - text: Each `del` moves all items behind it
    correct: true
  - text: Each `del` searches the item from the start
    note: With `del numbers[i]` the place is known. What happens to the items after it?
  - text: Each `del` makes a copy of the whole list
    note: The list stays the same object. Its later items get a new place.
  reference_answer: 'A removal costs O(n) in the list and O(1) in the chain, once you are there. In a list, use a
    reader and a writer instead: then one pass of O(n) is enough.'
  difficulty: 3
- key: fixed-gap-pointers-connect-1-recognise
  concept: fixed-gap-pointers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You know three ways in which two pointers can walk in the same direction. In which task do both take one
    step at a time and always keep the same distance?
  options:
  - text: Find the middle of a chain without counting its nodes
    note: For the middle, the distance has to grow. One pointer runs twice as fast.
  - text: Move all zeros of a list to its end, in place
    note: There one pointer reads every item, and the other moves only when something is kept.
  - text: Show the item 10 places before the end of a chain
    correct: true
  reference_answer: The number 10 is the distance. For the middle, the speeds differ. For the zeros, the distance
    grows with each item that is not kept.
  difficulty: 3
- key: dummy-head-node-distinguish-1
  concept: dummy-head-node
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A function should remove every 7. It has no dummy: it starts with `here = head`, looks only at `here.next`,
    and returns `head`. Removing and moving on are right. For which chain is the result wrong?'
  options:
  - text: 7 -> 4 -> None
    correct: true
  - text: 4 -> 7 -> None
    note: The 7 has a node before it, the 4. So it is removed.
  - text: 4 -> 7 -> 7 -> None
    note: Both 7s stand behind the 4, and `here` stays at the 4 while it removes them.
  - text: 4 -> 5 -> 7 -> None
    note: The last node has a node before it, so it is removed like any other.
  reference_answer: Only the first node is never looked at, because no node stands before it. A dummy node gives
    it one.
  difficulty: 3
- key: fixed-gap-pointers-distinguish-1
  concept: fixed-gap-pointers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A chain has the nodes 1 to 12. In both methods, two pointers start at node 1. Method A: `front` takes
    3 steps alone, then both take one step at a time until `front` is at node 12. Method B: one takes one step and
    the other two, while the fast one and its next node exist.'
  text: 'Method A ends with the back one at node {{9}}

    Method B ends with the slow one at node {{7}}

    In method A the two stay {{3}} links apart'
  decoys:
  - '6'
  - '10'
  replies:
  - piece: '6'
    gap: 2
    note: The slow one starts at node 1, not at node 0. It makes 6 moves.
  - piece: '10'
    gap: 1
    note: Then `front` would be at node 13. The back one stays 3 links behind node 12.
  - piece: '6'
    gap: 3
    note: Six links is what lies between the start and the slow pointer. In method A the distance was set at the
      start.
  reference_answer: A fixed gap finds a place counted from the end. Two speeds find a place counted as a share of
    the length.
  difficulty: 3
- key: fixed-gap-pointers-transfer-1
  concept: fixed-gap-pointers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A chain has 200 nodes, and the last one is the 1st from the end. The nodes 6th, 5th and 4th from the end
    should go with one relink. `front` and `back` start at a dummy node. `front` goes some steps alone, then both
    move until `front` is at the last node. How many steps alone leave `back` just before the three nodes?
  answer: 6
  tolerance: 0
  unit: steps
  reference_answer: The node before the three is the 7th from the end. From there to the last node are 6 links,
    and the gap between the two pointers stays the same.
  difficulty: 3
- key: rewiring-past-a-node-distinguish-1
  concept: rewiring-past-a-node
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The chain is 1 -> 2 -> 3 -> 4 -> None, and the name `here` stands for node 1. Each line is run on its
    own, on a fresh chain. What does it do to the chain that starts at node 1?
  groups:
    Nodes leave the chain:
    - here.next = here.next.next
    - here.next.next = None
    Only a name moves:
    - here = here.next
    - here = here.next.next
    Only a value changes:
    - here.value = here.next.value
    - here.next.value = 0
  replies:
  - piece: here.next = here.next.next
    note: The link of node 1 now leads to node 3, so node 2 is out.
  - piece: here.next.next = None
    note: The link of node 2 is cut, so nodes 3 and 4 are no longer in the chain.
  - piece: here = here.next
    note: No link is written. A walk from node 1 finds all four nodes.
  - piece: here = here.next.next
    note: The name jumps two nodes ahead, but no link changes.
  - piece: here.value = here.next.value
    note: Node 1 gets the number 2. All four nodes are still linked.
  - piece: here.next.value = 0
    note: Node 2 holds 0 now, and it stays in the chain.
  reference_answer: Only an assignment to a `next` changes the shape of the chain. Assigning to a name moves the
    name, and assigning to a `value` changes data.
  difficulty: 3
---

## A wire ring above the first one {#dummy-head-node}
<!-- locator: Idea 1 -->
<!-- concept: dummy-head-node -->
<!-- level: beginner -->

For a party you hang up a paper garland. Each paper ring hangs in the ring above it. Some rings are torn and must go.

For a torn ring in the middle there is a simple move. Open the ring **above** it, and hook that one into the ring below the torn one.

But if the **top** ring is torn, no ring is above it. So you need a second rule for this case.

There is an easier way. Before you start, hang an extra ring of wire on the nail, and the garland below it. Now **every** paper ring has a ring above it, and the simple move works for all of them. At the end, take away the wire ring. What hangs on it is your garland.

What the parts stand for:

- the paper rings are the nodes, and the top ring is the **head**
- the wire ring is a **dummy head**: a node that holds no data
- what hangs on it is `dummy.next`, and this is the result

The clue: the first node may go, or a new one may come before it.

<!-- level: intermediate -->

In code, the extra ring is one line at the start. `Node(0, head)` makes a node with the value 0, and its link leads to the head. Nobody ever reads the 0.

```python
def without(head, value):
    dummy = Node(0, head)
    here = dummy
    while here.next is not None:
        if here.next.value == value:
            here.next = here.next.next
        else:
            here = here.next
    return dummy.next
```

`here` always stands **before** the node that is tested. Remove the 7s from 7 -> 7 -> 4 -> None:

- `here` is the dummy. The next node is a 7, so the dummy now points to the second 7.
- The next node is again a 7. The dummy now points to the 4.
- The next node is the 4. It stays, and `here` moves to it.
- Behind the 4 is nothing. Return `dummy.next`: 4 -> None.

`return head` would be wrong. `head` still stands for the first 7, which is no longer part of the chain. If all nodes go, `dummy.next` is None, and that is the empty chain.

<!-- level: advanced -->

Without the dummy, you need extra code at the front: a loop that moves `head` on while the first node must go, and a test for the empty chain. Such code is easy to forget, because most tests do not touch the first node. The dummy costs one node, so O(1) memory, and the time stays O(n).

A node of this kind is also called a **sentinel**. Python's own library has one: in the source of `collections.OrderedDict`, a comment says that the linked list "starts and ends with a sentinel element", and that this simplifies the algorithm.

You do not need a dummy when the first node is sure to stay the first. Counting, searching and changing values never touch the head. Removing repeats from a sorted chain keeps the first of each group, so there too the head stays.

Use it when the head can **change**: remove by value, insert into a sorted chain, or build a new chain node by node.


## Two hands with the same distance {#fixed-gap-pointers}
<!-- locator: Idea 2 -->
<!-- concept: fixed-gap-pointers -->
<!-- level: beginner -->

The garland hangs down into a dark stairwell. You know that the **second ring from the bottom** is torn. You cannot see the bottom, and you can only feel your way from ring to ring.

Use both hands.

1. The upper hand holds the wire ring. The lower hand goes **two** rings ahead.
2. Now move both hands down together, one ring at a time. The distance stays two.
3. When the lower hand holds the last ring, stop.

Say there are five paper rings. The lower hand starts at ring 2, and after three moves it holds ring 5. The upper hand has made three moves as well and holds ring 3. Below it hangs ring 4, the second from the bottom.

So the upper hand is exactly where you need it: **above** the torn ring.

What the parts stand for:

- the hands are two names, `front` and `back`
- the distance is the number that counts from the end
- the end of the garland is the only thing that `front` looks for

<!-- level: intermediate -->

The program removes the node at place `n`, counted from the end. The last node has `n` = 1.

```python
def remove_from_end(head, n):
    dummy = Node(0, head)
    front = back = dummy
    for _ in range(n):
        front = front.next
    while front.next is not None:
        front = front.next
        back = back.next
    back.next = back.next.next
    return dummy.next
```

Take 4 -> 8 -> 2 -> 7 -> None and `n` = 3:

- After the `for` loop, `front` is at 2, and `back` is at the dummy.
- One common step: `front` is at 7, and `back` is at 4.
- Node 7 has no next node, so the loop stops. Behind `back` is the 8, the third from the end.
- Node 4 now points to 2. The result is 4 -> 2 -> 7 -> None.

With `n` = 4 the first node must go. `front` is at 7 at once, and `back` stays at the dummy. So the dummy saves you a special case here too.

<!-- level: advanced -->

Why is `back` at the right place? `front` is always `n` links ahead. When `front` is at the last node, `n` nodes lie behind `back`. The first of them is the one with number `n` from the end.

The stop condition and the distance belong together. If the loop runs until `front` **is** None, `back` ends one node further on, at the wanted node itself. That is right for reading a value, and wrong for removing.

The other way is to count the length L first, and then walk to the node before the wanted one. It takes L steps and then L - n more. The two hands follow the same number of links together. So one pass is not faster in steps. It helps when you can read the data only once, for example lines from a network.

If `n` is larger than the length, `front` becomes None in the `for` loop, and the next step stops with an `AttributeError`. Decide what your function promises: a test at the start, or a clear rule for the caller.


## Hook past the ring that goes {#rewiring-past-a-node}
<!-- locator: Idea 3 -->
<!-- concept: rewiring-past-a-node -->
<!-- level: beginner -->

Your upper hand is on the ring above the torn one. Now comes the move itself, and it is small.

Open the ring in your hand, and hook it into the ring **below** the torn one. That is all. No other ring has to be touched, however long the garland is.

What about the torn ring? You have not cut it. It still holds on to the ring below it. But if you go down the garland from the top, you do not come to it any more. So it no longer belongs to the garland.

Could you do the same with your hand on the torn ring? No. The ring that must be opened is the one **above** it, and from the torn ring you cannot feel your way up.

What the parts stand for:

- the ring in your hand is the node **before** the one that goes
- opening and hooking is one assignment to its `next`
- the torn ring keeps its own link, but nothing leads to it

<!-- level: intermediate -->

The move is a single line. `here` is the node before the one that goes.

```python
here.next = here.next.next
```

Read the right side first. In 4 -> 6 -> 9 -> None, with `here` at 4, `here.next` is 6 and `here.next.next` is 9. So node 4 now points to 9. The chain is 4 -> 9 -> None. Node 6 still points to 9, but no node points to 6.

Two rules go with it:

- **There must be a node to remove.** If `here.next` is None, then `here.next.next` stops with an `AttributeError`.
- **After a removal, stay where you are.** The new next node has not been tested yet, and it may have to go too.

The second rule is behind the `else` in the loop: either remove or move on, never both. If you do both, the 7s in 7 -> 7 -> 4 are treated differently. The first one goes, `here` steps onto the second one, and it stays.

<!-- level: advanced -->

Once you hold the node before it, a removal costs O(1) time. In a Python list, `del numbers[i]` must move all later items by one place, so it costs O(n). But getting to the node costs O(n) in the chain. The gain shows when you remove many nodes on **one** walk.

What if you only have the node itself? In a chain with links in both directions, its link back gives you the node before it. With links in one direction there is a trick: copy value and link of the next node into this one, and so remove the next one in its place. It fails for the last node. And every name that stood for the next node now leads to a node outside the chain.

**Where the picture breaks down:** if you open a real ring, the lower part falls down. In a program nothing falls. A part of the chain is lost only when no name and no link leads to it any more. And two paper rings hold each other, while a link leads in one direction only.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The source of collections in CPython](https://github.com/python/cpython/blob/3.12/Lib/collections/__init__.py), with the linked list and the sentinel of `OrderedDict`.
- [Doubly linked lists](https://opendatastructures.org/ods-python/3_2_DLList_Doubly_Linked_Li.html) in Open Data Structures, with a dummy node in a list that has links in both directions.
- On LeetCode: Remove Nth Node From End of List; Remove Duplicates from Sorted List.
