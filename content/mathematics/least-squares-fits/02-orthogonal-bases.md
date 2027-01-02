---
slug: orthogonal-bases
title: 'Orthogonal bases: no double count'
objectives:
- Rebuild an arrow from its projections
- Tell which pairs of lines allow that, with one dot product
- Turn any direction into one that crosses it at a right angle
concepts:
- orthogonal-bases
exercises:
- key: add-two-shadows
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - Work out each shadow on its own.
  - Add them, place by place.
  - Compare with the arrow you started from.
  parts:
  - kind: choice
    ask: The shadow on [1, 1]?
    right:
    - '[4, 4]'
    wrong:
    - t: '[8, 8]'
      note: Divide by [1, 1] · [1, 1], which is 2.
    - t: '[1, −1]'
      note: That’s the one on [1, −1].
    reply: 8 / 2 × [1, 1].
  - kind: choice
    ask: And on [1, −1]?
    right:
    - '[1, −1]'
    wrong:
    - t: '[2, −2]'
      note: Divide by [1, −1] · [1, −1], which is 2.
    - t: '[4, 4]'
      note: That’s the one on [1, 1].
    reply: 2 / 2 × [1, −1].
  - kind: choice
    ask: Do they add up to the arrow?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Add them up: [5, 3].'
    reply: '[4, 4] + [1, −1] = [5, 3], and [1, 1] · [1, −1] = 0.'
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: 'Cast [5, 3] on two lines: through [1, 1], and through [1, −1]. Then add the two shadows.'
  reference_answer: '[4, 4] + [1, −1] = [5, 3]. The lines cross at a right angle, so nothing is missing and nothing
    counts twice.'
  difficulty: 2
- key: add-two-shadows-2
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - Work out each shadow on its own.
  - Add them, place by place.
  - Compare with the arrow you started from.
  parts:
  - kind: choice
    ask: The shadow on [1, 0]?
    right:
    - '[3, 0]'
    wrong:
    - t: '[6, 0]'
      note: Divide by [1, 0] · [1, 0], which is 1.
    - t: '[2, 2]'
      note: That’s the one on [1, 1].
    reply: 3 / 1 × [1, 0].
  - kind: choice
    ask: And on [1, 1]?
    right:
    - '[2, 2]'
    wrong:
    - t: '[4, 4]'
      note: Divide by [1, 1] · [1, 1], which is 2.
    - t: '[3, 0]'
      note: That’s the one on [1, 0].
    reply: 4 / 2 × [1, 1].
  - kind: choice
    ask: Do they add up to the arrow?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: 'Add them up: [5, 2].'
    reply: '[3, 0] + [2, 2] = [5, 2]. The two lines don’t cross at a right angle: [1, 0] · [1, 1] = 1.'
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: 'Cast [3, 1] on two lines: through [1, 0], and through [1, 1]. Then add the two shadows.'
  reference_answer: '[3, 0] + [2, 2] = [5, 2]. The lines are slanted to each other, so they share something, and
    it was counted twice.'
  difficulty: 2
  case_of: add-two-shadows
- key: add-two-shadows-3
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - Work out each shadow on its own.
  - Add them, place by place.
  - Compare with the arrow you started from.
  parts:
  - kind: choice
    ask: The shadow on [1, 2]?
    right:
    - '[1, 2]'
    wrong:
    - t: '[5, 10]'
      note: Divide by [1, 2] · [1, 2], which is 5.
    - t: '[4, −2]'
      note: That’s the one on [2, −1].
    reply: 5 / 5 × [1, 2].
  - kind: choice
    ask: And on [2, −1]?
    right:
    - '[4, −2]'
    wrong:
    - t: '[20, −10]'
      note: Divide by [2, −1] · [2, −1], which is 5.
    - t: '[1, 2]'
      note: That’s the one on [1, 2].
    reply: 10 / 5 × [2, −1].
  - kind: choice
    ask: Do they add up to the arrow?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Add them up: [5, 0].'
    reply: '[1, 2] + [4, −2] = [5, 0], and [1, 2] · [2, −1] = 0.'
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: 'Cast [5, 0] on two lines: through [1, 2], and through [2, −1]. Then add the two shadows.'
  reference_answer: '[1, 2] + [4, −2] = [5, 0]. The lines cross at a right angle, so nothing is missing and nothing
    counts twice.'
  difficulty: 2
  case_of: add-two-shadows
