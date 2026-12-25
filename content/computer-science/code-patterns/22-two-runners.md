---
slug: two-runners
title: Two runners
objectives:
- Recognise when two speeds replace a memory of all visited nodes
- Explain with the gap why the fast pointer must meet the slow one
- Find the middle of a chain in one pass, and choose the right one of two
concepts:
- fast-and-slow-pointers
- cycle-meeting-argument
- middle-of-a-list
exercises:
- key: fast-and-slow-pointers-do-1-reason
  concept: fast-and-slow-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two runners start together on a path in the fog. In each round, one runs one post further and the other
    two. After 40 rounds the fast one has not come to an end, and the two have not met again. What do you know now?
  options:
  - text: That the path must have a ring
    note: A straight path with 200 posts would look just the same after 40 rounds.
  - text: Not yet whether there is a ring
    correct: true
  - text: That the path has no ring
    note: Perhaps the slow one has not even got to the ring. A ring may still come after a long way.
  reference_answer: 'Only two events decide: the fast one comes to an end, or both stand at the same post again. Until
    then they run on.'
  difficulty: 1
- key: fast-and-slow-pointers-do-2-reason
  concept: fast-and-slow-pointers
  kind: check
  dimension: application
  format: blanks
  prompt: In the chain 10 -> 20 -> 30 -> 40, node 40 leads back to node 20. In each round, `slow` takes one step and
    `fast` takes two. Both start at node 10. Finish the trace.
  text: |-
    Round 1: slow is at 20, and fast is at {{30}}
    Round 2: slow is at 30, and fast is at {{20}}
    Round 3: slow and fast are both at node {{40}}
  decoys:
  - '10'
  replies:
  - piece: '40'
    gap: 1
    note: That would be three steps from node 10. `fast` takes two.
  - piece: '10'
    gap: 2
    note: Node 40 leads back to another node. No link leads to node 10.
  - piece: '20'
    gap: 3
    note: This is where `fast` was after round 2. In round 3 it goes on by two steps.
  reference_answer: In round 2, `fast` goes from 30 to 40 and then back to 20. In round 3 it goes from 20 to 30 and
    on to 40, and `slow` has just got there.
  difficulty: 2
- key: fast-and-slow-pointers-do-3-rebuild
  concept: fast-and-slow-pointers
  kind: check
  dimension: application
  format: order
  prompt: |-
    This function should return True if a chain comes to an end, and False if it runs into a loop. Each node has a `value` and a `next`. We write a chain that ends as `3 -> 5 -> None`, and a chain with a loop as `3 -> 5 -> 8 -> back to 5`.

    Examples: `comes_to_an_end(3 -> 5 -> 8 -> None)` returns `True`, and `comes_to_an_end(3 -> 5 -> 8 -> back to 5)` returns `False`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def comes_to_an_end(head):
        slow = fast = head
  - '    while fast is not None and fast.next is not None:'
  - |2-
            slow = slow.next
            fast = fast.next.next
  - |2-
            if slow is fast:
                return False
  - '    return True'
  decoys:
  - '    while fast is not None:'
  - |2-
            if slow.value == fast.value:
                return False
  replies:
  - piece: '    while fast is not None:'
    note: '`fast` takes two steps, but behind the 6 there is not even one node. `comes_to_an_end(6 -> None)` stops
      with an `AttributeError`.'
  - piece: |2-
              if slow.value == fast.value:
                  return False
    note: Different nodes may hold the same value. `comes_to_an_end(5 -> 5 -> 5 -> None)` returns `False`, although
      this chain has an end.
  - piece: |2-
              if slow is fast:
                  return False
    before: |2-
              slow = slow.next
              fast = fast.next.next
    note: Before the first move, both stand at the head. `comes_to_an_end(3 -> 5 -> 8 -> None)` returns `False`.
  reference_answer: First move, then compare. If the loop stops, `fast` has found the end, so there is no way round.
  difficulty: 2
- key: fast-and-slow-pointers-do-4-reason
  concept: fast-and-slow-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: A chain has 10 million nodes and perhaps a loop. You could put every visited node into a set, or use a fast
    and a slow pointer. What is the reason for the two pointers?
  options:
  - text: They visit each node only once, the set twice
    note: It is rather the other way round. The set stops at the first node that comes back, and the pointers may
      go round again.
  - text: They find loops that the set would not notice
    note: Both are always right. A node that comes twice is in the set.
  - text: They need two names, whatever the length is
    correct: true
  reference_answer: The set grows to as many as 10 million entries. Both ways take O(n) time, but the pointers need
    only O(1) memory.
  difficulty: 2
- key: cycle-meeting-argument-do-1-reason
  concept: cycle-meeting-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: A ring has 10 posts. In each round Rosa runs two posts and Sam runs one, both in the same direction. At
    the moment Rosa is 2 posts **in front of** Sam. After how many rounds do they stand at the same post?
  options:
  - text: After 8 rounds
    correct: true
  - text: After 2 rounds
    note: Rosa is in front and does not turn back. How far must Rosa run to come up to Sam from behind?
  - text: Never, because Rosa runs away
    note: On a straight path that would be true. A ring brings Rosa up behind Sam.
  reference_answer: From Rosa to Sam it is 10 - 2 = 8 posts in the direction of the run. The gap falls by 1 in each
    round.
  difficulty: 1
