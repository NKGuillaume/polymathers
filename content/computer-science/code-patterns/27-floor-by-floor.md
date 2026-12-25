---
slug: floor-by-floor
title: Floor by floor
objectives:
- Trace the queue of a breadth-first search
- Separate one level from the next with a snapshot of the size
- Choose between breadth-first and depth-first, and give the reason
concepts:
- breadth-first-search
- level-size-snapshot
- depth-or-breadth
exercises:
- key: breadth-first-search-do-1-reason
  concept: breadth-first-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'In another house, the waiting list says: Attic, Loft, Tower. Yara visits the attic and finds stairs to
    the roof and to the terrace. Which room does Yara visit next?'
  options:
  - text: The loft
    correct: true
  - text: The roof
    note: The roof has just been written on the list. Where do new rooms go?
  - text: The tower
    note: The tower waits already, but one room has waited longer.
  reference_answer: 'After the attic the list says: Loft, Tower, Roof, Terrace. The loft stands first.'
  difficulty: 1
- key: breadth-first-search-do-2-reason
  concept: breadth-first-search
  kind: check
  dimension: application
  format: blanks
  prompt: The root of a tree is 1, with the children 2 and 3. Node 2 has one child, 4. Node 3 has the children 5 and
    6. A program takes nodes from the front of a queue and adds their children at the end, the left one first. Finish
    the trace.
  text: |-
    Take 1. Waiting: 2, 3
    Take 2. Waiting: 3, {{4}}
    Take {{3}}. Waiting: 4, {{5}}, 6
    Take 4. Waiting: 5, 6
    Take 5. Waiting: {{6}}
  replies:
  - piece: '5'
    gap: 1
    note: This is a child of node 3, and node 3 is still waiting itself.
  - piece: '4'
    gap: 2
    note: The 4 has joined last. Who stands at the front?
  - piece: '6'
    gap: 3
    note: The left child joins before the right one.
  reference_answer: The child of 2 waits behind the 3. The children of 3 wait behind the 4. So the order is 1, 2,
    3, 4, 5, 6.
  difficulty: 1
