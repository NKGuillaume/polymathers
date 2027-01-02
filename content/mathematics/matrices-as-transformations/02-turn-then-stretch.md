---
slug: turn-then-stretch
title: Turn it, then stretch it?
objectives:
- Turn two machines in a row into one
- Read a chain of machines from right to left
- Tell which machines can swap places
concepts:
- matrix-multiplication
- order-of-machines
exercises:
- key: back-to-landing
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
    - at: [1, 2]
      t: 1st
    - at: [0, 1]
      t: 2nd
    machine:
      columns: [[1, 2], [0, 1]]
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
    - t: '[2, 7]'
      note: The amounts got swapped. Take 3 of the first spot and 2 of the second.
    - t: '[1, 3]'
      note: That’s where [1, 1] lands. This arrow is [3, 2].
    reply: 3 × [1, 2] plus 2 × [0, 1] is [3, 8].
  format: steps
  prompt: A machine sends [1, 0] to [1, 2], and [0, 1] to [0, 1]. Where does it send [3, 2]?
  reference_answer: 3 × [1, 2] plus 2 × [0, 1] is [3, 8].
  difficulty: 2
- key: back-to-landing-2
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 4]
    y: [-2, 3]
    names:
    - across
    - up
    arrows:
    - at: [2, 0]
      t: 1st
    - at: [1, 1]
      t: 2nd
    machine:
      columns: [[2, 0], [1, 1]]
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[6, 4]'
    wrong:
    - t: '[9, 1]'
      note: The amounts got swapped. Take 1 of the first spot and 4 of the second.
    - t: '[3, 1]'
      note: That’s where [1, 1] lands. This arrow is [1, 4].
    reply: 1 × [2, 0] plus 4 × [1, 1] is [6, 4].
  format: steps
  prompt: A machine sends [1, 0] to [2, 0], and [0, 1] to [1, 1]. Where does it send [1, 4]?
  reference_answer: 1 × [2, 0] plus 4 × [1, 1] is [6, 4].
  difficulty: 2
  case_of: back-to-landing
- key: back-to-columns
  concept: matrix-transformations
  kind: check
  dimension: application
  solved:
  - 'Stack the rows: 3 and 1 on top, 0 and 2 below.'
  - Read the second column from top to bottom.
  parts:
  - kind: choice
    ask: Where does [0, 1] land?
    right:
    - '[1, 2]'
    wrong:
    - t: '[0, 2]'
      note: That’s the second row. Landing spots stand upright.
    - t: '[3, 0]'
      note: That’s the first column, so it’s where [1, 0] lands.
    reply: 'The second column, read downward: 1, then 2.'
  format: steps
  prompt: A matrix is `[[3, 1], [0, 2]]`. Python writes it row by row. Where does it send [0, 1]?
  reference_answer: '[0, 1] lands on the second column, [1, 2].'
  difficulty: 2
- key: back-to-columns-2
  concept: matrix-transformations
  kind: check
  dimension: application
  solved:
  - 'Stack the rows: 0 and 4 on top, 1 and 5 below.'
  - Read the first column from top to bottom.
  parts:
  - kind: choice
    ask: Where does [1, 0] land?
    right:
    - '[0, 1]'
    wrong:
    - t: '[0, 4]'
      note: That’s the first row. Landing spots stand upright.
    - t: '[4, 5]'
      note: That’s the second column, so it’s where [0, 1] lands.
    reply: 'The first column, read downward: 0, then 1.'
  format: steps
  prompt: A matrix is `[[0, 4], [1, 5]]`. Python writes it row by row. Where does it send [1, 0]?
  reference_answer: '[1, 0] lands on the first column, [0, 1].'
  difficulty: 2
  case_of: back-to-columns
- key: back-to-the-middle
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Try the middle, [0, 0].
  - Does the change move it?
  - Moving over is always an added step.
  parts:
  - kind: choice
    ask: Can it?
    right:
    - 'No: the middle moved'
    wrong:
    - t: 'Yes: use the columns [1, 4] and [0, 1]'
      note: That sends [1, 0] to [1, 4]. [0, 0] still stays.
    - t: It depends on the other spots
      note: One moved middle is enough to rule it out.
    reply: A matrix always leaves [0, 0] alone.
  format: steps
  prompt: A tool sends [0, 0] to [1, 4]. Can one matrix do what this tool does?
  reference_answer: Every matrix keeps [0, 0], so this tool has an added step.
  difficulty: 2
- key: back-to-the-middle-2
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - '[2, 2] is [1, 1] doubled.'
  - What should happen to the landing spot?
  parts:
  - kind: choice
    ask: Can it?
    right:
    - 'No: [2, 2] should land on [6, 6]'
    wrong:
    - t: 'Yes: both land on the same line'
      note: They do, but not at the right distance.
    - t: 'Yes: use the columns [3, 0] and [0, 3]'
      note: That sends [2, 2] to [6, 6], not to [5, 5].
    reply: Double the arrow, and its landing spot doubles too.
  format: steps
  prompt: A tool sends [1, 1] to [3, 3], and [2, 2] to [5, 5]. Can one matrix do what this tool does?
  reference_answer: '[2, 2] is twice [1, 1], so a matrix would send it to [6, 6].'
  difficulty: 2
  case_of: back-to-the-middle
