---
slug: down-one-branch
title: Down one branch
objectives:
- Trace the open calls while a function walks through a tree
- Choose the right answer for the empty tree
- Choose whether to handle a node before, between or after its branches
concepts:
- tree-depth-first-search
- empty-tree-base-case
- traversal-orders
exercises:
- key: tree-depth-first-search-do-1-reason
  concept: tree-depth-first-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: Another family tree has Vera at the top. Vera has the children Pia (left) and Jon (right). Pia has one child,
    Eli, and Jon has one child, Noa. You read each branch to its end, the left one first. Whom do you read right after
    Eli?
  options:
  - text: Noa
    note: Noa stands on the same level as Eli, but the way to Noa leads through Jon. Whom do you meet first on this
      way?
  - text: Jon
    correct: true
  - text: Pia
    note: Your finger passes Pia on the way back up, but you have read that name already.
  reference_answer: The branch below Pia is finished with Eli. Your finger goes back up to Vera, and the next unread
    child there is Jon.
  difficulty: 1
- key: tree-depth-first-search-do-2-reason
  concept: tree-depth-first-search
  kind: check
  dimension: application
  format: blanks
  prompt: A function returns the number of levels in a tree. The empty tree returns 0, and every other node returns
    1 plus the larger answer of its two sides. The root is 6, with the children 4 and 8. Node 4 has the children 1
    and 5. Node 1 has only a right child, 3. The nodes 3, 5 and 8 have no children. Finish the trace.
  text: |-
    Node 3 returns 1
    Node 1 gets 0 and 1, and returns {{2}}
    Node 5 returns 1
    Node 4 gets 2 and 1, and returns {{3}}
    Node 8 returns 1
    Node 6 gets 3 and 1, and returns {{4}}
  decoys:
  - '1'
  - '0'
  - '5'
  replies:
  - piece: '1'
    gap: 1
    note: Node 1 has a child, so its level is not the only one. Add 1 to the larger answer.
  - piece: '0'
    gap: 1
    note: This is the answer of the empty left side. The other side answers 1.
  - piece: '4'
    gap: 2
    note: That would be 2 + 1 + 1, the sum of both sides. Only the larger side counts.
  - piece: '5'
    gap: 3
    note: That would be 3 + 1 + 1, the sum of both sides. Only the longer way down counts.
  reference_answer: Each node adds 1 to the larger of its two answers. The answers rise from 1 at node 3 to 2, 3 and
    4 at the root.
  difficulty: 2
- key: tree-depth-first-search-do-3-rebuild
  concept: tree-depth-first-search
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return how many nodes a tree has. Each node has a `value`, a `left` and a `right`. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `count_nodes(8(4(2, 6), 9))` returns `5`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - 'def count_nodes(node):'
  - |2-
        if node is None:
            return 0
  - |2-
        left = count_nodes(node.left)
        right = count_nodes(node.right)
  - '    return 1 + left + right'
  decoys:
  - '    return 1 + max(left, right)'
  - |2-
        if node is None:
            return 1
  replies:
  - piece: '    return 1 + max(left, right)'
    note: This counts the levels, because only the larger side is added. `count_nodes(8(4, 9))` returns `2`.
  - piece: |2-
          if node is None:
              return 1
    note: Now each empty place counts as a node. A single node has two of them, so `count_nodes(5)` returns `3`.
  reference_answer: 'Trust the two calls: `left` and `right` are the right numbers for the two smaller trees. Then
    only this one node is missing.'
  difficulty: 2
- key: tree-depth-first-search-do-4-reason
  concept: tree-depth-first-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: A tree has 5,000 nodes, and each node has only a right child. A recursive function walks through it, with
    one call for each node. What happens in CPython with its usual settings?
  options:
  - text: It works, because each node gets only one call
    note: The number of calls is small enough. But how many of them are open at the same time at the lowest node?
  - text: It stops, because too many calls wait at once
    correct: true
  - text: It never ends, because no node has a left child
    note: A missing left child is an empty tree, and its call returns at once.
  reference_answer: All 5,000 calls are open when the lowest node is reached. The usual limit is 1,000, so the function
    stops with a `RecursionError`. In an evenly filled tree of this size only about 13 calls wait.
  difficulty: 2
- key: empty-tree-base-case-do-1-reason
  concept: empty-tree-base-case
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You ask each person in a family tree another question: "How many people named Kim are there from you downwards,
    counting yourself?" What should an empty place answer?'
  options:
  - text: Zero
    correct: true
  - text: One
    note: Then every empty place would add a Kim who does not exist.
  - text: Nothing at all
    note: The person above adds two answers to get their own. What can they add if one is missing?
  reference_answer: There is nobody in an empty place, so there is no Kim. And 0 does not change the sum of the parent.
  difficulty: 1
