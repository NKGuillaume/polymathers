---
slug: turn-the-arrows
title: Turn the arrows
objectives:
- Recognise when only the links of a chain must change
- Save a link before you overwrite it
- Turn a chain around with a loop and with recursion, and compare what they cost
concepts:
- reversing-links
- save-before-overwrite
- recursive-reversal
exercises:
- key: reversing-links-do-1-reason
  concept: reversing-links
  kind: check
  dimension: comprehension
  format: choice
  prompt: A trail goes from the Bridge to the Cave and on to the Mill. You turn only one sign, the one at the Cave,
    so that it points to the Bridge. Then it gets dark and you go home. A walker starts at the Bridge and follows
    the arrows. Where do they end up?
  options:
  - text: They reach the Mill, just as before
    note: The arrow from the Cave was the one that led to the Mill. Where does it point now?
  - text: They stop at the Cave, because the trail ends there
    note: A trail ends at a sign that points nowhere. The sign at the Cave points to a stop.
  - text: They go to and fro between Bridge and Cave
    correct: true
  reference_answer: The Bridge still points to the Cave, and the Cave points back. The sign at the Bridge must be
    changed too, so that it points nowhere.
  difficulty: 1
- key: reversing-links-do-2-reason
  concept: reversing-links
  kind: check
  dimension: application
  format: blanks
  prompt: The chain 4 -> 7 -> 9 -> None is turned around. `here` is the current node, and `before` is the node that
    comes in front of it. At the start, `here` is node 4 and `before` is None. Finish the trace.
  text: |-
    After round 1, node 4 points to {{None}}
    Now before is node 4, and here is node {{7}}
    After round 2, the node where here stood points to node {{4}}
    After round 3, here is None, and before is node {{9}}
  replies:
  - piece: '9'
    gap: 2
    note: Round 1 moves `here` by one node only. Which one comes after 4?
  - piece: '7'
    gap: 3
    note: That would be a node that points to itself. Which node came before it?
  - piece: '4'
    gap: 1
    note: Node 4 was the first one. Nothing comes before it.
  reference_answer: Each round turns one link. When `here` is None, all links are turned, and `before` is the new
    first node.
  difficulty: 2
