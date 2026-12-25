---
slug: the-furthest-lamp
title: The furthest lamp
objectives:
- Find how far you can get in one pass
- Say why a greedy choice is safe
- Find an input that breaks a greedy rule
concepts:
- furthest-reach
- swap-argument
- greedy-counterexample
exercises:
- key: furthest-reach-do-1-reason
  concept: furthest-reach
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Posts are numbered from 0, and each has a lamp. A lamp with the number s lights the next s posts. You
    start at post 0, and you can walk to every lit post and switch on its lamp. The five lamps are 3, 0, 0, 0, 2.
    Which is the furthest post you can reach?'
  options:
  - text: Post 4
    note: Post 4 has a lamp with a 2 on it. But can you switch on a lamp that you cannot reach?
  - text: Post 3
    correct: true
  - text: Post 0
    note: The lamps on posts 1 to 3 add no light. Do you need them to walk on posts that are lit already?
  reference_answer: The lamp on post 0 lights posts 1, 2 and 3. No lamp on these adds light, so post 4 stays dark.
  difficulty: 1
- key: furthest-reach-do-2-reason
  concept: furthest-reach
  kind: check
  dimension: application
  format: blanks
  prompt: 'The posts 0 to 6 have the lamps 2, 3, 0, 2, 0, 0, 1. A lamp with the number s lights the next s posts.
    Write down the furthest lit post as you go.'
  text: |-
    Post 0 shows 2, so the light reaches post {{2}}
    Post 1 shows 3, so it reaches post {{4}}
    Post 2 shows 0, so nothing changes
    Post 3 shows 2, so it reaches post {{5}}
    Posts 4 and 5 show 0, so post 6 is {{dark}}
  decoys:
  - '3'
  - lit
  replies:
  - piece: '3'
    gap: 2
    note: Count from the post on which the lamp stands. It is post 1, and the lamp lights three more.
  - piece: lit
    gap: 4
    note: The light reaches post 5. Is post 6 inside that?
  reference_answer: Each lamp that you can reach may push the light further. No lamp here pushes it past post 5.
  difficulty: 1
- key: furthest-reach-do-3-rebuild
  concept: furthest-reach
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Each entry of `lamps` says how many posts that lamp lights ahead of its own post. There is at least one post. You start at post 0. Return the number of the furthest post you can reach.

    Example: `furthest_post([2, 1, 1, 0, 3])` returns `3`.
  code: true
  text: |-
    def furthest_post(lamps):
        lit = 0
        for post, shine in enumerate(lamps):
            if {{post > lit}}:
                break
            lit = {{max(lit, post + shine)}}
        return {{min(lit, len(lamps) - 1)}}
  decoys:
  - post >= lit
  - post + shine
  - lit
  replies:
  - piece: post >= lit
    gap: 1
    note: This stops on the last lit post, and its lamp is never switched on. `furthest_post([1, 0])` returns `0`.
  - piece: post + shine
    gap: 2
    note: A weak lamp now pulls the light back. `furthest_post([3, 0, 0, 0])` returns `1`.
  - piece: lit
    gap: 3
    note: The light may shine past the last post, where there is nothing to stand on. `furthest_post([5])` returns
      `5`.
  reference_answer: Stop at the first dark post. Until then, keep the largest number that a lamp has lit, and never
    go past the last post.
  difficulty: 2
- key: furthest-reach-do-4-reason
  concept: furthest-reach
  kind: check
  dimension: comprehension
  format: choice
  prompt: Why may the pass stop for good at the first post that is dark?
  options:
  - text: Because all lamps after it have small numbers
    note: They may show any number at all. Can you get to them?
  - text: Because the lamp on the post before it shows 0
    note: A post behind a 0 lamp can still be lit by an earlier, stronger lamp.
  - text: Because no later lamp can ever be switched on
    correct: true
  reference_answer: To reach a later lamp you would have to pass the dark post. All lamps before it were tried.
  difficulty: 2
