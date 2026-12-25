---
slug: rows-and-columns
title: Rows and columns
objectives:
- Count routes through a grid square by square
- Find the longest sequence that two lists share
- Pack a bag with a limit, using each item at most once
concepts:
- grid-path-table
- common-subsequence
- zero-one-knapsack
exercises:
- key: grid-path-table-do-1-reason
  concept: grid-path-table
  kind: check
  dimension: comprehension
  format: choice
  prompt: A grid has 3 rows and 3 columns of squares. You start in the top left square and may only step right or
    down. How many routes lead to the bottom right square?
  options:
  - text: '4'
    note: Write a number in each square. How many routes reach the middle one, and where do they go from there?
  - text: '6'
    correct: true
  - text: '9'
    note: That is the number of squares. A route is a whole walk from corner to corner.
  reference_answer: The squares hold 1, 1, 1 in the first row, then 1, 2, 3 and 1, 3, 6.
  difficulty: 1
- key: grid-path-table-do-2-reason
  concept: grid-path-table
  kind: check
  dimension: application
  format: blanks
  prompt: A grid of 3 by 3 squares has a wall in the middle square. Steps go right or down only, from the top left.
    Write the number of routes into the squares.
  text: |-
    Each square of the top row and left column: {{1}}
    The wall in the middle: {{0}}
    Right of the wall: 1 from above and nothing from the left
    Bottom right: {{2}}
  decoys:
  - '3'
  - '6'
  replies:
  - piece: '6'
    gap: 3
    note: That is the count without a wall. Which routes went through the middle?
  - piece: '3'
    gap: 3
    note: Add only the numbers of the square above and the square to the left.
  reference_answer: No route passes the wall, so only the route along the top and the one down the left side are
    left.
  difficulty: 1
- key: grid-path-table-do-3-rebuild
  concept: grid-path-table
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Each string of `grid` is a row, with "." for an open square and "#" for a wall. Return the number of routes from the top left to the bottom right, stepping right or down. All rows are equally long, and there is at least one square.

    Example: `count_routes(["...", ".#.", "..."])` returns `2`.
  code: true
  text: |-
    def count_routes(grid):
        rows, cols = len(grid), len(grid[0])
        ways = [[0] * cols for _ in range(rows)]
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == "#":
                    continue
                if r == 0 and c == 0:
                    ways[r][c] = {{1}}
                    continue
                above = ways[r - 1][c] if {{r > 0}} else 0
                left = ways[r][c - 1] if {{c > 0}} else 0
                ways[r][c] = {{above + left}}
        return ways[-1][-1]
  decoys:
  - '0'
  - r > 1
  - max(above, left)
  replies:
  - piece: '0'
    gap: 1
    note: With nothing at the start, there is nothing to add up. `count_routes([".."])` returns `0`.
  - piece: r > 1
    gap: 2
    note: The second row never looks at the first. `count_routes(["..", ".."])` returns `0`.
  - piece: max(above, left)
    gap: 4
    note: Routes from both neighbours count, not only the larger group. `count_routes(["..", ".."])` returns `1`.
  reference_answer: The start has one route. Every other open square gets the routes of the square above plus those
    of the square to the left.
  difficulty: 3
- key: grid-path-table-do-4-reason
  concept: grid-path-table
  kind: check
  dimension: comprehension
  format: choice
  prompt: Steps go right or down only. Why is the count of a square the count above **plus** the count to the left?
  options:
  - text: A route may pass both of these two on the way in
    note: The last step comes from one of the two. Can one last step come from both?
  - text: The sum is larger, and we are asked for many routes
    note: The sum is not chosen for its size. It counts two separate groups.
  - text: Each route enters from exactly one of these two
    correct: true
  reference_answer: The two groups of routes have different last steps. So none is counted twice and none is missed.
  difficulty: 2