- key: one-machine-for-two
  concept: matrix-multiplication
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  confidence: true
  solved:
  - Send [1, 0] through the first machine.
  - Send what comes out through the second.
  - Do the same for [0, 1].
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] ends up after both.
    start: [1, 0]
    right: [-1, 0]
    t: 1st
    reply: '[1, 0] goes to [−1, 0], and then to [−1, 0].'
  - kind: choice
    ask: And where does [0, 1] end up?
    right:
    - '[1, 1]'
    wrong:
    - t: '[−1, 1]'
      note: That leans first and mirrors after.
    - t: '[0, 1]'
      note: That’s after the mirror. The lean still has to run.
    reply: First to [0, 1], then to [1, 1].
  format: steps
  prompt: 'First mirror left to right: columns [−1, 0] and [0, 1]. Then lean to the right: columns [1, 0] and [1,
    1]. One machine can do both. Find its columns.'
  reference_answer: 'One machine does both: columns [−1, 0] and [1, 1].'
  difficulty: 2
- key: one-machine-for-two-2
  concept: matrix-multiplication
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  confidence: true
  solved:
  - Send [1, 0] through the first machine.
  - Send what comes out through the second.
  - Do the same for [0, 1].
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] ends up after both.
    start: [1, 0]
    right: [0, -3]
    t: 1st
    reply: '[1, 0] goes to [3, 0], and then to [0, −3].'
    slips:
    - t: [0, -1]
      note: 'That’s the other order: the second machine ran first.'
  - kind: choice
    ask: And where does [0, 1] end up?
    right:
    - '[1, 0]'
    wrong:
    - t: '[3, 0]'
      note: Up isn’t stretched here. It gets turned, and that’s all.
    - t: '[0, 1]'
      note: That’s after the stretch. The turn still has to run.
    reply: First to [0, 1], then to [1, 0].
  format: steps
  prompt: 'First make it three times as wide: columns [3, 0] and [0, 1]. Then turn a quarter to the right: columns
    [0, −1] and [1, 0]. One machine can do both. Find its columns.'
  reference_answer: 'One machine does both: columns [0, −3] and [1, 0].'
  difficulty: 2
  case_of: one-machine-for-two
- key: one-machine-for-two-3
  concept: matrix-multiplication
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  confidence: true
  solved:
  - Send [1, 0] through the first machine.
  - Send what comes out through the second.
  - Do the same for [0, 1].
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] ends up after both.
    start: [1, 0]
    right: [-1, 0]
    t: 1st
    reply: '[1, 0] goes to [−1, 0], and then to [−1, 0].'
  - kind: choice
    ask: And where does [0, 1] end up?
    right:
    - '[−1, −1]'
    wrong:
    - t: '[1, 1]'
      note: That’s after the lean alone. The half turn never ran.
    - t: '[0, −1]'
      note: That’s after the half turn. The lean still has to run.
    reply: First to [0, −1], then to [−1, −1].
  format: steps
  prompt: 'First turn half around: columns [−1, 0] and [0, −1]. Then lean to the right: columns [1, 0] and [1, 1].
    One machine can do both. Find its columns.'
  reference_answer: 'One machine does both: columns [−1, 0] and [−1, −1].'
  difficulty: 2
  case_of: one-machine-for-two
- key: one-machine-for-two-4
  concept: matrix-multiplication
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-3, 3]
    names:
    - across
    - up
  confidence: true
  solved:
  - Send [1, 0] through the first machine.
  - Send what comes out through the second.
  - Do the same for [0, 1].
  parts:
  - kind: place
    ask: Drag the tip to where [1, 0] ends up after both.
    start: [1, 0]
    right: [1, 1]
    t: 1st
    reply: '[1, 0] goes to [0, 1], and then to [1, 1].'
    slips:
    - t: [0, 1]
      note: 'That’s the other order: the second machine ran first.'
  - kind: choice
    ask: And where does [0, 1] end up?
    right:
    - '[−1, 0]'
    wrong:
    - t: '[−1, 1]'
      note: That leans first and turns after.
    - t: '[1, 1]'
      note: That’s after the lean alone. The turn never ran.
    reply: First to [−1, 0], then to [−1, 0].
  format: steps
  prompt: 'First turn a quarter to the left: columns [0, 1] and [−1, 0]. Then lean to the right: columns [1, 0]
    and [1, 1]. One machine can do both. Find its columns.'
  reference_answer: 'One machine does both: columns [1, 1] and [−1, 0].'
  difficulty: 2
  case_of: one-machine-for-two
