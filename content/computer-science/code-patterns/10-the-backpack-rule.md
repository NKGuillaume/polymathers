---
slug: the-backpack-rule
title: The backpack rule
objectives:
- Recognise questions about the longest stretch that keeps a rule
- Shrink a window until its rule holds, and measure at the right moment
- Explain why a loop inside a loop can still be linear
concepts:
- sliding-window
- shrink-until-valid
- window-cost-argument
exercises:
- key: sliding-window-do-1-reason
  concept: sliding-window
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You listen to podcast episodes in the order of a list, without skipping one. Your drive takes 60 minutes.
    You have chosen three episodes in a row: 20, 25 and 10 minutes. The next one takes 20 minutes. If the first episode
    is dropped, how does the choice look?'
  options:
  - text: Four episodes in a row, 75 minutes
    note: That is longer than the drive. The first episode is no longer part of it.
  - text: One episode, 20 minutes
    note: Two episodes that still fit would be thrown away for nothing.
  - text: Three episodes in a row, 55 minutes
    correct: true
  reference_answer: 25 + 10 + 20 = 55. One end takes in a new episode, the other end gives up the oldest one, and
    the rest stays.
  difficulty: 1
- key: sliding-window-do-2-reason
  concept: sliding-window
  kind: check
  dimension: application
  format: blanks
  prompt: The things 6, 2, 3, 4, 1 (in kg) lie in a row. The pack may weigh 10 kg. When it is too heavy, the oldest
    things go out. Finish the trace.
  text: |-
    6 and 2 come in: the pack weighs 8.
    3 comes in: that makes 11. The {{6}} goes out. The pack weighs {{5}}.
    4 comes in: the pack weighs {{9}}.
    1 comes in: the pack weighs 10. Something goes out: {{no}}.
    The pack now holds {{4}} things, and that is the longest stretch.
  decoys:
  - '2'
  - 'yes'
  - '10'
  replies:
  - piece: '2'
    gap: 1
    note: The 2 was packed second. The oldest thing goes first.
  - piece: 'yes'
    gap: 4
    note: The rule says at most 10 kg. Is 10 more than that?
  - piece: '10'
    gap: 5
    note: That is the weight in kg. Count the things in the pack.
  reference_answer: The best stretch is 2, 3, 4, 1. A total that is exactly at the limit still keeps the rule.
  difficulty: 2
- key: sliding-window-do-3-rebuild
  concept: sliding-window
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the largest number of neighbouring things that weigh at most `limit` together. All weights are above 0.

    Example: `longest_load([4, 3, 5, 2, 1], 9)` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def longest_load(weights, limit):
        start = total = best = 0
  - |2-
        for end in range(len(weights)):
            total += weights[end]
  - |2-
            while total > limit:
                total -= weights[start]
                start += 1
  - '        best = max(best, end - start + 1)'
  - '    return best'
  decoys:
  - |2-
            while total > limit:
                total -= weights[end]
                start += 1
  - '        best = max(best, end - start)'
  replies:
  - piece: |2-
              while total > limit:
                  total -= weights[end]
                  start += 1
    note: The oldest thing leaves the window, but the weight of the newest is taken away. The total no longer fits
      the window. `longest_load([3, 4, 5, 1], 9)` returns `3`, although 4 + 5 + 1 is 10.
  - piece: '        best = max(best, end - start)'
    note: This is one too few, because both ends are in the window. `longest_load([4], 5)` returns `0`, but one thing
      fits.
  reference_answer: Take in the new thing, take out old ones until the rule holds, then measure. The window covers
    the places from `start` to `end`, both counted.
  difficulty: 2
- key: sliding-window-do-4-recognise
  concept: sliding-window
  kind: check
  dimension: comprehension
  format: choice
  prompt: You have a playlist and 60 minutes. For which question do you need a window that grows and shrinks?
  options:
  - text: How many songs in a row can you hear without skipping one?
    correct: true
  - text: How many songs can you hear if you may skip as you like?
    note: Then the songs need not be neighbours. Take the shortest songs first.
  - text: Which two songs together take exactly 10 minutes?
    note: The two songs can stand far apart. That is a search for a partner.
  reference_answer: A window is always a stretch of neighbours. Its length is not known, but a rule says when it is
    too long.
  difficulty: 2
- key: shrink-until-valid-do-1-reason
  concept: shrink-until-valid
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shelf may carry 12 kg. It holds boxes of 3, 5 and 2 kg, put there in this order. A box of 8 kg must go
    on it. The oldest boxes come off first, until the shelf can carry the rest. How many boxes come off?
  options:
  - text: One
    note: Without the 3, the boxes weigh 5 + 2 + 8 = 15 kg. Can the shelf carry that?
  - text: All three
    note: After the 3 and the 5 are off, 2 + 8 = 10 kg are left. That is within the limit.
  - text: Two
    correct: true
  reference_answer: 3 + 5 + 2 + 8 = 18, then 15, then 10. After each box you test the rule again, and you stop as
    soon as it holds.
  difficulty: 1