- key: common-subsequence-do-1-reason
  concept: common-subsequence
  kind: check
  dimension: comprehension
  format: choice
  prompt: A common subsequence keeps the order of letters in both words and may skip letters. How long is the longest
    one of TEAM and MEAT?
  options:
  - text: '2'
    correct: true
  - text: '3'
    note: Try to read your three letters from left to right in both words.
  - text: '4'
    note: Both words hold the same letters, but not in the same order.
  reference_answer: EA can be read in both. EAT cannot, as TEAM has its T before the E.
  difficulty: 1
- key: common-subsequence-do-2-reason
  concept: common-subsequence
  kind: check
  dimension: application
  format: blanks
  prompt: A table holds the longest common length for the beginnings of AB and of BAB. Fill in some of its entries.
  text: |-
    A and B share nothing: {{0}}
    A and BA share the A: {{1}}
    AB and BAB share AB: {{2}}
  decoys:
  - '3'
  - '4'
  replies:
  - piece: '3'
    gap: 3
    note: A common sequence cannot be longer than the shorter word.
  - piece: '4'
    gap: 3
    note: The entry counts shared letters in order, not the letters of both words.
  reference_answer: B in front of BAB is skipped, and then A and B follow in order.
  difficulty: 1
- key: common-subsequence-do-3-rebuild
  concept: common-subsequence
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the length of the longest common subsequence of two words. `table[i][j]` is that length for the first `i` letters of `one` and the first `j` letters of `other`.

    Example: `common_length("TEAM", "MEAT")` returns `2`.
  code: true
  text: |-
    def common_length(one, other):
        table = [[0] * (len(other) + 1) for _ in range(len(one) + 1)]
        for i in range(1, len(one) + 1):
            for j in range(1, len(other) + 1):
                if {{one[i - 1] == other[j - 1]}}:
                    table[i][j] = {{table[i - 1][j - 1]}} + 1
                else:
                    table[i][j] = max(table[i - 1][j], {{table[i][j - 1]}})
        return table[-1][-1]
  decoys:
  - one[i] == other[j]
  - table[i - 1][j]
  - table[i][j]
  replies:
  - piece: one[i] == other[j]
    gap: 1
    note: Entry `i` speaks about `i` letters, and the last of them is at position `i - 1`. `common_length("A", "A")`
      stops with an `IndexError`.
  - piece: table[i - 1][j]
    gap: 2
    note: The same letter of `other` can then be used twice. `common_length("AA", "A")` returns `2`.
  - piece: table[i][j]
    gap: 3
    note: This entry is still 0, so the shorter `other` is never tried. `common_length("A", "AB")` returns `0`.
  reference_answer: Equal last letters add one to the entry for both words without them. Otherwise drop the last
    letter of one word or of the other.
  difficulty: 3
- key: common-subsequence-do-4-reason
  concept: common-subsequence
  kind: check
  dimension: comprehension
  format: choice
  prompt: The last letters of the two words differ. Why is the answer the larger of "without the last letter of
    one" and "without the last letter of the other"?
  options:
  - text: Both last letters must be left out in every case
    note: One of them may still match an earlier letter of the other word.
  - text: The sequence cannot end in both of them
    correct: true
  - text: The longer of the two words must lose its letter
    note: The length of a word does not tell which letter is of use.
  reference_answer: A common sequence ends in one letter. It cannot end in both of two different ones, so at least
    one of them is not needed.
  difficulty: 2
- key: zero-one-knapsack-do-1-reason
  concept: zero-one-knapsack
  kind: check
  dimension: comprehension
  format: choice
  prompt: A suitcase takes 7 kg. There is one item of 3 kg worth 4, one of 4 kg worth 5 and one of 5 kg worth 6.
    What is the largest value you can pack?
  options:
  - text: '6'
    note: Two of the items together may be light enough.
  - text: '15'
    note: All three weigh 12 kg.
  - text: '9'
    correct: true
  reference_answer: The 3 kg and 4 kg items weigh exactly 7 kg and are worth 9.
  difficulty: 1