- key: reversing-links-do-3-rebuild
  concept: reversing-links
  kind: check
  dimension: application
  format: order
  prompt: |-
    A chain of wagons should run the other way. Turn all links and return the new first node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `flip(3 -> 5 -> 8 -> None)` returns `8 -> 5 -> 3 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def flip(first):
        before, here = None, first
  - |2-
        while here is not None:
            rest = here.next
  - '        here.next = before'
  - |2-
            before = here
            here = rest
  - '    return before'
  decoys:
  - '    return here'
  - '        here.next = rest'
  replies:
  - piece: '    return here'
    note: The loop only ends when `here` is None. `flip(3 -> 5 -> None)` returns `None`.
  - piece: '        here.next = rest'
    note: This writes back the link that the node already has, so nothing is turned. `flip(3 -> 5 -> None)` returns
      `5 -> None`.
  - piece: |2-
              before = here
              here = rest
    before: '        here.next = before'
    note: Here the names move on before the link is turned. The 3 keeps its link to the 5, and the 5 gets a link to
      the 3. For `flip(3 -> 5 -> None)` the loop `never ends`.
  reference_answer: Save the link, turn it, then move both names on by one node.
  difficulty: 2
- key: reversing-links-do-4-reason
  concept: reversing-links
  kind: check
  dimension: comprehension
  format: choice
  prompt: The variable `head` stands for the first node of 3 -> 5 -> 8 -> None. A program calls `turned = turn_around(head)`,
    which turns all links in place. Then somebody prints the chain that starts at `head`. What do they see?
  options:
  - text: The numbers 8, 5, 3
    note: That is the chain from `turned`. The name `head` still stands for the same node as before.
  - text: Only the 3
    correct: true
  - text: The numbers 3, 5, 8
    note: That would need the old links. Node 3 has a new one.
  reference_answer: '`head` still leads to node 3, but this node is the last one now, and its link is None. That is
    why the function returns the new first node.'
  difficulty: 3
- key: save-before-overwrite-do-1-reason
  concept: save-before-overwrite
  kind: check
  dimension: comprehension
  format: choice
  prompt: You are turning the signs on the trail Gate, Well, Oak, Hut, in this order. You stand at the Oak. "Hut"
    is on your slip of paper, and you have just turned the sign to the Well. Now the wind takes the slip away. Which
    stops can you still reach by following arrows?
  options:
  - text: The Hut
    note: The arrow at the Oak led there until a moment ago. Where does it point now?
  - text: None of the others
    note: The signs behind you have been turned already. Follow the one at the Oak.
  - text: Well and Gate
    correct: true
  reference_answer: The turned part is safe, but nothing leads to the rest any more. Until you have moved on, the
    slip is the only thing that knows the Hut.
  difficulty: 1
- key: save-before-overwrite-do-2-reason
  concept: save-before-overwrite
  kind: check
  dimension: application
  format: blanks
  prompt: A program should turn the chain 4 -> 6 -> 9 -> 5 -> None. In its loop, the line `here.next = before` comes
    too early, before `rest = here.next`. Follow the first round.
  text: |-
    At the start, here is node 4 and before is None.
    here.next = before sets the link of node 4 to {{None}}
    rest = here.next now reads this new link.
    before = here, and here = rest: the loop ends after round {{1}}
    The result is a chain with one node, and its value is {{4}}
    Number of nodes that are lost: {{3}}
  decoys:
  - '6'
  replies:
  - piece: '6'
    gap: 1
    note: '`before` is None in the first round. Its value is written into the link.'
  - piece: '6'
    gap: 3
    note: The function returns `before`. Which node is that after the first round?
  - piece: '4'
    gap: 2
    note: Four rounds would need four nodes that `here` can reach. What is `rest` after the first round?
  reference_answer: The nodes 6, 9 and 5 still hold their values, but no name and no link leads to them from the program.
  difficulty: 2
- key: save-before-overwrite-do-3-rebuild
  concept: save-before-overwrite
  kind: check
  dimension: application
  format: order
  prompt: |-
    Two people at the front of a queue change places. Swap the first two nodes of a chain by changing links, and return the new first node. A chain with fewer than two nodes stays as it is. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `swap_first_two(3 -> 5 -> 8 -> 9 -> None)` returns `5 -> 3 -> 8 -> 9 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def swap_first_two(head):
        if head is None or head.next is None:
            return head
  - '    second = head.next'
  - '    head.next = second.next'
  - '    second.next = head'
  - '    return second'
  decoys:
  - '    head.next = second'
  - '    return head'
  replies:
  - piece: '    head.next = second'
    note: The first node already points to the second one, so this changes nothing. Then the two nodes point at each
      other. `swap_first_two(3 -> 5 -> 8 -> None)` returns `5 -> 3 -> back to 5`.
  - piece: '    return head'
    note: After the swap, `head` is the second node. `swap_first_two(3 -> 5 -> 8 -> None)` returns `3 -> 8 -> None`,
      and the 5 is missing.
  - piece: '    second.next = head'
    before: '    head.next = second.next'
    note: Now the link to the 8 is overwritten before anybody has read it. `swap_first_two(3 -> 5 -> 8 -> None)` returns
      `5 -> 3 -> back to 3`.
  reference_answer: The first line saves the second node. Then the first node takes over the link to the rest. Only
    after that may the link of the second node be overwritten.
  difficulty: 3
- key: save-before-overwrite-do-4-reason
  concept: save-before-overwrite
  kind: check
  dimension: comprehension
  format: choice
  prompt: A developer turns a chain in place and wants to do without the variable `rest`. The loop does `here.next
    = before`, then `before = here`, and then `here = before.next`. What is wrong with the last line?
  options:
  - text: It leads back into the turned part
    correct: true
  - text: It skips a node on the way to the end
    note: To skip a node, it would have to go forward. The link was changed two lines earlier. Where does it point?
  - text: It needs more memory than a variable would
    note: A link and a variable each hold one reference. Look at where this link points.
  reference_answer: '`before` is now the node that has just been turned, and its link points to the node in front
    of it. In the first round that is None, so the loop ends after one node.'
  difficulty: 3
- key: recursive-reversal-do-1-reason
  concept: recursive-reversal
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A trail has five stops in a row: Lake, Mill, Cave, Farm and Inn. A helper stands at each stop and asks
    the next one to turn the rest first. The helper at the Cave gets the answer: "It starts at the Inn." Which sign
    does this helper now turn to point to the Cave?'
  options:
  - text: The one at the Inn
    note: The Inn is the start of the turned trail. Its sign already points to the Farm.
  - text: The one at the Farm
    correct: true
  - text: The one at the Mill
    note: The Mill comes before the Cave. The Mill has a helper of its own, who is still waiting.
  reference_answer: The turned rest goes from the Inn to the Farm and ends there. So the Cave is added behind the
    Farm.
  difficulty: 1