- key: swap-argument-do-1-reason
  concept: swap-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A kayak takes one or two people, at most 150 kg together. The rule: the heaviest person who is waiting
    takes the lightest one along if the two fit, and otherwise paddles alone. The weights are 90, 60, 80 and 70.
    Who sits together?'
  options:
  - text: 90 with 60, and 80 with 70
    correct: true
  - text: 90 with 70, and 80 with 60
    note: Add up the first pair. Is that within the limit?
  - text: 90 alone, 80 with 60, and 70 alone
    note: Check the heaviest with the lightest. The limit says at most 150.
  reference_answer: 90 and 60 make 150, which is allowed. Then 80 takes 70, which also makes 150.
  difficulty: 1
- key: swap-argument-do-2-reason
  concept: swap-argument
  kind: check
  dimension: application
  format: blanks
  prompt: 'A kayak takes at most two people and 100 kg. The heaviest takes the lightest along if they fit. The weights
    are 40, 50, 60 and 90. Finish the trace.'
  text: |-
    90 and 40 are too much, so 90 paddles {{alone}}
    60 and 40 make {{100}} kg, so they {{share}} a kayak
    Left is the person with {{50}} kg
    Kayaks in all: {{3}}
  decoys:
  - '130'
  - '2'
  replies:
  - piece: '130'
    gap: 2
    note: The person with 90 kg has left already. Add the two who are compared now.
  - piece: '2'
    gap: 5
    note: Count the kayak of each step, also the last one with one person in it.
  reference_answer: Three kayaks, for the 90, for 60 with 40, and for the 50.
  difficulty: 2
- key: swap-argument-do-3-rebuild
  concept: swap-argument
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the smallest number of kayaks for the people in `weights`. A kayak takes one or two people, at most `limit` kg together. Nobody is heavier than the limit.

    Example: `fewest_kayaks([90, 60, 80, 70], 150)` returns `2`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def fewest_kayaks(weights, limit):
        ordered = sorted(weights)
        light, heavy, kayaks = 0, len(ordered) - 1, 0
  - '    while light <= heavy:'
  - |2-
            if ordered[light] + ordered[heavy] <= limit:
                light += 1
  - |2-
            heavy -= 1
            kayaks += 1
  - '    return kayaks'
  decoys:
  - '    while light < heavy:'
  - |2-
            if ordered[light] + ordered[heavy] < limit:
                light += 1
  replies:
  - piece: '    while light < heavy:'
    note: When one person is left, this loop has already stopped. `fewest_kayaks([60], 100)` returns `0`.
  - piece: |2-
              if ordered[light] + ordered[heavy] < limit:
                  light += 1
    note: A pair that fills the kayak exactly is turned away. `fewest_kayaks([60, 40], 100)` returns `2`.
  reference_answer: Each round sends off one kayak with the heaviest person in it. The lightest joins if there is
    room.
  difficulty: 3
- key: swap-argument-do-4-reason
  concept: swap-argument
  kind: check
  dimension: comprehension
  format: choice
  prompt: A swap argument starts with any best plan. What does it show about the first greedy choice?
  options:
  - text: No other first choice can lead to a best plan
    note: Often several choices are equally good. The argument needs less than that.
  - text: The plan can take it over and be just as good
    correct: true
  - text: Each boat of the plan becomes completely full
    note: A best plan may well have boats with room to spare.
  reference_answer: If every best plan can be changed to start the greedy way without getting worse, the greedy
    start is safe.
  difficulty: 2
- key: greedy-counterexample-do-1-reason
  concept: greedy-counterexample
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A courier bag holds at most 10 kg. The rule: take the heaviest parcel that still fits, again and again.
    The goal is as many kg as possible. Which three parcels show that the rule can fail?'
  options:
  - text: 9 kg, 1 kg and 1 kg
    note: Try the rule here. How full does the bag get?
  - text: 7 kg, 6 kg and 4 kg
    correct: true
  - text: 5 kg, 3 kg and 2 kg
    note: All three fit together, so no choice is made at all.
  reference_answer: The rule takes 7 and then nothing fits. 6 and 4 would have filled the bag with 10 kg.
  difficulty: 1
