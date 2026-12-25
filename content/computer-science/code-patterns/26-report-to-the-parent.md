---
slug: report-to-the-parent
title: Report to the parent
objectives:
- Say in one sentence what a recursive function reports to its caller
- Return two answers when the parent needs more than the final one
- Find work that is repeated at every level, and remove it
concepts:
- bottom-up-recursion
- combined-return-values
- repeated-subtree-work
exercises:
- key: bottom-up-recursion-do-1-reason
  concept: bottom-up-recursion
  kind: check
  dimension: comprehension
  format: choice
  prompt: In a tree of helpers, Jo leads. Below Jo work Ali and Mia. Below Ali works Fay, and below Fay works Lou.
    Everybody has reported their sum. Then Lou finds 5 more dollars. Whose reports have to change, besides that of
    Lou?
  options:
  - text: Those of all the others
    note: Does the report of Mia contain any money from Lou?
  - text: Those of Fay, Ali and Jo
    correct: true
  - text: Only that of Fay
    note: Fay is the person directly above. But the report of Fay is part of another report.
  reference_answer: A report contains everything from that place downwards. So the change passes up the line from
    Lou to the top, and Mia is not touched.
  difficulty: 1
- key: bottom-up-recursion-do-2-reason
  concept: bottom-up-recursion
  kind: check
  dimension: application
  format: blanks
  prompt: Each node reports the sum of its own value and the two reports from below. An empty side reports 0. The
    root is 3, with the children 6 and 8. Node 6 has the children 2 and 5. Node 8 has only a right child, 1. Finish
    the trace.
  text: |-
    Node 2 reports 2, and node 5 reports 5
    Node 6 reports {{13}}
    Node 1 reports 1
    Node 8 reports {{9}}
    Node 3 reports {{25}}
  decoys:
  - '7'
  - '8'
  - '17'
  replies:
  - piece: '7'
    gap: 1
    note: That is only what came from below. Node 6 has a value of its own.
  - piece: '8'
    gap: 2
    note: Node 8 has a child, whose report is still missing here.
  - piece: '17'
    gap: 3
    note: That is 3 + 6 + 8. The root needs the reports of its children, not their own values.
  reference_answer: Node 6 reports 6 + 2 + 5 = 13. Node 8 reports 8 + 0 + 1 = 9. The root reports 3 + 13 + 9 = 25.
  difficulty: 2
- key: bottom-up-recursion-do-3-rebuild
  concept: bottom-up-recursion
  kind: check
  dimension: application
  format: order
  prompt: |-
    Cut useless ends off a tree. A leaf with the value 0 goes. If its parent is then a leaf with the value 0, it goes too, and so on. Return the tree that is left. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Examples: `tidy(4(0(0, 0), 7))` returns `4(None, 7)`, and `tidy(4(0(3, 0), 7))` returns `4(0(3, None), 7)`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def tidy(node):
        if node is None:
            return None
  - |2-
        node.left = tidy(node.left)
        node.right = tidy(node.right)
  - |2-
        if node.value == 0 and node.left is None and node.right is None:
            return None
  - '    return node'
  decoys:
  - |2-
        tidy(node.left)
        tidy(node.right)
  - |2-
        if node.value == 0:
            return None
  replies:
  - piece: |2-
          tidy(node.left)
          tidy(node.right)
    note: The calls report the tidy branches, but nobody stores them. `tidy(5(0, 3))` returns `5(0, 3)`.
  - piece: |2-
          if node.value == 0:
              return None
    note: A node with the value 0 may still have useful branches. `tidy(0(3, 0))` returns `None`, and the 3 is lost.
  - piece: |2-
          if node.value == 0 and node.left is None and node.right is None:
              return None
    before: |2-
          node.left = tidy(node.left)
          node.right = tidy(node.right)
    note: Now each node decides before its branches are tidy. The inner 0 still has a child at that moment. `tidy(7(0(0,
      None), None))` returns `7(0, None)`.
  reference_answer: 'Here the report is a branch: what is left of it. A node can decide about itself only when both
    of its sides are tidy.'
  difficulty: 3
- key: bottom-up-recursion-do-4-recognise
  concept: bottom-up-recursion
  kind: check
  dimension: comprehension
  format: choice
  prompt: In a company, each person has up to two people directly below them. Which of these questions must be answered
    from the bottom upwards?
  options:
  - text: How many people work somewhere below this person?
    correct: true
  - text: How many levels lie between this person and the top?
    note: The person above knows their own number of levels. Adding one is enough, so this goes downwards.
  - text: What is the name of the boss of this person's boss?
    note: This comes from above. The people below cannot help.
  reference_answer: The number of people below is known only when both sides have reported. The other two answers
    can be passed down from the top.
  difficulty: 2
