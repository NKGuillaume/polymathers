---
slug: two-card-piles
title: Two card piles
objectives:
- Say why the smallest item left is always at the front of one of two sorted chains
- Build a chain at its end with a tail pointer
- Attach the rest with one link, and count the comparisons
concepts:
- merging-sorted-lists
- tail-pointer
- attaching-the-rest
exercises:
- key: merging-sorted-lists-do-1-reason
  concept: merging-sorted-lists
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two piles of cards lie face up, each with its smallest card on top. The left pile is 4, 6, 7, and the right
    pile is 5, 8. You always take the smaller of the two top cards. Which card do you take **third**?
  options:
  - text: The 6
    correct: true
  - text: The 7
    note: It lies below another card of the same pile. Which card is on top of the left pile after the first two moves?
  - text: The 8
    note: After the 5 has gone, the 8 is on top of the right pile. Compare it with the other top card.
  reference_answer: First the 4, then the 5. Now the tops are 6 and 8, so the 6 is next.
  difficulty: 1
- key: merging-sorted-lists-do-2-reason
  concept: merging-sorted-lists
  kind: check
  dimension: application
  format: blanks
  prompt: The sorted chains 3 -> 8 -> None and 5 -> 6 -> 10 -> None are merged. The program always takes the smaller
    of the two front nodes. Finish the trace.
  text: |-
    3 against 5: take the 3.
    8 against 5: take the 5.
    8 against {{6}}: take the smaller one.
    8 against {{10}}: take the smaller one.
    The first chain is empty now. Number of comparisons so far: {{4}}
  decoys:
  - '5'
  - '3'
  - '8'
  replies:
  - piece: '5'
    gap: 1
    note: The 5 has just been taken. Which node is at the front of its chain now?
  - piece: '3'
    gap: 3
    note: Count the lines with the word "against".
  - piece: '8'
    gap: 2
    note: The 8 is already on the left side. What is at the front of the other chain?
  reference_answer: The result is 3, 5, 6, 8, 10. The 10 comes to the end without a comparison.
  difficulty: 2