- key: greedy-counterexample-do-2-reason
  concept: greedy-counterexample
  kind: check
  dimension: application
  format: blanks
  prompt: The bag holds 12 kg, and the parcels weigh 8, 6 and 6 kg. The rule takes the heaviest parcel that still
    fits. Finish the check.
  text: |-
    The rule takes {{8}} kg first
    A 6 does not fit, because 8 + 6 = {{14}}
    Without the 8, the two sixes make {{12}} kg
    So on this input the rule is {{wrong}}
  decoys:
  - '6'
  - right
  replies:
  - piece: '6'
    gap: 1
    note: The rule always reaches for the heaviest that fits.
  - piece: right
    gap: 4
    note: Compare what the rule packs with what can be packed.
  reference_answer: 12 kg are possible and the rule gets 8. One input like this settles it.
  difficulty: 1
- key: greedy-counterexample-do-3-rebuild
  concept: greedy-counterexample
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    `heaviest_first` follows the rule, and `best_load` tries all possible loads. Finish `first_break`. It returns the first list of parcels on which the rule packs less than the best, or None if there is none.

    Example: `first_break([[3, 3], [7, 6, 4]], 10)` returns `[7, 6, 4]`.
  code: true
  text: |-
    def heaviest_first(weights, limit):
        load = 0
        for weight in sorted(weights, reverse=True):
            if load + weight <= limit:
                load += weight
        return load

    def best_load(weights, limit):
        loads = {0}
        for weight in weights:
            loads |= {load + weight for load in loads if load + weight <= limit}
        return max(loads)

    def first_break(lists, limit):
        for weights in lists:
            if {{heaviest_first(weights, limit)}} < {{best_load(weights, limit)}}:
                return {{weights}}
        return None
  decoys:
  - limit
  - sum(weights)
  replies:
  - piece: limit
    gap: 2
    note: A bag that is not full is no mistake if nothing better exists. `first_break([[3, 3], [7, 6, 4]], 10)` returns
      `[3, 3]`.
  - piece: sum(weights)
    gap: 2
    note: All parcels together may be more than the bag can hold. `first_break([[7, 8]], 10)` returns `[7, 8]`.
  reference_answer: A rule is beaten when the best load is larger than its load on the same parcels.
  difficulty: 3
- key: greedy-counterexample-do-4-recognise
  concept: greedy-counterexample
  kind: check
  dimension: application
  format: sort
  prompt: A bag holds 10 kg. The rule packs the heaviest parcel that still fits, again and again. Which lists of
    parcels (in kg) break the rule?
  groups:
    The rule packs less than is possible:
    - 6, 5 and 5
    - 7, 4, 4 and 2
    - 8, 7 and 3
    The rule packs as much as is possible:
    - 6, 4 and 3
    - 9, 8 and 7
    - 5, 4 and 1
  reference_answer: The rule gets 6, 9 and 8 where 10 is possible. On the other three lists nothing beats it.
  difficulty: 2
- key: furthest-reach-recall-1-reason
  concept: furthest-reach
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for the furthest post you can reach, in one pass. What do you carry along?
  options:
  - text: The number on the lamp you saw last
    note: An earlier lamp may shine further than the last one.
  - text: The furthest post that is lit so far
    correct: true
  - text: The count of lamps you have switched on
    note: The count says nothing about where the light ends.
  reference_answer: One number is enough. Each reachable lamp may only push it forward.
  difficulty: 1
- key: furthest-reach-recall-2-reason
  concept: furthest-reach
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the one pass over n posts cost in time and extra memory?
  options:
  - text: O(n²) time and O(1) extra memory
    note: Do you have to walk along the posts that each lamp lights, one by one?
  - text: O(n) time and O(n) extra memory
    note: Is a list of the lit posts needed, if the lit stretch has no gaps?
  - text: O(n) time and O(1) extra memory
    correct: true
  reference_answer: Each lamp is looked at once, and only the end of the light is stored.
  difficulty: 2