- key: which-pairs-work
  concept: orthogonal-bases
  kind: check
  dimension: application
  groups:
    They add up:
    - '[1, 0] and [0, 1]'
    - '[2, 1] and [−1, 2]'
    - '[3, −3] and [1, 1]'
    They don’t:
    - '[1, 0] and [1, 1]'
    - '[2, 1] and [1, 2]'
  replies:
  - piece: '[2, 1] and [1, 2]'
    note: 2 + 2 = 4. That isn’t a right angle.
  - piece: '[3, −3] and [1, 1]'
    note: 3 − 3 = 0. Length doesn’t matter.
  format: sort
  prompt: On which pairs of lines do the shadows of any arrow add up to that arrow?
  reference_answer: Dot each pair. 0 means a right angle, and then shadows add up.
  difficulty: 2
- key: which-pairs-work-2
  concept: orthogonal-bases
  kind: check
  dimension: application
  groups:
    They add up:
    - '[4, 1] and [1, −4]'
    - '[0, 5] and [2, 0]'
    They don’t:
    - '[1, 3] and [3, 1]'
    - '[1, 0] and [−1, 1]'
    - '[2, 2] and [1, 0]'
  replies:
  - piece: '[1, 0] and [−1, 1]'
    note: −1 + 0 = −1. That isn’t a right angle.
  - piece: '[0, 5] and [2, 0]'
    note: One is straight up, the other lies flat.
  format: sort
  prompt: On which pairs of lines do the shadows of any arrow add up to that arrow?
  reference_answer: Dot each pair. 0 means a right angle, and then shadows add up.
  difficulty: 2
  case_of: which-pairs-work
- key: which-pairs-work-3
  concept: orthogonal-bases
  kind: check
  dimension: application
  groups:
    They add up:
    - '[1, 2] and [−4, 2]'
    - '[5, 0] and [0, −1]'
    They don’t:
    - '[1, 2] and [2, 4]'
    - '[3, 1] and [1, 1]'
    - '[0, 1] and [1, 1]'
  replies:
  - piece: '[1, 2] and [2, 4]'
    note: That’s the same line twice, so everything along it counts twice.
  - piece: '[1, 2] and [−4, 2]'
    note: −4 + 4 = 0.
  format: sort
  prompt: On which pairs of lines do the shadows of any arrow add up to that arrow?
  reference_answer: Dot each pair. 0 means a right angle, and then shadows add up.
  difficulty: 2
  case_of: which-pairs-work
