---
slug: where-does-everything-land
title: Where does everything land?
objectives:
- 'Read a matrix by its columns: where [1, 0] and [0, 1] land'
- Work out where any other arrow lands
- Tell what no matrix can do
concepts:
- matrix-transformations
- fixed-middle
exercises:
- key: back-to-mixing
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 5]
    arrows:
    - at: [2, 0]
      t: '[2, 0]'
    - at: [0, 1]
      t: '[0, 1]'
  solved:
  - Stretch each arrow first.
  - Then add the two, place by place.
  parts:
  - kind: choice
    ask: The spot?
    right:
    - '[6, 4]'
    wrong:
    - t: '[2, 1]'
      note: That’s one of each. The amounts are 3 and 4.
    - t: '[8, 3]'
      note: 'The amounts got swapped: 3 goes with [2, 0].'
    reply: 3 × [2, 0] is [6, 0], and 4 × [0, 1] is [0, 4].
  format: steps
  prompt: Take 3 of [2, 0] and 4 of [0, 1]. Where do you land?
  reference_answer: 3 × [2, 0] is [6, 0], and 4 × [0, 1] is [0, 4]. Together [6, 4].
  difficulty: 2
- key: back-to-mixing-2
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 3]
    y: [-1, 6]
    arrows:
    - at: [1, 1]
      t: '[1, 1]'
    - at: [0, 1]
      t: '[0, 1]'
  solved:
  - Stretch each arrow first.
  - Then add the two, place by place.
  parts:
  - kind: choice
    ask: The spot?
    right:
    - '[2, 5]'
    wrong:
    - t: '[1, 2]'
      note: That’s one of each. The amounts are 2 and 3.
    - t: '[3, 5]'
      note: 'The amounts got swapped: 2 goes with [1, 1].'
    reply: 2 × [1, 1] is [2, 2], and 3 × [0, 1] is [0, 3].
  format: steps
  prompt: Take 2 of [1, 1] and 3 of [0, 1]. Where do you land?
  reference_answer: 2 × [1, 1] is [2, 2], and 3 × [0, 1] is [0, 3]. Together [2, 5].
  difficulty: 2
  case_of: back-to-mixing
- key: back-to-stretching-arrows
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-5, 5]
    y: [-4, 4]
    arrows:
    - at: [2, -1]
      tone: quiet
  solved:
  - Multiply the first number, then the second.
  - A minus turns the arrow around.
  - Count across, then up.
  parts:
  - kind: place
    ask: Drag the tip.
    start: [2, -1]
    right: [-4, 2]
    t: new
    reply: 'Both places times −2: [−4, 2].'
    slips:
    - t: [4, -2]
      note: Right length, wrong way. Times −2 turns it around.
    - t: [-4, -2]
      note: Only the first number flipped. −2 × −1 is 2.
  format: steps
  prompt: An arrow is [2, −1]. Multiply it by −2. Drag the tip to where it ends.
  reference_answer: −2 × [2, −1] = [−4, 2].
  difficulty: 2
- key: back-to-stretching-arrows-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-5, 5]
    y: [-4, 4]
    arrows:
    - at: [-1, 3]
      tone: quiet
  solved:
  - Multiply the first number, then the second.
  - A minus turns the arrow around.
  - Count across, then up.
  parts:
  - kind: place
    ask: Drag the tip.
    start: [-1, 3]
    right: [1, -3]
    t: new
    reply: 'Both places times −1: [1, −3].'
    slips:
    - t: [1, 3]
      note: Only the first number flipped. Both places change sign.
    - t: [-1, -3]
      note: Only the second number flipped. Both places change sign.
  format: steps
  prompt: An arrow is [−1, 3]. Multiply it by −1. Drag the tip to where it ends.
  reference_answer: −1 × [−1, 3] = [1, −3].
  difficulty: 2
  case_of: back-to-stretching-arrows
- key: back-to-scores
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 5
    reply: 8 − 3 = 5.
    slips:
    - t: 11
      note: The second product is 3 × −1, so take 3 away.
  format: steps
  prompt: What is the dot product of [2, 3] and [4, −1]?
  reference_answer: 8 − 3 = 5.
  difficulty: 2
- key: back-to-scores-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: -7
    reply: 3 − 10 = −7.
    slips:
    - t: 13
      note: The second product is −2 × 5, so take 10 away.
  format: steps
  prompt: What is the dot product of [3, −2] and [1, 5]?
  reference_answer: 3 − 10 = −7.
  difficulty: 2
  case_of: back-to-scores
- key: send-it-through
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-3, 4]
    y: [-2, 3]
    names:
    - across
    - up
    arrows:
    - at: [2, 1]
      t: 1st
    - at: [-1, 1]
      t: 2nd
    machine:
      columns: [[2, 1], [-1, 1]]
  confidence: true
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[5, 4]'
    wrong:
    - t: '[−1, 4]'
      note: The amounts got swapped. Take 3 of the first spot and 1 of the second.
    - t: '[1, 2]'
      note: That’s where [1, 1] lands. This arrow is [3, 1].
    reply: 3 × [2, 1] plus 1 × [−1, 1] is [5, 4].
  format: steps
  prompt: A machine sends [1, 0] to [2, 1], and [0, 1] to [−1, 1]. Where does it send [3, 1]?
  reference_answer: 3 × [2, 1] plus 1 × [−1, 1] is [5, 4].
  difficulty: 2