- key: furthest-reach-solve-1-rebuild
  concept: furthest-reach
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each lamp lights that many posts ahead of its own post, and there is at least one post. This function
    should say whether you can get from post 0 to the last one. `can_cross([1, 1, 1])` should return `True`, but
    returns `False`. Find the line to fix.
  code: true
  lines:
  - |-
    def can_cross(lamps):
        lit = 0
  - '    for post, shine in enumerate(lamps):'
  - |2-
            if post > lit:
                return False
  - '        lit = max(lit, shine)'
  - '    return True'
  wrong: 3
  fix: '        lit = max(lit, post + shine)'
  decoys:
  - '        lit = lit + shine'
  - '        lit = max(lit, post) + shine'
  replies:
  - piece: '        lit = lit + shine'
    note: Lamps that light the same posts are counted twice. `can_cross([2, 1, 0, 0])` returns `True`.
  - piece: '        lit = max(lit, post) + shine'
    note: The new light starts at the lamp, not where the old light ends. `can_cross([3, 1, 0, 0, 0])` returns `True`.
  reference_answer: A lamp on post number `post` lights up to `post + shine`. The number on the lamp alone is a
    distance, not a place.
  difficulty: 3
- key: furthest-reach-solve-2-transfer
  concept: furthest-reach
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Now you want to switch on as few lamps as possible on the way to the last post. The last post can always be reached. `lit` is how far the switched-on lamps shine, and `best` is how far the best lamp seen so far would shine.

    Example: `fewest_lamps([2, 3, 1, 1, 1])` returns `2`.

    Type the missing parts.
  code: true
  text: |-
    def fewest_lamps(lamps):
        switched = 0
        lit = 0
        best = 0
        for post in range(len(lamps) - 1):
            best = max(best, {{post + lamps[post]}})
            if post == {{lit}}:
                switched += 1
                lit = {{best}}
        return switched
  typed: true
  accept:
  - - lamps[post] + post
  - []
  - []
  decoys:
  - lamps[post]
  - post + 1
  - lit + 1
  replies:
  - piece: lamps[post]
    gap: 1
    note: A distance is compared with a place, so the light seems to stall. `fewest_lamps([1, 1, 1, 1])` returns
      `2`.
  - piece: best
    gap: 2
    note: The end of the light is where you must switch on again, not the end you hope for. `fewest_lamps([2, 0, 0])`
      returns `0`.
  - piece: post + 1
    gap: 3
    note: Then you gain only one post for each lamp. `fewest_lamps([3, 1, 1, 1])` returns `3`.
  reference_answer: You walk to the end of the light and only then pick the lamp that reaches furthest. It was on
    the way, so you switch it on.
  difficulty: 4
- key: furthest-reach-solve-3-recognise
  concept: furthest-reach
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'In a board game, each square says how many squares you may move forward at most. Task A: can a player
    get to the last square? Task B: in how many different ways can the player get there? Which task can be solved
    by keeping only the furthest square?'
  options:
  - text: Both of them
    note: Think of two boards with the same furthest square. Must they have the same number of routes?
  - text: Only task B
    note: Counting routes needs more than the edge of what can be reached.
  - text: Only task A
    correct: true
  reference_answer: For a yes or no, the edge of the reachable squares says all. A count of routes depends on every
    square on the way.
  difficulty: 2
- key: swap-argument-recall-1-reason
  concept: swap-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you do in a swap argument?
  options:
  - text: Test the greedy rule on many small inputs
    note: Tests can find a mistake. They cannot show that there is none.
  - text: Swap two input items and run the rule once more
    note: The swap happens inside a plan, not in the input.
  - text: Trade a choice in a best plan for the greedy one
    correct: true
  reference_answer: Then you show that the plan did not get worse. So a best plan with the greedy choice exists.
  difficulty: 1
- key: swap-argument-recall-2-reason
  concept: swap-argument
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: After the swap, a best plan starts with the greedy choice. How does the argument go on?
  options:
  - text: The same is done for the people who are left
    correct: true
  - text: It is over, as the plan is now the greedy one
    note: Only the first choice agrees so far. What about the rest of the plan?
  - text: The people who are left are sorted the other way
    note: Nothing about the rule changes after the first step.
  reference_answer: What is left is the same kind of problem, only smaller. So the next greedy choice is safe for
    the same reason.
  difficulty: 2
