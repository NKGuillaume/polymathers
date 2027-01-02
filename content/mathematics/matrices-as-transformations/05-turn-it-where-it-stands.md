---
slug: turn-it-where-it-stands
title: Turn it where it stands
objectives:
- Turn a picture around any point you like
- Put the three steps in the right order in code
- Stretch or mirror a picture from any point, too
concepts:
- turn-in-place
exercises:
- key: back-to-the-extra-one
  concept: the-extra-one
  kind: check
  dimension: application
  plane:
    x: [-6, 6]
    y: [-3, 5]
    names:
    - across
    - up
  solved:
  - Do the step that is named first.
  - Then do the other one to what came out.
  - In code, the first step stands next to the corner.
  parts:
  - kind: place
    ask: Drag the tip to where the corner lands.
    start: [2, 1]
    right: [1, 3]
    t: corner
    reply: Doubled it’s [4, 2], and moved it’s [1, 3].
    slips:
    - t: [-2, 4]
      note: That moves first and doubles after.
    - t: [4, 2]
      note: That’s after doubling. The move still has to happen.
  - kind: choice
    ask: Which code does that?
    right:
    - '`move @ double @ corner`'
    wrong:
    - t: '`double @ move @ corner`'
      note: Here `move` stands next to the corner, so it runs first.
    - t: '`corner @ double @ move`'
      note: The corner goes last, on the right.
    reply: '`double` stands next to the corner, so it runs first.'
  format: steps
  prompt: Double everything, then move it by [−3, 1]. Where does the corner [2, 1] land?
  reference_answer: '[2, 1] doubles to [4, 2], and then moves to [1, 3].'
  difficulty: 2
- key: back-to-the-extra-one-2
  concept: the-extra-one
  kind: check
  dimension: application
  plane:
    x: [-6, 6]
    y: [-3, 5]
    names:
    - across
    - up
  solved:
  - Do the step that is named first.
  - Then do the other one to what came out.
  - In code, the first step stands next to the corner.
  parts:
  - kind: place
    ask: Drag the tip to where the corner lands.
    start: [1, 2]
    right: [2, 1]
    t: corner
    reply: Turned it’s [−2, 1], and moved it’s [2, 1].
    slips:
    - t: [-2, 5]
      note: That moves first and turns after.
    - t: [-2, 1]
      note: That’s after the turn. The move still has to happen.
  - kind: choice
    ask: Which code does that?
    right:
    - '`move @ turn @ corner`'
    wrong:
    - t: '`turn @ move @ corner`'
      note: Here `move` stands next to the corner, so it runs first.
    - t: '`move + turn + corner`'
      note: Machines run in a row with `@`.
    reply: '`turn` stands next to the corner, so it runs first.'
  format: steps
  prompt: Turn everything a quarter to the left, then move it by [4, 0]. Where does the corner [1, 2] land?
  reference_answer: '[1, 2] turns to [−2, 1], and then moves to [2, 1].'
  difficulty: 2
  case_of: back-to-the-extra-one
- key: back-to-the-extra-one-3
  concept: the-extra-one
  kind: check
  dimension: application
  plane:
    x: [-6, 6]
    y: [-3, 5]
    names:
    - across
    - up
  solved:
  - Do the step that is named first.
  - Then do the other one to what came out.
  - In code, the first step stands next to the corner.
  parts:
  - kind: place
    ask: Drag the tip to where the corner lands.
    start: [1, 3]
    right: [-3, 4]
    t: corner
    reply: Moved it’s [3, 4], and mirrored it’s [−3, 4].
    slips:
    - t: [1, 4]
      note: That mirrors first and moves after.
    - t: [3, 4]
      note: That’s after the move. The mirror still has to happen.
  - kind: choice
    ask: Which code does that?
    right:
    - '`mirror @ move @ corner`'
    wrong:
    - t: '`move @ mirror @ corner`'
      note: Here `mirror` stands next to the corner, so it runs first.
    - t: '`mirror * move * corner`'
      note: '`*` works number by number. Use `@`.'
    reply: '`move` stands next to the corner, so it runs first.'
  format: steps
  prompt: Move everything by [2, 1], then mirror it left to right. Where does the corner [1, 3] land?
  reference_answer: '[1, 3] moves to [3, 4], and then mirrors to [−3, 4].'
  difficulty: 2
  case_of: back-to-the-extra-one