- key: send-it-through-2
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 3]
    y: [-2, 4]
    names:
    - across
    - up
    arrows:
    - at: [0, 2]
      t: 1st
    - at: [1, 0]
      t: 2nd
    machine:
      columns: [[0, 2], [1, 0]]
  confidence: true
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[3, 8]'
    wrong:
    - t: '[4, 6]'
      note: The amounts got swapped. Take 4 of the first spot and 3 of the second.
    - t: '[1, 2]'
      note: That’s where [1, 1] lands. This arrow is [4, 3].
    reply: 4 × [0, 2] plus 3 × [1, 0] is [3, 8].
  format: steps
  prompt: A machine sends [1, 0] to [0, 2], and [0, 1] to [1, 0]. Where does it send [4, 3]?
  reference_answer: 4 × [0, 2] plus 3 × [1, 0] is [3, 8].
  difficulty: 2
  case_of: send-it-through
- key: send-it-through-3
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 3]
    y: [-3, 3]
    names:
    - across
    - up
    arrows:
    - at: [1, 1]
      t: 1st
    - at: [1, -1]
      t: 2nd
    machine:
      columns: [[1, 1], [1, -1]]
  confidence: true
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[7, −3]'
    wrong:
    - t: '[7, 3]'
      note: The amounts got swapped. Take 2 of the first spot and 5 of the second.
    - t: '[2, 0]'
      note: That’s where [1, 1] lands. This arrow is [2, 5].
    reply: 2 × [1, 1] plus 5 × [1, −1] is [7, −3].
  format: steps
  prompt: A machine sends [1, 0] to [1, 1], and [0, 1] to [1, −1]. Where does it send [2, 5]?
  reference_answer: 2 × [1, 1] plus 5 × [1, −1] is [7, −3].
  difficulty: 2
  case_of: send-it-through
- key: send-it-through-4
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 5]
    y: [-2, 4]
    names:
    - across
    - up
    arrows:
    - at: [3, 0]
      t: 1st
    - at: [1, 2]
      t: 2nd
    machine:
      columns: [[3, 0], [1, 2]]
  confidence: true
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[5, −2]'
    wrong:
    - t: '[−1, 4]'
      note: The amounts got swapped. Take 2 of the first spot and −1 of the second.
    - t: '[4, 2]'
      note: That’s where [1, 1] lands. This arrow is [2, −1].
    reply: 2 × [3, 0] plus −1 × [1, 2] is [5, −2].
  format: steps
  prompt: A machine sends [1, 0] to [3, 0], and [0, 1] to [1, 2]. Where does it send [2, −1]?
  reference_answer: 2 × [3, 0] plus −1 × [1, 2] is [5, −2].
  difficulty: 2
  case_of: send-it-through
- key: build-the-machine
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - Start with [1, 0]. Where should it end up?
  - Then ask the same about [0, 1].
  - Write the two spots down as the first and second column.
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] should land.
    start: [1, 0]
    right: [0, -1]
    t: 1st
    reply: '[1, 0] lands on [0, −1]. That’s the first column.'
    slips:
    - t: [0, 1]
      note: That’s a quarter turn to the left.
    - t: [-1, 0]
      note: That’s half a turn.
  - kind: choice
    ask: And where does [0, 1] land?
    right:
    - '[1, 0]'
    wrong:
    - t: '[−1, 0]'
      note: Up turned into left. That’s the other way around.
    - t: '[0, 1]'
      note: Then up wouldn’t turn at all.
    reply: Up turns into right.
  format: steps
  prompt: Build a machine that turns everything a quarter turn to the right.
  reference_answer: 'Right turns into down, and up turns into right: columns [0, −1] and [1, 0].'
  difficulty: 2
- key: build-the-machine-2
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - Start with [1, 0]. Where should it end up?
  - Then ask the same about [0, 1].
  - Write the two spots down as the first and second column.
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] should land.
    start: [1, 0]
    right: [-1, 0]
    t: 1st
    reply: '[1, 0] lands on [−1, 0]. That’s the first column.'
    slips:
    - t: [0, 1]
      note: That turns it. A mirror keeps it flat.
  - kind: choice
    ask: And where does [0, 1] land?
    right:
    - '[0, 1]'
    wrong:
    - t: '[0, −1]'
      note: Then it’s upside down as well. That’s half a turn.
    - t: '[1, 0]'
      note: Then up would lie flat.
    reply: Up stays up in a left to right mirror.
  format: steps
  prompt: Build a machine that mirrors everything left to right.
  reference_answer: 'Right becomes left, and up stays up: columns [−1, 0] and [0, 1].'
  difficulty: 2
  case_of: build-the-machine
- key: build-the-machine-3
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - Start with [1, 0]. Where should it end up?
  - Then ask the same about [0, 1].
  - Write the two spots down as the first and second column.
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] should land.
    start: [1, 0]
    right: [3, 0]
    t: 1st
    reply: '[1, 0] lands on [3, 0]. That’s the first column.'
    slips:
    - t: [3, 3]
      note: That lifts it too. The height should stay.
    - t: [0, 3]
      note: That stands it up. Wider means further across.
  - kind: choice
    ask: And where does [0, 1] land?
    right:
    - '[0, 1]'
    wrong:
    - t: '[0, 3]'
      note: Then it gets three times as tall too.
    - t: '[1, 1]'
      note: Then it leans to the right.
    reply: The height stays, so up stays up.
  format: steps
  prompt: Build a machine that makes everything three times as wide and keeps the height.
  reference_answer: 'Only across gets stretched: columns [3, 0] and [0, 1].'
  difficulty: 2
  case_of: build-the-machine