- key: empty-tree-base-case-do-2-rebuild
  concept: empty-tree-base-case
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return True if the value `wanted` is somewhere in the tree, and False if not. Each node has a `value`, a `left` and a `right`. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Examples: `holds(8(4(2, 6), 9), 6)` returns `True`, and `holds(8(4(2, 6), 9), 7)` returns `False`.
  code: true
  text: |-
    def holds(node, wanted):
        if node is None:
            return {{False}}
        if node.value == wanted:
            return {{True}}
        return holds(node.left, wanted) {{or}} holds(node.right, wanted)
  decoys:
  - and
  - None
  replies:
  - piece: and
    gap: 3
    note: With `and`, the value must be on both sides. `holds(8(4, 9), 4)` returns `False`.
  - piece: None
    gap: 1
    note: The parent passes this on as its own answer. `holds(5, 3)` returns `None`, and the task asks for True or
      False.
  reference_answer: In the empty tree there is nothing to find. One side with the value is enough, so the answers
    are joined with `or`.
  difficulty: 2
- key: empty-tree-base-case-do-3-rebuild
  concept: empty-tree-base-case
  kind: check
  dimension: application
  format: fix
  prompt: 'This function should return the sum of all values in a tree. The sum of the empty tree is 0. `total(4(None,
    9))` should return `13`, but stops with an `AttributeError`. Find the line to fix. Each node has a `value`, a
    `left` and a `right`. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None,
    9)` there is no left child.'
  code: true
  lines:
  - 'def total(node):'
  - '    if node.left is None and node.right is None:'
  - '        return 0'
  - '    left = total(node.left)'
  - '    right = total(node.right)'
  - '    return node.value + left + right'
  wrong: 1
  fix: '    if node is None:'
  decoys:
  - '    if node.value is None:'
  - '    if node.left is None:'
  replies:
  - piece: '    if node.value is None:'
    note: An empty place is not a node with an empty value. It is no node at all. `total(5)` stops with an `AttributeError`.
  - piece: '    if node.left is None:'
    note: This stops at each node without a left child, and the values 5 and 3 are lost. `total(5(None, 3))` returns
      `0`.
  reference_answer: The first two lines should handle the empty tree. Then a leaf gets 0 from both sides and adds
    its own value.
  difficulty: 2
- key: empty-tree-base-case-do-4-reason
  concept: empty-tree-base-case
  kind: check
  dimension: comprehension
  format: choice
  prompt: Somebody wants the number of nodes on the shortest way from the root to a leaf. The empty tree returns 0,
    and each node returns `1 + min(left, right)`. The root has only a right child, and this child is a leaf. What
    does the function return, and what is right?
  options:
  - text: It returns 2, and that is right
    note: The right side gives 1. But what does the empty left side give, and which of the two does `min` take?
  - text: It returns 0, but 2 is right
    note: Only the empty tree returns 0. The root adds 1 to the answer it takes.
  - text: It returns 1, but 2 is right
    correct: true
  reference_answer: '`min` takes the 0 of the empty side, as if the root were a leaf. An empty side is not a way to
    a leaf, so it must be left out.'
  difficulty: 3
- key: traversal-orders-do-1-recognise
  concept: traversal-orders
  kind: check
  dimension: comprehension
  format: choice
  prompt: A tidy person cleans a house of boxes. A box may hold a left and a right box, and those may hold boxes too.
    This person cleans a box only when both boxes in it are clean. When does this person deal with each box?
  options:
  - text: After both of its branches
    correct: true
  - text: Before both of its branches
    note: Then the outer box would be cleaned first, and the boxes in it would still be dirty.
  - text: Between its two branches
    note: Then the right box would still be dirty at that moment.
  reference_answer: The inner boxes come first, so the smallest boxes start and the outermost box is last. This is
    post-order.
  difficulty: 1
- key: traversal-orders-do-2-reason
  concept: traversal-orders
  kind: check
  dimension: application
  format: blanks
  prompt: The root of a tree is 7, with the children 3 and 9. Node 3 has the children 1 and 5. The nodes 1, 5 and
    9 have no children. The same walk goes through the tree three times. Finish the lists.
  text: |-
    Before the branches: 7, 3, 1, 5, 9
    Between the branches: 1, {{3}}, {{5}}, 7, 9
    After the branches: 1, 5, 3, {{9}}, {{7}}
  replies:
  - piece: '5'
    gap: 1
    note: Node 5 is on the right side of 3. Who is written between the 1 and the right side?
  - piece: '7'
    gap: 3
    note: The root waits for its right branch too. Who is still missing there?
  - piece: '9'
    gap: 4
    note: The 9 has no children, so it is written as soon as the walk gets there. The root comes later.
  reference_answer: 'Between: first everything on the left of 7, which is 1, 3, 5. After: each parent waits for its
    children, so the root is last.'
  difficulty: 2