- key: recursive-reversal-do-2-reason
  concept: recursive-reversal
  kind: check
  dimension: application
  format: blanks
  prompt: 'The function below turns the chain 4 -> 6 -> 9 -> None. Each call first calls itself for the rest: `new_head
    = turn(head.next)`. Then it runs `head.next.next = head` and `head.next = None`, and returns `new_head`. Finish
    the trace.'
  text: |-
    The call for node 9 has no rest. It returns node {{9}}
    The call for node 6 goes on. Now node 9 points to node {{6}}
    The link of node 6 becomes {{None}}
    The call for node 4 goes on. Now node 6 points to node {{4}}
    The link of node 4 becomes None as well.
  replies:
  - piece: '6'
    gap: 1
    note: Node 6 belongs to the call before it, which is still waiting.
  - piece: '4'
    gap: 2
    note: '`head` is node 6 in this call. `head.next.next = head` lets node 9 point to it.'
  - piece: '9'
    gap: 3
    note: That was the old link. The line `head.next = None` has just replaced it.
  reference_answer: The links are turned from the back to the front. Every call hands the same node 9 to the call
    above it.
  difficulty: 2
- key: recursive-reversal-do-3-rebuild
  concept: recursive-reversal
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Turn a chain around with recursion and return the new first node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `turn(3 -> 5 -> 8 -> None)` returns `8 -> 5 -> 3 -> None`.
  code: true
  text: |-
    def turn(head):
        if head is None or {{head.next is None}}:
            return head
        new_head = {{turn(head.next)}}
        {{head.next.next}} = head
        head.next = {{None}}
        return new_head
  decoys:
  - new_head.next
  - turn(head)
  - new_head
  replies:
  - piece: new_head.next
    gap: 3
    note: '`new_head` is the first node of the turned rest, and `head` belongs behind the last one. `turn(3 -> 5 ->
      8 -> None)` returns `8 -> 3 -> None`, and the 5 is lost.'
  - piece: turn(head)
    gap: 2
    note: This call gets the same chain again, so it never comes to an end. `turn(3 -> 5 -> None)` stops with a `RecursionError`.
  - piece: new_head
    gap: 4
    note: Now the last node points to the first one, and the chain has no end. `turn(3 -> 5 -> None)` returns `5 ->
      3 -> back to 5`.
  reference_answer: The call for the rest comes first. After it, the node behind `head` is the last one of the turned
    rest, and `head` is added there.
  difficulty: 3
- key: recursive-reversal-do-4-reason
  concept: recursive-reversal
  kind: check
  dimension: comprehension
  format: choice
  prompt: A log is a chain of 50,000 nodes and must be turned around in Python. You have one version with a loop and
    one with recursion, and both passed all tests with short chains. Which one do you take, and why?
  options:
  - text: The recursion, because its code has fewer lines to run
    note: The number of lines in the text says little. Each node costs a whole call here.
  - text: The loop, because 50,000 calls are too many
    correct: true
  - text: Either one, because both take O(n) time
    note: The time grows in the same way. What about the memory for calls that are not finished?
  reference_answer: Every waiting call takes memory, and Python stops at about 1,000 of them by default. The loop
    needs three names for any length.
  difficulty: 2
- key: reversing-links-recall-1-reason
  concept: reversing-links
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A loop turns all links of a chain in place. It uses `before` for the node in front of the current one. Why
    does `before` start as None?
  options:
  - text: The old first node will be the last one
    correct: true
  - text: Python needs some value here, and any would do
    note: The value None is not a filler. It is written into a link in the first round.
  - text: The loop must stop at once when the chain has only one node
    note: With one node, the loop runs once. Look at what it writes into the link of this node.
  reference_answer: In the first round, `here.next = before` sets the end of the turned chain. Without this None,
    the chain would have no end.
  difficulty: 1
- key: reversing-links-recall-2-reason
  concept: reversing-links
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A chain with n nodes is turned around in place with a loop. How much time and how much extra memory does
    that take?
  options:
  - text: O(n) time and O(n) memory
    note: That is the cost if you copy the values first. Here the nodes stay, and only a few names are added.
  - text: O(n²) time and O(1) memory
    note: That would mean a new walk for each node. The loop goes through the chain only once.
  - text: O(n) time and O(1) memory
    correct: true
  reference_answer: 'Each node is visited once. Three names are enough: the current node, the one before it, and the
    saved rest.'
  difficulty: 1
- key: reversing-links-solve-1-rebuild
  concept: reversing-links
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A playlist is a chain of songs. This function should turn it around and return the new first node. `play_backwards(3
    -> 5 -> 8 -> None)` should return `8 -> 5 -> 3 -> None`, but returns `5 -> 3 -> None`. Find the line to fix. Each
    node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.
  code: true
  lines:
  - 'def play_backwards(song):'
  - '    earlier = None'
  - '    while song.next is not None:'
  - '        later = song.next'
  - '        song.next = earlier'
  - '        earlier = song'
  - '        song = later'
  - '    return earlier'
  wrong: 2
  fix: '    while song is not None:'
  decoys:
  - '    while earlier is not None:'
  - '    while song is not None and song.next is not None:'
  replies:
  - piece: '    while earlier is not None:'
    note: '`earlier` starts as None, so the loop does not run at all. `play_backwards(3 -> 5 -> None)` returns `None`.'
  - piece: '    while song is not None and song.next is not None:'
    note: Now the empty chain works, but the last node is still left out. `play_backwards(3 -> 5 -> None)` returns
      `3 -> None`.
  reference_answer: The loop must also turn the link of the last node. It may only stop when `song` has run past the
    end.
  difficulty: 2
- key: reversing-links-solve-2-transfer
  concept: reversing-links
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Return a **new** chain with the same values in the opposite order. The old chain must stay as it is, so no link of it may change. `Node(value, next)` makes a new node. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `mirrored(3 -> 5 -> 8 -> None)` returns `8 -> 5 -> 3 -> None`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - Node(node.value, next=result)
    - Node(value=node.value, next=result)
  - - (node.next)
  - - (result)
  text: |-
    def mirrored(node):
        result = None
        while node is not None:
            result = {{Node(node.value, result)}}
            node = {{node.next}}
        return {{result}}
  decoys:
  - Node(node.value, node)
  - result.next
  - node
  replies:
  - piece: Node(node.value, node)
    gap: 1
    note: The new node points into the old chain, and the result so far is lost. `mirrored(3 -> 5 -> None)` returns
      `5 -> 5 -> None`.
  - piece: result.next
    gap: 2
    note: This walks through the result and not through the old chain. `mirrored(3 -> 5 -> None)` returns `3 -> None`.
  - piece: node
    gap: 3
    note: The loop ends when `node` is None. `mirrored(3 -> 5 -> None)` returns `None`.
  reference_answer: Each new node goes to the front of the result and points to what was there before. So the value
    that is read last stands first.
  difficulty: 3
- key: reversing-links-solve-3-recognise
  concept: reversing-links
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: a train of linked wagons gets its engine at the other end, and from now on it runs that way. Task
    B: a chain of versions leads from new to old, and from now on every program should walk it from old to new. What
    do the two tasks share?'
  options:
  - text: The items stay, and every link changes its direction
    correct: true
  - text: The values must be sorted, and the links stay as they are
    note: Nobody asks for an order by size. Think about which part of each node is different afterwards.
  - text: The last item has to be found, and the rest stays as it is
    note: Finding the end is not enough. Which way would you go from there?
  reference_answer: 'That is the clue for turning a chain around in place: the same nodes, and a new direction for
    good.'
  difficulty: 2
- key: save-before-overwrite-recall-1-reason
  concept: save-before-overwrite
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program walks through a chain and overwrites `here.next`. Why should it copy `here.next` into another
    variable first?
  options:
  - text: Python does not let you change a link that is in use
    note: Python lets you overwrite it at any time, without a warning. That is what makes the mistake so hard to see.
  - text: The value of the next node would be deleted at once
    note: The line changes a link in the current node. What can you no longer do afterwards?
  - text: It is the only way to the rest of the chain
    correct: true
  reference_answer: After the link has been overwritten, nothing leads to the following nodes, unless some name still
    stands for them.
  difficulty: 1
- key: save-before-overwrite-recall-2-reason
  concept: save-before-overwrite
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The line `here.next = before` runs too early, and the nodes behind `here` are lost. How does a Python program
    show this mistake?
  options:
  - text: It stops with an `AttributeError` at this line
    note: The line is a normal assignment to a node that exists. Nothing in it fails.
  - text: The result is too short, without any error
    correct: true
  - text: The loop never ends
    note: The next node is read from the new link. In the first round, that is None. What does the loop do then?
  reference_answer: This is why a test should compare the whole chain, or at least its length, and not only its first
    node.
  difficulty: 2
- key: save-before-overwrite-solve-1-rebuild
  concept: save-before-overwrite
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Two piles of cards are chains. This function should take one card after the other from `source` and put
    it on top of `target`. `pour(3 -> 5 -> 8 -> None, None)` should return `8 -> 5 -> 3 -> None`, but returns `3 ->
    None`. Find the line to fix. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the
    empty chain is `None`.
  code: true
  lines:
  - 'def pour(source, target):'
  - '    while source is not None:'
  - '        rest = source.next'
  - '        source.next = target'
  - '        target = source'
  - '        source = source.next'
  - '    return target'
  wrong: 5
  fix: '        source = rest'
  decoys:
  - '        source = target'
  - '        source = rest.next'
  replies:
  - piece: '        source = target'
    note: Now `source` is the card that has just been moved. It gets a link to itself, and the loop goes on with it
      for ever. For `pour(3 -> 5 -> None, None)` the loop `never ends`.
  - piece: '        source = rest.next'
    note: This jumps over a card. After the 3 it takes the 8, and then `rest` is None. `pour(3 -> 5 -> 8 -> None,
      None)` stops with an `AttributeError`.
  reference_answer: The way to the next card is in `rest`. The link of the card itself leads to the target pile by
    then.
  difficulty: 3
- key: save-before-overwrite-solve-2-transfer
  concept: save-before-overwrite
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Turn only the first `count` nodes of a chain around. The rest follows behind them as before. `count` is at least 1 and may be larger than the chain. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `turn_first(3 -> 5 -> 8 -> 9 -> None, 3)` returns `8 -> 5 -> 3 -> 9 -> None`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - (here.next)
  - - (before)
  - - rest
    - (here)
  text: |-
    def turn_first(head, count):
        if head is None:
            return None
        before, here = None, head
        while here is not None and count > 0:
            rest = {{here.next}}
            here.next = {{before}}
            before, here = here, rest
            count -= 1
        head.next = {{here}}
        return before
  decoys:
  - None
  replies:
  - piece: here
    gap: 2
    note: Now each node points to itself, and no node leads to the one before it. `turn_first(3 -> 5 -> 8 -> None,
      2)` returns `5 -> back to 5`.
  - piece: before
    gap: 3
    note: Now the end of the turned part points to its own start. `turn_first(3 -> 5 -> 8 -> None, 2)` returns `5
      -> 3 -> back to 5`.
  - piece: None
    gap: 3
    note: The turned part is right, but the rest is cut off. `turn_first(3 -> 5 -> 8 -> None, 2)` returns `5 -> 3
      -> None`.
  reference_answer: After the loop, `head` is the last node of the turned part, and `here` is the first node of the
    rest. One more link joins them.
  difficulty: 4
- key: save-before-overwrite-solve-3-reason
  concept: save-before-overwrite
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chain has 8 nodes. The name `head` stands for the first node, and the name `mark` for the fifth. Then
    the line `head.next = None` runs. How many of the 8 nodes can the program still reach through a name or through
    links?
  answer: 5
  tolerance: 0
  unit: nodes
  reference_answer: '`head` leads to node 1 only. `mark` leads to the nodes 5, 6, 7 and 8. The nodes 2, 3 and 4 are
    lost.'
  difficulty: 3
- key: recursive-reversal-recall-1-reason
  concept: recursive-reversal
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A recursive function turns a chain around. For which chains does it return at once, without another call?
  options:
  - text: Only for an empty chain
    note: Then the call for the last node would go on and read the link of None. Does a single node need any turning?
  - text: For a chain that is already turned
    note: The function cannot see that. It would have to compare the chain with the old one.
  - text: For a chain with no node or one node
    correct: true
  reference_answer: Both are their own mirror image. The call for the last node returns this node, and it becomes
    the new first one.
  difficulty: 1
- key: recursive-reversal-recall-2-reason
  concept: recursive-reversal
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a recursive function that turns a chain, the line `head.next = None` is missing. The line `head.next.next
    = head` is there. What is wrong with the result for 3 -> 5 -> None?
  options:
  - text: Nodes 3 and 5 point at each other
    correct: true
  - text: Node 3 is missing in the result
    note: Node 5 points to node 3, so it is there. Where does node 3 still point?
  - text: The chain comes back unchanged
    note: 'The link of node 5 was changed: it now points to node 3.'
  reference_answer: Node 3 keeps its old link to node 5, so the chain has no end. A walk through it goes 5, 3, 5,
    3 and so on.
  difficulty: 2
- key: recursive-reversal-solve-1-rebuild
  concept: recursive-reversal
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    This function turns a chain without a loop. `done` is the part that is already turned, and `rest` is the part that is still to do. The first call gets None for `done`. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `move_over(3 -> 5 -> 8 -> None, None)` returns `8 -> 5 -> 3 -> None`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def move_over(rest, done):
        if rest is None:
            return done
  - '    later = rest.next'
  - '    rest.next = done'
  - '    return move_over(later, rest)'
  decoys:
  - '    return move_over(rest.next, rest)'
  - '    return move_over(later, done)'
  replies:
  - piece: '    return move_over(rest.next, rest)'
    note: The link was overwritten one line before, so `rest.next` is the turned part and not the next node. `move_over(3
      -> 5 -> 8 -> None, None)` returns `3 -> None`.
  - piece: '    return move_over(later, done)'
    note: The node that has just been turned is not handed on. `move_over(3 -> 5 -> 8 -> None, None)` returns `None`.
  - piece: '    rest.next = done'
    before: '    later = rest.next'
    note: Now `later` reads the new link and not the old one. `move_over(3 -> 5 -> 8 -> None, None)` returns `3 ->
      None`.
  reference_answer: 'Each call moves one node from the rest to the front of the turned part. It is the loop with other
    words: the two values are handed to the next call.'
  difficulty: 3
- key: recursive-reversal-solve-2-transfer
  concept: recursive-reversal
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Return the values of a chain as a Python list, the last value first. The links stay as they are. Use recursion. Each node has a `value` and a `next`. We write a chain as `3 -> 5 -> None`, and the empty chain is `None`.

    Example: `from_the_back(3 -> 5 -> 8 -> None)` returns `[8, 5, 3]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - list()
    - '[ ]'
  - - (from_the_back(node.next))
  - - list([node.value])
    - ([node.value])
  text: |-
    def from_the_back(node):
        if node is None:
            return {{[]}}
        return {{from_the_back(node.next)}} + {{[node.value]}}
  decoys:
  - None
  - from_the_back(node)
  - node.value
  replies:
  - piece: None
    gap: 1
    note: None and a list cannot be added. `from_the_back(3 -> 5 -> None)` stops with a `TypeError`.
  - piece: from_the_back(node)
    gap: 2
    note: This call gets the same node again and never reaches the end. `from_the_back(3 -> 5 -> None)` stops with
      a `RecursionError`.
  - piece: node.value
    gap: 3
    note: A number cannot be added to a list. It needs a list of its own. `from_the_back(3 -> 5 -> None)` stops with
      a `TypeError`.
  reference_answer: First comes everything behind the node, already from back to front, and then the value of the
    node itself. For an empty chain there is nothing to list.
  difficulty: 3