- key: rebuild-the-taste
  concept: orthogonal-bases
  kind: check
  dimension: application
  code:
  - 'def cast(b, a):'
  - '    return (a @ b) / (a @ a) * a'
  - leo = np.array([1, 4])
  - u = np.array([1, 1])
  - v = np.array([0, 1])
  - 'print(cast(leo, u) + cast(leo, v))   # [2.5 6.5]'
  solved:
  - Work out one shadow on paper.
  - Dot what’s left over with the line’s arrow.
  - If that isn’t 0, find the line that did it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 5
    miss: '`cast` is right, and so is Leo. Look at the two lines together: what is `u @ v`?'
    reply: 'Line 5 picks a line that isn’t at a right angle to `u`: 0 + 1 = 1.'
  - kind: fix
    ask: Fix it.
    text: v = np.array([{{1, -1}}])
    tiles:
    - t: 1, 0
      note: 1 + 0 = 1. Still slanted to `u`.
    - t: 2, 2
      note: That’s the same line as `u`, so everything counts twice.
    reply: 1 − 1 = 0. The shadows are [2.5, 2.5] and [−1.5, 1.5], and they add up to [1, 4].
    typed:
    - v = np.array([-1, 1])
    - v = np.array([2, -2])
    - v = np.array([-2, 2])
    - v = np.array([3, -3])
    slips:
    - t: v = np.array([-1, -1])
      note: That’s the same line as `u`, pointing the other way.
  - kind: choice
    ask: Why did it come out too long?
    right:
    - Two slanted lines share something
    wrong:
    - t: The length of `a` was counted twice
      note: '`cast` divides by `a @ a`, so the lengths are fine.'
    - t: It divided by the wrong arrow
      note: The arrow it divides by is the right one.
    - t: The leftover was never taken
      note: The leftover is fine here.
    reply: Going up is partly going along [1, 1] too. That part was added twice.
  format: steps
  prompt: CineMatch stores only two shadows of each taste, and adds them to get it back. For Leo, [1, 4], that fails.
  reference_answer: Shadows only add up on lines that cross at a right angle.
  difficulty: 2
- key: rebuild-the-taste-2
  concept: orthogonal-bases
  kind: check
  dimension: application
  code:
  - 'def cast(b, a):'
  - '    return (a @ b) / (a @ a) * a'
  - tess = np.array([4, 3])
  - u = np.array([2, 1])
  - v = np.array([1, 2])
  - 'print(cast(tess, u) + cast(tess, v))   # [6.4 6.2]'
  solved:
  - Work out one shadow on paper.
  - Dot what’s left over with the line’s arrow.
  - If that isn’t 0, find the line that did it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 5
    miss: '`cast` is right, and so is Tess. Look at the two lines together: what is `u @ v`?'
    reply: 'Line 5 swaps the numbers and forgets the minus: 2 + 2 = 4.'
  - kind: fix
    ask: Fix it.
    text: v = np.array([{{-1, 2}}])
    tiles:
    - t: 2, 1
      note: That’s the same line as `u`.
    - t: -1, -2
      note: −2 − 2 = −4. Only one of them should have the minus.
    reply: −2 + 2 = 0. The shadows are [4.4, 2.2] and [−0.4, 0.8].
    typed:
    - v = np.array([1, -2])
    - v = np.array([-2, 4])
    - v = np.array([2, -4])
    slips:
    - t: v = np.array([-2, 1])
      note: −4 + 1 = −3. Swap the numbers as well.
    - t: v = np.array([0, 1])
      note: 0 + 1 = 1. Still slanted to `u`.
  - kind: choice
    ask: Why did it come out too long?
    right:
    - Two slanted lines share something
    wrong:
    - t: The length of `a` was counted twice
      note: '`cast` divides by `a @ a`, so the lengths are fine.'
    - t: It divided by the wrong arrow
      note: The arrow it divides by is the right one.
    - t: The leftover was never taken
      note: The leftover is fine here.
    reply: '[2, 1] and [1, 2] both point up and to the right. What they share was added twice.'
  format: steps
  prompt: The same idea with other lines. Tess is [4, 3], and [4, 3] should come back.
  reference_answer: 'To cross [2, 1] at a right angle, swap its numbers and flip one sign: [−1, 2].'
  difficulty: 2
  case_of: rebuild-the-taste
- key: back-to-one-projection
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the line’s arrow dotted with itself.
  parts:
  - kind: number
    ask: How many of the line’s arrow is it?
    right: 4
    reply: 8 / 2 = 4, so the projection is [4, 4].
    slips:
    - t: 8
      note: Divide that by [1, 1] · [1, 1], which is 2.
  format: steps
  prompt: What is the projection of [6, 2] onto the line through [1, 1]?
  reference_answer: 8 / 2 = 4, so it’s [4, 4].
  difficulty: 2