- key: back-to-two-spots
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-3, 3]
    y: [-2, 4]
    names:
    - across
    - up
    arrows:
    - at: [1, 1]
      t: 1st
    - at: [-1, 2]
      t: 2nd
    machine:
      columns: [[1, 1], [-1, 2]]
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[−1, 8]'
    wrong:
    - t: '[1, 7]'
      note: The amounts got swapped. Take 2 of the first spot and 3 of the second.
    - t: '[0, 3]'
      note: That’s where [1, 1] lands. This arrow is [2, 3].
    reply: 2 × [1, 1] plus 3 × [−1, 2] is [−1, 8].
  format: steps
  prompt: A machine sends [1, 0] to [1, 1], and [0, 1] to [−1, 2]. Where does it send [2, 3]?
  reference_answer: 2 × [1, 1] plus 3 × [−1, 2] is [−1, 8].
  difficulty: 2
- key: back-to-two-spots-2
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 5]
    y: [-2, 3]
    names:
    - across
    - up
    arrows:
    - at: [0, 1]
      t: 1st
    - at: [3, 0]
      t: 2nd
    machine:
      columns: [[0, 1], [3, 0]]
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[3, 4]'
    wrong:
    - t: '[12, 1]'
      note: The amounts got swapped. Take 4 of the first spot and 1 of the second.
    - t: '[3, 1]'
      note: That’s where [1, 1] lands. This arrow is [4, 1].
    reply: 4 × [0, 1] plus 1 × [3, 0] is [3, 4].
  format: steps
  prompt: A machine sends [1, 0] to [0, 1], and [0, 1] to [3, 0]. Where does it send [4, 1]?
  reference_answer: 4 × [0, 1] plus 1 × [3, 0] is [3, 4].
  difficulty: 2
  case_of: back-to-two-spots
- key: back-to-two-spots-3
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 4]
    y: [-3, 3]
    names:
    - across
    - up
    arrows:
    - at: [2, -1]
      t: 1st
    - at: [1, 1]
      t: 2nd
    machine:
      columns: [[2, -1], [1, 1]]
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[5, 2]'
    wrong:
    - t: '[7, −2]'
      note: The amounts got swapped. Take 1 of the first spot and 3 of the second.
    - t: '[3, 0]'
      note: That’s where [1, 1] lands. This arrow is [1, 3].
    reply: 1 × [2, −1] plus 3 × [1, 1] is [5, 2].
  format: steps
  prompt: A machine sends [1, 0] to [2, −1], and [0, 1] to [1, 1]. Where does it send [1, 3]?
  reference_answer: 1 × [2, −1] plus 3 × [1, 1] is [5, 2].
  difficulty: 2
  case_of: back-to-two-spots
- key: back-to-even-steps
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - How many times [1, 3] is [3, 9]?
  - Stretch the landing spot just as much.
  parts:
  - kind: number
    ask: How far across?
    right: 12
    reply: '[3, 9] is 3 times [1, 3], so 3 × 4 = 12.'
    slips:
    - t: 4
      note: That’s where [1, 3] lands. This arrow is 3 times as long.
  - kind: number
    ask: And how far up?
    right: -3
    reply: 3 × −1 = −3.
    slips:
    - t: -1
      note: That’s for [1, 3]. Stretch it by 3.
  format: steps
  prompt: A matrix sends [1, 3] to [4, −1]. Where does it send [3, 9]?
  reference_answer: '[3, 9] is 3 × [1, 3], so it lands on 3 × [4, −1] = [12, −3].'
  difficulty: 2