- key: combined-return-values-do-1-reason
  concept: combined-return-values
  kind: check
  dimension: comprehension
  format: choice
  prompt: Each helper reports the number of levels from them downwards, and whether the rule is kept everywhere below
    them and at their own place. The rule says that the two sides may differ by one level at most. Idris gets "3 levels,
    fine" and "3 levels, not fine". What does Idris report?
  options:
  - text: 4 levels, fine
    note: At the place of Idris the two sides are equal. But the rule must be kept everywhere below, too.
  - text: 3 levels, not fine
    note: The two sides have 3 levels each. Idris stands above them.
  - text: 4 levels, not fine
    correct: true
  reference_answer: Idris adds their own level. One fault anywhere below stays a fault in every report above it.
  difficulty: 1
- key: combined-return-values-do-2-rebuild
  concept: combined-return-values
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return a pair: the number of levels in the tree, and True or False. The second value is True if at **every** node the two sides differ by one level at most. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Examples: `level_report(8(4(2, 6), 9))` returns `(3, True)`, and `level_report(5(3(4, None), None))` returns `(3, False)`.
  code: true
  text: |-
    def level_report(node):
        if node is None:
            return {{0, True}}
        left_levels, left_ok = level_report(node.left)
        right_levels, right_ok = level_report(node.right)
        ok = left_ok {{and}} right_ok and {{abs(left_levels - right_levels) <= 1}}
        return {{1 + max(left_levels, right_levels)}}, ok
  decoys:
  - 0, False
  - left_levels - right_levels <= 1
  - or
  replies:
  - piece: 0, False
    gap: 1
    note: Then every leaf gets a "not fine" from its empty sides. `level_report(5)` returns `(1, False)`.
  - piece: left_levels - right_levels <= 1
    gap: 3
    note: If the right side is longer, the difference is negative and always passes. `level_report(5(None, 3(None,
      4)))` returns `(3, True)`.
  - piece: or
    gap: 2
    note: One good side would hide the fault on the other one. `level_report(9(1(2(3, None), None), 4(5, None)))`
      returns `(4, True)`.
  reference_answer: The levels are for the test of the parent. The True or False is collected from below and from
    this node.
  difficulty: 3
- key: combined-return-values-do-3-rebuild
  concept: combined-return-values
  kind: check
  dimension: application
  format: fix
  prompt: 'A mobile hangs from the ceiling. `node.value` is the weight of a part, and up to two parts hang from it,
    one on each side. The function should return a pair: the total weight, and whether **every** part has the same
    weight on its left and right side. An empty side weighs 0. `hang(7(2(4, None), 6))` should return `(19, False)`,
    but returns `(19, True)`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has the left child 4 and
    the right child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - |-
    def hang(node):
        if node is None:
  - '        return 0, True'
  - '    left, left_level = hang(node.left)'
  - '    right, right_level = hang(node.right)'
  - '    level = left == right'
  - '    return node.value + left + right, level'
  wrong: 4
  fix: '    level = left == right and left_level and right_level'
  decoys:
  - '    level = left_level and right_level'
  - '    level = left == right or (left_level and right_level)'
  replies:
  - piece: '    level = left_level and right_level'
    note: This passes on what comes from below, but no part compares its own two sides any more. `hang(5(3, None))`
      returns `(8, True)`.
  - piece: '    level = left == right or (left_level and right_level)'
    note: With `or`, good sides below hide the fault at this part. `hang(5(3, None))` returns `(8, True)`.
  reference_answer: The two sides weigh 6 each, but the left part itself hangs crooked. Its False must be passed on.
  difficulty: 3
- key: combined-return-values-do-4-reason
  concept: combined-return-values
  kind: check
  dimension: comprehension
  format: choice
  prompt: A function should tell whether at every node the two sides differ by one level at most. Somebody lets each
    node report only True or False. Why is that not enough?
  options:
  - text: The parent cannot compare the levels of its sides
    correct: true
  - text: The root would then get two answers and not one
    note: Every node gets two answers, one from each side. It joins them into one report.
  - text: An empty side can report neither True nor False
    note: 'It can: in the empty tree no node breaks the rule, so it reports True.'
  reference_answer: Two times "fine" says nothing about 2 and 5 levels. So the number of levels must be in the report,
    although the final answer does not need it.
  difficulty: 2
- key: repeated-subtree-work-do-1-reason
  concept: repeated-subtree-work
  kind: check
  dimension: comprehension
  format: choice
  prompt: Six helpers stand in one line, one below the other. For each helper in turn, everybody below that helper
    has to count their own bag again. How often does the helper at the bottom count?
  options:
  - text: 1 time
    note: That would be enough if somebody wrote the numbers down. How many helpers have this person below them?
  - text: 15 times
    note: 'That is the number for all six helpers together: 5 + 4 + 3 + 2 + 1.'
  - text: 5 times
    correct: true
  reference_answer: Five helpers stand above the last one, and each of them asks.
  difficulty: 1
