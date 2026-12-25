---
slug: the-allowed-range
title: The allowed range
objectives:
- Work out which values may stand at a place in a search tree
- Pass a lower and an upper limit down through the calls
- Check a search tree by reading it in order, and say why that is enough
concepts:
- search-tree-bounds
- passing-bounds-down
- in-order-check
exercises:
- key: search-tree-bounds-do-1-reason
  concept: search-tree-bounds
  kind: check
  dimension: comprehension
  format: choice
  prompt: In another filing tree, the top folder has the number 40. You go to the right and come to folder 80. Then
    you go to the left, where a place is still empty. Which folder may hang there?
  options:
  - text: '35'
    note: It is smaller than 80. But you left folder 40 to the right. What does that say about everything here?
  - text: '85'
    note: You left folder 80 to the left. So the number must be smaller than 80.
  - text: '55'
    correct: true
  reference_answer: Right of 40 means larger than 40, and left of 80 means smaller than 80. Only 55 lies between them.
  difficulty: 1
- key: search-tree-bounds-do-2-reason
  concept: search-tree-bounds
  kind: check
  dimension: application
  format: blanks
  prompt: In a search tree with no repeats, the root is 60. Its children are 25 and 80. Node 25 has a right child,
    40. Finish the ranges for the empty places.
  text: |-
    Left of 25: below 25
    Left of 40: above {{25}} and below {{40}}
    Right of 40: above 40 and below {{60}}
    Left of 80: above 60 and below {{80}}
  replies:
  - piece: '60'
    gap: 1
    note: You left 60 to the left, so it is an upper limit. Which node did you leave to the right?
  - piece: '60'
    gap: 2
    note: The 60 is still true, but a step to the left has given a stricter limit.
  - piece: '80'
    gap: 3
    note: Node 80 is not on the way to this place. Which nodes are?
  - piece: '40'
    gap: 4
    note: Node 40 hangs on the other side of the root.
  reference_answer: Each step to the left sets a new upper limit, and each step to the right sets a new lower one.
    The other limit stays.
  difficulty: 2
- key: search-tree-bounds-do-3-rebuild
  concept: search-tree-bounds
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    All numbers in a well-filed tree lie between 0 and 100. The text `way` leads from the root to a place, for example "LR": first left, then right. Return the two limits for this place as a pair. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `limits(50(30(20, 40), 70), "LR")` returns `(30, 50)`.
  code: true
  text: |-
    def limits(node, way):
        low, high = 0, 100
        for step in way:
            if step == "L":
                {{high}} = node.value
                node = {{node.left}}
            else:
                {{low}} = node.value
                node = node.right
        return low, high
  decoys:
  - node.right
  replies:
  - piece: low
    gap: 1
    note: On the left of 5 the numbers are smaller, so 5 cannot be the lower limit. `limits(5(3, 8), "L")` returns
      `(5, 100)`.
  - piece: node.right
    gap: 2
    note: The step says "L", but this goes to the other child. `limits(20(10(5, 15), 30), "LL")` returns `(0, 30)`.
  reference_answer: If you go left, the node you leave is larger than everything that follows. So it is the new upper
    limit.
  difficulty: 2
- key: search-tree-bounds-do-4-reason
  concept: search-tree-bounds
  kind: check
  dimension: comprehension
  format: choice
  prompt: The root of a tree is 40. Its left child 20 has the children 10 and 30. Its right child 60 has the children
    35 and 70. Is this a search tree?
  options:
  - text: No, the 35 hangs in the wrong place
    correct: true
  - text: No, the 30 hangs in the wrong place
    note: Its way is left from 40 and right from 20. So it may lie between 20 and 40.
  - text: Yes, every child fits its parent
    note: That is true, but it is not enough. Look at the root as well.
  reference_answer: The 35 is smaller than its parent 60. But it is on the right side of 40, so it would have to be
    larger than 40.
  difficulty: 2
- key: passing-bounds-down-do-1-reason
  concept: passing-bounds-down
  kind: check
  dimension: comprehension
  format: choice
  prompt: At some place, the slip says "above 30 and below 50". Folder 42 hangs there. What does the slip for the
    right side of folder 42 say?
  options:
  - text: Above 30 and below 42
    note: This would be the slip for the left side.
  - text: Above 42, with no upper limit
    note: The upper limit is still true. Which number was on the old slip?
  - text: Above 42 and below 50
    correct: true
  reference_answer: To the right of 42 the numbers are larger than 42. The old upper limit, 50, is copied.
  difficulty: 1