- key: shrink-until-valid-do-2-reason
  concept: shrink-until-valid
  kind: check
  dimension: application
  format: blanks
  prompt: You look for the longest stretch of songs in which no song comes twice. The list is Sun, Sea, Wind, Sea,
    Sun, at the places 0 to 4. Before a song comes in, old songs go out until it is no longer in the window. Finish
    the trace.
  text: |-
    Places 0 to 2: the window is Sun, Sea, Wind.
    Place 3, Sea: Sun goes out. Sea is still in the window, so {{Sea}} goes out too.
    Now the new song comes in. The window is {{Wind, Sea}}.
    Place 4, Sun: nothing has to go out. The window is {{Wind, Sea, Sun}}.
    The longest stretch has {{3}} songs.
  decoys:
  - Wind
  - Sea, Wind, Sea
  - '5'
  replies:
  - piece: Wind
    gap: 1
    note: Songs go out from the left. Which song comes after Sun?
  - piece: Sea, Wind, Sea
    gap: 2
    note: Then Sea is in the window twice.
  - piece: '5'
    gap: 4
    note: That is the whole list. Sea and Sun come twice in it.
  reference_answer: The second Sun is no repeat, because the first one left the window before. Only what is inside
    the window counts.
  difficulty: 2
- key: shrink-until-valid-do-3-rebuild
  concept: shrink-until-valid
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the length of the longest stretch of songs in a row in which no song comes twice.

    Example: `longest_fresh(["Moon", "Rain", "Fire", "Rain"])` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def longest_fresh(songs):
        inside = set()
        start = best = 0
  - '    for end, song in enumerate(songs):'
  - |2-
            while song in inside:
                inside.remove(songs[start])
                start += 1
  - |2-
            inside.add(song)
            best = max(best, end - start + 1)
  - '    return best'
  decoys:
  - |2-
            if song in inside:
                inside.remove(songs[start])
                start += 1
  - |2-
            while song in inside:
                inside.remove(song)
                start += 1
  replies:
  - piece: |2-
              if song in inside:
                  inside.remove(songs[start])
                  start += 1
    note: Only one song goes out, but the repeat may still be inside. `longest_fresh(["a", "b", "c", "c", "d"])` returns
      `4`, with c in the window twice.
  - piece: |2-
              while song in inside:
                  inside.remove(song)
                  start += 1
    note: The song that is taken out of the set is not the one that leaves the window. `longest_fresh(["a", "b", "b",
      "c"])` returns `3`, with b in the window twice.
  - piece: |2-
              inside.add(song)
              best = max(best, end - start + 1)
    before: |2-
              while song in inside:
                  inside.remove(songs[start])
                  start += 1
    note: Now every song is in the set before you look for it, so each one looks like a repeat. `longest_fresh(["a",
      "b"])` returns `1`.
  reference_answer: First old songs go out until the new one is not in the set any more. Then the new song comes in,
    and the window is measured.
  difficulty: 3
- key: shrink-until-valid-do-4-reason
  concept: shrink-until-valid
  kind: check
  dimension: comprehension
  format: choice
  prompt: A pack may weigh 10 kg. It holds 1, 4 and 5 kg, packed in this order, and a thing of 6 kg comes in. A developer
    has written `if total > limit:` in place of `while total > limit:`, so at most one thing goes out in each round.
    What is true after this round?
  options:
  - text: The pack holds 4, 5 and 6 kg and keeps the rule
    note: Add the three weights. How much may the pack weigh?
  - text: The pack weighs 15 kg and breaks the rule
    correct: true
  - text: The pack holds only the 6 and keeps the rule
    note: For that, three things would have to go out. How many does an `if` take out?
  reference_answer: 16 - 1 = 15. If you only want the greatest number of things, this slip can stay hidden. But whatever
    you read from such a pack, for example its weight, is wrong.
  difficulty: 3
- key: window-cost-argument-do-1-reason
  concept: window-cost-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: In a shop, 200 people join one queue during a day. Nobody joins twice. Sometimes one person leaves the front,
    sometimes twenty at once. How many times does somebody leave the queue that day, at most?
  options:
  - text: 4,000 times, as twenty may leave each time
    note: Each person who leaves must have joined before. How many people joined?
  - text: 20 times, as that is the largest group
    note: That is the most at one moment. Count the whole day.
  - text: 200 times
    correct: true
  reference_answer: Nobody can leave more often than they joined. Count the whole day, not the busiest moment.
  difficulty: 1