- key: back-to-one-projection-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the line’s arrow dotted with itself.
  parts:
  - kind: number
    ask: How many of the line’s arrow is it?
    right: 3
    reply: 15 / 5 = 3, so the projection is [6, 3].
    slips:
    - t: 15
      note: Divide that by [2, 1] · [2, 1], which is 5.
  format: steps
  prompt: What is the projection of [7, 1] onto the line through [2, 1]?
  reference_answer: 15 / 5 = 3, so it’s [6, 3].
  difficulty: 2
  case_of: back-to-one-projection
- key: back-to-one-projection-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the line’s arrow dotted with itself.
  parts:
  - kind: number
    ask: How many of the line’s arrow is it?
    right: 3
    reply: 15 / 5 = 3, so the projection is [3, 6].
    slips:
    - t: 15
      note: Divide that by [1, 2] · [1, 2], which is 5.
  format: steps
  prompt: What is the projection of [1, 7] onto the line through [1, 2]?
  reference_answer: 15 / 5 = 3, so it’s [3, 6].
  difficulty: 2
  case_of: back-to-one-projection
- key: back-to-crossing-it
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Dot each one with it.
  - A right angle gives exactly 0.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[−1, 2]'
    wrong:
    - t: '[1, 2]'
      note: 2 + 2 = 4. The numbers are swapped, and one sign still has to flip.
    - t: '[−2, −1]'
      note: −4 − 1 = −5. That’s the same line, pointing backward.
    reply: 2 × −1 + 1 × 2 = 0.
  format: steps
  prompt: Which arrow crosses [2, 1] at a right angle?
  reference_answer: '[2, 1] · [−1, 2] = 0.'
  difficulty: 2
- key: back-to-crossing-it-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Dot each one with it.
  - A right angle gives exactly 0.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[1, −3]'
    wrong:
    - t: '[1, 3]'
      note: 3 + 3 = 6. The numbers are swapped, and one sign still has to flip.
    - t: '[3, −1]'
      note: 9 − 1 = 8. The sign is flipped, and the numbers aren’t swapped.
    reply: 3 × 1 + 1 × −3 = 0.
  format: steps
  prompt: Which arrow crosses [3, 1] at a right angle?
  reference_answer: '[3, 1] · [1, −3] = 0.'
  difficulty: 2
  case_of: back-to-crossing-it
- key: back-to-crossing-it-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Dot each one with it.
  - A right angle gives exactly 0.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[−4, 1]'
    wrong:
    - t: '[4, 1]'
      note: 4 + 4 = 8. The numbers are swapped, and one sign still has to flip.
    - t: '[−1, −4]'
      note: −1 − 16 = −17. That’s the same line, pointing backward.
    reply: 1 × −4 + 4 × 1 = 0.
  format: steps
  prompt: Which arrow crosses [1, 4] at a right angle?
  reference_answer: '[1, 4] · [−4, 1] = 0.'
  difficulty: 2
  case_of: back-to-crossing-it
- key: back-to-two-walks
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-1, 8]
    y: [-2, 5]
    arrows:
    - at: [3, 3]
      t: '[3, 3]'
    - at: [4, 2]
      from: [3, 3]
      tone: active
  solved:
  - Add place by place.
  parts:
  - kind: choice
    ask: Where?
    right:
    - '[4, 2]'
    wrong:
    - t: '[2, 4]'
      note: That takes the second walk away.
    - t: '[4, 4]'
      note: The second walk goes down by 1.
    reply: '[3, 3] + [1, −1] = [4, 2].'
  format: steps
  prompt: First walk [3, 3], then [1, −1]. Where do you end up, starting at [0, 0]?
  reference_answer: '[3, 3] + [1, −1] = [4, 2].'
  difficulty: 2