- key: merging-sorted-lists-do-3-rebuild
  concept: merging-sorted-lists
  kind: check
  dimension: application
  format: order
  prompt: |-
    Two games have a table of results each, and both tables start with the **highest** score. Merge the two chains into one that also starts with the highest score. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `merge_tables(9 -> 5 -> None, 8 -> 7 -> None)` returns `9 -> 8 -> 7 -> 5 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def merge_tables(a, b):
        if a is None:
            return b
        if b is None:
            return a
  - '    if a.value >= b.value:'
  - |2-
            a.next = merge_tables(a.next, b)
            return a
  - |2-
        b.next = merge_tables(a, b.next)
        return b
  decoys:
  - '    if a.value <= b.value:'
  - |2-
            a.next = merge_tables(a.next, b.next)
            return a
  replies:
  - piece: '    if a.value <= b.value:'
    note: This takes the smaller front node, as you would for rising values. `merge_tables(9 -> 5 -> None, 7 -> None)`
      returns `7 -> 9 -> 5 -> None`.
  - piece: |2-
              a.next = merge_tables(a.next, b.next)
              return a
    note: Only one node has been taken, but both chains move on. `merge_tables(9 -> 5 -> None, 7 -> None)` returns
      `9 -> 5 -> None`, and the 7 is lost.
  reference_answer: The values fall, so the largest node that is left is at the front of one of the two chains. Only
    the comparison turns around.
  difficulty: 3
- key: merging-sorted-lists-do-4-reason
  concept: merging-sorted-lists
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two chains are merged by taking the smaller front node each time. The first chain is 5 -> 1 -> None, and
    somebody forgot to sort it. The second is 2 -> 3 -> None. What is the result?
  options:
  - text: 1, 2, 3, 5
    note: For that, the program would have to see the 1 at the start. Which node is in front of it?
  - text: 2, 3, 5, 1
    correct: true
  - text: 5, 1, 2, 3
    note: The first comparison is 5 against 2. Which of them is taken?
  reference_answer: The 1 is hidden behind the 5. "Everything behind the front node is larger" is only true in a sorted
    chain.
  difficulty: 2
- key: tail-pointer-do-1-reason
  concept: tail-pointer
  kind: check
  dimension: comprehension
  format: choice
  prompt: You lay cards in a row and keep one finger on the last card. The row is 2, 3, 4, but you forgot to move
    your finger after the last card. So it is still on the 3. Now you lay a 5 to the right of your finger. Which row
    do you see?
  options:
  - text: 2, 3, 4, 5
    note: For that, your finger would have to be on the 4.
  - text: 2, 3, 5
    correct: true
  - text: 2, 5, 4
    note: The new card goes to the right of the 3 and not onto the 3.
  reference_answer: The 5 lies on the place of the 4 and covers it. In a chain, the link of node 3 now leads to the
    5, and the 4 is lost.
  difficulty: 1
- key: tail-pointer-do-2-reason
  concept: tail-pointer
  kind: check
  dimension: application
  format: blanks
  prompt: 'A merge loop works with a dummy node, `tail` and two chains: `a` is 2 -> 9 -> 11 -> None, and `b` is 4
    -> 5 -> None. In each round, the smaller front node is attached at `tail`, and `tail` moves on to it. Finish the
    trace.'
  text: |-
    Round 1: the dummy points to node {{2}}
    Round 2: 9 against 4. tail moves on to node {{4}}
    Round 3: 9 against 5. tail moves on, and b is now {{None}}
    The loop ends. The next link must lead from node 5 to node {{9}}
  decoys:
  - '5'
  - '11'
  - '0'
  replies:
  - piece: '5'
    gap: 2
    note: The 5 is still behind the 4 in its chain. Which of the two front nodes is smaller?
  - piece: '11'
    gap: 4
    note: '`a` has not moved since round 1. Which node is at its front?'
  - piece: '0'
    gap: 3
    note: The chain is empty, but Python has a special value for "no node".
  reference_answer: After round 3 the row is 2, 4, 5. The chain `a` still holds 9 and 11, and its front node is attached
    at `tail`.
  difficulty: 2
- key: tail-pointer-do-3-rebuild
  concept: tail-pointer
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return a **new** chain in which each value is larger by `amount`. The order stays, and the old chain does not change. `Node(value)` makes a node whose `next` is `None`. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `raised(3 -> 5 -> 8 -> None, 2)` returns `5 -> 7 -> 10 -> None`.
  code: true
  text: |-
    def raised(head, amount):
        dummy = tail = Node(0)
        while head is not None:
            tail.next = {{Node(head.value + amount)}}
            tail = {{tail.next}}
            head = {{head.next}}
        return {{dummy.next}}
  decoys:
  - tail
  - Node(amount)
  replies:
  - piece: dummy.next
    gap: 2
    note: This is the first new node in every round. So the third node overwrites the link to the second. `raised(1
      -> 2 -> 3 -> None, 1)` returns `2 -> 4 -> None`.
  - piece: tail
    gap: 4
    note: '`tail` stands for the last node. `raised(1 -> 2 -> None, 1)` returns `3 -> None`.'
  - piece: Node(amount)
    gap: 1
    note: The old value is missing in the sum. `raised(1 -> 2 -> None, 1)` returns `1 -> 1 -> None`.
  reference_answer: Attach a node, move the tail to it, and go on in the old chain. The dummy remembers where the
    new chain starts.
  difficulty: 3
- key: tail-pointer-do-4-reason
  concept: tail-pointer
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program builds a chain of 1,000 nodes, always adding at the end. It keeps no `tail`, but walks from the
    first node to the last one before it adds a node. About how many links does it follow in all?
  options:
  - text: About 500,000
    correct: true
  - text: About 1,000
    note: That is one link for each new node. How long is the walk when the chain already has 800 nodes?
  - text: About 10,000
    note: 'The walks get longer and longer. Add them up: 0 + 1 + 2 and so on.'
  reference_answer: 'The sum grows with the square of the length: O(n²). With `tail`, no walk is needed at all.'
  difficulty: 3
- key: attaching-the-rest-do-1-reason
  concept: attaching-the-rest
  kind: check
  dimension: comprehension
  format: choice
  prompt: The left pile is 1, 2, 3, and the right pile is 7, 8, 9. You always compare the two top cards and take the
    smaller one. When a pile is empty, you put the other one down as a whole. How many times do you compare?
  options:
  - text: 5 times
    note: That would be right if the piles took turns to the end. Which pile is empty first here?
  - text: 6 times
    note: Not every card needs a comparison. What do you do when the left pile is empty?
  - text: 3 times
    correct: true
  reference_answer: The 1, the 2 and the 3 are each compared with the 7. Then the left pile is empty, and 7, 8, 9
    go down in one move.
  difficulty: 1
- key: attaching-the-rest-do-2-reason
  concept: attaching-the-rest
  kind: check
  dimension: application
  format: blanks
  prompt: The sorted chains 4 -> 6 -> None and 5 -> 20 -> 30 -> 40 -> None are merged with a loop that stops when
    one chain is empty. Then one line attaches the rest. Finish the sentences.
  text: |-
    The loop takes the nodes 4 and 5, and as the last one node {{6}}
    Number of nodes that are left in the other chain: {{3}}
    Number of links that must be set to attach them: {{1}}
    This link leads to node {{20}}
  decoys:
  - '2'
  - '40'
  replies:
  - piece: '20'
    gap: 1
    note: After the 6 has been taken, the first chain is empty, and the loop stops.
  - piece: '2'
    gap: 2
    note: Count the nodes behind the 5.
  - piece: '40'
    gap: 4
    note: That is the last node. If the link led there, which nodes would be left out?
  reference_answer: Node 6 now points to node 20. The nodes 30 and 40 come along, because their links are already
    right.
  difficulty: 2
- key: attaching-the-rest-do-3-rebuild
  concept: attaching-the-rest
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Two bus lines share a stop. The times of each line are a sorted chain. Merge them into one sorted chain. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `all_times(2 -> 5 -> None, 3 -> 4 -> 9 -> None)` returns `2 -> 3 -> 4 -> 5 -> 9 -> None`.
  code: true
  text: |-
    def all_times(a, b):
        dummy = tail = Node(0)
        while {{a is not None and b is not None}}:
            if a.value <= b.value:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            {{tail = tail.next}}
        tail.next = {{a if a is not None else b}}
        return dummy.next
  decoys:
  - a is not None or b is not None
  - tail = dummy
  - None
  replies:
  - piece: a is not None or b is not None
    gap: 1
    note: After the 2, `a` is None, but the loop goes on and asks for its value. `all_times(2 -> None, 3 -> 9 -> None)`
      stops with an `AttributeError`.
  - piece: tail = dummy
    gap: 2
    note: Now every node is attached at the dummy, and the next one replaces it. `all_times(2 -> 5 -> None, 3 -> 4
      -> None)` returns `5 -> None`.
  - piece: None
    gap: 3
    note: This cuts off all nodes that are left. `all_times(2 -> None, 3 -> 9 -> None)` returns `2 -> None`.
  reference_answer: Compare as long as both chains have a node. Then attach the one that still has nodes.
  difficulty: 3
- key: attaching-the-rest-do-4-reason
  concept: attaching-the-rest
  kind: check
  dimension: comprehension
  format: choice
  prompt: After the main loop of a merge, a developer writes a second loop. It takes the nodes that are left one by
    one and attaches each of them at `tail`. What do you say about this second loop?
  options:
  - text: It works, but one link would do the same
    correct: true
  - text: It is needed, or only one node would be attached
    note: The first node of the rest already leads to the second one, and so on.
  - text: It is wrong, because the order would be lost
    note: The nodes come in their old order, and that is sorted. The result is right.
  reference_answer: Each round writes a link that is already there. The rest of a chain hangs on its first node, so
    one assignment is enough.
  difficulty: 2
- key: merging-sorted-lists-recall-1-reason
  concept: merging-sorted-lists
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two sorted chains are merged. Why is it enough to compare the two front nodes?
  options:
  - text: All other nodes were compared in an earlier round of the loop
    note: Most of them have not been looked at yet. What does the order tell you about them?
  - text: All other nodes will be sorted at the end of the merge
    note: Nothing is sorted at the end. Each node goes to its final place at once.
  - text: All other nodes are at least as large as one of them
    correct: true
  reference_answer: Behind each front node, the values are no smaller. So the smaller of the two front nodes is the
    smallest of all.
  difficulty: 1
- key: merging-sorted-lists-recall-2-recognise
  concept: merging-sorted-lists
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which task calls for a merge?
  options:
  - text: Make one log out of two that are in no order at all
    note: The front lines say nothing about the rest here. These logs must be sorted first.
  - text: Make one log out of two logs that are in order of time
    correct: true
  - text: Make a log shorter by leaving out every second line
    note: There is only one input, and nothing is compared.
  reference_answer: 'Two inputs in the same order should become one: that is the clue.'
  difficulty: 1
- key: merging-sorted-lists-solve-1-transfer
  concept: merging-sorted-lists
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Two friends each have a chain with the numbers of their free days. The numbers rise, and no number comes twice in a chain. Return a Python list of the days on which **both** are free. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `both_free(3 -> 5 -> 8 -> 9 -> None, 4 -> 5 -> 9 -> None)` returns `[5, 9]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - a and b
    - b is not None and a is not None
    - not (a is None or b is None)
    - b and a
    - (a is not None and b is not None)
    - a != None and b != None
  - - a=a.next
  - - b=b.next
  text: |-
    def both_free(a, b):
        days = []
        while {{a is not None and b is not None}}:
            if a.value == b.value:
                days.append(a.value)
                a, b = a.next, b.next
            elif a.value < b.value:
                {{a = a.next}}
            else:
                {{b = b.next}}
        return days
  decoys:
  - a is not None or b is not None
  - a = b
  - b = a
  replies:
  - piece: a is not None or b is not None
    gap: 1
    note: When one chain is empty, there is no value to compare. `both_free(3 -> None, 3 -> 5 -> None)` stops with
      an `AttributeError`.
  - piece: a = b
    gap: 2
    note: Now both names stand for the same chain, and every node in it looks like a common day. `both_free(1 -> 5
      -> None, 3 -> 5 -> None)` returns `[3, 5]`.
  - piece: b = a
    gap: 3
    note: Now both names stand for the same chain, so the 4 counts as a common day. `both_free(4 -> 5 -> None, 3 ->
      5 -> None)` returns `[4, 5]`.
  reference_answer: The smaller front value cannot come in the other chain any more, because everything there is larger.
    So it may go. When one chain is empty, no common day can follow.
  difficulty: 4