- key: window-cost-argument-do-2-reason
  concept: window-cost-argument
  kind: check
  dimension: application
  format: blanks
  prompt: 'The things 2, 1, 1, 5 (in kg) come into a pack that may weigh 5 kg. When it is too heavy, the oldest things
    go out. Count the moves: a thing that goes in is one move, and a thing that goes out is one move.'
  text: |-
    The first three things come in: 3 moves. The pack weighs {{4}}, so nothing goes out.
    The last thing comes in: the pack weighs {{9}}. Now all {{three}} older things go out.
    Together that makes {{7}} moves.
    For 4 things there can never be more than {{8}} moves.
  decoys:
  - two
  - '5'
  - '16'
  replies:
  - piece: two
    gap: 3
    note: Without the 2 and the first 1, the pack still weighs 6 kg.
  - piece: '5'
    gap: 1
    note: 'Add the first three things: 2, 1 and 1.'
  - piece: '16'
    gap: 5
    note: That would be 4 × 4, as if every thing could go out again for each new one. How often can one thing go out?
  reference_answer: Each thing goes in once and out at most once, so n things make at most 2n moves. Here the thing
    of 5 kg stays in the pack.
  difficulty: 2
- key: window-cost-argument-do-3-rebuild
  concept: window-cost-argument
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    This function counts how many things go into the pack and how many come out. The oldest things go out until the pack weighs at most `limit`. All weights are above 0.

    Example: `count_moves([1, 1, 1, 1, 4], 4)` returns `[5, 4]`.
  code: true
  text: |-
    def count_moves(weights, limit):
        start = total = into = out = 0
        for weight in weights:
            total += weight
            {{into += 1}}
            while total > limit:
                total -= {{weights[start]}}
                start += 1
                {{out += 1}}
        return [into, out]
  decoys:
  - weight
  - out = 1
  replies:
  - piece: weight
    gap: 2
    note: This takes away the newest weight, but the oldest thing leaves. `count_moves([1, 1, 2], 2)` returns `[3,
      1]`. Without the first 1, the pack still weighs 3.
  - piece: out = 1
    gap: 3
    note: This forgets what went out before. `count_moves([2, 1, 1, 5], 5)` returns `[4, 1]`, but three things go
      out.
  reference_answer: '`into` grows once in each round of the outer loop. `out` grows in the inner loop, together with
    `start`, so it can never be larger than `into`.'
  difficulty: 2
- key: window-cost-argument-do-4-reason
  concept: window-cost-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: A window keeps the weight of its content in `total`. A developer replaces the test `total > limit` by `sum(weights[start:end
    + 1]) > limit`. The results stay right. What changes?
  options:
  - text: The time, as each test adds up the window again
    correct: true
  - text: Nothing, as both ends move just as often as before
    note: The number of tests is the same. But how much work is one test now?
  - text: The memory, as the window needs its own list now
    note: The slice does make a short copy, but something else grows much more.
  reference_answer: With a window of up to n items, n tests can take O(n²) time together. The argument "two ends,
    one walk each" only counts moves. Each move must be cheap too.
  difficulty: 3
- key: sliding-window-recall-1-recognise
  concept: sliding-window
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the difference between a frame of fixed size and a sliding window that keeps a rule?
  options:
  - text: With a rule, the items need not be neighbours
    note: Both are stretches of neighbours.
  - text: With a rule, the length of the window is not given
    correct: true
  - text: With a rule, the list must be sorted first
    note: Sorting would change which items are neighbours.
  reference_answer: The fixed frame knows its size and measures the content. The other one knows what the content
    may be and measures the size.
  difficulty: 1
- key: sliding-window-recall-2-rebuild
  concept: sliding-window
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A window covers the places from `start` to `end`, and both of them are in it. How many items does it hold?
  options:
  - text: '`end - start`'
    note: Try it with `start` 3 and `end` 3. There is one item in the window.
  - text: '`end - start + 1`'
    correct: true
  - text: '`end + 1`'
    note: That is right only for a window that begins at place 0.
  reference_answer: The difference counts the steps between the places. The number of places is one higher.
  difficulty: 1
- key: sliding-window-solve-1-transfer
  concept: sliding-window
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A road is a text: `"#"` is a metre with a hole and `"."` a metre without one. You can repair at most `repairs` holes. Return the length of the longest stretch that is smooth afterwards. A comparison counts as 1 if it is true and as 0 if not.

    Example: `smooth_stretch(".#..#.#", 1)` returns `4`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - repairs < holes
    - holes >= repairs + 1
    - holes - repairs > 0
  - - '"#" == road[start]'
    - (road[start] == "#")
    - int(road[start] == "#")
    - 1 if road[start] == "#" else 0
  - - 1 + end - start
    - end + 1 - start
    - end - (start - 1)
    - -start + end + 1
    - 1 - start + end
    - (end - start) + 1
  text: |-
    def smooth_stretch(road, repairs):
        start = holes = best = 0
        for end in range(len(road)):
            holes += road[end] == "#"
            while {{holes > repairs}}:
                holes -= {{road[start] == "#"}}
                start += 1
            best = max(best, {{end - start + 1}})
        return best
  decoys:
  - holes >= repairs
  - '1'
  - end - start
  replies:
  - piece: holes >= repairs
    gap: 1
    note: One repair for one hole is allowed. `smooth_stretch(".#.", 1)` returns `1`, but the whole road can be made
      smooth.
  - piece: '1'
    gap: 2
    note: The metre that leaves may have no hole. `smooth_stretch(".##.", 1)` returns `3`, but one repair gives only
      two smooth metres in a row.
  - piece: end - start
    gap: 3
    note: Both ends are part of the stretch. `smooth_stretch("..", 0)` returns `1`.
  reference_answer: The rule is "at most `repairs` holes in the stretch". Every piece of such a stretch keeps the
    rule too, so the window can drop metres on the left until it holds.
  difficulty: 3
