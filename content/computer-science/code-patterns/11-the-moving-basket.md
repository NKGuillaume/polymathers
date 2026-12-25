---
slug: the-moving-basket
title: The moving basket
objectives:
- Keep the counts of a window right while both ends move
- Track with one number whether all needs are met
- Find the shortest window that contains everything on a list
concepts:
- window-frequency-map
- needs-met-counter
- shortest-valid-window
exercises:
- key: window-frequency-map-do-1-recognise
  concept: window-frequency-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: A camera counts the cars that are on a bridge. A sign must show at any time how many red, blue and grey
    cars are on it. A red car leaves the bridge. What has to be done?
  options:
  - text: Lower the number for red by one
    correct: true
  - text: Wipe out the line for red
    note: Other red cars may still be on the bridge.
  - text: Count all cars on the bridge again
    note: That is right, but slow. Which numbers can have changed when one red car leaves?
  reference_answer: Each car that comes or goes changes one number by one. The other numbers stay as they are.
  difficulty: 1
- key: window-frequency-map-do-2-reason
  concept: window-frequency-map
  kind: check
  dimension: application
  format: blanks
  prompt: 'Parts lie on a belt: nut, bolt, nut, ring, ring. A basket holds three parts in a row. A dictionary counts
    the parts in it, and an entry that falls to 0 is deleted. Finish the trace.'
  text: |-
    The basket holds nut, bolt, nut. The dictionary has {{2}} entries.
    A ring comes in, and the first nut goes out. One nut is left. The dictionary has {{3}} entries.
    The next ring comes in, and the {{bolt}} goes out.
    Its count falls to {{0}}, so its entry is deleted.
  decoys:
  - nut
  - '4'
  - '1'
  replies:
  - piece: nut
    gap: 3
    note: The first nut has gone already. Which part is the oldest in the basket now?
  - piece: '4'
    gap: 2
    note: There are only three kinds of parts on this belt.
  - piece: '1'
    gap: 4
    note: That is the count before this part goes out.
  reference_answer: 'At the end the basket holds nut, ring, ring, and the dictionary is `{"nut": 1, "ring": 2}`.'
  difficulty: 2
- key: window-frequency-map-do-3-rebuild
  concept: window-frequency-map
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the length of the longest stretch with at most `kinds` different kinds of parts. `kinds` is at least 1.

    Example: `longest_mix(["nut", "bolt", "nut", "ring"], 2)` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def longest_mix(parts, kinds):
        counts, start, best = {}, 0, 0
  - |2-
        for end, part in enumerate(parts):
            counts[part] = counts.get(part, 0) + 1
  - |2-
            while len(counts) > kinds:
                old = parts[start]
                start += 1
  - |2-
                counts[old] -= 1
                if counts[old] == 0:
                    del counts[old]
  - '        best = max(best, end - start + 1)'
  - '    return best'
  decoys:
  - '            counts[old] -= 1'
  - '            del counts[old]'
  replies:
  - piece: '            counts[old] -= 1'
    note: An entry with the count 0 stays, so there always seem to be too many kinds. The loop runs past the end of
      the list, and `longest_mix(["nut", "bolt"], 1)` stops with an `IndexError`.
  - piece: '            del counts[old]'
    note: This forgets a kind although another part of it is still in the window. `longest_mix(["a", "a", "b", "b"],
      1)` returns `3`.
  reference_answer: The new part raises one count. While there are too many kinds, the oldest part lowers one count,
    and an entry with 0 disappears.
  difficulty: 3
- key: window-frequency-map-do-4-reason
  concept: window-frequency-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'The dictionary for a window is `{"nut": 0, "bolt": 2}`. A program uses `len(counts)` as the number of different
    kinds in the window. What does it get?'
  options:
  - text: It gets 1, because Python leaves out entries with the value 0
    note: '`len` counts the keys. It does not look at the values.'
  - text: It gets 2, and that is right, as two parts are in the window
    note: 2 is right as the number of parts. How many different kinds are there?
  - text: It gets 2, although only one kind is in the window
    correct: true
  reference_answer: Delete an entry when its count reaches 0. Then the number of entries is the number of kinds.
  difficulty: 2
- key: needs-met-counter-do-1-reason
  concept: needs-met-counter
  kind: check
  dimension: comprehension
  format: choice
  prompt: For a cake you need 3 eggs, 1 lemon and 2 pears. On the table lie 3 eggs, 1 lemon and 1 pear. Somebody brings
    another egg. For how many of the three ingredients do you have enough now?
  options:
  - text: For three of them, because one more thing has come
    note: Look at each line of the recipe. Are there two pears?
  - text: For two of them, as before
    correct: true
  - text: For one of them, because now there are too many eggs
    note: Four eggs are enough for a recipe with three.
  reference_answer: The line for the eggs was fulfilled before. A surplus egg changes nothing. Only a pear could fulfil
    another line.
  difficulty: 1