- key: traversal-orders-do-3-rebuild
  concept: traversal-orders
  kind: check
  dimension: application
  format: order
  prompt: |-
    Add the values of a tree to the list `out` in pre-order: each parent stands before everybody below it, and the left branch comes before the right one. Return the list. Each node has a `value`, a `left` and a `right`. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `parents_first(8(4(2, 6), 9), [])` returns `[8, 4, 2, 6, 9]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def parents_first(node, out):
        if node is not None:
  - '        out.append(node.value)'
  - '        parents_first(node.left, out)'
  - '        parents_first(node.right, out)'
  - '    return out'
  decoys:
  - '        out = [node.value]'
  - '        out.append(node.left.value)'
  replies:
  - piece: '        out = [node.value]'
    note: This gives every call a new list, and nobody sees the lists of the calls below. `parents_first(8(4, 9),
      [])` returns `[8]`.
  - piece: '        out.append(node.left.value)'
    note: Each call writes its own value, not the value of a child. A leaf has no child. `parents_first(5, [])` stops
      with an `AttributeError`.
  - piece: '        parents_first(node.left, out)'
    before: '        out.append(node.value)'
    note: Now the left branch is written before its parent. `parents_first(8(4, 9), [])` returns `[4, 8, 9]`.
  reference_answer: All calls add to the same list, so nobody has to join lists. The place of `append` decides the
    order.
  difficulty: 2
- key: traversal-orders-do-4-reason
  concept: traversal-orders
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program shows the size of each folder. A folder may have up to two subfolders. The size of a folder is
    the size of its own files plus the sizes of its subfolders. Which order fits, and why?
  options:
  - text: 'Pre-order: the outer folder is the largest one'
    note: It may be the largest, but its size is not known yet when the walk arrives there.
  - text: 'In-order: the left and the right side are equal'
    note: Between the branches, the size of the right subfolder is still missing.
  - text: 'Post-order: a folder needs two finished sums'
    correct: true
  reference_answer: Each folder can only add up when both subfolders have reported. So the work is done after both
    branches.
  difficulty: 2
- key: tree-depth-first-search-recall-1-reason
  concept: tree-depth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A recursive function walks through a tree and visits the left side first. At some moment, several of its
    calls are open. Which nodes do they belong to?
  options:
  - text: All the nodes that the function has visited so far
    note: The calls for finished branches have returned, so they are not open any more.
  - text: The nodes on the way from the root to this node
    correct: true
  - text: All the nodes on the same level as this node
    note: That would be a search level by level. Here each open call waits for a call one level below it.
  reference_answer: Each open call waits for one of its children. Together they form one path downwards, so there
    are never more of them than the tree has levels.
  difficulty: 2
- key: tree-depth-first-search-recall-2-reason
  concept: tree-depth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You write a recursive function for a tree. For the two calls on `node.left` and `node.right`, what may you
    assume while you write the last line?
  options:
  - text: Both run at the same moment and wait for each other
    note: The left call is finished before the right one starts.
  - text: Both must be traced to the leaves before you go on
    note: You may trace a small example as a test. To write the line, you need only what the calls promise.
  - text: Both return the right answer for their smaller tree
    correct: true
  reference_answer: If the empty tree is right, and the last line is right whenever both smaller answers are right,
    the function is right for every tree.
  difficulty: 1
- key: tree-depth-first-search-solve-1-transfer
  concept: tree-depth-first-search
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A crate can hold up to two smaller crates, and those can hold crates too. `node.value` is the price of the crate itself, without the crates in it. Return how many crates cost more than `limit`. We write a crate with the price 8 and the crates 4 and 9 in it as `8(4, 9)`.

    Example: `dear_crates(8(4(2, 6), 9), 5)` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - limit < node.value
    - (node.value > limit)
    - not node.value <= limit
  - - dear_crates(node.right, limit) + dear_crates(node.left, limit)
    - (dear_crates(node.left, limit) + dear_crates(node.right, limit))
  text: |-
    def dear_crates(node, limit):
        if node is None:
            return {{0}}
        here = 1 if {{node.value > limit}} else 0
        return here + {{dear_crates(node.left, limit) + dear_crates(node.right, limit)}}
  decoys:
  - '1'
  - node.value < limit
  - dear_crates(node.left, limit)
  replies:
  - piece: '1'
    gap: 1
    note: Then both empty sides count as dear crates. `dear_crates(5, 6)` returns `2`.
  - piece: node.value < limit
    gap: 2
    note: This counts the cheap crates. `dear_crates(8(4, 9), 7)` returns `1`.
  - piece: dear_crates(node.left, limit)
    gap: 3
    note: The right side is never asked, so the 9 is missing. `dear_crates(8(4, 9), 7)` returns `1`.
  reference_answer: The answer is this crate, counted as 1 or 0, plus the answers of the two smaller ones.
  difficulty: 3
- key: tree-depth-first-search-solve-2-rebuild
  concept: tree-depth-first-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This function counts the levels of a tree without recursion. It keeps pairs of a node and its level on
    a stack. `levels(4(None, 9(None, 7)))` should return `3`, but returns `1`. Find the line to fix. Each node has
    a `value`, a `left` and a `right`. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child
    9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - |-
    def levels(root):
        best = 0
  - '    waiting = [(root, 1)]'
  - '    while waiting:'
  - '        node, level = waiting.pop()'
  - |2-
            if node is not None:
                best = max(best, level)
  - '            waiting.append((node.left, level + 1))'
  - '            waiting.append((node.right, level))'
  - '    return best'
  wrong: 6
  fix: '            waiting.append((node.right, level + 1))'
  decoys:
  - '            waiting.append((node.left, level + 1))'
  - '            waiting.append((node.right, 1))'
  replies:
  - piece: '            waiting.append((node.left, level + 1))'
    note: Now the left child goes on the stack twice, and the right side is never visited. `levels(5(None, 3))` returns
      `1`.
  - piece: '            waiting.append((node.right, 1))'
    note: Then each right child is on level 1, as if it were a root. `levels(5(None, 3))` returns `1`.
  reference_answer: A child stands one level below its parent, on the right side as well as on the left.
  difficulty: 3
- key: tree-depth-first-search-solve-3-reason
  concept: tree-depth-first-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tree has 6 nodes. The root A has the children B and C. B has the children D and E, and D has one child,
    F. A recursive function makes one call for each node and also one for each empty place. How many calls are open
    at the same time at most, counting the call for an empty place too?
  answer: 5
  tolerance: 0
  reference_answer: 'The longest way down is A, B, D, F. When the call for F asks its empty left side, five calls
    are open: four for nodes and one for the empty place.'
  difficulty: 3
- key: empty-tree-base-case-recall-1-reason
  concept: empty-tree-base-case
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: 'A function on trees joins the answers of both sides with `and`: "Is every value positive?" What must it
    return for the empty tree?'
  options:
  - text: '`True`'
    correct: true
  - text: '`False`'
    note: Then every leaf would get `False` from both sides, and the answer would be `False` for every tree.
  - text: '`0`'
    note: Python treats 0 like `False` in an `and`. So each leaf would turn the answer into 0.
  reference_answer: No value in the empty tree breaks the rule. And `True` does not change the result of an `and`.
  difficulty: 2
- key: empty-tree-base-case-recall-2-reason
  concept: empty-tree-base-case
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is it better to stop a recursion at `None` than at a leaf?
  options:
  - text: It takes fewer calls, because the leaves are left out
    note: 'It takes more calls: each empty place gets one. But they return at once.'
  - text: One test then covers nodes with no, one or two children
    correct: true
  - text: A leaf cannot be recognised, because it has no value
    note: A leaf has a value, and both of its children are `None`. You could test for that.
  reference_answer: A node with one child has one empty side. If the function can answer for `None`, this side needs
    no special line.
  difficulty: 1
- key: empty-tree-base-case-solve-1-rebuild
  concept: empty-tree-base-case
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Return how many nodes are on the shortest way from the root to a leaf. An empty side is not a way to a leaf. The empty tree returns 0. Each node has a `value`, a `left` and a `right`. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `shortest_way(5(None, 3(2, 4)))` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def shortest_way(node):
        if node is None:
            return 0
  - |2-
        left = shortest_way(node.left)
        right = shortest_way(node.right)
  - |2-
        if node.left is None or node.right is None:
            return 1 + left + right
  - '    return 1 + min(left, right)'
  decoys:
  - '    return 1 + left + right'
  - |2-
        if node.left is None and node.right is None:
            return 1 + left + right
  replies:
  - piece: '    return 1 + left + right'
    note: With two children this adds both ways. `shortest_way(8(4, 9))` returns `3`.
  - piece: |2-
          if node.left is None and node.right is None:
              return 1 + left + right
    note: A node with one child passes this test and goes to the last line. There the 0 of the empty side wins. `shortest_way(5(None,
      3))` returns `1`.
  reference_answer: If one side is empty, its answer is 0, so `left + right` is the answer of the other side. Only
    with two children is there a choice, and then the smaller one wins.
  difficulty: 4
- key: empty-tree-base-case-solve-2-transfer
  concept: empty-tree-base-case
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A hiking club has a tree of helpers. Each helper has up to two helpers below them. `node.value` is the number of phone calls that a helper has made. Return the largest number of calls that anybody made. If there are no helpers, return 0. We write a helper with 8 calls and two helpers below them as `8(4, 9)`.

    Example: `most_calls(3(7(2, 6), 4))` returns `7`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - node == None
    - not node
    - None is node
    - (node is None)
  - - max(most_calls(node.right), most_calls(node.left))
  - - max(below, node.value)
    - node.value if node.value > below else below
    - below if below > node.value else node.value
  text: |-
    def most_calls(node):
        if {{node is None}}:
            return 0
        below = {{max(most_calls(node.left), most_calls(node.right))}}
        return {{max(node.value, below)}}
  decoys:
  - node.left is None
  - most_calls(node.left) + most_calls(node.right)
  - node.value + below
  replies:
  - piece: node.left is None
    gap: 1
    note: This looks at the helper below and not at the place itself. A single helper counts as nobody. `most_calls(5)`
      returns `0`.
  - piece: most_calls(node.left) + most_calls(node.right)
    gap: 2
    note: This adds the two sides. Nobody made that many calls. `most_calls(1(4, 9))` returns `13`.
  - piece: node.value + below
    gap: 3
    note: The question is who made the most, not how many calls there were in all. `most_calls(8(4, 9))` returns `17`.
  reference_answer: Nobody makes fewer than 0 calls, so 0 never beats a real number. The largest number is either
    here or on one of the two sides.
  difficulty: 3
- key: empty-tree-base-case-solve-3-recognise
  concept: empty-tree-base-case
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Each line is a question about a tree. Sort them by the answer that the function must give for the empty
    tree.
  groups:
    '0':
    - How many leaves are there?
    - What is the sum of all values?
    'False':
    - Is there a node with the value 7?
    - Does any node have two children?
    'True':
    - Are all values even?
    - Does nobody have two children?
  replies:
  - piece: How many leaves are there?
    note: The question asks for a number. How many leaves can there be without any node?
  - piece: What is the sum of all values?
    note: The parent adds this answer to its own value. Which number changes nothing?
  - piece: Is there a node with the value 7?
    note: In the empty tree there is no node at all, so no 7 either.
  - piece: Does any node have two children?
    note: One such node would be needed for a yes. The empty tree has none.
  - piece: Are all values even?
    note: To make this false, there must be an odd value somewhere. Is there one?
  - piece: Does nobody have two children?
    note: To make this false, there must be a node with two children. Is there one?
  reference_answer: Counts and sums start at 0. "Is there one?" is false when nothing is there. "All" and "nobody"
    are true, because nothing breaks the rule.
  difficulty: 2
- key: traversal-orders-recall-1-reason
  concept: traversal-orders
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Pre-order, in-order and post-order come from the same recursive walk. What makes them different?
  options:
  - text: The order in which the nodes are reached
    note: In all three, the walk goes down the left side first and reaches the nodes in the same order.
  - text: The moment when a node is handled
    correct: true
  - text: The number of times each node is visited
    note: In all three, each node gets exactly one call.
  reference_answer: The calls are the same. The line that handles the node stands before the two calls, between them
    or after them.
  difficulty: 1
- key: traversal-orders-recall-2-reason
  concept: traversal-orders
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You see one list of the values of a tree. The root is the last value. Which order is it, if the tree has
    nodes on both sides of the root?
  options:
  - text: Post-order
    correct: true
  - text: Pre-order
    note: There the root is handled on arrival, before everything else.
  - text: In-order
    note: There the right branch still follows after the root.
  reference_answer: In post-order a node waits for both branches. The root waits for all the others.
  difficulty: 1
- key: traversal-orders-solve-1-rebuild
  concept: traversal-orders
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'A tree of tasks is given: a task can only be done when both tasks below it are done. This function should
    list the tasks in post-order, the left branch first. `work_plan(8(4(2, 6), 9))` should return `[2, 6, 4, 9, 8]`,
    but returns `[2, 4, 6, 8, 9]`. Find the line to fix. Each node has a `value`, a `left` and a `right`. We write
    a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - 'def work_plan(node):'
  - '    if node is None:'
  - '        return []'
  - '    left = work_plan(node.left)'
  - '    right = work_plan(node.right)'
  - '    return left + [node.value] + right'
  wrong: 5
  fix: '    return left + right + [node.value]'
  decoys:
  - '    return [node.value] + left + right'
  - '    return right + left + [node.value]'
  replies:
  - piece: '    return [node.value] + left + right'
    note: Now each task stands before the tasks that it needs. `work_plan(8(4, 9))` returns `[8, 4, 9]`.
  - piece: '    return right + left + [node.value]'
    note: The task is last, but the right branch comes before the left one. `work_plan(8(4, 9))` returns `[9, 4, 8]`.
  reference_answer: A task may only stand in the list after both of its branches.
  difficulty: 2
- key: traversal-orders-solve-2-transfer
  concept: traversal-orders
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A calculation is stored as a tree. A node without children holds a number. Every other node holds "-" or "*" and has two children. Return the result. We write 9 - 4 as `-(9, 4)`, and (9 - 4) * 2 as `*(-(9, 4), 2)`.

    Example: `work_out(-(*(2, 5), 3))` returns `7`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - node.right is None
    - node.left == None
    - not node.left
    - not node.right
    - node.right == None
    - node.left is None and node.right is None
    - node.value != "-" and node.value != "*"
    - node.value not in ("-", "*")
  - []
  - - (first - second)
    - -second + first
  text: |-
    def work_out(node):
        if {{node.left is None}}:
            return node.value
        first = work_out(node.left)
        second = {{work_out(node.right)}}
        if node.value == "-":
            return {{first - second}}
        return first * second
  decoys:
  - node is None
  - work_out(node.left)
  - second - first
  replies:
  - piece: node is None
    gap: 1
    note: Here the end is a number, and a number is a real node. For `work_out(7)` the function goes on below the
      7 and stops with an `AttributeError`.
  - piece: work_out(node.left)
    gap: 2
    note: Then both numbers come from the left side. `work_out(*(3, 5))` returns `9`.
  - piece: second - first
    gap: 3
    note: This turns the minus around. `work_out(-(9, 4))` returns `-5`.
  reference_answer: 'A sign can only be used when both of its numbers are known. So the walk goes down first and calculates
    on the way back: post-order.'
  difficulty: 3
- key: traversal-orders-solve-3-reason
  concept: traversal-orders
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: All values in a tree are different. Its pre-order is 6, 2, 1, 4, 9, 7. Its in-order is 1, 2, 4, 6, 7, 9.
    How many nodes are on the left side of the root?
  answer: 3
  tolerance: 0
  reference_answer: 'The first value in pre-order is the root: 6. In the in-order list, everything before the 6 is
    on its left side: 1, 2 and 4.'
  difficulty: 3
- key: tree-depth-first-search-connect-1-reason
  concept: tree-depth-first-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A tree has the values 5 at the root, 3 and 8 as its children. A program walks through it without recursion.
    It keeps a list, always takes the **last** node from it and then adds both children. It should visit the left
    child first. What must it do?
  options:
  - text: Add the left child first, then the right one
    note: The last one added is taken first. Which child would that be?
  - text: Add both, but take the first node of the list
    note: Then it would no longer be a stack, and the program would walk level by level.
  - text: Add the right child first, then the left one
    correct: true
  reference_answer: A stack gives back what was added last. If the left child 3 is added last, it lies on top and
    comes next.
  difficulty: 3
- key: empty-tree-base-case-connect-1-recognise
  concept: empty-tree-base-case
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Compare a recursive function on a chain of linked nodes with one on a tree. Both stop at `None`. What is
    the main difference for the memory of the open calls?
  options:
  - text: In the tree, calls for one branch end before the next starts
    correct: true
  - text: In the tree, the calls for both branches are open together
    note: The right call starts only when the left one has returned.
  - text: In the tree, no call has to wait, because it has two children
    note: 'Each call waits twice: once for each side.'
  reference_answer: In a chain of n nodes, all n calls are open at the end. In a tree, only the calls on one path
    are open, so the height counts. For an evenly filled tree this is far less than n.
  difficulty: 3
- key: tree-depth-first-search-distinguish-1
  concept: tree-depth-first-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A recursive walk starts at the root 1 and always takes the left side before the right one. Node 1 has
    the children 2 and 3. Node 2 has 4 and 5. Node 3 has 6 and 7, and node 7 has only a left child, 8. The call
    for node 5 has just started. Count nodes, not empty places.
  text: 'Calls that have returned: {{1}}

    Calls that are open: {{3}}

    Nodes not reached yet: {{4}}'
  decoys:
  - '2'
  - '5'
  replies:
  - piece: '2'
    gap: 1
    note: Node 2 is still waiting for node 5. Only the call for node 4 is done.
  - piece: '2'
    gap: 2
    note: The call for node 5 is open too, not only those above it.
  - piece: '5'
    gap: 3
    note: Count 3, 6, 7 and 8. Node 5 has just been reached.
  reference_answer: Only node 4 is finished. The open calls are the path 1, 2, 5. The whole right side of the root
    still waits.
  difficulty: 3
- key: empty-tree-base-case-distinguish-1
  concept: empty-tree-base-case
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A function for the largest value returns 0 for the empty tree. Every other node returns the largest of
    its own value and the two answers. For which tree is the result wrong?
  options:
  - text: Root -4, children -7 and -2
    correct: true
  - text: Root 5, children -3 and -9
    note: The 5 is larger than 0, so 5 comes out. That is right.
  - text: Root 0, one child -1
    note: The largest value really is 0.
  - text: Root -6, children -8 and 3
    note: The 3 is larger than 0, so 3 comes out. That is right.
  reference_answer: The 0 of an empty place wins against negative values. A base value must never beat a real one,
    as float("-inf") never does.
  difficulty: 3
- key: traversal-orders-distinguish-1
  concept: traversal-orders
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A tree has the root 5. Its left child 3 has the children 2 and 4. Its right child 8 has only a right child,
    9. Each list comes from a walk that takes the left side before the right one. Name the walk.
  text: '2, 3, 4, 5, 8, 9 is {{in-order}}

    5, 3, 2, 4, 8, 9 is {{pre-order}}

    2, 4, 3, 9, 8, 5 is {{post-order}}'
  decoys:
  - level by level
  replies:
  - piece: level by level
    gap: 2
    note: Level by level would give 5, 3, 8, 2, 4, 9.
  - piece: pre-order
    gap: 3
    note: In pre-order the root 5 comes first. Here it comes last.
  - piece: post-order
    gap: 1
    note: In post-order a parent comes after its children. Here 3 stands between 2 and 4.
  reference_answer: Pre-order starts with the root, post-order ends with it, and in-order has it between the left
    and the right side.
  difficulty: 3
---

## Finish one branch before you turn to the next {#tree-depth-first-search}
<!-- locator: Idea 1 -->
<!-- concept: tree-depth-first-search -->
<!-- level: beginner -->

A large family tree hangs on the wall. Ida stands at the top. Below Ida stand two children, Omar and Ruth. Below them stand the grandchildren, and so on. You want to read every name with your finger and miss nobody.

You follow one rule: **finish a branch before you start the one beside it.**

- From Ida you go down to Omar, the child on the left.
- You do not go to Ruth yet. First you read everybody below Omar.
- When nobody is left below Omar, your finger goes back up to Ida. Now it is Ruth's turn.

Your finger always goes back to the **last** person who still has an unread child.

What the parts stand for:

- a person is a **node**, and the person at the top is the **root**
- a person without children is a **leaf**
- the way back up is the **call stack**: the people whose branches are not finished yet

<!-- level: intermediate -->

In code, nobody has to remember the way back. Each person gets a call of their own, and that call waits until the calls for both children have returned.

```python
def depth(node):
    if node is None:
        return 0
    left = depth(node.left)
    right = depth(node.right)
    return 1 + max(left, right)