- key: recursive-reversal-solve-3-rebuild
  concept: recursive-reversal
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A chain of stations is turned around with recursion. `way_back(3 -> 5 -> 8 -> None)` should return `8 ->
    5 -> 3 -> None`, but returns `8 -> None`. Find the line to fix. Each node has a `value` and a `next`. We write
    a chain as `3 -> 5 -> None`, and the empty chain is `None`.
  code: true
  lines:
  - 'def way_back(station):'
  - |2-
        if station is None or station.next is None:
            return station
  - '    start = way_back(station.next)'
  - '    station.next.next = station'
  - '    start.next = None'
  - '    return start'
  wrong: 4
  fix: '    station.next = None'
  decoys:
  - '    station = None'
  - '    station.next.next = None'
  replies:
  - piece: '    station = None'
    note: This changes only the name `station` and no link. `way_back(3 -> 5 -> None)` returns `5 -> 3 -> back to
      5`.
  - piece: '    station.next.next = None'
    note: This removes the link that the line before has just set. `way_back(3 -> 5 -> None)` returns `5 -> None`.
  reference_answer: The end of the turned chain is `station`, so its link must become None. `start` is the other end.
  difficulty: 3
- key: reversing-links-connect-1-reason
  concept: reversing-links
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You need the values of a chain from back to front, once, and other programs use the same chain at the same
    time. One way puts the values on a stack and takes them off. The other way turns the links. Which one fits here,
    and what does it cost?
  options:
  - text: The turned links, with O(1) extra memory
    note: The memory is right. But what do the other programs find while the links are turned?
  - text: The stack, with O(n) extra memory
    correct: true
  - text: The stack, with O(1) extra memory
    note: The choice is right. How many values lie on the stack when you reach the end of the chain?
  reference_answer: A stack gives back last what was put on first, so the order turns around. The chain stays as it
    is, and the price is a copy of n values.
  difficulty: 3