- key: back-to-two-walks-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-1, 8]
    y: [-2, 5]
    arrows:
    - at: [2, -1]
      t: '[2, −1]'
    - at: [3, 1]
      from: [2, -1]
      tone: active
  solved:
  - Add place by place.
  parts:
  - kind: choice
    ask: Where?
    right:
    - '[3, 1]'
    wrong:
    - t: '[1, −3]'
      note: That takes the second walk away.
    - t: '[3, 3]'
      note: 'Start at −1 and go 2 up: that’s 1.'
    reply: '[2, −1] + [1, 2] = [3, 1].'
  format: steps
  prompt: First walk [2, −1], then [1, 2]. Where do you end up, starting at [0, 0]?
  reference_answer: '[2, −1] + [1, 2] = [3, 1].'
  difficulty: 2
  case_of: back-to-two-walks
- key: back-to-two-walks-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-1, 8]
    y: [-2, 5]
    arrows:
    - at: [4, 0]
      t: '[4, 0]'
    - at: [7, 3]
      from: [4, 0]
      tone: active
  solved:
  - Add place by place.
  parts:
  - kind: choice
    ask: Where?
    right:
    - '[7, 3]'
    wrong:
    - t: '[1, −3]'
      note: That takes the second walk away.
    - t: '[7, 7]'
      note: The first walk goes 0 up.
    reply: '[4, 0] + [3, 3] = [7, 3].'
  format: steps
  prompt: First walk [4, 0], then [3, 3]. Where do you end up, starting at [0, 0]?
  reference_answer: '[4, 0] + [3, 3] = [7, 3].'
  difficulty: 2
  case_of: back-to-two-walks
- key: basis-claims
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - Take two lines, and one arrow.
  - Work out both projections and compare.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: It’s the rule for right triangles.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers show it for [4, 2] on [1, 1] and [1, −1]?
    right:
    - 18 + 2 = 20
    wrong:
    - t: 6 + 0 = 6
      note: That adds the numbers in the lists. Square them first.
    - t: 16 + 4 = 20
      note: That’s the arrow itself. The two projections are [3, 3] and [1, −1].
    reply: '[3, 3] is 18, [1, −1] is 2, and [4, 2] is 16 + 4 = 20.'
  format: steps
  prompt: '**Claim:** take an arrow with two numbers, and two lines that cross at a right angle. The squared lengths
    of its two projections add up to its own squared length.'
  reference_answer: The two projections are the short sides of a right triangle, and the arrow is the long one.
  difficulty: 2
- key: basis-claims-2
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - Take two lines, and one arrow.
  - Work out both projections and compare.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It can come out shorter too.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which arrow shows it on [1, 0] and [1, 1]?
    right:
    - '[0, 1]'
    wrong:
    - t: '[1, 0]'
      note: Its projections are [1, 0] and [0.5, 0.5]. That’s too long.
    - t: '[4, 2]'
      note: Its projections are [4, 0] and [3, 3]. That’s too long.
    reply: Its projections are [0, 0] and [0.5, 0.5]. Together they’re shorter than [0, 1].
  format: steps
  prompt: '**Claim:** on slanted lines, the two projections add up to something longer than the arrow.'
  reference_answer: On slanted lines the sum is wrong. Sometimes it’s too long, sometimes too short.
  difficulty: 2
  case_of: basis-claims
- key: basis-claims-3
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - Take two lines, and one arrow.
  - Work out both projections and compare.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Two directions reach only a flat sheet.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which arrow breaks it on [1, 0, 0] and [0, 1, 0]?
    right:
    - '[2, 5, 4]'
    wrong:
    - t: '[2, 5, 0]'
      note: The two give [2, 5, 0], and that’s all of it.
    - t: '[0, 0, 0]'
      note: There’s nothing to lose here.
    reply: The two give [2, 5, 0]. The 4 is gone.
  format: steps
  prompt: '**Claim:** an arrow with **three** numbers can be rebuilt from two projections, if the lines cross at
    a right angle.'
  reference_answer: Three numbers need three crossed directions.
  difficulty: 2
  case_of: basis-claims