- key: breadth-first-search-do-3-rebuild
  concept: breadth-first-search
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the values of a tree floor by floor from the top, and on each floor from left to right. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `top_down(8(4(2, 6), 9))` returns `[8, 4, 9, 2, 6]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    from collections import deque

    def top_down(root):
        out, waiting = [], deque()
        if root is not None:
            waiting.append(root)
  - '    while waiting:'
  - |2-
            node = waiting.popleft()
            out.append(node.value)
  - '        for child in (node.left, node.right):'
  - |2-
                if child is not None:
                    waiting.append(child)
  - '    return out'
  decoys:
  - |2-
            node = waiting.pop()
            out.append(node.value)
  - '            waiting.append(child)'
  replies:
  - piece: |2-
              node = waiting.pop()
              out.append(node.value)
    note: '`pop()` takes from the end, where the newest node stands. That is a stack. `top_down(8(4, 9))` returns
      `[8, 9, 4]`.'
  - piece: '            waiting.append(child)'
    note: Now empty places join the queue too, and None has no value. `top_down(5)` stops with an `AttributeError`.
  reference_answer: Take from the front, add at the end. So the older floor always leaves before the newer one.
  difficulty: 2
- key: breadth-first-search-do-4-reason
  concept: breadth-first-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: A breadth-first search finds the way with the fewest stairs. Now some stairs are short, and others take
    five minutes. You want the way that takes the least time. Is the first way that the search finds still the right
    one?
  options:
  - text: Yes, the search visits near rooms before far ones
    note: '"Near" means few stairs here. The search never looks at the minutes.'
  - text: Yes, but only if each room has at most two stairs
    note: The number of stairs in a room does not say how long they are.
  - text: No, a way with more stairs may take less time
    correct: true
  reference_answer: One long flight of five minutes can be slower than three flights of one minute. The search counts
    links, not minutes.
  difficulty: 2
- key: level-size-snapshot-do-1-reason
  concept: level-size-snapshot
  kind: check
  dimension: comprehension
  format: choice
  prompt: Before a floor begins, 3 names stand on the waiting list. From the first room, stairs lead to 2 rooms, from
    the second to none and from the third to 1. How many rooms does the next floor have?
  options:
  - text: 3 rooms
    correct: true
  - text: 6 rooms
    note: The three rooms of this floor are crossed out during their visits.
  - text: 4 rooms
    note: 'Add only the rooms that the stairs lead to: from the first, the second and the third room.'
  reference_answer: 'The next floor has the rooms that joined the list during the three visits: 2 + 0 + 1 = 3.'
  difficulty: 1
- key: level-size-snapshot-do-2-rebuild
  concept: level-size-snapshot
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return a list with the sum of the values on each level, from the top down. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `level_sums(8(4(2, 6), 9))` returns `[8, 13, 8]`.
  code: true
  text: |-
    from collections import deque

    def level_sums(root):
        sums = []
        waiting = deque([root] if root is not None else [])
        while waiting:
            total = 0
            for _ in {{range(len(waiting))}}:
                node = {{waiting.popleft()}}
                total += node.value
                for child in (node.left, node.right):
                    if child is not None:
                        waiting.append(child)
            sums.append({{total}})
        return sums
  decoys:
  - range(len(sums))
  - waiting
  - waiting.pop()
  replies:
  - piece: range(len(sums))
    gap: 1
    note: '`sums` is empty at the start, so in the first round nobody is taken and a 0 is added. `level_sums(5)` returns
      `[0, 5]`.'
  - piece: waiting
    gap: 1
    note: This loops over the queue itself while nodes leave it and join it. Python does not allow that. `level_sums(8(4,
      9))` stops with a `RuntimeError`.
  - piece: waiting.pop()
    gap: 2
    note: This takes the newest node, and it may belong to the next level already. `level_sums(8(4(2, 6), 9(1, None)))`
      returns `[8, 10, 4, 8]`.
  reference_answer: '`len(waiting)` is read once, before the inner loop starts. So the loop takes exactly the nodes
    of one level, although new ones join the queue.'
  difficulty: 3
- key: level-size-snapshot-do-3-rebuild
  concept: level-size-snapshot
  kind: check
  dimension: application
  format: fix
  prompt: 'This version needs no queue: `floor` holds one level, and `below` collects the next one. The function should
    return the last value, furthest to the right, of each level. `last_of_each(8(4(2, 6), 9))` should return `[8,
    9, 6]`, but returns `[8, 4, 2]`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has the left child
    4 and the right child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - |-
    def last_of_each(root):
        out, floor = [], [root] if root is not None else []
  - '    while floor:'
  - '        out.append(floor[0].value)'
  - '        below = []'
  - '        for node in floor:'
  - '            below += [c for c in (node.left, node.right) if c is not None]'
  - '        floor = below'
  - '    return out'
  wrong: 2
  fix: '        out.append(floor[-1].value)'
  decoys:
  - '        out.append(floor[len(floor)].value)'
  - '        out.append(root.value)'
  replies:
  - piece: '        out.append(floor[len(floor)].value)'
    note: The places start at 0, so the last one is `len(floor) - 1`. `last_of_each(5)` stops with an `IndexError`.
  - piece: '        out.append(root.value)'
    note: The root is the same in every round. `last_of_each(8(4, 9))` returns `[8, 8]`.
  reference_answer: At the start of each round, `floor` holds one whole level from left to right. So its last item
    is the one that is asked for.
  difficulty: 2
- key: level-size-snapshot-do-4-reason
  concept: level-size-snapshot
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A program has the line `for _ in range(len(waiting)):`. In this loop, new nodes are added to `waiting`.
    A colleague says: "The queue grows, so the loop runs too long." Is that true in Python?'
  options:
  - text: Yes, Python reads the length again in every round
    note: That would be so with a `while` loop that tests the length. When does Python work out what stands in `range(...)`?
  - text: No, new nodes are hidden until the loop has ended
    note: They join at once, and `len(waiting)` would show them. But the loop does not ask again.
  - text: No, the length is read once, before the first round
    correct: true
  reference_answer: Python evaluates `len(waiting)` once and gives the number to `range`. This number is the snapshot.
  difficulty: 2
- key: depth-or-breadth-do-1-recognise
  concept: depth-or-breadth
  kind: check
  dimension: comprehension
  format: choice
  prompt: A cave splits into two passages, and each of them splits again. Some passages go on for many kilometres.
    An exit is known to be only a few forks away from you, but nobody knows on which side. How do you search?
  options:
  - text: Follow the left passage to its end, then the next one
    note: This passage may be many kilometres long, and the exit may be close by on the other side.
  - text: Look at all passages that are one fork away, then two
    correct: true
  - text: Go back to the start after each fork and choose anew
    note: Without a plan you would visit the same passages several times.
  reference_answer: The exit is near, so go level by level. You never go further down than the exit lies.
  difficulty: 1
- key: depth-or-breadth-do-2-reason
  concept: depth-or-breadth
  kind: check
  dimension: application
  format: blanks
  prompt: Compare the memory of the two searches. The queue holds nodes that wait, and the call stack holds one open
    call for each node on the way down. Count only nodes, not empty places. Finish the table.
  text: |-
    Full tree with 4 levels: 1, 2, 4 and 8 nodes
    Most nodes in the queue at one time: {{8}}
    Most open calls at one time: {{4}}
    One line of 9 nodes, each with one child
    Most nodes in the queue at one time: {{1}}
    Most open calls at one time: {{9}}
  decoys:
  - '15'
  replies:
  - piece: '15'
    gap: 1
    note: That is the number of all nodes. When the last level waits, the levels above it have left the queue.
  - piece: '8'
    gap: 2
    note: The nodes on the last level are visited one after another. How long is the way from the root down to one
      of them?
  - piece: '9'
    gap: 3
    note: When a node leaves the queue, only one child joins.
  - piece: '1'
    gap: 4
    note: Each call waits for the call of its only child.
  reference_answer: The queue needs room for the widest level. The call stack needs room for the longest way down.
  difficulty: 2
- key: depth-or-breadth-do-3-recognise
  concept: depth-or-breadth
  kind: check
  dimension: application
  format: sort
  prompt: Each line is a question about a tree. Which way fits it best?
  groups:
    Level by level:
    - Which node with the value 7 is closest to the root?
    - Which level has the most nodes?
    Branch by branch:
    - How many nodes are below each node?
    - Is the sum of the left side of each node equal to that of its right side?
    Both are as good:
    - How often is the value 7 in the tree?
  replies:
  - piece: Which node with the value 7 is closest to the root?
    note: In which order must you visit the nodes so that the first hit is the answer?
  - piece: Which level has the most nodes?
    note: You need the nodes of one level together. Which walk gives you that?
  - piece: How many nodes are below each node?
    note: A node can answer only when both of its branches have reported.
  - piece: Is the sum of the left side of each node equal to that of its right side?
    note: Each node needs the finished sums of its two branches.
  - piece: How often is the value 7 in the tree?
    note: You must see each node once. Does the order play a part here?
  reference_answer: Nearest and level questions go with breadth-first. Questions about whole branches go with depth-first.
    For a plain count, the order does not matter.
  difficulty: 2
- key: depth-or-breadth-do-4-reason
  concept: depth-or-breadth
  kind: check
  dimension: comprehension
  format: choice
  prompt: A full tree has 25 levels, more than 33 million nodes. You want the sum of all values, and memory is short.
    Which search do you take?
  options:
  - text: 'Breadth-first: it needs fewer steps to get to the end'
    note: Both visit each node once, so the number of steps is about the same.
  - text: 'Breadth-first: the queue never holds more than two levels'
    note: That is true. But how many nodes does the last level have?
  - text: 'Depth-first: only 25 calls are open at the same time'
    correct: true
  reference_answer: The last level alone has more than 16 million nodes, and the queue would hold them all. Depth-first
    remembers one way down.
  difficulty: 3
- key: breadth-first-search-recall-1-reason
  concept: breadth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which rule makes a search on a tree breadth-first?
  options:
  - text: The node that has waited longest comes next
    correct: true
  - text: The node that was added last comes next
    note: That is a stack. It leads down one branch before the next one begins.
  - text: The node with the smallest value comes next
    note: The values play no part in the order. Only the moment of joining counts.
  reference_answer: New nodes join at the end and the next one is taken from the front. So a level is finished before
    the next one starts.
  difficulty: 1
- key: breadth-first-search-recall-2-reason
  concept: breadth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: During a breadth-first search on a tree, you look at the queue at some moment. Which nodes can be in it
    together?
  options:
  - text: Nodes from all levels that have been visited so far
    note: Visited nodes have left the queue. Who can still be waiting?
  - text: Nodes from one level or from two neighbouring levels
    correct: true
  - text: Nodes from one level only, at every moment
    note: While a level is being visited, its first nodes have already added their children.
  reference_answer: The rest of the current level stands in front, and behind it stand the children that have joined.
  difficulty: 2
- key: breadth-first-search-solve-1-transfer
  concept: breadth-first-search
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A piece of news travels among friends. `friends[p]` lists the people whom `p` tells. Return how many steps the news needs from `start` to `goal`, or -1 if it never gets there.

    Example: `news_steps({"Ana": ["Ben", "Cy"], "Ben": ["Dee"], "Cy": ["Dee"], "Dee": ["Eli"], "Eli": []}, "Ana", "Eli")` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - not friend in steps
    - friend not in steps.keys()
  - - 1 + steps[person]
  text: |-
    from collections import deque

    def news_steps(friends, start, goal):
        steps = {start: 0}
        waiting = deque([start])
        while waiting:
            person = {{waiting.popleft()}}
            if person == goal:
                return steps[person]
            for friend in friends[person]:
                if {{friend not in steps}}:
                    steps[friend] = {{steps[person] + 1}}
                    waiting.append(friend)
        return -1
  decoys:
  - waiting.pop()
  - friend in steps
  - steps[person]
  replies:
  - piece: waiting.pop()
    gap: 1
    note: 'With a stack, the way over 2 and 4 is followed first, and it is longer. `news_steps({0: [1, 2], 1: [3],
      2: [4], 3: [], 4: [3]}, 0, 3)` returns `3`.'
  - piece: friend in steps
    gap: 2
    note: 'This lets only those people in who already have the news. `news_steps({0: [1], 1: []}, 0, 1)` returns `-1`.'
  - piece: steps[person]
    gap: 3
    note: 'The friend hears it one step later. `news_steps({0: [1], 1: []}, 0, 1)` returns `0`.'
  reference_answer: People are visited in the order of their distance. `steps` also remembers who has the news, so
    nobody joins the queue twice.
  difficulty: 3
- key: breadth-first-search-solve-2-rebuild
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This function should return the value nearest to the root that is greater than `limit`. If several are
    equally near, take the one furthest to the left. If there is none, return -1. `nearest_above(1(8, 2(None, 9)),
    5)` should return `8`, but returns `9`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has the left
    child 4 and the right child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - |-
    from collections import deque

    def nearest_above(root, limit):
        waiting = deque([root])
  - '    while waiting:'
  - '        node = waiting.pop()'
  - '        if node is not None:'
  - |2-
                if node.value > limit:
                    return node.value
  - '            waiting.append(node.left)'
  - '            waiting.append(node.right)'
  - '    return -1'
  wrong: 2
  fix: '        node = waiting.popleft()'
  decoys:
  - '        node = waiting[0]'
  - '        node = root'
  replies:
  - piece: '        node = waiting[0]'
    note: This looks at the first node but does not take it out. For `nearest_above(5, 7)` the loop `never ends`.
  - piece: '        node = root'
    note: The root is visited again and again, and the queue only grows. For `nearest_above(5(9, None), 7)` the loop
      `never ends`.
  reference_answer: With `pop()` the search runs down the right branch first. The nearest hit comes first only if
    the oldest node is taken.
  difficulty: 2
- key: breadth-first-search-solve-3-recognise
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: how many moves does a chess piece need at least to get from one square to another? Task B: how
    few changes of train are needed between two towns? Which clue points to breadth-first search in both?'
  options:
  - text: There are many ways, and the longest one has to be found
    note: Both tasks ask for as few as possible. With a queue, the short ways come first.
  - text: The fewest steps are asked for, and all steps count the same
    correct: true
  - text: The goal is known, so the search can begin in the middle
    note: Nobody knows what lies in the middle of the way. The search begins at the start.
  reference_answer: '"Fewest" together with steps of equal weight is the clue. The search level by level meets the
    goal on the shortest way first.'
  difficulty: 2
- key: level-size-snapshot-recall-1-reason
  concept: level-size-snapshot
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A breadth-first search should give one list for each level. When must the program read the length of the
    queue?
  options:
  - text: Before the first node of a level is taken
    correct: true
  - text: After each node, because the queue has changed
    note: Then children that have just joined would count as part of this level.
  - text: After the last node of a level has been taken
    note: Then the number would tell you the size of the next level. How do you know that this node was the last one?
  reference_answer: At this moment all nodes of the level are in the queue, and no others.
  difficulty: 1
- key: level-size-snapshot-recall-2-reason
  concept: level-size-snapshot
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program should collect the nodes of a tree level by level, one list for each level. Its inner loop is
    `while waiting:` in place of a loop with a fixed number of rounds. What is the result for a tree with 3 levels?
  options:
  - text: Three lists, as planned
    note: For that, the inner loop must stop at the end of a level. When does this one stop?
  - text: One list with the root
    note: After the root has been taken, its children are in the queue, so the loop goes on.
  - text: One list with all the nodes
    correct: true
  reference_answer: The inner loop runs until the queue is empty, and that is only after the last level.
  difficulty: 2
- key: level-size-snapshot-solve-1-rebuild
  concept: level-size-snapshot
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Return one list for each level, with the **lowest** level first and the root last. On each level the values go from left to right. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `bottom_first(8(4(2, 6), 9))` returns `[[2, 6], [4, 9], [8]]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    from collections import deque

    def bottom_first(root):
        levels = []
        waiting = deque([root] if root is not None else [])
  - '    while waiting:'
  - '        level = [waiting.popleft() for _ in range(len(waiting))]'
  - |2-
            levels.append([node.value for node in level])
            for node in level:
                waiting.extend(c for c in (node.left, node.right) if c is not None)
  - '    return levels[::-1]'
  decoys:
  - '        level = [waiting.popleft() for _ in range(len(levels) + 1)]'
  - |2-
            levels.append([node.value for node in level])
            for node in level:
                waiting.extend((node.left, node.right))
  replies:
  - piece: '        level = [waiting.popleft() for _ in range(len(levels) + 1)]'
    note: This expects 1 node on the first level, 2 on the second, and so on. A real tree has gaps, and then the queue
      is empty too early. `bottom_first(5(3, None))` stops with an `IndexError`.
  - piece: |2-
              levels.append([node.value for node in level])
              for node in level:
                  waiting.extend((node.left, node.right))
    note: The empty places join the queue as well, and None has no value. `bottom_first(5)` stops with an `AttributeError`.
  reference_answer: The list `level` takes exactly the nodes that wait at the start of the round. The search itself
    still goes from the top down. Only the finished list is turned around.
  difficulty: 3