- key: swap-argument-solve-1-rebuild
  concept: swap-argument
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each child gets at most one cake, and a child is fed by a cake that is at least as big as their hunger.
    This function should return the largest number of children that can be fed. `fed_children([1, 5], [1, 5])` should
    return `2`, but returns `1`. Find the line to fix.
  code: true
  lines:
  - |-
    def fed_children(hungers, cakes):
        waiting = sorted(hungers)
        fed = 0
  - '    for cake in sorted(cakes, reverse=True):'
  - '        if fed < len(waiting) and cake >= waiting[fed]:'
  - '            fed += 1'
  - '    return fed'
  wrong: 1
  fix: '    for cake in sorted(cakes):'
  decoys:
  - '    for cake in cakes:'
  - '    for cake in sorted(set(cakes)):'
  replies:
  - piece: '    for cake in cakes:'
    note: A big cake that comes first goes to the least hungry child. `fed_children([1, 5], [5, 1])` returns `1`.
  - piece: '    for cake in sorted(set(cakes)):'
    note: Two cakes of the same size are two cakes. `fed_children([2, 2], [3, 3])` returns `1`.
  reference_answer: Go through the cakes from small to big. Each one feeds the least hungry child still waiting,
    if it can, and the big cakes stay for the big hunger.
  difficulty: 3
- key: swap-argument-solve-2-transfer
  concept: swap-argument
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Two dancers can be a pair if their heights differ by at most `gap`. Each dancer is in one pair at most. Return the largest number of pairs.

    Example: `most_pairs([1, 9, 2], 1)` returns `1`.

    Type the missing parts.
  code: true
  text: |-
    def most_pairs(heights, gap):
        ordered = sorted(heights)
        pairs = 0
        i = 0
        while i + 1 < len(ordered):
            if {{ordered[i + 1] - ordered[i] <= gap}}:
                pairs += 1
                i += {{2}}
            else:
                i += {{1}}
        return pairs
  typed: true
  accept:
  - - ordered[i + 1] <= ordered[i] + gap
    - gap >= ordered[i + 1] - ordered[i]
    - abs(ordered[i] - ordered[i + 1]) <= gap
  - []
  - []
  decoys:
  - ordered[i + 1] - ordered[i] < gap
  - ordered[-1] - ordered[i] <= gap
  - '3'
  replies:
  - piece: ordered[i + 1] - ordered[i] < gap
    gap: 1
    note: A difference of exactly `gap` is allowed. `most_pairs([5, 7], 2)` returns `0`.
  - piece: ordered[-1] - ordered[i] <= gap
    gap: 1
    note: This compares with the tallest dancer, not with the next one. `most_pairs([1, 2, 9], 1)` returns `0`.
  - piece: '1'
    gap: 2
    note: Then a dancer who has a partner is paired again. `most_pairs([1, 1, 1], 0)` returns `2`.
  - piece: '2'
    gap: 3
    note: The second of the two may still fit the one after. `most_pairs([1, 5, 6], 1)` returns `0`.
  reference_answer: If the two shortest fit, pairing them is safe, by a swap. If they do not, the shortest fits
    nobody and drops out alone.
  difficulty: 5
- key: swap-argument-solve-3-recognise
  concept: swap-argument
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In a best plan, the least hungry child gets a large cake, and a second child gets a small cake that would
    also have fed the first. Each cake is at least as big as its child's hunger. What happens if the two swap cakes?
  options:
  - text: Both are still fed, so the plan stays as good
    correct: true
  - text: The second child goes hungry, so the plan gets worse
    note: Look at what the second child receives. Is it smaller or larger than before?
  - text: Both stay fed only if they are equally hungry
    note: The first child can eat the small cake, as the question says. And the second one gets more than before.
  reference_answer: The small cake feeds the first child. The second gets a cake at least as big as the one that
    fed them before.
  difficulty: 3
- key: greedy-counterexample-recall-1-reason
  concept: greedy-counterexample
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is enough to show that a greedy rule does not always give the best result?
  options:
  - text: An input on which the program stops with an error
    note: A wrong greedy rule usually runs without any complaint.
  - text: One input on which another choice does better
    correct: true
  - text: A proof that the rule fails on most inputs
    note: That is far more than you need. The rule claims to be right always.
  reference_answer: A rule that is meant to work for every input is refuted by a single one.
  difficulty: 1