- key: passing-bounds-down-do-2-reason
  concept: passing-bounds-down
  kind: check
  dimension: application
  format: blanks
  prompt: A function gets a node and two limits. It checks that the value lies between them and then calls itself
    for both children. The root is 20, and its children are 10 and 30. Node 30 has the children 15 and 40. The first
    call has the limits 0 and 100. Finish the trace.
  text: |-
    Node 20 gets the limits 0 and 100: fine
    Node 10 gets the limits 0 and {{20}}: fine
    Node 30 gets the limits 20 and {{100}}: fine
    Node 15 gets the limits 20 and {{30}}: {{not fine}}
  decoys:
  - fine
  replies:
  - piece: '30'
    gap: 2
    note: The limits come from the nodes on the way. A node sets limits only for the nodes below it.
  - piece: '100'
    gap: 3
    note: This was the upper limit for node 30. A step to the left of 30 sets a new one.
  - piece: fine
    gap: 4
    note: Compare 15 with both limits of this line.
  reference_answer: Node 15 is smaller than its parent 30. But the lower limit 20 comes from the root, and 15 is below
    it.
  difficulty: 2
- key: passing-bounds-down-do-3-rebuild
  concept: passing-bounds-down
  kind: check
  dimension: application
  format: order
  prompt: |-
    In this archive, a number may come more than once: equal numbers hang on the **right** side. So everything on the left of a node is smaller, and everything on the right is larger or equal. Return True if the tree keeps this rule. The first call has the limits 0 and 100, and all numbers lie between them. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Examples: `keeps_rule(5(3, 5), 0, 100)` returns `True`, and `keeps_rule(5(5, 8), 0, 100)` returns `False`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - 'def keeps_rule(node, low, high):'
  - |2-
        if node is None:
            return True
  - |2-
        left = keeps_rule(node.left, low, node.value)
        right = keeps_rule(node.right, node.value, high)
  - '    return left and right and low <= node.value < high'
  decoys:
  - '    return left and right and low < node.value <= high'
  - |2-
        left = keeps_rule(node.left, low, high)
        right = keeps_rule(node.right, low, high)
  replies:
  - piece: '    return left and right and low < node.value <= high'
    note: 'This turns the rule around: equal numbers would have to hang on the left. `keeps_rule(5(None, 5), 0, 100)`
      returns `False`.'
  - piece: |2-
          left = keeps_rule(node.left, low, high)
          right = keeps_rule(node.right, low, high)
    note: The limits never change, so no node is compared with another one. `keeps_rule(5(8, None), 0, 100)` returns
      `True`.
  reference_answer: The lower limit comes from a node that was left to the right, and there equal numbers are allowed.
    The upper limit stays strict.
  difficulty: 3
- key: passing-bounds-down-do-4-reason
  concept: passing-bounds-down
  kind: check
  dimension: comprehension
  format: choice
  prompt: A check of a search tree passes a lower and an upper limit down, and it tests `low < node.value < high`.
    Somebody makes the first call with 0 and 100. The tree is a single node with the value 100. What is the result?
  options:
  - text: True, because a single node has no parent
    note: The function does not ask for a parent. It compares 100 with the limits of the first call.
  - text: False, although a single node is always fine
    correct: true
  - text: An error, because 100 lies outside the range
    note: Nothing breaks. A comparison that fails gives a plain False.
  reference_answer: The first limits must be further out than every possible value. `float("-inf")` and `float("inf")`
    always are.
  difficulty: 2
- key: in-order-check-do-1-reason
  concept: in-order-check
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You read a filing tree in this way: left side, folder, right side. You hear 12, 18, 31, 27, 44. No number
    may come twice. What do you know?'
  options:
  - text: The tree is fine, because only one number falls
    note: One fall is enough. In a tidy tree, everything that is read later is larger.
  - text: The tree is wrong, because 12 is not the root
    note: The first number you read is the one furthest to the left. The root is read later.
  - text: The tree is wrong, because 27 follows 31
    correct: true
  reference_answer: In a search tree, this way of reading gives rising numbers. 31 and then 27 breaks the order.
  difficulty: 1
- key: in-order-check-do-2-reason
  concept: in-order-check
  kind: check
  dimension: application
  format: blanks
  prompt: The root of a tree is 40, with the children 15 and 60. Node 15 has only a right child, 45. You read the
    left side of each node first, then the node, then its right side. Finish the list.
  text: |-
    The values in this order: {{15}}, {{45}}, {{40}}, 60
    The list is not in order, because {{one value}} is smaller than the value before it
  decoys:
  - '60'
  - no value
  replies:
  - piece: '45'
    gap: 1
    note: Node 45 is the right child of 15. Which of the two is read first?
  - piece: '40'
    gap: 2
    note: The root waits until its whole left side has been read. Who is still missing there?
  - piece: '60'
    gap: 3
    note: This is on the right side of the root, so it comes after the root.
  - piece: no value
    gap: 4
    note: Compare each value with the one directly before it.
  reference_answer: 'The left side of 40 is read first: 15 and then its right child 45. After that comes 40, which
    is smaller than 45.'
  difficulty: 2