- key: back-to-even-steps-2
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - How many times [3, 2] is [6, 4]?
  - Stretch the landing spot just as much.
  parts:
  - kind: number
    ask: How far across?
    right: 2
    reply: '[6, 4] is 2 times [3, 2], so 2 × 1 = 2.'
    slips:
    - t: 1
      note: That’s where [3, 2] lands. This arrow is 2 times as long.
  - kind: number
    ask: And how far up?
    right: 8
    reply: 2 × 4 = 8.
    slips:
    - t: 4
      note: That’s for [3, 2]. Stretch it by 2.
  format: steps
  prompt: A matrix sends [3, 2] to [1, 4]. Where does it send [6, 4]?
  reference_answer: '[6, 4] is 2 × [3, 2], so it lands on 2 × [1, 4] = [2, 8].'
  difficulty: 2
  case_of: back-to-even-steps
- key: back-to-even-steps-3
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - How many times [2, −1] is [−2, 1]?
  - Stretch the landing spot just as much.
  parts:
  - kind: number
    ask: How far across?
    right: -3
    reply: '[−2, 1] is −1 times [2, −1], so −1 × 3 = −3.'
    slips:
    - t: 3
      note: That’s where [2, −1] lands. This arrow points the other way.
  - kind: number
    ask: And how far up?
    right: -5
    reply: −1 × 5 = −5.
    slips:
    - t: 5
      note: That’s for [2, −1]. Stretch it by −1.
  format: steps
  prompt: A matrix sends [2, −1] to [3, 5]. Where does it send [−2, 1]?
  reference_answer: '[−2, 1] is −1 × [2, −1], so it lands on −1 × [3, 5] = [−3, −5].'
  difficulty: 2
  case_of: back-to-even-steps
- key: around-the-star
  concept: turn-in-place
  kind: check
  dimension: application
  plane:
    x: [-6, 6]
    y: [-4, 5]
    names:
    - across
    - up
    stars:
    - at: [2, 1]
  solved:
  - From the star, the point is [2, 0] away.
  - Turn that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [4, 1]
    right: [2, 3]
    t: point
    reply: 'Seen from the star it was [2, 0], and it turns to [0, 2]. Add the star: [2, 3].'
    slips:
    - t: [-1, 4]
      note: That turns it around the middle of the grid, [0, 0].
    - t: [0, 2]
      note: That forgets to move back by [2, 1].
  format: steps
  prompt: Make a quarter turn to the left around the star at [2, 1]. Where does the point [4, 1] land?
  reference_answer: '[4, 1] is [2, 0] from the star. Turned that’s [0, 2], so it lands on [2, 3].'
  difficulty: 2
- key: around-the-star-2
  concept: turn-in-place
  kind: check
  dimension: application
  plane:
    x: [-6, 6]
    y: [-4, 5]
    names:
    - across
    - up
    stars:
    - at: [1, 1]
  solved:
  - From the star, the point is [2, 1] away.
  - Turn that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [3, 2]
    right: [-1, 0]
    t: point
    reply: 'Seen from the star it was [2, 1], and it turns to [−2, −1]. Add the star: [−1, 0].'
    slips:
    - t: [-3, -2]
      note: That turns it around the middle of the grid, [0, 0].
    - t: [-2, -1]
      note: That forgets to move back by [1, 1].
  format: steps
  prompt: Make half a turn around the star at [1, 1]. Where does the point [3, 2] land?
  reference_answer: '[3, 2] is [2, 1] from the star. Turned that’s [−2, −1], so it lands on [−1, 0].'
  difficulty: 2
  case_of: around-the-star