- key: repeated-subtree-work-do-2-reason
  concept: repeated-subtree-work
  kind: check
  dimension: application
  format: blanks
  prompt: 'A full tree has 3 levels: 1 node on level 1, 2 nodes on level 2 and 4 nodes on level 3. A slow function
    visits each node on level k exactly k times. Finish the count.'
  text: |-
    Level 1: 1 visit
    Level 2: {{4}} visits
    Level 3: {{12}} visits
    All visits together: {{17}}
    A function with one combined report makes {{7}} visits
  decoys:
  - '2'
  - '3'
  replies:
  - piece: '2'
    gap: 1
    note: That is the number of nodes on this level. Each of them is visited twice.
  - piece: '4'
    gap: 2
    note: That is the number of nodes on this level. How often is each of them visited?
  - piece: '3'
    gap: 4
    note: That is the number of levels. How many nodes are there?
  reference_answer: Level 2 has 2 nodes with 2 visits each, and level 3 has 4 nodes with 3 visits each. Together 1
    + 4 + 12 = 17. One visit for each node makes 7.
  difficulty: 2
- key: repeated-subtree-work-do-3-rebuild
  concept: repeated-subtree-work
  kind: check
  dimension: application
  format: order
  prompt: |-
    A helper gets a star if their own value is at least as large as the sum of all values below them. Return a pair: the sum of all values in the tree, and the number of stars. Visit each node only once. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `star_report(9(3(2, 4), 1))` returns `(19, 3)`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def star_report(node):
        if node is None:
            return 0, 0
  - |2-
        left_sum, left_stars = star_report(node.left)
        right_sum, right_stars = star_report(node.right)
  - '    below = left_sum + right_sum'
  - |2-
        stars = left_stars + right_stars
        if node.value >= below:
            stars += 1
  - '    return node.value + below, stars'
  decoys:
  - '    return below, stars'
  - |2-
        stars = 0
        if node.value >= below:
            stars += 1
  replies:
  - piece: '    return below, stars'
    note: The parent would never hear of this node's own value, so every sum stays 0. `star_report(9(4, 5))` returns
      `(0, 3)`.
  - piece: |2-
          stars = 0
          if node.value >= below:
              stars += 1
    note: The stars from below are not passed on. `star_report(1(4, 5))` returns `(10, 0)`, but the two leaves each
      have one.
  reference_answer: The sum is in the report because the parent needs it for its own test. So nobody has to walk through
    the same branch again.
  difficulty: 3
- key: repeated-subtree-work-do-4-reason
  concept: repeated-subtree-work
  kind: check
  dimension: comprehension
  format: choice
  prompt: A function calls a second function at every node, and the second one walks through everything below that
    node. You test it with trees that are one long line. The number of nodes doubles from 1,000 to 2,000. What happens
    to the number of visits?
  options:
  - text: It grows to about twice as many
    note: That would be true if each node had the same number of visits. But the lower ones now have more nodes above
      them.
  - text: It grows to about four times as many
    correct: true
  - text: It stays about the same as before
    note: There are twice as many nodes, and each is visited at least once.
  reference_answer: 'With n nodes in a line there are n(n + 1)/2 visits: 500,500 for 1,000 nodes and 2,001,000 for
    2,000.'
  difficulty: 2
- key: bottom-up-recursion-recall-1-reason
  concept: bottom-up-recursion
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a bottom-up function on a tree, when does a node make its own report?
  options:
  - text: As soon as the function arrives at the node
    note: At this moment nothing is known about the branches below.
  - text: When all nodes on its level have reported
    note: The level plays no part. A node waits only for its own branches.
  - text: When both of its children have reported
    correct: true
  reference_answer: The report of a node is built from the two reports below it. So the leaves come first and the
    root comes last.
  difficulty: 1
- key: bottom-up-recursion-recall-2-reason
  concept: bottom-up-recursion
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You plan a recursive function on trees. Which sentence is good enough to say what each call returns?
  options:
  - text: The largest value from this node downwards
    correct: true
  - text: The largest value that was found so far
    note: So far in which part of the tree? A parent cannot build on this without knowing which nodes are covered.
  - text: The value of the leaf, or else the larger side
    note: This has two meanings. A parent does not know which of them it gets.
  reference_answer: 'One exact sentence must hold for every node: a leaf, an inner node and the root. Then the parent
    can rely on it.'
  difficulty: 2