- key: in-order-check-do-3-rebuild
  concept: in-order-check
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    In a well-filed tree, everything on the left side of a node is smaller, and everything on its right side is larger. No number comes twice. Return True if a tree is well filed. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Examples: `tidy_archive(20(10(5, 15), 30))` returns `True`, and `tidy_archive(20(10(5, 25), 30))` returns `False`.
  code: true
  text: |-
    def read(node, out):
        if node is not None:
            read(node.left, out)
            {{out.append(node.value)}}
            {{read(node.right, out)}}
        return out

    def tidy_archive(root):
        out = read(root, [])
        return all({{a < b}} for a, b in zip(out, out[1:]))
  decoys:
  - a <= b
  - a > b
  replies:
  - piece: a <= b
    gap: 3
    note: This lets equal numbers pass. `tidy_archive(5(None, 5))` returns `True`.
  - piece: a > b
    gap: 3
    note: This asks for falling numbers. `tidy_archive(5(3, 8))` returns `False`.
  reference_answer: The value stands between the two calls, so the list goes from left to right. Then each value must
    be smaller than the next one.
  difficulty: 3
- key: in-order-check-do-4-reason
  concept: in-order-check
  kind: check
  dimension: comprehension
  format: choice
  prompt: In an archive, equal numbers are allowed, but only on the **right** side of a node. You read the tree in
    order and test that no value is smaller than the one before. Why can this test overlook a fault?
  options:
  - text: An equal number on the left gives the same list
    correct: true
  - text: An equal number on the right makes the list fall
    note: Two equal values side by side do not fall. The test lets them pass, and here that is right.
  - text: An equal number may be read before a smaller one
    note: Then the list would fall, and the test would notice.
  reference_answer: A 5 with another 5 on its left and a 5 with another 5 on its right both give 5, 5. The list does
    not show the side. Limits that are passed down do.
  difficulty: 3
- key: search-tree-bounds-recall-1-reason
  concept: search-tree-bounds
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You check a tree by comparing each node with its two children. Why is that not enough for a search tree?
  options:
  - text: A node must also fit its neighbours on the same level
    note: The level plays no part in the rule. Think of the nodes on the way from the root.
  - text: A node must also fit all the nodes further up
    correct: true
  - text: A node must also fit all the nodes further down on both sides
    note: If every node fits all the nodes above it, this is covered already. Which nodes does a comparison with the
      children leave out?
  reference_answer: 'The rule speaks of whole sides: everything on the left is smaller. A node can fit its parent
    and still be on the wrong side of the root.'
  difficulty: 1
- key: search-tree-bounds-recall-2-reason
  concept: search-tree-bounds
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You walk down a search tree and keep a lower and an upper limit. What changes when you go from a node to
    its right child?
  options:
  - text: The upper limit becomes the value of this node
    note: That is right for a step to the left. On the right side, are the values larger or smaller?
  - text: The lower limit becomes the value of this node
    correct: true
  - text: Both limits change, because the range moves on
    note: The upper limit comes from another node further up, and it is still true.
  reference_answer: Everything on the right is larger than the node you leave. The upper limit stays as it was.
  difficulty: 1
- key: search-tree-bounds-solve-1-transfer
  concept: search-tree-bounds
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    The departures of a bus are stored in a search tree, in minutes after midnight. Return the first departure at or after `now`, or -1 if there is none. The tree is well filed: smaller times are on the left side of a node, larger ones on the right. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9.

    Examples: `next_bus(50(30(20, 40), 70), 35)` returns `40`, and `next_bus(50(30(20, 40), 70), 75)` returns `-1`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - now <= node.value
    - not node.value < now
  - []
  - []
  text: |-
    def next_bus(node, now):
        best = -1
        while node is not None:
            if {{node.value >= now}}:
                best = {{node.value}}
                node = {{node.left}}
            else:
                node = node.right
        return best
  decoys:
  - node.value > now
  - now
  - node.right
  replies:
  - piece: node.value > now
    gap: 1
    note: A bus that leaves exactly now still counts. `next_bus(20, 20)` returns `-1`.
  - piece: now
    gap: 2
    note: This returns your own time and not that of the bus. `next_bus(30, 20)` returns `20`.
  - piece: node.right
    gap: 3
    note: On the right there are only later buses. `next_bus(20(10, 30), 5)` returns `30`.
  reference_answer: 'A departure that is late enough is an upper limit: only an earlier one can be better, and that
    is on the left. This is the search for the first yes, in a tree.'
  difficulty: 4