- key: sliding-window-solve-2-rebuild
  concept: sliding-window
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the largest number of neighbouring episodes that fit into a drive of `limit`
    minutes. `most_episodes([20, 10, 15, 40, 5], 45)` should return `3`, but returns `2`. Find the line to fix.
  code: true
  lines:
  - 'def most_episodes(minutes, limit):'
  - '    start = total = best = 0'
  - '    for end in range(len(minutes)):'
  - '        total += minutes[end]'
  - '        while total > limit:'
  - '            total, start = total - minutes[start], start + 1'
  - '        best = end - start + 1'
  - '    return best'
  wrong: 6
  fix: '        best = max(best, end - start + 1)'
  decoys:
  - '        best = max(best, end - start)'
  - '        best = max(best, end + 1)'
  replies:
  - piece: '        best = max(best, end - start)'
    note: The episode at `end` counts too. `most_episodes([20], 45)` returns `0`, but the episode fits.
  - piece: '        best = max(best, end + 1)'
    note: This counts every episode since the beginning of the list. `most_episodes([40, 30], 45)` returns `2`, but
      the two take 70 minutes.
  reference_answer: The window gets shorter when a long episode comes. Without the comparison, the last window replaces
    a better one from before.
  difficulty: 2
- key: sliding-window-solve-3-recognise
  concept: sliding-window
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: find the longest run of days with at most 20 mm of rain in all. Task B: find the longest piece
    of a text in which no letter comes twice. What do both rules have in common?'
  options:
  - text: If a stretch keeps the rule, every shorter piece keeps it
    correct: true
  - text: To test the rule, the values in the stretch are added up
    note: That fits task A. In task B there is nothing to add up.
  - text: The rule says how many items the stretch must have
    note: Both tasks ask for the greatest length, so it is not known before.
  reference_answer: 'This property makes a sliding window work: while the rule is broken, only a shorter stretch can
    help, so the oldest item may go.'
  difficulty: 3
- key: sliding-window-solve-4-reason
  concept: sliding-window
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Boxes of 5, 2, 1, 3, 2 and 6 kg stand in a row. You take boxes that stand next to each other, and they may
    weigh at most 8 kg together. What is the largest number of boxes you can take?
  answer: 4
  tolerance: 0
  unit: boxes
  reference_answer: The boxes 2, 1, 3, 2 weigh exactly 8 kg. With one more box on either side, the weight is 13 or
    14 kg.
  difficulty: 2
- key: shrink-until-valid-recall-1-rebuild
  concept: shrink-until-valid
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for the longest window that keeps a rule. In each round one item comes in. When do you measure
    the window?
  options:
  - text: At once after the new item has come in
    note: At that moment the window may break the rule, and its length would be too large.
  - text: Each time after a single old item has gone out
    note: After one item the rule may still be broken.
  - text: After old items have gone out and the rule holds again
    correct: true
  reference_answer: Take in, shrink, measure. Only a window that keeps the rule may count.
  difficulty: 1
- key: shrink-until-valid-recall-2-reason
  concept: shrink-until-valid
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A window breaks the rule "at most 20 kg together", and all weights are above 0. The oldest item, at place
    3, goes out. Why will no later window need to begin at place 3?
  options:
  - text: Each longer stretch from place 3 is too heavy as well
    correct: true
  - text: The item at place 3 is the heaviest one in the window
    note: It can be very light. It goes out because it is the oldest.
  - text: Each stretch that begins at place 3 has been measured
    note: The longer ones were never measured. Why is that not needed?
  reference_answer: A longer stretch contains the one that is too heavy already, and the added weights are above 0.
    The shorter ones were measured before or are not longer than the best.
  difficulty: 2
- key: shrink-until-valid-solve-1-rebuild
  concept: shrink-until-valid
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Cars stand in a queue for a ferry. This function should return the greatest length that neighbouring cars
    can fill on a deck of `deck` metres. `fullest_deck([1, 4, 5, 6], 10)` should return `10`, but returns `15`. Find
    the line to fix.
  code: true
  lines:
  - 'def fullest_deck(cars, deck):'
  - '    start = used = best = 0'
  - '    for end in range(len(cars)):'
  - '        used += cars[end]'
  - '        if used > deck:'
  - '            used, start = used - cars[start], start + 1'
  - '        best = max(best, used)'
  - '    return best'
  wrong: 4
  fix: '        while used > deck:'
  decoys:
  - '        while used >= deck:'
  - '        while used < deck:'
  replies:
  - piece: '        while used >= deck:'
    note: A deck that is exactly full is allowed. `fullest_deck([4, 6], 10)` returns `6`, but both cars fit.
  - piece: '        while used < deck:'
    note: This takes cars off as long as there is room. `fullest_deck([3], 10)` stops with an `IndexError`, because
      no car is left.
  reference_answer: The first car is only 1 metre long. Without it, the cars still take 15 metres. The test has to
    be repeated until they fit.
  difficulty: 3