- key: around-the-star-3
  concept: turn-in-place
  kind: check
  dimension: application
  plane:
    x: [-6, 6]
    y: [-4, 5]
    names:
    - across
    - up
    stars:
    - at: [-1, 2]
  solved:
  - From the star, the point is [0, 2] away.
  - Turn that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [-1, 4]
    right: [1, 2]
    t: point
    reply: 'Seen from the star it was [0, 2], and it turns to [2, 0]. Add the star: [1, 2].'
    slips:
    - t: [4, 1]
      note: That turns it around the middle of the grid, [0, 0].
    - t: [2, 0]
      note: That forgets to move back by [−1, 2].
  format: steps
  prompt: Make a quarter turn to the right around the star at [−1, 2]. Where does the point [−1, 4] land?
  reference_answer: '[−1, 4] is [0, 2] from the star. Turned that’s [2, 0], so it lands on [1, 2].'
  difficulty: 2
  case_of: around-the-star
- key: around-the-star-4
  concept: turn-in-place
  kind: check
  dimension: application
  plane:
    x: [-6, 6]
    y: [-4, 5]
    names:
    - across
    - up
    stars:
    - at: [-2, -1]
  solved:
  - From the star, the point is [3, 1] away.
  - Turn that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [1, 0]
    right: [-3, 2]
    t: point
    reply: 'Seen from the star it was [3, 1], and it turns to [−1, 3]. Add the star: [−3, 2].'
    slips:
    - t: [0, 1]
      note: That turns it around the middle of the grid, [0, 0].
    - t: [-1, 3]
      note: That forgets to move back by [−2, −1].
  format: steps
  prompt: Make a quarter turn to the left around the star at [−2, −1]. Where does the point [1, 0] land?
  reference_answer: '[1, 0] is [3, 1] from the star. Turned that’s [−1, 3], so it lands on [−3, 2].'
  difficulty: 2
  case_of: around-the-star
- key: there-and-back
  concept: turn-in-place
  kind: check
  dimension: application
  solved:
  - What has to stay put?
  - Bring that spot to the middle, because the middle never moves.
  - Afterwards, take it back.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest.
    right:
    - Move by [−5, −2]
    - Double it
    - Move by [5, 2]
    reply: Bring it to the middle, do the job, take it back.
    wrong:
    - t: Move by [10, 4]
      note: The corner waits at [0, 0], and doubling leaves it there. It only has to go back by [5, 2].
    slips:
    - t: Double it
      before: Move by [−5, −2]
      note: The job has to wait until the spot is in the middle.
    - t: Move by [5, 2]
      before: Double it
      note: Do the job first, then take it back.
  - kind: choice
    ask: Which code does that?
    right:
    - '`back @ double @ to_middle`'
    wrong:
    - t: '`to_middle @ double @ back`'
      note: That runs `back` first.
    - t: '`double @ to_middle @ back`'
      note: That goes away and comes back to where it was, and doubles last.
    reply: The first step stands next to the corner, on the far right.
  format: steps
  prompt: Double a poster without moving its corner at [5, 2].
  reference_answer: 'To the middle, double, and back: `back @ double @ to_middle`.'
  difficulty: 2
- key: there-and-back-2
  concept: turn-in-place
  kind: check
  dimension: application
  solved:
  - What has to stay put?
  - Bring that spot to the middle, because the middle never moves.
  - Afterwards, take it back.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest.
    right:
    - Move by [3, −4]
    - Turn it
    - Move by [−3, 4]
    reply: Bring it to the middle, do the job, take it back.
    wrong:
    - t: Move by [−4, 3]
      note: 'Going back means the same step the other way around: [−3, 4].'
    slips:
    - t: Turn it
      before: Move by [3, −4]
      note: The job has to wait until the spot is in the middle.
    - t: Move by [−3, 4]
      before: Turn it
      note: Do the job first, then take it back.
  - kind: choice
    ask: Which code does that?
    right:
    - '`back @ turn @ to_middle`'
    wrong:
    - t: '`turn @ back @ to_middle`'
      note: That goes there and back, and turns around the middle of the grid.
    - t: '`to_middle @ turn @ back`'
      note: That runs `back` first.
    reply: The first step stands next to the corner, on the far right.
  format: steps
  prompt: Turn a wheel in place. Its center is at [−3, 4].
  reference_answer: The center goes to the middle, gets turned, and goes back.
  difficulty: 2
  case_of: there-and-back