- key: search-tree-bounds-solve-2-rebuild
  concept: search-tree-bounds
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'A new number should be hung into a well-filed tree, always at an empty place. The function should return
    the number of the node below which it is hung. The new number is not in the tree yet. `hang_below(50(30(20, 40),
    70), 45)` should return `40`, but returns `70`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has
    the left child 4 and the right child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - 'def hang_below(node, number):'
  - '    parent = None'
  - '    while node is not None:'
  - '        parent = node.value'
  - '        if number > node.value:'
  - '            node = node.left'
  - |2-
            else:
                node = node.right
  - '    return parent'
  wrong: 4
  fix: '        if number < node.value:'
  decoys:
  - '        if node.left is not None:'
  - '        if number == node.value:'
  replies:
  - piece: '        if node.left is not None:'
    note: This goes left whenever it can and never looks at the number. `hang_below(5(3, 8), 9)` returns `3`.
  - piece: '        if number == node.value:'
    note: The number is never in the tree, so this always goes right. `hang_below(5(3, 8), 2)` returns `8`.
  reference_answer: Smaller numbers go to the left. The last node on this way is the one below which the number is
    hung.
  difficulty: 2
- key: search-tree-bounds-solve-3-recognise
  concept: search-tree-bounds
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: in a guessing game you hear "too low" or "too high" after each guess, and you want to know which
    numbers are still possible. Task B: which numbers may stand at a certain place in a search tree? What do the two
    share?'
  options:
  - text: Each step moves one end of a range and keeps the other
    correct: true
  - text: Each step cuts the possible numbers into two equal halves
    note: That depends on the guess, or on the shape of the tree. A node may cut off only a single number.
  - text: Each step leads back to the number that came just before
    note: Neither the game nor the tree goes back. Older answers stay true.
  reference_answer: '"Too low" raises the lower end, like a step to the right. The other end still comes from an earlier
    step.'
  difficulty: 2
- key: passing-bounds-down-recall-1-reason
  concept: passing-bounds-down
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A recursive check of a search tree gets a node and the limits `low` and `high`. Which limits does it pass
    on for the left child?
  options:
  - text: '`node.value` and `high`'
    note: These are the limits for the right child, where the values are larger than this node.
  - text: '`node.left.value` and `node.value`'
    note: A child cannot set a limit for itself. The limits come only from the nodes above.
  - text: '`low` and `node.value`'
    correct: true
  reference_answer: Everything on the left is smaller than this node, so its value is the new upper limit. The lower
    limit is still true and is passed on.
  difficulty: 1
- key: passing-bounds-down-recall-2-reason
  concept: passing-bounds-down
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A check of a search tree passes limits down. What does it return for an empty place, and why?
  options:
  - text: True, because no number hangs there wrongly
    correct: true
  - text: False, because no number was found there
    note: Then every leaf would fail, because it has two empty places. No tree could ever pass.
  - text: The limits, because they were not used
    note: The caller joins the answers with `and`. It needs a yes or a no.
  reference_answer: The empty tree breaks no rule. And True does not change the result of an `and`.
  difficulty: 1
- key: passing-bounds-down-solve-1-transfer
  concept: passing-bounds-down
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    The prices of a shop are stored in a well-filed search tree: smaller prices on the left side of a node, larger ones on the right. Return the sum of all prices from `low` to `high`, with both limits included. Do not visit a side that cannot contain such a price. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9.

    Example: `sum_between(50(30(20, 40), 70), 25, 50)` returns `120`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - high < node.value
    - not node.value <= high
  - []
  text: |-
    def sum_between(node, low, high):
        if node is None:
            return 0
        if node.value < low:
            return {{sum_between(node.right, low, high)}}
        if {{node.value > high}}:
            return {{sum_between(node.left, low, high)}}
        return node.value + sum_between(node.left, low, high) + sum_between(node.right, low, high)
  decoys:
  - '0'
  - node.value >= high
  - node.value
  replies:
  - piece: '0'
    gap: 1
    note: The node is too low, but larger prices may be on its right side. `sum_between(5(3, 8), 6, 9)` returns `0`.
  - piece: node.value >= high
    gap: 2
    note: A price equal to `high` still counts. `sum_between(5(3, 8), 4, 8)` returns `5`.
  - piece: node.value
    gap: 3
    note: This price is too high and must not be added. `sum_between(5(3, 8), 2, 4)` returns `5`.
  reference_answer: If a price is too low, everything on its left is too low as well. So only the right side is left,
    and the other way round.
  difficulty: 4