- key: save-before-overwrite-connect-1-recognise
  concept: save-before-overwrite
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A Python list can be turned around with two pointers that start at both ends and swap their values. Why
    does that not work directly on a chain in which each node knows only the next one?
  options:
  - text: Two names cannot stand for nodes of the same chain
    note: They can. `here` and `before` do exactly that.
  - text: From the last node there is no link back
    correct: true
  - text: The values of a node cannot be swapped
    note: A value can be overwritten just like a link. Think about how the right pointer would move.
  reference_answer: The right pointer must move to the left, and a chain has links in one direction only. So the loop
    walks forward and turns each link as it goes.
  difficulty: 3
- key: reversing-links-distinguish-1
  concept: reversing-links
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You have one chain whose links lead one way. For each job, should you turn its links in place, or must
    the links stay as they are?
  groups:
    Turn the links in place:
    - It must run backwards from now on
    - Reverse it with three names of memory
    Leave the links as they are:
    - Print it backwards while others read it
    - Make a reversed copy, keep the old one
  replies:
  - piece: It must run backwards from now on
    note: The chain itself should change, and nobody needs the old direction.
  - piece: Reverse it with three names of memory
    note: There is no room for a copy, so the links of the old nodes must change.
  - piece: Print it backwards while others read it
    note: The others would find a half turned chain. Put the values on a stack.
  - piece: Make a reversed copy, keep the old one
    note: The old chain stays, so you build new nodes and change no old link.
  reference_answer: Turning the links changes the chain for everybody who holds a name for it. That is wanted when
    the chain itself should run the other way, and harmful when you only want to read it backwards.
  difficulty: 3