- key: build-the-machine-4
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - Start with [1, 0]. Where should it end up?
  - Then ask the same about [0, 1].
  - Write the two spots down as the first and second column.
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] should land.
    start: [1, 0]
    right: [-1, 0]
    t: 1st
    reply: '[1, 0] lands on [−1, 0]. That’s the first column.'
    slips:
    - t: [0, 1]
      note: That’s a quarter turn. Go twice as far.
    - t: [0, -1]
      note: That’s a quarter turn. Go twice as far.
  - kind: choice
    ask: And where does [0, 1] land?
    right:
    - '[0, −1]'
    wrong:
    - t: '[0, 1]'
      note: Then it’s a mirror. A half turn flips up as well.
    - t: '[1, 0]'
      note: Then up has only gone a quarter turn.
    reply: Up turns into down.
  format: steps
  prompt: Build a machine that turns everything half a turn, like a wheel.
  reference_answer: 'Both directions turn around: columns [−1, 0] and [0, −1].'
  difficulty: 2
  case_of: build-the-machine
- key: name-the-machine
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 6]
    y: [-1, 4]
    names:
    - across
    - up
    machine:
      columns: [[1, 0], [1, 1]]
      shape: poster
  solved:
  - Follow the bottom edge first. That shows where [1, 0] went.
  - Then follow the left edge. That shows where [0, 1] went.
  parts:
  - kind: choice
    ask: What happened to the poster?
    right:
    - It leaned to the right
    wrong:
    - t: It turned to the right
      note: A turn would tilt the bottom edge. It’s still flat.
    - t: It got wider
      note: 'Measure the bottom edge: still 2.'
    reply: The bottom stayed, and the top slid over.
  - kind: choice
    ask: Which columns do that?
    right:
    - '[1, 0] and [1, 1]'
    wrong:
    - t: '[1, 1] and [0, 1]'
      note: That keeps the left edge upright and tilts the bottom.
    - t: '[2, 0] and [0, 1]'
      note: That makes it twice as wide.
    reply: Right stays right. Up now also goes one to the right.
  format: steps
  prompt: The dotted outline is the poster before the machine ran. What did the machine do?
  reference_answer: The bottom edge stays, so [1, 0] stays. The left edge leans, so [0, 1] lands on [1, 1].
  difficulty: 2
- key: name-the-machine-2
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-4, 5]
    y: [-4, 4]
    names:
    - across
    - up
    machine:
      columns: [[-1, 0], [0, 1]]
      shape: poster
  solved:
  - Follow the bottom edge first. That shows where [1, 0] went.
  - Then follow the left edge. That shows where [0, 1] went.
  parts:
  - kind: choice
    ask: What happened to the poster?
    right:
    - It was mirrored left to right
    wrong:
    - t: It turned half a turn
      note: Then the title would be at the bottom.
    - t: It slid to the left
      note: A slide would keep the hill on its own side.
    reply: The hill moved to the other side, and up is still up.
  - kind: choice
    ask: Which columns do that?
    right:
    - '[−1, 0] and [0, 1]'
    wrong:
    - t: '[1, 0] and [0, −1]'
      note: That puts it upside down.
    - t: '[−1, 0] and [0, −1]'
      note: That’s half a turn.
    reply: Right becomes left, and up stays up.
  format: steps
  prompt: The dotted outline is the poster before the machine ran. What did the machine do?
  reference_answer: '[1, 0] lands on [−1, 0], and [0, 1] stays.'
  difficulty: 2
  case_of: name-the-machine
- key: name-the-machine-3
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-4, 5]
    y: [-4, 4]
    names:
    - across
    - up
    machine:
      columns: [[0, 1], [-1, 0]]
      shape: poster
  solved:
  - Follow the bottom edge first. That shows where [1, 0] went.
  - Then follow the left edge. That shows where [0, 1] went.
  parts:
  - kind: choice
    ask: What happened to the poster?
    right:
    - It turned a quarter to the left
    wrong:
    - t: It turned a quarter to the right
      note: Then the title would be on the right.
    - t: It was mirrored
      note: 'Follow the hill: nothing changed sides, it only turned.'
    reply: The title is on the left side now.
  - kind: choice
    ask: Which columns do that?
    right:
    - '[0, 1] and [−1, 0]'
    wrong:
    - t: '[0, −1] and [1, 0]'
      note: That’s a quarter turn to the right.
    - t: '[0, 1] and [1, 0]'
      note: That swaps across and up, which mirrors it.
    reply: Right becomes up, and up becomes left.
  format: steps
  prompt: The dotted outline is the poster before the machine ran. What did the machine do?
  reference_answer: '[1, 0] lands on [0, 1], and [0, 1] lands on [−1, 0].'
  difficulty: 2
  case_of: name-the-machine
- key: name-the-machine-4
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 6]
    y: [-1, 4]
    names:
    - across
    - up
    machine:
      columns: [[2, 0], [0, 0.5]]
      shape: poster
  solved:
  - Follow the bottom edge first. That shows where [1, 0] went.
  - Then follow the left edge. That shows where [0, 1] went.
  parts:
  - kind: choice
    ask: What happened to the poster?
    right:
    - It got wider and flatter
    wrong:
    - t: It got bigger both ways
      note: 'Look at the top edge: it came down.'
    - t: It leaned over
      note: All four corners are still square.
    reply: Twice as wide, half as tall.
  - kind: choice
    ask: Which columns do that?
    right:
    - '[2, 0] and [0, 0.5]'
    wrong:
    - t: '[0.5, 0] and [0, 2]'
      note: That makes it thinner and taller.
    - t: '[2, 0] and [0, 2]'
      note: That makes everything twice as big.
    reply: Across doubles, and up is halved.
  format: steps
  prompt: The dotted outline is the poster before the machine ran. What did the machine do?
  reference_answer: 'Across doubles, up is halved: columns [2, 0] and [0, 0.5].'
  difficulty: 2
  case_of: name-the-machine