- key: passing-bounds-down-solve-2-rebuild
  concept: passing-bounds-down
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'In a well-filed tree, everything on the left side of a node is smaller, and everything on its right side
    is larger. No number comes twice. This function should return True only for such trees. All numbers lie between
    0 and 100, and these are the limits of the first call. `check(50(30(20, 60), 70), 0, 100)` should return `False`,
    but returns `True`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right
    child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - |-
    def check(node, low, high):
        if node is None:
  - '        return True'
  - '    if node.value <= low or node.value >= high:'
  - '        return False'
  - '    left = check(node.left, low, node.value)'
  - '    right = check(node.right, node.value, 100)'
  - '    return left and right'
  wrong: 5
  fix: '    right = check(node.right, node.value, high)'
  decoys:
  - '    right = check(node.right, low, high)'
  - '    right = check(node.right, node.value, node.right)'
  replies:
  - piece: '    right = check(node.right, low, high)'
    note: The lower limit must rise to the value of the node that you leave. `check(5(None, 3), 0, 100)` returns `True`.
  - piece: '    right = check(node.right, node.value, node.right)'
    note: A limit has to be a number. Here it is a node, and a number cannot be compared with that. `check(5(None,
      8), 0, 100)` stops with a `TypeError`.
  reference_answer: The 60 hangs on the left side of 50. This limit is in `high` when the function comes to 30, and
    it must be passed on.
  difficulty: 3
- key: passing-bounds-down-solve-3-reason
  concept: passing-bounds-down
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A search tree holds whole numbers, and none comes twice. The way to an empty place leads from the root 100
    to the left, from 40 to the right, from 90 to the left and from 52 to the right. How many different numbers could
    be hung there?
  answer: 37
  tolerance: 0
  reference_answer: 'The limits are: below 100, above 40, below 90, above 52. The strict ones are 52 and 90. From
    53 to 89 there are 37 numbers.'
  difficulty: 3
- key: in-order-check-recall-1-reason
  concept: in-order-check
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: An in-order walk of a tree gives a list of its values. No value may come twice. How do you see in this list
    whether the tree is a search tree?
  options:
  - text: The largest value stands in the middle of the list
    note: The largest value is read last in a search tree. Where the root stands depends on the shape.
  - text: The first value is the root, and the leaves follow
    note: That would be true for a walk that handles the parent first.
  - text: Each value is larger than the one before it
    correct: true
  reference_answer: Everything on the left of a node is read before it, and everything on the right after it. So a
    search tree gives rising values, and only a search tree does.
  difficulty: 1
- key: in-order-check-recall-2-reason
  concept: in-order-check
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You check an in-order walk while it runs. How many earlier values do you have to remember for the comparison?
  options:
  - text: All of them
    note: If the values have risen so far, one of the earlier ones is the largest. Which one?
  - text: Only the last one
    correct: true
  - text: The value of the parent
    note: The parent need not be the value that was read just before. It may come later.
  reference_answer: If the values have risen so far, the last one is the largest. A new value above it is above all
    the others too.
  difficulty: 1
- key: in-order-check-solve-1-rebuild
  concept: in-order-check
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Return the smallest difference between any two values in a well-filed search tree. The tree has at least two nodes, no value comes twice, and all values lie between 0 and 100. The walk goes in order and uses a stack of its own. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `smallest_gap(50(30(20, 48), 70))` returns `2`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def smallest_gap(node):
        waiting, last, best = [], None, 100
        while waiting or node is not None:
  - |2-
            while node is not None:
                waiting.append(node)
                node = node.left
  - '        node = waiting.pop()'
  - |2-
            if last is not None:
                best = min(best, node.value - last)
  - |2-
            last = node.value
            node = node.right
  - '    return best'
  decoys:
  - '        node = waiting.pop(0)'
  - |2-
            last = node.value
            node = node.left
  replies:
  - piece: '        node = waiting.pop(0)'
    note: This takes the oldest node, the root, although the smallest value is at the end of the stack. Then the root
      is visited before its left side. `smallest_gap(9(7, None))` returns `-2`.
  - piece: |2-
              last = node.value
              node = node.left
    note: The left side is finished already. Here the 3 is read a second time and the 8 never. `smallest_gap(5(3,
      8))` returns `-2`.
  reference_answer: In sorted order, the two closest values stand side by side. So it is enough to compare each value
    with the one that was read before.
  difficulty: 4
