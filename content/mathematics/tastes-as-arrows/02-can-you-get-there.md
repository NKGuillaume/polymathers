---
slug: can-you-get-there
title: Can you get there from here?
objectives:
- Say which spots two arrows can reach together
- Find the amounts that land on a spot
- Tell “the search missed it” from “it can’t be done”
concepts:
- vector-span
- search-limits
exercises:
- key: back-to-adding
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-3, 7]
    y: [-1, 7]
    names:
    - action
    - romance
    arrows:
    - at: [2, 3]
      t: Nia
      tone: active
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[4, 10]'
    wrong:
    - t: '[2, 10]'
      note: Only romance got doubled. Action doubles too.
    - t: '[4, 8]'
      note: This doubles first and adds after.
    reply: Adding gives [2, 5]. Doubling both places gives [4, 10].
  format: steps
  prompt: Nia’s taste is [2, 3]. Two romances each add [0, 1]. Then the app doubles everything.
  reference_answer: Adding gives [2, 5]. Doubling both places gives [4, 10].
  difficulty: 2
- key: back-to-arrows
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-4, 4]
    names:
    - action
    - romance
    arrows:
    - at: [2, 3]
      t: A
    - at: [-3, 1]
      t: B
    - at: [3, 2]
      t: C
    - at: [1, -3]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [3, 2]?
    right:
    - C
    wrong:
    - t: A
      note: A is [2, 3]. Across comes first.
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[3, 2] is arrow C.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [−3, 1]?
    right:
    - B
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'D is [1, −3]: the same digits, other places.'
    reply: '[−3, 1] is arrow B.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. Two arrows are left over.
  reference_answer: Across first, then up. A minus sign flips one direction.
  difficulty: 2
- key: back-to-code
  concept: vector-arithmetic
  kind: check
  dimension: application
  code:
  - 'film = [3, 1]        # [action, romance]'
  - strong = film * 2
  - 'print(strong)        # [3, 1, 3, 1]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line gives the wrong result?
    right: 2
    miss: Line 1 is right. Compare what line 3 prints with [6, 2].
    reply: Line 2 repeats the list. It doesn’t stretch it.
  - kind: fix
    ask: Fix it.
    text: strong = {{np.array}}(film) * 2
    tiles:
    - t: list
      note: A list times 2 is the list twice over.
    - t: sum
      note: 'That adds the places up: 4, and then 8.'
    reply: An array gets stretched place by place.
    typed:
    - strong = 2 * np.array(film)
    - strong = [film[0] * 2, film[1] * 2]
    slips:
    - t: strong = film + film
      note: For plain lists that gives [3, 1, 3, 1] too.
  format: steps
  prompt: This should make a [3, 1] film twice as strong.
  reference_answer: A plain list times 2 repeats the list. An array times 2 stretches the arrow.
  difficulty: 2
- key: back-to-adding-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-3, 7]
    y: [-1, 7]
    names:
    - action
    - romance
    arrows:
    - at: [4, 1]
      t: Kai
      tone: active
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[3, 0.5]'
    wrong:
    - t: '[3, 1]'
      note: Only action got halved.
    - t: '[4, 0.5]'
      note: This halves first and adds after.
    reply: Adding gives [6, 1]. Half of both places is [3, 0.5].
  format: steps
  prompt: Kai’s taste is [4, 1]. Two action films each add [1, 0]. Then the app halves everything.
  reference_answer: Adding gives [6, 1]. Half of both places is [3, 0.5].
  difficulty: 2
  case_of: back-to-adding
- key: back-to-arrows-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-4, 4]
    names:
    - action
    - romance
    arrows:
    - at: [-2, 3]
      t: A
    - at: [3, -2]
      t: B
    - at: [2, 3]
      t: C
    - at: [-3, -2]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [3, −2]?
    right:
    - B
    wrong:
    - t: A
      note: A is [−2, 3]. Across comes first.
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[3, −2] is arrow B.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [2, 3]?
    right:
    - C
    wrong:
    - t: A
      note: A goes left. The first number is a plain 2, so go right.
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[2, 3] is arrow C.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. Two arrows are left over.
  reference_answer: Across first, then up. A minus sign flips one direction.
  difficulty: 2
  case_of: back-to-arrows
- key: back-to-code-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  code:
  - 'one = [2, 1]         # [action, romance]'
  - two = [1, 3]
  - both = one + two
  - 'print(both)          # [2, 1, 1, 3]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line gives the wrong result?
    right: 3
    miss: Lines 1 and 2 are right. Compare what line 4 prints with [3, 4].
    reply: Line 3 glues the lists together. It doesn’t add them.
  - kind: fix
    ask: Fix it.
    text: both = {{np.array}}(one) + two
    tiles:
    - t: list
      note: It already is a list. That’s the trouble.
    - t: sum
      note: That adds the places up to a single 3.
    reply: With an array, `+` adds place by place.
    typed:
    - both = np.array(one) + np.array(two)
    - both = one + np.array(two)
    - both = np.array(two) + np.array(one)
    - both = np.array(two) + one
    - both = np.add(one, two)
    - both = [one[0] + two[0], one[1] + two[1]]
    slips:
    - t: both = two + one
      note: Still glued together, the other way around.
  format: steps
  prompt: 'This should put two films together: [2, 1] and [1, 3] make [3, 4].'
  reference_answer: For plain lists, `+` means “glue together”. With an array, it adds place by place.
  difficulty: 2
  case_of: back-to-code