- key: level-size-snapshot-solve-2-transfer
  concept: level-size-snapshot
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    On day 0 only `start` knows a secret. Each day, everybody who learned it the day before tells all the people in `friends[p]`. Return on which day the last person learns it. People who never hear it do not count.

    Example: `last_day({"Ana": ["Ben"], "Ben": ["Cy"], "Cy": ["Ana", "Dee"], "Dee": []}, "Ana")` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - day = day + 1
    - day = 1 + day
    - day+=1
  - []
  - - waiting.extend([friend])
  text: |-
    from collections import deque

    def last_day(friends, start):
        known = {start}
        waiting = deque([start])
        day = -1
        while waiting:
            {{day += 1}}
            for _ in range({{len(waiting)}}):
                person = waiting.popleft()
                for friend in friends[person]:
                    if friend not in known:
                        known.add(friend)
                        {{waiting.append(friend)}}
        return day
  decoys:
  - day = 1
  - len(known)
  - waiting.append(person)
  replies:
  - piece: day = 1
    gap: 1
    note: 'This sets the same number on every day. `last_day({0: [1], 1: [2], 2: []}, 0)` returns `1`.'
  - piece: len(known)
    gap: 2
    note: '`known` also counts people whose turn is over. The loop then takes from an empty queue. `last_day({0: [1,
      2], 1: [], 2: []}, 0)` stops with an `IndexError`.'
  - piece: waiting.append(person)
    gap: 3
    note: 'This person has just told everybody and need not come again. The new friend never gets a turn. `last_day({0:
      [1], 1: [2], 2: []}, 0)` returns `1`.'
  reference_answer: One level of the search is one day. The snapshot makes sure that people who learn it today start
    telling it tomorrow.
  difficulty: 4
- key: level-size-snapshot-solve-3-reason
  concept: level-size-snapshot
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A breadth-first search on a tree starts a new level, and the queue holds 8 nodes. Of these, 3 have two children,
    4 have one child, and 1 has none. How many nodes are in the queue when this level is finished?
  answer: 10
  tolerance: 0
  reference_answer: 'All 8 nodes have left the queue. Their children have joined: 3 * 2 + 4 * 1 = 10.'
  difficulty: 2
- key: depth-or-breadth-recall-1-reason
  concept: depth-or-breadth
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What decides how much memory a breadth-first search on a tree needs for its queue?
  options:
  - text: The widest level of the tree
    correct: true
  - text: The longest way down
    note: That decides the memory of a depth-first search.
  - text: The number of leaves on the left
    note: The side does not matter. Which nodes wait at the same time?
  reference_answer: The queue holds at most the rest of one level and the children that have joined. In a wide tree
    this is a large part of all nodes.
  difficulty: 1
- key: depth-or-breadth-recall-2-reason
  concept: depth-or-breadth
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You search a tree for the node with the value 7 that is closest to the root. Why is a plain depth-first
    search a poor choice here?
  options:
  - text: It may miss a node that lies near the root
    note: It visits every node in the end. But in which order?
  - text: It needs more memory in every kind of tree
    note: In a wide tree it needs much less. The problem here is a different one.
  - text: Its first hit may lie deeper than another one
    correct: true
  reference_answer: Depth-first finishes one branch first. To be sure, it has to visit the whole tree and compare
    the depths of all hits.
  difficulty: 2
- key: depth-or-breadth-solve-1-rebuild
  concept: depth-or-breadth
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    A club grows like a tree: each member has at most two people directly below them. A new member is placed below the member who is nearest to the root and has a free place. On the same level, the member furthest to the left comes first. Return the value of this member. There is at least one member. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `place_below(8(4(2, 6), 9))` returns `9`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    from collections import deque

    def place_below(root):
        waiting = deque([root])
  - '    while waiting:'
  - '        member = waiting.popleft()'
  - |2-
            if member.left is None or member.right is None:
                return member.value
            waiting.extend((member.left, member.right))
  decoys:
  - '        member = waiting.pop()'
  - |2-
            if member.left is None and member.right is None:
                return member.value
            waiting.extend((member.left, member.right))
  replies:
  - piece: '        member = waiting.pop()'
    note: This runs down on the right side first. `place_below(1(2, 3(4, 5)))` returns `5`, but member 2 is nearer.
  - piece: |2-
              if member.left is None and member.right is None:
                  return member.value
              waiting.extend((member.left, member.right))
    note: One free place is enough. The root has one, but the search goes on. `place_below(5(3, None))` returns `3`.
  reference_answer: The nearest free place is asked for, so the search goes level by level and stops at the first
    hit.
  difficulty: 3
- key: depth-or-breadth-solve-2-transfer
  concept: depth-or-breadth
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A number game starts at `start`, which is at least 1. In each move you may add 3 or double the number. Return the fewest moves that lead exactly to `goal`, or -1 if you cannot get there.

    Examples: `fewest_moves(2, 13)` returns `3`, and `fewest_moves(3, 5)` returns `-1`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - goal >= new
    - not new > goal
    - new < goal + 1
  - - 1 + moves
  text: |-
    from collections import deque

    def fewest_moves(start, goal):
        waiting = deque([(start, 0)])
        seen = {start}
        while waiting:
            number, moves = {{waiting.popleft()}}
            if number == goal:
                return moves
            for new in (number + 3, number * 2):
                if {{new <= goal}} and new not in seen:
                    seen.add(new)
                    waiting.append((new, {{moves + 1}}))
        return -1
  decoys:
  - waiting.pop()
  - new < goal
  - moves
  replies:
  - piece: waiting.pop()
    gap: 1
    note: With a stack, one line of moves is followed to its end. `fewest_moves(1, 8)` returns `3`, but 1, 4, 8 takes
      only two moves.
  - piece: new < goal
    gap: 2
    note: Then the goal itself never joins the queue. `fewest_moves(2, 5)` returns `-1`.
  - piece: moves
    gap: 3
    note: Every new number is one move further. `fewest_moves(2, 5)` returns `0`.
  reference_answer: 'Nobody has drawn the tree here: each number has two children, and the code makes them when it
    needs them. The fewest moves are asked for, so it goes level by level.'
  difficulty: 4
- key: depth-or-breadth-solve-3-recognise
  concept: depth-or-breadth
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: a program looks through folders in folders for the total size of each one. Task B: a web crawler
    should save the pages that are at most three clicks away from a start page. Which search fits which task?'
  options:
  - text: 'A: breadth-first. B: depth-first'
    note: A folder needs the finished sizes of its subfolders. And a page may be reached by a long way first, although
      a short one exists.
  - text: 'A: depth-first. B: breadth-first'
    correct: true
  - text: 'A: breadth-first. B: breadth-first'
    note: For B this is right. But in A, when does an outer folder know the sizes of the folders in it?
  reference_answer: In A, results travel from the inner folders to the outer ones. In B, the number of clicks counts,
    so the pages must come in the order of their distance.
  difficulty: 2
- key: level-size-snapshot-connect-1-reason
  concept: level-size-snapshot
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You want one list of values for each level of a tree. A colleague uses a recursive walk, branch by branch.
    Each call gets its level as an argument and adds its value to the list of this level. Does this give the same
    lists?
  options:
  - text: No, only a queue can put the nodes of a level together
    note: A list for each level can put them together too. The walk may jump between the levels.
  - text: No, the lists would be in the order of the branches
    note: Within one level, which nodes does a walk reach first if it always goes left first?
  - text: Yes, if it visits the left side before the right one
    correct: true
  reference_answer: The level tells each value where it belongs. And on each level, a walk that goes left first meets
    the nodes from left to right.
  difficulty: 3
- key: depth-or-breadth-connect-1-reason
  concept: depth-or-breadth
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program keeps open nodes in a `deque`. With `popleft()` it walks level by level. You change only this
    word to `pop()`. What does the program do now?
  options:
  - text: It goes down one branch, like a recursion
    correct: true
  - text: It visits the levels from the bottom to the top
    note: The lowest level is not known at the start. The program can only take a node that has joined the queue.
  - text: It visits the same nodes in the same order
    note: The end and the front of the queue hold different nodes as soon as two are waiting.
  reference_answer: The newest node comes next, so a child comes before the siblings of its parent. The `deque` now
    works as a stack, and takes over the job of the call stack.
  difficulty: 2
- key: breadth-first-search-distinguish-1
  concept: breadth-first-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A breadth-first search on a tree takes nodes from the front of a queue and adds their children at the
    end. The root is level 1. Right now four nodes wait. From front to back, which levels can they have?
  options:
  - text: 2, 3, 3, 4
    note: A node of level 4 joins only when a node of level 3 is taken. By then every node of level 2 has left.
  - text: 2, 2, 3, 3
    correct: true
  - text: 3, 3, 2, 2
    note: All nodes of level 2 joined before any node of level 3. So they stand in front.
  - text: 1, 3, 3, 3
    note: A node of level 3 joins when a node of level 2 is taken. All of level 1 has left before that.
  reference_answer: The queue holds at most two neighbouring levels, and the earlier level stands in front.
  difficulty: 3
- key: level-size-snapshot-distinguish-1
  concept: level-size-snapshot
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Node 1 has the children 2 and 3, and node 2 has the children 4 and 5. A program builds one list per level.
    Its inner loop sets `i = 0`, then runs `while i < len(waiting)` and adds 1 to `i` for each node taken. So it
    reads the length again each time.
  text: 'The first list ends with node {{3}}

    The second list ends with node {{4}}

    The third list ends with node {{5}}'
  decoys:
  - '1'
  - '2'
  replies:
  - piece: '1'
    gap: 1
    note: After 1 is taken, two nodes wait and `i` is 1. So the loop goes on.
  - piece: '2'
    gap: 1
    note: After 2 is taken, the queue holds 3, 4, 5 and `i` is 2. So it goes on once more.
  - piece: '5'
    gap: 2
    note: When 4 has been taken, one node waits and `i` is 1. The loop stops there.
  reference_answer: The lists are [1, 2, 3], [4] and [5]. A length that is read once, before the level starts, gives
    [1], [2, 3], [4, 5].
  difficulty: 3
- key: depth-or-breadth-distinguish-1
  concept: depth-or-breadth
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A full tree has 10 levels, so the lowest level has 512 nodes. Breadth-first search keeps waiting nodes
    in a queue. Depth-first search keeps one open call for each node on the way down. Count nodes only. At their
    fullest, how many more does the queue hold than the call stack?
  answer: 502
  tolerance: 0
  unit: nodes
  reference_answer: The queue holds the whole lowest level, 512 nodes. The stack holds one path of 10. The difference
    is 502. For one long line it would be the other way round.
  difficulty: 3
---

## The waiting list keeps the floors in order {#breadth-first-search}
<!-- locator: Idea 1 -->
<!-- concept: breadth-first-search -->
<!-- level: beginner -->

Yara tests the smoke detectors in an old hotel. From each room, up to two stairs lead to rooms on the next floor. Nobody has a plan. Yara wants to finish one floor before the next one starts.

So Yara keeps a **waiting list** of rooms and follows two rules:

- Visit the room that stands **first** on the list, and cross it out.
- Look for stairs in this room. Write the rooms they lead to at the **end** of the list.

The hall is the only room on the ground floor. Its stairs lead to the bar and the shop, so the list says: Bar, Shop. In the bar, Yara finds stairs to the den and the spa. The list now says: Shop, Den, Spa. The shop comes next, because it has waited longest. Only then does the second floor begin.

What the parts stand for:

- a room is a **node**, and a flight of stairs is a link to a child
- the waiting list is a **queue**: first in, first out
- this way of searching is **breadth-first search**, or BFS

<!-- level: intermediate -->

The waiting list becomes a `deque`, a list that is fast at both ends.

```python
from collections import deque