```

This function counts the generations. Say Omar has the children Lena and Max, Lena has one child, Kai, and Ruth has none.

- The calls go down: Ida, Omar, Lena, Kai. Now four calls are open.
- Kai has no children and returns 1. Lena returns 2.
- Only now does Omar's call ask Max, who returns 1. Omar returns 1 + max(2, 1) = 3.
- Ruth returns 1. Ida returns 1 + max(3, 1) = 4.

Read the code with **trust**. Suppose that `depth` is right for both smaller trees. Then one line is left to check: is 1 plus the larger of the two right for this node?

This way through a tree is called **depth-first search**.

<!-- level: advanced -->

The trust has a proof behind it: induction on the size of the tree. The function is right for the empty tree. If it is right for all smaller trees, the last line makes it right for this one.

**Time:** each node gets one call and each empty place gets one. A tree with n nodes has n + 1 empty places, so there are 2n + 1 calls. That is O(n).

**Memory:** the open calls form one path from the root downwards. So the stack grows to the height h of the tree, not to n. In a tree that is evenly filled, h is about log₂ n: 20 for a million nodes. In the worst case each node has one child, and h equals n. CPython's usual limit is 1,000 open calls, so such a tree stops the function with a `RecursionError`.

You can replace the calls with a list that you use as a stack. Put pairs of a node and its level on it, and take the last pair each time. This is still depth-first search, but the limit for calls no longer matters.


## The empty place gives the first answer {#empty-tree-base-case}
<!-- locator: Idea 2 -->
<!-- concept: empty-tree-base-case -->
<!-- level: beginner -->

You ask each person on the wall one question: "How many generations are there from you downwards?" Nobody can answer before their children have answered. So where does the first answer come from?

Look at the lowest row of Ida's family tree. Kai stands there and has no children. Below Kai there are two **empty places**. Ask an empty place the same question. It can answer at once: "None. Zero generations."

Now Kai can answer too: my own generation and zero more make 1.

You could also stop at people without children and say "1" there. But then you need more rules, because some people have a child on one side only. With the empty place as the end, **one rule fits everybody**: ask left, ask right, then add yourself.

What the parts stand for:

- an empty place is `None`, the **empty tree**
- its answer is the **base case**
- 0 is right because it adds nothing to the answer of the parent

<!-- level: intermediate -->

An empty place must give an answer that is true for "no nodes at all" and does not disturb the parent.

- **How many nodes?** 0, because the parent adds the answers.
- **Is the value 7 in here?** `False`. The parent joins the answers with `or`.
- **Are all bills paid?** `True`. No bill is open here, and the parent joins the answers with `and`.

A common mistake is to stop only at a leaf:

```python
def depth(node):
    if node.left is None and node.right is None:
        return 1
    return 1 + max(depth(node.left), depth(node.right))
