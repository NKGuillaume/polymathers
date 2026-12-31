---
slug: how-much-paper
title: How much paper does it need?
objectives:
- Find how much a machine grows or shrinks every area
- Read a determinant of 0, and a negative one
- Test for zero in a way that survives rounding
concepts:
- matrix-determinant
- nearly-zero
exercises:
- key: back-to-three-rows
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - M = np.array([[2, 0, -3],
  - '              [0, 1, 2],'
  - '              [0, 0, 1]])'
  - print(M @ [4, 1, 1])
  solved:
  - Write the point with an extra 1 at the end.
  - Take each row of the matrix, multiply matching places, and add.
  - The 1 picks up the third column exactly once.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 5
    reply: The top row gives 8, and the third column adds −3.
    slips:
    - t: 8
      note: You left out the third column. The extra 1 adds it.
  - kind: number
    ask: And how far up?
    right: 3
    reply: The middle row gives 1, and the third column adds 2.
    slips:
    - t: 1
      note: You left out the third column. The extra 1 adds it.
  format: steps
  prompt: Where does this machine send the point [4, 1]?
  reference_answer: '[4, 1] lands on [5, 3].'
  difficulty: 2
- key: back-to-three-rows-2
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - M = np.array([[0, -1, 5],
  - '              [1, 0, -1],'
  - '              [0, 0, 1]])'
  - print(M @ [3, 2, 1])
  solved:
  - Write the point with an extra 1 at the end.
  - Take each row of the matrix, multiply matching places, and add.
  - The 1 picks up the third column exactly once.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 3
    reply: The top row gives −2, and the third column adds 5.
    slips:
    - t: -2
      note: You left out the third column. The extra 1 adds it.
  - kind: number
    ask: And how far up?
    right: 2
    reply: The middle row gives 3, and the third column adds −1.
    slips:
    - t: 3
      note: You left out the third column. The extra 1 adds it.
  format: steps
  prompt: Where does this machine send the point [3, 2]?
  reference_answer: '[3, 2] lands on [3, 2].'
  difficulty: 2
  case_of: back-to-three-rows
- key: back-to-the-star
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
    - at: [2, 2]
  solved:
  - From the star, the point is [3, −1] away.
  - Turn that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [5, 1]
    right: [-1, 3]
    t: point
    reply: 'Seen from the star it was [3, −1], and it turns to [−3, 1]. Add the star: [−1, 3].'
    slips:
    - t: [-5, -1]
      note: That turns it around the middle of the grid, [0, 0].
    - t: [-3, 1]
      note: That forgets to move back by [2, 2].
  format: steps
  prompt: Make half a turn around the star at [2, 2]. Where does the point [5, 1] land?
  reference_answer: '[5, 1] is [3, −1] from the star. Turned that’s [−3, 1], so it lands on [−1, 3].'
  difficulty: 2
- key: back-to-the-star-2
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
    - at: [1, -1]
  solved:
  - From the star, the point is [3, 0] away.
  - Turn that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [4, -1]
    right: [1, 2]
    t: point
    reply: 'Seen from the star it was [3, 0], and it turns to [0, 3]. Add the star: [1, 2].'
    slips:
    - t: [1, 4]
      note: That turns it around the middle of the grid, [0, 0].
    - t: [0, 3]
      note: That forgets to move back by [1, −1].
  format: steps
  prompt: Make a quarter turn to the left around the star at [1, −1]. Where does the point [4, −1] land?
  reference_answer: '[4, −1] is [3, 0] from the star. Turned that’s [0, 3], so it lands on [1, 2].'
  difficulty: 2
  case_of: back-to-the-star
- key: back-to-one-line
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-2, 7]
    y: [-2, 4]
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
    - at: [6, 3]
      t: '[6, 3]'
  solved:
  - Is one of them the other one, stretched?
  - Cross-multiply to check.
  parts:
  - kind: choice
    ask: On one line?
    right:
    - 'Yes: one is three times the other'
    wrong:
    - t: 'No: they have different lengths'
      note: Length doesn’t matter. The direction does.
    - t: 'No: the numbers all differ'
      note: Stretching changes every number and keeps the line.
    reply: 3 × [2, 1] is [6, 3].
  format: steps
  prompt: Take the arrows [2, 1] and [6, 3]. Do they lie on one line?
  reference_answer: 3 × [2, 1] is [6, 3].
  difficulty: 2
- key: back-to-one-line-2
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-2, 3]
    y: [-2, 6]
    arrows:
    - at: [1, 3]
      t: '[1, 3]'
    - at: [2, 5]
      t: '[2, 5]'
  solved:
  - Is one of them the other one, stretched?
  - Cross-multiply to check.
  parts:
  - kind: choice
    ask: On one line?
    right:
    - 'No: [1, 3] doubled is [2, 6]'
    wrong:
    - t: 'Yes: both lean the same way'
      note: 'Nearly the same isn’t the same. Cross-multiply: 1 × 5 and 3 × 2.'
    - t: 'Yes: both go up and right'
      note: So do [1, 0.1] and [0.1, 1].
    reply: Close, but it’s a slightly different direction.
  format: steps
  prompt: Take the arrows [1, 3] and [2, 5]. Do they lie on one line?
  reference_answer: Close, but it’s a slightly different direction.
  difficulty: 2
  case_of: back-to-one-line
- key: paper-needed
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 4]
    names:
    - across
    - up
    arrows:
    - at: [3, 1]
      t: 1st
    - at: [1, 2]
      t: 2nd
    machine:
      columns: [[3, 1], [1, 2]]
      shape: square
  confidence: true
  solved:
  - Take the first column [a, b] and the second [c, d].
  - Work out a × d, then b × c, and subtract.
  - Every area gets multiplied by that. A minus means it was flipped over.
  parts:
  - kind: number
    ask: What is the determinant?
    right: 5
    reply: 3 × 2 − 1 × 1 = 5.
    slips:
    - t: 7
      note: Subtract the second product. Don’t add it.
  - kind: number
    ask: How many squares does the poster cover now?
    right: 30
    reply: '6 squares, each 5 times as big: 30.'
    slips:
    - t: 11
      note: Areas get multiplied, not added to.
  format: steps
  prompt: A machine has the columns [3, 1] and [1, 2]. The poster covered 6 squares before. The picture shows what
    happens to one square.
  reference_answer: '3 × 2 − 1 × 1 = 5. 6 squares, each 5 times as big: 30.'
  difficulty: 2
- key: paper-needed-2
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 4]
    names:
    - across
    - up
    arrows:
    - at: [1, 2]
      t: 1st
    - at: [3, 1]
      t: 2nd
    machine:
      columns: [[1, 2], [3, 1]]
      shape: square
  confidence: true
  solved:
  - Take the first column [a, b] and the second [c, d].
  - Work out a × d, then b × c, and subtract.
  - Every area gets multiplied by that. A minus means it was flipped over.
  parts:
  - kind: number
    ask: What is the determinant?
    right: -5
    reply: 1 × 1 − 2 × 3 = −5.
    slips:
    - t: 7
      note: Subtract the second product. Don’t add it.
  - kind: number
    ask: How many squares does the poster cover now?
    right: 30
    reply: '6 squares, each 5 times as big: 30. It’s flipped over, and that takes no extra paper.'
    slips:
    - t: -30
      note: Paper can’t be less than nothing. The minus only says that it’s flipped over.
  format: steps
  prompt: A machine has the columns [1, 2] and [3, 1]. The poster covered 6 squares before. The picture shows what
    happens to one square.
  reference_answer: '1 × 1 − 2 × 3 = −5. 6 squares, each 5 times as big: 30. It’s flipped over, and that takes no
    extra paper.'
  difficulty: 2
  case_of: paper-needed