- key: shrink-until-valid-solve-2-transfer
  concept: shrink-until-valid
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A bus ride is a list of stops. Return the longest part of the ride in which no stop comes twice, as a list. If several parts are equally long, return the first.

    Example: `fresh_ride(["A", "B", "B", "C", "A"])` returns `["B", "C", "A"]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - stops[end] in inside
    - (stop in inside)
  - []
  - - stops[end]
  - - start:1 + end
    - start:(end + 1)
    - start:(1 + end)
  text: |-
    def fresh_ride(stops):
        inside, start, best = set(), 0, []
        for end, stop in enumerate(stops):
            while {{stop in inside}}:
                inside.remove({{stops[start]}})
                start += 1
            inside.add({{stop}})
            if end - start + 1 > len(best):
                best = stops[{{start:end + 1}}]
        return best
  decoys:
  - stop not in inside
  - start:end
  replies:
  - piece: stop not in inside
    gap: 1
    note: The set is empty, and still something should be removed. `fresh_ride(["A"])` stops with a `KeyError`.
  - piece: stop
    gap: 2
    note: The oldest stop leaves the window, but another one leaves the set. `fresh_ride(["A", "B", "B", "C"])` returns
      `["B", "B", "C"]`, with B in it twice.
  - piece: start:end
    gap: 4
    note: The slice stops before `end`, so the newest stop is missing. `fresh_ride(["A", "B"])` returns `["A"]`.
  reference_answer: The stop that goes out is the oldest one, at `start`. The stop that comes in is the newest. The
    slice must reach one place further than `end`, because it stops before its limit.
  difficulty: 4
- key: shrink-until-valid-solve-3-reason
  concept: shrink-until-valid
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The changes of an account are 5, 4, -3. You want the longest stretch of changes with a total of at most
    6. A program takes in one change after another and drops the oldest ones while the total is above 6. It answers
    2. What went wrong?
  options:
  - text: The program should have dropped the newest change, not the oldest
    note: Then the 4 would be gone, and the stretch would have a hole in the middle.
  - text: The program should have sorted the three changes before the loop
    note: Then other changes would stand side by side, and the question would be another one.
  - text: The -3 would have repaired the total of the longer stretch
    correct: true
  reference_answer: 5 + 4 = 9 breaks the rule, but 5 + 4 - 3 = 6 keeps it. With negative numbers, a stretch that is
    too large can become right again when it grows, so nothing may be dropped for good.
  difficulty: 4
- key: window-cost-argument-recall-1-reason
  concept: window-cost-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A `while` loop that moves `start` stands inside a `for` loop over n items. Why does the whole function need
    only O(n) moves?
  options:
  - text: The `while` loop runs at most once in each round of the `for` loop
    note: One round can move `start` many places. What limits all rounds together?
  - text: '`start` never goes back, so it moves at most n times in all'
    correct: true
  - text: A loop inside another loop always takes about n steps
    note: Two loops that test every pair take about n² steps.
  reference_answer: 'Count the moves of each end over the whole call: `end` makes n, and `start` makes at most n.'
  difficulty: 1
- key: window-cost-argument-recall-2-reason
  concept: window-cost-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A sliding window goes over a list of 500 items. Each item comes in once and goes out at most once. What
    is the greatest possible number of these moves in all?
  answer: 1000
  tolerance: 0
  unit: moves
  reference_answer: 500 in and at most 500 out. That is why the time grows like n and not like n².
  difficulty: 1
- key: window-cost-argument-solve-1-transfer
  concept: window-cost-argument
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    `arrivals` holds the times at which people come to a platform, and `trains` the times of the trains. Both lists are sorted. For each train, return how many people have come up to and including its time.

    Example: `arrived_by([1, 3, 4, 9], [3, 5, 9])` returns `[2, 3, 4]`.

    Type the missing parts. The place `i` must never go back.
  code: true
  typed: true
  accept:
  - - train >= arrivals[i]
    - not arrivals[i] > train
    - (arrivals[i] <= train)
  - - i = i + 1
    - i = 1 + i
  - []
  text: |-
    def arrived_by(arrivals, trains):
        i = 0
        result = []
        for train in trains:
            while i < len(arrivals) and {{arrivals[i] <= train}}:
                {{i += 1}}
            result.append({{i}})
        return result
  decoys:
  - arrivals[i] < train
  - arrivals[i]
  replies:
  - piece: arrivals[i] < train
    gap: 1
    note: Somebody who comes exactly at the time of the train counts too. `arrived_by([5], [5])` returns `[0]`.
  - piece: arrivals[i]
    gap: 3
    note: This is the time of the next person, not the number of people. `arrived_by([2, 8], [5])` returns `[8]`.
  reference_answer: '`i` counts the people who have come so far. The next train is later, so none of them has to be
    looked at again. Both places move only forward: O(n + m) for n people and m trains.'
  difficulty: 3
- key: window-cost-argument-solve-2-rebuild
  concept: window-cost-argument
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: |-
    This function should return the length of the longest stretch in which no stop comes twice. It jumps: `last` holds the last place of each stop, and `last.get(stop, -1)` gives -1 for a new stop. The left end of the window must never go back.

    `longest_fresh(["A", "B", "B", "A"])` should return `2`, but returns `3`. Find the line to fix.
  code: true
  lines:
  - 'def longest_fresh(stops):'
  - '    last, start, best = {}, 0, 0'
  - '    for end, stop in enumerate(stops):'
  - '        start = last.get(stop, -1) + 1'
  - '        last[stop] = end'
  - '        best = max(best, end - start + 1)'
  - '    return best'
  wrong: 3
  fix: '        start = max(start, last.get(stop, -1) + 1)'
  decoys:
  - '        start = min(start, last.get(stop, -1) + 1)'
  - '        start = last.get(stop, start)'
  replies:
  - piece: '        start = min(start, last.get(stop, -1) + 1)'
    note: '`min` keeps the left end at 0 for ever. `longest_fresh(["A", "A"])` returns `2`.'
  - piece: '        start = last.get(stop, start)'
    note: This begins at the earlier stop and not after it. `longest_fresh(["A", "B", "A"])` returns `3`, with A in
      the window twice.
  reference_answer: The first A lies in front of the window, so it does not matter any more. `max` keeps `start` where
    it is.
  difficulty: 3
- key: window-cost-argument-solve-3-reason
  concept: window-cost-argument
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two programs look for the longest stretch that keeps a rule in a list of 10,000 items. In program A, both
    ends of the window only move forward. Program B tries every start and reads on from there until the rule is broken.
    What can happen in the worst case?
  options:
  - text: Both read about 50 million items, as both have two loops
    note: In A the inner loop does not begin again for each item. It goes on where it stopped.
  - text: Both make about 20,000 moves, as both have two ends
    note: In B the right end goes back for each new start. How far does it read each time?
  - text: A makes about 20,000 moves, B reads about 50 million items
    correct: true
  reference_answer: If the rule is never broken, B reads 10,000 + 9,999 + ... + 1 = 50,005,000 items. A makes at most
    2 × 10,000 moves.
  difficulty: 3
- key: sliding-window-connect-1-recognise
  concept: sliding-window
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: How does each search move over the list?
  groups:
    The size is given:
    - The best 7 days in a row
    - A block of 4 free seats side by side
    The size follows from a rule:
    - The most songs in a row that fit into an hour
    - The longest piece of a text without a repeated letter
    No stretch at all:
    - Two numbers from anywhere with the total 50
  replies:
  - piece: The best 7 days in a row
    note: 'Seven neighbours: a frame of fixed size.'
  - piece: A block of 4 free seats side by side
    note: 'Four neighbours: a frame of fixed size.'
  - piece: The most songs in a row that fit into an hour
    note: The hour is the rule. How many songs that makes is the question.
  - piece: The longest piece of a text without a repeated letter
    note: Its length is the question. The rule says when it is too long.
  - piece: Two numbers from anywhere with the total 50
    note: The two need not be neighbours. A dictionary or two pointers can find them.
  reference_answer: First ask whether the candidates are stretches of neighbours. Then ask whether their length is
    given.
  difficulty: 2
- key: shrink-until-valid-connect-1-reason
  concept: shrink-until-valid
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Program A asks whether any name comes twice in a list. Program B looks for the longest stretch in which
    no name comes twice. Both keep a set of names. What does B have to do that A does not?
  options:
  - text: Take names out of the set again
    correct: true
  - text: Look a name up before it is stored
    note: Both programs do that. Otherwise each name would find itself.
  - text: Sort the names before the walk
    note: Sorting would destroy the neighbours that B asks about.
  reference_answer: In A, a name that was seen stays important for ever. In B, only the names inside the window matter,
    so the set has to follow the window.
  difficulty: 3
- key: sliding-window-distinguish-1
  concept: sliding-window
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'A sliding window that only moves forward needs this of its rule: if a stretch keeps it, every shorter piece of
    the stretch keeps it too. All numbers in these lists are above 0. Which rules have this property?'
  groups:
    Has it:
    - At most 9 kg together
    - No letter comes twice
    - At most 2 different kinds
    Does not have it:
    - At least 9 kg together
    - An average of at least 5 minutes
  replies:
  - piece: At most 9 kg together
    note: Taking items away only lowers the total.
  - piece: No letter comes twice
    note: A piece of a stretch cannot gain a second copy.
  - piece: At most 2 different kinds
    note: A piece holds no kind that the stretch lacks.
  - piece: At least 9 kg together
    note: A shorter piece weighs less and may fall below 9.
  - piece: An average of at least 5 minutes
    note: The piece 1 has an average of 1, although 1, 9 has 5.
  reference_answer: Test a rule by cutting an item off a stretch that keeps it. If that can break the rule, the window cannot
    tell when to shrink.
  difficulty: 3
- key: shrink-until-valid-distinguish-1
  concept: shrink-until-valid
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A pack may weigh 9 kg. Things of 3, 2, 4 and 8 kg come in, in this order. When the pack is too heavy, the oldest
    things go out. One program uses `while total > 9`, another uses `if total > 9`. Look at both packs at the very end.
  text: 'With `while`, the pack holds {{1}} thing of {{8}} kg in all.

    With `if`, it holds {{3}} things of {{14}} kg in all.'
  decoys:
  - '4'
  - '12'
  replies:
  - piece: '4'
    gap: 3
    note: '`if` does run when the 8 comes in, so the 3 goes out.'
  - piece: '12'
    gap: 4
    note: 'The 3 goes out and 2, 4 and 8 stay: 14 kg.'
  reference_answer: The 8 pushes out three things. A `while` goes on until the rule holds. An `if` takes out one and leaves
    a pack that is still too heavy.
  difficulty: 3
- key: window-cost-argument-distinguish-1
  concept: window-cost-argument
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each program looks for the longest stretch that keeps a rule in a list of n items. How does its time grow in the
    worst case?
  groups:
    Like n:
    - Keep a total; the start only moves forward
    - Jump the start with a table of last places
    Like n²:
    - Add up the whole window again at each test
    - After a break, read again from start + 1
  replies:
  - piece: Keep a total; the start only moves forward
    note: Each item goes in once and out at most once.
  - piece: Jump the start with a table of last places
    note: The start never goes back, and each jump is one step.
  - piece: Add up the whole window again at each test
    note: Both ends still move forward, but one test can read up to n items.
  - piece: After a break, read again from start + 1
    note: The end goes back, so items are read many times.
  reference_answer: 'The argument needs two things: neither end goes back, and each test is cheap. Without one of them the
    work can grow like n².'
  difficulty: 3
---

## A window that grows and shrinks {#sliding-window}
<!-- locator: Idea 1 -->
<!-- concept: sliding-window -->
<!-- level: beginner -->

Things lie in a row along a path. You walk past them with a backpack that may weigh at most 9 kg. You want as many things as possible that lie **next to each other**, so you may not skip one.

You pack a thing of 4 kg and one of 3 kg. Then comes one of 5 kg. Together that is 12 kg, and the rule is broken. You take out the thing that you packed **first**, the 4. Now the pack weighs 8 kg, and you walk on.

So the pack always holds a piece of the path: its front end moves on with you, and its back end follows when it must.

What the parts stand for:

- the path is a **list**
- the pack is a **sliding window**, a stretch of neighbours
- the weight limit is the **rule** that the stretch has to keep

The clue in the question: "the **longest stretch in a row** that keeps a rule".

<!-- level: intermediate -->

The pack becomes two places: `start` is the oldest item in it, and `end` is the newest.

```python
def longest_load(weights, limit):
    start = total = best = 0
    for end in range(len(weights)):
        total += weights[end]
        while total > limit:
            total -= weights[start]
            start += 1
        best = max(best, end - start + 1)
    return best