- key: save-before-overwrite-distinguish-1
  concept: save-before-overwrite
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A loop turns the chain 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> None in place. `head` still stands for node
    1. Exactly three full rounds have run. Count the nodes that a walk reaches from each name, the first one included.
  text: 'From before: {{3}} nodes

    From here: {{4}} nodes

    Number of nodes from head: {{1}}'
  decoys:
  - '7'
  - '2'
  replies:
  - piece: '7'
    gap: 2
    note: The link from node 3 to node 4 has been turned back. A walk from node 4 only goes forward.
  - piece: '7'
    gap: 3
    note: Node 1 was turned in the first round, and now it points to None.
  - piece: '2'
    gap: 1
    note: After three rounds, `before` is node 3, and it leads over node 2 to node 1.
  reference_answer: The turned part is 3 -> 2 -> 1, and the rest is 4 -> 5 -> 6 -> 7. Saving the link before each
    change is what keeps the second part reachable.
  difficulty: 3
- key: recursive-reversal-distinguish-1
  concept: recursive-reversal
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A recursive function turns 1 -> 2 -> 3 -> 4 -> 5 -> None. Each call waits for the call for the rest, then
    turns one link. Look at the moment when the call for node 3 has just returned.
  text: 'Node 5 points to node {{4}}

    The link of node 3 is {{None}}

    Node 2 points to node {{3}}'
  decoys:
  - '1'
  - '5'
  replies:
  - piece: '1'
    gap: 3
    note: A loop would have turned node 2 by now. The recursion starts at the far end, and the call for node 2 is
      still waiting.
  - piece: '5'
    gap: 1
    note: That is the old direction. The call for node 4 has turned it round.
  - piece: '1'
    gap: 1
    note: Node 1 comes last of all. It is nowhere near node 5 at this moment.
  reference_answer: 'The part behind node 2 is turned: 5 -> 4 -> 3 -> None. Nodes 1 and 2 still have their old links.
    A loop turns from the front, this recursion from the back.'
  difficulty: 3
