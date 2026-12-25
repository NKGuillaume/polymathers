---
slug: the-shorter-wall
title: The shorter wall
objectives:
- Find the side that limits a result
- Argue why a whole group of pairs can be left out
- Keep the best result while the search goes on
concepts:
- limiting-side
- discarding-by-argument
- best-so-far
exercises:
- key: limiting-side-do-1-recognise
  concept: limiting-side
  kind: check
  dimension: comprehension
  format: choice
  prompt: A pool lies between two walls, one 30 cm high and one 80 cm high. You want more water in it. You may raise
    one of the walls by 10 cm. Which one?
  options:
  - text: The wall of 80 cm
    note: The water runs over the other wall as soon as it stands at 30 cm.
  - text: The wall of 30 cm
    correct: true
  - text: It makes no difference
    note: 'Try both: over which wall does the water run in each case?'
  reference_answer: The water stands only as high as the shorter wall. That wall limits the pool, so only a change
    there can help.
  difficulty: 1
- key: limiting-side-do-2-reason
  concept: limiting-side
  kind: check
  dimension: application
  format: blanks
  prompt: Walls of the heights 5, 2, 9, 6 stand at the places 0 to 3, one metre apart. The amount of water between
    two walls is the height of the shorter one times the distance. Finish the calculation.
  text: |-
    Places 0 and 3: the walls are 5 and 6 high. The shorter one is {{5}}.
    The distance is {{3}}, so the amount is {{15}}.
    Places 2 and 3: the walls are 9 and 6 high. Here the wall of {{6}} limits.
  decoys:
  - '4'
  - '18'
  - '9'
  replies:
  - piece: '4'
    gap: 2
    note: That is the number of walls from place 0 to place 3. How many metres lie between them?
  - piece: '18'
    gap: 3
    note: That is 6 × 3. The water would stand higher than the wall of 5.
  - piece: '9'
    gap: 4
    note: The water runs over the other wall before it reaches 9.
  reference_answer: The shorter wall and the distance decide. The walls in between do not count.
  difficulty: 2
- key: limiting-side-do-3-rebuild
  concept: limiting-side
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the amount of water between the walls at the places `left` and `right`: the height of the shorter wall times the distance.

    Example: `amount([5, 2, 9, 6], 0, 3)` returns `15`.
  code: true
  text: |-
    def amount(walls, left, right):
        if {{walls[left] < walls[right]}}:
            height = {{walls[left]}}
        else:
            height = walls[right]
        width = {{right - left}}
        return height * width
  decoys:
  - walls[left] > walls[right]
  - right
  - right - left + 1
  replies:
  - piece: walls[left] > walls[right]
    gap: 1
    note: This takes the taller wall, but the water runs over the shorter one. `amount([5, 2, 9, 6], 0, 3)` returns
      `18`.
  - piece: right
    gap: 2
    note: This is a place and not a height. `amount([4, 9], 0, 1)` returns `1`.
  - piece: right - left + 1
    gap: 3
    note: This counts the walls, not the metres between them. `amount([5, 2, 9, 6], 0, 3)` returns `20`.
  reference_answer: The shorter wall gives the height, and the difference of the places gives the distance. In one
    line, the height is `min(walls[left], walls[right])`.
  difficulty: 2
- key: limiting-side-do-4-recognise
  concept: limiting-side
  kind: check
  dimension: comprehension
  format: choice
  prompt: In which case does the smaller of two numbers decide the result?
  options:
  - text: Two hikers stay together, each with their own top speed
    correct: true
  - text: Two parcels, each with its own weight, lie in one cart
    note: The cart carries the sum. A heavier second parcel always counts.
  - text: Two runners start together, and you wait for both to finish
    note: The longer of the two times decides, so this is a maximum.
  reference_answer: Ask what happens if you raise only one of the two numbers. If nothing changes, the other one limits.
  difficulty: 2
- key: discarding-by-argument-do-1-recognise
  concept: discarding-by-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: A left wall is 9 high and a right wall is 4 high. They stand 6 metres apart. A friend keeps the wall of
    4 and swaps the left wall for an inner one that is 12 high and stands closer. How much water does the new pool
    hold?
  options:
  - text: More, since 12 is higher than 9
    note: The water runs over the wall of 4, as before. A higher wall on the other side does not change that.
  - text: Just as much, since the 4 limits it both times
    note: The height stays at 4, but the distance is now less than 6 metres.
  - text: Less than before
    correct: true
  reference_answer: With the 4, the water never stands higher than 4, and each inner partner is closer. So the 4 has
    had its best partner, and it is the wall to give up.
  difficulty: 1