- key: merging-sorted-lists-solve-2-rebuild
  concept: merging-sorted-lists
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Two sorted waiting lines should become one sorted line. `one_line(2 -> 5 -> None, 3 -> 9 -> None)` should
    return `2 -> 3 -> 5 -> 9 -> None`, but returns `2 -> 3 -> 5 -> None`. Find the line to fix. Each node has a `value`
    and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.
  code: true
  lines:
  - 'def one_line(a, b):'
  - |2-
        if a is None:
            return a
  - |2-
        if b is None:
            return a
  - '    if a.value <= b.value:'
  - |2-
            a.next = one_line(a.next, b)
            return a
  - |2-
        b.next = one_line(a, b.next)
        return b
  wrong: 1
  fix: |2-
        if a is None:
            return b
  decoys:
  - |2-
        if a is None:
            return b.next
  - |2-
        if a is None and b is None:
            return b
  replies:
  - piece: |2-
          if a is None:
              return b.next
    note: This leaves out the front node of `b`, which nobody has taken yet. `one_line(2 -> None, 3 -> 9 -> None)`
      returns `2 -> 9 -> None`.
  - piece: |2-
          if a is None and b is None:
              return b
    note: Now the case that only `a` is empty is missing. `one_line(2 -> None, 3 -> 9 -> None)` stops with an `AttributeError`.
  reference_answer: When `a` is empty, the answer is whatever is left of `b`.
  difficulty: 2