- key: what-it-cant-do
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Try [0, 0] first.
  - Then try one arrow and its double.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For every matrix there is.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - 0 of each column is nothing
    wrong:
    - t: The columns are whole numbers
      note: They don’t have to be. [0.5, 0.3] is fine too.
    - t: '[0, 0] is too small to move'
      note: Size isn’t why. [0.01, 0] does move.
    reply: 0 × the first plus 0 × the second is always [0, 0].
  format: steps
  prompt: '**Claim:** a matrix leaves [0, 0] where it is.'
  reference_answer: '[0, 0] takes none of either column, so there’s nothing to add up.'
  difficulty: 2
- key: what-it-cant-do-2
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Try [0, 0] first.
  - Then try one arrow and its double.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Keeping the middle isn’t enough.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which rule breaks it?
    right:
    - Square both numbers
    wrong:
    - t: Double both numbers
      note: Columns [2, 0] and [0, 2] do that.
    - t: Swap the two numbers
      note: Columns [0, 1] and [1, 0] do that.
    reply: '[1, 1] stays, but its double, [2, 2], goes to [4, 4]. A matrix would double the landing spot too.'
  format: steps
  prompt: '**Claim:** if a rule keeps [0, 0] in place, one matrix can do it.'
  reference_answer: A matrix also sends a doubled arrow to the doubled spot. Squaring doesn’t.
  difficulty: 2
  case_of: what-it-cant-do
- key: what-it-cant-do-3
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Try [0, 0] first.
  - Then try one arrow and its double.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For every matrix and every arrow.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Twice as many of each column
    wrong:
    - t: The machine stretches things
      note: It holds for turns and mirrors as well.
    - t: The arrow has whole numbers
      note: Decimals work the same way.
    reply: '[2, 6] takes twice as much of both columns as [1, 3] does.'
  format: steps
  prompt: '**Claim:** double an arrow, and its landing spot doubles too.'
  reference_answer: Doubling the arrow doubles both amounts, so the whole mix doubles.
  difficulty: 2
  case_of: what-it-cant-do
- key: what-it-cant-do-4
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Try [0, 0] first.
  - Then try one arrow and its double.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: One spot gives it away.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which spot breaks it?
    right:
    - '[0, 0]'
    wrong:
    - t: '[1, 0]'
      note: It should go to [4, 0], and columns starting with [4, 0] manage that.
    - t: '[0, 1]'
      note: It should go to [3, 1], and a second column of [3, 1] manages that.
    reply: It should go to [3, 0], and no matrix moves it.
  format: steps
  prompt: '**Claim:** one matrix can move every poster 3 to the right.'
  reference_answer: Moving everything over moves the middle, and a matrix can’t do that.
  difficulty: 2
  case_of: what-it-cant-do
- key: matrix-or-not
  concept: fixed-middle
  kind: check
  dimension: application
  groups:
    One matrix can:
    - Double the width
    - Mirror it left to right
    - Turn it around the middle
    It can’t:
    - Move it 3 to the right
    - Bend its edges into curves
  replies:
  - piece: Move it 3 to the right
    note: Then [0, 0] would have to move.
  - piece: Bend its edges into curves
    note: A matrix keeps straight lines straight.
  format: sort
  prompt: The studio wants these changes. Which can one matrix do on its own?
  reference_answer: A matrix keeps the middle in place and straight lines straight. Whatever breaks one of those
    needs something else.
  difficulty: 2
- key: matrix-or-not-2
  concept: fixed-middle
  kind: check
  dimension: application
  groups:
    One matrix can:
    - '[2x, y]'
    - '[y, x]'
    - '[x + y, y]'
    It can’t:
    - '[x + 2, y]'
    - '[x × y, y]'
  replies:
  - piece: '[x + y, y]'
    note: Columns [1, 0] and [1, 1] do exactly this.
  - piece: '[x + 2, y]'
    note: '[0, 0] would go to [2, 0].'
  format: sort
  prompt: Here are rules for a point [x, y]. Which can one matrix do on its own?
  reference_answer: Every place has to be so much x plus so much y, with nothing left over.
  difficulty: 2
  case_of: matrix-or-not
- key: matrix-or-not-3
  concept: fixed-middle
  kind: check
  dimension: application
  groups:
    One matrix can:
    - Upside down
    - Half the size, from the middle
    - Lean to the right
    It can’t:
    - Move to the top corner
    - Fish-eye bulge
  replies:
  - piece: Fish-eye bulge
    note: Straight lines come out curved.
  - piece: Half the size, from the middle
    note: Columns [0.5, 0] and [0, 0.5].
  format: sort
  prompt: A photo app has these buttons. Which can one matrix do on its own?
  reference_answer: Upside down, smaller and leaning all keep the middle. Moving doesn’t, and a bulge bends lines.
  difficulty: 2
  case_of: matrix-or-not