---

## Turn one arrow, then walk on {#reversing-links}
<!-- locator: Idea 1 -->
<!-- concept: reversing-links -->
<!-- level: beginner -->

A forest trail has four stops: Gate, Well, Oak and Hut. At each stop stands a sign, and its arrow points to the next stop. The sign at the Hut points nowhere, because the trail ends there.

In winter, people should walk the trail the other way round. No stop has to move. You walk the trail once, and at each stop you turn the arrow to the stop that you have **come from**:

- At the Gate you have come from nowhere, so its arrow now points nowhere.
- The Well now points to the Gate.
- The Oak now points to the Well.
- The Hut now points to the Oak, and the trail starts here.

What the parts stand for:

- a stop is a **node** of a linked list
- its arrow is the link `next`, and "nowhere" is `None`
- the stop that you have come from is a variable, `before`

The clue: the same items stay, and only their **direction** changes. So change links and not values.

<!-- level: intermediate -->

A program walks the same trail with two names. `here` is the node where you stand, and `before` is the one you have come from.

```python
def turn_around(head):
    before = None
    here = head
    while here is not None:
        rest = here.next
        here.next = before
        before = here
        here = rest
    return before
```

Take the chain 3 -> 5 -> 8 -> None:

- **Start:** `before` is None, and `here` is node 3.
- **Round 1:** node 3 now points to None. `before` is 3, `here` is 5.
- **Round 2:** node 5 now points to 3. `before` is 5, `here` is 8.
- **Round 3:** node 8 now points to 5. `before` is 8, `here` is None.

The loop ends when `here` has run past the last node. So the new first node is not `here` but `before`, and the result is 8 -> 5 -> 3 -> None.

The empty chain needs no rule of its own. The loop does not run, and `before` is still None.

<!-- level: advanced -->

Before every round, two chains exist. The turned part starts at `before`, and the untouched part starts at `here`. Each node is in exactly one of them. A round moves one node from the second chain to the front of the first. At the end the untouched part is empty, so the turned part holds all nodes, the last one first.

Each node is visited once, so the time is O(n). The extra memory is O(1), because three names are enough for any length. Copying the values into a Python list and building a new chain also takes O(n) time, but O(n) memory too.

The change happens **in place**. Every other name for the old first node still leads to that node, and it is now the last one. After `turn_around(head)`, a walk from `head` shows a single value.

A near miss: you want to **print** a chain from back to front, once. Then leave the links alone. Put the values on a stack and take them off again. Turning the links only for this would change the chain for everybody who uses it.


## Note the next stop before you turn the sign {#save-before-overwrite}
<!-- locator: Idea 2 -->
<!-- concept: save-before-overwrite -->
<!-- level: beginner -->

There is thick fog, and you stand at the Well. The arrow on its sign is the only thing that tells you where the trail goes on.