- key: merging-sorted-lists-solve-3-reason
  concept: merging-sorted-lists
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Two lists of runners are sorted by time and are merged. Runners with the same time should stand in this
    order: first those from list `a`, then those from list `b`. A program takes the node from `a` if `a.value < b.value`,
    and else the node from `b`. What is wrong?'
  options:
  - text: For equal times it takes neither of the two
    note: There is an `else`. Which branch runs when the times are equal?
  - text: For equal times the result is not sorted
    note: Two equal times next to each other are in order. Look at who comes first.
  - text: For equal times it takes the runner from `b`
    correct: true
  reference_answer: 'With `<=`, equal times go to `a` first. Then the merge is stable: equal items keep the order
    that was agreed.'
  difficulty: 3
- key: tail-pointer-recall-1-reason
  concept: tail-pointer
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program builds a chain by adding nodes at the end. What is the variable `tail` good for?
  options:
  - text: It saves the walk to the last node
    correct: true
  - text: It saves the memory for one of the nodes
    note: It is one more name and saves no memory. Think about the time for each new node.
  - text: It saves the first node of the new chain
    note: The dummy does that. `tail` is at the other end.
  reference_answer: With `tail`, adding a node takes O(1) time, however long the chain is.
  difficulty: 1
- key: tail-pointer-recall-2-reason
  concept: tail-pointer
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A loop attaches nodes with `tail.next = node`. The line `tail = tail.next` is missing. What is left at the
    end?
  options:
  - text: Only the node that was attached first
    note: The first one is replaced in round 2. Where does each new link start?
  - text: Only the node that was attached last
    correct: true
  - text: All of the nodes, in the opposite order
    note: For that, each new node would have to point to the ones before it.
  reference_answer: '`tail` stays at the dummy. Each round overwrites the same link, so the earlier nodes are lost.'
  difficulty: 1