- key: paper-needed-3
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-1, 3]
    names:
    - across
    - up
    arrows:
    - at: [2, 0]
      t: 1st
    - at: [3, 2]
      t: 2nd
    machine:
      columns: [[2, 0], [3, 2]]
      shape: square
  confidence: true
  solved:
  - Take the first column [a, b] and the second [c, d].
  - Work out a × d, then b × c, and subtract.
  - Every area gets multiplied by that. A minus means it was flipped over.
  parts:
  - kind: number
    ask: What is the determinant?
    right: 4
    reply: 2 × 2 − 0 × 3 = 4.
  - kind: number
    ask: How many squares does the poster cover now?
    right: 20
    reply: '5 squares, each 4 times as big: 20.'
    slips:
    - t: 9
      note: Areas get multiplied, not added to.
  format: steps
  prompt: A machine has the columns [2, 0] and [3, 2]. The poster covered 5 squares before. The picture shows what
    happens to one square.
  reference_answer: '2 × 2 − 0 × 3 = 4. 5 squares, each 4 times as big: 20.'
  difficulty: 2
  case_of: paper-needed
- key: paper-needed-4
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 4]
    names:
    - across
    - up
    arrows:
    - at: [4, 2]
      t: 1st
    - at: [2, 1]
      t: 2nd
    machine:
      columns: [[4, 2], [2, 1]]
      shape: square
  confidence: true
  solved:
  - Take the first column [a, b] and the second [c, d].
  - Work out a × d, then b × c, and subtract.
  - Every area gets multiplied by that. A minus means it was flipped over.
  parts:
  - kind: number
    ask: What is the determinant?
    right: 0
    reply: 4 × 1 − 2 × 2 = 0.
    slips:
    - t: 8
      note: Subtract the second product. Don’t add it.
  - kind: number
    ask: How many squares does the poster cover now?
    right: 0
    reply: '6 squares, each 0 times as big: 0. It’s flat now.'
  format: steps
  prompt: A machine has the columns [4, 2] and [2, 1]. The poster covered 6 squares before. The picture shows what
    happens to one square.
  reference_answer: '4 × 1 − 2 × 2 = 0. 6 squares, each 0 times as big: 0. It’s flat now.'
  difficulty: 2
  case_of: paper-needed
- key: what-happened-to-the-area
  concept: matrix-determinant
  kind: check
  dimension: application
  groups:
    Keeps the area:
    - '[1, 0] and [1, 1]'
    - '[0, 1] and [−1, 0]'
    Squashes it flat:
    - '[1, 2] and [2, 4]'
    - '[3, 0] and [5, 0]'
    Makes it bigger:
    - '[2, 0] and [0, 3]'
  replies:
  - piece: '[1, 0] and [1, 1]'
    note: 1 × 1 − 0 × 1 = 1. It leans, and covers just as much.
  - piece: '[3, 0] and [5, 0]'
    note: Both columns lie flat, so everything lands on one line.
  format: sort
  prompt: Each machine is given by its columns. What does it do to areas?
  reference_answer: Here 1 keeps the area, 0 squashes it flat, and 6 makes it six times as big.
  difficulty: 2