- key: there-and-back-3
  concept: turn-in-place
  kind: check
  dimension: application
  solved:
  - What has to stay put?
  - Bring that spot to the middle, because the middle never moves.
  - Afterwards, take it back.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest.
    right:
    - Move by [−6, 0]
    - Mirror it
    - Move by [6, 0]
    reply: Bring it to the middle, do the job, take it back.
    wrong:
    - t: Move by [3, 0]
      note: That’s only half of the way back. The line runs through [6, 0].
    slips:
    - t: Mirror it
      before: Move by [−6, 0]
      note: The job has to wait until the spot is in the middle.
    - t: Move by [6, 0]
      before: Mirror it
      note: Do the job first, then take it back.
  - kind: choice
    ask: Which code does that?
    right:
    - '`back @ mirror @ to_middle`'
    wrong:
    - t: '`mirror @ back @ to_middle`'
      note: That goes there and back, and then mirrors around the middle of the grid.
    - t: '`to_middle @ mirror @ back`'
      note: That runs `back` first.
    reply: The first step stands next to the corner, on the far right.
  format: steps
  prompt: Mirror a photo left to right, in place. The mirror line runs through [6, 0].
  reference_answer: The mirror line goes to the middle, the photo is mirrored, and it goes back.
  difficulty: 2
  case_of: there-and-back
- key: swinging-away
  concept: turn-in-place
  kind: check
  dimension: application
  code:
  - corner = np.array([3, 1, 1])
  - both = to_middle @ turn @ back
  - 'print(both @ corner)              # [-5  5  1]'
  solved:
  - Follow one point through every step.
  - Read chains from right to left.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The corner is right. Read the chain from right to left. What happens to the corner first?
    reply: Line 2 runs `back` first, and the corner flies off to [6, 2].
  - kind: fix
    ask: Fix it.
    text: both = {{back @ turn @ to_middle}}
    tiles:
    - t: turn @ to_middle @ back
      note: That goes away, comes back to where it was, and then turns around [0, 0].
    - t: back @ to_middle @ turn
      note: That turns around [0, 0] first, and the other two cancel out.
    reply: 'To the middle, turn, and back: the corner stays on [3, 1].'
    typed:
    - both = back @ (turn @ to_middle)
    - both = (back @ turn) @ to_middle
    slips:
    - t: both = to_middle @ back @ turn
      note: The two moves cancel out, so it turns around [0, 0].
  - kind: choice
    ask: Why did the poster fly off?
    right:
    - The steps ran in the wrong order
    wrong:
    - t: It never went back
      note: '`back` is in the chain. Look at when it runs.'
    - t: The turn went the wrong way
      note: Nothing turns the wrong way here.
    - t: It turned around the wrong corner
      note: Both moves use the right corner, [3, 1].
    reply: 'Read from the right: it went back before it had gone anywhere.'
  format: steps
  prompt: '`to_middle` moves by [−3, −1], `back` moves by [3, 1], and `turn` goes a quarter to the left. The poster
    should turn around its corner, so that corner should stay on [3, 1].'
  reference_answer: 'The first step stands on the right: `back @ turn @ to_middle`.'
  difficulty: 2