- key: next-to-the-corner
  concept: matrix-multiplication
  kind: check
  dimension: application
  solved:
  - Start with the corner.
  - Run the machine the sentence names first.
  - In code, that machine stands next to the corner.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest.
    right:
    - 'Take the corner: [2, 3]'
    - 'Turn it: [−3, 2]'
    - 'Widen it: [−6, 2]'
    reply: One machine at a time, in the order the sentence gives.
    wrong:
    - t: 'Widen it: [4, 3]'
      note: That widens before the turn. The sentence turns first.
    slips:
    - t: 'Widen it: [−6, 2]'
      before: 'Turn it: [−3, 2]'
      note: 'Check the sentence: that machine runs second.'
  - kind: choice
    ask: Which code does that?
    right:
    - '`wide @ turn @ corner`'
    wrong:
    - t: '`turn @ wide @ corner`'
      note: Here `wide` stands next to the corner, so it runs first.
    - t: '`corner @ turn @ wide`'
      note: The corner goes last, on the right.
    reply: The first machine to run stands right next to the corner.
  format: steps
  prompt: Turn the corner [2, 3] a quarter to the left, then double its width. Where does it land?
  reference_answer: '[2, 3] turns to [−3, 2] and widens to [−6, 2].'
  difficulty: 2
- key: next-to-the-corner-2
  concept: matrix-multiplication
  kind: check
  dimension: application
  solved:
  - Start with the corner.
  - Run the machine the sentence names first.
  - In code, that machine stands next to the corner.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest.
    right:
    - 'Take the corner: [1, 2]'
    - 'Lean it: [3, 2]'
    - 'Flip it: [3, −2]'
    reply: One machine at a time, in the order the sentence gives.
    wrong:
    - t: 'Flip it: [1, −2]'
      note: That flips before the lean. The sentence leans first.
    slips:
    - t: 'Flip it: [3, −2]'
      before: 'Lean it: [3, 2]'
      note: 'Check the sentence: that machine runs second.'
  - kind: choice
    ask: Which code does that?
    right:
    - '`flip @ lean @ corner`'
    wrong:
    - t: '`lean @ flip @ corner`'
      note: Here `flip` stands next to the corner, so it runs first.
    - t: '`corner @ lean @ flip`'
      note: The corner goes last, on the right.
    reply: The first machine to run stands right next to the corner.
  format: steps
  prompt: Lean the corner [1, 2] to the right, then flip it upside down. Where does it land?
  reference_answer: '[1, 2] leans to [3, 2] and flips to [3, −2].'
  difficulty: 2
  case_of: next-to-the-corner
- key: next-to-the-corner-3
  concept: matrix-multiplication
  kind: check
  dimension: application
  solved:
  - Start with the corner.
  - Run the machine the sentence names first.
  - In code, that machine stands next to the corner.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest.
    right:
    - 'Take the corner: [4, 1]'
    - 'Turn it: [−1, 4]'
    - 'Stretch it up: [−1, 8]'
    reply: One machine at a time, in the order the sentence gives.
    wrong:
    - t: 'Stretch it up: [4, 2]'
      note: That stretches before the turn. The sentence turns first.
    slips:
    - t: 'Stretch it up: [−1, 8]'
      before: 'Turn it: [−1, 4]'
      note: 'Check the sentence: that machine runs second.'
  - kind: choice
    ask: Which code does that?
    right:
    - '`tall @ turn @ corner`'
    wrong:
    - t: '`turn @ tall @ corner`'
      note: Here `tall` stands next to the corner, so it runs first.
    - t: '`tall @ corner @ turn`'
      note: The corner goes last, on the right.
    reply: The first machine to run stands right next to the corner.
  format: steps
  prompt: Turn the corner [4, 1] a quarter to the left, then make it twice as tall. Where does it land?
  reference_answer: '[4, 1] turns to [−1, 4] and stretches to [−1, 8].'
  difficulty: 2
  case_of: next-to-the-corner
- key: can-they-swap
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Pick one spot and follow it both ways.
  - Different results once is enough for “not always”.
  - Try [1, 0] first. It’s the easiest to follow.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It depends on the two mirrors.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - Left to right, and across with up
    wrong:
    - t: Left to right, and upside down
      note: Both orders give half a turn.
    - t: The same mirror twice
      note: Swapping a thing with itself changes nothing.
    reply: '[1, 0] ends on [0, −1] one way and on [0, 1] the other.'
  format: steps
  prompt: '**Claim:** two mirrors can swap places.'
  reference_answer: 'Mirror left to right, then swap across with up: [1, 0] goes down. The other way around it goes
    up.'
  difficulty: 2
- key: can-they-swap-2
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Pick one spot and follow it both ways.
  - Different results once is enough for “not always”.
  - Try [1, 0] first. It’s the easiest to follow.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The poster changes.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which spot shows it?
    right:
    - '[1, 0]'
    wrong:
    - t: '[0, 0]'
      note: It stays put in both orders, so it shows nothing.
    - t: No spot does
      note: Follow [1, 0] both ways and compare.
    reply: Turn first and it ends on [0, 1]. Stretch first and it ends on [0, 2].
  format: steps
  prompt: '**Claim:** a quarter turn and a wide stretch can swap places.'
  reference_answer: '[1, 0] ends on [0, 1] one way and on [0, 2] the other way.'
  difficulty: 2
  case_of: can-they-swap