- key: zero-one-knapsack-do-2-reason
  concept: zero-one-knapsack
  kind: check
  dimension: application
  format: blanks
  prompt: 'A bag takes 5 kg. Item one weighs 2 kg and is worth 3, item two weighs 3 kg and is worth 4. A row holds
    the best value for each limit. Add one item at a time.'
  text: |-
    With item one only, the limits 2 to 5 hold {{3}}
    With item two as well, limit 3 holds the larger of 3 and {{4}}
    Limit 5 holds the larger of 3 and 3 + 4, so {{7}}
    Limit 1 holds {{0}}
  decoys:
  - '10'
  - '12'
  replies:
  - piece: '10'
    gap: 3
    note: Each item may be packed once. Which two numbers are added?
  - piece: '12'
    gap: 3
    note: Values are added, not multiplied.
  reference_answer: A new item either stays out, or goes in and leaves the rest of the limit to the items before.
  difficulty: 2
- key: zero-one-knapsack-do-3-rebuild
  concept: zero-one-knapsack
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Each item is a pair of a weight in whole kg, at least 1, and a value. Return the largest value that fits within `limit` kg, using each item at most once. `best[room]` is the best value within `room` kg.

    Example: `best_value([[3, 4], [4, 5], [5, 6]], 7)` returns `9`.
  code: true
  text: |-
    def best_value(items, limit):
        best = [0] * (limit + 1)
        for weight, value in items:
            for room in range({{limit}}, {{weight - 1}}, -1):
                best[room] = max(best[room], {{best[room - weight] + value}})
        return best[limit]
  decoys:
  - weight
  - '0'
  - best[room] + value
  replies:
  - piece: weight
    gap: 2
    note: The end of a `range` is left out, so an item that fills the room exactly is missed. `best_value([[3, 4]],
      3)` returns `0`.
  - piece: '0'
    gap: 2
    note: Rooms smaller than the item then read from the far end of the list. `best_value([[3, 4]], 2)` returns
      `4`.
  - piece: best[room] + value
    gap: 3
    note: This adds the item without making room for it. `best_value([[3, 4], [3, 5]], 3)` returns `9`.
  reference_answer: For each item, a room either keeps its value or takes the item on top of the best value for
    the room that remains.
  difficulty: 3
- key: zero-one-knapsack-do-4-reason
  concept: zero-one-knapsack
  kind: check
  dimension: comprehension
  format: choice
  prompt: The loop over `room` runs from high to low. Why?
  options:
  - text: So that the heavy items are packed before the light ones
    note: The loop goes over room sizes, not over items.
  - text: So that each room reads a value from before this item
    correct: true
  - text: So that the loop can stop as soon as the bag is full
    note: The loop runs to its end in either direction.
  reference_answer: A room reads a smaller room. Going down, the smaller one has not been changed yet, so the item
    is not packed twice.
  difficulty: 2
- key: grid-path-table-recall-1-reason
  concept: grid-path-table
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a table that counts routes through a grid, what does one entry hold?
  options:
  - text: The number of routes from the start to this square
    correct: true
  - text: The number of steps from the start to this square
    note: With right and down only, all routes to a square have the same length. That is not what is counted.
  - text: The number of squares that a route can pass on the way
    note: Several routes share squares. What does the answer at the end ask for?
  reference_answer: So the entry of the last square is the answer.
  difficulty: 1
- key: grid-path-table-recall-2-reason
  concept: grid-path-table
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which number does a wall get in a table of route counts?
  options:
  - text: One, like the start square
    note: Then routes would seem to pass through the wall.
  - text: Zero, so it adds nothing
    correct: true
  - text: The same as its left neighbour
    note: That would let routes go through it.
  reference_answer: No route reaches a wall, and its neighbours then add 0 for it.
  difficulty: 1