def visit_order(root):
    if root is None:
        return []
    out = []
    waiting = deque([root])
    while waiting:
        node = waiting.popleft()
        out.append(node.value)
        for child in (node.left, node.right):
            if child is not None:
                waiting.append(child)
    return out
```

In the hotel, the shop has one more flight of stairs, to the lab:

- Take Hall. Waiting: Bar, Shop.
- Take Bar. Waiting: Shop, Den, Spa.
- Take Shop. Waiting: Den, Spa, Lab.
- Take Den, Spa and Lab. The queue is empty.

Why do the floors never mix? The queue starts with one floor. When you take a room, you add only rooms from the floor above it, and they go to the end. So all rooms of a floor leave the queue before the first room of the next one.

This also means that the first room of some kind that you find is one with the **fewest stairs** from the hall.

<!-- level: advanced -->

At any moment the queue holds nodes from at most two neighbouring levels, and those of the earlier level stand in front. This is the invariant behind "fewest steps". It holds at the start, and each round keeps it.

**Cost:** each node joins the queue once and leaves it once. That is O(n) time for a tree. `popleft` on a `deque` takes O(1). With a plain list, `pop(0)` moves all other items, which takes O(n) for each step.

In a general graph, several ways can lead to the same node, and there may be circles. Then you need a record of the nodes that have been reached, and you mark a node when it **joins** the queue. The time is O(nodes + edges).

BFS counts links. If the links have different lengths, the way with the fewest links need not be the shortest. For that case there is Dijkstra's algorithm, which always goes on from the nearest open node.


## Count the names before a floor begins {#level-size-snapshot}
<!-- locator: Idea 2 -->
<!-- concept: level-size-snapshot -->
<!-- level: beginner -->

The owner of the hotel wants one report for each floor. Now Yara must know where a floor ends. The waiting list does not say it: the names of the next floor stand right behind the names of this one.

Yara does something simple. **Before** a floor begins, count the names on the list.

Say there are 2 names, Bar and Shop. At this moment, all names on the list belong to the same floor. So this floor has exactly 2 rooms, and Yara makes exactly 2 visits. New names join the list during these visits. They do not change the number 2, because it is already written down.

After 2 visits, the floor is finished. All its rooms are crossed out, and the list holds only rooms of the next floor. Yara counts again.

What the parts stand for:

- the number on paper is a **snapshot** of the length of the queue
- one floor is one round of an outer loop
- one visit is one round of an inner loop

<!-- level: intermediate -->

The snapshot is one line in front of the inner loop.

```python
def by_floor(root):
    floors = []
    waiting = deque([root] if root is not None else [])
    while waiting:
        floor = []
        size = len(waiting)
        for _ in range(size):
            node = waiting.popleft()
            floor.append(node.value)
            for child in (node.left, node.right):
                if child is not None:
                    waiting.append(child)
        floors.append(floor)
    return floors