- key: can-they-swap-3
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Pick one spot and follow it both ways.
  - Different results once is enough for “not always”.
  - Try [1, 0] first. It’s the easiest to follow.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Any two turns.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The angles just add up
    wrong:
    - t: Turning changes no lengths
      note: Mirrors change no lengths either, and they often can’t swap.
    - t: Both turns are to the left
      note: One can go left and the other right.
    reply: 30 and then 50 is 80. So is 50 and then 30.
  format: steps
  prompt: '**Claim:** two turns around the middle can swap places.'
  reference_answer: Turning by one angle and then another is one bigger turn, in either order.
  difficulty: 2
  case_of: can-they-swap
- key: can-they-swap-4
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Pick one spot and follow it both ways.
  - Different results once is enough for “not always”.
  - Try [1, 0] first. It’s the easiest to follow.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever the other one does.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - It changes nothing, early or late
    wrong:
    - t: It only works on short arrows
      note: It leaves every arrow alone, long or short.
    - t: Its numbers are small
      note: A quarter turn has the same small numbers, and it can’t swap with a wide stretch.
    reply: Its columns are [1, 0] and [0, 1]. Everything stays where it was.
  format: steps
  prompt: '**Claim:** a machine that does nothing can swap with any other.'
  reference_answer: Doing nothing first or last makes no difference to the result.
  difficulty: 2
  case_of: can-they-swap
- key: swap-or-not
  concept: order-of-machines
  kind: check
  dimension: application
  groups:
    Same result:
    - Double the width, then triple the height
    - Double everything, then turn left
    Different result:
    - Turn left, then double the height
    - Mirror left to right, then turn left
    - Lean, then turn left
  replies:
  - piece: Double everything, then turn left
    note: Everything doubles the same way, so it doesn’t matter which way it points.
  - piece: Mirror left to right, then turn left
    note: One way, right ends up going down. The other way, it goes up.
  format: sort
  prompt: Would the result change if you swapped the two steps?
  reference_answer: Stretches along their own directions leave each other alone. A turn moves the directions themselves.
  difficulty: 2
- key: swap-or-not-2
  concept: order-of-machines
  kind: check
  dimension: application
  groups:
    Same result:
    - Double it, then triple it
    - Rename the file, then print another one
    Different result:
    - Add 5, then double it
    - Sort the list, then take the first item
    - Remove empty rows, then count the rows
  replies:
  - piece: Add 5, then double it
    note: 'Start with 1: that’s 12 one way and 7 the other.'
  format: sort
  prompt: Would the result change if you swapped the two steps?
  reference_answer: Steps can swap when neither one touches what the other one uses.
  difficulty: 2
  case_of: swap-or-not
- key: swap-or-not-3
  concept: order-of-machines
  kind: check
  dimension: application
  groups:
    Same result:
    - Turn left, then turn half around
    - Do nothing, then lean
    Different result:
    - Lean, then double the height
    - Turn right, then double the width
  replies:
  - piece: Turn left, then turn half around
    note: Turns add up in any order.
  - piece: Lean, then double the height
    note: '[0, 1] ends on [1, 2] one way and on [2, 2] the other.'
  format: sort
  prompt: Would the result change if you swapped the two steps?
  reference_answer: Two turns add up. A lean and a stretch get in each other’s way.
  difficulty: 2
  case_of: swap-or-not
- key: everything-is-zero
  concept: matrix-multiplication
  kind: check
  dimension: application
  code:
  - corner = np.array([2, 3])
  - both = wide * turn
  - 'print(both @ corner)              # [0 0]'
  solved:
  - Read the chain from right to left.
  - Follow one corner by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The corner is fine, and line 3 only runs the machine. Which line builds the machine?
    reply: Line 2 doesn’t chain the machines.
  - kind: fix
    ask: Fix it.
    text: both = wide {{@}} turn
    tiles:
    - t: '*'
      note: That multiplies the numbers that sit in the same place.
    - t: +
      note: Adding two machines isn’t running one after the other.
    reply: '`@` sends the columns of `turn` through `wide`: [−6, 2].'
    typed:
    - both = np.matmul(wide, turn)
    - both = np.dot(wide, turn)
    - both = wide.dot(turn)
    slips:
    - t: both = turn * wide
      note: 'Still entry by entry: all zeros again.'
    - t: both = turn @ wide
      note: That chains them, but widens first and turns after.
  - kind: choice
    ask: Why is everything zero?
    right:
    - '`*` multiplied entry by entry'
    wrong:
    - t: The machines ran in the wrong order
      note: Swap them and you still get zeros. Look at the sign between them.
    - t: One machine never ran
      note: Both machines do get used.
    - t: The landing spots went in as rows
      note: Each machine on its own is fine here.
    - t: The machines have different shapes
      note: Both have two rows and two columns.
    reply: Where one machine has a number, the other has a 0. So every product is 0.
  format: steps
  prompt: '`turn` and `wide` are the two machines. The corner should turn, then widen. It ends up in the middle.'
  reference_answer: '`*` works on numbers in the same place. `@` runs one machine after the other.'
  difficulty: 2