- key: greedy-counterexample-recall-2-reason
  concept: greedy-counterexample
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A greedy rule gave the best result on 1,000 random inputs. What does that show?
  options:
  - text: The rule is right for each input of those sizes
    note: Random inputs need not contain every case of a size.
  - text: The rule is right, as 1,000 inputs are a large sample
    note: A failing case can be rare and still exist.
  - text: No mistake was found, and that is not yet a proof
    correct: true
  reference_answer: Tests can only find mistakes. To know the rule is right you need an argument, such as a swap.
  difficulty: 2
- key: greedy-counterexample-solve-1-rebuild
  concept: greedy-counterexample
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: To test a greedy rule you need the true best load. This function should find it, using each parcel at
    most once. `best_load([6, 5, 5], 10)` should return `10`, but stops with a `ValueError`. Find the line to fix.
  code: true
  lines:
  - |-
    def best_load(weights, limit):
        loads = {0}
  - '    for weight in weights:'
  - '        loads = {load + weight for load in loads if load + weight <= limit}'
  - '    return max(loads)'
  wrong: 2
  fix: '        loads |= {load + weight for load in loads if load + weight <= limit}'
  decoys:
  - '        loads |= {load + weight for load in loads}'
  - '        loads |= {weight for load in loads if load + weight <= limit}'
  replies:
  - piece: '        loads |= {load + weight for load in loads}'
    note: Now loads that do not fit are kept. `best_load([6, 5, 5], 10)` returns `16`.
  - piece: '        loads |= {weight for load in loads if load + weight <= limit}'
    note: This remembers single parcels only, never two together. `best_load([3, 4], 10)` returns `4`.
  reference_answer: Each parcel may be left out, so the old loads stay. `|=` adds the new ones to them.
  difficulty: 3
- key: greedy-counterexample-solve-2-transfer
  concept: greedy-counterexample
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Prizes stand in a row, and you may not take two neighbours. The rule: take the largest prize that is still allowed, again and again. Of two equal prizes, the right one comes first. Finish the rule, so that you can test it. It returns the total of what it takes.

    Example: `largest_first([4, 5, 4])` returns `5`, although 8 is possible.

    Type the missing parts.
  code: true
  text: |-
    def largest_first(prizes):
        taken = set()
        total = 0
        for value, place in sorted(((v, p) for p, v in enumerate(prizes)), reverse=True):
            if {{place - 1 not in taken and place + 1 not in taken}}:
                taken.add({{place}})
                total += {{value}}
        return total
  typed: true
  accept:
  - - place + 1 not in taken and place - 1 not in taken
    - not (place - 1 in taken or place + 1 in taken)
    - not {place - 1, place + 1} & taken
    - taken.isdisjoint({place - 1, place + 1})
    - taken.isdisjoint([place - 1, place + 1])
  - []
  - - prizes[place]
  decoys:
  - place - 1 not in taken or place + 1 not in taken
  - place - 1 not in taken
  - total
  replies:
  - piece: place - 1 not in taken or place + 1 not in taken
    gap: 1
    note: One free side is not enough. `largest_first([5, 4])` returns `9`.
  - piece: place - 1 not in taken
    gap: 1
    note: The neighbour on the right counts too. `largest_first([4, 5])` returns `9`.
  - piece: total
    gap: 3
    note: This doubles the total and never adds a prize. `largest_first([5, 4])` returns `0`.
  reference_answer: A prize is allowed if neither neighbour is taken. On 4, 5, 4 the 5 blocks both fours.
  difficulty: 4
- key: greedy-counterexample-solve-3-recognise
  concept: greedy-counterexample
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Task A: a bag takes at most 10 kg, and you want as many kg as possible in it. Task B: a bag takes at
    most 3 parcels of any weight, and you want as many kg as possible. For which task is "heaviest first" safe?'
  options:
  - text: Only task B
    correct: true
  - text: Only task A
    note: Try the parcels 6, 5 and 5 with the 10 kg limit.
  - text: Both tasks
    note: In one of them a heavy parcel can use up room that two others need. Which one?
  reference_answer: With a limit on the count, each place is worth the same, so a swap can only add kg. With a limit
    on the weight, a parcel also uses up room.
  difficulty: 3