- key: what-happened-to-the-area-2
  concept: matrix-determinant
  kind: check
  dimension: application
  groups:
    The front:
    - '[2, 0] and [0, 2]'
    - '[0, 1] and [−1, 0]'
    - '[−1, 0] and [0, −1]'
    The back, as in a mirror:
    - '[−1, 0] and [0, 1]'
    - '[0, 1] and [1, 0]'
  replies:
  - piece: '[−1, 0] and [0, −1]'
    note: −1 × −1 = 1. Half a turn shows the same side.
  - piece: '[0, 1] and [1, 0]'
    note: 0 × 0 − 1 × 1 = −1. Trading across and up is a mirror.
  format: sort
  prompt: Each machine is given by its columns. Which side of the poster do you see afterward?
  reference_answer: A positive determinant shows the front. A negative one flips the poster over.
  difficulty: 2
  case_of: what-happened-to-the-area
- key: what-happened-to-the-area-3
  concept: matrix-determinant
  kind: check
  dimension: application
  groups:
    More paper:
    - '[3, 0] and [0, 1]'
    - '[2, 1] and [0, 1]'
    Just as much:
    - '[2, 0] and [0, 0.5]'
    - '[1, 0] and [4, 1]'
    Less paper:
    - '[0.5, 0] and [0, 1]'
  replies:
  - piece: '[2, 0] and [0, 0.5]'
    note: 2 × 0.5 = 1. Twice as wide and half as tall.
  - piece: '[1, 0] and [4, 1]'
    note: It leans a lot, and 1 × 1 − 0 × 4 is still 1.
  format: sort
  prompt: Each machine is given by its columns. Sort them by how much paper the poster needs.
  reference_answer: 'Work out the determinant and ignore a minus: above 1 needs more, 1 needs the same, below 1
    needs less.'
  difficulty: 2
  case_of: what-happened-to-the-area
- key: area-claims
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Work out the determinant for one easy machine.
  - Try stretches, leans and turns.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It does more than that.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What does a poster of 6 squares need then?
    right:
    - 24 squares
    wrong:
    - t: 12 squares
      note: That’s for doubling only one direction.
    - t: 36 squares
      note: That’s 6 × 6. The machine only knows 2 × 2.
    reply: Twice across and twice up is 2 × 2 = 4 times as much.
  format: steps
  prompt: '**Claim:** doubling the width and the height doubles the paper.'
  reference_answer: Columns [2, 0] and [0, 2] have the determinant 4, not 2.
  difficulty: 2
- key: area-claims-2
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Work out the determinant for one easy machine.
  - Try stretches, leans and turns.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It only speaks about the area.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which machine breaks it?
    right:
    - Columns [1, 0] and [3, 1]
    wrong:
    - t: Columns [1, 0] and [0, 1]
      note: This one really does nothing.
    - t: Columns [2, 0] and [0, 1]
      note: Its determinant is 2.
    reply: It leans a lot, and 1 × 1 − 0 × 3 = 1.
  format: steps
  prompt: '**Claim:** a determinant of 1 means that nothing changed.'
  reference_answer: Leans and turns keep the area and still change the picture.
  difficulty: 2
  case_of: area-claims
- key: area-claims-3
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Work out the determinant for one easy machine.
  - Try stretches, leans and turns.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For any two machines.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The second one grows what the first left
    wrong:
    - t: Both machines grow the poster
      note: It holds when they shrink it as well.
    - t: The order doesn’t matter
      note: For the area it doesn’t. For the picture it often does.
    reply: 3 times as much, and then 2 times that, is 6 times as much.
  format: steps
  prompt: '**Claim:** run two machines in a row, and their determinants multiply.'
  reference_answer: Each machine multiplies whatever area it’s given.
  difficulty: 2
  case_of: area-claims
- key: area-claims-4
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Work out the determinant for one easy machine.
  - Try stretches, leans and turns.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: It always gives the squash away.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - A direction got lost
    wrong:
    - t: The points were too close
      note: They can be as far apart as you like.
    - t: The columns are too short
      note: '[1, 2] and [2, 4] aren’t short, and they squash everything.'
    reply: The step between the two points landed on [0, 0]. So the whole grid was squashed onto a line.
  format: steps
  prompt: '**Claim:** if two different points land on the same spot, the determinant is 0.'
  reference_answer: When a machine sends a real step to nothing, one direction is gone, and so is the area.
  difficulty: 2
  case_of: area-claims
- key: two-on-one-spot
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-3, 6]
    y: [-3, 5]
    names:
    - across
    - up
  solved:
  - Send the first corner through the machine.
  - Then the second.
  - Compare the two spots.
  parts:
  - kind: place
    ask: Drag the tip to where [2, 0] lands.
    start: [2, 0]
    right: [2, 4]
    t: corner
    reply: '[2, 0] lands on [2, 4].'
  - kind: choice
    ask: Where does [0, 1] land?
    right:
    - '[2, 4]'
    wrong:
    - t: '[2, 3]'
      note: 'Send it through the columns: so many of the first, plus so many of the second.'
    - t: '[0, 1]'
      note: That’s where it was. Only [0, 0] is sure to stay.
    reply: Two corners, one spot.
  - kind: choice
    ask: So what is the determinant?
    right:
    - '0'
    wrong:
    - t: '1'
      note: Then the area would have stayed the same.
    - t: It could be anything
      note: Two corners on one spot settle it.
    reply: 'Different corners on one spot: a direction is gone.'
  format: steps
  prompt: A machine has the columns [1, 2] and [2, 4]. Two posters have a corner on [2, 0] and on [0, 1].
  reference_answer: Both corners land on [2, 4]. The machine squashes everything onto one line, so its determinant
    is 0.
  difficulty: 2