- key: bottom-up-recursion-solve-1-transfer
  concept: bottom-up-recursion
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A hiking map is a tree. `node.value` is the number of points that you get at a hut. From each hut, up to two paths lead further, and nobody walks back. Return the most points that you can collect on one walk from the first hut to the end of some path. Without any hut there are 0 points. All values are at least 1. We write a hut with 8 points and paths to the huts 4 and 9 as `8(4, 9)`.

    Example: `best_walk(2(3(1, 4), 6))` returns `9`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - []
  - - max(left, right) + node.value
    - node.value + max(right, left)
    - max(right, left) + node.value
    - max(node.value + left, node.value + right)
  text: |-
    def best_walk(node):
        if node is None:
            return {{0}}
        left = best_walk(node.left)
        right = {{best_walk(node.right)}}
        return {{node.value + max(left, right)}}
  decoys:
  - '1'
  - best_walk(node.left)
  - node.value + left + right
  replies:
  - piece: '1'
    gap: 1
    note: Then the end of a path gives a point, although there is no hut. `best_walk(5)` returns `6`.
  - piece: best_walk(node.left)
    gap: 2
    note: Then the path to the right is never tried. `best_walk(8(4, 9))` returns `12`.
  - piece: node.value + left + right
    gap: 3
    note: A walk cannot use both paths. `best_walk(8(4, 9))` returns `21`.
  reference_answer: Each hut reports the best walk that starts there. You can take only one of the two paths, so the
    better one counts.
  difficulty: 3
- key: bottom-up-recursion-solve-2-rebuild
  concept: bottom-up-recursion
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'Only the leaves of this tree are shops, and their values are the sales of a day. The function should return
    the sales of all shops together. The empty tree has sales of 0. `shop_sales(1(2(5, 3), 4))` should return `12`,
    but returns `15`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right
    child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - 'def shop_sales(node):'
  - |2-
        if node is None:
            return 0
  - |2-
        if node.left is None and node.right is None:
            return node.value
  - '    left = shop_sales(node.left)'
  - '    right = shop_sales(node.right)'
  - '    return node.value + left + right'
  wrong: 5
  fix: '    return left + right'
  decoys:
  - '    return max(left, right)'
  - '    return node.value'
  replies:
  - piece: '    return max(left, right)'
    note: This keeps only the better side. `shop_sales(8(4, 9))` returns `9`.
  - piece: '    return node.value'
    note: Now both reports from below are thrown away. `shop_sales(8(4, 9))` returns `8`.
  reference_answer: The report says "the sales of all shops from here downwards". An inner node is no shop, so it
    only passes on what the two sides report.
  difficulty: 2
- key: bottom-up-recursion-solve-3-recognise
  concept: bottom-up-recursion
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A folder can have subfolders. Each line is something you want to know about one folder. Does the information
    come from the folders below it, or from the folders above it?
  groups:
    From below:
    - the total size of its files, with all subfolders
    - the number of levels below it
    - whether all files in it, at any depth, are saved
    From above:
    - its full path, from the top folder to here
    - whether it lies in a locked folder
  replies:
  - piece: the total size of its files, with all subfolders
    note: Who knows the sizes of the subfolders?
  - piece: the number of levels below it
    note: Ask yourself which folders you must have looked at to answer this.
  - piece: whether all files in it, at any depth, are saved
    note: The files at any depth lie in the subfolders. Where does this news come from?
  - piece: its full path, from the top folder to here
    note: The path begins at the top. Which folders are named in it?
  - piece: whether it lies in a locked folder
    note: 'Which folders would have to be locked: those in it, or those around it?'
  reference_answer: What is known only from the subfolders is returned upwards. What depends on the folders around
    it is passed down as an argument.
  difficulty: 2
- key: combined-return-values-recall-1-reason
  concept: combined-return-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a recursive function on trees sometimes return two values, although the task asks for only one?
  options:
  - text: The two values come from the two children
    note: A node with two children can still return a single value, for example a sum.
  - text: The parent needs the other one for its own work
    correct: true
  - text: Python returns a pair when there are two calls
    note: Python returns what stands behind `return`. You choose to return a pair.
  reference_answer: The second value is what the joining step of the parent needs, for example the number of levels.
  difficulty: 1
- key: combined-return-values-recall-2-reason
  concept: combined-return-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A tree counts as height-balanced only if at every node the two sides differ by one level at most. Both sides
    of the root have 4 levels. What do you know about the whole tree?
  options:
  - text: It is height-balanced, because both sides are equal
    note: That is true at the root only. The rule holds for every node.
  - text: 'Nothing yet: a node further down may break the rule'
    correct: true
  - text: It is a full tree, with 4 levels filled on each side
    note: The same number of levels does not mean the same number of nodes.
  reference_answer: Each side could be one long line of 4 nodes. Then the rule is broken further down, although the
    root looks perfect.
  difficulty: 2