- key: in-order-check-solve-2-transfer
  concept: in-order-check
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    The offers for a flat are stored by price in a well-filed search tree. Return the price of the offer that is number `k` from the cheapest: `k = 1` is the cheapest one. There are at least `k` offers. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9.

    Example: `offer(50(30(20, 40), 70), 3)` returns `40`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - []
  - - sorted(collect(root, []))[k - 1]
    - collect(root, [])[-1 + k]
  text: |-
    def collect(node, out):
        if node is not None:
            {{collect(node.left, out)}}
            out.append(node.value)
            {{collect(node.right, out)}}
        return out

    def offer(root, k):
        return {{collect(root, [])[k - 1]}}
  decoys:
  - collect(root, [])[k]
  - collect(node, out)
  replies:
  - piece: collect(root, [])[k]
    gap: 3
    note: The places in a list start at 0, so the first price is at place 0. `offer(5, 1)` stops with an `IndexError`.
  - piece: collect(node, out)
    gap: 1
    note: The function calls itself for the same node again and again. `offer(5, 1)` stops with a `RecursionError`.
  reference_answer: The in-order walk of a search tree gives the prices in rising order. Number `k` stands at place
    `k - 1`, because the places start at 0.
  difficulty: 3
- key: in-order-check-solve-3-rebuild
  concept: in-order-check
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'In a well-filed tree, everything on the left side of a node is smaller, and everything on its right side
    is larger. No number comes twice. This function reads the tree in order. It should return the first value that
    is not larger than the one read before it, or -1 if there is none. `first_fault(20(10(5, 20), 30))` should return
    `20`, but returns `-1`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the
    right child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - |-
    def read(node):
        if node is None:
            return []
        return read(node.left) + [node.value] + read(node.right)
  - 'def first_fault(root):'
  - '    out = read(root)'
  - '    for before, value in zip(out, out[1:]):'
  - '        if value < before:'
  - '            return value'
  - '    return -1'
  wrong: 4
  fix: '        if value <= before:'
  decoys:
  - '        if value > before:'
  - '        if value == before:'
  replies:
  - piece: '        if value > before:'
    note: This reports the first value that is in order. `first_fault(5(3, 8))` returns `5`.
  - piece: '        if value == before:'
    note: This finds only repeats and lets falling values pass. `first_fault(5(None, 3))` returns `-1`.
  reference_answer: No number may come twice, so equal neighbours are a fault as well.
  difficulty: 3
- key: passing-bounds-down-connect-1-recognise
  concept: passing-bounds-down
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Task A: is a tree height-balanced? Each node must know the levels of its two sides. Task B: is a tree a
    search tree? Each node must respect the nodes above it. In which direction does the information travel?'
  options:
  - text: In A it goes down as limits, in B it comes up as results
    note: How many levels lie below a node is known only below. And who knows the nodes above a place?
  - text: In both it comes up as results, because both use recursion
    note: 'Recursion can carry information both ways: arguments go down, and return values come up.'
  - text: In A it comes up as results, in B it goes down as limits
    correct: true
  reference_answer: Ask who knows the fact that a node needs. If it lies below, return it. If it lies above, pass
    it as an argument.
  difficulty: 3
- key: in-order-check-connect-1-reason
  concept: in-order-check
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A list is sorted, and a search tree holds the same values. You want the value number 500 from the smallest.
    How do the two compare?
  options:
  - text: The list has it at a fixed place, the tree needs a walk
    correct: true
  - text: The tree is faster, because it leaves out half at each step
    note: This helps when you look for a value. But a node does not know how many values are on its left.
  - text: Both need one step, because both hold the values in order
    note: In a plain tree, no place has a number. You have to count on an in-order walk.
  reference_answer: '`values[499]` is one step. In the tree, an in-order walk reads the smaller values first. The
    tree wins at other work: adding a value without moving all the others.'
  difficulty: 3
- key: search-tree-bounds-distinguish-1
  concept: search-tree-bounds
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'In a tree, node 50 has the children 30 and 70, and 30 has the children 20 and 60. It is searched for
    60 as a search tree is searched: smaller goes left, larger goes right.'
  text: 'The search reads 50, then {{70}}

    The search says: {{not found}}

    The 60 hangs on the wrong side of node {{50}}'
  decoys:
  - '30'
  - found
  replies:
  - piece: '30'
    gap: 1
    note: 60 is larger than 50, so the search goes right.
  - piece: found
    gap: 2
    note: The search never goes to the left of 50, and the 60 is there.
  - piece: '30'
    gap: 3
    note: 'Compared with 30 the 60 is in order: larger, and on the right.'
  reference_answer: Every node on the way down limits the place. The 60 fits below 30, but not on the left of 50,
    so the search cannot find it.
  difficulty: 3