- key: everything-is-zero-2
  concept: matrix-multiplication
  kind: check
  dimension: application
  code:
  - corner = np.array([2, 3])
  - both = turn @ wide
  - 'print(both @ corner)              # [-3  4]'
  solved:
  - Read the chain from right to left.
  - Follow one corner by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Which machine stands closer to the corner once line 3 runs? Look at how the two were joined.
    reply: Line 2 puts `wide` closest to the corner, so it runs first.
  - kind: fix
    ask: Fix it.
    text: both = {{wide @ turn}}
    tiles:
    - t: wide * turn
      note: That multiplies entry by entry, and gives all zeros.
    - t: turn + wide
      note: Adding machines isn’t running them in a row.
    reply: 'Now `turn` runs first, then `wide`: [−6, 2].'
    typed:
    - both = np.matmul(wide, turn)
    - both = np.dot(wide, turn)
    - both = wide.dot(turn)
    slips:
    - t: both = turn @ wide @ turn
      note: That turns twice.
    - t: both = wide @ wide @ turn
      note: That widens twice.
  - kind: choice
    ask: Why did it land on [−3, 4]?
    right:
    - The machines ran in the wrong order
    wrong:
    - t: '`*` multiplied entry by entry'
      note: There’s an `@` between the machines here.
    - t: One machine never ran
      note: Both machines do get used.
    - t: The landing spots went in as rows
      note: Each machine on its own is fine here.
    - t: The machines have different shapes
      note: Both have two rows and two columns.
    reply: It was widened to [4, 3], and then turned to [−3, 4].
  format: steps
  prompt: '`turn` and `wide` are the two machines. The corner should turn, then widen, and land on [−6, 2].'
  reference_answer: The machine next to the corner runs first. To turn first, write `wide @ turn`.
  difficulty: 2
  case_of: everything-is-zero
- key: lost-on-the-way
  concept: order-of-machines
  kind: check
  dimension: application
  code:
  - corner = np.array([2, 3])
  - 'turned = turn @ corner            # [-3  2]'
  - done = wide @ corner
  - 'print(done)                       # [4 3]'
  solved:
  - Read the chain from right to left.
  - Follow one corner by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Line 2 turns the corner just as it should. Does its result ever get used?
    reply: Line 3 goes back to the first corner.
  - kind: fix
    ask: Fix it.
    text: done = wide @ {{turned}}
    tiles:
    - t: turn
      note: That builds a machine. No corner has gone through it yet.
    - t: wide
      note: That widens twice, and still has no corner in it.
    reply: 'Now the turned corner gets widened: [−6, 2].'
    typed:
    - done = wide @ turn @ corner
    - done = np.dot(wide, turned)
    - done = np.matmul(wide, turned)
    - done = wide.dot(turned)
    slips:
    - t: done = turn @ corner
      note: That turns it and never widens it.
    - t: done = turned @ wide
      note: The corner goes on the right of `@`. Here it works by luck, and with `lean` it wouldn’t.
  - kind: choice
    ask: Why did it land on [4, 3]?
    right:
    - One machine never ran
    wrong:
    - t: '`*` multiplied entry by entry'
      note: There’s an `@` between the machines here.
    - t: The machines ran in the wrong order
      note: Whichever runs first isn’t the trouble here.
    - t: The landing spots went in as rows
      note: Each machine on its own is fine here.
    - t: The machines have different shapes
      note: Both have two rows and two columns.
    reply: The turn was worked out, and then nobody used it.
  format: steps
  prompt: '`turn` and `wide` are the two machines. The corner should turn, then widen, and land on [−6, 2].'
  reference_answer: Each step has to start from what the step before it left.
  difficulty: 2
- key: lost-on-the-way-2
  concept: order-of-machines
  kind: check
  dimension: application
  code:
  - corner = np.array([1, 2])
  - both = lean @ mirror
  - 'print(both @ corner)              # [1 2]'
  solved:
  - Read the chain from right to left.
  - Follow one corner by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'Follow the sentence: which machine should touch the corner first?'
    reply: Line 2 mirrors before anything has leaned.
  - kind: fix
    ask: Fix it.
    text: both = {{mirror @ lean}}
    tiles:
    - t: mirror * lean
      note: That multiplies entry by entry.
    - t: mirror @ mirror
      note: That mirrors twice, and nothing ever leans.
    reply: '`lean` runs first: [3, 2]. Then `mirror`: [−3, 2].'
    typed:
    - both = np.matmul(mirror, lean)
    - both = np.dot(mirror, lean)
    - both = mirror.dot(lean)
    slips:
    - t: both = mirror @ lean @ mirror
      note: That mirrors twice, once at each end.
    - t: both = -lean
      note: 'That turns the leaned corner half around: [−3, −2].'
  - kind: choice
    ask: Why did it land where it started?
    right:
    - The machines ran in the wrong order
    wrong:
    - t: '`*` multiplied entry by entry'
      note: There’s an `@` between the machines here.
    - t: One machine never ran
      note: Both machines do get used.
    - t: The landing spots went in as rows
      note: Each machine on its own is fine here.
    - t: The machines have different shapes
      note: Both have two rows and two columns.
    reply: It was mirrored to [−1, 2], and then the lean pushed it back to [1, 2].
  format: steps
  prompt: '`lean` and `mirror` are two machines. The corner should lean, then be mirrored, and land on [−3, 2].'
  reference_answer: 'Lean first: [3, 2]. Then mirror: [−3, 2]. The other way around, it ends where it started.'
  difficulty: 2
  case_of: lost-on-the-way