- key: needs-met-counter-do-2-reason
  concept: needs-met-counter
  kind: check
  dimension: application
  format: blanks
  prompt: A basket needs 2 nuts and 1 bolt. `met` counts the kinds of which there are enough. It starts at 0. The
    parts ring, nut, nut, nut, bolt fall in. Finish the trace.
  text: |-
    ring: it is not on the list. met is 0.
    nut: there is 1 nut. met is {{0}}.
    nut: there are 2 nuts. met is {{1}}.
    nut: there are 3 nuts. met {{does not change}}.
    bolt: there is 1 bolt. met is {{2}}, so everything is there.
  decoys:
  - rises by one
  - '4'
  replies:
  - piece: rises by one
    gap: 3
    note: The nuts were enough already. A line cannot be fulfilled twice.
  - piece: '4'
    gap: 4
    note: That is the number of nuts and bolts. `met` counts kinds, and there are only two on the list.
  reference_answer: '`met` rises when a count reaches its need exactly, and only then. The third nut is a surplus.'
  difficulty: 2
- key: needs-met-counter-do-3-rebuild
  concept: needs-met-counter
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Parts fall into a basket one after another. Return how many parts have fallen in when everything in `need` is there, or 0 if that never happens. `need` has at least one entry.

    Example: `parts_until_complete(["nut", "ring", "nut", "bolt", "nut"], {"nut": 2, "bolt": 1})` returns `4`.

    `need.get(part)` gives `None` for a part that is not on the list.
  code: true
  text: |-
    def parts_until_complete(parts, need):
        counts, met = {}, 0
        for place, part in enumerate(parts):
            counts[part] = counts.get(part, 0) + 1
            if {{counts[part] == need.get(part)}}:
                {{met += 1}}
            if met == {{len(need)}}:
                return place + 1
        return 0
  decoys:
  - counts[part] >= need.get(part, 0)
  - part in need
  - sum(need.values())
  replies:
  - piece: counts[part] >= need.get(part, 0)
    gap: 1
    note: 'The third nut is counted as a second fulfilled kind. `parts_until_complete(["nut", "nut", "nut", "bolt"],
      {"nut": 2, "bolt": 1})` returns `3`, and there is no bolt yet.'
  - piece: part in need
    gap: 1
    note: 'Every nut is counted, even the first one, which is not enough. `parts_until_complete(["nut", "nut", "bolt"],
      {"nut": 2, "bolt": 1})` returns `2`.'
  - piece: sum(need.values())
    gap: 3
    note: 'That is the number of needed parts, 3. But `met` counts kinds and never gets above 2. `parts_until_complete(["nut",
      "nut", "bolt"], {"nut": 2, "bolt": 1})` returns `0`.'
  reference_answer: '`met` counts fulfilled kinds, so it is compared with the number of kinds. It rises only at the
    moment when a count reaches its need.'
  difficulty: 3
- key: needs-met-counter-do-4-reason
  concept: needs-met-counter
  kind: check
  dimension: comprehension
  format: choice
  prompt: A basket needs 2 nuts and 1 bolt. It holds 3 nuts and 1 bolt, so `met` is 2. Now the oldest part goes out,
    and it is a nut. What happens to `met`?
  options:
  - text: It falls to 1, because a part from the list has gone
    note: How many nuts are left, and how many are needed?
  - text: It falls to 1, because the nuts now match the need exactly
    note: An exact match still fulfils the line. It would break with the next nut.
  - text: It stays at 2, because two nuts are enough
    correct: true
  reference_answer: On the way out, `met` falls only if the count was equal to the need before the part went out.
    Here it was 3, not 2.
  difficulty: 3
- key: shortest-valid-window-do-1-recognise
  concept: shortest-valid-window
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You cut a piece from a printed ribbon. It must show a star and a moon at least once. Your piece shows,
    from left to right: star, tree, star, moon. You want the shortest possible piece from this part of the ribbon.
    What do you do?'
  options:
  - text: Cut off the first star and the tree
    correct: true
  - text: Cut off the moon at the right end
    note: Then no moon is left on the piece.
  - text: Leave it, because a star and a moon are there
    note: The piece is good, but it can be shorter. Do you need everything at the left end?
  reference_answer: As long as the piece is still complete, the left end may move on. Star, moon is left, and there
    you must stop.
  difficulty: 1
- key: shortest-valid-window-do-2-reason
  concept: shortest-valid-window
  kind: check
  dimension: application
  format: blanks
  prompt: You look for the shortest stretch with at least one nut and one bolt. The belt holds nut, ring, bolt, nut
    at the places 0 to 3. While the window is complete, you note its length and let the oldest part go. Finish the
    trace.
  text: |-
    The window reaches place 2: nut, ring, bolt. It is complete, with a length of {{3}}.
    The oldest part goes. Now a {{nut}} is missing.
    The window reaches place 3: ring, bolt, nut. It is complete again.
    The ring goes. The window is still {{complete}}, with a length of {{2}}.
    The next part goes. Now a {{bolt}} is missing, and the belt ends.
  decoys:
  - '4'
  - ring
  - incomplete
  replies:
  - piece: '4'
    gap: 1
    note: That is the whole belt. The window has not reached the last nut yet.
  - piece: ring
    gap: 2
    note: A ring is not needed at all. Which part did the window begin with?
  - piece: incomplete
    gap: 3
    note: The ring is not on the list. Are a nut and a bolt still there?
  reference_answer: The first complete window was not the shortest. The best one is bolt, nut.
  difficulty: 2
- key: shortest-valid-window-do-3-rebuild
  concept: shortest-valid-window
  kind: check
  dimension: application
  format: order
  prompt: |-
    A hiker wants to walk at least `goal` km on neighbouring days. Return the smallest number of days that is enough, or 0 if all days together are not. All distances and the goal are above 0.

    Example: `fewest_days([4, 3, 2, 8, 1], 10)` returns `2`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def fewest_days(distances, goal):
        start = total = best = 0
  - |2-
        for end in range(len(distances)):
            total += distances[end]
  - '        while total >= goal:'
  - |2-
                days = end - start + 1
                if best == 0 or days < best:
                    best = days
  - |2-
                total -= distances[start]
                start += 1
  - '    return best'
  decoys:
  - '        while total > goal:'
  - '            best = end - start + 1'
  replies:
  - piece: '        while total > goal:'
    note: Exactly the goal is enough too. `fewest_days([2, 3], 5)` returns `0`, but 2 + 3 is 5.
  - piece: '            best = end - start + 1'
    note: This replaces a shorter stretch by a later, longer one. `fewest_days([9, 1, 1, 1], 3)` returns `3`, but
      the first day alone is enough.
  - piece: |2-
                  total -= distances[start]
                  start += 1
    before: |2-
                  days = end - start + 1
                  if best == 0 or days < best:
                      best = days
    note: The oldest day is dropped before you measure, so each length is one too small. `fewest_days([5], 5)` returns
      `0`.
  reference_answer: 'While the total is enough, the window is a possible answer: note its length, then drop the oldest
    day and test again.'
  difficulty: 3
- key: shortest-valid-window-do-4-rebuild
  concept: shortest-valid-window
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the length of the shortest stretch that holds everything in `need`, or 0 if there is none. `need` has at least one entry.

    Example: `shortest_box(["nut", "ring", "bolt", "nut"], {"nut": 1, "bolt": 1})` returns `2`.
  code: true
  text: |-
    def shortest_box(parts, need):
        counts, met, start, best = {}, 0, 0, 0
        for end, part in enumerate(parts):
            counts[part] = counts.get(part, 0) + 1
            if counts[part] == need.get(part):
                met += 1
            while {{met == len(need)}}:
                if best == 0 or end - start + 1 < best:
                    best = end - start + 1
                old = parts[start]
                if {{counts[old] == need.get(old)}}:
                    met -= 1
                {{counts[old] -= 1}}
                start += 1
        return best
  decoys:
  - met < len(need)
  - old in need
  - counts[part] -= 1
  replies:
  - piece: met < len(need)
    gap: 1
    note: 'This is the rule for "too long, so shrink". Here the window shrinks while it is complete. `shortest_box(["nut"],
      {"nut": 1})` returns `0`.'
  - piece: old in need
    gap: 2
    note: 'A surplus nut may go out, and still enough nuts are left. `shortest_box(["nut", "nut", "bolt"], {"nut":
      1, "bolt": 1})` returns `3`, but nut, bolt is a shorter stretch.'
  - piece: counts[part] -= 1
    gap: 3
    note: 'The oldest part leaves the window, but the count of the newest goes down. In the end the window runs out
      of the list, and `shortest_box(["nut", "nut", "bolt"], {"nut": 1, "bolt": 1})` stops with an `IndexError`.'
  reference_answer: The window shrinks while it is complete. If a count is exactly the need before the part goes out,
    this kind will be missing afterwards.
  difficulty: 4
- key: shortest-valid-window-do-5-reason
  concept: shortest-valid-window
  kind: check
  dimension: comprehension
  format: choice
  prompt: For the longest stretch that keeps a limit, you measure the window after the inner loop. For the shortest
    stretch that is complete, you measure inside the inner loop. Why is that?
  options:
  - text: The inner loop runs more often for the shortest stretch
    note: How often it runs does not say where the window is a possible answer.
  - text: The complete windows are inside the loop, before it ends
    correct: true
  - text: The shortest stretch has to be measured after each new part
    note: After many new parts, the window is not complete, and nothing is measured.
  reference_answer: Measure where the window is a possible answer. A loop "while too heavy" ends with a good window.
    A loop "while complete" ends with an incomplete one.
  difficulty: 3
- key: window-frequency-map-recall-1-reason
  concept: window-frequency-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A dictionary counts the items in a window. The oldest item leaves the window. What happens to its count?
  options:
  - text: It stays, because only new items change the counts
    note: Then the dictionary would count items that have left the window.
  - text: It goes down by one, and at 0 the entry is deleted
    correct: true
  - text: Its entry is deleted at once, whatever the count is
    note: More items of this kind may still be in the window.
  reference_answer: Each move changes one count by one. So the dictionary always describes the window as it is now.
  difficulty: 1
- key: window-frequency-map-recall-2-recognise
  concept: window-frequency-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: For which rule about a window is a plain set of its items NOT enough?
  options:
  - text: No item may come more than twice
    correct: true
  - text: No item may come more than once
    note: If the new item is in the set, the rule would be broken. That is all you need.
  - text: The item "x" may not come at all
    note: You do not even need a set for that. Look at each new item.
  reference_answer: A set does not know how often an item is there. For "at most twice" you need counts.
  difficulty: 2
- key: window-frequency-map-solve-1-transfer
  concept: window-frequency-map
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Names are read out, one after another. Return the length of the longest stretch in which nobody is named more than `most` times. `most` is at least 1.

    Example: `longest_fair(["Ana", "Ben", "Ana", "Ana", "Cy"], 2)` returns `4`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - 1 + counts.get(name, 0)
    - 'counts.get(name, 0) + 1 '
  - - most < counts[name]
    - counts[name] >= most + 1
    - counts.get(name) > most
    - counts.get(name, 0) > most
  - []
  text: |-
    def longest_fair(names, most):
        counts, start, best = {}, 0, 0
        for end, name in enumerate(names):
            counts[name] = {{counts.get(name, 0) + 1}}
            while {{counts[name] > most}}:
                counts[{{names[start]}}] -= 1
                start += 1
            best = max(best, end - start + 1)
        return best
  decoys:
  - len(counts) > most
  - counts[name] >= most
  - name
  replies:
  - piece: len(counts) > most
    gap: 2
    note: 'This limits the number of different names, not how often each one comes. No entry is ever deleted, so the
      loop goes on to a name that was not counted yet: `longest_fair(["Ana", "Ben", "Cy"], 1)` stops with a `KeyError`.'
  - piece: counts[name] >= most
    gap: 2
    note: Being named exactly `most` times is allowed. `longest_fair(["Ana", "Ben"], 1)` returns `0`.
  - piece: name
    gap: 3
    note: The count of the newest name goes down, but the oldest name leaves the window. `longest_fair(["Ana", "Ben",
      "Ben", "Cy"], 1)` returns `3`, with Ben in it twice.
  reference_answer: Only the name that has just come in can break the rule. So one count is tested, and the oldest
    names go out until it is low enough.
  difficulty: 3
- key: window-frequency-map-solve-2-rebuild
  concept: window-frequency-map
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the greatest number of different kinds among `size` neighbouring parts. The
    size is never larger than the list. `most_kinds(["nut", "bolt", "ring"], 2)` should return `2`, but returns `3`.
    Find the line to fix.
  code: true
  lines:
  - 'def most_kinds(parts, size):'
  - '    counts, best = {}, 0'
  - '    for end, part in enumerate(parts):'
  - '        counts[part] = counts.get(part, 0) + 1'
  - '        if end >= size:'
  - '            counts[parts[end - size]] -= 1'
  - '        best = max(best, len(counts))'
  - '    return best'
  wrong: 6
  fix: '        best = max(best, sum(count > 0 for count in counts.values()))'
  decoys:
  - '        best = max(best, sum(counts.values()))'
  - '        best = max(best, max(counts.values()))'
  replies:
  - piece: '        best = max(best, sum(counts.values()))'
    note: This adds up how many parts there are, whatever their kind. `most_kinds(["nut", "nut"], 2)` returns `2`.
  - piece: '        best = max(best, max(counts.values()))'
    note: This is the largest count of one kind. `most_kinds(["nut", "bolt"], 2)` returns `1`, but there are two kinds.
  reference_answer: A part that has left the window keeps an entry with 0, and `len` counts it. Either count only
    values above 0, or delete the entry.
  difficulty: 3
- key: window-frequency-map-solve-3-reason
  concept: window-frequency-map
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A window holds 3 nuts, 1 bolt and 2 rings. The window moves one place: a nut comes in, and the bolt goes
    out. How many different kinds of parts are in the window now?'
  answer: 2
  tolerance: 0
  unit: kinds
  reference_answer: The counts are 4 nuts, 0 bolts and 2 rings. Nuts and rings are left.
  difficulty: 2
- key: needs-met-counter-recall-1-rebuild
  concept: needs-met-counter
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A part has just come into a window, and its count was raised by one. `met` is the number of kinds of which
    there are enough. With which test does `met` go up?
  options:
  - text: '`counts[part] >= need[part]`'
    note: Then a surplus part would raise `met` again.
  - text: '`counts[part] == 1`'
    note: That is right only for kinds of which one is needed.
  - text: '`counts[part] == need[part]`'
    correct: true
  reference_answer: A count goes up by one each time, so it is equal to the need exactly once on its way up. That
    is the moment when the kind is fulfilled.
  difficulty: 1
- key: needs-met-counter-recall-2-reason
  concept: needs-met-counter
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A window must contain everything on a list of 200 kinds. What do you save if you keep one number with the
    fulfilled kinds?
  options:
  - text: The comparison of all 200 kinds after each move
    correct: true
  - text: The dictionary with the counts of the window
    note: It is still needed. How else would you know that a need has just been reached?
  - text: The moves of the left end of the window
    note: Both ends move as before. Only the test gets cheaper.
  reference_answer: Each move changes the count of one kind, so only this kind can change the number. The test is
    then one comparison of two numbers.
  difficulty: 2
- key: needs-met-counter-solve-1-rebuild
  concept: needs-met-counter
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'A basket holds some parts, and the parts in `leaving` go out one by one. `need` says how many of each kind
    are needed. The function should return for how many kinds there are still enough at the end. `still_met(["nut",
    "nut", "ring"], ["nut", "nut"], {"nut": 2, "ring": 1})` should return `1`, but returns `0`. Find the line to fix.'
  code: true
  lines:
  - 'def still_met(basket, leaving, need):'
  - '    counts = {part: basket.count(part) for part in need}'
  - '    met = sum(counts[part] >= need[part] for part in need)'
  - '    for part in leaving:'
  - '        counts[part] -= 1'
  - '        if counts[part] < need[part]:'
  - '            met -= 1'
  - '    return met'
  wrong: 5
  fix: '        if counts[part] == need[part] - 1:'
  decoys:
  - '        if counts[part] == need[part]:'
  - '        if counts[part] == 0:'
  replies:
  - piece: '        if counts[part] == need[part]:'
    note: 'After the subtraction, a count equal to the need is still enough. `still_met(["nut", "nut"], ["nut"], {"nut":
      1})` returns `0`, but one nut is left.'
  - piece: '        if counts[part] == 0:'
    note: 'A kind can be missing before its count is 0. `still_met(["nut", "nut"], ["nut"], {"nut": 2})` returns `1`,
      but two nuts are needed and one is left.'
  reference_answer: The first nut that goes out breaks the need for nuts. The second one goes out of a kind that is
    missing already, so it must not lower `met` again.
  difficulty: 4
- key: needs-met-counter-solve-2-transfer
  concept: needs-met-counter
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    People give money to projects. `gifts` lists the project and the amount of each gift, and `goals` says how much each project needs. All amounts and goals are above 0. After each gift, return how many projects have reached their goal.

    Example: `goals_reached([("park", 3), ("pool", 4), ("park", 9)], {"park": 5, "pool": 4})` returns `[0, 1, 2]`.

    Type the missing parts. An amount can jump over a goal, so compare the sum before the gift with the sum after it.
  code: true
  typed: true
  accept:
  - - amount + before
    - raised.get(project, 0) + amount
    - amount + raised.get(project, 0)
  - - raised[project] - amount
  - - before + amount
    - amount + before
    - raised.get(project)
  text: |-
    def goals_reached(gifts, goals):
        raised, reached, result = {}, 0, []
        for project, amount in gifts:
            before = raised.get(project, 0)
            raised[project] = {{before + amount}}
            if {{before}} < goals[project] <= {{raised[project]}}:
                reached += 1
            result.append(reached)
        return result
  decoys:
  - amount
  - '0'
  replies:
  - piece: amount
    gap: 1
    note: 'This forgets the earlier gifts. `goals_reached([("park", 3), ("park", 3)], {"park": 5})` returns `[0, 0]`,
      but the two gifts make 6.'
  - piece: '0'
    gap: 2
    note: 'Then the goal is counted again with every further gift. `goals_reached([("park", 5), ("park", 1)], {"park":
      5})` returns `[1, 2]`.'
  reference_answer: A goal is reached when the sum was below it before the gift and is not below it afterwards. That
    happens once for each project.
  difficulty: 4
- key: needs-met-counter-solve-3-reason
  concept: needs-met-counter
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A word needs the letters a (twice), b (once) and c (once). A window of a text holds the letters a, c, a,
    d, a, a. For how many of the three letters does the window hold enough?
  answer: 2
  tolerance: 0
  unit: letters
  reference_answer: There are four a, one c and no b. So a and c are fulfilled. The two surplus a do not count again,
    and d is not needed.
  difficulty: 2
- key: shortest-valid-window-recall-1-rebuild
  concept: shortest-valid-window
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for the shortest window that contains everything on a list. When does its left end move on?
  options:
  - text: As long as the window is not complete yet
    note: Then it would lose even more. Which end has to move to find the missing things?
  - text: Only when the window is longer than the best one
    note: A shorter window than the best can only be found by moving on while it is complete.
  - text: As long as the window is still complete
    correct: true
  reference_answer: The right end moves until everything is there. Then the left end moves while everything is still
    there, and each length on the way is a possible answer.
  difficulty: 1
- key: shortest-valid-window-recall-2-reason
  concept: shortest-valid-window
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You search a list from left to right for the shortest stretch with everything you need. The first complete
    window has 9 items. Why is 9 not the answer yet?
  options:
  - text: The first complete window always has one item too many in it
    note: It can be the shortest one. You just do not know it yet.
  - text: There may be surplus items at its left end, or a shorter stretch later
    correct: true
  - text: A complete window counts only when the whole list has been read once
    note: It counts at once, and its length is noted. What can still beat it?
  reference_answer: The window grew until the last needed item came. Nothing was done about its left end so far, and
    the rest of the list has not been read.
  difficulty: 2
- key: shortest-valid-window-solve-1-transfer
  concept: shortest-valid-window
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A street is a list of shops. Return the length of the shortest part of the street that has every kind of shop that exists in this street.

    Example: `shortest_walk(["bank", "cafe", "cafe", "bakery", "bank"])` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - len(counts) >= kinds
    - kinds == len(counts)
    - kinds <= len(counts)
    - not len(counts) < kinds
  - - min(end - start + 1, best)
    - min(best, end + 1 - start)
    - min(best, 1 + end - start)
    - min(end + 1 - start, best)
    - min(best, end - (start - 1))
  - - counts[old] < 1
    - counts[old] <= 0
    - not counts[old]
    - 0 == counts[old]
  text: |-
    def shortest_walk(shops):
        kinds = len(set(shops))
        counts, start, best = {}, 0, len(shops)
        for end, shop in enumerate(shops):
            counts[shop] = counts.get(shop, 0) + 1
            while {{len(counts) == kinds}}:
                best = {{min(best, end - start + 1)}}
                old = shops[start]
                counts[old] -= 1
                if {{counts[old] == 0}}:
                    del counts[old]
                start += 1
        return best
  decoys:
  - len(counts) < kinds
  - end - start + 1
  - counts[old] == 1
  replies:
  - piece: len(counts) < kinds
    gap: 1
    note: This shrinks the window while something is missing. `shortest_walk(["bank", "cafe"])` stops with a `KeyError`.
  - piece: end - start + 1
    gap: 2
    note: A later window that is longer replaces the best one. `shortest_walk(["bank", "cafe", "bakery", "bakery",
      "bank"])` returns `4`, but the first three shops are enough.
  - piece: counts[old] == 1
    gap: 3
    note: This keeps the entry of a kind that has just left the window for good, so the window always seems complete.
      `shortest_walk(["bank", "cafe"])` stops with an `IndexError`.
  reference_answer: One shop of each kind is needed, so the window is complete when it has as many entries as there
    are kinds. While it is complete, note the length and drop the oldest shop.
  difficulty: 4
- key: shortest-valid-window-solve-2-rebuild
  concept: shortest-valid-window
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the smallest number of neighbouring days with at least `goal` mm of rain together.
    The rain of all days is always enough. `fewest_wet_days([4, 0, 6, 5], 10)` should return `2`, but returns `0`.
    Find the line to fix.
  code: true
  lines:
  - 'def fewest_wet_days(rain, goal):'
  - '    start, total, best = 0, 0, 0'
  - '    for end in range(len(rain)):'
  - '        total += rain[end]'
  - '        while total >= goal:'
  - '            best = min(best, end - start + 1)'
  - '            total, start = total - rain[start], start + 1'
  - '    return best'
  wrong: 1
  fix: '    start, total, best = 0, 0, len(rain)'
  decoys:
  - '    start, total, best = 0, 0, 1'
  - '    start, total, best = 0, 0, rain[0]'
  replies:
  - piece: '    start, total, best = 0, 0, 1'
    note: No stretch is shorter than one day, so nothing can beat this start. `fewest_wet_days([2, 3], 5)` returns
      `1`.
  - piece: '    start, total, best = 0, 0, rain[0]'
    note: This compares an amount of rain with a number of days. `fewest_wet_days([1, 4, 5], 9)` returns `1`, but
      one day alone never has 9 mm.
  reference_answer: With `min`, the start value must not be smaller than a real answer. The whole list always works
    here, so its length is a safe start.
  difficulty: 3
- key: shortest-valid-window-solve-3-reason
  concept: shortest-valid-window
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Parts lie on a belt in this order: nut, ring, bolt, nut, nut, ring. You need 2 nuts and 1 bolt from one
    stretch of neighbours. How many parts does the shortest such stretch have?'
  answer: 3
  tolerance: 0
  unit: parts
  reference_answer: 'The first complete stretch is nut, ring, bolt, nut with 4 parts. Then the first two parts can
    go once the next nut is there: bolt, nut, nut.'
  difficulty: 3
- key: shortest-valid-window-connect-1-recognise
  concept: shortest-valid-window
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: A window grows on the right. When do you drop items on its left?
  groups:
    While the window breaks the rule:
    - The longest stretch with at most 3 mistakes
    - The most songs in a row that fit into an hour
    While the window keeps the rule:
    - The shortest text part with all vowels
    - The fewest days in a row with 100 km together
  replies:
  - piece: The longest stretch with at most 3 mistakes
    note: A good window should get longer. Only a fourth mistake forces you to drop something.
  - piece: The most songs in a row that fit into an hour
    note: While the songs fit, you want even more of them.
  - piece: The shortest text part with all vowels
    note: Once all vowels are there, you try to make it shorter.
  - piece: The fewest days in a row with 100 km together
    note: Once 100 km are reached, you try with fewer days.
  reference_answer: For the longest stretch, shrink only when you must. For the shortest one, shrink as long as you
    may.
  difficulty: 2
- key: window-frequency-map-connect-1-reason
  concept: window-frequency-map
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: To see whether two words use the same letters, you count each word once. Now you look for a stretch of a
    long text that uses the same letters as a word of 5 letters. What is new?
  options:
  - text: The letters of the text must be sorted before
    note: Then you would no longer know which letters are neighbours.
  - text: Two dictionaries of counts are not enough
    note: One for the word and one for the window are enough. What happens to the second one?
  - text: The counts must follow a window that moves
    correct: true
  reference_answer: A frame of 5 letters slides over the text. Each move raises one count and lowers one, and then
    the counts are compared with those of the word.
  difficulty: 3
- key: window-frequency-map-distinguish-1
  concept: window-frequency-map
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: 'A window holds three parts in a row from: nut, bolt, nut, ring. A program keeps a set, not a dictionary. When the
    window moves, it adds the new part to the set and then removes the part that left. How many kinds does the set report
    after the one move?'
  answer: 2
  tolerance: 0
  unit: kinds
  reference_answer: The set holds nut and bolt, gains ring and then loses nut, so it reports 2. The window bolt, nut, ring
    has 3 kinds. Only a count knows that a second nut is still there.
  difficulty: 3
- key: needs-met-counter-distinguish-1
  concept: needs-met-counter
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A basket needs 2 nuts and 1 bolt. A program raises `met` when a part arrives and `counts[part] >= need[part]`. The
    basket is called complete when `met` is 2. For which parts, arriving in this order, is it wrong?
  options:
  - text: nut, bolt, nut
    note: Each kind is raised once, and the basket really is complete.
  - text: nut, nut, nut
    correct: true
  - text: bolt, nut
    note: Only the bolt raises `met`. With `met` at 1 the basket is rightly incomplete.
  reference_answer: The second and the third nut both raise `met`, which reaches 2 with no bolt. With `==` a kind is counted
    only at the moment it becomes enough.
  difficulty: 3
- key: shortest-valid-window-distinguish-1
  concept: shortest-valid-window
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: 'Parts arrive: bolt, ring, ring, nut. You need one nut and one bolt. A colleague''s program drops old parts while
    the window is complete, and measures the window only after that inner loop, if it has dropped anything. Which length does
    it report?'
  answer: 3
  tolerance: 0
  unit: parts
  reference_answer: 'The window is complete at the nut, with 4 parts. The loop drops the bolt and stops, and only then is
    the window measured: ring, ring, nut, which has 3 parts and no bolt. The right answer is 4. Measure inside the loop, where
    the window is still complete.'
  difficulty: 3
---

## Counts inside a window {#window-frequency-map}
<!-- locator: Idea 1 -->
<!-- concept: window-frequency-map -->
<!-- level: beginner -->

Parts roll past on a belt in a workshop: nuts, bolts and rings. A basket moves along the belt. New parts fall in at the front, and the oldest parts fall out at the back.

Beside the basket hangs a small board with one line for each kind of part. It says how many of that kind are in the basket **now**.

- A nut falls in: raise the number beside "nut" by one.
- A bolt falls out: lower the number beside "bolt" by one.
- A number reaches 0: wipe the line away.

So you never have to turn the basket out and count again.

What the parts stand for:

- the belt is a **list**
- the basket is a **window**
- the board is a **dictionary** with counts

The clue in the question: a stretch in a row, and a rule about **how many of each kind** it holds.

<!-- level: intermediate -->

The board follows the window with three small steps. Say the window may hold at most `kinds` different kinds:

```python
def longest_mix(parts, kinds):
    counts, start, best = {}, 0, 0
    for end, part in enumerate(parts):
        counts[part] = counts.get(part, 0) + 1
        while len(counts) > kinds:
            old = parts[start]
            start += 1
            counts[old] -= 1
            if counts[old] == 0:
                del counts[old]
        best = max(best, end - start + 1)
    return best