```

For the weights 4, 3, 5, 2, 1 and the limit 9:

- 4 comes in: total 4, one thing
- 3 comes in: total 7, two things
- 5 comes in: total 12. The 4 goes out: 8, two things.
- 2 comes in: total 10. The 3 goes out: 7, two things.
- 1 comes in: total 8, three things. This is the best stretch.

Both ends are inside the window, so it holds `end - start + 1` items. With `end - start`, a single thing would count as none.

In the last lesson the size was given and the total was measured. Here the **rule** is given, and the size is measured.

<!-- level: advanced -->

The pattern needs one property of the rule: **if a stretch keeps it, every shorter piece of this stretch keeps it too**. "At most 9 kg" has it when no weight is negative. "No song twice" has it. "Exactly 9 kg" and "an average of at least 5" do not have it.

With this property, each `end` has one smallest `start` that is allowed, and this `start` never moves to the left when `end` moves to the right. So the code needs only one pass.

If one thing alone is heavier than the limit, the inner loop empties the pack. Then `start` is `end + 1`, and `end - start + 1` is 0. No special case is needed.

Compare two questions that sound alike. "The most neighbouring songs that fit into 60 minutes" is a window. "The most songs from this list that fit into 60 minutes" has no neighbours: sort by length and take the shortest first.


## Shrink until the rule holds {#shrink-until-valid}
<!-- locator: Idea 2 -->
<!-- concept: shrink-until-valid -->
<!-- level: beginner -->

Your pack may weigh 10 kg. It holds things of 1, 2 and 6 kg, packed in this order. Now you add a heavy one of 7 kg. The pack weighs 16 kg.

You take out the oldest thing, the 1. That leaves 15 kg, still too much. You take out the 2: 13 kg. You take out the 6: 7 kg. Now the rule holds again, and only now do you count what is in the pack.

One new thing can push out **several** old ones. So after each thing that you take out, you ask again whether the rule holds.

The work for each new thing has a fixed order:

- pack it
- take out old things **until** the rule holds
- count

What it stands for: "until the rule holds" is a loop inside the loop, and the count is the size of the window.

<!-- level: intermediate -->

The rule "no song twice" shrinks in the same way, with a set of what is inside:

```python
def longest_fresh(songs):
    inside = set()
    start = best = 0
    for end, song in enumerate(songs):
        while song in inside:
            inside.remove(songs[start])
            start += 1
        inside.add(song)
        best = max(best, end - start + 1)
    return best