- key: reach-it
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-4, 2]
    y: [-1, 8]
    arrows:
    - at: [1, 0]
      t: '[1, 0]'
    - at: [0, 1]
      t: '[0, 1]'
    stars:
    - at: [-3, 7]
      t: '[−3, 7]'
  confidence: true
  solved:
  - 'Check: do the arrows share a line?'
  - If they don’t, find the amounts that land on the star.
  - Are those amounts allowed?
  parts:
  - kind: choice
    ask: Can you reach it?
    right:
    - 'No: nothing pulls left'
    wrong:
    - t: 'Yes: they span the whole map'
      note: Only when amounts can be negative. Read the limit.
    - t: 'No: they share a line'
      note: One goes across and one goes up.
    reply: It would take −3 of [1, 0], and that’s not allowed here.
  format: steps
  prompt: These amounts can’t go below zero. Your moves are [1, 0] and [0, 1]. The star is at [−3, 7].
  reference_answer: It would take −3 of [1, 0], and that’s not allowed here.
  difficulty: 2
- key: reach-it-2
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-4, 2]
    y: [-1, 8]
    arrows:
    - at: [-1, 0]
      t: '[−1, 0]'
    - at: [0, 1]
      t: '[0, 1]'
    stars:
    - at: [-3, 7]
      t: '[−3, 7]'
  confidence: true
  solved:
  - 'Check: do the arrows share a line?'
  - If they don’t, find the amounts that land on the star.
  - Are those amounts allowed?
  parts:
  - kind: choice
    ask: Can you reach it?
    right:
    - 'Yes: 3 of one, 7 of the other'
    wrong:
    - t: 'No: the target has a negative'
      note: The amounts can’t be negative. The target can.
    - t: 'No: they share a line'
      note: One goes left and one goes up.
    reply: The first arrow already points left, so no negative amount is needed.
  format: steps
  prompt: These amounts can’t go below zero. Your moves are [−1, 0] and [0, 1]. The star is at [−3, 7].
  reference_answer: The first arrow already points left, so no negative amount is needed.
  difficulty: 2
  case_of: reach-it
- key: reach-it-3
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 4]
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
    - at: [4, 2]
      t: '[4, 2]'
    stars:
    - at: [6, 3]
      t: '[6, 3]'
  confidence: true
  solved:
  - 'Check: do the arrows share a line?'
  - If they don’t, find the amounts that land on the star.
  - Are those amounts allowed?
  parts:
  - kind: choice
    ask: Can you reach it?
    right:
    - 'Yes: it’s on their line'
    wrong:
    - t: 'No: they only cover a line'
      note: True, and [6, 3] is on that line.
    - t: 'Yes: two arrows reach everything'
      note: Not these two. They share a line.
    reply: One of each lands exactly there.
  format: steps
  prompt: Any amount is allowed. Your moves are [2, 1] and [4, 2]. The star is at [6, 3].
  reference_answer: One of each lands exactly there.
  difficulty: 2
  case_of: reach-it
- key: reach-it-4
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 6]
    arrows:
    - at: [1, 1]
      t: '[1, 1]'
    - at: [1, 0]
      t: '[1, 0]'
    stars:
    - at: [0, 5]
      t: '[0, 5]'
  confidence: true
  solved:
  - 'Check: do the arrows share a line?'
  - If they don’t, find the amounts that land on the star.
  - Are those amounts allowed?
  parts:
  - kind: choice
    ask: Can you reach it?
    right:
    - 'No: [1, 0] must run backward'
    wrong:
    - t: 'Yes: we did it earlier'
      note: Earlier the amounts went below zero.
    - t: 'No: they share a line'
      note: One of them climbs and the other doesn’t.
    reply: It takes 5 of [1, 1], then −5 of [1, 0].
  format: steps
  prompt: These amounts can’t go below zero. Your moves are [1, 1] and [1, 0]. The star is at [0, 5].
  reference_answer: It takes 5 of [1, 1], then −5 of [1, 0].
  difficulty: 2
  case_of: reach-it
- key: find-the-recipe
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-2, 5]
    arrows:
    - at: [1, 1]
      t: '[1, 1]'
    - at: [1, -1]
      t: '[1, −1]'
    stars:
    - at: [5, 3]
      t: '[5, 3]'
  solved:
  - Write one equation for each place.
  - Add or subtract them so one letter vanishes.
  - Find the other letter, then check on the map.
  parts:
  - kind: order
    ask: Put the steps in order.
    right:
    - a + b = 5 and a − b = 3
    - 'Add them: 2a = 8'
    - a = 4
    - b = 1
    - 'Check: [5, 3]'
    reply: Adding makes b vanish. The check is what makes it certain.
    slips:
    - t: a = 4
      before: 'Add them: 2a = 8'
      note: You can’t know a yet. What tells you it’s 4?
  - kind: number
    ask: 'Same moves, new star: [7, 3]. What is a?'
    right: 5
    reply: 'Add the places again: 2a = 10.'
    slips:
    - t: 10
      note: That’s 2a. Halve it.
    - t: 4
      note: That was for [5, 3]. Add 7 and 3.
  format: steps
  prompt: Mix a × [1, 1] + b × [1, −1] to make [5, 3].
  reference_answer: 4 × [1, 1] + 1 × [1, −1] = [4, 4] + [1, −1] = [5, 3].
  difficulty: 2