- key: two-on-one-spot-2
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-3, 6]
    y: [-3, 5]
    names:
    - across
    - up
  solved:
  - Send the first corner through the machine.
  - Then the second.
  - Compare the two spots.
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] lands.
    start: [1, 0]
    right: [3, 1]
    t: corner
    reply: '[1, 0] lands on [3, 1].'
  - kind: choice
    ask: Where does [0, −1] land?
    right:
    - '[3, 1]'
    wrong:
    - t: '[3, 2]'
      note: 'Send it through the columns: so many of the first, plus so many of the second.'
    - t: '[0, −1]'
      note: That’s where it was. Only [0, 0] is sure to stay.
    reply: Two corners, one spot.
  - kind: choice
    ask: So what is the determinant?
    right:
    - '0'
    wrong:
    - t: '1'
      note: Then the area would have stayed the same.
    - t: It could be anything
      note: Two corners on one spot settle it.
    reply: 'Different corners on one spot: a direction is gone.'
  format: steps
  prompt: A machine has the columns [3, 1] and [−3, −1]. Two posters have a corner on [1, 0] and on [0, −1].
  reference_answer: Both corners land on [3, 1]. The machine squashes everything onto one line, so its determinant
    is 0.
  difficulty: 2
  case_of: two-on-one-spot
- key: two-on-one-spot-3
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-3, 6]
    y: [-3, 5]
    names:
    - across
    - up
  solved:
  - Send the first corner through the machine.
  - Then the second.
  - Compare the two spots.
  parts:
  - kind: place
    ask: Drag the tip to where [0, 1] lands.
    start: [0, 1]
    right: [4, -2]
    t: corner
    reply: '[0, 1] lands on [4, −2].'
  - kind: choice
    ask: Where does [2, 0] land?
    right:
    - '[4, −2]'
    wrong:
    - t: '[2, −2]'
      note: 'Send it through the columns: so many of the first, plus so many of the second.'
    - t: '[2, 0]'
      note: That’s where it was. Only [0, 0] is sure to stay.
    reply: Two corners, one spot.
  - kind: choice
    ask: So what is the determinant?
    right:
    - '0'
    wrong:
    - t: '1'
      note: Then the area would have stayed the same.
    - t: It could be anything
      note: Two corners on one spot settle it.
    reply: 'Different corners on one spot: a direction is gone.'
  format: steps
  prompt: A machine has the columns [2, −1] and [4, −2]. Two posters have a corner on [0, 1] and on [2, 0].
  reference_answer: Both corners land on [4, −2]. The machine squashes everything onto one line, so its determinant
    is 0.
  difficulty: 2
  case_of: two-on-one-spot
- key: equal-or-close
  concept: nearly-zero
  kind: check
  dimension: application
  groups:
    'True':
    - '`2 * 3 - 6 == 0`'
    - '`0.5 + 0.25 == 0.75`'
    - '`np.isclose(0.1 + 0.2, 0.3)`'
    'False':
    - '`0.1 + 0.2 == 0.3`'
    - '`0.1 * 3 - 0.3 == 0`'
  replies:
  - piece: '`0.5 + 0.25 == 0.75`'
    note: A half and a quarter fit exactly into a computer’s ones and zeros.
  - piece: '`0.1 + 0.2 == 0.3`'
    note: A tenth never fits exactly. The sum comes out at 0.30000000000000004.
  format: sort
  prompt: What does Python print for each line?
  reference_answer: Whole numbers, halves and quarters are exact. Most other decimals are rounded a tiny bit.
  difficulty: 2
- key: equal-or-close-2
  concept: nearly-zero
  kind: check
  dimension: application
  groups:
    'True':
    - '`7 - 7 == 0`'
    - '`0.25 * 4 == 1`'
    - '`np.isclose(0.1 + 0.7, 0.8)`'
    'False':
    - '`0.1 + 0.7 == 0.8`'
    - '`1.1 * 3 == 3.3`'
  replies:
  - piece: '`0.25 * 4 == 1`'
    note: A quarter is exact in a computer.
  - piece: '`0.1 + 0.7 == 0.8`'
    note: It comes out at 0.7999999999999999.
  format: sort
  prompt: What does Python print for each line?
  reference_answer: '`==` asks for every last digit. `np.isclose` allows for the rounding.'
  difficulty: 2
  case_of: equal-or-close
- key: equal-or-close-3
  concept: nearly-zero
  kind: check
  dimension: application
  groups:
    Exactly equal:
    - A list has 12 films
    - Two usernames match
    - Someone’s birthday is today
    Close enough:
    - Three measured parts add up to 1
    - An average rating came out at 3.7
  replies:
  - piece: An average rating came out at 3.7
    note: Averages are divided, so the last digits get rounded.
  - piece: A list has 12 films
    note: You count films, and counting is exact.
  format: sort
  prompt: Which test should each check use?
  reference_answer: Counts, names and dates are exact. Measured and divided numbers are rounded.
  difficulty: 2
  case_of: equal-or-close
- key: small-or-flat
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Ask where the number came from.
  - Whole numbers are exact, most decimals aren’t.
  - Try a very small machine too.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Small isn’t the same as flat.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which machine breaks it?
    right:
    - One that shrinks to 0.00001 of the size
    wrong:
    - t: One with the columns [1, 2] and [2, 4]
      note: This one really is flat.
    - t: One that turns half around
      note: Its determinant is 1, so the test says False.
    reply: Its determinant is 0.0000000001. That’s tiny, and you can still make it big again.
  format: steps
  prompt: '**Claim:** when `np.isclose(det, 0)` says True, the machine squashes everything flat.'
  reference_answer: The test can’t tell “rounded from 0” from “really that small”. If your machine shrinks a lot,
    look at its columns too.
  difficulty: 2