- key: rows-went-in
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - 'first, second = [2, 0], [1, 1]    # landing spots'
  - M = np.array([first, second])
  - 'print(M @ np.array([0, 1]))       # [0 1]'
  solved:
  - 'Read the matrix by columns: down, not across.'
  - Send [1, 0] and [0, 1] through it by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The landing spots are as asked. Which line builds the matrix from them?
    reply: Line 2 lays the landing spots down as rows.
  - kind: fix
    ask: Fix it.
    text: M = np.{{column_stack}}([first, second])
    tiles:
    - t: vstack
      note: That stacks them as rows again.
    - t: hstack
      note: That glues them into one row of four numbers.
    reply: Now each landing spot stands upright as a column.
    typed:
    - M = np.array([first, second]).T
    - M = np.array([[2, 1], [0, 1]])
    - M = np.transpose([first, second])
    - M = np.stack([first, second], axis=1)
    - M = np.array([[first[0], second[0]], [first[1], second[1]]])
    slips:
    - t: M = np.array([second, first])
      note: Still rows, in another order.
    - t: M = np.array([[2, 0], [1, 1]])
      note: The same matrix as before, typed out.
  - kind: choice
    ask: Why did [0, 1] land on [0, 1]?
    right:
    - The landing spots went in as rows
    wrong:
    - t: The wrong direction got stretched
      note: Both directions got the stretch the goal asks for.
    - t: A move is an add, not a multiply
      note: Nothing needs to move over here.
    - t: The matrix moved the middle
      note: No matrix can move the middle.
    - t: The two columns were swapped
      note: Swapping them would send [0, 1] to [2, 0].
    reply: '`np.array` reads across, so [2, 0] became the top row.'
  format: steps
  prompt: '[1, 0] should land on [2, 0], and [0, 1] should land on [1, 1].'
  reference_answer: '`np.array` fills rows. Landing spots belong in columns.'
  difficulty: 2
- key: rows-went-in-2
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - 'corner = np.array([2, 3])          # [across, up]'
  - M = np.array([[1, 0], [0, 2]])
  - 'print(M @ corner)                 # [2 6]'
  solved:
  - 'Read the matrix by columns: down, not across.'
  - Send [1, 0] and [0, 1] through it by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The corner is right. Which line decides how much each direction grows?
    reply: Line 2 stretches up, not across.
  - kind: fix
    ask: Fix it.
    text: M = np.array([[{{2}}, 0], [0, 1]])
    tiles:
    - t: '0'
      note: 'That squashes the poster flat: every corner lands at 0 across.'
    - t: '-2'
      note: That doubles it and mirrors it too.
    reply: 'The first column is [2, 0], so across doubles: [4, 3].'
    typed:
    - M = np.diag([2, 1])
    - M = np.array([[2, 0], [0, 1.0]])
    - M = np.array([[2.0, 0], [0, 1]])
    slips:
    - t: M = np.array([[2, 0], [0, 2]])
      note: Now it’s twice as tall as well.
    - t: M = np.array([[1, 2], [0, 1]])
      note: That leans the poster. It doesn’t widen it.
    - t: M = np.array([[1, 0], [2, 1]])
      note: That tilts the bottom edge.
  - kind: choice
    ask: Why did it get taller?
    right:
    - The wrong direction got stretched
    wrong:
    - t: The landing spots went in as rows
      note: Rows and columns read the same in this matrix. Look at where the 2 sits.
    - t: A move is an add, not a multiply
      note: Nothing needs to move over here.
    - t: The matrix moved the middle
      note: No matrix can move the middle.
    - t: The two columns were swapped
      note: The first column is still the first one.
    reply: The 2 sits in the second column, and that one is about up.
  format: steps
  prompt: Posters should come out twice as wide and just as tall. This one came out taller.
  reference_answer: The first column is where across lands. That’s where the 2 belongs.
  difficulty: 2
  case_of: rows-went-in
- key: three-to-the-right
  concept: fixed-middle
  kind: check
  dimension: application
  code:
  - corner = np.array([0, 0])
  - 'step = np.array([3, 0])           # 3 to the right'
  - moved = corner * step
  - 'print(moved)                      # [0 0]'
  solved:
  - 'Read the matrix by columns: down, not across.'
  - Send [1, 0] and [0, 1] through it by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The corner and the step are both right. Which line puts them together?
    reply: Line 3 multiplies. No multiplying gets [0, 0] to move.
  - kind: fix
    ask: Fix it.
    text: moved = corner {{+}} step
    tiles:
    - t: '*'
      note: 0 times anything is still 0.
    - t: '@'
      note: That gives a single number, a score.
    reply: Adding [3, 0] moves every corner, the middle included.
    typed:
    - moved = step + corner
    - moved = np.add(corner, step)
    - moved = np.add(step, corner)
    - moved = corner + np.array([3, 0])
    - moved = corner + [3, 0]
    slips:
    - t: moved = corner + 3
      note: That adds 3 to both places, so it goes up as well.
    - t: moved = 3 * corner
      note: 3 × 0 is still 0.
  - kind: choice
    ask: Why did the corner stay put?
    right:
    - A move is an add, not a multiply
    wrong:
    - t: The landing spots went in as rows
      note: Every column is where it belongs here.
    - t: The wrong direction got stretched
      note: No direction got the wrong stretch. The corner had nothing to stretch.
    - t: The matrix moved the middle
      note: No matrix can move the middle.
    - t: The two columns were swapped
      note: The first column is still the first one.
    reply: A matrix can only stretch, turn, lean and mirror. Moving over is a separate step.
  format: steps
  prompt: Every corner should move 3 to the right. The corner at [0, 0] never does.
  reference_answer: No matrix moves [0, 0]. Add [3, 0] to every corner instead.
  difficulty: 2