- key: tail-pointer-solve-1-rebuild
  concept: tail-pointer
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Letters up to a weight go by bike, and heavier ones by van. Move the nodes so that all values **below** `limit` come first and all others follow. Within both groups the order stays as it was. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `light_first(5 -> 1 -> 9 -> 2 -> None, 4)` returns `1 -> 2 -> 5 -> 9 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def light_first(head, limit):
        light = light_tail = Node(0)
        heavy = heavy_tail = Node(0)
        while head is not None:
  - |2-
            if head.value < limit:
                light_tail.next = head
                light_tail = head
  - |2-
            else:
                heavy_tail.next = head
                heavy_tail = head
  - '        head = head.next'
  - |2-
        heavy_tail.next = None
        light_tail.next = heavy.next
        return light.next
  decoys:
  - |2-
        light_tail.next = heavy.next
        return light.next
  - |2-
            else:
                heavy_tail.next = head
  replies:
  - piece: |2-
          light_tail.next = heavy.next
          return light.next
    note: The last heavy node, the 9, still has its old link to the 2. So the chain runs in a circle. `light_first(1
      -> 9 -> 2 -> None, 4)` returns `1 -> 2 -> 9 -> back to 2`.
  - piece: |2-
              else:
                  heavy_tail.next = head
    note: The tail of the heavy row never leaves its dummy. So the last lines cut off all heavy nodes. `light_first(5
      -> 9 -> 1 -> None, 4)` returns `1 -> None`.
  reference_answer: Two rows grow side by side, each with its own dummy and its own tail. At the end, the second row
    is attached to the first.
  difficulty: 4
- key: tail-pointer-solve-2-rebuild
  concept: tail-pointer
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should keep only the values above 0 and use the old nodes. `above_zero(4 -> 0 -> 6 -> 0 ->
    None)` should return `4 -> 6 -> None`, but returns `4 -> 6 -> 0 -> None`. Find the line to fix. Each node has
    a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.
  code: true
  lines:
  - 'def above_zero(head):'
  - '    dummy = tail = Node(0)'
  - '    while head is not None:'
  - |2-
            if head.value > 0:
                tail.next = head
                tail = head
  - '        head = head.next'
  - '    return dummy.next'
  wrong: 5
  fix: |2-
        tail.next = None
        return dummy.next
  decoys:
  - |2-
        dummy.next = None
        return dummy.next
  - '    return tail.next'
  replies:
  - piece: |2-
          dummy.next = None
          return dummy.next
    note: This cuts the chain at its start and not at its end. `above_zero(4 -> 0 -> None)` returns `None`.
  - piece: '    return tail.next'
    note: This is what comes after the last kept node. `above_zero(4 -> 0 -> None)` returns `0 -> None`.
  reference_answer: The last node that is kept still has its old link, and this link leads to nodes that should be
    left out. So the chain needs a new end.
  difficulty: 4
- key: tail-pointer-solve-3-transfer
  concept: tail-pointer
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Add all values of a Python list to the end of a chain, in their order. The chain has at least one node. Walk to its end only once. `Node(value)` makes a node whose `next` is `None`. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `add_all(3 -> 4 -> None, [5, 7])` returns `3 -> 4 -> 5 -> 7 -> None`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - tail.next
    - tail.next != None
    - not tail.next is None
    - (tail.next is not None)
  - - Node(value, None)
    - Node(value=value)
    - (Node(value))
    - Node(value, next=None)
  - - (tail.next)
  text: |-
    def add_all(head, values):
        tail = head
        while {{tail.next is not None}}:
            tail = tail.next
        for value in values:
            tail.next = {{Node(value)}}
            tail = {{tail.next}}
        return head
  decoys:
  - tail is not None
  - Node(value, head)
  - head
  replies:
  - piece: tail is not None
    gap: 1
    note: This walk goes past the last node, and None cannot get a link. `add_all(3 -> None, [5])` stops with an `AttributeError`.
  - piece: Node(value, head)
    gap: 2
    note: The new node points back to the start, so the chain has no end. `add_all(3 -> None, [5])` returns `3 ->
      5 -> back to 3`.
  - piece: head
    gap: 3
    note: Now the 7 is attached at the first node and takes the place of the 5. `add_all(3 -> None, [5, 7])` returns
      `3 -> 7 -> None`.
  reference_answer: First find the last node. From then on, `tail` moves on with every new node, and no second walk
    is needed.
  difficulty: 3
- key: attaching-the-rest-recall-1-reason
  concept: attaching-the-rest
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two sorted chains are merged, and one of them is empty now. Why may the rest of the other one be attached
    without any comparison?
  options:
  - text: It is sorted, so its values must be larger than the empty chain
    note: An empty chain has no values. Compare the rest with the nodes that were taken.
  - text: It is sorted and not smaller than the row so far
    correct: true
  - text: It is shorter than the row, so its order does not matter
    note: It may be longer. And its order does matter for the result.
  reference_answer: Every node in the row was taken because it was not larger than the front of the other chain. And
    the rest is in order already.
  difficulty: 1
- key: attaching-the-rest-recall-2-reason
  concept: attaching-the-rest
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The rest of a sorted chain has 5,000 nodes and is attached at the end of another chain. How many links must
    be set?
  options:
  - text: One
    correct: true
  - text: 5,000
    note: The nodes of the rest already lead to each other. Which link is missing?
  - text: 4,999
    note: These are the links inside the rest. They are right as they are.
  reference_answer: The first node of the rest leads to all others. In a Python list, the 5,000 items would have to
    be copied.
  difficulty: 1
- key: attaching-the-rest-solve-1-rebuild
  concept: attaching-the-rest
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Two sorted price lists are merged into one. `all_prices(2 -> 4 -> None, 3 -> 8 -> 9 -> None)` should return
    `2 -> 3 -> 4 -> 8 -> 9 -> None`, but returns `2 -> 3 -> 4 -> None`. Find the line to fix. Each node has a `value`
    and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.
  code: true
  lines:
  - 'def all_prices(a, b):'
  - '    dummy = tail = Node(0)'
  - '    while a is not None and b is not None:'
  - |2-
            if a.value <= b.value:
                tail.next, a = a, a.next
  - |2-
            else:
                tail.next, b = b, b.next
  - '        tail = tail.next'
  - '    tail.next = a'
  - '    return dummy.next'
  wrong: 6
  fix: '    tail.next = a if a is not None else b'
  decoys:
  - '    tail.next = b'
  - '    tail.next = b if a is not None else a'
  replies:
  - piece: '    tail.next = b'
    note: This is right only when `a` is empty first. `all_prices(2 -> 9 -> None, 3 -> None)` returns `2 -> 3 -> None`.
  - piece: '    tail.next = b if a is not None else a'
    note: This always chooses the empty chain. `all_prices(2 -> None, 3 -> 9 -> None)` returns `2 -> None`.
  reference_answer: Either chain can be the one that is left. Here `a` is empty first, so its None cuts off the rest
    of `b`.
  difficulty: 3
- key: attaching-the-rest-solve-2-transfer
  concept: attaching-the-rest
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: |-
    A group joins a line directly behind its first person and keeps its order. Put the whole chain `group` in after the first node of `line`. Both chains have at least one node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `let_group_in(1 -> 2 -> 3 -> None, 7 -> 8 -> None)` returns `1 -> 7 -> 8 -> 2 -> 3 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def let_group_in(line, group):
        last = group
  - |2-
        while last.next is not None:
            last = last.next
  - '    last.next = line.next'
  - '    line.next = group'
  - '    return line'
  decoys:
  - '    group.next = line.next'
  - '    return group'
  replies:
  - piece: '    group.next = line.next'
    note: '`group` is the first node of the group, not the last. `let_group_in(1 -> 2 -> None, 5 -> 6 -> None)` returns
      `1 -> 5 -> 2 -> None`, and the 6 is lost.'
  - piece: '    return group'
    note: The first person of the line still stands in front. `let_group_in(1 -> 2 -> None, 5 -> 6 -> None)` returns
      `5 -> 6 -> 2 -> None`.
  - piece: '    line.next = group'
    before: '    last.next = line.next'
    note: The link to the rest of the line is overwritten before it has been read. `let_group_in(1 -> 2 -> None, 5
      -> 6 -> None)` returns `1 -> 5 -> 6 -> back to 5`.
  reference_answer: A whole chain goes in with two new links. The end of the group takes over the rest of the line
    before the link of the first person is overwritten.
  difficulty: 4