- key: find-the-recipe-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Write one equation for each place.
  - Add or subtract them so one letter vanishes.
  - Find the other letter, then check on the map.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest.
    right:
    - a + b = 6 and a − b = 2
    - 'Add them: 2a = 8'
    - a = 4
    - b = 2
    reply: 'Four of one and two of the other: [4, 4] + [2, −2] = [6, 2].'
    wrong:
    - t: 'Multiply: ab = 12'
      note: Multiplying the equations keeps both letters. Adding removes one.
    slips:
    - t: a = 4
      before: 'Add them: 2a = 8'
      note: You can’t know a yet. What tells you it’s 4?
  format: steps
  prompt: Mix a × [1, 1] + b × [1, −1] to make [6, 2].
  reference_answer: 'Adding the two equations makes b vanish: 2a = 8, so a = 4 and b = 2.'
  difficulty: 2
  case_of: find-the-recipe
- key: find-the-recipe-3
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-2, 6]
    y: [-2, 6]
    arrows:
    - at: [1, 1]
      t: '[1, 1]'
    - at: [1, -1]
      t: '[1, −1]'
    stars:
    - at: [1, 5]
      t: '[1, 5]'
  solved:
  - Write one equation for each place.
  - Add or subtract them so one letter vanishes.
  - Find the other letter, then check on the map.
  parts:
  - kind: number
    ask: What is a?
    right: 3
    reply: 'Add the places: 2a = 6.'
    slips:
    - t: 6
      note: That’s 2a. Halve it.
  - kind: number
    ask: What is b?
    right: -2
    reply: 3 + b = 1, so b runs backward.
    slips:
    - t: 2
      note: That lands on [5, 1]. Check the sign of b.
  format: steps
  prompt: Mix a × [1, 1] + b × [1, −1] to make [1, 5].
  reference_answer: 3 × [1, 1] is [3, 3], and −2 × [1, −1] is [−2, 2]. Together [1, 5].
  difficulty: 2
  case_of: find-the-recipe
- key: find-the-recipe-4
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-2, 6]
    y: [-2, 7]
    arrows:
    - at: [1, 2]
      t: '[1, 2]'
    - at: [1, 1]
      t: '[1, 1]'
    stars:
    - at: [2, 5]
      t: '[2, 5]'
  solved:
  - Write one equation for each place.
  - Add or subtract them so one letter vanishes.
  - Find the other letter, then check on the map.
  parts:
  - kind: number
    ask: What is a?
    right: 3
    reply: 'Take the first place from the second: a = 5 − 2.'
    slips:
    - t: 1
      note: That fits the first place only. Check the second.
  - kind: number
    ask: What is b?
    right: -1
    reply: 3 + b = 2.
    slips:
    - t: 1
      note: With a = 3 that lands on [4, 7]. Check the sign of b.
  format: steps
  prompt: Mix a × [1, 2] + b × [1, 1] to make [2, 5].
  reference_answer: 3 × [1, 2] is [3, 6], and −1 × [1, 1] is [−1, −1]. Together [2, 5].
  difficulty: 2
  case_of: find-the-recipe
- key: one-more-number
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Count the directions the map has.
  - Count the different directions your arrows give.
  - Is anything in the target that no arrow has?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It’s true on a flat map.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Add a third number, comedy. The arrows are [1, 0, 0] and [0, 1, 0]. Which film breaks it?
    right:
    - '[0, 0, 4]'
    wrong:
    - t: '[2, 5, 0]'
      note: Two of the first and five of the second.
    - t: '[−3, 1, 0]'
      note: 'Negative amounts are allowed: −3 and 1.'
    reply: Neither arrow has any comedy, so no mix does.
  format: steps
  prompt: '**Claim:** two arrows on different lines can reach every film.'
  reference_answer: Two arrows give two directions. A map with three numbers has three.
  difficulty: 2
- key: one-more-number-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Count the directions the map has.
  - Count the different directions your arrows give.
  - Is anything in the target that no arrow has?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Count directions, not arrows.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which three break it?
    right:
    - '[1, 0, 0], [0, 1, 0], [1, 1, 0]'
    wrong:
    - t: '[1, 0, 0], [0, 1, 0], [0, 0, 1]'
      note: One arrow for each number. These reach everything.
    - t: '[2, 0, 0], [0, 3, 0], [0, 0, 1]'
      note: Stretching an arrow doesn’t change where it can go.
    reply: None of them has any comedy. The third is the first two added.
  format: steps
  prompt: '**Claim:** three arrows can reach every film with three numbers.'
  reference_answer: The third arrow has to bring a direction the first two don’t have.
  difficulty: 2
  case_of: one-more-number
- key: one-more-number-3
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Count the directions the map has.
  - Count the different directions your arrows give.
  - Is anything in the target that no arrow has?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: On any map.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - A stretch never leaves the arrow’s line
    wrong:
    - t: One arrow is too short
      note: You can stretch it as far as you like.
    - t: Amounts can’t go below zero
      note: They can. Backward is still the same line.
    reply: Longer, shorter or backward, it stays on its own line.
  format: steps
  prompt: '**Claim:** the mixes of a single arrow stay on one line.'
  reference_answer: A stretch changes length, and maybe flips the arrow. It never leaves the line.
  difficulty: 2
  case_of: one-more-number