```

- **Ground floor:** the size is 1. Hall is taken, and Bar and Shop join.
- **First floor:** the size is 2. Bar and Shop are taken. Den, Spa and Lab join, but the loop still makes 2 rounds.
- **Second floor:** the size is 3.

The result is [[Hall], [Bar, Shop], [Den, Spa, Lab]].

If you write `while waiting:` as the inner loop, it goes on until the queue is empty. Then all floors land in one list. The inner loop must run a **fixed** number of times.

<!-- level: advanced -->

The invariant is: when the outer loop starts a round, the queue holds all nodes of one level and no others. The inner loop takes exactly these nodes and adds all their children. So the invariant holds again, one level further down.

`range(len(waiting))` works without the extra name `size`. Python evaluates the argument of `range` once, before the first round. In languages like C or Java, a loop with the condition `i < queue.size()` reads the size again in every round, and then the same idea fails.

There are two other ways. You can keep pairs of a node and its level in the queue. Or you can use two plain lists, `floor` and `next_floor`, and swap them after each round. All three take O(n) time.

A recursive walk can fill the floors too. It passes the level down and adds the value to `floors[level]`. The result is the same, although the walk goes branch by branch.


## The question decides between deep and wide {#depth-or-breadth}
<!-- locator: Idea 3 -->
<!-- concept: depth-or-breadth -->
<!-- level: beginner -->

Two people walk through the hotel with different questions.

**Where is the nearest fire extinguisher?** Yara goes floor by floor. The first one that turns up needs the fewest stairs, and Yara can stop. Somebody who follows one staircase to the roof may walk past nine floors, although an extinguisher hangs in the room beside the hall.

**How many rooms are there?** Now every room has to be visited. The order does not matter, and both ways are right.

The two ways also need different notes:

- Floor by floor, the list holds up to a whole floor. A wide house makes it long.
- Branch by branch, you remember only the way back to the hall. A high house makes it long.

What the parts stand for:

- floor by floor is **breadth-first**, with a queue
- branch by branch is **depth-first**, with the call stack or a stack of your own
- the notes are the **memory** that the program needs

<!-- level: intermediate -->

Three questions lead to a choice.

- **Do you want the nearest one?** Take breadth-first. The first hit is the answer, and the rest of the tree is never visited.
- **Does a node need the results of its branches?** Take depth-first. The recursion collects the results on the way back.
- **Must you see every node anyway?** Then both take O(n) time. Look at the memory.

For the memory, compare two trees:

- **A full tree with 20 levels.** It has 1,048,575 nodes. The lowest level alone has 524,288, and at some moment the queue holds all of them. Depth-first has 20 open calls.
- **A line of 5,000 nodes.** The queue never holds more than one node. Depth-first needs 5,000 open calls, more than CPython allows by default.

So the queue needs memory for the widest level, and the stack for the longest way down.

In code, the difference can be a single word: `waiting.popleft()` takes the oldest node, and `waiting.pop()` takes the newest.

<!-- level: advanced -->

If the goal lies deep and there are many of them, depth-first often finds one faster. If the tree is endless, for example all positions of a game, depth-first may follow one branch for ever and never come back. Breadth-first finds a goal at a finite depth, as long as each node has a finite number of children.

A third way joins both advantages: **iterative deepening**. It runs depth-first with a limit of 1 level, then 2, then 3. The upper levels are visited again and again. In a tree where each node has two children, this costs only about twice as much, because most nodes lie on the lowest level.

**Where the picture breaks down:** Yara has to walk from room to room, and in a real hotel the way from one end of a floor to the other takes time. A program jumps from one node to the next at no extra cost. So "breadth-first runs up and down all the time" is no reason against it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [deque](https://docs.python.org/3/library/collections.html#collections.deque) in the Python documentation, on adding and removing at both ends.
- [Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search) on Wikipedia, with an example on a graph and the cost.
- [Iterative deepening](https://en.wikipedia.org/wiki/Iterative_deepening_depth-first_search) on Wikipedia, on the way that joins both searches.
- On LeetCode: Binary Tree Level Order Traversal.