- key: swinging-away-2
  concept: turn-in-place
  kind: check
  dimension: application
  code:
  - corner = np.array([3, 1, 1])
  - both = turn @ to_middle
  - 'print(both @ corner)              # [0 0 1]'
  solved:
  - Follow one point through every step.
  - Read chains from right to left.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'The corner is right. Follow it: it goes to the middle, and it turns. What’s left to do?'
    reply: Line 2 leaves the corner in the middle.
  - kind: fix
    ask: Fix it.
    text: both = {{back}} @ turn @ to_middle
    tiles:
    - t: to_middle
      note: That moves it even further away, to [−3, −1].
    - t: turn
      note: Turning once more doesn’t bring it home.
    reply: 'And back to where it was: [3, 1].'
    typed:
    - both = back @ (turn @ to_middle)
    - both = (back @ turn) @ to_middle
    slips:
    - t: both = turn @ to_middle @ back
      note: That goes back too early, so it turns around [0, 0].
    - t: both = turn
      note: That turns around [0, 0], and the corner lands on [−1, 3].
  - kind: choice
    ask: Why is the poster in the middle?
    right:
    - It never went back
    wrong:
    - t: The steps ran in the wrong order
      note: The two steps that are there run in the right order.
    - t: The turn went the wrong way
      note: Nothing turns the wrong way here.
    - t: It turned around the wrong corner
      note: Both moves use the right corner, [3, 1].
    reply: It was brought to the middle for the turn, and left there.
  format: steps
  prompt: '`to_middle` moves by [−3, −1], `back` moves by [3, 1], and `turn` goes a quarter to the left. The poster
    should turn around its corner, so that corner should stay on [3, 1].'
  reference_answer: 'Three steps: to the middle, turn, and back again.'
  difficulty: 2
  case_of: swinging-away
- key: bigger-from-the-nail
  concept: turn-in-place
  kind: check
  dimension: application
  plane:
    x: [-6, 8]
    y: [-2, 7]
    names:
    - across
    - up
    stars:
    - at: [1, 1]
  solved:
  - From the star, the point is [1, 2] away.
  - Do the job on that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [2, 3]
    right: [3, 5]
    t: point
    reply: 'Seen from the star it was [1, 2], and doubled it’s [2, 4]. Add the star: [3, 5].'
    slips:
    - t: [4, 6]
      note: That does it from the middle of the grid, [0, 0].
    - t: [2, 4]
      note: That forgets to move back by [1, 1].
  format: steps
  prompt: Make a poster twice as big, starting from the star. The star is at [1, 1], and it stays there. Where does
    the point [2, 3] land?
  reference_answer: '[2, 3] is [1, 2] from the star. Doubled that’s [2, 4], so it lands on [3, 5].'
  difficulty: 2
- key: bigger-from-the-nail-2
  concept: turn-in-place
  kind: check
  dimension: application
  plane:
    x: [-6, 8]
    y: [-2, 7]
    names:
    - across
    - up
    stars:
    - at: [2, 2]
  solved:
  - From the star, the point is [4, 2] away.
  - Do the job on that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [6, 4]
    right: [4, 3]
    t: point
    reply: 'Seen from the star it was [4, 2], and halved it’s [2, 1]. Add the star: [4, 3].'
    slips:
    - t: [3, 2]
      note: That does it from the middle of the grid, [0, 0].
    - t: [2, 1]
      note: That forgets to move back by [2, 2].
  format: steps
  prompt: Make a poster half as big, starting from the star. The star is at [2, 2], and it stays there. Where does
    the point [6, 4] land?
  reference_answer: '[6, 4] is [4, 2] from the star. Halved that’s [2, 1], so it lands on [4, 3].'
  difficulty: 2
  case_of: bigger-from-the-nail
- key: bigger-from-the-nail-3
  concept: turn-in-place
  kind: check
  dimension: application
  plane:
    x: [-6, 8]
    y: [-2, 7]
    names:
    - across
    - up
    stars:
    - at: [3, 1]
  solved:
  - From the star, the point is [2, 2] away.
  - Do the job on that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [5, 3]
    right: [1, 3]
    t: point
    reply: 'Seen from the star it was [2, 2], and mirrored it’s [−2, 2]. Add the star: [1, 3].'
    slips:
    - t: [-5, 3]
      note: That does it from the middle of the grid, [0, 0].
    - t: [-2, 2]
      note: That forgets to move back by [3, 1].
  format: steps
  prompt: Mirror a poster left to right, and let the mirror line run through the star. The star is at [3, 1], and
    it stays there. Where does the point [5, 3] land?
  reference_answer: '[5, 3] is [2, 2] from the star. Mirrored that’s [−2, 2], so it lands on [1, 3].'
  difficulty: 2
  case_of: bigger-from-the-nail