- key: one-more-number-4
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Count the directions the map has.
  - Count the different directions your arrows give.
  - Is anything in the target that no arrow has?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Some arrows add nothing.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: You have [2, 1]. Which new arrow adds nothing?
    right:
    - '[−4, −2]'
    wrong:
    - t: '[1, 2]'
      note: 'Same two numbers in new places: a different line.'
    - t: '[2, 0]'
      note: It’s flat and [2, 1] climbs, so the line is different.
    reply: It’s −2 × [2, 1], so it stays on the same line.
  format: steps
  prompt: '**Claim:** adding another arrow lets you reach more.'
  reference_answer: A new arrow only helps if it points along a new line.
  difficulty: 2
  case_of: one-more-number
- key: the-test-says-yes
  concept: vector-span
  kind: check
  dimension: application
  code:
  - v, w = [1, 3], [2, 6]
  - covers = v != w
  - 'print(covers)        # True'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The arrows are what they are. Which line decides that they cover the map?
    reply: Line 2 only asks whether the lists differ.
  - kind: fix
    ask: Fix it.
    text: covers = v[0]*w[1] != {{v[1]*w[0]}}
    tiles:
    - t: v[0]*w[0]
      note: That multiplies the two first numbers. Cross over instead.
    - t: v[1]*w[1]
      note: That multiplies the two second numbers. Cross over instead.
    reply: Different products mean different lines. These match, so it says False.
    typed:
    - covers = v[1]*w[0] != v[0]*w[1]
    - covers = v[0]*w[1] - v[1]*w[0] != 0
    - covers = not (v[0]*w[1] == v[1]*w[0])
    - covers = v[0]*w[1] != w[0]*v[1]
    slips:
    - t: covers = any(v) and any(w)
      note: That only says neither arrow is all zeros.
    - t: covers = len(v) == len(w)
      note: Both have two numbers. That says nothing about direction.
  - kind: choice
    ask: Why don’t these two cover the map?
    right:
    - Both arrows lie on one line
    wrong:
    - t: An amount had to go negative
      note: No negative amount is missing here.
    - t: Two arrows can’t fill three directions
      note: This map only has two directions.
    - t: It needed amounts above 5
      note: Bigger amounts wouldn’t change this result.
    - t: The arrows aren’t at right angles
      note: Right angles are never needed to reach the map.
    reply: '[2, 6] is [1, 3] doubled. Different lists, same line.'
  format: steps
  prompt: The test says these two arrows cover the whole map. The paint shows one line.
  reference_answer: 'Cross-multiply: 1 × 6 and 3 × 2 match, so both arrows share a line.'
  difficulty: 2
- key: the-test-says-yes-2
  concept: vector-span
  kind: check
  dimension: application
  code:
  - '# [action, romance, comedy]'
  - templates = [[1, 0, 0], [0, 1, 0]]
  - goal = [0, 0, 4]
  - found = reaches(templates, goal)
  - 'print(found)         # False'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The goal is a real film. Which line decides what the mixes can contain?
    reply: Line 2 has no template with any comedy.
  - kind: fix
    ask: Fix it.
    text: templates = [[1, 0, 0], [0, 1, 0], [0, 0, {{1}}]]
    tiles:
    - t: '0'
      note: An arrow of zeros goes nowhere.
    reply: Now there’s an arrow that goes the comedy way.
    typed:
    - templates = [[1, 0, 0], [0, 1, 0], [0, 0, 4]]
    - templates = [[1, 0, 0], [0, 1, 0], [0, 0, 2]]
    - templates = [[1, 0, 0], [0, 1, 0], [1, 1, 1]]
    slips:
    - t: templates = [[1, 0, 0], [0, 1, 0], [1, 1, 0]]
      note: Still no comedy anywhere.
    - t: templates = [[9, 0, 0], [0, 9, 0]]
      note: Longer arrows, same two directions.
  - kind: choice
    ask: Why can’t they reach comedy?
    right:
    - Two arrows can’t fill three directions
    wrong:
    - t: Both arrows lie on one line
      note: These two point along different lines.
    - t: An amount had to go negative
      note: No negative amount is missing here.
    - t: It needed amounts above 5
      note: Bigger amounts wouldn’t change this result.
    - t: The arrows aren’t at right angles
      note: Right angles are never needed to reach the map.
    reply: Three directions need at least three arrows that don’t repeat each other.
  format: steps
  prompt: These templates should reach every film. Laugh Riot, [0, 0, 4], never shows up.
  reference_answer: No mix of arrows without comedy has any comedy.
  difficulty: 2
  case_of: the-test-says-yes