- key: grid-path-table-solve-1-rebuild
  concept: grid-path-table
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each square of `fees` has a price, zero or more. This function should return the cheapest total of a route
    from the top left to the bottom right, stepping right or down. It keeps one row of the table. `cheapest_path([[1,
    1, 1], [9, 9, 1]])` should return `4`, but returns `20`. Find the line to fix.
  code: true
  lines:
  - |-
    def cheapest_path(fees):
        row = [float("inf")] * len(fees[0])
        row[0] = 0
  - '    for line in fees:'
  - '        for c, fee in enumerate(line):'
  - '            if c > 0:'
  - '                row[c] = row[c - 1]'
  - '            row[c] += fee'
  - '    return row[-1]'
  wrong: 4
  fix: '                row[c] = min(row[c], row[c - 1])'
  decoys:
  - '                row[c] = max(row[c], row[c - 1])'
  - '                row[c] = min(row[c], row[c - 1], row[0])'
  replies:
  - piece: '                row[c] = max(row[c], row[c - 1])'
    note: This takes the dearer way in, and places that are not set count as endlessly dear. `cheapest_path([[1,
      9], [1, 1]])` returns `inf`.
  - piece: '                row[c] = min(row[c], row[c - 1], row[0])'
    note: The first square of the row is not a neighbour. `cheapest_path([[1, 9, 1]])` returns `2`.
  reference_answer: Before the change, `row[c]` still holds the value from above, and `row[c - 1]` the new one from
    the left. Take the cheaper.
  difficulty: 3
- key: grid-path-table-solve-2-transfer
  concept: grid-path-table
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Each square of a grid holds some coins, zero or more. You walk from the top left to the bottom right, stepping right or down, and pick up what you pass. Return the most coins you can collect. `best` is one row of the table.

    Example: `most_coins([[1, 3], [2, 1]])` returns `5`.

    Type the missing parts.
  code: true
  text: |-
    def most_coins(grid):
        best = [0] * {{len(grid[0])}}
        for line in grid:
            left = 0
            for c, coins in enumerate(line):
                best[c] = {{max(best[c], left)}} + coins
                left = best[c]
        return best[-1]
  typed: true
  accept:
  - - len(grid[-1])
  - - max(left, best[c])
  decoys:
  - len(grid)
  - min(best[c], left)
  - best[c] + left
  replies:
  - piece: len(grid)
    gap: 1
    note: That is the number of rows, and the list needs one place for each column. `most_coins([[1, 1]])` stops with
      an `IndexError`.
  - piece: min(best[c], left)
    gap: 2
    note: This takes the poorer way in. `most_coins([[1, 3], [2, 1]])` returns `3`.
  - piece: best[c] + left
    gap: 2
    note: A walk comes from one side, not from both. `most_coins([[1, 1], [1, 1]])` returns `5`.
  reference_answer: The row has one place for each column. Each square takes the richer of the two ways in and adds
    its own coins.
  difficulty: 4
- key: grid-path-table-solve-3-recognise
  concept: grid-path-table
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Task A: count the routes when steps go right or down. Task B: count the routes when steps go in all four
    directions and no square is visited twice. Which can be filled in as one table, row by row?'
  options:
  - text: Both tasks
    note: In one of them a route can come from below. Is that entry ready when you need it?
  - text: Only task B
    note: A route that may turn back depends on where it has been.
  - text: Only task A
    correct: true
  reference_answer: With right and down, each square depends on two earlier ones. With four directions there is
    no such order, and you would use backtracking.
  difficulty: 3
- key: common-subsequence-recall-1-reason
  concept: common-subsequence
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a common subsequence of two lists?
  options:
  - text: A stretch of neighbours that both lists contain
    note: That is stricter. Items of a subsequence need not stand side by side.
  - text: All the items that both contain, in any order
    note: The order in the lists matters.
  - text: Items found in both in the same order, gaps allowed
    correct: true
  reference_answer: You may strike out items from each list, and what is left must be equal.
  difficulty: 1