- key: discarding-by-argument-do-2-reason
  concept: discarding-by-argument
  kind: check
  dimension: application
  format: blanks
  prompt: Walls of 4, 9, 3, 10, 5 stand at the places 0 to 4. You begin with the outer walls. After each pool the
    shorter wall is given up, and that end moves one place inwards. Finish the trace.
  text: |-
    4 and 5: the amount is 4 × 4 = 16. The left end moves.
    9 and 5: the amount is 5 × 3 = 15. The {{right}} end moves, to the wall of {{10}}.
    9 and 10: the amount is {{18}}. The {{left}} end moves, to the wall of 3.
    3 and 10: the amount is 3 × 1 = 3. The next step brings the ends together.
  decoys:
  - '20'
  - '27'
  - '3'
  replies:
  - piece: '20'
    gap: 3
    note: That is 10 × 2. The water runs over the wall of 9.
  - piece: '27'
    gap: 3
    note: That is 9 × 3. The places are now 1 and 3.
  - piece: '3'
    gap: 2
    note: The wall of 3 stands next to the 9. Which wall stands next to the 5?
  reference_answer: The best pool holds 18. Four amounts were enough for ten pairs.
  difficulty: 3
- key: discarding-by-argument-do-3-rebuild
  concept: discarding-by-argument
  kind: check
  dimension: application
  format: order
  prompt: |-
    The walls stand one metre apart. Return the largest amount of water between two of them, or 0 if there are fewer than two walls.

    Example: `most_water([2, 6, 4, 7, 3])` returns `12`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def most_water(walls):
        left, right, best = 0, len(walls) - 1, 0
  - |2-
        while left < right:
            height = min(walls[left], walls[right])
  - '        best = max(best, height * (right - left))'
  - |2-
            if walls[left] < walls[right]:
                left += 1
  - |2-
            else:
                right -= 1
  - '    return best'
  decoys:
  - |2-
            if walls[left] > walls[right]:
                left += 1
  - '        best = height * (right - left)'
  replies:
  - piece: |2-
              if walls[left] > walls[right]:
                  left += 1
    note: This gives up the taller wall and keeps the one that limits. `most_water([2, 9, 8, 1, 3])` returns `8`,
      but the walls 9 and 3 hold 9.
  - piece: '        best = height * (right - left)'
    note: This forgets the amounts from before and returns the last one. `most_water([4, 4, 4])` returns `4`, but
      the outer walls hold 8.
  reference_answer: Work out the height, record the amount, then give up the shorter wall. Each step leaves out only
    pools that hold less than the one just recorded.
  difficulty: 3
- key: discarding-by-argument-do-4-reason
  concept: discarding-by-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: Both ends stand at walls of the same height, 6 and 6, with other walls between them. You have recorded the
    amount. Which end may you move?
  options:
  - text: Either one, because both walls limit the pool
    correct: true
  - text: Neither one, because the search has found its end
    note: Two inner walls may be much taller than 6, and together they can hold more.
  - text: Only the left one, because otherwise a pair is lost
    note: 'Turn the argument round: with the right wall, every inner pool is narrower and at most 6 deep too.'
  reference_answer: Each of the two walls has just had its best partner. If only one of them is replaced, the water
    cannot stand higher than 6.
  difficulty: 3
- key: best-so-far-do-1-recognise
  concept: best-so-far
  kind: check
  dimension: comprehension
  format: choice
  prompt: You walk along a street and look for the cheapest lamp. The prices so far were 30, 24 and 28 dollars. In
    the next shop, the lamp costs 26. Which price do you remember when you walk on?
  options:
  - text: 26, since it is the newest price
    note: The 24 from the second shop is still lower. You would forget the best lamp.
  - text: 30, since it is the highest price
    note: You are looking for the cheapest lamp. For you, "better" means lower.
  - text: 24, the lowest price so far
    correct: true
  reference_answer: 'Compare each new price with the one that you remember, and keep the better one. What "better"
    means depends on the question: here it is the lower price.'
  difficulty: 1