- key: furthest-reach-connect-1-reason
  concept: furthest-reach
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: To find the furthest post, you may simply switch on every lamp you can reach. Why can that never be a
    choice you regret?
  options:
  - text: Each lamp on the way shines further than the one before
    note: A weak lamp may well come after a strong one.
  - text: A lamp that is switched on can only add light
    correct: true
  - text: The pass switches on only the lamps that a best plan needs
    note: It switches on all it passes, useful or not.
  reference_answer: No lamp takes anything away. So no plan can reach further than the one that uses them all.
  difficulty: 3
- key: greedy-counterexample-connect-2-reason
  concept: greedy-counterexample
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A 10 kg bag, parcels 6, 5 and 5. You try a swap argument for "heaviest first": take the best load, 5
    and 5, and swap the 6 into it. What do you learn?'
  options:
  - text: The load stays at 10 kg, so the rule is safe here
    note: Put the 6 in. How much room is left for a 5?
  - text: The parcels must be swapped in another order first
    note: Every load that holds the 6 has no room for a 5. No order changes that.
  - text: Every load with the 6 is worse, so no swap can work
    correct: true
  reference_answer: A swap argument needs a swap that does not make the plan worse. Where it cannot be made, look
    for a counterexample, and here you have one.
  difficulty: 4
---

## Where the light ends {#furthest-reach}
<!-- locator: Idea 1 -->
<!-- concept: furthest-reach -->
<!-- level: beginner -->

A dark garden path has a row of posts, each with a lamp. You switch on the lamp at the first post. It lights the next two posts. You walk into the light and switch on the lamps there, and their light reaches further still.

You need to remember only one thing: **where does the light end right now?** Each lamp that you reach may push this end forward. It never pulls it back.

If you come to a post that is dark, you are done. You cannot switch on a lamp that you cannot reach, however strong it is.

What the parts stand for:

- a lamp is a number that says **how far** you can get from here
- the end of the light is the **furthest reach**
- one walk along the path is **one pass** over the list

<!-- level: intermediate -->

```python
def furthest_post(lamps):
    lit = 0
    for post, shine in enumerate(lamps):
        if post > lit:
            break
        lit = max(lit, post + shine)
    return min(lit, len(lamps) - 1)
```

`furthest_post([2, 1, 1, 0, 3])`:

- **Post 0:** the light reaches post 2.
- **Post 1:** 1 + 1 = 2. No change.
- **Post 2:** 2 + 1 = 3. The light reaches post 3.
- **Post 3:** 3 + 0. No change.
- **Post 4:** 4 > 3, so it is dark. The strong lamp there is never used.

This is a **greedy** method, as in Data Structures and Algorithms: you keep the best there is and never go back.

The clue in a question: each place says how far you can get from it, and you are asked whether, or how far, you can get.

<!-- level: advanced -->

**Why it is right.** After each step, every post up to `lit` can be reached, and no lamp seen so far shines past it. The first statement holds because the lit stretch has no gaps: a lamp lights all posts up to its reach.

**Cost.** O(n) time and O(1) extra memory. Walking along each lamp's posts one by one would take O(n²) in the worst case.

The same walk answers "what is the fewest lamps?". Keep a second number, the furthest that any lamp seen so far would reach. Only when you arrive at the end of the light do you have to switch on one more, and the light then ends at that second number. The posts fall into layers: all that one lamp reaches, then all that two reach. This is breadth-first search without a queue.

If lamps could also shine backwards, the lit stretch could grow on both sides, and one pass to the right would not be enough.

**Where the picture breaks down:** real light gets weaker with distance. Here a post is either lit or dark.


## Swap it in and see {#swap-argument}
<!-- locator: Idea 2 -->
<!-- concept: swap-argument -->
<!-- level: beginner -->

A club rents kayaks. Each takes one or two people, at most 150 kg together. The boss wants to rent as few as possible. The guide's rule: the heaviest person who is waiting goes now, and takes the lightest along if they fit.

The boss has another plan, a very good one, and it puts the heaviest with someone else. The guide says: "Let us swap seats." The lightest person moves next to the heaviest, and the other one takes the seat that got free. Nobody is too heavy now, and nobody needs one more boat.

So the guide's first choice costs nothing. After that, the people who are left are the same puzzle again, only smaller.