- key: cycle-meeting-argument-do-2-reason
  concept: cycle-meeting-argument
  kind: check
  dimension: application
  format: blanks
  prompt: A chain has 3 nodes before a ring of 7 nodes. After round 3, `slow` stands at the first node of the ring,
    and `fast` is 3 nodes in front of it. The gap is the number of steps that `fast` would need to reach the node
    of `slow` if `slow` stood still. Finish the trace.
  text: |-
    After round 3, the gap is {{4}}
    Each round makes the gap smaller by {{1}}
    After round 5, the gap is {{2}}
    They meet in round {{7}}
  decoys:
  - '3'
  replies:
  - piece: '3'
    gap: 1
    note: That is how far `fast` is in front. It can only run forward, so it has to go round the rest of the ring.
  - piece: '3'
    gap: 2
    note: '`fast` takes 2 steps, but in the same round `slow` takes 1 away from it.'
  - piece: '4'
    gap: 4
    note: From round 3 on it takes 4 more rounds. Which round is that?
  reference_answer: From 3 in front, `fast` needs 7 - 3 = 4 more steps to come round. Four rounds after round 3, the
    gap is 0.
  difficulty: 3
- key: cycle-meeting-argument-do-3-rebuild
  concept: cycle-meeting-argument
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A ring has `length` places with the numbers 0, 1, 2 and so on. After the last place comes place 0 again. Two runners start at the places `slow` and `fast`. In each round the first takes one step and the second takes two. Return after how many rounds they stand at the same place.

    Example: `rounds_to_meet(8, 5, 1)` returns `4`.
  code: true
  text: |-
    def rounds_to_meet(length, slow, fast):
        rounds = 0
        while {{slow != fast}}:
            slow = {{(slow + 1) % length}}
            fast = {{(fast + 2) % length}}
            rounds += 1
        return rounds
  decoys:
  - (fast + 1) % length
  - slow < fast
  - fast + 2
  replies:
  - piece: (fast + 1) % length
    gap: 3
    note: Now both are equally fast, and the gap stays 2 for ever. For `rounds_to_meet(6, 2, 0)` the loop `never ends`.
  - piece: slow < fast
    gap: 1
    note: A larger number does not mean "in front" in a ring. Here the loop does not run at all. `rounds_to_meet(6,
      2, 0)` returns `0`.
  - piece: fast + 2
    gap: 3
    note: This runner leaves the ring and goes on to place 7, 9, 11 and so on. For `rounds_to_meet(6, 2, 5)` the loop
      `never ends`.
  reference_answer: The remainder `% length` brings a runner from the last place back to place 0. The number of rounds
    is the gap at the start.
  difficulty: 3
- key: cycle-meeting-argument-do-4-reason
  concept: cycle-meeting-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: Somebody wants to speed up the test for a loop and lets `fast` take three steps in each round. `slow` still
    takes one. Both are in the ring, and `fast` is one node behind `slow`. What happens in the next round?
  options:
  - text: They meet at the same node
    note: For that, `fast` would have to gain exactly one node. How much does it gain now?
  - text: '`fast` jumps over `slow`'
    correct: true
  - text: The gap stays at one node
    note: '`fast` takes two steps more than `slow` in each round, so the gap changes.'
  reference_answer: '`fast` gains two nodes now, so it is one node in front afterwards. With two steps the gain is
    one, and no node can be left out.'
  difficulty: 2
- key: middle-of-a-list-do-1-reason
  concept: middle-of-a-list
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two runners start at post 1 of a straight path. In each round, one runs one post further and the other two.
    The fast one stops at the last post, which is post 13. Where is the slow one?
  options:
  - text: At post 6
    note: After 6 rounds the slow one has run 6 posts. But it did not start at post 0.
  - text: At post 7
    correct: true
  - text: At post 12
    note: That would be one post behind. The distance between them grows in every round.
  reference_answer: From 1 to 13 it is 12 posts, so the fast one needs 6 rounds. The slow one runs 6 posts from post
    1 and is at post 7.
  difficulty: 1
- key: middle-of-a-list-do-2-reason
  concept: middle-of-a-list
  kind: check
  dimension: application
  format: blanks
  prompt: The loop runs as long as `fast` and `fast.next` are both nodes. In each round, `slow` takes one step and
    `fast` takes two. The chain is 11 -> 22 -> 33 -> 44 -> 55 -> 66 -> None. Both start at node 11. Finish the trace.
  text: |-
    Round 1: slow is at 22, and fast is at 33.
    Round 2: slow is at {{33}}, and fast is at {{55}}
    Round 3: fast has gone past the end and is {{None}}
    The function returns slow. It is at node {{44}}
  decoys:
  - '66'
  replies:
  - piece: '66'
    gap: 2
    note: From 33, two steps lead over 44. Where do they end?
  - piece: '66'
    gap: 3
    note: From node 55, one step leads to 66. `fast` takes a second one.
  - piece: '33'
    gap: 4
    note: That is where `slow` was after round 2. Round 3 moves it too.
  reference_answer: With six nodes there are two in the middle, 33 and 44. This loop stops at the second one.
  difficulty: 2