- key: best-so-far-do-2-reason
  concept: best-so-far
  kind: check
  dimension: application
  format: blanks
  prompt: A search works out the amounts 12, 9, 20, 15, one after another. `best` starts at 0 and always keeps the
    largest amount so far. Finish the trace.
  text: |-
    12 comes: best goes from 0 to 12.
    9 comes: best is {{12}} afterwards.
    20 comes: best is {{20}} afterwards.
    15 comes: best {{does not change}}.
  decoys:
  - '9'
  - '32'
  - falls to 15
  replies:
  - piece: '9'
    gap: 1
    note: That is the new amount. It is smaller than the best one so far.
  - piece: '32'
    gap: 2
    note: That is 12 + 20. The amounts are compared, not added.
  - piece: falls to 15
    gap: 3
    note: The 20 would be forgotten, although it is larger.
  reference_answer: The amounts go up and down, but `best` never falls. At the end it holds the largest of all.
  difficulty: 1
- key: best-so-far-do-3-rebuild
  concept: best-so-far
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the places of the two walls that hold the most water. If two pools hold the same, return the wider one. If no pool holds any water, return an empty list.

    Example: `best_pool([2, 6, 4, 7, 3])` returns `[1, 3]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def best_pool(walls):
        left, right = 0, len(walls) - 1
        best, places = 0, []
  - |2-
        while left < right:
            amount = min(walls[left], walls[right]) * (right - left)
  - |2-
            if amount > best:
                best, places = amount, [left, right]
  - |2-
            if walls[left] < walls[right]:
                left += 1
  - |2-
            else:
                right -= 1
  - '    return places'
  decoys:
  - |2-
            if amount > best:
                places = [left, right]
  - '    return [left, right]'
  replies:
  - piece: |2-
              if amount > best:
                  places = [left, right]
    note: '`best` stays at 0, so every pool with water looks like a new best one. `best_pool([4, 4, 4])` returns `[0,
      1]`.'
  - piece: '    return [left, right]'
    note: At the end both numbers stand at the place where the ends met. `best_pool([4, 4, 4])` returns `[0, 0]`.
  reference_answer: The best amount and its places belong together, so they change together. The pools get narrower
    with each step, so `>` keeps the wider of two equal ones.
  difficulty: 3
- key: best-so-far-do-4-reason
  concept: best-so-far
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A developer wants to save time: "The two walls come closer, so the pool gets narrower. I stop as soon as
    an amount is smaller than the one before." For the walls 4, 9, 3, 10, 5 the amounts are 16, 15, 18, 3. What do
    you say?'
  options:
  - text: You are right, because the width only gets smaller
    note: 'The width does. But look at the third amount: it is larger than the two before.'
  - text: A narrower pool can be deeper and hold more
    correct: true
  - text: You should stop only after two smaller amounts
    note: Two, three or ten smaller amounts can come before the best one.
  reference_answer: With this rule the program would return 16 and miss 18. It may stop only when the ends meet.
  difficulty: 2
- key: limiting-side-recall-1-recognise
  concept: limiting-side
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Water stands between two walls. What decides how high it can stand?
  options:
  - text: The height of the taller wall
    note: Before the water gets there, it runs over the other wall.
  - text: The average of both heights
    note: The water does not stand half above a wall. At which height does it run over?
  - text: The height of the shorter wall
    correct: true
  reference_answer: 'In code: `min(walls[left], walls[right])`.'
  difficulty: 1
- key: limiting-side-recall-2-reason
  concept: limiting-side
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A result is `min(a, b)`, and a is the smaller number. You make b larger. What happens to the result?
  options:
  - text: It stays the same
    correct: true
  - text: It grows by the same amount
    note: 'Try it: `min(4, 7)` and `min(4, 9)`.'
  - text: It grows, but more slowly
    note: 'Try it: `min(4, 7)` and `min(4, 9)`. Is there any difference?'
  reference_answer: a is the limiting side. Only a change of a can raise the result.
  difficulty: 1
- key: limiting-side-solve-1-transfer
  concept: limiting-side
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A bicycle needs one frame and two wheels. Return how many complete bicycles you can build.

    Example: `bicycles(5, 8)` returns `4`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - int(wheels / 2)
    - int(wheels // 2)
    - wheels >> 1
  - - min(pairs_of_wheels, frames)
    - min(frames, wheels // 2)
    - min(wheels // 2, frames)
  text: |-
    def bicycles(frames, wheels):
        pairs_of_wheels = {{wheels // 2}}
        return {{min(frames, pairs_of_wheels)}}
  decoys:
  - wheels * 2
  - max(frames, pairs_of_wheels)
  - frames
  replies:
  - piece: wheels * 2
    gap: 1
    note: Two wheels make one bicycle, so 8 wheels are enough for fewer than 8. `bicycles(5, 8)` returns `5`.
  - piece: max(frames, pairs_of_wheels)
    gap: 2
    note: There are frames for 5, but wheels for 4 only. `bicycles(5, 8)` returns `5`.
  - piece: frames
    gap: 2
    note: This looks at the frames only. `bicycles(5, 8)` returns `5`, but there are only 8 wheels.
  reference_answer: 'Bring both parts to the same measure first: bicycles for which there are frames, and bicycles
    for which there are wheels. Then the smaller number limits.'
  difficulty: 2
- key: limiting-side-solve-2-rebuild
  concept: limiting-side
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A sheet hangs between two posts, down to the ground. It is as high as the shorter post. Its area is the
    height of the shorter post times the distance. This function tries all pairs of posts. `largest_sheet([7, 2, 5])`
    should return `10`, but returns `14`. Find the line to fix.
  code: true
  lines:
  - 'def largest_sheet(posts):'
  - '    best = 0'
  - '    for i in range(len(posts)):'
  - '        for k in range(i + 1, len(posts)):'
  - '            height = posts[i]'
  - '            best = max(best, height * (k - i))'
  - '    return best'
  wrong: 4
  fix: '            height = min(posts[i], posts[k])'
  decoys:
  - '            height = max(posts[i], posts[k])'
  - '            height = min(i, k)'
  replies:
  - piece: '            height = max(posts[i], posts[k])'
    note: The sheet would be higher than one of its posts. `largest_sheet([3, 8])` returns `8`.
  - piece: '            height = min(i, k)'
    note: '`i` and `k` are places. The heights stand in the list. `largest_sheet([3, 8])` returns `0`.'
  reference_answer: The left post is not always the shorter one. This version tries every pair, so it takes O(n²)
    time.
  difficulty: 2
- key: limiting-side-solve-3-reason
  concept: limiting-side
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A pool lies between walls of 4 and 9 at a distance of 5 metres. The amount is the height of the shorter
    wall times the distance. Which change makes it hold the most?
  options:
  - text: The wall of 9 becomes 20 high
    note: The water still runs over the wall of 4, so the amount stays at 20.
  - text: The wall of 4 becomes 6 high
    correct: true
  - text: The distance becomes 7 metres
    note: That gives 4 × 7 = 28. Work out the other changes too.
  reference_answer: With 6 and 9 the pool holds 6 × 5 = 30. Now it holds 4 × 5 = 20.
  difficulty: 3
- key: discarding-by-argument-recall-1-reason
  concept: discarding-by-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two pointers look for the largest pool between two walls. The left wall is the shorter one, and the left
    pointer moves. Which pairs are left out by this step?
  options:
  - text: The right wall with every wall between the two
    note: The right wall is still in play. It may hold more with a taller partner.
  - text: The left wall with every wall between the two
    correct: true
  - text: All pairs of two walls that lie between the two
    note: Those pairs are still open. The step gives up one wall only.
  reference_answer: So one step leaves out all remaining pairs of one wall.
  difficulty: 1
- key: discarding-by-argument-recall-2-reason
  concept: discarding-by-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two walls hold a pool, and the left one is shorter. Why can the left wall not hold more with any wall between
    the two?
  options:
  - text: Such a pool is narrower and no deeper
    correct: true
  - text: The walls between them are all shorter
    note: They can have any height. Even a very tall one does not help the left wall. Why?
  - text: Those pools were all measured before
    note: They were never measured. That is what the argument saves.
  reference_answer: The left wall still limits the depth, and the distance is smaller. So its best partner is the
    one farthest away.
  difficulty: 2
- key: discarding-by-argument-solve-1-transfer
  concept: discarding-by-argument
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A banner hangs between two of the posts in a row. It is as high as the shorter post, and it covers all places between the two posts, but not the posts themselves. Return the largest area.

    Example: `largest_banner([1, 9, 2, 3, 8])` returns `16`. The posts at the places 1 and 4 have two places between them.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - right - 1 - left
    - right - (left + 1)
    - -1 + right - left
    - -left + right - 1
    - (right - left) - 1
  - - posts[right] > posts[left]
    - posts[left] <= posts[right]
    - posts[right] >= posts[left]
  - - left = left + 1
    - left = 1 + left
  text: |-
    def largest_banner(posts):
        left, right, best = 0, len(posts) - 1, 0
        while left < right:
            width = {{right - left - 1}}
            best = max(best, min(posts[left], posts[right]) * width)
            if {{posts[left] < posts[right]}}:
                {{left += 1}}
            else:
                right -= 1
        return best
  decoys:
  - right - left
  - posts[left] > posts[right]
  - right -= 1
  replies:
  - piece: right - left
    gap: 1
    note: Between two neighbours there is no place at all. `largest_banner([4, 4])` returns `4`.
  - piece: posts[left] > posts[right]
    gap: 2
    note: This gives up the taller post and keeps the one that limits. `largest_banner([1, 9, 2, 3, 8])` returns `3`.
  - piece: right -= 1
    gap: 3
    note: Then the right end moves in both cases, and the short post on the left stays. `largest_banner([1, 9, 2,
      3, 8])` returns `3`.
  reference_answer: The width is counted in another way, but it still shrinks with each step. So the shorter post
    has had its best partner, and it can go.
  difficulty: 4
- key: discarding-by-argument-solve-2-reason
  concept: discarding-by-argument
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Walls of 1, 6, 2, 5, 4, 8, 3 stand at the places 0 to 6, one metre apart. The amount between two walls is
    the height of the shorter one times the distance. What is the largest amount?
  answer: 24
  tolerance: 0
  reference_answer: 'The walls of 6 and 8 stand at the places 1 and 5: 6 × 4 = 24. Two pointers get there in two steps:
    first the 1 goes, then the 3.'
  difficulty: 3
- key: discarding-by-argument-solve-3-recognise
  concept: discarding-by-argument
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A new rule for two walls: the score is the SUM of both heights times the distance. A developer keeps the
    old search and always moves the end with the shorter wall. For 2, 3, 50, 3 the outer walls score 5 × 3 = 15. Is
    the search still safe?'
  options:
  - text: Yes, because the inner pairs are still narrower
    note: They are narrower, but the sum can be much larger. What do 2 and 50 score?
  - text: Yes, as long as the walls are sorted by height first
    note: Sorting changes the distances, so it changes the question.
  - text: No, because now a tall partner helps the 2
    correct: true
  reference_answer: 2 and 50 score 52 × 2 = 104, the best of all pairs. The search gives up the 2 in its first step
    and never sees this pair. No side limits a sum.
  difficulty: 4
- key: best-so-far-recall-1-rebuild
  concept: best-so-far
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for the largest number in a list. All numbers may be negative, and the list is not empty. With
    which value should `best` start?
  options:
  - text: With the first number of the list
    correct: true
  - text: With 0, because nothing has been seen yet
    note: For the list -5, -3 the result would be 0, and 0 is not in the list.
  - text: With the last place of the list
    note: A place is not a number from the list. For -5, -3 it is 1, which is larger than both.
  reference_answer: 0 is fine only if no value can be below 0, as with amounts of water.
  difficulty: 2
- key: best-so-far-recall-2-reason
  concept: best-so-far
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A search keeps `best`, the best result so far. When may it leave out a candidate without working out its
    result?
  options:
  - text: If the two results before it were getting worse
    note: Results can rise again after they have fallen.
  - text: If more than half of the candidates have been tried
    note: The best one may be among the others. Being late is no argument against it.
  - text: If it cannot beat a result already recorded
    correct: true
  reference_answer: 'That is the argument behind each step of the pool search: the pairs left out hold no more than
    the one just recorded.'
  difficulty: 2
- key: best-so-far-solve-1-rebuild
  concept: best-so-far
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the place of the best day in a list of sales, and the earliest one if several
    days are equal. There is at least one day. `best_day([3, 9, 5])` should return `1`, but returns `2`. Find the
    line to fix.
  code: true
  lines:
  - 'def best_day(sales):'
  - '    best = 0'
  - '    for day in range(len(sales)):'
  - '        if sales[day] > best:'
  - '            best = day'
  - '    return best'
  wrong: 3
  fix: '        if sales[day] > sales[best]:'
  decoys:
  - '        if day > best:'
  - '        if sales[day] >= sales[best]:'
  replies:
  - piece: '        if day > best:'
    note: This compares places. Every later day has a larger one. `best_day([9, 5])` returns `1`.
  - piece: '        if sales[day] >= sales[best]:'
    note: With `>=` an equal later day takes over. `best_day([7, 7])` returns `1`, but the earliest day is asked for.
  reference_answer: '`best` holds a place, so the sales of that day are `sales[best]`. Compare sales with sales.'
  difficulty: 3
- key: best-so-far-solve-2-transfer
  concept: best-so-far
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A path is a list of heights in metres. How far can you climb from one point to a later point? Return the largest difference, or 0 if the path only goes down. The list is not empty.

    Example: `largest_climb([6, 2, 5, 9, 1, 4])` returns `7`, from 2 to 9.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - max(height - lowest, best)
  - - min(height, lowest)
  text: |-
    def largest_climb(heights):
        lowest = heights[0]
        best = 0
        for height in heights:
            best = {{max(best, height - lowest)}}
            lowest = {{min(lowest, height)}}
        return best
  decoys:
  - height - lowest
  - max(lowest, height)
  - max(best, height - heights[0])
  replies:
  - piece: height - lowest
    gap: 1
    note: This forgets the better climb from before. `largest_climb([2, 9, 4])` returns `2`.
  - piece: max(lowest, height)
    gap: 2
    note: The climb should start as low as possible. `largest_climb([5, 2, 9])` returns `4`.
  - piece: max(best, height - heights[0])
    gap: 1
    note: This measures every climb from the first point. `largest_climb([5, 2, 9])` returns `4`, but a lower point
      comes later.
  reference_answer: 'Two values are kept: the lowest point so far and the best climb so far. For each point, the best
    start is the lowest point before it.'
  difficulty: 4
- key: best-so-far-solve-3-recognise
  concept: best-so-far
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You read a list of numbers once, from left to right. You may keep only two values, whatever the length of
    the list. Which question can you NOT answer in this way?
  options:
  - text: Which are the two largest numbers in the list?
    note: Keep the largest and the second largest so far.
  - text: Which number stands in the middle after sorting?
    correct: true
  - text: What is the difference between the largest and the smallest?
    note: Keep the largest and the smallest so far, and take the difference at the end.
  reference_answer: For a best so far, a number that has been beaten can be forgotten. For the middle, almost any
    number may still matter later.
  difficulty: 3
- key: best-so-far-solve-4-reason
  concept: best-so-far
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A search works out the amounts 7, 7, 12, 5, 14, 13 in this order. `best` starts at 0 and changes only when
    an amount is larger than `best`. How often does it change?
  answer: 3
  tolerance: 0
  unit: times
  reference_answer: It changes at the first 7, at 12 and at 14. The second 7 is equal, not larger, and 5 and 13 are
    smaller.
  difficulty: 2
- key: best-so-far-connect-1-recognise
  concept: best-so-far
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: Each task keeps two places in one list. How do the two places move?
  groups:
    Towards each other:
    - Two walls that hold the most water
    - Two sizes from a sorted list that fill a gap
    In the same direction:
    - Remove expired tickets from a list in place
    - Keep one of each number in a sorted list
  replies:
  - piece: Two walls that hold the most water
    note: The search begins with the widest pool and makes it narrower.
  - piece: Two sizes from a sorted list that fill a gap
    note: One place begins at the smallest size and the other at the largest.
  - piece: Remove expired tickets from a list in place
    note: One place inspects each ticket, and the other marks where the next keeper goes.
  - piece: Keep one of each number in a sorted list
    note: A reader runs ahead, and a writer follows with the keepers.
  reference_answer: Two ends that move inwards mark what is still possible. A reader and a writer mark what was read
    and what is finished.
  difficulty: 2
- key: discarding-by-argument-connect-1-reason
  concept: discarding-by-argument
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two pointers that look for two numbers with a given total need a sorted list. Two pointers that look for
    the largest pool work with walls in any order. Why?
  options:
  - text: The pool search tries every pair of walls in the end
    note: It works out n - 1 amounts for n walls. All other pairs are left out.
  - text: The walls are sorted by height before the search begins
    note: Nothing sorts them, and it would change the distances between them.
  - text: The argument for the pool needs only the distance
    correct: true
  reference_answer: For a total, the step relies on "every other partner is smaller". For the pool, it relies on "every
    other partner is nearer", and that is true in any row. Always ask what the argument needs.
  difficulty: 4
- key: limiting-side-distinguish-1
  concept: limiting-side
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two amounts, a and b, go into each result. Which rule does the result follow?
  groups:
    The smaller one decides:
    - Pairs of gloves from a left and b right ones
    - Flow through two pipes joined end to end
    The larger one decides:
    - Wait for two ovens that started together
    - Floors a lift climbs to serve floors a and b
    Both always count:
    - Price of two tickets costing a and b
    - Length of two planks laid end to end
  replies:
  - piece: Pairs of gloves from a left and b right ones
    note: Each pair needs one of each, so the shorter pile ends it.
  - piece: Flow through two pipes joined end to end
    note: Water cannot pass faster than the narrower pipe lets it.
  - piece: Wait for two ovens that started together
    note: You wait for the slower one, the larger of the two times.
  - piece: Floors a lift climbs to serve floors a and b
    note: Starting at the ground, it must reach the higher floor.
  - piece: Price of two tickets costing a and b
    note: Any change to either one changes the price.
  - piece: Length of two planks laid end to end
    note: Any change to either one changes the length.
  reference_answer: With `min` only the smaller amount can help, with `max` only the larger one, and with a sum both.
  difficulty: 3
- key: discarding-by-argument-distinguish-1
  concept: discarding-by-argument
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: Walls of 2, 8, 9, 1, 5 stand one metre apart. A colleague's search records each pool, the shorter height times the
    distance, and then moves the TALLER wall inwards. With equal heights it moves the right one. Which largest amount does
    it report?
  answer: 8
  tolerance: 0
  unit: ''
  reference_answer: 'It sees 2 × 4 = 8, then moves away from the 5, the taller end: 2 × 3, 2 × 2 and 2 × 1 follow, so it reports
    8. The walls 8 and 5 hold 15. Giving up the taller wall is not backed by any argument.'
  difficulty: 3
- key: best-so-far-distinguish-1
  concept: best-so-far
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The amounts 8, 12, 12, 9 stand at the places 0 to 3. `best` starts at 0. A search remembers the best amount and
    its place. One version replaces them when `amount > best`, the other when `amount >= best`.
  text: 'With `>` the place at the end is {{1}} and `best` is {{12}}.

    With `>=` the place at the end is {{2}}.'
  decoys:
  - '3'
  - '9'
  replies:
  - piece: '3'
    gap: 1
    note: Place 3 holds 9, which is smaller than 12, so neither version takes it.
  - piece: '9'
    gap: 2
    note: 9 is the last amount seen. `best` keeps the largest one.
  - piece: '3'
    gap: 3
    note: '`>=` takes equal amounts, but 9 is smaller than 12.'
  reference_answer: 'Both keep the same best amount. They differ only in which of the equal places they remember: `>` the
    first, `>=` the last.'
  difficulty: 3
---

## The wall that limits {#limiting-side}
<!-- locator: Idea 1 -->
<!-- concept: limiting-side -->
<!-- level: beginner -->

Walls of different heights stand in a line, one metre apart. You choose two of them and fill the space between them with water. The walls in between do not matter.

How high does the water stand? Only as high as the **shorter** of the two walls. Above that, it runs over.

So a wall of 9 and a wall of 2 hold no more than two walls of 2 at the same distance.

The amount of water depends on two things:

- the height of the shorter wall
- the distance between the two walls

What the parts stand for: the walls are a list of heights, the two walls you choose are two places, and the distance is the difference between the places.

The clue: a result depends on **two ends**, and **one of them limits it**.

<!-- level: intermediate -->

For the shorter wall and the distance, the code needs two expressions:

```python
height = min(walls[left], walls[right])
width = right - left
amount = height * width
```

The walls 2, 6, 4, 7, 3 stand at the places 0 to 4:

- Places 0 and 4: min(2, 3) = 2, distance 4, amount 8. The wall of 2 limits.
- Places 1 and 4: min(6, 3) = 3, distance 3, amount 9. The wall of 3 limits.
- Places 1 and 3: min(6, 7) = 6, distance 2, amount 12.

The widest pair is not the best one, and neither is the pair next to the tallest wall. Height and distance work against each other.

Two typical slips: `max` in place of `min` lets the water stand above the shorter wall. `right - left + 1` counts the walls, not the metres between them.

<!-- level: advanced -->

To name the limiting side is more than a detail of the formula. It tells you **what cannot help**. If the left wall limits, a taller right wall changes nothing: `min(4, 7)` and `min(4, 900)` are both 4. Only a taller left wall can raise the water.

The same shape comes back in other problems:

- Bicycles from frames and wheels: `min(frames, wheels // 2)`.
- Two hikers who stay together walk at the speed of the slower one.

Compare it with other ways to combine two ends. For a **sum**, each end always counts, so a larger partner always helps. For a **maximum**, the larger one decides.

Testing every pair takes n(n - 1)/2 amounts, so O(n²) time. For 1,000 walls that is 499,500. The next idea uses the limiting side to leave most of them out.

Equal walls limit together. Neither can be replaced alone with a gain.


## Leave pairs out for a reason {#discarding-by-argument}
<!-- locator: Idea 2 -->
<!-- concept: discarding-by-argument -->
<!-- level: beginner -->

Begin with the two outer walls: the widest pool there is. Now you want to try a narrower one. Which wall do you give up?

Say the left wall is 2 high and the right wall 3.

- Keep the 2 and take another partner for it: the water still stands at 2 at most, and the pool is narrower. That is always worse.
- Keep the 3 and give up the 2: the pool is narrower too, but the water *may* stand higher.

So give up the **shorter** wall. You lose nothing, because it has just had its best partner: the one farthest away.

Then look at the new pair and ask the same question again. The two walls come closer until they meet.

<!-- level: intermediate -->

Always give up the shorter wall. Look at the pairs that each step leaves out. The walls are 2, 6, 4, 7, 3:

- Places 0 and 4 hold 8. The 2 limits. Its other pools would hold 2, 4 and 6. All are smaller than 8. Move `left`.
- Places 1 and 4 hold 9. The 3 limits. Its other pools would hold 6 and 3. Move `right`.
- Places 1 and 3 hold 12. The 6 limits. Its other pool would hold 4. Move `left`.
- Places 2 and 3 hold 4. Then the ends meet.

```python
if walls[left] < walls[right]:
    left += 1
else:
    right -= 1
```

Four amounts were worked out, and six pairs were left out for a reason.

A typical slip is to move the taller wall. For 2, 9, 8, 1, 3 that code never looks at the 9 and the 8 together, or at the 9 and the 3, which hold the most.

<!-- level: advanced -->

The proof for one step. Let the walls at l and r have the heights a and b, with a <= b. Take any place k between them. The pair (l, k) has

- a height of min(a, walls[k]) <= a, and
- a distance of k - l < r - l.

So it holds at most a(k - l), and the pair (l, r) holds a(r - l). That amount has been recorded, and no inner partner of l can beat it. So l can go.

If a = b, the argument holds for both walls, so either may move. In the code above it is the right one.

The heights need not be sorted. What is in order here is the **distance**: each step inwards makes it smaller.

But the shorter wall must limit. With the rule "sum of the two heights times the distance", the step is no longer safe. For 2, 3, 50, 3 the outer pair gives 15, and the 2 would go. But 2 and 50 give 52 × 2 = 104, the best of all.


## Remember the best so far {#best-so-far}
<!-- locator: Idea 3 -->
<!-- concept: best-so-far -->
<!-- level: beginner -->

The walls come closer step by step. Does the pool get better each time? No. The amounts can go up and down: 16, then 15, then 18, then 3.

So the last pool is not the best one, and you may not stop when an amount is smaller than the one before.

Do it like somebody who looks for the tallest tree on a walk. They remember one tree: the tallest **so far**. At each new tree they compare. Taller? Then remember this one. If not, walk on.

At the end of the walk they have seen every tree that matters, and the one in their memory is the tallest.

You need no list of all the trees. One is enough.

<!-- level: intermediate -->

At each step, compare the new amount with the best one so far, and keep the larger:

```python
def most_water(walls):
    left, right, best = 0, len(walls) - 1, 0
    while left < right:
        height = min(walls[left], walls[right])
        best = max(best, height * (right - left))
        if walls[left] < walls[right]:
            left += 1
        else:
            right -= 1
    return best
```

For 4, 9, 3, 10, 5:

- 4 and 5: amount 16. `best` is 16.
- 9 and 5: amount 15. `best` stays at 16.
- 9 and 10: amount 18. `best` is 18.
- 3 and 10: amount 3. `best` stays at 18.

Record first, move second. The proof says "no other pool with this wall is better than the one just recorded", so it must be recorded.

A typical slip is `best = height * (right - left)`. Then the function returns the last amount, 3.

<!-- level: advanced -->

After every step this is true: *the best amount of all pairs is either `best`, or it belongs to a pair that still lies between `left` and `right`*. At the end no pair is left, so `best` is the answer. There are n - 1 amounts, so O(n) time and O(1) memory.

Choose the **start value** with care. 0 works here because no amount is negative. For numbers that may all be negative, 0 is wrong: the largest of -5 and -3 is not 0. Start with the first value, or with `float("-inf")`.

If you also need *where* the best is, remember the places together with the amount. Then `>` keeps the first of equal results, and `>=` keeps the last.

**Where the picture breaks down:** real water also depends on the walls in between. Here they are ignored, and the pool is a flat rectangle. "How much rain stays between all the walls?" sounds alike but is another problem: there, each place needs the tallest wall on its left and on its right.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, on two pointers.
- [min and max](https://docs.python.org/3/library/functions.html#max), in the Python documentation.
- On LeetCode: Container With Most Water.