```

Take a node 4 with only a right child, 9. It is not a leaf, so the function calls `depth(None)`. Then `None.left` stops the program with an `AttributeError`. The empty tree itself fails in the same way.

With `if node is None` at the top, a node may have two children, one or none. No case needs a line of its own.

<!-- level: advanced -->

The base value is the **neutral element** of the step that joins the answers: 0 for `+`, `False` for `or`, `True` for `and`. For the largest value there is no such number among the integers. You can use `float("-inf")`, or handle a missing side in the code.

Sometimes the honest answer for the empty tree does harm. Take the *shortest* way down to a leaf, counted in nodes. For the empty tree 0 seems right. But at a node with only one child, `1 + min(0, 5)` gives 1, as if this node were a leaf. An empty side is not a way to a leaf. So here you must leave the empty side out of `min`, with a test in the code or with infinity as its value.

So check two things: is the value right for the empty tree, and does the joining step still work with it?


## Write before, between or after the branches {#traversal-orders}
<!-- locator: Idea 3 -->
<!-- concept: traversal-orders -->
<!-- level: beginner -->

Three cousins copy the names from the wall. All three move their finger in the same way: down the left branch, back, down the right branch, back. Still they end up with three different lists.

They write a name down at different moments. Take Omar with his children Lena and Max:

- Ana writes a name when the finger **arrives**: Omar, Lena, Max.
- Ben writes it **between** the two branches: Lena, Omar, Max.
- Cleo writes it when both branches are **finished**: Lena, Max, Omar.

The finger comes past each person three times: on arrival, between the branches, and at the end. Each cousin uses one of these three moments.

What the parts stand for:

- the way of the finger is depth-first search
- the moment of writing is the place of one line in the code
- the three lists are called **pre-order**, **in-order** and **post-order**

<!-- level: intermediate -->

The three versions differ in the place of one line.

```python
def between(node, out):
    if node is not None:
        between(node.left, out)
        out.append(node.value)
        between(node.right, out)
    return out
