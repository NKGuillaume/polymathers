---
slug: how-do-you-move-the-middle
title: How do you move the middle?
objectives:
- Move, turn and stretch with one matrix, using an extra 1
- Say what the third column does
- Turn a picture around any point you like
concepts:
- the-extra-one
- turn-in-place
exercises:
- key: back-to-flipping
  concept: transpose
  kind: check
  dimension: application
  solved:
  - Row and column trade places.
  - The number itself doesn’t change.
  - Rows and columns are counted from 0.
  parts:
  - kind: choice
    ask: Where is the 4 now?
    right:
    - Row 6, column 2
    wrong:
    - t: Row 2, column 6
      note: That’s where it was. Row and column trade places.
    - t: Row 6, column 6
      note: The old row number becomes the new column number.
    reply: The 4 moves from row 2, column 6 to row 6, column 2.
  - kind: choice
    ask: What does `scores.T.shape` say?
    right:
    - (8, 3)
    wrong:
    - t: (3, 8)
      note: That’s the shape before the flip.
    - t: (24, 1)
      note: Flipping keeps a table. It doesn’t line all the numbers up.
    reply: Rows and columns traded places, so the two sizes did too.
  format: steps
  prompt: '`scores` has 3 rows and 8 columns. The number at row 2, column 6 is 4. Where is it in `scores.T`?'
  reference_answer: The 4 moves from row 2, column 6 to row 6, column 2.
  difficulty: 2
- key: back-to-flipping-2
  concept: transpose
  kind: check
  dimension: application
  solved:
  - Row and column trade places.
  - The number itself doesn’t change.
  - Rows and columns are counted from 0.
  parts:
  - kind: choice
    ask: Where is the 5 now?
    right:
    - Row 1, column 7
    wrong:
    - t: Row 7, column 1
      note: That’s where it was. Row and column trade places.
    - t: Row 1, column 1
      note: The old row number becomes the new column number.
    reply: The 5 moves from row 7, column 1 to row 1, column 7.
  - kind: choice
    ask: What does `plays.T.shape` say?
    right:
    - (2, 9)
    wrong:
    - t: (9, 2)
      note: That’s the shape before the flip.
    - t: (18, 1)
      note: Flipping keeps a table. It doesn’t line all the numbers up.
    reply: Rows and columns traded places, so the two sizes did too.
  format: steps
  prompt: '`plays` has 9 rows and 2 columns. The number at row 7, column 1 is 5. Where is it in `plays.T`?'
  reference_answer: The 5 moves from row 7, column 1 to row 1, column 7.
  difficulty: 2
  case_of: back-to-flipping
- key: back-to-shapes
  concept: shapes-that-fit
  kind: check
  dimension: application
  solved:
  - Write the two shapes next to each other.
  - The two middle numbers must be the same.
  - The outer numbers are the shape that comes out.
  parts:
  - kind: choice
    ask: Does `A @ B` run?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Look at the two middle numbers: 3 and 3.'
    reply: The middle numbers are 3 and 3, so they fit.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: What shape comes out?
    right:
    - (3, 1)
    wrong:
    - t: (3, 3)
      note: The columns come from the second table, and it has one.
    - t: (1, 3)
      note: The rows come from the first table, so 3 goes first.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (3, 3), and `B` has the shape (3, 1).'
  reference_answer: '(3, 3) @ (3, 1): the middle numbers match, and (3, 1) comes out.'
  difficulty: 2
- key: back-to-shapes-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  solved:
  - Write the two shapes next to each other.
  - The two middle numbers must be the same.
  - The outer numbers are the shape that comes out.
  parts:
  - kind: choice
    ask: Does `A @ B` run?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: 'Look at the two middle numbers: 3 and 2.'
    reply: The middle numbers are 3 and 2. They have to be the same.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which one does run?
    right:
    - '`A.T @ B`'
    wrong:
    - t: '`B @ A`'
      note: '(2, 1) and (2, 3): the middle numbers are 1 and 2.'
    - t: '`A @ B.T`'
      note: '(2, 3) and (1, 2): the middle numbers are 3 and 1.'
    reply: '(3, 2) and (2, 1): the middle numbers are both 2.'
  format: steps
  prompt: '`A` has the shape (2, 3), and `B` has the shape (2, 1).'
  reference_answer: 3 and 2 differ, so `A @ B` stops with an error. `A.T @ B` runs.
  difficulty: 2
  case_of: back-to-shapes