- key: three-to-the-right-2
  concept: fixed-middle
  kind: check
  dimension: application
  code:
  - 'corner = np.array([4, 1])          # [across, up]'
  - moved = corner * np.array([1, 2])
  - 'print(moved)                      # [4 2]'
  solved:
  - 'Read the matrix by columns: down, not across.'
  - Send [1, 0] and [0, 1] through it by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 is the corner as given. It should end on [4, 3]. What does line 2 do to the 1?
    reply: Line 2 doubles the height. It doesn’t add 2.
  - kind: fix
    ask: Fix it.
    text: moved = corner + np.array([{{0}}, 2])
    tiles:
    - t: '1'
      note: That also moves it 1 to the right.
    - t: '2'
      note: That also moves it 2 to the right.
    reply: '0 across and 2 up: [4, 3].'
    typed:
    - moved = corner + [0, 2]
    - moved = np.array([0, 2]) + corner
    - moved = [0, 2] + corner
    - moved = np.add(corner, [0, 2])
    slips:
    - t: moved = corner * np.array([1, 3])
      note: Right for this corner, wrong for the next. Try [4, 5].
    - t: moved = corner + 2
      note: That moves it 2 to the right as well.
  - kind: choice
    ask: Why did it land on [4, 2]?
    right:
    - A move is an add, not a multiply
    wrong:
    - t: The landing spots went in as rows
      note: Every column is where it belongs here.
    - t: The wrong direction got stretched
      note: Up is the right direction. It’s the kind of change that’s off.
    - t: The matrix moved the middle
      note: No matrix can move the middle.
    - t: The two columns were swapped
      note: The first column is still the first one.
    reply: Times 2 depends on how high the corner already is. Up by 2 is the same for every corner.
  format: steps
  prompt: Every corner should move up by 2 and stay as far across.
  reference_answer: Moving is adding. Multiplying moves high corners further than low ones.
  difficulty: 2
  case_of: three-to-the-right
- key: quarter-turn
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - M = np.array([[0, -1], [1, 0]])
  - 'print(M @ np.array([1, 0]))       # [0 1]'
  - 'print(M @ np.array([0, 1]))       # [-1  0]'
  solved:
  - 'Read the matrix by columns: down, not across.'
  - Send [1, 0] and [0, 1] through it by hand.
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
    - Right goes up, and up goes left
    wrong:
    - t: Every number is 0, 1 or −1
      note: So are the numbers of a mirror.
    - t: The code ran without an error
      note: So did every broken one.
    reply: '[1, 0] lands on [0, 1], and [0, 1] lands on [−1, 0]. That’s a quarter turn left.'
  format: steps
  prompt: This machine should turn everything a quarter turn to the left.
  reference_answer: Check the two landing spots. They settle where everything else goes.
  difficulty: 2
- key: quarter-turn-2
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - M = np.array([[-1, 0], [0, 1]])
  - corner = np.array([0, 1])
  - 'print(M @ corner)                 # [0 1]'
  solved:
  - 'Read the matrix by columns: down, not across.'
  - Send [1, 0] and [0, 1] through it by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 1
    miss: The corner points up, as it should. Which line decides where up goes?
    reply: Line 1 leaves up where it was. That’s a mirror, not half a turn.
  - kind: fix
    ask: Fix it.
    text: M = np.array([[-1, 0], [0, {{-1}}]])
    tiles:
    - t: '0'
      note: Then up lands on [0, 0], and the poster is squashed flat.
    - t: '1'
      note: Then up stays up.
    reply: Up lands on [0, −1], and right lands on [−1, 0].
    typed:
    - M = -np.array([[1, 0], [0, 1]])
    - M = np.diag([-1, -1])
    - M = -np.eye(2)
    slips:
    - t: M = np.array([[0, -1], [-1, 0]])
      note: Now right goes down and up goes left. That’s a mirror.
    - t: M = np.array([[1, 0], [0, -1]])
      note: Up goes down, but right stays right. That’s a mirror again.
  - kind: choice
    ask: Which spot shows the mistake?
    right:
    - '[0, 1]'
    wrong:
    - t: '[1, 0]'
      note: It goes to [−1, 0], just as half a turn should.
    - t: '[0, 0]'
      note: It stays put in every machine, so it shows nothing.
    reply: Up should go down, and it stayed.
  format: steps
  prompt: This machine should turn everything half around, like a wheel. Up should end up down.
  reference_answer: Half a turn sends both directions the other way. Check both landing spots.
  difficulty: 2
  case_of: quarter-turn
- key: quarter-turn-3
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - M = np.array([[1, 1], [0, 1]])
  - 'print(M @ np.array([2, 0]))       # [2 0]'
  - 'print(M @ np.array([2, 3]))       # [5 3]'
  solved:
  - 'Read the matrix by columns: down, not across.'
  - Send [1, 0] and [0, 1] through it by hand.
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
    - The bottom stayed, the top slid 3
    wrong:
    - t: The two answers are different
      note: They’d differ for almost any matrix.
    - t: The code ran without an error
      note: So did every broken one.
    reply: '[2, 0] didn’t move, and [2, 3] went to [5, 3], just as high as before.'
  format: steps
  prompt: Leaning a poster should keep its bottom edge and slide the top to the right.
  reference_answer: The bottom corner stays, and the top corner slides over at the same height.
  difficulty: 2
  case_of: quarter-turn
- key: matrix-recall-1
  concept: matrix-transformations
  kind: end_check
  stage: recall
  dimension: application
  text: First {{[2, 5]}}, then {{[3, 1]}}.
  decoys:
  - '[2, 3]'
  - '[5, 1]'
  replies:
  - piece: '[2, 3]'
    note: 'That’s the first row: it mixes the two landing spots.'
  - piece: '[5, 1]'
    note: 'That’s the second row: it mixes the two landing spots.'
  format: blanks
  prompt: A machine sends [1, 0] to [2, 5] and [0, 1] to [3, 1]. What are the columns of its matrix?
  reference_answer: Each landing spot is one column. [2, 3] and [5, 1] are the rows.
  difficulty: 2
- key: matrix-recall-2
  concept: matrix-transformations
  kind: end_check
  stage: recall
  dimension: recall
  text: '[{{3}}, {{2}}]'
  decoys:
  - '1'
  - '5'
  - '6'
  format: blanks
  prompt: A machine has the columns [3, 0] and [0, 2]. Where does [1, 1] land?
  reference_answer: 'One of each column: [3, 0] + [0, 2] = [3, 2].'
  difficulty: 1