- key: in-place-claims
  concept: turn-in-place
  kind: check
  dimension: application
  solved:
  - Follow one point through every step.
  - Pick easy corners and an easy point.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It faces the right way, and hangs somewhere else.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: 'Follow [0, 0]: left around [0, 0], then right around [2, 0]. Where does it end?'
    right:
    - '[2, 2]'
    wrong:
    - t: '[0, 0]'
      note: That happens only if both turns use the same corner.
    - t: '[0, 2]'
      note: That forgets to move back by [2, 0].
    reply: The first turn leaves it alone. Seen from [2, 0] it’s [−2, 0], and that turns right to [0, 2]. Add [2,
      0].
  format: steps
  prompt: '**Claim:** turn a poster a quarter to the left around one corner, then a quarter to the right around
    another, and it’s home again.'
  reference_answer: Turns around two different spots don’t undo each other. The poster ends up moved over.
  difficulty: 2
- key: in-place-claims-2
  concept: turn-in-place
  kind: check
  dimension: application
  solved:
  - Follow one point through every step.
  - Pick easy corners and an easy point.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Only the place it hangs in changes.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - A move never turns anything
    wrong:
    - t: The spots are all close to the middle
      note: They can be as far away as you like.
    - t: A poster has four equal corners
      note: Any shape faces the same way after the same turn.
    reply: Only `turn` changes which way it faces, and it’s the same `turn` every time.
  format: steps
  prompt: '**Claim:** a quarter turn makes a poster face the same way, whichever spot you turn it around.'
  reference_answer: The rolled-up machines differ in their third column, and nowhere else.
  difficulty: 2
  case_of: in-place-claims
- key: in-place-claims-3
  concept: turn-in-place
  kind: check
  dimension: application
  solved:
  - Follow one point through every step.
  - Pick easy corners and an easy point.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: They only cancel when nothing happens in between.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: When may you leave them out?
    right:
    - When the corner is on [0, 0]
    wrong:
    - t: When the job is a turn
      note: That’s just when the poster would swing away.
    - t: When the poster is small
      note: A small poster swings away too.
    reply: Then both would move by [0, 0], which is nothing.
  format: steps
  prompt: '**Claim:** `to_middle` and `back` undo each other, so you can leave both of them out.'
  reference_answer: '`back @ turn @ to_middle` isn’t `turn`. The turn happens in a different place.'
  difficulty: 2
  case_of: in-place-claims
- key: in-place-recall-1
  concept: turn-in-place
  kind: end_check
  stage: recall
  dimension: application
  items:
  - Move by [−3, −2]
  - Turn
  - Move by [3, 2]
  decoys:
  - Move by [−2, −3]
  replies:
  - piece: Move by [−2, −3]
    note: 'Across comes first: the nail is 3 across and 2 up.'
  - piece: Turn
    before: Move by [−3, −2]
    note: Turned first, the nail swings away from its place.
  format: order
  prompt: Turn a picture around the nail at [3, 2]. Which three steps do it, and in which order?
  reference_answer: The nail has to be on [0, 0] while you turn, because that’s the one spot a turn leaves alone.
  difficulty: 2
- key: in-place-apply-1
  concept: turn-in-place
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{3}}, {{2}}]'
  decoys:
  - −5
  - −2
  - '5'
  format: blanks
  prompt: Turn half around the point [4, 2]. Where does [5, 2] land?
  reference_answer: It’s [1, 0] away from the point. Half a turn makes that [−1, 0], so it lands on [3, 2].
  difficulty: 2