- key: attaching-the-rest-solve-3-reason
  concept: attaching-the-rest
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The sorted chains 1, 2, 3, 20, 30, 40, 50 and 4, 5 are merged. In each round, the two front nodes are compared
    once. When one chain is empty, the rest is attached without a comparison. How many comparisons are made?
  answer: 5
  tolerance: 0
  unit: comparisons
  reference_answer: The 1, 2 and 3 are compared with the 4. Then the 4 and the 5 are compared with the 20. Now the
    short chain is empty.
  difficulty: 3
- key: attaching-the-rest-connect-1-recognise
  concept: attaching-the-rest
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You want to sort a long chain with merge sort, without copying the values. Each call splits its chain, sorts
    both halves and puts them together. Which three tools do you need besides the recursion?
  options:
  - text: Two speeds, a stack and a merge
    note: The two halves have to become separate chains. What separates them?
  - text: A fixed gap, a cut and a merge
    note: A fixed gap finds a place counted from the end. How do you find the middle?
  - text: Two speeds, a cut and a merge
    correct: true
  reference_answer: A slow and a fast pointer find the middle. Setting one link to None cuts there. The merge joins
    the two sorted halves with a dummy and a tail.
  difficulty: 3
- key: merging-sorted-lists-connect-1-reason
  concept: merging-sorted-lists
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two pointers from both ends look for a pair with a given sum in a sorted list. A merge has one pointer in
    each of two sorted chains. Both leave an item behind after a single comparison. What makes that safe in both cases?
  options:
  - text: The order says something about all items not yet seen
    correct: true
  - text: Every item that is left behind has been compared with all others
    note: That would be O(n²) comparisons. In both methods, one comparison is enough for a move.
  - text: An item that is left behind can be looked at again later on
    note: Neither method ever goes back. So the move must be right at once.
  reference_answer: In a sorted row, one comparison with an end item speaks for all items behind it. Without the order,
    both methods give wrong results.
  difficulty: 3
- key: merging-sorted-lists-distinguish-1
  concept: merging-sorted-lists
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The sorted chains 2 -> 6 -> 8 -> 15 and 3 -> 4 -> 11 are being merged. Four nodes have been taken. Say
    what holds at this moment.
  text: 'Largest value taken so far: {{6}}

    Smallest value not yet taken: {{8}}

    Front node of the second chain: {{11}}'
  decoys:
  - '4'
  - '15'
  replies:
  - piece: '4'
    gap: 1
    note: The four smallest values are 2, 3, 4 and one more.
  - piece: '15'
    gap: 2
    note: 15 is left, but two smaller values are left too.
  - piece: '4'
    gap: 3
    note: The 4 is one of the four nodes that were taken.
  reference_answer: At each moment, everything taken is at most as large as everything left. So the next node is
    the smaller of the two front nodes.
  difficulty: 3