- key: matrix-apply-1
  concept: matrix-transformations
  kind: end_check
  stage: apply
  dimension: application
  answer: 11
  tolerance: 0
  format: numeric
  prompt: A machine has the columns [1, 2] and [−1, 1]. It gets [4, 3]. What is the **second** number it gives back?
  reference_answer: 4 × 2 + 3 × 1 = 11. The whole landing spot is [1, 11].
  difficulty: 2
- key: matrix-distinguish-1
  concept: matrix-transformations
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Turns:
    - '[0, 1] and [−1, 0]'
    - '[−1, 0] and [0, −1]'
    Mirrors:
    - '[−1, 0] and [0, 1]'
    - '[1, 0] and [0, −1]'
    Leans:
    - '[1, 0] and [2, 1]'
  replies:
  - piece: '[−1, 0] and [0, −1]'
    note: 'Both directions turn around: that’s half a turn.'
  format: sort
  prompt: What does each machine do? The columns are given.
  reference_answer: A turn moves both directions the same way around. These mirrors flip only one.
  difficulty: 3
- key: matrix-transfer-1
  concept: matrix-transformations
  kind: end_check
  stage: transfer
  dimension: application
  text: '[{{1}}, {{2}}]'
  decoys:
  - '4'
  - '6'
  - '3'
  format: blanks
  prompt: One toy car needs 1 body and 4 wheels. One toy bike needs 1 body and 2 wheels. A machine turns [cars,
    bikes] into [bodies, wheels]. What is its second column?
  reference_answer: 'The second column is what one bike, [0, 1], needs: 1 body and 2 wheels.'
  difficulty: 3
- key: middle-recall-1
  concept: fixed-middle
  kind: end_check
  stage: recall
  dimension: application
  groups:
    It could:
    - '[0, 0] stays, and everything gets twice as wide'
    - Every spot lands on [0, 0]
    It couldn’t:
    - '[0, 0] lands on [0, 3]'
    - Every spot lands on [2, 2]
  replies:
  - piece: Every spot lands on [0, 0]
    note: With only zeros in the matrix, that’s what happens. [0, 0] stays.
  - piece: Every spot lands on [2, 2]
    note: Then [0, 0] lands there too, and no matrix moves it.
  format: sort
  prompt: A drawing app changes a picture. Could one 2 by 2 matrix alone have done it?
  reference_answer: Every matrix keeps [0, 0] where it is. If that spot moved, something was added.
  difficulty: 2
- key: middle-apply-1
  concept: fixed-middle
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{10}}, {{−6}}]'
  decoys:
  - '7'
  - −3
  - '5'
  - −1
  format: blanks
  prompt: A matrix sends [2, 1] to [5, −3]. Where does it send [4, 2]?
  reference_answer: '[4, 2] is [2, 1] doubled, so its landing spot doubles too.'
  difficulty: 2
- key: middle-distinguish-1
  concept: fixed-middle
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    A matrix is enough:
    - Shrink to half
    - Turn upside down
    Needs an added step:
    - Slide 5 up
    - Put the corner on [2, 2]
  replies:
  - piece: Put the corner on [2, 2]
    note: The corner is at [0, 0], and a matrix leaves it there.
  format: sort
  prompt: Which of these need an added step, because a matrix alone can’t do them?
  reference_answer: Sliding moves the middle. Shrinking and turning don’t.
  difficulty: 2
- key: middle-transfer-1
  concept: fixed-middle
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: 0 miles already costs 3
    correct: true
  - text: 2 dollars a mile is too cheap
    note: The price per mile isn’t the trouble.
  - text: Miles can’t be doubled
    note: They can. Try 5 and 10.
  format: choice
  prompt: 'A taxi costs 3 dollars to get in, plus 2 for each mile. Someone says: “Twice the miles, twice the price.”
    What’s wrong?'
  reference_answer: Like a matrix, “twice in, twice out” only works when nothing in gives nothing out. The 3 is
    an added step.
  difficulty: 3
- key: middle-connect-1
  concept: fixed-middle
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - middle = np.array([0, 0])
  - lands = np.array([3, 1])
  - may_be_matrix = middle.shape == lands.shape
  wrong: 2
  fix: may_be_matrix = np.allclose(lands, middle)
  decoys:
  - may_be_matrix = not np.allclose(lands, middle)
  - may_be_matrix = np.allclose(middle, 0)
  replies:
  - piece: may_be_matrix = not np.allclose(lands, middle)
    note: That says True just when the middle moves.
  - piece: may_be_matrix = np.allclose(middle, 0)
    note: The middle always starts at 0. What counts is where it lands.
  format: fix
  prompt: The middle of a picture lands on [3, 1]. The program should say False whenever that alone rules out a
    2 by 2 matrix. It says True.
  reference_answer: Every matrix keeps [0, 0]. If the middle moved, something was added.
  difficulty: 3
- key: back-to-mixing-3
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-1, 5]
    arrows:
    - at: [1, 2]
      t: '[1, 2]'
    - at: [1, 0]
      t: '[1, 0]'
  solved:
  - Stretch each arrow first.
  - Then add the two, place by place.
  parts:
  - kind: choice
    ask: The spot?
    right:
    - '[5, 4]'
    wrong:
    - t: '[2, 2]'
      note: That’s one of each. The amounts are 2 and 3.
    - t: '[5, 6]'
      note: 'The amounts got swapped: 2 goes with [1, 2].'
    reply: 2 × [1, 2] is [2, 4], and 3 × [1, 0] is [3, 0].
  format: steps
  prompt: Take 2 of [1, 2] and 3 of [1, 0]. Where do you land?
  reference_answer: 2 × [1, 2] is [2, 4], and 3 × [1, 0] is [3, 0]. Together [5, 4].
  difficulty: 2
  case_of: back-to-mixing