- key: the-search-missed-it
  concept: search-limits
  kind: check
  dimension: application
  code:
  - v, w, goal = [1, 0], [1, 1], [-1, 3]
  - 'amounts = range(0, 6)  # 0, 1, 2, 3, 4, 5'
  - found = any(mix(a, v, b, w) == goal
  - '            for a in amounts for b in amounts)'
  - 'print(found)           # False'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The mixing works. Which line decides what gets tried?
    reply: Line 2 never tries a negative amount.
  - kind: fix
    ask: Fix it.
    text: amounts = range({{-4}}, 6)
    tiles:
    - t: '1'
      note: That tries even fewer amounts.
    - t: '-1'
      note: One step back isn’t enough. It takes −4.
    reply: Now it tries −4 of [1, 0], and finds the goal.
    typed:
    - amounts = range(-4, 4)
    - amounts = range(-4, 5)
    - amounts = range(-4, 6)
    - amounts = range(-4, 7)
    - amounts = range(-4, 10)
    - amounts = range(-4, 11)
    - amounts = range(-4, 20)
    - amounts = range(-4, 21)
    - amounts = range(-4, 100)
    - amounts = range(-4, 101)
    - amounts = range(-5, 4)
    - amounts = range(-5, 5)
    - amounts = range(-5, 6)
    - amounts = range(-5, 7)
    - amounts = range(-5, 10)
    - amounts = range(-5, 11)
    - amounts = range(-5, 20)
    - amounts = range(-5, 21)
    - amounts = range(-5, 100)
    - amounts = range(-5, 101)
    - amounts = range(-6, 4)
    - amounts = range(-6, 5)
    - amounts = range(-6, 6)
    - amounts = range(-6, 7)
    - amounts = range(-6, 10)
    - amounts = range(-6, 11)
    - amounts = range(-6, 20)
    - amounts = range(-6, 21)
    - amounts = range(-6, 100)
    - amounts = range(-6, 101)
    - amounts = range(-7, 4)
    - amounts = range(-7, 5)
    - amounts = range(-7, 6)
    - amounts = range(-7, 7)
    - amounts = range(-7, 10)
    - amounts = range(-7, 11)
    - amounts = range(-7, 20)
    - amounts = range(-7, 21)
    - amounts = range(-7, 100)
    - amounts = range(-7, 101)
    - amounts = range(-10, 4)
    - amounts = range(-10, 5)
    - amounts = range(-10, 6)
    - amounts = range(-10, 7)
    - amounts = range(-10, 10)
    - amounts = range(-10, 11)
    - amounts = range(-10, 20)
    - amounts = range(-10, 21)
    - amounts = range(-10, 100)
    - amounts = range(-10, 101)
    - amounts = range(-20, 4)
    - amounts = range(-20, 5)
    - amounts = range(-20, 6)
    - amounts = range(-20, 7)
    - amounts = range(-20, 10)
    - amounts = range(-20, 11)
    - amounts = range(-20, 20)
    - amounts = range(-20, 21)
    - amounts = range(-20, 100)
    - amounts = range(-20, 101)
    - amounts = range(-100, 4)
    - amounts = range(-100, 5)
    - amounts = range(-100, 6)
    - amounts = range(-100, 7)
    - amounts = range(-100, 10)
    - amounts = range(-100, 11)
    - amounts = range(-100, 20)
    - amounts = range(-100, 21)
    - amounts = range(-100, 100)
    - amounts = range(-100, 101)
    slips:
    - t: amounts = range(0, 100)
      note: More of the same. None of them runs backward.
    - t: amounts = range(1, 6)
      note: That tries even fewer amounts.
  - kind: choice
    ask: Why did the search miss it?
    right:
    - An amount had to go negative
    wrong:
    - t: Both arrows lie on one line
      note: These two point along different lines.
    - t: Two arrows can’t fill three directions
      note: This map only has two directions.
    - t: It needed amounts above 5
      note: Bigger amounts wouldn’t change this result.
    - t: The arrows aren’t at right angles
      note: Right angles are never needed to reach the map.
    reply: It takes 3 of [1, 1] and −4 of [1, 0].
  format: steps
  prompt: This search tries mixes until it hits the goal. The goal is reachable, and it found nothing.
  reference_answer: 'The mix exists: 3 × [1, 1] − 4 × [1, 0] = [−1, 3]. The search never looked below zero.'
  difficulty: 2
- key: the-search-missed-it-2
  concept: search-limits
  kind: check
  dimension: application
  code:
  - v, w, goal = [1, 1], [1, 0], [9, 9]
  - 'amounts = range(-5, 6)  # -5 up to 5'
  - found = any(mix(a, v, b, w) == goal
  - '            for a in amounts for b in amounts)'
  - 'print(found)            # False'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: How many of [1, 1] would you need? Which line rules that out?
    reply: Line 2 stops at 5, and it takes 9.
  - kind: fix
    ask: Fix it.
    text: amounts = range(-5, {{10}})
    tiles:
    - t: '9'
      note: So close. `range` stops one before its last number, so 9 is never tried.
    - t: '6'
      note: That stops at 5, just like before.
    reply: '`range` stops one before its last number, so 9 is the last one tried.'
    typed:
    - amounts = range(0, 10)
    - amounts = range(0, 11)
    - amounts = range(0, 12)
    - amounts = range(0, 20)
    - amounts = range(0, 21)
    - amounts = range(0, 100)
    - amounts = range(0, 101)
    - amounts = range(-5, 10)
    - amounts = range(-5, 11)
    - amounts = range(-5, 12)
    - amounts = range(-5, 20)
    - amounts = range(-5, 21)
    - amounts = range(-5, 100)
    - amounts = range(-5, 101)
    - amounts = range(-6, 10)
    - amounts = range(-6, 11)
    - amounts = range(-6, 12)
    - amounts = range(-6, 20)
    - amounts = range(-6, 21)
    - amounts = range(-6, 100)
    - amounts = range(-6, 101)
    - amounts = range(-9, 10)
    - amounts = range(-9, 11)
    - amounts = range(-9, 12)
    - amounts = range(-9, 20)
    - amounts = range(-9, 21)
    - amounts = range(-9, 100)
    - amounts = range(-9, 101)
    - amounts = range(-10, 10)
    - amounts = range(-10, 11)
    - amounts = range(-10, 12)
    - amounts = range(-10, 20)
    - amounts = range(-10, 21)
    - amounts = range(-10, 100)
    - amounts = range(-10, 101)
    - amounts = range(-20, 10)
    - amounts = range(-20, 11)
    - amounts = range(-20, 12)
    - amounts = range(-20, 20)
    - amounts = range(-20, 21)
    - amounts = range(-20, 100)
    - amounts = range(-20, 101)
    - amounts = range(-100, 10)
    - amounts = range(-100, 11)
    - amounts = range(-100, 12)
    - amounts = range(-100, 20)
    - amounts = range(-100, 21)
    - amounts = range(-100, 100)
    - amounts = range(-100, 101)
    - amounts = range(10)
    - amounts = range(11)
    - amounts = range(100)
    slips:
    - t: amounts = range(-9, 9)
      note: So close. `range` stops one before its last number, so 9 is never tried.
    - t: amounts = range(0, 6)
      note: That stops at 5, just like before.
  - kind: choice
    ask: Why did the search miss it?
    right:
    - It needed amounts above 5
    wrong:
    - t: Both arrows lie on one line
      note: These two point along different lines.
    - t: An amount had to go negative
      note: No negative amount is missing here.
    - t: Two arrows can’t fill three directions
      note: This map only has two directions.
    - t: The arrows aren’t at right angles
      note: Right angles are never needed to reach the map.
    reply: It takes 9 of [1, 1]. The span allows any amount, and the search stopped at 5.
  format: steps
  prompt: This search says [9, 9] can’t be reached. Work it out by hand, and you can reach it.
  reference_answer: 9 × [1, 1] lands on it. The search only tried amounts up to 5.
  difficulty: 2
  case_of: the-search-missed-it
- key: what-false-proves
  concept: search-limits
  kind: check
  dimension: application
  groups:
    The search shows it:
    - No whole amounts from −5 to 5 work
    - Two of each doesn’t work
    It doesn’t show it:
    - No amounts work at all
    - Halves don’t work either
    - The arrows share a line
  replies:
  - piece: The arrows share a line
    note: That’s one possible cause. The search can’t tell you which.
  - piece: Halves don’t work either
    note: It only tried whole amounts.
  format: sort
  prompt: A search tried every whole amount from −5 to 5 and printed `False`. What do you know now?
  reference_answer: A search speaks for the amounts it tried, and for nothing outside them.
  difficulty: 2
- key: what-false-proves-2
  concept: search-limits
  kind: check
  dimension: application
  groups:
    The tries show it:
    - None of those 200 is the password
    They don’t show it:
    - The file can’t be opened
    - The password is longer than 8 letters
    - The file is broken
  replies:
  - piece: The file is broken
    note: It may be. Two hundred wrong tries don’t show it.
  format: sort
  prompt: You tried 200 passwords on an old file and none opened it. What do you know now?
  reference_answer: Two hundred misses rule out two hundred passwords.
  difficulty: 2
  case_of: what-false-proves
- key: what-false-proves-3
  concept: search-limits
  kind: check
  dimension: application
  groups:
    The tests show it:
    - It works on those 40 lists
    They don’t show it:
    - It works on an empty list
    - It works on a long list
    - It has no mistakes
  replies:
  - piece: It works on an empty list
    note: None of the 40 was empty, so nobody has looked.
  format: sort
  prompt: Your code passed 40 tests, all with short lists. What do you know now?
  reference_answer: 'Tests speak for the cases they ran. Pick the odd ones next: empty, long, negative.'
  difficulty: 2
  case_of: what-false-proves
- key: covers-the-map
  concept: vector-span
  kind: check
  dimension: application
  code:
  - v, w = [3, 1], [1, 1]
  - covers = v[0]*w[1] != v[1]*w[0]
  - 'print(covers)        # True'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - 3 × 1 and 1 × 1 differ
    wrong:
    - t: The two lists are different
      note: So were [2, 1] and [4, 2].
    - t: Neither arrow has a zero
      note: Zeros are fine. Look at [1, 0] and [0, 1].
    reply: Different products mean different lines, so the mixes fill the map.
  format: steps
  prompt: The test says these two arrows cover the whole map.
  reference_answer: 3 × 1 = 3 and 1 × 1 = 1. They differ, so the arrows lie on different lines.
  difficulty: 2
- key: covers-the-map-2
  concept: vector-span
  kind: check
  dimension: application
  code:
  - v, w = [1, 2], [3, 5]
  - covers = v[0]*w[1] == v[1]*w[0]
  - 'print(covers)        # False'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The arrows are given. Work out 1 × 5 and 2 × 3, then look at how they’re compared.
    reply: Line 2 asks the opposite question.
  - kind: fix
    ask: Fix it.
    text: covers = v[0]*w[1] {{!=}} v[1]*w[0]
    tiles:
    - t: +
      note: That adds the products. It never compares them.
    - t: '>'
      note: Smaller is just as good as bigger. Only equal is bad.
    reply: The products are 5 and 6. They differ, so the arrows cover the map.
    typed:
    - covers = v[1]*w[0] != v[0]*w[1]
    - covers = v[0]*w[1] - v[1]*w[0] != 0
    - covers = not (v[0]*w[1] == v[1]*w[0])
    - covers = v[0]*w[1] != w[0]*v[1]
    slips:
    - t: covers = v == w
      note: That asks if the two lists are identical.
    - t: covers = True
      note: Right for this pair, wrong for the next one.
  - kind: choice
    ask: Why did it say False?
    right:
    - It asks if they share a line
    wrong:
    - t: The arrows are too close together
      note: Close is fine. Only the very same line is trouble.
    - t: '[3, 5] is a stretch of [1, 2]'
      note: '[1, 2] tripled is [3, 6].'
    reply: '`==` says True when the products match, and that means one line.'
  format: steps
  prompt: The test should say whether these two arrows cover the whole map. They do.
  reference_answer: Different products mean different lines, so the test has to ask whether they differ.
  difficulty: 2
  case_of: covers-the-map
- key: covers-the-map-3
  concept: vector-span
  kind: check
  dimension: application
  code:
  - v, w = [2, -3], [-4, 6]
  - covers = v[0]*w[1] != v[1]*w[0]
  - 'print(covers)        # False'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - 2 × 6 and −3 × −4 are both 12
    wrong:
    - t: One leans right, the other left
      note: So do [1, 1] and [−1, 1], and they cover the whole map.
    - t: One of the numbers is negative
      note: Signs don’t decide it. The two products do.
    reply: 'Matching products mean one line: the second arrow is −2 of the first.'
  format: steps
  prompt: The test says these two arrows only cover one line.
  reference_answer: 2 × 6 = 12 and −3 × −4 = 12. They match, so both arrows share a line.
  difficulty: 2
  case_of: covers-the-map
- key: span-recall-1
  concept: vector-span
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    The whole map:
    - '[1, 0] and [1, 1]'
    - '[2, 1] and [−1, 2]'
    One line:
    - '[1, 2] and [3, 6]'
    - '[2, −1] and [−4, 2]'
  replies:
  - piece: '[2, −1] and [−4, 2]'
    note: The second is −2 of the first. Backward is still the same line.
  format: sort
  prompt: What can two arrows on a flat map reach together?
  reference_answer: They reach the whole map unless one is a stretch of the other.
  difficulty: 1
- key: span-recall-2
  concept: vector-span
  kind: end_check
  stage: recall
  dimension: recall
  text: 2 × [1, 0] + 3 × [1, 1] = [{{5}}, {{3}}]
  decoys:
  - '2'
  - '6'
  - '4'
  format: blanks
  prompt: Fill in the mix.
  reference_answer: '[2, 0] + [3, 3] = [5, 3].'
  difficulty: 1
- key: span-apply-1
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: a × [2, 1] + b × [1, 1] = [7, 5]. What is **a**?
  reference_answer: '2a + b = 7 and a + b = 5. Take the second from the first: a = 2, so b = 3.'
  difficulty: 2
- key: span-distinguish-1
  concept: vector-span
  kind: end_check
  stage: distinguish
  dimension: analysis
  options:
  - text: '[−1, 3]'
    correct: true
  - text: '[−6, 2]'
    note: That’s −2 × [3, −1]. It stays on the same line.
  - text: '[0.3, −0.1]'
    note: That’s a tenth of [3, −1]. It stays on the same line.
  format: choice
  prompt: You have the arrow [3, −1]. Which second arrow would let you reach the whole map?
  reference_answer: 'Cross-multiply: 3 × 3 = 9 and −1 × −1 = 1. They differ, so these are two lines.'
  difficulty: 3
- key: span-transfer-1
  concept: vector-span
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: '[2, 2]'
    correct: true
  - text: '[3, 9]'
    note: One of each makes exactly that.
  - text: '[0.5, 1.5]'
    note: Half of can A.
  format: choice
  prompt: 'A paint shop mixes from two cans, [red, white]: can A is [1, 3] and can B is [2, 6]. Which color can
    it never make?'
  reference_answer: Both cans have three parts white to one part red, and so has every mix of them.
  difficulty: 3
- key: limits-recall-1
  concept: search-limits
  kind: end_check
  stage: recall
  dimension: recall
  text: The smallest is {{−3}} and the largest is {{3}}.
  decoys:
  - '4'
  - −4
  - '0'
  format: blanks
  prompt: Which amounts does `range(-3, 4)` try?
  reference_answer: '`range` starts at its first number and stops one before its last.'
  difficulty: 1
- key: limits-apply-1
  concept: search-limits
  kind: end_check
  stage: apply
  dimension: application
  answer: 8
  tolerance: 0
  format: numeric
  prompt: The goal needs 7 of one arrow and −2 of the other. What is the smallest last number that works in `range(-5,
    ?)`?
  reference_answer: It has to try 7, and `range` stops one before its last number.
  difficulty: 2
- key: limits-distinguish-1
  concept: search-limits
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    It can’t be done:
    - Both arrows lie on a line that misses the goal
    - No arrow has any comedy, and the goal has
    The search was short:
    - We tried amounts up to 5
    - We tried whole amounts only
  replies:
  - piece: No arrow has any comedy, and the goal has
    note: Zero comedy, however you mix it. That’s a real “can’t”.
  format: sort
  prompt: Somebody says “it can’t be done”. Which reasons show that, and which only show that the search was short?
  reference_answer: A real “can’t” comes from the arrows. A short search comes from the amounts.
  difficulty: 3
- key: limits-transfer-1
  concept: search-limits
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: No code up to 4999 opens it
    correct: true
  - text: The lock has no working code
    note: It never tried 5000 to 9999.
  - text: The lock needs a longer code
    note: It may, but this doesn’t show it.
  format: choice
  prompt: A script checks all four-digit codes from 0000 up and stops at 4999. It says no code opens the lock. What
    is the fair conclusion?
  reference_answer: Half of the codes were never tried.
  difficulty: 2
- key: limits-connect-1
  concept: search-limits
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - tried = range(-5, 6)
  - found = any(3 * a == 7 for a in tried)
  - print("possible" if found else "impossible")
  wrong: 2
  fix: print("possible" if found else "not among these")
  decoys:
  - print("impossible" if found else "possible")
  - print("possible")
  replies:
  - piece: print("impossible" if found else "possible")
    note: 'Now it says “possible” just because the search failed. That’s luck here: 0 × a = 7 would get the same
      answer.'
  - piece: print("possible")
    note: It never looks at the search any more.
  format: fix
  prompt: No whole number works for 3 × a = 7, but a = 7 / 3 does. The program says “impossible”. Fix the line that
    claims more than the search has shown.
  reference_answer: A search that finds nothing only speaks about what it tried.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: vector-arithmetic -->
<!-- short -->

<!-- task: back-to-adding -->

<!-- task: back-to-arrows -->

<!-- task: back-to-code -->

## Can you get there from here? {#span}
<!-- locator: Idea 2 -->
<!-- concept: vector-span -->
<!-- short -->

Your only moves are [1, 0] and [1, 1]. Stretch them by any amount, even backward, then add.

<!-- figure: 1 -->

### Paint the map
Each dial says how much of an arrow to use. Every spot you land on leaves paint.

<!-- figure: 2 -->

### What the paint showed
Before you lined them up, the paint could go anywhere. After, it stayed on one line.

<!-- figure: 3 -->

### The film no template fits
CineMatch builds every film by mixing two templates, [2, 1] and [4, 2].

<!-- figure: 4 -->

### Same line? Ask Python
It’s the cross-multiply trick for equal fractions. If the two products match, the arrows share a line.

<!-- figure: 5 -->

<!-- task: reach-it -->

<!-- task: find-the-recipe -->

<!-- task: one-more-number -->

## Not found isn’t impossible {#limits}
<!-- locator: Idea 3 -->
<!-- concept: search-limits -->
<!-- short -->

The dials below start at 0 and stop at 5. The star is at [−2, 3].

<!-- figure: 1 -->

<!-- task: the-search-missed-it -->

<!-- task: what-false-proves -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: vector-span -->
<!-- short -->

<!-- task: covers-the-map -->

<!-- task: the-test-says-yes -->

### The wasted slot
Two arrows on different lines can mix their way to any spot on a flat map.

The template [4, 2] wasted a slot. Now take three arrows, no two on one line. Could one still be wasted?

## Every spot a mix can reach {#full-span}
<!-- locator: Full text -->

Take two arrows. Stretch each one by some amount, forward or backward, and add the results. That is a **mix**, or a linear combination: `a × [1, 0] + b × [1, 1]`.

All the spots that mixes can reach make up the **span** of the arrows. On a flat map there are only two outcomes for two arrows that aren’t zero:

- They lie on **different lines**. Then the span is the whole map.
- They lie on **one line**. Then the span is that line, however long the arrows are.

To see which, cross-multiply. For `v` and `w`, compare `v[0]*w[1]` with `v[1]*w[0]`. If the two products match, one arrow is a stretch of the other. It’s the test for equal fractions: 2/1 and 4/2.

To find the amounts, write one equation for each place. To make [5, 3] from [1, 1] and [1, −1], you need a + b = 5 and a − b = 3. Add them and b vanishes: 2a = 8, so a = 4 and b = 1. Always check by putting the amounts back.

With three numbers in each list, the map has three directions. Two arrows then only reach a flat sheet inside it. You need three arrows, and none of them may be a mix of the others.

## Not found isn’t impossible {#full-limits}
<!-- locator: Full text -->

A computer can look for a mix by trying amounts. If it finds one, you’re done: the spot can be reached. If it finds nothing, you only know about the amounts it tried.

Two limits hide in almost every search:

1. **Direction.** `range(0, 6)` never tries a negative amount. The spot [0, 5] needs −5 of [1, 0].
2. **Size.** `range(-5, 6)` stops at 5. The spot [9, 9] needs 9 of [1, 1]. And `range` stops one before its last number, so `range(-9, 9)` still misses it.

So before you believe a “no”, ask two things. What did it try? What did it leave out? If you can work out the amounts by hand, do that first and check whether the search could ever get there.

Sometimes the limit is real. You can’t put −2 eggs into a cake. Then “can’t be reached” is the right answer, and the reason is the limit, not the arrows.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Vector equations and spans](https://textbooks.math.gatech.edu/ila/spans.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can turn.
- [Vectors and linear combinations](https://understandinglinearalgebra.org/sec-vectors-lin-combs.html) in Understanding Linear Algebra by David Austin, an open textbook.