- key: small-or-flat-2
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Ask where the number came from.
  - Whole numbers are exact, most decimals aren’t.
  - Try a very small machine too.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Nothing gets rounded on the way.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Whole numbers aren’t rounded
    wrong:
    - t: The determinant is never tiny
      note: It can be 0, and that’s what you’re testing for.
    - t: '`==` ignores rounding'
      note: It doesn’t. There’s nothing to ignore here.
    reply: 4 × 3 − 6 × 2 is exactly 0, down to the last digit.
  format: steps
  prompt: '**Claim:** if you work out a × d − b × c from small whole numbers, `== 0` is a safe test.'
  reference_answer: Products and differences of small whole numbers are exact, so 0 comes out as 0.
  difficulty: 2
  case_of: small-or-flat
- key: small-or-flat-3
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Ask where the number came from.
  - Whole numbers are exact, most decimals aren’t.
  - Try a very small machine too.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Rounding comes in between.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which one breaks it?
    right:
    - '`0.1 * 3 - 0.3`'
    wrong:
    - t: '`2 * 3 - 6`'
      note: 'Whole numbers are exact: 0.'
    - t: '`0.5 * 3 - 1.5`'
      note: 'Halves are exact as well: 0.'
    reply: It gives 0.00000000000000005 or so, and not 0.
  format: steps
  prompt: '**Claim:** if a difference should be 0, a computer gives 0.'
  reference_answer: A tenth is rounded before the sum even starts.
  difficulty: 2
  case_of: small-or-flat
- key: it-never-fires
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - det = 0.1 * 3 - 0.3 * 1
  - flat = det == 0
  - 'if flat:'
  - '    print("careful, this is flat")'
  - 'print(flat)                       # False'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 multiplies the right numbers. Print `det` and you’d see 0.00000000000000005. Which line can’t handle
      that?
    reply: Line 2 wants an exact 0.
  - kind: fix
    ask: Fix it.
    text: flat = np.{{isclose}}(det, 0)
    tiles:
    - t: equal
      note: That asks for an exact match, just like `==`.
    - t: greater
      note: That asks whether it’s above 0. It is, by a tiny bit.
    reply: It allows for the rounding, and says True.
    typed:
    - flat = np.isclose(0, det)
    - flat = abs(det) < 1e-9
    - flat = abs(det) < 0.000001
    - flat = abs(det) < 1e-6
    - flat = abs(det) < 1e-8
    - flat = abs(det) < 1e-10
    - flat = round(det, 9) == 0
    slips:
    - t: flat = det < 0
      note: Then every mirror would count as flat, and this one still doesn’t.
    - t: flat = int(det) == 0
      note: That cuts off the decimals, so a determinant of 0.9 would count as flat too.
    - t: flat = det <= 0
      note: It came out a tiny bit above 0, so this says False as well.
  - kind: choice
    ask: Why did the test say False?
    right:
    - Rounding hid a zero
    wrong:
    - t: The wrong numbers were multiplied
      note: Each product takes the numbers it should.
    - t: A minus was read as “flat”
      note: Nobody misread a minus sign here.
    - t: Areas were added, not multiplied
      note: Nothing gets added here that should be multiplied.
    - t: The machine really is flat
      note: It is flat. The question is why the test missed that.
    reply: 0.1 and 0.3 are rounded inside the computer, so the difference isn’t exactly 0.
  format: steps
  prompt: 'This machine squashes everything flat: its columns are [0.1, 1] and [0.3, 3]. The warning never shows
    up.'
  reference_answer: Decimals get rounded. Ask whether the number is close to 0.
  difficulty: 2
- key: it-never-fires-2
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - parts = [0.6, 0.3, 0.1]
  - total = parts[0] + parts[1] + parts[2]
  - ok = total == 1
  - 'print(ok)                         # False'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The parts are right and all three get added. `total` comes out at 0.9999999999999999. Which line can’t
      handle that?
    reply: Line 3 wants an exact 1.
  - kind: fix
    ask: Fix it.
    text: ok = np.{{isclose}}(total, 1)
    tiles:
    - t: equal
      note: That asks for an exact match, just like `==`.
    - t: less
      note: That would accept 0.2 as well.
    reply: It allows for the rounding, and says True.
    typed:
    - ok = np.isclose(1, total)
    - ok = abs(total - 1) < 1e-9
    - ok = abs(total - 1) < 1e-6
    - ok = abs(1 - total) < 1e-9
    - ok = round(total, 9) == 1
    slips:
    - t: ok = total <= 1
      note: That also accepts a mix that adds up to 0.2.
    - t: ok = total > 0.9
      note: Then 0.95 and 5 would both be fine.
    - t: ok = round(total) == 1
      note: That rounds 1.4 down to 1, so a bad mix gets through.
  - kind: choice
    ask: Why was a good mix refused?
    right:
    - Rounding changed the last digits
    wrong:
    - t: One part was left out
      note: Line 2 adds all three.
    - t: 0.6 + 0.3 + 0.1 isn’t 1
      note: On paper it is.
    reply: None of the three parts fits exactly into a computer’s ones and zeros.
  format: steps
  prompt: The three parts of a paint mix should add up to 1. They do on paper, and the program refuses them.
  reference_answer: Compare rounded numbers with `np.isclose`, and never with `==`.
  difficulty: 2
  case_of: it-never-fires