- key: common-subsequence-recall-2-reason
  concept: common-subsequence
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The table is filled for words of m and n letters. How much time does that take?
  options:
  - text: O(m × n)
    correct: true
  - text: O(m + n)
    note: Each letter of one word meets each letter of the other.
  - text: O(2 to the m)
    note: That is the cost of trying every subsequence of one word.
  reference_answer: One entry for each pair of beginnings, each in constant time.
  difficulty: 2
- key: common-subsequence-solve-1-rebuild
  concept: common-subsequence
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each change removes one letter or adds one. This function should return the fewest changes that turn `old`
    into `new`. `common_length` is correct. `changes_needed("ABC", "AC")` should return `1`, but returns `3`. Find
    the line to fix.
  code: true
  lines:
  - |-
    def common_length(one, other):
        row = [0] * (len(other) + 1)
        for a in one:
            diagonal = 0
            for j, b in enumerate(other, 1):
                diagonal, row[j] = row[j], diagonal + 1 if a == b else max(row[j], row[j - 1])
        return row[-1]

    def changes_needed(old, new):
  - '    kept = common_length(old, new)'
  - '    return len(old) + len(new) - kept'
  wrong: 2
  fix: '    return len(old) + len(new) - 2 * kept'
  decoys:
  - '    return len(old) - kept'
  - '    return abs(len(old) - len(new))'
  replies:
  - piece: '    return len(old) - kept'
    note: This counts removals only, and forgets the letters to add. `changes_needed("A", "AB")` returns `0`.
  - piece: '    return abs(len(old) - len(new))'
    note: Words of equal length can still differ. `changes_needed("AB", "CD")` returns `0`.
  reference_answer: The kept letters appear in both lengths. Everything else in `old` is removed, and everything
    else in `new` is added.
  difficulty: 3
- key: common-subsequence-solve-2-transfer
  concept: common-subsequence
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Now the shared letters must stand side by side in both words. Return the length of the longest such run. `current[j]` is the length of the shared run that ends at the letter of `one` being read and at letter `j` of `other`.

    Example: `longest_run("TEAM", "STEAL")` returns `3`.

    Type the missing parts.
  code: true
  text: |-
    def longest_run(one, other):
        previous = [0] * (len(other) + 1)
        longest = 0
        for a in one:
            current = [0]
            for j, b in enumerate(other, 1):
                current.append({{previous[j - 1] + 1}} if a == b else {{0}})
            longest = max(longest, {{max(current)}})
            previous = current
        return longest
  typed: true
  accept:
  - - 1 + previous[j - 1]
  - []
  - []
  decoys:
  - previous[j] + 1
  - current[-1]
  - previous[j]
  replies:
  - piece: previous[j] + 1
    gap: 1
    note: The same letter of `other` is then used again. `longest_run("AA", "A")` returns `2`.
  - piece: current[-1]
    gap: 2
    note: A run is broken by a mismatch, so it must start again. `longest_run("AB", "ACB")` returns `2`.
  - piece: current[-1]
    gap: 3
    note: This looks at the last column only, and a run may end anywhere. `longest_run("A", "AB")` returns `0`.
  reference_answer: A match extends the run that ended one letter earlier in both words. A mismatch ends it, so
    the entry is 0, and the answer is the largest entry.
  difficulty: 5
- key: common-subsequence-solve-3-recognise
  concept: common-subsequence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Task A: the longest run of letters that two words share, side by side. Task B: the longest shared letters
    in order, gaps allowed. The two letters at hand differ. What does each table write?'
  options:
  - text: 'A: 0. B: the larger of above and left'
    correct: true
  - text: 'A: the larger of above and left. B: 0'
    note: Which of the two tasks may skip a letter and go on counting?
  - text: 'Both write 0 and start counting again'
    note: In one task, what was found before a mismatch is still good.
  reference_answer: A run is over at a mismatch. A subsequence may skip the letter, so it keeps the best found so
    far.
  difficulty: 3