You turn the arrow at once, and now it points to the Gate. But where was the Oak? No sign that you can reach leads there any more. The Oak and the Hut still stand in the forest, and you will not find them again.

So work in a fixed order:

1. Write the next stop on a slip of paper: "Oak".
2. Turn the arrow back to the Gate.
3. Go to the stop on the slip.

What the parts stand for:

- the slip is the variable `rest`
- turning the arrow **overwrites** `next`, and the old link is gone
- a stop that no sign leads to is a node that the program cannot reach

The rule: before you overwrite the only link to something, save it.

<!-- level: intermediate -->

In the program, the slip is the line `rest = here.next`. See what happens when it comes one line too late:

```python
        here.next = before
        rest = here.next
```

With 3 -> 5 -> 8 -> None, the first line sets the link of node 3 to None. The second line then reads this **new** link, so `rest` is None. The loop ends after one round, and the result is 3 -> None. Nodes 5 and 8 are lost, and Python reports no error.

In the right order, each line overwrites something that has been saved just before:

- `rest = here.next` saves the link.
- `here.next = before` overwrites the link. It is safe in `rest`.
- `before = here` overwrites `before`. The old value is safe in `here.next`.
- `here = rest` overwrites `here`. The old value is safe in `before`.

You can use this to check any code that changes links. At each line, ask what it overwrites, and where the old value is kept.

<!-- level: advanced -->

Python can do the three changes in one line:

```python
here.next, before, here = before, here, here.next
```

Python first works out all values on the right, so the old link is saved without a name. Then it assigns from left to right, and here the order matters again. With `here, here.next, before = here.next, before, here`, the name `here` moves first. The link of the wrong node is changed, and at the last node the program stops with an `AttributeError`.

What happens to a lost node? CPython counts the references to each object and frees it when none is left. In C nobody does that for you. The node keeps its memory, and the program can no longer give it back. This is a **memory leak**.

**Where the picture breaks down:** in a real forest you could search for the Oak, or remember the way. A program has no view of the forest. A node without a name or a link that leads to it might as well not exist.


## Let the next one do the rest {#recursive-reversal}
<!-- locator: Idea 3 -->
<!-- concept: recursive-reversal -->
<!-- level: beginner -->

Now nobody walks. A helper stands at each stop and can talk only to the next one.

The helper at the Gate says to the one at the Well: "Turn everything from your stop to the end. Then tell me where the turned trail starts." The Well passes the same request to the Oak, and the Oak passes it to the Hut.

Behind the Hut there is nothing to turn. So this helper answers at once: "It starts at the Hut."

Now the answers come back. Each helper who gets the answer does two things:

- turn the sign of the **next** stop, so that it points to their own stop
- let their own arrow point nowhere

Then they pass on the same answer: "It starts at the Hut."

What the parts stand for:

- each request is a **call** of the function
- the Hut is the **base case**, which needs no further call
- the message is the result that every call returns unchanged

<!-- level: intermediate -->

Each helper is one call. It waits until the call for the rest has come back.

```python
def turn_rest(head):
    if head is None or head.next is None:
        return head
    new_head = turn_rest(head.next)
    head.next.next = head
    head.next = None
    return new_head
```

Read `head.next.next = head` in two steps. `head.next` is the next node. **Its** link now points to `head`, the node of this call.

For 3 -> 5 -> 8 -> None:

- The call for 8 has nothing behind it. It returns node 8.
- The call for 5 goes on: node 8 now points to 5, and node 5 to None. It returns node 8.
- The call for 3 goes on: node 5 now points to 3, and node 3 to None. It returns node 8.

Why does node 3 still know node 5? Nobody has changed the link of node 3 yet. The deeper calls only change links behind it. So here the old link is itself the slip of paper.

<!-- level: advanced -->

The argument is a proof by induction. A chain with no node or one node is its own mirror image. For a longer chain, trust that the call for the rest returns it turned. Then `head.next` is the **last** node of the turned rest, and adding `head` behind it completes the result.

Leave out `head.next = None`, and the first two nodes point at each other. A walk through the result then never ends.

The time is O(n), as in the loop. But every waiting call takes memory, so the extra memory is O(n). CPython also limits the depth: its usual limit is 1,000 calls. A chain of 10,000 nodes stops this version with a `RecursionError`, and the loop needs only three names. So use the loop in real programs. The recursion trains a way of thinking that you will need for trees.

**Where the picture breaks down:** four helpers could all work at the same time. A program has one worker. While the call for the Hut runs, the other three calls do nothing but take up memory.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Assignment statements](https://docs.python.org/3/reference/simple_stmts.html#assignment-statements) in the Python reference, on the order in which Python assigns several names.
- [sys.setrecursionlimit](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit) in the Python documentation, on the limit for calls.
- On LeetCode: Reverse Linked List.