```

For nut, bolt, nut, ring and `kinds` 2:

- After three parts, `counts` is `{"nut": 2, "bolt": 1}`. Three parts, two kinds.
- The ring comes in: three kinds. A nut goes out: `nut` is 1, still three kinds.
- The bolt goes out: `bolt` is 0, and its entry is deleted. Two kinds: nut and ring.

Without `del`, the entry `"bolt": 0` would stay, and `len(counts)` would still say 3.

<!-- level: advanced -->

A set knows only "inside" or "not inside". That is enough while each value may be in the window once. As soon as a value can be there twice, a set cannot tell whether a copy is left after one of them has gone. A dictionary of counts can.

This is always true between two rounds: `counts[x]` is the number of times x stands from `start` to `end`. Both ends change only one entry, so an update takes O(1) on average.

The whole pass takes O(n) expected time. The memory is O(k), where k is the largest number of entries at one time. In `longest_mix`, that is at most `kinds + 1`.

`collections.Counter` counts missing keys as 0, but it also keeps entries that have fallen to 0. `len` counts them too. Either delete them, or keep the number of kinds in a variable of its own.

A rule such as "at most two of each" needs no `len`. Only the part that has just come in can break it, so testing its count is enough.


## Ticks on the shopping list {#needs-met-counter}
<!-- locator: Idea 2 -->
<!-- concept: needs-met-counter -->
<!-- level: beginner -->

Now the basket gets a shopping list: 2 nuts and 1 bolt. You want to know at any moment whether everything on the list is in the basket. Surplus parts do no harm.

You could compare the whole board with the whole list after each part. It is easier to put a **tick** beside a line as soon as it is fulfilled, and to count only the ticks.

- The first nut falls in. The line says 2 nuts, so there is no tick yet.
- The second nut falls in. Now the line is fulfilled: one tick.
- A third nut falls in. The tick is there already. You do not put a second one.
- A bolt falls in: the second tick. Two lines, two ticks. The list is complete.

What it stands for: the ticks are **one number**. It changes only at the moment when a count *reaches* what is needed, or falls below it.

<!-- level: intermediate -->

The number of ticks is called `met` here. `need` is the shopping list, for example `{"nut": 2, "bolt": 1}`.

A part comes in:

```python
counts[part] = counts.get(part, 0) + 1
if counts[part] == need.get(part):
    met += 1