- key: back-to-stretching-arrows-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-5, 5]
    y: [-4, 4]
    arrows:
    - at: [-1, 1]
      tone: quiet
  solved:
  - Multiply the first number, then the second.
  - A minus turns the arrow around.
  - Count across, then up.
  parts:
  - kind: place
    ask: Drag the tip.
    start: [-1, 1]
    right: [3, -3]
    t: new
    reply: 'Both places times −3: [3, −3].'
    slips:
    - t: [-3, 3]
      note: Right length, wrong way. Times −3 turns it around.
    - t: [3, 3]
      note: Only the first number flipped. −3 × 1 is −3.
  format: steps
  prompt: An arrow is [−1, 1]. Multiply it by −3. Drag the tip to where it ends.
  reference_answer: −3 × [−1, 1] = [3, −3].
  difficulty: 2
  case_of: back-to-stretching-arrows
- key: back-to-scores-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 5
    reply: 8 − 3 = 5.
    slips:
    - t: 11
      note: The second product is −1 × 3, so take 3 away.
  format: steps
  prompt: What is the dot product of [4, −1] and [2, 3]?
  reference_answer: 8 − 3 = 5.
  difficulty: 2
  case_of: back-to-scores
---
## Where does everything land? {#machine}
<!-- locator: Idea 1 -->
<!-- concept: matrix-transformations -->
<!-- short -->

CineMatch’s poster studio stretches, turns and leans whole posters. It never moves the corners one by one.

It runs a machine that sends [1, 0] to [2, 0], and leaves [0, 1] alone.

<!-- figure: 1 -->

### Move the whole grid
The dot marked 1st is where [1, 0] lands. The dot marked 2nd is where [0, 1] lands.

<!-- figure: 2 -->

### Two spots settle it
Back to the first machine: [1, 0] lands on [2, 0], and [0, 1] stays.

<!-- figure: 3 -->

<!-- task: send-it-through -->

<!-- task: name-the-machine -->

<!-- task: build-the-machine -->

## What no matrix can do {#middle}
<!-- locator: Idea 2 -->
<!-- concept: fixed-middle -->
<!-- short -->

### The poster that wouldn’t move
Someone wants every poster moved 3 to the right. They try a matrix.

<!-- figure: 1 -->

### Doubles stay doubles
One more rule: double an arrow, and its landing spot doubles too.

[2, 6] is twice [1, 3], so it takes twice as much of both columns.

<!-- task: what-it-cant-do -->

<!-- task: matrix-or-not -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 3 -->
<!-- concept: vector-span -->
<!-- short -->

<!-- task: back-to-mixing -->

<!-- task: back-to-stretching-arrows -->

<!-- task: back-to-scores -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: matrix-transformations -->
<!-- short -->

### Read down, not across
Python writes `[[2, 1], [0, 1]]` row by row. The landing spots stand upright in it.

First column: 2 and 0. Second column: 1 and 1. `np.column_stack` stands them up for you, and `M @ v` sends the arrow v through M.

<!-- task: rows-went-in -->

<!-- task: quarter-turn -->

<!-- task: three-to-the-right -->

### Tell a friend
A matrix is a machine that moves every arrow at once. Its columns say where [1, 0] and [0, 1] land.

Next puzzle: turn a poster, then make it twice as wide. Now do it the other way around. Do you get the **same** poster?

## A machine for arrows {#full-machine}
<!-- locator: Full text -->

The poster studio never moves corners one by one. It describes the whole change with two landing spots: where [1, 0] goes, and where [0, 1] goes.

That’s enough, because every spot is a mix of those two arrows. [3, 4] is 3 of the first plus 4 of the second. Move the two arrows, and the mix moves with them. If [1, 0] lands on [2, 0] and [0, 1] stays, then [3, 4] lands on 3 × [2, 0] + 4 × [0, 1] = [6, 4].

Write the two landing spots side by side, each one upright, and you have a **matrix**. Its first column is where [1, 0] lands. Its second column is where [0, 1] lands. In Python, `M @ v` sends the arrow `v` through the machine `M`.

Four machines are worth knowing by sight:

- **Stretch:** columns [2, 0] and [0, 1] double the width.
- **Lean:** columns [1, 0] and [1, 1] keep the bottom and slide the top.
- **Quarter turn left:** columns [0, 1] and [−1, 0].
- **Mirror:** columns [−1, 0] and [0, 1] swap left and right.

One trap waits in Python. `np.array([[2, 0], [1, 1]])` reads across, so [2, 0] becomes a **row**. If those are your landing spots, use `np.column_stack`.

## What no matrix can do {#full-middle}
<!-- locator: Full text -->

Whatever the columns are, [0, 0] takes none of either. So it stays where it is. The middle never moves.

Straight lines stay straight too, and even steps stay even. Double an arrow and its landing spot doubles. That rules out rules like “square both numbers”: they keep the middle, and they still bend the grid.

So a matrix can stretch, turn, lean and mirror. It can’t slide everything to the right, and it can’t bend an edge into a curve.

To slide a picture, **add** the same arrow to every point: `corner + np.array([3, 0])`. If you see a program multiply where something should simply move over, test it on [0, 0]. That’s where the mistake shows first.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Matrix transformations](https://textbooks.math.gatech.edu/ila/matrix-transformations.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can move.