- key: back-to-the-order
  concept: matrix-multiplication
  kind: check
  dimension: application
  solved:
  - The machine next to the arrow runs first.
  - Send what comes out through the other one.
  parts:
  - kind: choice
    ask: The landing spot?
    right:
    - '[3, 1]'
    wrong:
    - t: '[−3, −1]'
      note: That runs `mirror` first. `turn` stands next to the arrow.
    - t: '[−3, 1]'
      note: That’s only half of the way. `mirror` still has to run.
    reply: '`turn` runs first: [−3, 1]. Then `mirror`: [3, 1].'
  format: steps
  prompt: '`turn` turns a quarter to the left. `mirror` mirrors left to right. Where does `mirror @ turn @ [1, 3]`
    land?'
  reference_answer: '`turn` runs first: [−3, 1]. Then `mirror`: [3, 1].'
  difficulty: 2
- key: back-to-the-order-2
  concept: matrix-multiplication
  kind: check
  dimension: application
  solved:
  - The machine next to the arrow runs first.
  - Send what comes out through the other one.
  parts:
  - kind: choice
    ask: The landing spot?
    right:
    - '[4, 2]'
    wrong:
    - t: '[3, 2]'
      note: That runs `lean` first. `tall` stands next to the arrow.
    - t: '[2, 2]'
      note: That’s only half of the way. `lean` still has to run.
    reply: '`tall` runs first: [2, 2]. Then `lean`: [4, 2].'
  format: steps
  prompt: '`tall` doubles the height. `lean` leans to the right, so [0, 1] lands on [1, 1]. Where does `lean @ tall
    @ [2, 1]` land?'
  reference_answer: '`tall` runs first: [2, 2]. Then `lean`: [4, 2].'
  difficulty: 2
  case_of: back-to-the-order
- key: read-three-rows
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - M = np.array([[2, 0, 1],
  - '              [0, 2, 4],'
  - '              [0, 0, 1]])'
  - print(M @ [3, 1, 1])
  confidence: true
  solved:
  - Write the point with an extra 1 at the end.
  - Take each row of the matrix, multiply matching places, and add.
  - The 1 picks up the third column exactly once.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 7
    reply: The top row gives 6, and the third column adds 1.
    slips:
    - t: 6
      note: You left out the third column. The extra 1 adds it.
  - kind: number
    ask: And how far up?
    right: 6
    reply: The middle row gives 2, and the third column adds 4.
    slips:
    - t: 2
      note: You left out the third column. The extra 1 adds it.
  format: steps
  prompt: Where does this machine send the point [3, 1]?
  reference_answer: '[3, 1] lands on [7, 6].'
  difficulty: 2
- key: read-three-rows-2
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - M = np.array([[1, 0, 3],
  - '              [0, 1, -2],'
  - '              [0, 0, 1]])'
  - print(M @ [2, 5, 1])
  confidence: true
  solved:
  - Write the point with an extra 1 at the end.
  - Take each row of the matrix, multiply matching places, and add.
  - The 1 picks up the third column exactly once.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 5
    reply: The top row gives 2, and the third column adds 3.
    slips:
    - t: 2
      note: You left out the third column. The extra 1 adds it.
  - kind: number
    ask: And how far up?
    right: 3
    reply: The middle row gives 5, and the third column adds −2.
    slips:
    - t: 5
      note: You left out the third column. The extra 1 adds it.
  format: steps
  prompt: Where does this machine send the point [2, 5]?
  reference_answer: '[2, 5] lands on [5, 3].'
  difficulty: 2
  case_of: read-three-rows
- key: read-three-rows-3
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - M = np.array([[0, -1, 4],
  - '              [1, 0, 0],'
  - '              [0, 0, 1]])'
  - print(M @ [2, 1, 1])
  confidence: true
  solved:
  - Write the point with an extra 1 at the end.
  - Take each row of the matrix, multiply matching places, and add.
  - The 1 picks up the third column exactly once.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 3
    reply: The top row gives −1, and the third column adds 4.
    slips:
    - t: -1
      note: You left out the third column. The extra 1 adds it.
  - kind: number
    ask: And how far up?
    right: 2
    reply: The middle row gives 2, and the third column adds 0.
  format: steps
  prompt: Where does this machine send the point [2, 1]?
  reference_answer: '[2, 1] lands on [3, 2].'
  difficulty: 2
  case_of: read-three-rows
- key: read-three-rows-4
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - M = np.array([[-1, 0, 6],
  - '              [0, 1, 1],'
  - '              [0, 0, 1]])'
  - print(M @ [2, 3, 1])
  confidence: true
  solved:
  - Write the point with an extra 1 at the end.
  - Take each row of the matrix, multiply matching places, and add.
  - The 1 picks up the third column exactly once.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 4
    reply: The top row gives −2, and the third column adds 6.
    slips:
    - t: -2
      note: You left out the third column. The extra 1 adds it.
  - kind: number
    ask: And how far up?
    right: 4
    reply: The middle row gives 3, and the third column adds 1.
    slips:
    - t: 3
      note: You left out the third column. The extra 1 adds it.
  format: steps
  prompt: Where does this machine send the point [2, 3]?
  reference_answer: '[2, 3] lands on [4, 4].'
  difficulty: 2
  case_of: read-three-rows
- key: move-and-double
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
    right: [3, 2]
    t: corner
    reply: Doubled it’s [2, 4], and moved it’s [3, 2].
    slips:
    - t: [4, 0]
      note: That moves first and doubles after. Then the move gets doubled too.
    - t: [2, 4]
      note: That’s after doubling. The move still has to happen.
  - kind: choice
    ask: Which code does that?
    right:
    - '`move @ double @ corner`'
    wrong:
    - t: '`double @ move @ corner`'
      note: Here `move` stands next to the corner, so it runs first.
    - t: '`double + move + corner`'
      note: Machines run in a row with `@`.
    reply: '`double` stands next to the corner, so it runs first.'
  format: steps
  prompt: Double everything, then move it by [1, −2]. Where does the corner [1, 2] land?
  reference_answer: '[1, 2] doubles to [2, 4], and then moves to [3, 2].'
  difficulty: 2
- key: move-and-double-2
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
    right: [4, 0]
    t: corner
    reply: Moved it’s [2, 0], and doubled it’s [4, 0].
    slips:
    - t: [3, 2]
      note: That doubles first and moves after.
    - t: [2, 0]
      note: That’s after the move. The doubling still has to happen.
  - kind: choice
    ask: Which code does that?
    right:
    - '`double @ move @ corner`'
    wrong:
    - t: '`move @ double @ corner`'
      note: Here `double` stands next to the corner, so it runs first.
    - t: '`move * double * corner`'
      note: '`*` works number by number. Use `@`.'
    reply: '`move` stands next to the corner, so it runs first.'
  format: steps
  prompt: Move everything by [1, −2], then double it. Where does the corner [1, 2] land?
  reference_answer: '[1, 2] moves to [2, 0], and then doubles to [4, 0].'
  difficulty: 2
  case_of: move-and-double
- key: move-and-double-3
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
    right: [3, 3]
    t: corner
    reply: Mirrored it’s [−1, 2], and moved it’s [3, 3].
    slips:
    - t: [-5, 3]
      note: That moves first and mirrors after.
    - t: [-1, 2]
      note: That’s after the mirror. The move still has to happen.
  - kind: choice
    ask: Which code does that?
    right:
    - '`move @ mirror @ corner`'
    wrong:
    - t: '`mirror @ move @ corner`'
      note: Here `move` stands next to the corner, so it runs first.
    - t: '`corner @ mirror @ move`'
      note: The corner goes last, on the right.
    reply: '`mirror` stands next to the corner, so it runs first.'
  format: steps
  prompt: Mirror everything left to right, then move it by [4, 1]. Where does the corner [1, 2] land?
  reference_answer: '[1, 2] mirrors to [−1, 2], and then moves to [3, 3].'
  difficulty: 2
  case_of: move-and-double
- key: one-or-zero
  concept: the-extra-one
  kind: check
  dimension: application
  groups:
    'Extra 1: it moves along':
    - The corner of a poster
    - A star drawn on it
    'Extra 0: it stays the same':
    - The direction “up”
    - The step from one corner to the next
  replies:
  - piece: The step from one corner to the next
    note: Move the whole poster and its sides don’t change. The step stays the same.
  - piece: A star drawn on it
    note: The star sits somewhere, so it moves with the poster.
  format: sort
  prompt: Each of these goes through a machine that moves posters. What does its extra number have to be?
  reference_answer: A place moves along. A direction, or a difference between two places, doesn’t.
  difficulty: 2
- key: one-or-zero-2
  concept: the-extra-one
  kind: check
  dimension: application
  groups:
    'Extra 1: it moves along':
    - Where a tree stands
    - Where the player stands
    'Extra 0: it stays the same':
    - The wind, blowing north
    - The player’s speed
  replies:
  - piece: The player’s speed
    note: Running 2 a second is still running 2 a second, wherever the map is.
  format: sort
  prompt: A game moves its whole map 5 to the right. What does the extra number of each thing have to be?
  reference_answer: Places get a 1. Directions and speeds get a 0, so the move leaves them alone.
  difficulty: 2
  case_of: one-or-zero
- key: one-or-zero-3
  concept: the-extra-one
  kind: check
  dimension: application
  groups:
    'Extra 1: it moves along':
    - A café
    - The end of a street
    'Extra 0: it stays the same':
    - “Two blocks east”
    - The way a one-way sign points
  replies:
  - piece: “Two blocks east”
    note: That’s a step, not a place. It’s the same from any start.
  format: sort
  prompt: A map app shifts everything to a new center. What does the extra number of each thing have to be?
  reference_answer: A café is a place. “Two blocks east” is a step, and a step doesn’t move.
  difficulty: 2
  case_of: one-or-zero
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
      note: That goes away and to the middle, and doubles last.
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
  prompt: Mirror a photo in place. The mirror line runs through [6, 0].
  reference_answer: The mirror line goes to the middle, the photo is mirrored, and it goes back.
  difficulty: 2
  case_of: there-and-back
- key: the-missing-move
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - move = np.array([[1, 0, 3],
  - '                 [0, 1, -2],'
  - '                 [0, 0, 1]])'
  - corner = np.array([2, 5, 0])
  - 'print(move @ corner)              # [2 5 0]'
  solved:
  - Follow one point through every step.
  - Read chains from right to left.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The third column holds the move, so the machine is right. What switches that column on?
    reply: Line 4 gives the corner a 0 at the end.
  - kind: fix
    ask: Fix it.
    text: corner = np.array([2, 5, {{1}}])
    tiles:
    - t: '2'
      note: That adds the move twice.
    - t: '-1'
      note: That moves it the other way.
    reply: 'Now the third column gets added once: [5, 3, 1].'
    typed:
    - corner = np.array((2, 5, 1))
    - corner = np.append([2, 5], 1)
    slips:
    - t: corner = np.array([2, 5])
      note: Two numbers can’t meet a row of three. It stops with an error.
    - t: corner = np.array([5, 3, 0])
      note: That types the answer in, and only for this corner.
  - kind: choice
    ask: Why did it stay?
    right:
    - The extra number was 0
    wrong:
    - t: The move sits in the wrong place
      note: The move is in the third column, where it belongs.
    - t: The steps ran in the wrong order
      note: The steps are in the order the goal asks for.
    - t: It never went back
      note: Nothing had to go back here.
    - t: The turn went the wrong way
      note: Nothing turns the wrong way here.
    reply: 0 of the third column is nothing. A 0 is for directions, and a corner is a place.
  format: steps
  prompt: The corner [2, 5] should move by [3, −2], to [5, 3]. It doesn’t move at all.
  reference_answer: A place needs a 1 at the end. With a 0, the move is switched off.
  difficulty: 2
- key: the-missing-move-2
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - move = np.array([[1, 0, 0], [0, 1, 0], [3, -2, 1]])
  - corner = np.array([2, 5, 1])
  - 'print(move @ corner)              # [ 2  5 -3]'
  solved:
  - Follow one point through every step.
  - Read chains from right to left.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 1
    miss: The corner has its extra 1. Where in the machine should the move stand?
    reply: Line 1 puts the move in the bottom row.
  - kind: fix
    ask: Fix it.
    text: move = np.array([[1, 0, 3], [0, 1, {{-2}}], [0, 0, 1]])
    tiles:
    - t: '2'
      note: That moves it up by 2.
    - t: '0'
      note: That only moves it across.
    reply: The move stands upright in the third column.
    typed:
    - move = np.array([[1, 0, 0], [0, 1, 0], [3, -2, 1]]).T
    - move = np.column_stack([[1, 0, 0], [0, 1, 0], [3, -2, 1]])
    slips:
    - t: move = np.array([[1, 0, -2], [0, 1, 3], [0, 0, 1]])
      note: That moves it by [−2, 3]. The top row is about across.
    - t: move = np.array([[3, 0, 0], [0, -2, 0], [0, 0, 1]])
      note: That stretches. Nothing gets added.
  - kind: choice
    ask: Why did the last number become −3?
    right:
    - The move sits in the wrong place
    wrong:
    - t: The extra number was 0
      note: The extra number is a 1, as it should be for a place.
    - t: The steps ran in the wrong order
      note: The steps are in the order the goal asks for.
    - t: It never went back
      note: Nothing had to go back here.
    - t: The turn went the wrong way
      note: Nothing turns the wrong way here.
    reply: The bottom row works out 3 × 2 − 2 × 5 + 1. It should just hand the 1 on.
  format: steps
  prompt: The corner [2, 5] should move by [3, −2], to [5, 3].
  reference_answer: The move is a landing spot, the middle’s, so it’s a column like the others.
  difficulty: 2
  case_of: the-missing-move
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
      note: That goes away and to the middle again, and then turns around [0, 0].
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
    - t: The extra number was 0
      note: The extra number is a 1, as it should be for a place.
    - t: The move sits in the wrong place
      note: The move is in the third column, where it belongs.
    - t: It never went back
      note: '`back` is in the chain. Look at when it runs.'
    - t: The turn went the wrong way
      note: Nothing turns the wrong way here.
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
    - t: The extra number was 0
      note: The extra number is a 1, as it should be for a place.
    - t: The move sits in the wrong place
      note: The move is in the third column, where it belongs.
    - t: The steps ran in the wrong order
      note: The steps are in the order the goal asks for.
    - t: The turn went the wrong way
      note: Nothing turns the wrong way here.
    reply: It was brought to the middle for the turn, and left there.
  format: steps
  prompt: '`to_middle` moves by [−3, −1], `back` moves by [3, 1], and `turn` goes a quarter to the left. The poster
    should turn around its corner, so that corner should stay on [3, 1].'
  reference_answer: 'Three steps: to the middle, turn, and back again.'
  difficulty: 2
  case_of: swinging-away
- key: double-then-move
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - corner = np.array([2, 3, 1])
  - both = mirror @ lift
  - 'print(both @ corner)              # [2 4 1]'
  solved:
  - Follow one point through every step.
  - Read chains from right to left.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'Follow the corner by hand: mirrored it’s [−2, 3]. Which machine touches it first here?'
    reply: Line 2 moves first. Then the move gets mirrored as well.
  - kind: fix
    ask: Fix it.
    text: both = {{lift @ mirror}}
    tiles:
    - t: lift * mirror
      note: That works number by number, not one after the other.
    - t: lift + mirror
      note: Adding machines doesn’t run them in a row.
    reply: Mirrored to [−2, 3], then moved to [−6, 4].
    typed:
    - both = np.dot(lift, mirror)
    - both = np.matmul(lift, mirror)
    - both = lift.dot(mirror)
    slips:
    - t: both = mirror @ mirror
      note: That mirrors twice and never moves.
    - t: both = mirror @ lift @ mirror
      note: That mirrors once too often.
  - kind: choice
    ask: Why did it land on the wrong side?
    right:
    - The steps ran in the wrong order
    wrong:
    - t: The extra number was 0
      note: The extra number is a 1, as it should be for a place.
    - t: The move sits in the wrong place
      note: The move is in the third column, where it belongs.
    - t: It never went back
      note: Nothing had to go back here.
    - t: The turn went the wrong way
      note: Nothing turns the wrong way here.
    reply: It moved to [−2, 4], and then the mirror sent it to [2, 4].
  format: steps
  prompt: '`mirror` flips left to right, and `lift` goes 4 to the left and 1 up. The corner [2, 3] should be mirrored
    first, then moved, and land on [−6, 4].'
  reference_answer: Mirroring after a move mirrors the move as well.
  difficulty: 2
- key: double-then-move-2
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - corner = np.array([1, 1, 1])
  - both = move @ double
  - 'print(both @ corner)              # [5 2 1]'
  solved:
  - Follow one point through every step.
  - Read chains from right to left.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - '[1, 1] doubles to [2, 2], then moves to [5, 2]'
    wrong:
    - t: The last number is still 1
      note: It would be 1 in the wrong order as well.
    - t: The order doesn’t matter for these two
      note: It does. Move first and it lands on [8, 2].
    reply: '`double` stands next to the corner, so it runs first.'
  format: steps
  prompt: '`double` makes everything twice as big, and `move` goes 3 to the right. The corner should double first,
    then move.'
  reference_answer: 2 × 1 + 3 is 5 across, and 2 × 1 is 2 up.
  difficulty: 2
  case_of: double-then-move
- key: double-then-move-3
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - corner = np.array([0, 0, 1])
  - twice = move @ move
  - 'print(twice @ corner)             # [6 0 1]'
  solved:
  - Follow one point through every step.
  - Read chains from right to left.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The third column went from 3 to 6
    wrong:
    - t: The corner was [0, 0]
      note: It works for any corner, as long as the extra number is 1.
    - t: '`@` adds the two machines'
      note: It runs them in a row. For moves, that adds the steps.
    reply: Two moves in a row are one longer move.
  format: steps
  prompt: '`move` goes 3 to the right. Running it twice should go 6 to the right.'
  reference_answer: Moving 3 and then 3 again is moving 6.
  difficulty: 2
  case_of: double-then-move
- key: extra-recall-1
  concept: the-extra-one
  kind: end_check
  stage: recall
  dimension: recall
  text: '[7, 4, {{1}}]'
  decoys:
  - '0'
  - '7'
  format: blanks
  prompt: How do you write the point [7, 4], so that a matrix can move it?
  reference_answer: The extra 1 switches on the third column.
  difficulty: 1
- key: extra-recall-2
  concept: the-extra-one
  kind: end_check
  stage: recall
  dimension: recall
  text: Where the {{middle}} lands.
  decoys:
  - top corner
  - poster ends
  format: blanks
  prompt: What does the third column of a 3 by 3 picture matrix tell you?
  reference_answer: '[0, 0, 1] takes nothing of the first two columns, and the third one once.'
  difficulty: 1
- key: extra-apply-1
  concept: the-extra-one
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{9}}, {{7}}]'
  decoys:
  - '8'
  - '10'
  - '13'
  format: blanks
  prompt: The rows are [2, 0, 1], [0, 2, −3] and [0, 0, 1]. Where does the point [4, 5] land?
  reference_answer: 2 × 4 + 1 = 9, and 2 × 5 − 3 = 7.
  difficulty: 2
- key: extra-distinguish-1
  concept: the-extra-one
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Changes:
    - '[1, 2, 1]'
    - '[0, 0, 1]'
    Stays the same:
    - '[1, 2, 0]'
    - '[0, 1, 0]'
  replies:
  - piece: '[0, 0, 1]'
    note: That’s the middle as a place, and it moves to [5, 0].
  format: sort
  prompt: A machine moves everything by [5, 0]. What happens to each of these?
  reference_answer: With a 1 at the end, the move is added. With a 0 it isn’t.
  difficulty: 2
- key: extra-transfer-1
  concept: the-extra-one
  kind: end_check
  stage: transfer
  dimension: application
  text: '[{{5}}, {{1}}]'
  decoys:
  - '0'
  - '12'
  - '10'
  format: blanks
  prompt: A phone plan costs 12 dollars a month plus 2 for each gigabyte. Which list, times [2, 12], gives the bill
    for 5 gigabytes?
  reference_answer: 2 × 5 + 12 × 1 = 22. The fixed part needs an extra 1 to switch it on.
  difficulty: 3
- key: in-place-recall-1
  concept: turn-in-place
  kind: end_check
  stage: recall
  dimension: recall
  items:
  - Move the corner to the middle
  - Turn
  - Move back
  format: order
  prompt: Put the steps for turning a picture around its own corner in order.
  reference_answer: The middle is the one spot that a turn leaves alone.
  difficulty: 1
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
  - '# to_middle: by [-3, -1], back: by [3, 1]'
  - both = double @ back @ to_middle
  - print(both @ [3, 1, 1])
  wrong: 1
  fix: both = back @ double @ to_middle
  decoys:
  - both = to_middle @ double @ back
  - both = double @ to_middle
  replies:
  - piece: both = to_middle @ double @ back
    note: 'Read from the right: that goes back first.'
  - piece: both = double @ to_middle
    note: That leaves the corner in the middle.
  format: fix
  prompt: This should double a poster and leave its corner on [3, 1]. Fix the wrong line.
  reference_answer: To the middle, double, back. The first step stands on the right.
  difficulty: 3
- key: back-to-flipping-3
  concept: transpose
  kind: check
  dimension: application
  solved:
  - Row and column trade places.
  - The number itself doesn’t change.
  - Rows and columns are counted from 0.
  parts:
  - kind: choice
    ask: Where is the 8 now?
    right:
    - Row 3, column 1
    wrong:
    - t: Row 1, column 3
      note: That’s where it was. Row and column trade places.
    - t: Row 3, column 3
      note: The old row number becomes the new column number.
    reply: The 8 moves from row 1, column 3 to row 3, column 1.
  - kind: choice
    ask: What does `visits.T.shape` say?
    right:
    - (6, 4)
    wrong:
    - t: (4, 6)
      note: That’s the shape before the flip.
    - t: (24, 1)
      note: Flipping keeps a table. It doesn’t line all the numbers up.
    reply: Rows and columns traded places, so the two sizes did too.
  format: steps
  prompt: '`visits` has 4 rows and 6 columns. The number at row 1, column 3 is 8. Where is it in `visits.T`?'
  reference_answer: The 8 moves from row 1, column 3 to row 3, column 1.
  difficulty: 2
  case_of: back-to-flipping
- key: back-to-shapes-3
  concept: shapes-that-fit
  kind: check
  dimension: application
  solved:
  - Write the two shapes next to each other.
  - The two middle numbers must be the same.
  - The outer numbers are the shape that comes out.
  parts:
  - kind: choice
    ask: Does `A @ B` run?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Look at the two middle numbers: 2 and 2.'
    reply: The middle numbers are 2 and 2, so they fit.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: What shape comes out?
    right:
    - (5, 4)
    wrong:
    - t: (4, 5)
      note: The rows come from the first table, so 5 goes first.
    - t: (2, 2)
      note: Those are the middle numbers. They disappear.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (5, 2), and `B` has the shape (2, 4).'
  reference_answer: '(5, 2) @ (2, 4): the middle numbers match, and (5, 4) comes out.'
  difficulty: 2
  case_of: back-to-shapes
- key: back-to-the-order-3
  concept: matrix-multiplication
  kind: check
  dimension: application
  solved:
  - The machine next to the arrow runs first.
  - Send what comes out through the other one.
  parts:
  - kind: choice
    ask: The landing spot?
    right:
    - '[−1, 4]'
    wrong:
    - t: '[−2, 2]'
      note: That runs `turn` first. `wide` stands next to the arrow.
    - t: '[4, 1]'
      note: That’s only half of the way. `turn` still has to run.
    reply: '`wide` runs first: [4, 1]. Then `turn`: [−1, 4].'
  format: steps
  prompt: '`wide` doubles the width. `turn` turns a quarter to the left. Where does `turn @ wide @ [2, 1]` land?'
  reference_answer: '`wide` runs first: [4, 1]. Then `turn`: [−1, 4].'
  difficulty: 2
  case_of: back-to-the-order
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: transpose -->
<!-- short -->

<!-- task: back-to-flipping -->

<!-- task: back-to-shapes -->

<!-- task: back-to-the-order -->

## How do you move the middle? {#extra}
<!-- locator: Idea 2 -->
<!-- concept: the-extra-one -->
<!-- short -->

No matrix can move [0, 0]. Still, every drawing app moves pictures with a matrix.

The trick is one more number. Write the point [2, 5] as [2, 5, **1**].

<!-- figure: 1 -->

### Drag the middle
The third column says where the middle lands. Now you can move it.

<!-- figure: 2 -->

### The 1 is a switch
Take the top row, [1, 0, 3], and the point [2, 5, 1]: 1 × 2 + 0 × 5 + 3 × 1 = 5.

<!-- figure: 3 -->

<!-- task: read-three-rows -->

<!-- task: move-and-double -->

<!-- task: one-or-zero -->

## Turn it where it stands {#in-place}
<!-- locator: Idea 3 -->
<!-- concept: turn-in-place -->
<!-- short -->

### There and back
The poster hangs with its corner on [3, 1]. It should turn around **that** corner. The machine only turns around the middle.

<!-- figure: 1 -->

<!-- task: around-the-star -->

<!-- task: there-and-back -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: the-extra-one -->
<!-- short -->

<!-- task: the-missing-move -->

<!-- task: swinging-away -->

<!-- task: double-then-move -->

### Tell a friend
An extra 1 switches on a third column, so a matrix can move things too. To turn in place: to the middle, turn, back.

Next puzzle: one machine makes every poster twice as wide and half as tall. How much **paper** does it need now?

## The extra 1 {#full-extra}
<!-- locator: Full text -->

A matrix can’t move [0, 0], because 0 of each column is nothing. Drawing apps get around that with one more number.

Write the point [2, 5] as [2, 5, 1]. Give the matrix a third column, [3, 1], and a bottom row 0, 0, 1:

`[[1, 0, 3], [0, 1, 1], [0, 0, 1]]`

Row by row: 1 × 2 + 0 × 5 + 3 × 1 = 5, then 0 × 2 + 1 × 5 + 1 × 1 = 6, then 1. The point lands on [5, 6]. The extra 1 takes the third column exactly once, for every point. So the third column is where the middle lands.

The bottom row hands the 1 on, so the result can go straight into the next machine. That’s the real prize: turns, stretches and moves are all matrices now, and `@` rolls a whole chain of them into one.

**Places and directions.** Give a place a 1, and it moves along. Give a direction a 0, and it doesn’t. The corner of a poster moves with the poster. “Up” is still up.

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

- [Matrix transformations](https://textbooks.math.gatech.edu/ila/matrix-transformations.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook. It covers the machines that keep the middle in place.