- key: zero-one-knapsack-recall-1-reason
  concept: zero-one-knapsack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "0/1" say in the 0/1 knapsack problem?
  options:
  - text: The bag is either empty or filled to the limit
    note: It may well end up partly filled.
  - text: Each item is taken once or not at all
    correct: true
  - text: Each value and each weight is 0 or 1
    note: Weights and values can be larger numbers.
  reference_answer: No item is cut in pieces and none is taken twice.
  difficulty: 1
- key: zero-one-knapsack-recall-2-reason
  concept: zero-one-knapsack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: There are n items and a limit of W whole kilos. What does the table method cost in time?
  options:
  - text: O(n log n)
    note: That is the cost of a sort, as in a greedy method.
  - text: O(n × W)
    correct: true
  - text: O(2 to the n)
    note: That is the cost of trying every set of items.
  reference_answer: Each item visits at most W rooms, with one comparison in each.
  difficulty: 2
- key: zero-one-knapsack-solve-1-rebuild
  concept: zero-one-knapsack
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each item is a weight, at least 1, and a value, and can be packed once. `best_value([[2, 3]], 6)` should
    return `3`, but returns `9`. Find the line to fix.
  code: true
  lines:
  - |-
    def best_value(items, limit):
        best = [0] * (limit + 1)
  - '    for weight, value in items:'
  - '        for room in range(weight, limit + 1):'
  - '            best[room] = max(best[room], best[room - weight] + value)'
  - '    return best[limit]'
  wrong: 2
  fix: '        for room in range(limit, weight - 1, -1):'
  decoys:
  - '        for room in range(limit, weight, -1):'
  - '        for room in range(limit, 0, -1):'
  replies:
  - piece: '        for room in range(limit, weight, -1):'
    note: The room of exactly the item's weight is left out. `best_value([[2, 3]], 2)` returns `0`.
  - piece: '        for room in range(limit, 0, -1):'
    note: Rooms that are too small then read from the far end of the list. `best_value([[5, 4]], 3)` returns `4`.
  reference_answer: Going up, a room reads a smaller room that holds this item already. Going down, it reads the
    value from before.
  difficulty: 3
- key: zero-one-knapsack-solve-2-transfer
  concept: zero-one-knapsack
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    You want to pay exactly `target` with the coins in your pocket, each coin used at most once. Coins are whole numbers above zero. Return True if it can be done. `reachable[total]` says whether some coins make `total`.

    Example: `can_pay([5, 2, 2], 4)` returns `True`.

    Type the missing parts.
  code: true
  text: |-
    def can_pay(coins, target):
        reachable = [False] * (target + 1)
        reachable[0] = {{True}}
        for coin in coins:
            for total in range(target, {{coin - 1}}, -1):
                reachable[total] = reachable[total] or {{reachable[total - coin]}}
        return reachable[target]
  typed: true
  accept:
  - []
  - []
  - []
  decoys:
  - 'False'
  - coin
  - reachable[coin]
  replies:
  - piece: 'False'
    gap: 1
    note: Paying nothing needs no coin, so 0 can be reached. `can_pay([2], 2)` returns `False`.
  - piece: coin
    gap: 2
    note: The total that equals the coin itself is skipped. `can_pay([2], 2)` returns `False`.
  - piece: reachable[coin]
    gap: 3
    note: The question is about the rest after this coin, not about the coin. `can_pay([2, 5], 7)` returns `False`.
  reference_answer: A total can be made if it could be made before, or if the rest after this coin could. The table
    holds yes or no instead of a value.
  difficulty: 4
- key: zero-one-knapsack-solve-3-recognise
  concept: zero-one-knapsack
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A one-row table over the room is used. Task A: each item may be packed as often as you like. Task B:
    each item once. In which direction does the room loop run?'
  options:
  - text: 'A: high to low. B: low to high'
    note: Going low to high, a room reads one that may hold the item already. Which task allows that?
  - text: Both from high to low
    note: Then no room can ever hold two of the same item.
  - text: 'A: low to high. B: high to low'
    correct: true
  reference_answer: Going up lets the item be added again on top of itself. Going down forbids it.
  difficulty: 4