- key: brackets
  concept: matrix-multiplication
  kind: check
  dimension: application
  code:
  - corner = np.array([2, 3])
  - one = wide @ (turn @ corner)
  - two = (wide @ turn) @ corner
  - 'print(one, two)                   # [-6  2] [-6  2]'
  solved:
  - Read the chain from right to left.
  - Follow one corner by hand.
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
    - '`turn` stands next to the corner in both'
    wrong:
    - t: '`@` works in any order'
      note: Any grouping, yes. Any order, no.
    - t: The code ran without an error
      note: So did every broken one.
    reply: Brackets change what gets worked out early. They don’t change which machine runs first.
  format: steps
  prompt: '`turn` and `wide` are the two machines. Both ways of writing it should give the same corner.'
  reference_answer: Group the machines however you like, as long as they stay in the same order.
  difficulty: 2
- key: brackets-2
  concept: matrix-multiplication
  kind: check
  dimension: application
  code:
  - both = np.column_stack([
  - '    wide @ [0, 1],'
  - '    turn @ [-1, 0]])'
  - 'print(both[:, 0], both[:, 1])     # [0 1] [ 0 -1]'
  solved:
  - Read the chain from right to left.
  - Follow one corner by hand.
  - Compare with the goal.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Each column should be a landing spot of `turn`, sent through `wide`. Which line does something else?
    reply: Line 3 sends the second column through `turn` again.
  - kind: fix
    ask: Fix it.
    text: '    {{wide}} @ [-1, 0]])'
    tiles:
    - t: turn
      note: It has been turned already. Turning again isn’t the plan.
    - t: both
      note: '`both` doesn’t exist until these lines are done.'
    reply: '[−1, 0] is where `turn` sends up. `wide` makes it [−2, 0].'
    slips:
    - t: '    wide @ [0, 1]])'
      note: That’s the first column again.
  - kind: choice
    ask: Why is the second column wrong?
    right:
    - One machine never ran
    wrong:
    - t: '`*` multiplied entry by entry'
      note: There’s an `@` between the machines here.
    - t: The machines ran in the wrong order
      note: Whichever runs first isn’t the trouble here.
    - t: The landing spots went in as rows
      note: Each machine on its own is fine here.
    - t: The machines have different shapes
      note: Both have two rows and two columns.
    reply: '`wide` only ran on the first column. The second one got turned twice.'
  format: steps
  prompt: '`turn` and `wide` are the two machines. One machine should turn first and widen after. Its first column
    should be [0, 1].'
  reference_answer: The columns of the chain are the columns of the first machine, sent through the second.
  difficulty: 2
  case_of: brackets
- key: brackets-3
  concept: matrix-multiplication
  kind: check
  dimension: application
  code:
  - corner = np.array([2, 3])
  - one = tall @ wide @ corner
  - two = wide @ tall @ corner
  - 'print(one, two)                   # [4 6] [4 6]'
  solved:
  - Read the chain from right to left.
  - Follow one corner by hand.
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
    - Each one works on its own place
    wrong:
    - t: Order never matters with `@`
      note: It did with `turn` and `wide`.
    - t: Both print two numbers
      note: They’d do that if they were wrong as well.
    reply: Across doubles, up doubles, and neither one looks at the other.
  format: steps
  prompt: '`tall` doubles the height, and `wide` doubles the width. Does the order matter here?'
  reference_answer: One only touches across, the other only touches up. So they can swap.
  difficulty: 2
  case_of: brackets
- key: chain-recall-1
  concept: matrix-multiplication
  kind: end_check
  stage: recall
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: '`A` doubles the first number. `B` swaps the two numbers. What’s the first number of `B @ A @ v` for v
    = [1, 3]?'
  reference_answer: 'A stands next to v, so it runs first: [2, 3]. Then B swaps: [3, 2]. The other order would give
    6.'
  difficulty: 2
- key: chain-recall-2
  concept: matrix-multiplication
  kind: end_check
  stage: recall
  dimension: application
  text: '[{{5}}, {{1}}]'
  decoys:
  - '0'
  - '2'
  replies:
  - piece: '0'
    note: That’s where A leaves it. B still has to run.
  - piece: '2'
    note: That’s where A leaves it. B still has to run.
  format: blanks
  prompt: '`A` sends [1, 0] to [0, 2]. `B` sends [0, 2] to [5, 1]. What’s the first column of `B @ A`?'
  reference_answer: 'The first column is where [1, 0] ends up: A takes it to [0, 2], and B takes that to [5, 1].'
  difficulty: 2
- key: chain-apply-1
  concept: matrix-multiplication
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{2}}, {{5}}]'
  decoys:
  - '3'
  - '1'
  - '7'
  format: blanks
  prompt: A sends [1, 0] to [2, 1]. B has the columns [1, 1] and [0, 3]. Where does `B @ A` send [1, 0]?
  reference_answer: 2 × [1, 1] + 1 × [0, 3] = [2, 5].
  difficulty: 2