```

A part goes out:

```python
if counts[old] == need.get(old):
    met -= 1
counts[old] -= 1
```

The window is complete when `met == len(need)`. `need.get(part)` gives `None` for a part that is not on the list, and no count is equal to `None`.

The test is `==` and not `>=`. For nut, nut, nut:

- count 1: not enough
- count 2: equal, so `met` rises to 1
- count 3: more than enough, but not equal. `met` stays at 1.

With `>=`, the third nut would give a second tick, and the list would look complete without a bolt.

On the way out, test **before** you subtract. If the count is exactly the need, this part is the one that will be missing.

<!-- level: advanced -->

What stays true: `met` is the number of kinds x with `counts[x] >= need[x]`. A count moves by 1 each time, so it cannot jump over the need. It crosses the border exactly when it becomes equal on the way in, or when it leaves equality on the way out. If amounts could jump, for example donations of 30 dollars, `==` would miss the border. Then compare the value before with the value after.

What it saves: comparing all lines after each step takes O(k) for a list with k kinds, so O(n × k) together. With `met`, each step takes O(1) on average, and the pass takes O(n + k), with k for building the list.

For the 26 letters of the English alphabet, k is a small constant, and both ways are linear in n. The counter pays off when the list is long.

A common variant counts single parts and not lines: `missing` starts at the total number of needed parts and falls while a part is still needed. Both are right. Do not mix them: `met == sum(need.values())` compares lines with parts.


## The shortest window that works {#shortest-valid-window}
<!-- locator: Idea 3 -->
<!-- concept: shortest-valid-window -->
<!-- level: beginner -->

The basket is complete: everything on the shopping list is in it. But perhaps it is longer than it has to be. You want the **shortest** piece of the belt that contains the whole list.

At the back of the basket lies a ring. No line asks for a ring. So you let it fall out: the basket is shorter and still complete. Next comes a nut, and you have one more than you need. It may fall out too.

Before each part falls out, you write down the length if it is the shortest so far. As soon as a needed part has fallen out, the basket is incomplete. You move the front end on until everything is there again.

So the two ends take turns:

- the front end moves until the basket is **complete**
- the back end moves **as long as** it is complete

What it stands for: here the window shrinks because it is good, not because it is bad.

<!-- level: intermediate -->

The basket is measured inside the inner loop, because that is where the window is complete:

```python
def shortest_box(parts, need):
    counts, met, start, best = {}, 0, 0, 0
    for end, part in enumerate(parts):
        counts[part] = counts.get(part, 0) + 1
        if counts[part] == need.get(part):
            met += 1
        while met == len(need):
            if best == 0 or end - start + 1 < best:
                best = end - start + 1
            old = parts[start]
            if counts[old] == need.get(old):
                met -= 1
            counts[old] -= 1
            start += 1
    return best