- key: passing-bounds-down-distinguish-1
  concept: passing-bounds-down
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A check can also work from below: each node gets the smallest and largest value of each branch. The root
    50 has the children 30 and 70. 30 has the children 20 and 60, and 70 has 65 and 80. Finish what the root gets
    and decides.'
  text: 'Smallest value on the left: {{20}}

    Largest value on the left: {{60}}

    Smallest value on the right: {{65}}

    The root is broken by its {{left}} side'
  decoys:
  - '30'
  - right
  replies:
  - piece: '30'
    gap: 2
    note: The branch of 30 holds 60 as well, and 60 is larger.
  - piece: '30'
    gap: 1
    note: The 20 hangs below 30 and is smaller.
  - piece: right
    gap: 4
    note: All values on the right, 65, 70 and 80, are larger than 50.
  reference_answer: From below, a node compares its value with the largest on the left and the smallest on the right.
    Passing limits down asks the same question the other way round.
  difficulty: 3
- key: in-order-check-distinguish-1
  concept: in-order-check
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: 'The root 50 has the children 30 and 70, and 30 has the children 20 and 60. Put the numbers in the order
    in which an in-order walk reads them: left side, node, right side.'
  items:
  - '20'
  - '30'
  - '60'
  - '50'
  - '70'
  replies:
  - piece: '60'
    before: '30'
    note: 30 is read after its left side and before its right side, where 60 hangs.
  - piece: '50'
    before: '60'
    note: The whole left side of 50 is read first, and 60 is part of it.
  - piece: '70'
    before: '50'
    note: 70 is on the right of 50, so it is read after it.
  - piece: '30'
    before: '20'
    note: 20 is on the left of 30, so it is read first.
  reference_answer: The walk reads 20, 30, 60, 50, 70. It follows the shape of the tree and not the size of the
    numbers, so the fall from 60 to 50 shows the fault.
  difficulty: 3
---

## Every folder on the way sets a limit {#search-tree-bounds}
<!-- locator: Idea 1 -->
<!-- concept: search-tree-bounds -->
<!-- level: beginner -->

An archive keeps its folders in a filing tree. The top folder has the number 50. Up to two folders hang below each one. The rule is: **everything on the left side is smaller, and everything on the right side is larger.**

Folder 30 hangs on the left of 50, and folder 70 on the right.

Now somebody hangs folder 60 on the right of folder 30. It looks fine, because 60 is larger than 30. But this place is on the left side of folder 50, and 60 is larger than 50.

If you look for 60 later, you start at the top and go right. There you never find it.

So a place has to respect **all** the folders on the way to it. On the right of 30 and on the left of 50, only the numbers from 31 to 49 are allowed.

What the parts stand for:

- the filing tree is a **binary search tree**
- the folders on the way from the top are the **ancestors** of a place
- together they give a **range**: a lower and an upper limit

<!-- level: intermediate -->

Walk down to a place and keep two limits. Each step changes one of them.

- **A step to the left:** the folder that you leave becomes the new **upper** limit.
- **A step to the right:** it becomes the new **lower** limit.

At the top there are no limits yet. Follow the way to the place on the right of folder 30:

- Start: no lower limit, no upper limit.
- Left from 50: the range is "below 50".
- Right from 30: the range is "above 30 and below 50".

The 60 is outside. So a test that compares only parent and child says "fine" and is wrong:

```python
def looks_fine(node):
    if node is None:
        return True
    if node.left is not None and node.left.value >= node.value:
        return False
    if node.right is not None and node.right.value <= node.value:
        return False
    return looks_fine(node.left) and looks_fine(node.right)
```

For 50(30(20, 60), 70) this returns True.

<!-- level: advanced -->

Why are two numbers enough, although a place may have twenty ancestors? Each ancestor that you left to the left gives an upper limit, and only the smallest of them counts. Each one that you left to the right gives a lower limit, and only the largest counts. On the way down the range can only get narrower. So the newest upper limit is always the smallest, and the newest lower limit is the largest.

The same range explains why the search works. If a number is in the tree, it lies in the only place whose range contains it. A search that follows the ranges needs O(h) steps, where h is the height.

Whether equal numbers are allowed is an agreement. Many texts forbid them. Others put them on the right side, and then the lower limit itself is allowed: low <= value < high. Ask for the rule before you write the test.


## Hand the range down to each child {#passing-bounds-down}
<!-- locator: Idea 2 -->
<!-- concept: passing-bounds-down -->
<!-- level: beginner -->

A new assistant should check the whole archive. The assistant does not want to look back up from each folder. So they write a **slip** with the allowed range and take it along.

At the top the slip says "any number". The assistant reads folder 50 and writes two new slips:

- for the left side: "below 50"
- for the right side: "above 50"

At folder 30, on the left side, the slip says "below 50". 30 is fine. Again there are two new slips:

- for its left side: "below 30"
- for its right side: "above 30 and **below 50**"

The "below 50" is copied from the old slip. That is the whole trick. If the assistant forgets to copy it, the wrong folder 60 slips through.

What the parts stand for:

- the slip is a pair of **arguments**, `low` and `high`
- a new slip is a call for a child
- the information travels **down**, and only "fine" or "not fine" comes back up

<!-- level: intermediate -->

The slip becomes two parameters.

```python
def well_filed(node, low, high):
    if node is None:
        return True
    if not low < node.value < high:
        return False
    return (well_filed(node.left, low, node.value)
        and well_filed(node.right, node.value, high))
```

The first call has no limits: `well_filed(root, float("-inf"), float("inf"))`. Every number lies between these two.

For the tree 50(30(20, 60), 70):

- 50 lies between -inf and inf. The left side gets (-inf, 50).
- 30 lies in this range. Its left side gets (-inf, 30), and its right side gets (30, 50).
- 20 is fine.
- 60 is not between 30 and 50. The answer is False.

Look at the two calls: each one replaces **one** limit by `node.value` and passes the other one on unchanged. An empty place returns True, because nothing hangs there wrongly.

<!-- level: advanced -->

You could also solve this from below: each node reports the smallest and the largest value of its branch. That works, but the report has three parts, and the empty tree has no smallest value. Passing the range down is simpler here, because each node can be judged as soon as you arrive.

**Cost:** O(n) time, because each node is visited at most once, and O(h) memory for the open calls. The walk stops at the first fault: `and` does not start the second call if the first one is False.

In languages with integers of a fixed size, the smallest and the largest integer are a poor start for the limits. The tree may contain exactly these values, and then the strict comparison rejects a correct tree. Python's `float("inf")` is larger than every integer. `None` as "no limit" also works, but it needs an extra test.

The same two parameters let you skip whole branches. If you want only the numbers from 20 to 40, a node with the value 50 tells you to leave out its right side.


## Read from left to right, the numbers rise {#in-order-check}
<!-- locator: Idea 3 -->
<!-- concept: in-order-check -->
<!-- level: beginner -->

A colleague checks the archive without any slips. They read all numbers aloud, always in the same way: first everything on the left side of a folder, then the folder itself, then everything on its right side.

In a tidy archive, the numbers must **rise** all the time: 20, 30, 50, 70. Everything smaller hangs on the left and is read earlier. Everything larger hangs on the right and is read later.

Now the archive with the wrong folder: 20, 30, **60, 50**, 70. After the 60 comes a 50. The numbers fall once, so something is wrong.

The colleague has to remember only **one** number: the last one they read. Each new number must be larger.

What the parts stand for:

- reading left side, folder, right side is the **in-order** walk
- the number they remember is a variable, for example `last`
- one fall proves a fault, and no fall proves that all is well

<!-- level: intermediate -->

The simplest version writes all values into a list and compares neighbours.

```python
def read(node, out):
    if node is not None:
        read(node.left, out)
        out.append(node.value)
        read(node.right, out)
    return out

def well_filed(root):
    out = read(root, [])
    return all(a < b for a, b in zip(out, out[1:]))
```

`zip(out, out[1:])` gives each value together with the next one: (20, 30), (30, 60), (60, 50), (50, 70). The pair (60, 50) breaks the rule.

Is it enough to compare neighbours? Yes. If each number is larger than the one before, it is larger than **all** earlier ones.

The comparison must be `<`, not `<=`. With `<=`, a tree with the same number twice would pass.

The in-order walk of a search tree is a sorted list for free. So the third value in it is the third smallest value of the tree.

<!-- level: advanced -->

The claim has two directions. If the tree is well filed, then for each node all values on its left are read before it and are smaller. So the list rises. Now the other way: if the list rises strictly, everything read before a node is smaller. The whole left side is read before it, so it is smaller, and in the same way the right side is larger. This holds at every node, and that is the definition.

The list takes O(n) extra memory. With a stack of your own and the variable `last`, O(h) is enough, and the walk can stop at the first fall.

With repeats the check has a limit. The trees 5(5, None) and 5(None, 5) give the same list 5, 5. If equal values may stand only on the right, the list cannot tell the two trees apart, but the range check can.

**Where the picture breaks down:** a person who hears 60 and then 50 does not know which folder hangs wrongly. The program does not know it either.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Binary search tree](https://en.wikipedia.org/wiki/Binary_search_tree) on Wikipedia, with search, insertion and the cost.
- [float](https://docs.python.org/3/library/functions.html#float) in the Python documentation, on how to write infinity.
- On LeetCode: Validate Binary Search Tree.