- key: tail-pointer-distinguish-1
  concept: tail-pointer
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A program keeps the first node of a chain and does one job many times. It knows nothing else about the
    chain. For which jobs does a second name for the last node save long walks?
  groups:
    A tail saves walks:
    - Add each new order at the end
    - Copy a chain, keeping its order
    The first node is enough:
    - Add each new page at the front
    - Take the oldest job off the front
  replies:
  - piece: Add each new order at the end
    note: Without a tail, each new order needs a walk past all older ones.
  - piece: Copy a chain, keeping its order
    note: Each copied node goes behind the one before it.
  - piece: Add each new page at the front
    note: The new node points to the old first node. No walk is needed.
  - piece: Take the oldest job off the front
    note: The first name just moves on by one node.
  reference_answer: A tail is for work at the end. Work at the front is already one step away from the first node.
  difficulty: 3
- key: attaching-the-rest-distinguish-1
  concept: attaching-the-rest
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A merge takes the smaller front node, from `a` if both are equal, while both chains have nodes. Then
    one line runs: `tail.next = a`. It should attach whichever chain is left. For which input is the result wrong?'
  options:
  - text: 'a: 1, 9 and b: 2, 3'
    note: b runs out first, so the 9 that is left is in a.
  - text: 'a: 5, 8 and b: 1, 2'
    note: b runs out first, and a is attached as a whole.
  - text: 'a: 1, 4 and b: 2, 9'
    correct: true
  - text: 'a: 2, 7 and b: 1, 3'
    note: After 1, 2 and 3 are taken, b is empty. The 7 is in a.
  reference_answer: The line is right whenever the rest is in a. It loses nodes when a runs out first and b still
    has some.
  difficulty: 3
---

## The smallest card is on top {#merging-sorted-lists}
<!-- locator: Idea 1 -->
<!-- concept: merging-sorted-lists -->
<!-- level: beginner -->

Two friends have sorted the numbered tickets of a raffle. Each has a pile on the table, face up, with the smallest number on top. Now the two piles should become one sorted row.

The left pile holds 2 and 5, and the right pile 3, 4 and 9. You see only the two top cards, the 2 and the 3.

Take the 2. Is it really the smallest of **all** cards? Yes. Below it in its own pile, everything is larger. In the other pile nothing is smaller than the 3 on top, and 2 is less than 3.

Now the tops are 5 and 3. The same thought gives you the 3. Then the tops are 5 and 4, and so on.

What the parts stand for:

- each pile is a **sorted chain**, and its top card is the head
- taking a card means that this head moves on by one node
- you never look below a top card

The clue: two things that are **already sorted** should become one. Then the smallest item left is always one of the two at the front.

<!-- level: intermediate -->

In code, the thought becomes a function that takes one card and trusts a call with the rest.

```python
def merge(a, b):
    if a is None:
        return b
    if b is None:
        return a
    if a.value <= b.value:
        a.next = merge(a.next, b)
        return a
    b.next = merge(a, b.next)
    return b
```

Take 2 -> 5 -> None and 3 -> 4 -> None:

- 2 against 3: the 2 comes first. Its link must lead to the merged rest of 5 and 3 -> 4.
- 5 against 3: the 3 comes first. The rest is 5 and 4.
- 5 against 4: the 4 comes first. The rest is 5 and nothing.
- One chain is empty, so the other one, 5 -> None, is the answer as it is.

The calls come back, and each one sets a link: 4 to 5, 3 to 4, 2 to 3. The result is 2 -> 3 -> 4 -> 5 -> None.

No value was copied, and no new node was made. Only links have changed.

<!-- level: advanced -->

Each comparison settles the place of one node. With n and m nodes, there are at most n + m - 1 comparisons, so the time is O(n + m). Sorting all values from the start, without using the order that is there, would take O(k log k) for k = n + m.

The argument needs **both** chains sorted, by the same rule. Merge 5 -> 1 and 2 -> 3, and the result is 2 -> 3 -> 5 -> 1. The 1 was hidden below the 5, and no comparison has seen it in time.

Why `<=` and not `<`? If two values are equal, `<=` takes the node from `a` first. So nodes with equal values keep the order "first `a`, then `b`". Such a merge is **stable**. It matters when a node carries more than the value that you compare, for example a name beside a score.

The recursion makes one call for each node that it takes. The calls wait, so it needs O(n + m) memory, and long chains hit Python's limit for calls. The next idea does the same with a loop.


## A finger on the last card {#tail-pointer}
<!-- locator: Idea 2 -->
<!-- concept: tail-pointer -->
<!-- level: beginner -->

You lay the cards on the table in a long row, from left to right. Each new card goes to the right of the **last** one.

After 200 cards the row is long. If you look for its end from the first card each time, you do more and more walking. So keep one finger on the last card. A new card needs two moves:

1. Lay the card to the right of your finger.
2. Move the finger to the new card.

What if you forget the second move? Then your finger stays on the old card. You lay the next card to the right of it, on the same spot as the one before, and cover it.

What the parts stand for:

- the finger is a variable, `tail`, that stands for the last node
- laying a card is `tail.next = card`
- moving the finger is `tail = tail.next`
- the start of the row must be remembered too, or nobody finds the first card again

<!-- level: intermediate -->

Here is the merge as a loop. The dummy node remembers the start, and `tail` remembers the end.

```python
def merge(a, b):
    dummy = Node(0)
    tail = dummy
    while a is not None and b is not None:
        if a.value <= b.value:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a if a is not None else b
    return dummy.next
```

With 2 -> 5 and 3 -> 4 -> 9:

- **Round 1:** the dummy points to 2. `tail` is at 2, `a` at 5.
- **Round 2:** node 2 points to 3. `tail` is at 3, `b` at 4.
- **Round 3:** node 3 points to 4. `tail` is at 4, `b` at 9.
- **Round 4:** node 4 points to 5. `tail` is at 5, and `a` is None.

Without the line `tail = tail.next`, every round writes into the link of the dummy. Only what is attached last would be left, here the 9.

<!-- level: advanced -->

With `tail`, adding a node costs O(1). Without it, you walk through the whole row each time: 0 + 1 + 2 + ... steps, so n nodes cost n(n - 1)/2 steps, and that is O(n²).

Is it safe to write `tail.next = a` while the chain `a` is still in use? The old link of `tail` is overwritten. But `tail` is a node that has already been taken, and the name `a` or `b` has moved past it. So nothing is lost. The order of the two lines in the `if` matters: first attach the node, then move the name on.

There is a trap when you **filter** a chain by moving its nodes. The last node that you keep still has its old link, and this link may lead to a node that you wanted to leave out. So end such a loop with `tail.next = None`. The merge does not need this, because its last link gets a new value anyway.

A queue made of a chain uses the same trick. It keeps two names, one for the first and one for the last node.


## Attach what is left in one move {#attaching-the-rest}
<!-- locator: Idea 3 -->
<!-- concept: attaching-the-rest -->
<!-- level: beginner -->

You take the last card of the left pile. The right pile still holds 40 cards. What now?

Do not go on card by card. There is nothing left to compare with. Take the whole pile and put it at the end of the row, in **one** move.

Is that safe? Two facts say yes:

- All 40 cards are at least as large as the last card in your row. If one of them were smaller, it would have been taken earlier.
- The 40 cards are in the right order already.

What the parts stand for:

- the pile that is left is a chain, and its first node leads to all others
- putting it down is **one link** at the end of the row
- if you had written all cards on a list, you would have to copy the 40 numbers one by one

So the row can end long before you have looked at every card.

<!-- level: intermediate -->

The loop stops as soon as one of the two chains is empty. In each round only one of them gets shorter. So when the loop has run, exactly one is None, and the other still has at least one node.

```python
    tail.next = a if a is not None else b
```

Take 1 -> 6 -> None and 2 -> 7 -> 8 -> 9 -> None:

- 1 against 2: take the 1.
- 6 against 2: take the 2.
- 6 against 7: take the 6. Now `a` is None, and `b` is at 7.
- One link: node 6 points to 7. Nodes 8 and 9 come along with the 7.

Three comparisons were enough for six nodes.

Two typical mistakes:

- **The line is missing.** The result ends with the 6. The 7, 8 and 9 are gone.
- **`or` in place of `and` in the loop.** Then the loop goes on when one chain is None, and stops with an `AttributeError`.

If both chains are empty from the start, the link of the dummy becomes None. That is right as well.

<!-- level: advanced -->

How many comparisons does a merge need? At least min(n, m): the best case is that one whole chain comes before the other. At most n + m - 1: then the two chains take turns to the very end. The last node never needs a comparison.

The same step is the core of **merge sort**. For chains it works especially well: find the middle with two speeds, cut, sort both halves, merge. The merge moves links and needs O(1) extra memory. For lists, the usual merge needs a second list of O(n) places.

For more than two sorted inputs, you have to find the smallest of many tops. Python's `heapq.merge` does that for any number of sorted inputs.

**Where the picture breaks down:** after the work, your two card piles are gone. In the program, the names of the old heads still stand for their nodes, and these are now part of the merged chain. A walk from the old head of `b` shows the end of the result and not the old chain. If you still need the two chains, you must copy them first.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [heapq.merge](https://docs.python.org/3/library/heapq.html#heapq.merge) in the Python documentation, which merges any number of sorted inputs.
- [Sorting HOW TO](https://docs.python.org/3/howto/sorting.html#sort-stability-and-complex-sorts), on what a stable order is good for.
- On LeetCode: Merge Two Sorted Lists; Partition List.