- key: wrong-products
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - (a, c), (b, d) = [[3, 2], [1, 4]]
  - det = a * c - b * d
  - 'print(det)                        # 2'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 names the four numbers, with a and b in the first column. Which pairs should meet?
    reply: Line 2 multiplies along the rows.
  - kind: fix
    ask: Fix it.
    text: det = a * d - {{b * c}}
    tiles:
    - t: a * c
      note: That uses `a` twice and never `b`.
    - t: b * d
      note: That uses `d` twice and never `c`.
    reply: 'Cross over: 3 × 4 − 1 × 2 = 10.'
    typed:
    - det = d * a - b * c
    - det = a * d - c * b
    - det = d * a - c * b
    slips:
    - t: det = a * d + b * c
      note: The second product is taken away, not added.
    - t: det = b * c - a * d
      note: Right size, wrong sign. That says the poster was flipped.
    - t: det = a * b - c * d
      note: That multiplies down the columns. Cross over instead.
  - kind: choice
    ask: Why is it wrong?
    right:
    - The wrong numbers were multiplied
    wrong:
    - t: A minus was read as “flat”
      note: Nobody misread a minus sign here.
    - t: Rounding hid a zero
      note: Every number here is exact.
    - t: Areas were added, not multiplied
      note: Nothing gets added here that should be multiplied.
    - t: The machine really is flat
      note: This machine doesn’t squash anything.
    reply: 3 and 2 stand in the same row. The two products cross over, from corner to corner.
  format: steps
  prompt: The columns are [a, b] = [3, 1] and [c, d] = [2, 4]. The determinant should be 3 × 4 − 1 × 2 = 10.
  reference_answer: 'The determinant crosses over: a × d − b × c.'
  difficulty: 2
- key: wrong-products-2
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - (a, c), (b, d) = [[1, 3], [2, 1]]
  - 'det = a * d - b * c               # -5'
  - paper = 6 * det
  - 'print(paper)                      # -30'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: '−5 is right: 5 times as big, and flipped over. Which line forgets what the minus means?'
    reply: Line 3 orders −30 squares of paper.
  - kind: fix
    ask: Fix it.
    text: paper = 6 * {{abs(det)}}
    tiles:
    - t: det ** 2
      note: That gives 150. It gets rid of the minus and of the right size.
    - t: (det + 6)
      note: That gives 6. Adding isn’t how areas grow.
    reply: '`abs` drops the minus: 6 × 5 = 30.'
    typed:
    - paper = abs(6 * det)
    - paper = abs(det) * 6
    - paper = abs(det * 6)
    slips:
    - t: paper = 6 * -det
      note: Right for a flipped one, wrong for the next one that isn’t.
    - t: paper = 6 + det
      note: Areas get multiplied, not added to.
    - t: paper = max(6 * det, 0)
      note: That orders no paper at all.
  - kind: choice
    ask: What does the minus tell you?
    right:
    - The poster was flipped over
    wrong:
    - t: The machine is broken
      note: A mirror is a fine machine, and its determinant is −1.
    - t: The poster got smaller
      note: It got 5 times as big. Below 1 in size is smaller.
    reply: The size is in the 5. The minus says which side you see.
  format: steps
  prompt: A poster covers 6 squares. This machine flips it over and makes it 5 times as big, so it needs 30 squares
    of paper.
  reference_answer: The size of the determinant is the area. The sign is only about which side is up.
  difficulty: 2
  case_of: wrong-products
- key: mirror-mirror
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - (a, c), (b, d) = [[-1, 0], [0, 1]]
  - det = a * d - b * c
  - 'print(det)                        # -1'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Same area, flipped over
    wrong:
    - t: Below zero always means a bug
      note: It means the poster was flipped.
    - t: The code ran without an error
      note: So did every broken one.
    reply: The 1 says the size stayed. The minus says it was flipped.
  format: steps
  prompt: This machine mirrors posters. Its determinant should be −1.
  reference_answer: −1 × 1 − 0 × 0 = −1. A mirror keeps the size and flips the poster.
  difficulty: 2
- key: mirror-mirror-2
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - (a, c), (b, d) = [[-1, 0], [0, 1]]
  - 'det = a * d - b * c               # -1'
  - is_ok = det > 0
  - 'print(is_ok)                   # False'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: −1 is right for a mirror. Which line decides what counts as flat?
    reply: Line 3 throws out every flipped poster.
  - kind: fix
    ask: Fix it.
    text: is_ok = det {{!=}} 0
    tiles:
    - t: '>='
      note: That still refuses −1, and lets the flat ones in.
    - t: ==
      note: That says True only for the flat ones.
    reply: Only 0 is flat. These are whole numbers, so an exact test is safe.
    typed:
    - is_ok = abs(det) > 0
    - is_ok = not det == 0
    - is_ok = det < 0 or det > 0
    - is_ok = not np.isclose(det, 0)
    - is_ok = bool(det)
    slips:
    - t: is_ok = True
      note: Right for this one. It also accepts the flat ones.
    - t: is_ok = det < 0
      note: Now it accepts only the flipped ones.
  - kind: choice
    ask: Why did it refuse the mirror?
    right:
    - A minus was read as “flat”
    wrong:
    - t: The wrong numbers were multiplied
      note: Each product takes the numbers it should.
    - t: Rounding hid a zero
      note: Every number here is exact.
    - t: Areas were added, not multiplied
      note: Nothing gets added here that should be multiplied.
    - t: The machine really is flat
      note: This machine doesn’t squash anything.
    reply: Below zero is flipped. Only zero is flat.
  format: steps
  prompt: The app should accept every machine that doesn’t squash the poster flat. It turns the mirror down.
  reference_answer: Negative means flipped, zero means flat. Only flat gets turned down.
  difficulty: 2
  case_of: mirror-mirror