- key: combined-return-values-solve-1-rebuild
  concept: combined-return-values
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Two nodes of a tree are far apart if many nodes lie on the way between them. Return a pair: the number of levels in the tree, and the number of nodes on the longest way between any two nodes, with both ends counted. The way need not lead through the root. We write a tree as `8(4, 9)`: node 8 has the left child 4 and the right child 9. In `8(None, 9)` there is no left child.

    Example: `longest_way(1(2(3(4, None), 5(None, 6)), None))` returns `(4, 5)`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def longest_way(node):
        if node is None:
            return 0, 0
  - |2-
        left_levels, left_best = longest_way(node.left)
        right_levels, right_best = longest_way(node.right)
  - '    here = left_levels + 1 + right_levels'
  - '    best = max(here, left_best, right_best)'
  - '    return 1 + max(left_levels, right_levels), best'
  decoys:
  - '    here = 1 + max(left_levels, right_levels)'
  - '    best = here'
  replies:
  - piece: '    here = 1 + max(left_levels, right_levels)'
    note: This is only the way down on one side. `longest_way(8(4, 9))` returns `(2, 2)`.
  - piece: '    best = here'
    note: This forgets a longer way that lies on one side. `longest_way(1(2(3(4, None), 5(None, 6)), None))` returns
      `(4, 4)`, but the way from 4 over 3, 2 and 5 to 6 has 5 nodes.
  reference_answer: The longest way through this node goes down on both sides. Or the best way lies completely on
    one side. The levels are in the report because the parent needs them for its own `here`.
  difficulty: 4
- key: combined-return-values-solve-2-transfer
  concept: combined-return-values
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    In a company, each person has up to two people directly below them. A person with 3 or more people anywhere below them needs an assistant. Return a pair: the number of people, and the number of assistants needed. We write a person 8 with 4 and 9 directly below as `8(4, 9)`. The numbers are only names here.

    Example: `staff(8(4(2, 6), 9))` returns `(5, 1)`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - (0, 0)
    - 0,0
  - - right_people + left_people
  - - below > 2
    - 3 <= below
    - 2 < below
    - not below < 3
  text: |-
    def staff(node):
        if node is None:
            return {{0, 0}}
        left_people, left_help = staff(node.left)
        right_people, right_help = staff(node.right)
        below = {{left_people + right_people}}
        help_needed = left_help + right_help
        if {{below >= 3}}:
            help_needed += 1
        return below + 1, help_needed
  decoys:
  - 1, 0
  - left_help + right_help
  - below > 3
  replies:
  - piece: 1, 0
    gap: 1
    note: Then every empty place counts as a person. `staff(5)` returns `(3, 0)`.
  - piece: left_help + right_help
    gap: 2
    note: That adds the assistants, not the people. The test always sees 0. `staff(8(4(2, 6), 9))` returns `(1, 0)`.
  - piece: below > 3
    gap: 3
    note: With exactly 3 people below, nobody gets help. `staff(1(2(3, 4), None))` returns `(4, 0)`.
  reference_answer: The number of people is in the report because the person above needs it for their own test. The
    second number is only collected.
  difficulty: 3
- key: combined-return-values-solve-3-recognise
  concept: combined-return-values
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You want to know how many nodes of a tree hold a value that is larger than every value below them. Each
    call should visit its node only once. What should a call report?
  options:
  - text: The largest value and the number of such nodes
    correct: true
  - text: Only the number of such nodes below this node
    note: How would the parent then find out whether its own value is larger than all of them?
  - text: Only the largest value from this node downwards
    note: With this the parent can test itself. But who tells the root how many nodes passed?
  reference_answer: The largest value serves the test of the parent. The number is the answer that travels up.
  difficulty: 3
- key: repeated-subtree-work-recall-1-reason
  concept: repeated-subtree-work
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which pattern in a recursive function on trees is a sign of repeated work?
  options:
  - text: Two calls in the same function, one for each side
    note: That is normal. The two sides have no node in common, so nothing is visited twice.
  - text: A pair as the return value, with a part nobody uses
    note: An unused value costs almost nothing. A pair is often the cure for repeated work.
  - text: A walk through a subtree that starts at every node
    correct: true
  reference_answer: If each node starts a walk through everything below it, the lowest nodes are visited once for
    every node above them.
  difficulty: 1
- key: repeated-subtree-work-recall-2-reason
  concept: repeated-subtree-work
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A function starts a full walk through the subtree at every node of a tree. For which shape of tree is this
    slowest, if the number of nodes is the same?
  options:
  - text: For one long line of nodes
    correct: true
  - text: For a full tree with short ways
    note: There a node has only a few others above it, so it is visited only a few times.
  - text: For all shapes in the same way
    note: A node on level k is visited about k times. So it matters how deep the nodes lie.
  reference_answer: In a line, the node at the bottom has all the others above it. That makes O(n²) visits. In a full
    tree there are O(n log n).
  difficulty: 2