- key: middle-of-a-list-do-3-rebuild
  concept: middle-of-a-list
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A chain should be cut in the middle later. Return the **first** of the two middle nodes if the number of nodes is even, and the one middle node if it is odd. The result is shown as the chain that starts at this node. There is at least one node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`.

    Examples: `cut_here(3 -> 5 -> 8 -> 9 -> None)` returns `5 -> 8 -> 9 -> None`, and `cut_here(3 -> 5 -> 8 -> None)` returns `5 -> 8 -> None`.
  code: true
  text: |-
    def cut_here(head):
        slow = fast = head
        while {{fast.next is not None}} and {{fast.next.next is not None}}:
            slow = {{slow.next}}
            fast = fast.next.next
        return slow
  decoys:
  - fast is not None
  - slow.next is not None
  - slow.next.next
  replies:
  - piece: fast is not None
    gap: 1
    note: With `fast.next is not None` beside it, this loop runs one round more when the number is even. `cut_here(3
      -> 5 -> None)` returns `5 -> None`.
  - piece: slow.next is not None
    gap: 2
    note: This looks at the wrong runner. The loop goes on when `fast` has run past the end, and None has no link.
      `cut_here(3 -> 5 -> None)` stops with an `AttributeError`.
  - piece: slow.next.next
    gap: 3
    note: Now `slow` is as fast as `fast` and goes to the end with it. `cut_here(3 -> 5 -> 8 -> None)` returns `8
      -> None`.
  reference_answer: '`fast` only runs when there is room for two more steps. So for four nodes it stops at the third,
    and `slow` stays at the second.'
  difficulty: 3
- key: middle-of-a-list-do-4-reason
  concept: middle-of-a-list
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'This loop looks for the middle: `while fast is not None and fast.next is not None`. In each round, `slow`
    takes one step and `fast` takes two. A chain has 8 nodes, with the numbers 1 to 8. At which node does `slow` stop?'
  options:
  - text: At node 5, the second of the two middle nodes
    correct: true
  - text: At node 4, the first of the two middle nodes
    note: After 3 rounds `slow` is at 4 and `fast` at 7. Node 7 has a next node, so the loop runs once more.
  - text: At node 8, because `fast` runs up to the end
    note: '`fast` gets to the end, but `slow` takes only one step in each round. How many rounds are there?'
  reference_answer: There are four rounds, so `slow` goes four steps from node 1 to node 5.
  difficulty: 2
- key: fast-and-slow-pointers-recall-1-reason
  concept: fast-and-slow-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A fast and a slow pointer start at the head of a chain. After some rounds, both stand for the same node.
    Why does that prove a loop?
  options:
  - text: Without a loop, two nodes never hold equal values
    note: They may well do so. But the test is about the same node and not about values.
  - text: Without a loop, the slow one could not move at all
    note: It moves in every chain. Which of the two would be further on in a chain that ends?
  - text: Without a loop, the fast one stays in front
    correct: true
  reference_answer: In a chain that ends, the fast one is further on after every round. Only a loop can bring it behind
    the slow one again.
  difficulty: 1
- key: fast-and-slow-pointers-recall-2-reason
  concept: fast-and-slow-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: '`fast` takes two steps in each round. Why does the loop test both `fast is not None` and `fast.next is
    not None`?'
  options:
  - text: The first or the second step could fail
    correct: true
  - text: One test is for `slow`, the other is for `fast`
    note: '`slow` walks where `fast` has already been. It never needs a test of its own.'
  - text: One test finds a loop, the other finds an end
    note: Both look for the end. A loop shows when the two pointers meet.
  reference_answer: With an odd number of nodes, `fast` stops at the last node, and `fast.next` is None. With an even
    number, `fast` itself becomes None.
  difficulty: 2
- key: fast-and-slow-pointers-solve-1-transfer
  concept: fast-and-slow-pointers
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    In a treasure hunt, `notes[i]` tells you which note to read after note `i`. The number -1 means that the hunt is over. You start at note 0, and there is at least one note. Return True if the hunt goes on for ever. Use only two variables and no set.

    Examples: `goes_on_for_ever([2, -1, 1])` returns `False`, and `goes_on_for_ever([1, 2, 1])` returns `True`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - (notes[slow])
  - - notes[(notes[fast])]
    - (notes[notes[fast]])
  - - fast == slow
    - not slow != fast
    - (slow == fast)
    - fast - slow == 0
    - slow - fast == 0
  text: |-
    def goes_on_for_ever(notes):
        slow = fast = 0
        while fast != -1 and notes[fast] != -1:
            slow = {{notes[slow]}}
            fast = {{notes[notes[fast]]}}
            if {{slow == fast}}:
                return True
        return False
  decoys:
  - slow + 1
  - notes[fast]
  - slow != fast
  replies:
  - piece: slow + 1
    gap: 1
    note: The next note is the one that `notes` names, and not the one beside it. Here `slow` counts on past the last
      note and never meets `fast`. For `goes_on_for_ever([2, -1, 0])` the loop `never ends`.
  - piece: notes[fast]
    gap: 2
    note: Now both are equally fast, so they are always at the same note. `goes_on_for_ever([1, -1])` returns `True`.
  - piece: slow != fast
    gap: 3
    note: Two runners at different notes prove nothing. `goes_on_for_ever([1, 2, -1])` returns `True`.
  reference_answer: Each note has exactly one next note, so this is a chain without any nodes. `notes[i]` does the
    work of `.next`.
  difficulty: 3
- key: fast-and-slow-pointers-solve-2-rebuild
  concept: fast-and-slow-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return in which round a fast and a slow pointer meet, or 0 if the chain has an end.
    `meeting_round(6 -> None)` should return `0`, but stops with an `AttributeError`. Find the line to fix. Each node
    has a `value` and a `next`. We write a chain that ends as `3 -> 5 -> None`, and a chain with a loop as `3 -> 5
    -> 8 -> back to 5`.
  code: true
  lines:
  - 'def meeting_round(head):'
  - '    slow = fast = head'
  - '    rounds = 0'
  - '    while fast is not None:'
  - '        rounds += 1'
  - |2-
            slow = slow.next
            fast = fast.next.next
  - |2-
            if slow is fast:
                return rounds
  - '    return 0'
  wrong: 3
  fix: '    while fast is not None and fast.next is not None:'
  decoys:
  - '    while fast.next is not None:'
  - '    while fast is not None and slow.next is not None:'
  replies:
  - piece: '    while fast.next is not None:'
    note: With an even number of nodes, `fast` itself becomes None, and None has no `next`. `meeting_round(6 -> 7
      -> None)` stops with an `AttributeError`.
  - piece: '    while fast is not None and slow.next is not None:'
    note: After round 1, `fast` is at the last node, but `slow` still has a next one. `meeting_round(6 -> 7 -> 8 ->
      None)` stops with an `AttributeError`.
  reference_answer: '`fast` takes two steps, so the node behind it must exist as well.'
  difficulty: 3
- key: fast-and-slow-pointers-solve-3-recognise
  concept: fast-and-slow-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: each web address in a table redirects to one other address, or to none. Does a visitor ever arrive?
    Task B: a number is changed again and again by the same fixed rule. Does the row of numbers repeat? What do the
    two tasks share?'
  options:
  - text: The items are sorted, so one look is enough
    note: Neither the addresses nor the numbers have an order that would help here.
  - text: The number of steps is known from the start
    note: If it were known, you could simply count. In both tasks you do not know how long the way is.
  - text: Each step leads to exactly one next step
    correct: true
  reference_answer: With one next step for each step, the way either ends or runs into a ring. Two speeds find out
    which, without a list of all the steps.
  difficulty: 2
- key: cycle-meeting-argument-recall-1-reason
  concept: cycle-meeting-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A fast pointer takes two steps in each round and a slow one takes one. Both are in the same ring. Why can
    the fast one never jump over the slow one?
  options:
  - text: It is stopped as soon as it comes close
    note: Nothing in the loop tests for "close". The loop tests only whether both are at the same node.
  - text: It gains exactly one node in each round
    correct: true
  - text: It visits every single node of the ring
    note: It takes two steps at once and passes over nodes. Think about the distance between the two.
  reference_answer: 'The gap falls by 1 in each round: 3, 2, 1, 0. A number that falls in steps of 1 cannot leave
    out the 0.'
  difficulty: 1
- key: cycle-meeting-argument-recall-2-reason
  concept: cycle-meeting-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A chain has n nodes and a loop. A slow and a fast pointer take one and two steps in each round. After how
    many rounds do they meet at the latest?
  options:
  - text: After 2n rounds
    note: The slow one needs fewer than n rounds to get into the ring. How large can the gap be then?
  - text: After n² rounds
    note: That would mean many full turns for each node. The gap falls in every round.
  - text: After n rounds
    correct: true
  reference_answer: The way into the ring and the largest gap in the ring together are at most as long as the chain.
    So the time is O(n).
  difficulty: 2
- key: cycle-meeting-argument-solve-1-rebuild
  concept: cycle-meeting-argument
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Return the value of the node where a loop begins, or -1 if the chain has an end. When a fast and a slow pointer have met, the slow one goes back to the head. Then both take one step at a time, and they meet again where the loop begins. Each node has a `value` and a `next`. We write a chain that ends as `3 -> 5 -> None`, and a chain with a loop as `3 -> 5 -> 8 -> back to 5`.

    Example: `loop_begins_at(1 -> 2 -> 3 -> 4 -> 5 -> back to 3)` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def loop_begins_at(head):
        slow = fast = head
        while fast is not None and fast.next is not None:
  - |2-
            slow = slow.next
            fast = fast.next.next
  - |2-
            if slow is fast:
                slow = head
  - |2-
                while slow is not fast:
                    slow = slow.next
                    fast = fast.next
                return slow.value
  - '    return -1'
  decoys:
  - |2-
                while slow is not fast:
                    slow = slow.next
                    fast = fast.next.next
                return slow.value
  - |2-
            if slow is fast:
                return slow.value
  replies:
  - piece: |2-
                  while slow is not fast:
                      slow = slow.next
                      fast = fast.next.next
                  return slow.value
    note: In the second part both must be equally fast. `loop_begins_at(1 -> 2 -> 3 -> 4 -> 5 -> back to 3)` returns
      `4`.
  - piece: |2-
              if slow is fast:
                  return slow.value
    note: They meet somewhere in the ring, and not always at its start. `loop_begins_at(1 -> 2 -> 3 -> 4 -> 5 -> back
      to 3)` returns `4`.
  reference_answer: At the meeting, the slow pointer has gone a number of steps that is a multiple of the ring length.
    So the rest of the way brings both to the start of the ring at the same time.
  difficulty: 4
- key: cycle-meeting-argument-solve-2-transfer
  concept: cycle-meeting-argument
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    The node `node` is part of a ring. Return how many nodes the ring has. We write a ring as `4 -> 6 -> 9 -> back to 4`.

    Example: `ring_size(4 -> 6 -> 9 -> back to 4)` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - node is not here
    - not here is node
    - not node is here
    - here != node
    - node != here
    - (here is not node)
  - - (here.next)
  - - count = count + 1
    - count = 1 + count
    - count+=1
  text: |-
    def ring_size(node):
        here = node.next
        count = 1
        while {{here is not node}}:
            here = {{here.next}}
            {{count += 1}}
        return count
  decoys:
  - here is not None
  - node.next
  - count = 1
  replies:
  - piece: here is not None
    gap: 1
    note: In a ring no link is None. For `ring_size(4 -> 6 -> back to 4)` the loop `never ends`.
  - piece: node.next
    gap: 2
    note: '`node` never moves, so `here` stays at the 6. For `ring_size(4 -> 6 -> 9 -> back to 4)` the loop `never
      ends`.'
  - piece: count = 1
    gap: 3
    note: This starts the count again in every round. `ring_size(4 -> 6 -> back to 4)` returns `1`.
  reference_answer: One pointer stays and the other walks once round. A ring has no None, so the only sign for "done"
    is the node where you started.
  difficulty: 3
- key: cycle-meeting-argument-solve-3-reason
  concept: cycle-meeting-argument
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: From the head of a chain it takes 4 steps to the first node of a ring. The ring has 6 nodes. A slow pointer
    takes 1 step in each round, and a fast one 2. Both start at the head. In which round do they meet for the first
    time after the start?
  answer: 6
  tolerance: 0
  reference_answer: 'After round 4, the slow one enters the ring. The fast one has gone 8 steps and is 4 nodes in
    front, so the gap is 6 - 4 = 2. Two rounds later they meet: round 6.'
  difficulty: 4
- key: middle-of-a-list-recall-1-reason
  concept: middle-of-a-list
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does the slow pointer stand in the middle when the fast pointer reaches the end of a chain?
  options:
  - text: It has gone half as many steps
    correct: true
  - text: It has waited at every other node
    note: It moves in every round. How many steps does each of the two take?
  - text: It has counted all of the nodes
    note: Nothing is counted. The two speeds do the work.
  reference_answer: In every round the fast one goes two steps and the slow one goes one. So the slow one has always
    gone half of the way.
  difficulty: 1
- key: middle-of-a-list-recall-2-reason
  concept: middle-of-a-list
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A chain has an even number of nodes, so two nodes lie in the middle. What decides which of the two a slow
    and a fast pointer find?
  options:
  - text: The values in the two nodes
    note: The loop never looks at a value. It only follows links.
  - text: The condition that stops the loop
    correct: true
  - text: The length of the whole chain
    note: 'All even lengths behave alike: for 4, 6 or 8 nodes the same code finds the same one of the two.'
  reference_answer: If the fast pointer may run past the end, the slow one makes one more step and stops at the second
    one. If it must stop before that, the result is the first one.
  difficulty: 2
- key: middle-of-a-list-solve-1-rebuild
  concept: middle-of-a-list
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    A class walks in one long line and is split into two groups. Cut the chain in the middle and return the two halves as a pair. If the number is odd, the first half gets one node more. There is at least one node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`.

    Example: `split_line(3 -> 5 -> 8 -> 9 -> 7 -> None)` returns `(3 -> 5 -> 8 -> None, 9 -> 7 -> None)`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def split_line(head):
        slow = fast = head
  - |2-
        while fast.next is not None and fast.next.next is not None:
            slow = slow.next
            fast = fast.next.next
  - '    second = slow.next'
  - '    slow.next = None'
  - '    return head, second'
  decoys:
  - '    return slow, second'
  - |2-
        while fast is not None and fast.next is not None:
            slow = slow.next
            fast = fast.next.next
  replies:
  - piece: '    return slow, second'
    note: '`slow` is the last node of the first half, not its first. `split_line(3 -> 5 -> 8 -> None)` returns `(5
      -> None, 8 -> None)`, and the 3 is missing.'
  - piece: |2-
          while fast is not None and fast.next is not None:
              slow = slow.next
              fast = fast.next.next
    note: For an even number, this loop stops at the second middle node. `split_line(3 -> 5 -> None)` returns `(3
      -> 5 -> None, None)`, so the halves are not equal.
  - piece: '    slow.next = None'
    before: '    second = slow.next'
    note: Now the link is cut before it has been saved. `split_line(3 -> 5 -> None)` returns `(3 -> None, None)`,
      and the 5 is lost.
  reference_answer: '`slow` is the last node of the first half. Save the link to the second half, and only then cut
    it.'
  difficulty: 3
- key: middle-of-a-list-solve-2-transfer
  concept: middle-of-a-list
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Dancers stand in a chain and should form pairs. Return True if nobody is left over. Do not count, and use only one pointer. For the empty chain, nobody is left over. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`.

    Examples: `all_in_pairs(3 -> 5 -> 8 -> 9 -> None)` returns `True`, and `all_in_pairs(3 -> 5 -> 8 -> None)` returns `False`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - fast and fast.next
    - not (fast is None or fast.next is None)
    - (fast is not None and fast.next is not None)
    - fast != None and fast.next != None
    - fast is not None and fast.next
  - - (fast.next.next)
  - - not fast
    - fast == None
    - (fast is None)
    - None is fast
  text: |-
    def all_in_pairs(head):
        fast = head
        while {{fast is not None and fast.next is not None}}:
            fast = {{fast.next.next}}
        return {{fast is None}}
  decoys:
  - fast is not None
  - fast.next
  - fast.next is None
  replies:
  - piece: fast is not None
    gap: 1
    note: At the last of three nodes, the second step does not exist. `all_in_pairs(3 -> 5 -> 8 -> None)` stops with
      an `AttributeError`.
  - piece: fast.next
    gap: 2
    note: With single steps, the pointer always stops at the last node. `all_in_pairs(3 -> 5 -> None)` returns `False`.
  - piece: fast.next is None
    gap: 3
    note: This is true at the last node, and there somebody is left over. `all_in_pairs(3 -> 5 -> 8 -> None)` returns
      `True`.
  reference_answer: With an even number, the pointer runs past the end. With an odd number, it stops at the last node.
  difficulty: 3