- key: mirror-mirror-3
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - first  = np.array([[3, 0], [0, 1]])
  - second = np.array([[2, 5], [0, 1]])
  - M = second @ first
  - 'print(M[0,0] * M[1,1] - M[0,1] * M[1,0])  # 6'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - 3 times, then 2 times, is 6 times
    wrong:
    - t: Both have a 0 in the corner
      note: That makes the sum short. It isn’t why it’s right.
    - t: 6 is a whole number
      note: So is 5, and that would be wrong.
    reply: Each machine multiplies the area it’s given.
  format: steps
  prompt: Two machines run in a row. The first makes areas 3 times as big, the second 2 times.
  reference_answer: 'Determinants multiply when machines run in a row: 3 × 2 = 6.'
  difficulty: 2
  case_of: mirror-mirror
- key: area-recall-1
  concept: matrix-determinant
  kind: end_check
  stage: recall
  dimension: recall
  text: For the columns [a, b] and [c, d] it’s a × {{d}} − b × {{c}}.
  decoys:
  - a
  - b
  format: blanks
  prompt: Fill in the determinant.
  reference_answer: The two products cross over.
  difficulty: 1
- key: area-recall-2
  concept: matrix-determinant
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    Everything is flat:
    - '0'
    The area stays:
    - '1'
    Flipped over:
    - −2
  format: sort
  prompt: What does each determinant say?
  reference_answer: 0 leaves no area, 1 keeps it, and a minus flips it.
  difficulty: 1
- key: area-apply-1
  concept: matrix-determinant
  kind: end_check
  stage: apply
  dimension: application
  answer: 10
  tolerance: 0
  format: numeric
  prompt: The columns are [4, 1] and [2, 3]. What is the determinant?
  reference_answer: 4 × 3 − 1 × 2 = 10.
  difficulty: 2
- key: area-distinguish-1
  concept: matrix-determinant
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    For sure:
    - It needs just as much paper
    - You see its front
    Not for sure:
    - It looks the same
    - Its edges are as long as before
  replies:
  - piece: Its edges are as long as before
    note: A lean makes two of them longer and keeps the area.
  format: sort
  prompt: A poster goes through a machine with the determinant 1. What do you know for sure?
  reference_answer: The determinant speaks about area and side. It says nothing about shape.
  difficulty: 3
- key: area-transfer-1
  concept: matrix-determinant
  kind: end_check
  stage: transfer
  dimension: application
  answer: 9
  tolerance: 0
  format: numeric
  prompt: A photo gets three times as wide and three times as tall. How many times as many pixels does it have?
  reference_answer: 3 × 3 = 9. Size in both directions multiplies.
  difficulty: 2
- key: zero-recall-1
  concept: nearly-zero
  kind: end_check
  stage: recall
  dimension: recall
  text: Use np.{{isclose}}(a, b) in place of a {{==}} b.
  decoys:
  - array
  - '!='
  format: blanks
  prompt: Two rounded numbers should be equal. How do you compare them in Python?
  reference_answer: Rounding changes the last digits, so ask whether they’re close.
  difficulty: 1
- key: zero-apply-1
  concept: nearly-zero
  kind: end_check
  stage: apply
  dimension: application
  groups:
    'True':
    - '`3 * 2 - 6 == 0`'
    - '`np.isclose(0.1 * 3, 0.3)`'
    'False':
    - '`0.1 * 3 == 0.3`'
  format: sort
  prompt: Which of these does Python call True?
  reference_answer: Whole numbers are exact. Tenths are rounded.
  difficulty: 2
- key: zero-distinguish-1
  concept: nearly-zero
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Could be:
    - It’s 0, and got rounded
    - The machine shrinks a lot
    Can’t be:
    - The machine flips the poster
    - The area stays the same
  replies:
  - piece: The machine shrinks a lot
    note: Tiny on purpose is possible. Look at the columns.
  format: sort
  prompt: A determinant prints as 0.0000000000000001. What could that mean? Sort the ideas.
  reference_answer: 'Nearly zero has two causes: rounding, or a machine that really is that small.'
  difficulty: 3
- key: zero-transfer-1
  concept: nearly-zero
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Store whole cents
    correct: true
  - text: Compare the sums with `==`
    note: That’s what shows the trouble. It doesn’t fix it.
  - text: Round every price up
    note: Then every customer pays too much.
  format: choice
  prompt: A shop stores prices as decimals, and sometimes the sum is a cent off. What is the best fix?
  reference_answer: Whole numbers are exact, so 1999 cents never drifts.
  difficulty: 3
- key: zero-connect-1
  concept: nearly-zero
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - (a, c), (b, d) = M
  - det = a * d - b * c
  - flat = det == 0
  wrong: 2
  fix: flat = np.isclose(det, 0)
  decoys:
  - flat = det < 0
  - flat = det != 0
  replies:
  - piece: flat = det < 0
    note: Below zero is flipped, not flat.
  - piece: flat = det != 0
    note: That says True for everything that isn’t flat.
  format: fix
  prompt: This should warn about flat machines, whatever numbers are in the columns. Fix the wrong line.
  reference_answer: The determinant is right. The test has to allow for rounding.
  difficulty: 3