- key: make-it-cross
  concept: orthogonal-bases
  kind: check
  dimension: application
  code:
  - 'def crossing(a):'
  - '    return np.array([a[1], a[0]])'
  - u = np.array([2, 1])
  - 'print(crossing(u) @ u)    # 4'
  solved:
  - Try it with [2, 1] on paper.
  - Dot the result with what you put in.
  - It has to be 0.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'The test at the end is the right one: it should print 0. Which line builds the new arrow?'
    reply: Line 2 swaps the two numbers and forgets the minus.
  - kind: fix
    ask: Fix it.
    text: return np.array([{{-a[1]}}, a[0]])
    tiles:
    - t: a[1] - 1
      note: 'Taking 1 away isn’t the same as flipping the sign: [0, 2] · [2, 1] = 2.'
    - t: -a[0]
      note: '[−2, 2] · [2, 1] = −2. You need the other number.'
    reply: '[−1, 2] · [2, 1] = −2 + 2 = 0.'
    typed:
    - return np.array([a[1], -a[0]])
    - return np.array([-a[1], a[0]]) * 2
    slips:
    - t: return np.array([-a[1], -a[0]])
      note: Both signs are flipped, so it’s −4. Flip only one.
    - t: return -a
      note: That’s the same line, pointing backward.
  - kind: choice
    ask: Why does swapping and flipping always work?
    right:
    - The two products are the same, with opposite signs
    wrong:
    - t: The new arrow is just as long
      note: It is. But many arrows are as long, and only two of them cross at a right angle.
    - t: The first number is always larger
      note: It works for [1, 2] as well.
    reply: −1 × 2 and 2 × 1 cancel out, and so it goes for any arrow.
  format: steps
  prompt: CineMatch needs a second direction for any first one. It should cross the first one at a right angle.
  reference_answer: Swap the two numbers and flip one sign.
  difficulty: 2
- key: make-it-cross-2
  concept: orthogonal-bases
  kind: check
  dimension: application
  code:
  - u = np.array([1, 1])
  - v = np.array([4, 0])
  - 'on_u = (v @ u) / (u @ u) * u   # [2. 2.]'
  - 'w = v - on_u              # [2. -2.]'
  - 'print(w @ u)              # 0.0'
  solved:
  - Try it with [2, 1] on paper.
  - Dot the result with what you put in.
  - It has to be 0.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Why do `u` and `w` make a good pair?
    right:
    - What’s left over crosses the line at a right angle
    wrong:
    - t: '`w` is shorter than `v`'
      note: It is. That isn’t what makes them a good pair.
    - t: '`u` and `v` already were one'
      note: '[1, 1] · [4, 0] = 4. They were slanted.'
    reply: That’s what makes it the closest spot. So `w` shares nothing with `u`.
  format: steps
  prompt: A teammate starts from two slanted directions. They take the projection out of the second one, and use
    what’s left.
  reference_answer: Take the projection out, and what’s left crosses the first direction. That turns any two different
    directions into an orthogonal pair.
  difficulty: 2
  case_of: make-it-cross
- key: shadows-recall-1
  concept: orthogonal-bases
  kind: end_check
  stage: recall
  dimension: application
  answer: -6
  tolerance: 0
  format: numeric
  prompt: You want the shadows on [3, 1] and on [2, k] to add up to the arrow again, for every arrow. What must
    k be?
  reference_answer: 'The lines have to cross at a right angle: 3 × 2 + 1 × k = 0, so k = −6.'
  difficulty: 2
- key: shadows-apply-1
  concept: orthogonal-bases
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{4}}, {{3}}]'
  decoys:
  - '5'
  - '2'
  - '0'
  format: blanks
  prompt: The shadows of an arrow on [1, 2] and on [2, −1] are [2, 4] and [2, −1]. What is the arrow?
  reference_answer: '[1, 2] · [2, −1] = 0, so the shadows add up: [2, 4] + [2, −1] = [4, 3].'
  difficulty: 2