- key: middle-of-a-list-solve-3-rebuild
  concept: middle-of-a-list
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the second half of a chain. If the number of nodes is odd, the middle node belongs
    to it. `second_half(3 -> 5 -> 8 -> 9 -> None)` should return `8 -> 9 -> None`, but returns `5 -> 8 -> 9 -> None`.
    Find the line to fix. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`.
  code: true
  lines:
  - 'def second_half(head):'
  - '    slow, fast = head, head.next'
  - '    while fast is not None and fast.next is not None:'
  - '        slow = slow.next'
  - '        fast = fast.next.next'
  - '    return slow'
  wrong: 1
  fix: '    slow, fast = head, head'
  decoys:
  - '    slow, fast = head.next, head.next'
  - '    slow, fast = head.next, head'
  replies:
  - piece: '    slow, fast = head.next, head.next'
    note: Both start one node too late. For a single node there is nothing left. `second_half(4 -> None)` returns
      `None`.
  - piece: '    slow, fast = head.next, head'
    note: Now `slow` is one node too far on. `second_half(3 -> 5 -> 8 -> None)` returns `8 -> None`.
  reference_answer: Both must start at the same node. If `fast` starts one node ahead, it is at the end one round
    too early.
  difficulty: 3
- key: fast-and-slow-pointers-connect-1-reason
  concept: fast-and-slow-pointers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program must find out whether a chain has a loop. It may not change the chain, and memory is no problem.
    It must also tell at which node the loop begins, with as little code as possible. Which way fits, and why?
  options:
  - text: 'A set of seen values: the first repeat is the start'
    note: Two different nodes may hold the same value. Then this way finds a loop where there is none.
  - text: 'A set of seen nodes: the first repeat is the start'
    correct: true
  - text: 'Two pointers: they always meet at the start'
    note: They meet somewhere in the ring. To get to its start, you need a second walk.
  reference_answer: 'Look first, then store: the first node that is already in the set is where the loop begins. The
    price is O(n) memory, and that is allowed here.'
  difficulty: 3
- key: middle-of-a-list-connect-1-reason
  concept: middle-of-a-list
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A sorted chain has 1,000 nodes. Somebody wants to use binary search on it: find the middle with a slow
    and a fast pointer, compare, and go on in one half. Why does this not bring the speed of a binary search in a
    list?'
  options:
  - text: Getting to the middle takes a walk through the nodes
    correct: true
  - text: The nodes of a chain cannot be in sorted order
    note: They can. The order says which half to keep, just as in a list.
  - text: One comparison no longer rules out half of the nodes
    note: It still does. What does it cost to find the node that you compare?
  reference_answer: In a list, the middle is one step away. In a chain, the walks take about 1,000, then 500, then
    250 steps, and that adds up to O(n). A simple walk is as good.
  difficulty: 3
- key: fast-and-slow-pointers-distinguish-1
  concept: fast-and-slow-pointers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You may keep only two pointers, and you may not mark nodes. Is moving them at one and two steps enough
    for the job?
  groups:
    Two speeds are enough:
    - Do one-way web redirects go in a ring?
    - Find the middle, length unknown
    Two speeds are not enough:
    - Find a ring where nodes have 3 links out
    - Find the value that occurs most often
  replies:
  - piece: Do one-way web redirects go in a ring?
    note: Each address leads to at most one other, so in a ring the two meet.
  - piece: Find the middle, length unknown
    note: When the fast one reaches the end, the slow one is halfway.
  - piece: Find a ring where nodes have 3 links out
    note: With several ways out, the two can take different ways. Such a search needs marks.
  - piece: Find the value that occurs most often
    note: That needs a count for each value. Two pointers keep no counts.
  reference_answer: The two speeds work when each node leads to at most one next node, and the question is about
    the end, a ring or a place near halfway.
  difficulty: 3
- key: cycle-meeting-argument-distinguish-1
  concept: cycle-meeting-argument
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A ring has 8 posts. In each round, the slow runner takes 1 step and the fast one takes 3. Both are in
    the ring. The gap is the number of steps from the fast runner forward to the slow one. Sort the starting gaps.
  groups:
    They meet:
    - Gap 2
    - Gap 4
    - Gap 6
    They never meet:
    - Gap 1
    - Gap 3
    - Gap 5
  replies:
  - piece: Gap 2
    note: After one round the gap is 0.
  - piece: Gap 4
    note: The gap goes 4, 2, 0.
  - piece: Gap 6
    note: The gap goes 6, 4, 2, 0.
  - piece: Gap 1
    note: The gap goes 1, 7, 5, 3, 1 and never shows 0.
  - piece: Gap 3
    note: The gap goes 3, 1, 7, 5, 3 and never shows 0.
  - piece: Gap 5
    note: The gap goes 5, 3, 1, 7, 5 and never shows 0.
  reference_answer: The gap falls by 2 in each round, and it is counted around the ring, so after 1 comes 7. An
    even gap reaches 0. An odd gap stays odd for ever. With speeds 1 and 2 the gap falls by 1, so every gap reaches
    0.
  difficulty: 3
- key: middle-of-a-list-distinguish-1
  concept: middle-of-a-list
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Both pointers start at node 1, and the nodes are numbered from 1. Version A loops while `fast` and `fast.next`
    are nodes. Version B loops while `fast.next` and `fast.next.next` are nodes. Where does `slow` stop?
  text: '10 nodes, version A: node {{6}}

    10 nodes, version B: node {{5}}

    13 nodes, either version: node {{7}}'
  decoys:
  - '4'
  - '8'
  replies:
  - piece: '4'
    gap: 2
    note: After 3 rounds `fast` is at node 7. Nodes 8 and 9 exist, so version B runs once more.
  - piece: '8'
    gap: 3
    note: After 6 rounds `fast` is at node 13, and both versions stop there.
  - piece: '5'
    gap: 1
    note: Version A also runs when `fast` is at node 9, because node 10 follows. So it goes one round further than
      B.
  reference_answer: For an even length, version A gives the second of the two middle nodes and version B the first.
    For an odd length they give the same node.
  difficulty: 3
---

## Two runners find out what one cannot {#fast-and-slow-pointers}
<!-- locator: Idea 1 -->
<!-- concept: fast-and-slow-pointers -->
<!-- level: beginner -->

A path leads into a foggy park. Posts stand beside it, and from each post you see only the next one. All posts look alike. Somewhere in the fog the path may **end**. Or it may run into a **ring** and go round for ever.

One runner alone cannot tell. After 500 posts, the path may be long, or it may be a ring.

So two runners start together. In each round, Sam runs to the next post, and Rosa runs two posts further.

- If the path ends, Rosa comes to the end. There is no ring.
- If there is a ring, Rosa gets into it first and runs round and round. Later Sam gets into it too. Then Rosa comes up from **behind**, and at last both stand at the same post.

On a path that ends, Rosa stays in front. Only a ring lets them meet again.

What the parts stand for:

- a post is a **node**, and the way to the next post is its link
- Sam and Rosa are two names, `slow` and `fast`
- nobody has to mark the posts

<!-- level: intermediate -->

In code, each round moves `slow` by one link and `fast` by two.

```python
def has_loop(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

Take 1 -> 2 -> 3 -> 4 -> 5, and node 5 leads back to node 3:

- **Start:** both are at 1.
- **Round 1:** `slow` is at 2, `fast` at 3.
- **Round 2:** `slow` is at 3, `fast` at 5.
- **Round 3:** `slow` is at 4. `fast` goes from 5 to 3 and on to 4. They meet, so there is a loop.

Two details matter:

- **Two tests in the `while` line.** `fast` takes two steps at once, so both `fast` and `fast.next` must be real nodes.
- **`is` and not `==` on the values.** Two different nodes may hold the same value. The question is whether both names stand for the **same node**.

Compare only after the move. At the start both stand at the head, and that proves nothing.

<!-- level: advanced -->

The other way uses a set of the nodes that you have seen. It stops at the first node that comes twice, which is even the start of the loop. It takes O(n) time on average and O(n) memory. The two runners also take O(n) time, but only O(1) memory. This version is often called **Floyd's algorithm**, or the tortoise and the hare.

The method needs no list at all. It works for every rule that leads from one state to exactly one next state: a random number generator, a game that plays itself, or a table of redirects. If the states repeat, they form a ring, because the same state always has the same successor.

That is also the limit. If a node has several ways out, as in a graph, two runners can choose different ways. Then you need another method, one that marks the nodes.

The loop does not count anything, so you cannot give up "after enough steps" unless you know the length. The meeting is a proof, and a large number of steps is not.


## The gap shrinks by one {#cycle-meeting-argument}
<!-- locator: Idea 2 -->
<!-- concept: cycle-meeting-argument -->
<!-- level: beginner -->

Both runners are in the ring now. Rosa runs two posts in each round, and Sam runs one. Could Rosa jump over Sam again and again, so that they never stand at the same post?

Look at the **gap**: how many posts must Rosa still run to reach the post where Sam is now? Say it is 3.

- After one round, Rosa has run 2 posts, but Sam has run 1 away. The gap is 2.
- After the next round it is 1.
- After the next round it is 0. They stand at the same post.

In each round Rosa gains exactly one post. So the gap goes 3, 2, 1, 0 and cannot leave out the 0. That is why Rosa never jumps over Sam.

What the parts stand for:

- the gap is a number that falls by 1 in each round
- 0 means that both names stand for the same node

"Rosa is faster" is not enough as a reason. "Rosa gains exactly one" is.

<!-- level: intermediate -->

Follow the gap in a real chain. The posts are A to H. A and B lead into the ring C, D, E, F, G, H, and H leads back to C.

- **Round 2:** `slow` enters the ring at C. `fast` is already at E. To reach C, it must run on through F, G and H: the gap is 4.
- **Round 3:** `slow` at D, `fast` at G: gap 3.
- **Round 4:** `slow` at E, `fast` at C: gap 2.
- **Round 5:** `slow` at F, `fast` at E: gap 1.
- **Round 6:** both at G: gap 0.

How long can it take? Say `a` nodes lie before the ring, and the ring has `c` nodes. After `a` rounds, `slow` enters the ring. The gap is then at most `c - 1`, and it falls by 1 in each round. So they meet after at most `a + c - 1` rounds. That is less than the number of nodes.

If the whole chain is a ring, they start at the same node, and the next meeting comes after `c` rounds.

<!-- level: advanced -->

What if `fast` takes three steps? Then the gap falls by 2 in each round, and it can go from 1 to -1. From a gap of 3 in a ring of 8 nodes they never meet, because the gap stays odd. If both start at the **same** node, this cannot happen: after a number of rounds that is a multiple of `c`, and with both in the ring, they stand at the same node. So other speeds work too, but the short argument is lost.

The meeting also gives you the **start of the ring**. When they meet, `slow` has gone `s` steps and `fast` 2`s`. Both are at the same node, so the difference, `s`, is a multiple of `c`. Now set one name back to the head and let both go one step at a time. After `a` steps, the first is at the start of the ring. The other has gone `s + a` steps in all. That is the same node, because `s` steps are only full turns. So the two meet exactly there.


## When the fast one arrives, the slow one is halfway {#middle-of-a-list}
<!-- locator: Idea 3 -->
<!-- concept: middle-of-a-list -->
<!-- level: beginner -->

This time the path is straight and has an end. You want to put a bench at the post in the middle. You do not know how many posts there are.

You could walk to the end and count, then go back and walk half of the way. Or you send Rosa and Sam again.

Rosa runs twice as fast. When Rosa is at the last post, Sam has gone half of the way. So Sam stands in the **middle**.

With 9 posts, Rosa needs 4 rounds from post 1 to post 9. Sam is at post 5 then. Four posts lie before it, and four behind it.

With 8 posts there is no single middle. The posts 4 and 5 lie closest to it, and you must decide which one you want.

What the parts stand for:

- Rosa finds the end, and Sam marks the middle
- nobody counts, so you need not know the length

<!-- level: intermediate -->

The loop is the same as before. Only the comparison is gone, and the answer is `slow`.

```python
def middle(head):
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    return slow
```

- **Five nodes:** after 2 rounds, `fast` is at node 5, and `slow` is at node 3. This is the one middle.
- **Four nodes:** after round 1, `slow` is at 2 and `fast` at 3. After round 2, `slow` is at 3, and `fast` is None. The result is the **second** of the two middle nodes.

Sometimes you need the first of the two, for example to cut the chain behind it. Then stop one round earlier:

```python
    while fast.next is not None and fast.next.next is not None:
```

Now `fast` stops at node 3 of 4, and `slow` stays at 2. For five nodes nothing changes. This version needs at least one node, because it reads `fast.next` at once.

<!-- level: advanced -->

After r rounds, `slow` has gone r steps and `fast` 2r. With n nodes, the first version stops after ⌊n/2⌋ rounds, so `slow` is at place ⌊n/2⌋, counted from 0. The second version stops at place ⌊(n - 1)/2⌋. The two differ only when n is even.

Is this faster than counting first? Not in steps. Counting follows about n links and then n/2 more, and so do the two runners together. What you gain is one pass.

A typical use is merge sort for a chain: find the middle, cut there, sort both halves, merge. For the cut you need the **first** middle node. With two nodes, the first version would leave the first half with both of them, and the recursion would never end.

**Where the picture breaks down:** real runners pass every post on their way. Here `slow is fast` is tested only at the end of a round. In a ring, `fast` may stand at the node of `slow` between its two steps, and nobody notices. That does no harm: the gap still falls to 0 at the end of a round.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Cycle detection](https://en.wikipedia.org/wiki/Cycle_detection) on Wikipedia, with the search for the start of the ring and other methods.
- [Identity comparisons](https://docs.python.org/3/reference/expressions.html#is-not) in the Python reference, on the difference between `is` and `==`.
- On LeetCode: Linked List Cycle.