```

For nut, ring, bolt, nut and one nut and one bolt:

- end 2: complete, length 3. The nut goes out, and it is missing now.
- end 3: complete again, length 3. The ring goes out: still complete, length 2.
- The bolt goes out, and it is missing. The answer is 2.

If you measure after the inner loop, the window has just lost a needed part. The result 0 means that no stretch works.

<!-- level: advanced -->

The rule must have the opposite property of the last lesson: **if a stretch keeps it, every longer stretch around it keeps it too**. "Contains the whole list" has it, and so has "at least 10 km" when no distance is negative.

Why no short window is missed: for each `end`, the inner loop goes on to the largest `start` that still works. That is the shortest window with this `end`. For a later `end`, the best `start` is the same or further right. So nothing in front of `start` is needed again.

Each part comes in once and goes out at most once: O(n) moves, although the best length may be found early and never beaten.

To return the stretch itself, remember `start` and `end` with the best length. Copy the slice only once, at the end. Copying at each improvement can take O(n²) time.

**Where the picture breaks down:** in a real basket you could pick out the ring from the middle. The window can shorten only at its ends, so useless parts between two needed ones stay and count.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Counter](https://docs.python.org/3/library/collections.html#collections.Counter), in the Python documentation, on counts of zero and missing keys.
- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, on two pointers that only move forward.
- On LeetCode: Minimum Window Substring.