- key: repeated-subtree-work-solve-1-rebuild
  concept: repeated-subtree-work
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'Each node compares the sums of its left and its right side. The function should return a pair: the sum
    of all values, and all these differences added up. An empty side has the sum 0. `differences(8(4(2, 6), 9))` should
    return `(29, 7)`, but returns `(29, 3)`. Find the line to fix. We write a tree as `8(4, 9)`: node 8 has the left
    child 4 and the right child 9. In `8(None, 9)` there is no left child.'
  code: true
  lines:
  - |-
    def differences(node):
        if node is None:
  - '        return 0, 0'
  - '    left, left_diff = differences(node.left)'
  - '    right, right_diff = differences(node.right)'
  - '    here = abs(left - right)'
  - '    return node.value + left + right, here'
  wrong: 5
  fix: '    return node.value + left + right, here + left_diff + right_diff'
  decoys:
  - '    return left + right, here + left_diff + right_diff'
  - '    return node.value + left + right, left_diff + right_diff'
  replies:
  - piece: '    return left + right, here + left_diff + right_diff'
    note: Without its own value, each leaf reports the sum 0. `differences(8(4, 9))` returns `(0, 0)`.
  - piece: '    return node.value + left + right, left_diff + right_diff'
    note: Now the difference at this node is missing. `differences(8(4, 9))` returns `(21, 0)`.
  reference_answer: The differences from below must be passed on. The sums are in the report so that no branch has
    to be added up twice.
  difficulty: 3
- key: repeated-subtree-work-solve-2-transfer
  concept: repeated-subtree-work
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A project can have up to two smaller projects in it. `node.value` is the price of the project itself. Its **full price** also contains the full prices of the projects in it. Return a pair: the full price of the whole project, and how many projects have a full price above `limit`. Visit each project once. We write a project with the price 8 and the projects 4 and 9 in it as `8(4, 9)`.

    Example: `over_limit(5(3(2, 4), 6), 8)` returns `(20, 2)`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - node.value + right + left
    - left + right + node.value
    - left + node.value + right
    - right + left + node.value
    - right + node.value + left
  - - right_over + left_over
  - - limit < full
    - not full <= limit
  text: |-
    def over_limit(node, limit):
        if node is None:
            return 0, 0
        left, left_over = over_limit(node.left, limit)
        right, right_over = over_limit(node.right, limit)
        full = {{node.value + left + right}}
        over = {{left_over + right_over}}
        if {{full > limit}}:
            over += 1
        return full, over
  decoys:
  - left + right
  - '0'
  - node.value > limit
  replies:
  - piece: left + right
    gap: 1
    note: The price of the project itself is missing. `over_limit(8(4, 9), 10)` returns `(0, 0)`.
  - piece: '0'
    gap: 2
    note: The projects below that are over the limit are forgotten. `over_limit(1(20, 30), 10)` returns `(51, 1)`.
  - piece: node.value > limit
    gap: 3
    note: No single price is above 10, but the full price is 21. `over_limit(8(4, 9), 10)` returns `(21, 0)`.
  reference_answer: The full price is worked out once and reported upwards. So no project asks its parts a second
    time.
  difficulty: 3
- key: repeated-subtree-work-solve-3-reason
  concept: repeated-subtree-work
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tree is one long line of 100 nodes. A function visits each node on level k exactly k times, and the root
    is level 1. How many visits are there in all?
  answer: 5050
  tolerance: 0
  reference_answer: The sum 1 + 2 + ... + 100 is 100 * 101 / 2 = 5,050. With one combined report there would be 100
    visits.
  difficulty: 2
- key: combined-return-values-connect-1-recognise
  concept: combined-return-values
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Task A: for each day, compare the sales with the sum of all days before it. Task B: for each node of a
    tree, compare its value with the sum of all values below it. Which idea makes both fast?'
  options:
  - text: Sort the values first, so that the sums rise in order
    note: 'Sorting would destroy what matters: which day comes before, or which node lies below.'
  - text: Keep all values in a set and look the sums up in it
    note: A set tells you whether a value is there. It does not know the sum of a part.
  - text: Carry the finished sum along and do not add up again
    correct: true
  reference_answer: In the list a running total moves to the right. In the tree the sums move from the leaves up.
    In both, each step uses the sum of the step before.
  difficulty: 3
- key: bottom-up-recursion-connect-1-reason
  concept: bottom-up-recursion
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A function returns the sum of a tree with the lines `left = total(node.left)`, `right = total(node.right)`
    and `return node.value + left + right`. In which order do the nodes finish their work?
  options:
  - text: 'In pre-order: the parent first, then its children'
    note: The calls start in this order. But when can the parent add up?
  - text: 'In post-order: children first, then the parent'
    correct: true
  - text: 'In in-order: left child, then parent, then right child'
    note: After the left call, the parent still waits for the right one.
  reference_answer: The adding line stands below both calls. So each node finishes after everything below it, and
    the root is last.
  difficulty: 2