- key: back-to-three-rows-3
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - M = np.array([[1, 1, 2],
  - '              [0, 1, 4],'
  - '              [0, 0, 1]])'
  - print(M @ [1, 3, 1])
  solved:
  - Write the point with an extra 1 at the end.
  - Take each row of the matrix, multiply matching places, and add.
  - The 1 picks up the third column exactly once.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 6
    reply: The top row gives 4, and the third column adds 2.
    slips:
    - t: 4
      note: You left out the third column. The extra 1 adds it.
  - kind: number
    ask: And how far up?
    right: 7
    reply: The middle row gives 3, and the third column adds 4.
    slips:
    - t: 3
      note: You left out the third column. The extra 1 adds it.
  format: steps
  prompt: Where does this machine send the point [1, 3]?
  reference_answer: '[1, 3] lands on [6, 7].'
  difficulty: 2
  case_of: back-to-three-rows
- key: back-to-the-star-3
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
    - at: [1, 2]
  solved:
  - From the star, the point is [0, 2] away.
  - Turn that step.
  - Add the star again.
  parts:
  - kind: place
    ask: Drag the tip to its new spot.
    start: [1, 4]
    right: [3, 2]
    t: point
    reply: 'Seen from the star it was [0, 2], and it turns to [2, 0]. Add the star: [3, 2].'
    slips:
    - t: [4, -1]
      note: That turns it around the middle of the grid, [0, 0].
    - t: [2, 0]
      note: That forgets to move back by [1, 2].
  format: steps
  prompt: Make a quarter turn to the right around the star at [1, 2]. Where does the point [1, 4] land?
  reference_answer: '[1, 4] is [0, 2] from the star. Turned that’s [2, 0], so it lands on [3, 2].'
  difficulty: 2
  case_of: back-to-the-star
- key: back-to-one-line-3
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-7, 4]
    y: [-3, 3]
    arrows:
    - at: [3, 1]
      t: '[3, 1]'
    - at: [-6, -2]
      t: '[−6, −2]'
  solved:
  - Is one of them the other one, stretched?
  - Cross-multiply to check.
  parts:
  - kind: choice
    ask: On one line?
    right:
    - 'Yes: one is −2 times the other'
    wrong:
    - t: 'No: they point opposite ways'
      note: Opposite ways, and still along one line.
    - t: 'No: one has minus signs'
      note: A minus turns the arrow around on the same line.
    reply: −2 × [3, 1] is [−6, −2].
  format: steps
  prompt: Take the arrows [3, 1] and [−6, −2]. Do they lie on one line?
  reference_answer: −2 × [3, 1] is [−6, −2].
  difficulty: 2
  case_of: back-to-one-line
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: the-extra-one -->
<!-- short -->

<!-- task: back-to-three-rows -->

<!-- task: back-to-the-star -->

<!-- task: back-to-one-line -->

## How much paper does it need? {#area}
<!-- locator: Idea 2 -->
<!-- concept: matrix-determinant -->
<!-- short -->

The studio prints on expensive paper, so it wants to know how much each machine uses.

This one leans a poster: [1, 0] stays, and [0, 1] lands on [1, 1].

<!-- figure: 1 -->

### Watch the area
The small square, 1 by 1, went through a machine with the columns [2, 0] and [0, 3]. It became a box, 2 across and 3 up.

<!-- figure: 2 -->

### Why leaning is free
Think of a stack of cards. Push it sideways, and it’s still the same cards.

<!-- figure: 3 -->

<!-- task: paper-needed -->

<!-- task: what-happened-to-the-area -->

<!-- task: two-on-one-spot -->

<!-- task: area-claims -->

## Zero, or nearly zero? {#zero}
<!-- locator: Idea 3 -->
<!-- concept: nearly-zero -->
<!-- short -->

### The warning that never came
This machine is flat: its columns are [0.1, 1] and [0.3, 3]. On paper, 0.1 × 3 − 1 × 0.3 is exactly 0.

<!-- figure: 1 -->

<!-- task: equal-or-close -->

<!-- task: small-or-flat -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: matrix-determinant -->
<!-- short -->

<!-- task: it-never-fires -->

<!-- task: mirror-mirror -->

<!-- task: wrong-products -->

### Tell a friend
The determinant says how many times bigger every area gets. Zero is flat, and a minus is the back of the paper.

Next puzzle: someone ran the wrong machine on 5,000 posters, and the originals are gone. Can you get them **back**?

## How much paper? {#full-area}
<!-- locator: Full text -->

Send a 1 by 1 square through a machine. Its bottom edge becomes the first column, its left edge the second column, and the square becomes a slanted box. The area of that box is the **determinant**, and every other area gets multiplied by the same number.

For the columns [a, b] and [c, d] it’s a × d − b × c.

- **[2, 0] and [0, 3]:** 2 × 3 − 0 × 0 = 6. A poster needs 6 times the paper.
- **[1, 0] and [1, 1]:** 1 × 1 − 0 × 1 = 1. Leaning is free, like pushing a stack of cards sideways.
- **[1, 2] and [2, 4]:** 1 × 4 − 2 × 2 = 0. Both edges lie on one line, and there’s no room between them. Different points land on the same spot.
- **[−1, 0] and [0, 1]:** −1. The size stays, and you see the back of the paper.

Doubling **both** directions gives 4, not 2. And when two machines run in a row, their determinants multiply.

## Zero, or nearly zero? {#full-zero}
<!-- locator: Full text -->

A computer stores numbers in ones and zeros. Halves and quarters fit exactly. A tenth doesn’t, just as a third never ends when you write it in decimals. So 0.1 is stored a tiny bit off, and `0.1 + 0.2` comes out at 0.30000000000000004.

That matters whenever you compare. `det == 0` asks for every last digit. For the flat machine with the columns [0.1, 1] and [0.3, 3], the determinant comes out at 0.00000000000000005. The test says “not flat”, and the program goes on with nonsense.

Use `np.isclose(det, 0)`. It asks whether the difference is small enough to be rounding.

Two limits:

1. **Counting is exact.** Whole numbers, names and dates want `==`.
2. **Small isn’t flat.** A machine that shrinks everything to 0.00001 of its size has a determinant of 0.0000000001. `np.isclose` calls that zero, and yet you could undo it. When numbers are tiny on purpose, compare them with something of their own size.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Determinants and volumes](https://textbooks.math.gatech.edu/ila/determinants-volumes.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with boxes you can drag.