- key: common-subsequence-connect-1-reason
  concept: common-subsequence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The route counts and the common subsequence are both tables with two directions. What do they have in common
    that lets one row be enough?
  options:
  - text: Each entry is a sum of the entries around it
    note: Only one of the two adds. Which entries are read?
  - text: The answer is the largest entry of the table
    note: In both, the answer stands in the last entry.
  - text: Each entry reads only this row and the one above
    correct: true
  reference_answer: Older rows are never read again. The subsequence also needs the diagonal entry, which fits in
    one extra variable.
  difficulty: 4
- key: zero-one-knapsack-connect-2-reason
  concept: zero-one-knapsack
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A bag takes 10 kg. The items are 6 kg worth 9, 5 kg worth 7 and 5 kg worth 7. What does the greedy rule
    "best value per kg first" pack?
  options:
  - text: Only the 6 kg item, worth 9, while 14 is possible
    correct: true
  - text: Both 5 kg items, worth 14, so it is safe here
    note: Divide each value by its weight. Which item comes first?
  - text: The 6 kg item and one 5 kg item, worth 16
    note: Add up the weights of these two.
  reference_answer: 9 per 6 kg is 1.5, better than 7 per 5 kg. But after it nothing fits. Items cannot be cut, so
    a table is needed.
  difficulty: 3
---

## Numbers on the street corners {#grid-path-table}
<!-- locator: Idea 1 -->
<!-- concept: grid-path-table -->
<!-- level: beginner -->

In a town with a square street plan, you walk from your home to the school. You only walk east or south. A pupil stands at the corners with a piece of chalk and writes on each one **how many ways lead there**.

Along the first street going east, there is one way to each corner. The same is true going south. At every other corner you arrive either from the west or from the north. So the pupil adds the two numbers there.

A corner that is closed for road works gets a 0, and simply adds nothing to its neighbours.

What the parts stand for:

- the street plan is the **grid**
- the chalk numbers are the **table**
- "from the west or from the north" is the **rule**

<!-- level: intermediate -->

```python
def count_routes(grid):
    rows, cols = len(grid), len(grid[0])
    ways = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "#":
                continue
            if r == 0 and c == 0:
                ways[r][c] = 1
                continue
            above = ways[r - 1][c] if r > 0 else 0
            left = ways[r][c - 1] if c > 0 else 0
            ways[r][c] = above + left
    return ways[-1][-1]
```

For a 3 by 3 grid with no walls the rows of the table are 1 1 1, then 1 2 3, then 1 3 6.

Here the table has two inputs, the row and the column. Filling row by row is a good order, because above and left are then ready.

<!-- level: advanced -->

**Cost:** O(rows × columns) time. The memory can shrink to one row: when you reach a square, the row still holds the value from above in this place, and the new value from the left just before it.

Without walls the count is a binomial coefficient: choose which of the steps go down. For 3 by 3 squares there are 4 steps, 2 of them down, so 6. With walls only the table helps.

The same table answers other questions if you change the rule. For the cheapest route take the **minimum** of the two and add the price of the square. For the most coins take the maximum.

It needs an order without circles. If you may also step left or up, a square could depend on itself, and this method fails.

**Where the picture breaks down:** a real walker may turn back. The pupil's numbers assume that nobody does.


## Two lists, one table {#common-subsequence}
<!-- locator: Idea 2 -->
<!-- concept: common-subsequence -->
<!-- level: beginner -->

Two friends each have a playlist. They want the longest list of songs that both play **in the same order**. Other songs may come in between.

Compare the last song of each list. If it is the same, keep it, and solve the puzzle for what comes before. If it differs, one of the two can be crossed out. You do not know which, so try both and keep the better result.

Crossing out in a different order often leads to the same two shorter lists, so write down the result for each such pair once.

What the parts stand for:

- the two playlists are the **two inputs**
- the shared songs in order are a **common subsequence**
- "the beginnings of both lists" name one **entry** of the table