- key: bottom-up-recursion-distinguish-1
  concept: bottom-up-recursion
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Node A has the children B and C. B has the children D and E, and D has one child, F. Two numbers are wanted.
    "Down" counts the nodes from the root to this node. "Up" counts the levels from this node downwards. Both ends
    count.
  text: 'B: down {{2}}, up {{3}}

    F: down {{4}}, up {{1}}'
  decoys:
  - '5'
  - '0'
  replies:
  - piece: '5'
    gap: 3
    note: 'The longest way has 4 nodes: A, B, D, F.'
  - piece: '0'
    gap: 4
    note: F is a level of its own. The empty places below it are the ones that count 0.
  - piece: '1'
    gap: 1
    note: B and its parent A are two nodes.
  reference_answer: The number "down" comes from the parent, so it is passed as an argument. The number "up" needs
    the branches, so it is returned.
  difficulty: 3
- key: combined-return-values-distinguish-1
  concept: combined-return-values
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: Node 1 has the children 2 and 3. Node 2 has only a left child 4, and 4 has only a left child 5. Node 3
    has the children 6 and 7. Node 7 has only a right child 8, and 8 has only a right child 9. At how many nodes
    do the levels of the two sides differ by more than one?
  answer: 3
  tolerance: 0
  unit: nodes
  reference_answer: At node 2 the sides have 2 and 0 levels, and at node 7 they have 0 and 2. At node 3 they have
    1 and 3. At the root they have 3 and 4, which is allowed. So 3 nodes break the rule, and a test of the root
    alone finds none.
  difficulty: 3
- key: repeated-subtree-work-distinguish-1
  concept: repeated-subtree-work
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A tree is one line of 30 nodes. Function F walks through the whole tree once, starting at the root. Function
    G starts such a walk at every node, through everything from that node down. How many more node visits does G
    make than F?
  answer: 435
  tolerance: 0
  unit: visits
  reference_answer: F visits 30 nodes. G visits 30 + 29 + ... + 1 = 465. The difference is 435, although both use
    the same walk.
  difficulty: 3
---

## Each helper reports one step up {#bottom-up-recursion}
<!-- locator: Idea 1 -->
<!-- concept: bottom-up-recursion -->
<!-- level: beginner -->

A town collects money for a new playground. Nora leads the collection. Below Nora work Tariq and Elif, and below Tariq work Bo and Wen. In the evening everybody has some money in their own bag.

Nora does not phone all of them. The rule is: **report only to the person directly above you, and only when everybody below you has reported.**

- Bo and Wen have nobody below them. They report first: 1 dollar and 4 dollars.
- Tariq adds both numbers to the 5 dollars in their own bag and reports 10.
- Elif reports 3.
- Nora adds 10 and 3 to their own 2 dollars. The town has 15 dollars.

Nora never hears of Bo or Wen. The 10 contains everything they need from that side.

What the parts stand for:

- a helper is a **node**, and the person above is its **parent**
- a report is the **return value** of a call
- the reports travel from the leaves up to the root

<!-- level: intermediate -->

A report is a return value, so the evening fits into a few lines.

```python
def total(node):
    if node is None:
        return 0
    left = total(node.left)
    right = total(node.right)
    return node.value + left + right
```

The calls run down first, but no result exists yet. The results come on the way back: 1 for Bo, 4 for Wen, 10 for Tariq, 3 for Elif, 15 for Nora. This is **bottom-up recursion**: a node does its work after both calls, in post-order.

To write such a function, answer three questions:

- **What does the report say?** Put it into one exact sentence: "the sum of all values from this node downwards".
- **What does an empty place report?** 0.
- **How does a node make its report from two others?** It adds its own value to both.

The report can also be a tree. A function that cuts leaves off returns the branch that is left, and the parent stores it: `node.left = tidy(node.left)`.

<!-- level: advanced -->

Not all information travels upwards. "How far is this node from the root?" is known at the parent, so you pass it **down** as an argument. "How large is the branch below this node?" is known only below, so it comes **up** as a return value. Many functions use both.

The three questions are a proof plan. The sentence about the report is the claim. The empty tree proves it for size 0. The joining step proves it for a node, if it holds for both children.

A frequent mistake is a report that changes its meaning on the way. If a leaf reports its own value and an inner node reports only the larger side, no single sentence describes the function, and the parent adds up different things.

The time is O(n) if the joining step takes constant time. The open calls take O(h) memory, where h is the height of the tree.


## One report can carry two answers {#combined-return-values}
<!-- locator: Idea 2 -->
<!-- concept: combined-return-values -->
<!-- level: beginner -->

The town also wants to pass on urgent news by phone, down the same tree of helpers. The news should arrive everywhere at about the same time. So there is a rule for **every** helper: the two sides below them may differ by one level at most.

Elif gets two reports. The left side says "all fine", and the right side says "all fine". Is it fine at Elif's place too? Nobody can tell. Perhaps one side has two levels and the other has five.