```

If `append` stands above both calls, you get pre-order. If it stands below both, you get post-order.

Take the root 8 with the children 4 and 9, and let 4 have the children 2 and 6:

- **Pre-order:** 8, 4, 2, 6, 9. A parent comes before everybody below it.
- **In-order:** 2, 4, 6, 8, 9. The left branch comes first, then the parent, then the right branch.
- **Post-order:** 2, 6, 4, 9, 8. A parent comes after everybody below it.

The task tells you which one you need. To print a table of contents, the chapter comes before its sections: pre-order. To add up the sizes of folders, a folder needs the sizes of its subfolders first: post-order. In-order is for trees that are sorted from left to right.

<!-- level: advanced -->

All three take O(n) time if every call adds to the **same** list. The short form `between(node.left) + [node.value] + between(node.right)` builds new lists, and each value is copied again at every level above it. That makes O(n · h).

Do not write `def between(node, out=[])`. Python creates this list once, when it runs the `def` line. A second call would add to the result of the first one.

One list alone does not fix the tree. The pre-order 1, 2 fits a root 1 with a left child 2, and also a root 1 with a right child 2. Pre-order and in-order together fix it, if all values differ. The first value in pre-order is the root, and its place in the in-order list tells you what lies left and right of it.

**Where the picture breaks down:** in a real family tree a person can have five children, and "between" has no clear meaning then. In-order belongs to trees with a left and a right side.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Tree traversal](https://en.wikipedia.org/wiki/Tree_traversal) on Wikipedia, with the three orders and versions without recursion.
- [Why are default values shared between objects?](https://docs.python.org/3/faq/programming.html#why-are-default-values-shared-between-objects) in the Python FAQ, on why a list as a default value is shared between calls.
- On LeetCode: Maximum Depth of Binary Tree.