<!-- level: intermediate -->

`table[i][j]` is the answer for the first `i` letters of one word and the first `j` letters of the other.

```python
def common_length(one, other):
    table = [[0] * (len(other) + 1) for _ in range(len(one) + 1)]
    for i in range(1, len(one) + 1):
        for j in range(1, len(other) + 1):
            if one[i - 1] == other[j - 1]:
                table[i][j] = table[i - 1][j - 1] + 1
            else:
                table[i][j] = max(table[i - 1][j], table[i][j - 1])
    return table[-1][-1]
```

The extra row and column of zeros are the start cases: with an empty word nothing is shared.

- **Same letters:** go diagonally up and left, and add 1.
- **Different letters:** take the larger of above and left.

<!-- level: advanced -->

**Why it is safe to keep a matching last letter.** Take any best common subsequence. If it does not end on this pair, its last letter can be moved there, or the pair can be added behind it. Neither makes it shorter. That is a swap argument, so no other choice needs to be tried.

**Cost:** O(m × n) time and memory. If only the length is wanted, one row and one variable for the diagonal are enough. To recover the letters, keep the table and walk back from the bottom right corner.

The tool `diff`, which shows what changed between two files, rests on this problem, with lines in place of letters. The fewest removals and additions are m + n - 2 × the common length.

The same frame solves "edit distance", which also allows replacing a letter, with a third case in the rule.

**Where the picture breaks down:** friends would find the songs by memory. The table tries each pair of beginnings, also the hopeless ones.


## Take it or leave it {#zero-one-knapsack}
<!-- locator: Idea 3 -->
<!-- concept: zero-one-knapsack -->
<!-- level: beginner -->

You pack a suitcase for a flight. The limit is 7 kg. Each thing has a weight and a value to you, and you have **one of each**. You cannot pack half a camera.

Take one thing at a time and ask: with it or without it? Without it, the value stays what it was. With it, you gain its value, but it uses up room, so the other things get less.

You do not know yet how much room will be left. So write down the best value for **every** room size, 0, 1, 2 and so on up to 7 kg. Then add the next thing and update the sizes.

What the parts stand for:

- the suitcase limit is the **capacity**
- "with or without" is the **0/1 choice**
- the list of room sizes is one **row** of the table

<!-- level: intermediate -->

```python
def best_value(items, limit):
    best = [0] * (limit + 1)
    for weight, value in items:
        for room in range(limit, weight - 1, -1):
            best[room] = max(best[room], best[room - weight] + value)
    return best[limit]
```

For items (3 kg, 4) and (4 kg, 5) and a limit of 7:

- **First item:** rooms 3 to 7 hold 4.
- **Second item, from 7 down:** room 7 gets the larger of 4 and `best[3] + 5 = 9`.

The loop runs **downwards**. Room 7 reads room 3, which has not been updated for this item yet. Going upwards, a room could read a value that holds the item already, and pack it twice.

<!-- level: advanced -->

The full table has one row per item and one column per room. The downward loop squeezes it into one row.

**Cost:** O(n × W) time and O(W) memory, for n items and a limit W. This grows with the **number** W, not with its count of digits, so a limit of a billion is too much. Weights must be whole numbers, or be scaled to them.

Greedy by value per kilo fails here, as items cannot be split. If they could be split, as with rice, that greedy rule would be best.

The family is large. Can some coins make an exact total? Can a list be split into two halves of equal sum? Both are this table with True and False as entries.

To list the chosen items, keep the full table and walk back through its rows.

**Where the picture breaks down:** a real suitcase has a size too. A second limit needs a second dimension in the table.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Knapsack problem](https://en.wikipedia.org/wiki/Knapsack_problem) on Wikipedia.
- [Longest common subsequence](https://en.wikipedia.org/wiki/Longest_common_subsequence) on Wikipedia.
- On LeetCode: Unique Paths II, Longest Common Subsequence, Partition Equal Subset Sum.