- key: chain-distinguish-1
  concept: matrix-multiplication
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Runs M twice:
    - M @ M
    - M @ (M @ v)
    Doubles or squares each number:
    - M * M
    - 2 * M
    - M ** 2
  replies:
  - piece: M ** 2
    note: In NumPy that squares every number on its own.
  format: sort
  prompt: '`M` is a matrix with two rows and two columns. What does each line do?'
  reference_answer: Only `@` runs machines in a row.
  difficulty: 3
- key: chain-transfer-1
  concept: matrix-multiplication
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Multiply the two tables with `@`
    correct: true
  - text: Add the two tables
    note: They don’t even hold the same kind of thing.
  - text: Use only the second table
    note: It needs boxes and bags, and you have orders.
  format: choice
  prompt: One table turns [orders] into [boxes, bags]. Another turns [boxes, bags] into [grams]. You want grams
    straight from orders. What do you do?
  reference_answer: 'Running one after the other is a product: first orders to boxes and bags, then those to grams.'
  difficulty: 3
- key: swap-recall-1
  concept: order-of-machines
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Settles it:
    - '[1, 0] lands on [0, 2] and on [0, 1]'
    Doesn’t:
    - '[0, 0] lands on [0, 0] both times'
    - '[1, 1] lands on [2, 2] both times'
  replies:
  - piece: '[1, 1] lands on [2, 2] both times'
    note: Another arrow may still land on two different spots.
  format: sort
  prompt: You run two machines in both orders. Which finding settles that the order matters?
  reference_answer: One arrow that lands on two different spots is enough. Arrows that agree settle nothing.
  difficulty: 2
- key: swap-apply-1
  concept: order-of-machines
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{0}}, {{2}}]'
  decoys:
  - '1'
  - −2
  - −1
  format: blanks
  prompt: Double the width, then turn a quarter to the left. Where does [1, 0] end up?
  reference_answer: It widens to [2, 0], and then turns to [0, 2].
  difficulty: 2
- key: swap-distinguish-1
  concept: order-of-machines
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    They can:
    - A turn and another turn
    - Wide and Tall
    They can’t:
    - A turn and Wide
    - A lean and a mirror
  replies:
  - piece: A lean and a mirror
    note: 'Lean, then mirror left to right: [0, 1] ends on [−1, 1]. The other way it ends on [1, 1].'
  format: sort
  prompt: Can these two machines always swap?
  reference_answer: Two turns add up, and two stretches each mind their own direction.
  difficulty: 2
- key: swap-transfer-1
  concept: order-of-machines
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: 20% first, then 5 dollars
    correct: true
  - text: 5 dollars first, then 20%
    note: That’s 36. The other way around is 35.
  - text: Both cost the same
    note: 'Try it: 45 less 20%, or 40 less 5.'
  format: choice
  prompt: A shop takes 5 dollars off, and then 20% off what’s left. For a 50 dollar jacket, which order is cheaper
    for the customer?
  reference_answer: '20% off 50 is 40, less 5 is 35. The other way: 45 less 20% is 36.'
  difficulty: 3
- key: swap-connect-1
  concept: order-of-machines
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - corner = np.array([1, 2])
  - both = turn @ wide
  - print(both @ corner)
  wrong: 1
  fix: both = wide @ turn
  decoys:
  - both = wide * turn
  - both = turn @ turn
  replies:
  - piece: both = wide * turn
    note: That multiplies entry by entry. It doesn’t run either machine.
  - piece: both = turn @ turn
    note: That turns twice and never widens.
  format: fix
  prompt: This should turn the corner first and widen it after. It does it the other way around. Fix the wrong line.
  reference_answer: 'The machine that runs first stands next to the corner: `wide @ turn`.'
  difficulty: 3
- key: back-to-landing-3
  concept: matrix-transformations
  kind: check
  dimension: application
  plane:
    x: [-2, 4]
    y: [-2, 3]
    names:
    - across
    - up
    arrows:
    - at: [0, 1]
      t: 1st
    - at: [2, 1]
      t: 2nd
    machine:
      columns: [[0, 1], [2, 1]]
  solved:
  - The first number says how many first landing spots to take.
  - The second number says how many second ones.
  - Add them, place by place.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[2, 4]'
    wrong:
    - t: '[6, 4]'
      note: The amounts got swapped. Take 3 of the first spot and 1 of the second.
    - t: '[2, 2]'
      note: That’s where [1, 1] lands. This arrow is [3, 1].
    reply: 3 × [0, 1] plus 1 × [2, 1] is [2, 4].
  format: steps
  prompt: A machine sends [1, 0] to [0, 1], and [0, 1] to [2, 1]. Where does it send [3, 1]?
  reference_answer: 3 × [0, 1] plus 1 × [2, 1] is [2, 4].
  difficulty: 2
  case_of: back-to-landing