```

For Moon, Rain, Fire, Rain, the second Rain breaks the rule:

- Moon goes out. Rain is still in the set.
- Rain goes out. The rule holds again.
- The new Rain comes in. The window is Fire, Rain.

Here the old songs leave **before** the new one comes in, because a set cannot hold Rain twice. With a total it is the other way round: add the weight, then look whether it is too much.

The typical slip is `if` in place of `while`. Then only Moon goes out, and the window holds Rain twice.

<!-- level: advanced -->

Why is it safe to give up a start for good? Say the stretch from `start` to `end` breaks the rule. Every longer stretch from the same `start` contains it, so it breaks the rule too. And no shorter stretch from this `start` beats one already counted. So `start` has nothing left to offer.

With negative numbers this fails. Take 5, 4, -3 and a limit of 6. The 4 makes the total 9, so the 5 goes out. But 5 + 4 - 3 = 6 keeps the rule, and this stretch of three is never found.

An `if` in place of the `while` is not always visible in the result. For a total and a longest *length*, the number still comes out right, because the window grows only while the rule holds. But its content may break the rule, so do not read anything else from it.

For "no song twice" there is a shortcut: store the last place of each song and jump with `start = max(start, last[song] + 1)`. The `max` is needed, as an old place may lie in front of the window.


## Two loops, but linear {#window-cost-argument}
<!-- locator: Idea 3 -->
<!-- concept: window-cost-argument -->
<!-- level: beginner -->

A heavy thing can force you to empty the whole pack. That sounds like a lot of work, and it could happen more than once.

But count the work over the whole path, not for one moment. Say there are 50 things.

- Each thing goes **into** the pack once. That makes 50 moves.
- Each thing comes **out** at most once, because you never walk back to pick it up again. That makes at most 50 moves.

So the whole walk takes at most 100 moves. If you throw out 30 things at once, that is only possible because you packed 30 things before, and they are gone for the rest of the way.

What it stands for: the pack has two ends, and each end walks along the list **once**. A loop inside a loop does not always mean "everything with everything".

<!-- level: intermediate -->

The pack was counted thing by thing. In the code, count what `start` does. It begins at 0, only `start += 1` changes it, and it never passes `end`. So the inner `while` runs at most n times **in the whole call**, not n times for each `end`.

For the weights 1, 1, 1, 1, 4 and the limit 4:

- the first four rounds: one thing in, nothing out
- the last round: the 4 comes in, the total is 8, and four things go out

That is 5 moves in and 4 out: 9 moves, less than 2 × 5 = 10. The last round was expensive, but the four before it were cheap.

So the time is O(n). For 1,000 things the two ends make at most 2,000 moves. Testing all stretches would mean 1,000 × 1,001 / 2 = 500,500 of them.

The argument has two conditions: `start` never goes back, and each test is cheap. With `while sum(weights[start:end + 1]) > limit`, each test adds up the window again.

<!-- level: advanced -->

This way of counting is called **amortised analysis**: a single step may cost O(n), but n steps together cost O(n), so the average over the call is O(1) for each step. It is a guarantee for every input, not a statement about luck.

With a set, `in`, `add` and `remove` take O(1) on average, so `longest_fresh` runs in O(n) expected time. If many values fall into the same slot of the hash table, one operation can take O(n).

The extra memory is O(1) for a total. For the set it is O(m), where m is the largest number of different items in one window.

Resetting `end` breaks the argument. A version that jumps back to `start + 1` after each failure reads items again and can take O(n²).

**Where the picture breaks down:** from a real backpack you can take the heaviest thing first. This window can only lose its oldest item, because it must stay a stretch of neighbours. If any item may go, you have another problem.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, on amortised analysis and two pointers.
- [Time complexity](https://docs.python.org/3/builtins/time-complexity.html) of Python's lists, sets and dictionaries.
- On LeetCode: Longest Substring Without Repeating Characters.