- key: shadows-distinguish-1
  concept: orthogonal-bases
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    The arrow:
    - Lines through [1, 0] and [0, 3]
    - Lines through [1, 1] and [2, −2]
    Something else:
    - Lines through [1, 1] and [1, 2]
  format: sort
  prompt: An arrow is cast on two lines, and the two shadows are added. What comes out?
  reference_answer: Dot the two directions. Only 0 works.
  difficulty: 2
- key: shadows-transfer-1
  concept: orthogonal-bases
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Football counts twice
    correct: true
  - text: Two questions are too few
    note: The number of questions isn’t the trouble.
  - text: Scores can’t be added
    note: They can, if the questions ask for different things.
  format: choice
  prompt: A survey asks “Do you like sport?” and “Do you like football?”, and a program adds the two scores. What’s
    the trouble?
  reference_answer: Like slanted lines, the two questions share something.
  difficulty: 3
- key: shadows-connect-1
  concept: orthogonal-bases
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - u = np.array([2, 0])
  - v = np.array([0, 1])
  - adds_up = np.isclose(u @ u, v @ v)
  wrong: 2
  fix: adds_up = np.isclose(u @ v, 0)
  decoys:
  - adds_up = u[0] * v[1] != u[1] * v[0]
  - adds_up = np.isclose(u @ v, 1)
  replies:
  - piece: adds_up = u[0] * v[1] != u[1] * v[0]
    note: That only asks for two different lines. [1, 0] and [1, 1] pass, and their shadows count something twice.
  - piece: adds_up = np.isclose(u @ v, 1)
    note: At a right angle the dot product is 0, not 1.
  format: fix
  prompt: Do the shadows on u and v add up to the arrow again? For [2, 0] and [0, 1] they do, but the program says
    False.
  reference_answer: How long the two arrows are doesn’t matter. They have to cross at a right angle.
  difficulty: 3
---
## Bring Maya back {#adding}
<!-- locator: Idea 1 -->
<!-- concept: orthogonal-bases -->
<!-- short -->

Maya is at [4, 2]. CineMatch stores only two things about her: her projection onto one line, and her projection onto another.

Later it adds the two, and hopes to get Maya back.

<!-- figure: 1 -->

### Build her out of two arrows
Leave projections alone for a moment. How much of [1, 1] and how much of [1, −1] do you need to get to Maya?

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: add-two-shadows -->

<!-- task: which-pairs-work -->

<!-- task: basis-claims -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: orthogonal-projection -->
<!-- short -->

<!-- task: back-to-one-projection -->

<!-- task: back-to-crossing-it -->

<!-- task: back-to-two-walks -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: orthogonal-bases -->
<!-- short -->

<!-- task: rebuild-the-taste -->

<!-- task: make-it-cross -->

### Tell a friend
On lines that cross at a right angle, projections add up to the whole arrow. On slanted lines, something counts twice.

Next puzzle: Maya rated four films, and no straight line goes through all four ratings. **Which line is the least wrong?**

## Bring Maya back {#full-adding}
<!-- locator: Full text -->

Cast an arrow on two lines and add the two projections, or shadows. Do you get the arrow back?

Only if the lines cross at a right angle. Two such directions are called an **orthogonal basis**: a basis, because they reach every arrow, and orthogonal, because they cross at a right angle. On [1, 1] and [1, −1], Maya’s [4, 2] has the shadows [3, 3] and [1, −1], and they add up to [4, 2].

On [1, 0] and [1, 1], the shadows are [4, 0] and [3, 3]. Together they make [7, 3], which is too much. Going along [1, 1] is partly going across, so that part gets counted twice.

It’s like two people counting guests at two doors. If the doors are far apart, you can add the counts. If some guests walk through both, you can’t.

To find a line that crosses [2, 1] at a right angle, swap the numbers and flip one sign: [−1, 2]. This trick works in two dimensions, and the dot product checks it: −2 + 2 = 0.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Orthogonal sets](https://textbooks.math.gatech.edu/ila/orthogonal-sets.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook. It goes on to three and more directions.