- key: back-to-columns-3
  concept: matrix-transformations
  kind: check
  dimension: application
  solved:
  - 'Stack the rows: 0 and 4 on top, 1 and 2 below.'
  - Read the second column from top to bottom.
  parts:
  - kind: choice
    ask: Where does [0, 1] land?
    right:
    - '[4, 2]'
    wrong:
    - t: '[1, 2]'
      note: That’s the second row. Landing spots stand upright.
    - t: '[0, 1]'
      note: That’s the first column, so it’s where [1, 0] lands.
    reply: 'The second column, read downward: 4, then 2.'
  format: steps
  prompt: A matrix is `[[0, 4], [1, 2]]`. Python writes it row by row. Where does it send [0, 1]?
  reference_answer: '[0, 1] lands on the second column, [4, 2].'
  difficulty: 2
  case_of: back-to-columns
- key: back-to-the-middle-3
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Try the middle, [0, 0].
  - Does the change move it?
  - Moving over is always an added step.
  parts:
  - kind: choice
    ask: Can it?
    right:
    - 'No: the double lands off'
    wrong:
    - t: 'Yes: the middle stays'
      note: That’s needed, and it isn’t enough. Check the double too.
    - t: 'Yes: everything stays on one line'
      note: The line is fine. The distance isn’t.
    reply: '[2, 0] is twice [1, 0], so it would have to land on [4, 0].'
  format: steps
  prompt: A tool leaves [0, 0] alone and sends [1, 0] to [2, 0], but [2, 0] to [5, 0]. Can one matrix do what this
    tool does?
  reference_answer: A matrix sends the double of an arrow to the double of its spot, and [5, 0] isn’t the double
    of [2, 0].
  difficulty: 2
  case_of: back-to-the-middle
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: matrix-transformations -->
<!-- short -->

<!-- task: back-to-landing -->

<!-- task: back-to-columns -->

<!-- task: back-to-the-middle -->

## Turn it, then stretch it? {#chain}
<!-- locator: Idea 2 -->
<!-- concept: matrix-multiplication -->
<!-- short -->

The studio has two machines. **Turn** goes a quarter to the left. **Wide** doubles the width.

A designer wants both.

<!-- figure: 1 -->

### Run them yourself
Each press runs one machine on whatever is there now. The dotted outline is where the poster started.

<!-- figure: 2 -->

### What the second one sees
These are the two posters you made.

<!-- figure: 3 -->

<!-- task: one-machine-for-two -->

<!-- task: next-to-the-corner -->

## When can they swap? {#swap}
<!-- locator: Idea 3 -->
<!-- concept: order-of-machines -->
<!-- short -->

### Two that get along
Not every pair cares about order. **Tall** doubles the height, and **Wide** doubles the width.

<!-- figure: 1 -->

<!-- task: swap-or-not -->

<!-- task: everything-is-zero -->

<!-- task: lost-on-the-way -->

<!-- task: brackets -->

## Try to break it {#together}
<!-- locator: Idea 4 -->
<!-- concept: matrix-multiplication -->
<!-- short -->

<!-- task: can-they-swap -->

### Tell a friend
Two machines in a row are one machine. Read the chain from right to left: the one next to the corner runs first.

Next puzzle: CineMatch has a table with one row for each person. Someone needs one row for each **film**. Do you have to build it all over?

## Two machines, one matrix {#full-chain}
<!-- locator: Full text -->

Turn a poster a quarter to the left, then double its width. You could run two machines on every corner. Or you find the one machine that does both.

Follow the two basic arrows. The turn sends [1, 0] to [0, 1], and the stretch leaves that alone. So the first column is [0, 1]. The turn sends [0, 1] to [−1, 0], and the stretch makes it [−2, 0]. That’s the second column.

This is what **matrix multiplication** does: it sends the columns of the first machine through the second. In Python it’s `wide @ turn`.

The order looks backward at first. In `wide @ turn @ corner`, the corner meets `turn` first, because that one stands next to it. Read the chain from right to left. Brackets don’t change that: `(wide @ turn) @ corner` and `wide @ (turn @ corner)` give the same spot.

Mind the sign between them. `wide * turn` multiplies the numbers that sit in the same place. For these two, that gives four zeros.

## When order matters {#full-order-of-machines}
<!-- locator: Full text -->

Turn, then widen: the poster is 6 across and 2 up. Widen, then turn: 3 across and 4 up. The stretch always works across. After a turn, a different side of the poster lies across.

Some pairs do get along:

- **Two stretches** along across and up. Each one minds its own place.
- **Two turns** around the middle. The angles add up.
- **Anything with “do nothing”**, the machine with columns [1, 0] and [0, 1].
- **Double everything** with any machine. It has no favorite direction.

The same question comes up in every program. “Sort, then take the first” isn’t “take the first, then sort”. Two steps can swap when neither one changes what the other one uses. If you aren’t sure, try one small case both ways. One difference settles it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Matrix multiplication](https://textbooks.math.gatech.edu/ila/matrix-multiplication.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook.