What the parts stand for:

- the boss's plan is **any best plan**
- changing seats is the **swap**
- "no extra boat" means the greedy choice is **safe**

<!-- level: intermediate -->

```python
def fewest_kayaks(weights, limit):
    ordered = sorted(weights)
    light, heavy, kayaks = 0, len(ordered) - 1, 0
    while light <= heavy:
        if ordered[light] + ordered[heavy] <= limit:
            light += 1
        heavy -= 1
        kayaks += 1
    return kayaks
```

With 60, 70, 80, 90 and a limit of 150: 90 takes 60, then 80 takes 70. Two kayaks.

The proof for the first pair has two cases, H being the heaviest and L the lightest:

- **H can share with L**, but in the best plan sits with X. Swap X and L. H with L fits. L's old partner Y now sits with X, and X + Y is at most X + H, which fitted.
- **H sits alone** in the best plan, though L would fit. Move L over. No boat is added.

<!-- level: advanced -->

A third case needs no swap: if H does not fit with L, H fits with nobody, so every plan sends H alone.

The shape of a swap argument is always the same. Take a best plan. If it does not make the greedy choice, change it so that it does. Check two things: the result is still **allowed**, and it is **no worse**. Then repeat on the rest.

Note what is not claimed. The greedy plan need not be the only best one. It is enough that one best plan agrees with it.

**Cost:** O(n log n) for the sort, O(n) for the pass.

The rule depends on two seats per boat. With three seats, "heaviest first, then fill with the lightest" is no longer always best, and the swap does not go through. A proof covers exactly the problem you proved.

**Where the picture breaks down:** real people choose their partners. The argument only counts boats.


## One broken case is enough {#greedy-counterexample}
<!-- locator: Idea 3 -->
<!-- concept: greedy-counterexample -->
<!-- level: beginner -->

A courier's bag takes 10 kg, and the courier wants to carry as much as possible. The parcels weigh 6, 5 and 5 kg. The courier always grabs the heaviest one that still fits.

So the 6 goes in first. Now neither 5 fits. The bag leaves with 6 kg. Two parcels of 5 would have filled it exactly.

The rule sounds sensible, and it is wrong. One such case settles it. You do not need a second one.

What the parts stand for:

- the rule "heaviest first" is the **greedy choice**
- the three parcels are a **counterexample**
- the two fives are the plan that **beats** it

To find such a case, try small ones. Look for one big thing that blocks two medium ones.

<!-- level: intermediate -->

A program can search for counterexamples. It needs the rule, and a slow way that is surely right:

```python
def best_load(weights, limit):
    loads = {0}
    for weight in weights:
        loads |= {load + weight for load in loads if load + weight <= limit}
    return max(loads)
```

`loads` holds every total that some choice of parcels gives. Then compare the rule with `best_load` on many small random inputs. The first input where they differ is your counterexample.

Small inputs are best. They are quick to check, and you can see at once what went wrong.

If no difference turns up, that proves nothing. It is time for a swap argument.

In an interview, say the greedy idea, then try to break it aloud before you write it.

<!-- level: advanced -->

Why does the swap fail here? To bring the 6 into the load of 5 and 5, both fives have to go. The greedy choice does not fit into the best plan, so the argument has no first step.

Compare a bag that takes at most three parcels of any weight. There every parcel uses one place, so swapping a light one for a heavier one always helps. There "heaviest first" is right.

So look at what a choice **uses up**. If all choices use the same amount, greedy often works. If they differ, a choice that looks good now may block better ones later.

`best_load` is fast only when the number of different totals stays small. With whole kilos it is at most the limit plus one. This is dynamic programming, which comes back two lessons from here.

**Where the picture breaks down:** a real bag also has a size and a shape. The puzzle knows only weight.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Greedy algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/book/04-greedy.pdf), a chapter of the open textbook Algorithms by Jeff Erickson, with exchange arguments.
- [Exchange argument](https://en.wikipedia.org/wiki/Greedy_algorithm) in the article on greedy algorithms on Wikipedia, with more examples where greedy fails.
- On LeetCode: Jump Game, Jump Game II, Boats to Save People, Assign Cookies.