- key: in-place-distinguish-1
  concept: turn-in-place
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Around its own corner:
    - back @ turn @ to_middle
    Around the middle of the grid:
    - turn
    - turn @ back @ to_middle
    - to_middle @ back @ turn
  replies:
  - piece: turn @ back @ to_middle
    note: It goes there and back first, so nothing has changed when the turn starts.
  format: sort
  prompt: '`to_middle` and `back` undo each other. Around which spot does each chain turn?'
  reference_answer: The turn has to happen while the corner is in the middle.
  difficulty: 3
- key: in-place-transfer-1
  concept: turn-in-place
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Take 1000 away, average, add 1000 back
    correct: true
  - text: Add them all up and divide by 3
    note: That works, but nothing moves to an easy place.
  - text: Take 1000 away and average
    note: It never goes back. The answer would be 5.
  format: choice
  prompt: You want the average of 1002, 1004 and 1009 in your head. Which plan uses the same trick?
  reference_answer: 'Go to where the job is easy, do it, and come back: 2, 4 and 9 average 5, so it’s 1005.'
  difficulty: 3
- key: in-place-connect-1
  concept: turn-in-place
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - nail = np.array([4, 1])
  - at_middle = corner - nail
  - turned = turn @ at_middle
  - result = turned - nail
  wrong: 3
  fix: result = turned + nail
  decoys:
  - result = turned
  - result = turned + corner
  replies:
  - piece: result = turned
    note: Then the nail stays in the middle, on [0, 0].
  - piece: result = turned + corner
    note: That’s right for the nail itself, and for no other corner.
  format: fix
  prompt: This should turn a corner around the nail at [4, 1]. The nail itself should stay put, but it lands on
    [−4, −1].
  reference_answer: The first step took the nail away, so the last one has to put it back.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: the-extra-one -->
<!-- short -->

<!-- task: back-to-the-extra-one -->

<!-- task: back-to-two-spots -->

<!-- task: back-to-even-steps -->

## Turn it where it stands {#in-place}
<!-- locator: Idea 2 -->
<!-- concept: turn-in-place -->
<!-- short -->

A poster hangs from one nail, by its corner on [3, 1]. It should turn a quarter to the left around **that** nail.

<!-- figure: 1 -->

### Try it
The machine only knows one spot to turn around: the middle of the grid.

<!-- figure: 2 -->

### There and back
Both posters face the same way. Only one of them still hangs from its nail.

<!-- figure: 3 -->

<!-- task: around-the-star -->

<!-- task: there-and-back -->

<!-- task: bigger-from-the-nail -->

<!-- task: swinging-away -->

## Try to break it {#together}
<!-- locator: Idea 3 -->
<!-- concept: turn-in-place -->
<!-- short -->

<!-- task: in-place-claims -->

### Tell a friend
A turn leaves only the middle alone. So go there, turn, and come back.

Next puzzle: one machine makes every poster twice as wide and half as tall. How much **paper** does it need now?

## Turn it where it stands {#full-in-place}
<!-- locator: Full text -->

A turn goes around the middle of the grid. A poster hanging at [3, 1] swings away like a kite on a string.

To turn it around its own corner, use the one spot that never moves:

1. Move the corner to the middle: by [−3, −1].
2. Turn.
3. Move back: by [3, 1].

In code the first step stands on the right: `back @ turn @ to_middle`. The same three steps work for stretching a picture around its corner, or mirroring it around any line.

You’ll meet this pattern far from pictures. To change the time zone of a meeting, turn it into one shared time, do the sum, and turn it back. Go to where the job is easy, do it, and return.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The geometry of matrix transformations](https://understandinglinearalgebra.org/sec-transforms-geom.html) in Understanding Linear Algebra by David Austin, a free textbook. It uses the same extra 1 to move and turn pictures.