So each report carries **two answers**:

- How many levels are there from me downwards?
- Is the rule kept everywhere from me downwards?

With "2 levels, fine" and "5 levels, fine", Elif sees the problem and reports "6 levels, **not** fine".

What the parts stand for:

- the first answer is what the parent needs for its own test
- the second answer is what the town wants to know in the end
- a report with two answers is a **tuple** in Python

<!-- level: intermediate -->

A tree that keeps this rule is called **height-balanced**. The function returns both answers as a pair.

```python
def check(node):
    if node is None:
        return 0, True
    left_levels, left_ok = check(node.left)
    right_levels, right_ok = check(node.right)
    close = abs(left_levels - right_levels) <= 1
    ok = left_ok and right_ok and close
    return 1 + max(left_levels, right_levels), ok
```

Take a root 1 with the children 2 and 5. Below 2 hangs only 3, and below 3 only 4. Below 5 hangs only 6.

- Node 4 reports (1, True).
- Node 3 gets 1 and 0 levels. It reports (2, True).
- Node 2 gets 2 and 0. The difference is 2, so it reports (3, **False**).
- Node 6 reports (1, True), and node 5 reports (2, True).
- The root gets 3 and 2. That is close enough here, but `left_ok` is False. It reports (4, False).

If you test only the root, you overlook the fault at node 2.

<!-- level: advanced -->

How do you find out what a report must contain? Start with the answer that you want, and try to write the joining step. If a node cannot work out its answer from the answers of its children, ask what is missing and add it to the report. Here `ok` alone is not enough, because the test needs the levels.

The same method solves "the longest way between any two nodes". The longest way through a node needs the depth of each side. The longest way anywhere is the best of three: left, right, or through this node. So the report is (depth, best).

Some programs save the second value and use a signal: they return -1 for "not balanced" and the depth otherwise. That works, because no depth is negative. But the reader must know the convention, and every caller must test for it. A pair says the same openly.

If the task wants only one of the two answers, a small outer function picks it: `return check(root)[1]`.


## Asking again at each level costs a lot {#repeated-subtree-work}
<!-- locator: Idea 3 -->
<!-- concept: repeated-subtree-work -->
<!-- level: beginner -->

The town gives a star to every helper who has at least as much money as everybody below them **together**. Four helpers stand in one line this time: Ada at the top, then Ben, Cleo and Dov.

Nobody has written anything down. So Ada lets everybody below count their money, and compares. Then it is Ben's turn: again everybody below counts. Then Cleo's.

Poor Dov, at the bottom, has counted the same bag for Ada, for Ben and for Cleo. The longer the line, the worse it gets for the people at the bottom.

It works with one round. Each helper reports two things: the sum from here downwards, and the number of stars from here downwards. Then everybody counts **once**.

What the parts stand for:

- each question to everybody below is a walk through a **subtree**
- asking again at each level is **repeated work**
- the report with two answers makes the second walk needless

<!-- level: intermediate -->

The slow way uses `total`, which walks through a whole subtree, at every node:

```python
def stars(node):
    if node is None:
        return 0
    below = total(node.left) + total(node.right)
    here = 1 if node.value >= below else 0
    return here + stars(node.left) + stars(node.right)
```

The result is right. But count how often each node is visited. `stars` visits it once, and `total` visits it once for every node above it. So a node on level k gets k visits, if the root is level 1.

- **A line of 4 nodes:** 1 + 2 + 3 + 4 = 10 visits.
- **A line of 1,000 nodes:** 500,500 visits.
- **A full tree of 1,023 nodes, with 10 levels:** 9,217 visits.

With the pair (sum, stars) as the report, each node is visited once: 1,000 and 1,023 visits. The signal to look for is a function that walks through a subtree **and** is called at every node.

<!-- level: advanced -->

In the worst case, a line, the slow way takes n(n + 1)/2 visits, which is O(n²). In a full tree the levels are few, and it is O(n log n). So a test with a small or well-filled tree does not show the problem. Test with a line too.

Another cure is to store results: one walk writes the sum of each subtree into a dictionary, and the second walk looks the sums up. This is also O(n), but it needs O(n) extra memory for the table. The pair needs only the stack of open calls.

An early stop does not change the worst case in general. It helps when the answer is found near the root, and not when the walk has to finish.

**Where the picture breaks down:** a helper who has counted once would remember the number and answer the next question at once. A function remembers nothing between two calls. It counts everything again, unless your code stores the result.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Self-balancing binary search tree](https://en.wikipedia.org/wiki/Self-balancing_binary_search_tree) on Wikipedia, on why programs keep the height of a tree small.
- [Tuples and sequences](https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences) in the Python tutorial, on packing two values and taking them apart again.
- On LeetCode: Balanced Binary Tree.
