---
slug: can-you-get-it-back
title: Can you get it back?
objectives:
- Find what went into a machine from what came out
- Tell which machines can’t be undone, and why
- Undo a chain of steps in the right order
concepts:
- inverse-matrices
- undo-in-reverse
exercises:
- key: back-to-the-paper
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 5]
    names:
    - across
    - up
    arrows:
    - at: [2, 1]
      t: 1st
    - at: [1, 3]
      t: 2nd
    machine:
      columns: [[2, 1], [1, 3]]
      shape: square
  solved:
  - Take the first column [a, b] and the second [c, d].
  - Work out a × d, then b × c, and subtract.
  - Every area gets multiplied by that. A minus means it was flipped over.
  parts:
  - kind: number
    ask: What is the determinant?
    right: 5
    reply: 2 × 3 − 1 × 1 = 5.
    slips:
    - t: 7
      note: Subtract the second product. Don’t add it.
  - kind: number
    ask: How many squares does the poster cover now?
    right: 20
    reply: '4 squares, each 5 times as big: 20.'
    slips:
    - t: 9
      note: Areas get multiplied, not added to.
  format: steps
  prompt: A machine has the columns [2, 1] and [1, 3]. The poster covered 4 squares before. The picture shows what
    happens to one square.
  reference_answer: '2 × 3 − 1 × 1 = 5. 4 squares, each 5 times as big: 20.'
  difficulty: 2
- key: back-to-the-paper-2
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 6]
    names:
    - across
    - up
    arrows:
    - at: [1, 3]
      t: 1st
    - at: [2, 2]
      t: 2nd
    machine:
      columns: [[1, 3], [2, 2]]
      shape: square
  solved:
  - Take the first column [a, b] and the second [c, d].
  - Work out a × d, then b × c, and subtract.
  - Every area gets multiplied by that. A minus means it was flipped over.
  parts:
  - kind: number
    ask: What is the determinant?
    right: -4
    reply: 1 × 2 − 3 × 2 = −4.
    slips:
    - t: 8
      note: Subtract the second product. Don’t add it.
  - kind: number
    ask: How many squares does the poster cover now?
    right: 12
    reply: '3 squares, each 4 times as big: 12. It’s flipped over, and that takes no extra paper.'
    slips:
    - t: -12
      note: Paper can’t be less than nothing. The minus only says that it’s flipped over.
  format: steps
  prompt: A machine has the columns [1, 3] and [2, 2]. The poster covered 3 squares before. The picture shows what
    happens to one square.
  reference_answer: '1 × 2 − 3 × 2 = −4. 3 squares, each 4 times as big: 12. It’s flipped over, and that takes no
    extra paper.'
  difficulty: 2
  case_of: back-to-the-paper
- key: back-to-close-enough
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - What does a computer do to 0.1?
  - Pick a test that allows for it.
  parts:
  - kind: choice
    ask: What happened?
    right:
    - The decimals got rounded
    wrong:
    - t: The machine isn’t flat
      note: It is flat on paper. The leftover is tiny.
    - t: Python made a mistake
      note: It’s doing what every computer does with a tenth.
    reply: A tenth never fits exactly into ones and zeros.
  - kind: choice
    ask: Which test says True?
    right:
    - '`np.isclose(det, 0)`'
    wrong:
    - t: '`det == 0`'
      note: That asks for every last digit.
    - t: '`det < 0`'
      note: It came out a tiny bit above 0.
    reply: It allows for the rounding.
  format: steps
  prompt: A determinant is worked out from decimals and should be 0. Python says 5.55e-17.
  reference_answer: Rounding left a tiny number. Ask whether it’s close to 0.
  difficulty: 2
- key: back-to-close-enough-2
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - What does a computer do to 0.1?
  - Pick a test that allows for it.
  parts:
  - kind: choice
    ask: What happened?
    right:
    - The decimals got rounded
    wrong:
    - t: 0.1 + 0.2 isn’t 0.3
      note: On paper it is.
    - t: '`==` only works on words'
      note: It works on numbers too, and compares every last digit.
    reply: None of the three fits exactly into ones and zeros.
  - kind: choice
    ask: Which test says True?
    right:
    - '`np.isclose(0.1 + 0.2, 0.3)`'
    wrong:
    - t: '`0.1 + 0.2 < 0.3`'
      note: It came out a tiny bit above 0.3.
    - t: '`int(0.1 + 0.2) == 0.3`'
      note: That cuts off the decimals and compares 0 with 0.3.
    reply: It allows for the rounding.
  format: steps
  prompt: 0.1 + 0.2 should be 0.3. Python says that `0.1 + 0.2 == 0.3` is False.
  reference_answer: Rounding changes the last digits. Ask whether they’re close.
  difficulty: 2
  case_of: back-to-close-enough
- key: back-to-the-recipe
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Write one equation for across and one for up.
  - Try small whole numbers first.
  parts:
  - kind: choice
    ask: Which mix does it?
    right:
    - 3 of the first, 1 of the second
    wrong:
    - t: 1 of the first, 3 of the second
      note: That gives [2, 4]. Try them the other way around.
    - t: 2 of the first, 2 of the second
      note: That gives [4, 4].
    reply: 3 × [2, 1] + 1 × [0, 1] = [6, 4].
  format: steps
  prompt: You can use [2, 1] and [0, 1] as often as you like. How do you make [6, 4]?
  reference_answer: 3 of the first and 1 of the second make [6, 4].
  difficulty: 2
- key: back-to-the-recipe-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Write one equation for across and one for up.
  - Try small whole numbers first.
  parts:
  - kind: choice
    ask: Which mix does it?
    right:
    - 3 of the first, 1 of the second
    wrong:
    - t: 1 of the first, 3 of the second
      note: That gives [4, −2]. Try them the other way around.
    - t: 2 of the first, 2 of the second
      note: That gives [4, 0].
    reply: 3 × [1, 1] + 1 × [1, −1] = [4, 2].
  format: steps
  prompt: You can use [1, 1] and [1, −1] as often as you like. How do you make [4, 2]?
  reference_answer: 3 of the first and 1 of the second make [4, 2].
  difficulty: 2
  case_of: back-to-the-recipe
- key: where-it-was
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-2, 3]
    names:
    - across
    - up
    arrows:
    - at: [1, 1]
      t: 1st
    - at: [1, -1]
      t: 2nd
    - at: [4, 2]
      t: landed
    machine:
      columns: [[1, 1], [1, -1]]
  solved:
  - The landing spot is so many of the 1st column, plus so many of the 2nd.
  - So many are the across and the up from before.
  - Send your answer through the machine to check.
  parts:
  - kind: number
    ask: How many of [1, 1] are in it?
    right: 3
    reply: 3 × [1, 1] + 1 × [1, −1] = [4, 2].
    slips:
    - t: 4
      note: That’s where it landed. How many of the first column does it take?
  - kind: choice
    ask: So where was the corner before?
    right:
    - '[3, 1]'
    wrong:
    - t: '[1, 3]'
      note: The amount of the 1st column is the across. It comes first.
    - t: '[6, 2]'
      note: That sends it through the machine once more. You want to go back.
    reply: The two amounts are the old address.
  format: steps
  prompt: A machine has the columns [1, 1] and [1, −1]. A corner landed on [4, 2].
  reference_answer: 3 of the 1st column and 1 of the 2nd land on [4, 2], so the corner was on [3, 1].
  difficulty: 2
- key: where-it-was-2
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-1, 4]
    names:
    - across
    - up
    arrows:
    - at: [2, 1]
      t: 1st
    - at: [1, 1]
      t: 2nd
    - at: [5, 3]
      t: landed
    machine:
      columns: [[2, 1], [1, 1]]
  solved:
  - The landing spot is so many of the 1st column, plus so many of the 2nd.
  - So many are the across and the up from before.
  - Send your answer through the machine to check.
  parts:
  - kind: number
    ask: How many of [2, 1] are in it?
    right: 2
    reply: 2 × [2, 1] + 1 × [1, 1] = [5, 3].
    slips:
    - t: 5
      note: That’s where it landed. How many of the first column does it take?
  - kind: choice
    ask: So where was the corner before?
    right:
    - '[2, 1]'
    wrong:
    - t: '[1, 2]'
      note: The amount of the 1st column is the across. It comes first.
    - t: '[13, 8]'
      note: That sends it through the machine once more. You want to go back.
    reply: The two amounts are the old address.
  format: steps
  prompt: A machine has the columns [2, 1] and [1, 1]. A corner landed on [5, 3].
  reference_answer: 2 of the 1st column and 1 of the 2nd land on [5, 3], so the corner was on [2, 1].
  difficulty: 2
  case_of: where-it-was
- key: where-it-was-3
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-1, 4]
    names:
    - across
    - up
    arrows:
    - at: [2, 0]
      t: 1st
    - at: [1, 1]
      t: 2nd
    - at: [5, 3]
      t: landed
    machine:
      columns: [[2, 0], [1, 1]]
  solved:
  - The landing spot is so many of the 1st column, plus so many of the 2nd.
  - So many are the across and the up from before.
  - Send your answer through the machine to check.
  parts:
  - kind: number
    ask: How many of [2, 0] are in it?
    right: 1
    reply: 1 × [2, 0] + 3 × [1, 1] = [5, 3].
    slips:
    - t: 5
      note: That’s where it landed. How many of the first column does it take?
  - kind: choice
    ask: So where was the corner before?
    right:
    - '[1, 3]'
    wrong:
    - t: '[3, 1]'
      note: The amount of the 1st column is the across. It comes first.
    - t: '[13, 3]'
      note: That sends it through the machine once more. You want to go back.
    reply: The two amounts are the old address.
  format: steps
  prompt: A machine has the columns [2, 0] and [1, 1]. A corner landed on [5, 3].
  reference_answer: 1 of the 1st column and 3 of the 2nd land on [5, 3], so the corner was on [1, 3].
  difficulty: 2
  case_of: where-it-was
- key: where-it-was-4
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-1, 12]
    names:
    - across
    - up
    arrows:
    - at: [1, 2]
      t: 1st
    - at: [1, 3]
      t: 2nd
    - at: [5, 11]
      t: landed
    machine:
      columns: [[1, 2], [1, 3]]
  solved:
  - The landing spot is so many of the 1st column, plus so many of the 2nd.
  - So many are the across and the up from before.
  - Send your answer through the machine to check.
  parts:
  - kind: number
    ask: How many of [1, 2] are in it?
    right: 4
    reply: 4 × [1, 2] + 1 × [1, 3] = [5, 11].
    slips:
    - t: 5
      note: That’s where it landed. How many of the first column does it take?
  - kind: choice
    ask: So where was the corner before?
    right:
    - '[4, 1]'
    wrong:
    - t: '[1, 4]'
      note: The amount of the 1st column is the across. It comes first.
    - t: '[16, 43]'
      note: That sends it through the machine once more. You want to go back.
    reply: The two amounts are the old address.
  format: steps
  prompt: A machine has the columns [1, 2] and [1, 3]. A corner landed on [5, 11].
  reference_answer: 4 of the 1st column and 1 of the 2nd land on [5, 11], so the corner was on [4, 1].
  difficulty: 2
  case_of: where-it-was
- key: which-one-undoes-it
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-3, 3]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - What would you do by hand to put it right?
  - 'Check it: send both columns through your answer. They should come out at [1, 0] and [0, 1].'
  parts:
  - kind: choice
    ask: Which columns does the undo have?
    right:
    - '[0, −1] and [1, 0]'
    wrong:
    - t: '[0, 1] and [−1, 0]'
      note: That turns it left again. Now it’s upside down.
    - t: '[0, −1] and [−1, 0]'
      note: That sends the 1st column, [0, 1], to [−1, 0]. It should go back to [1, 0].
    reply: It turns a quarter to the right.
  - kind: place
    ask: A corner on [0, 1] went through the machine. Drag the tip to where it stands now.
    start: [0, 1]
    right: [-1, 0]
    t: corner
    reply: It stands on [−1, 0]. The undo sends it home to [0, 1].
  format: steps
  prompt: 'A machine turns a poster a quarter to the left: its columns are [0, 1] and [−1, 0]. Which machine takes
    it back?'
  reference_answer: '[0, −1] and [1, 0]. It turns a quarter to the right.'
  difficulty: 2
- key: which-one-undoes-it-2
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-3, 3]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - What would you do by hand to put it right?
  - 'Check it: send both columns through your answer. They should come out at [1, 0] and [0, 1].'
  parts:
  - kind: choice
    ask: Which columns does the undo have?
    right:
    - '[1, 0] and [−1, 1]'
    wrong:
    - t: '[1, 0] and [1, −1]'
      note: That sends [1, 1] to [2, −1]. It should go back to [0, 1].
    - t: '[1, 0] and [1, 1]'
      note: That leans it even further.
    reply: It leans just as far to the left.
  - kind: place
    ask: A corner on [0, 1] went through the machine. Drag the tip to where it stands now.
    start: [0, 1]
    right: [1, 1]
    t: corner
    reply: It stands on [1, 1]. The undo sends it home to [0, 1].
  format: steps
  prompt: 'A machine leans a poster to the right: its columns are [1, 0] and [1, 1]. Which machine takes it back?'
  reference_answer: '[1, 0] and [−1, 1]. It leans just as far to the left.'
  difficulty: 2
  case_of: which-one-undoes-it
- key: which-one-undoes-it-3
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-3, 3]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - What would you do by hand to put it right?
  - 'Check it: send both columns through your answer. They should come out at [1, 0] and [0, 1].'
  parts:
  - kind: choice
    ask: Which columns does the undo have?
    right:
    - '[1, 0] and [2, 1]'
    wrong:
    - t: '[1, 0] and [−2, −1]'
      note: That sends [−2, 1] to [−4, −1]. It should go back to [0, 1].
    - t: '[0.5, 0] and [0, 1]'
      note: That halves the width. Nobody changed the width.
    reply: It leans two steps to the right.
  - kind: place
    ask: A corner on [0, 1] went through the machine. Drag the tip to where it stands now.
    start: [0, 1]
    right: [-2, 1]
    t: corner
    reply: It stands on [−2, 1]. The undo sends it home to [0, 1].
  format: steps
  prompt: 'A machine leans a poster two steps to the left: its columns are [1, 0] and [−2, 1]. Which machine takes
    it back?'
  reference_answer: '[1, 0] and [2, 1]. It leans two steps to the right.'
  difficulty: 2
  case_of: which-one-undoes-it
- key: which-one-undoes-it-4
  concept: inverse-matrices
  kind: check
  dimension: application
  plane:
    x: [-3, 3]
    y: [-3, 3]
    names:
    - across
    - up
  solved:
  - What would you do by hand to put it right?
  - 'Check it: send both columns through your answer. They should come out at [1, 0] and [0, 1].'
  parts:
  - kind: choice
    ask: Which columns does the undo have?
    right:
    - '[−1, 0] and [0, 1]'
    wrong:
    - t: '[1, 0] and [0, −1]'
      note: That flips it upside down as well.
    - t: '[1, 0] and [0, 1]'
      note: That does nothing, so it stays mirrored.
    reply: Mirror it twice, and it’s back.
  - kind: place
    ask: A corner on [1, 0] went through the machine. Drag the tip to where it stands now.
    start: [1, 0]
    right: [-1, 0]
    t: corner
    reply: It stands on [−1, 0]. The undo sends it home to [1, 0].
  format: steps
  prompt: 'A machine mirrors a poster left to right: its columns are [−1, 0] and [0, 1]. Which machine takes it
    back?'
  reference_answer: '[−1, 0] and [0, 1]. Mirror it twice, and it’s back.'
  difficulty: 2
  case_of: which-one-undoes-it
- key: back-or-lost
  concept: inverse-matrices
  kind: check
  dimension: application
  groups:
    Can be undone:
    - '[2, 0] and [0, 3]'
    - '[0, 1] and [1, 0]'
    - '[1, 0] and [5, 1]'
    Lost for good:
    - '[1, 2] and [2, 4]'
    - '[2, 0] and [0, 0]'
  replies:
  - piece: '[1, 0] and [5, 1]'
    note: A long lean. 1 × 1 − 0 × 5 = 1, so nothing got squashed.
  - piece: '[0, 1] and [1, 0]'
    note: A mirror, with the determinant −1. Below zero is fine.
  format: sort
  prompt: Which of these can be undone? Each machine is given by its columns.
  reference_answer: 'Only a determinant of 0 is lost: different corners land on one spot, and nobody can tell them
    apart.'
  difficulty: 2
- key: back-or-lost-2
  concept: inverse-matrices
  kind: check
  dimension: application
  groups:
    Can be undone:
    - '[3, 1] and [1, 3]'
    - '[0.5, 0] and [0, 0.5]'
    - '[−1, 0] and [0, −1]'
    Lost for good:
    - '[3, 1] and [6, 2]'
    - '[1, −1] and [−1, 1]'
  replies:
  - piece: '[0.5, 0] and [0, 0.5]'
    note: Small isn’t flat. Double everything, and it’s back.
  - piece: '[1, −1] and [−1, 1]'
    note: 'The 2nd is the 1st turned around: one line.'
  format: sort
  prompt: Which of these can be undone? Each machine is given by its columns.
  reference_answer: Two columns on one line squash the picture, and then it’s lost.
  difficulty: 2
  case_of: back-or-lost
- key: back-or-lost-3
  concept: inverse-matrices
  kind: check
  dimension: application
  groups:
    Can be undone:
    - Every price was doubled
    - Rows and columns traded places
    - 10 was added to every score
    Lost for good:
    - Every price was rounded to whole dollars
    - Only the total was kept
  replies:
  - piece: Every price was rounded to whole dollars
    note: $4.20 and $3.90 both became $4. Which was it?
  - piece: Rows and columns traded places
    note: Flip the table once more.
  format: sort
  prompt: Someone changed your data. Which changes can you take back?
  reference_answer: Ask whether two different inputs could give the same output. If so, there’s no way back.
  difficulty: 2
  case_of: back-or-lost
- key: undo-claims
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - Try it on the machine that doubles the width.
  - Try it on one that squashes everything flat.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: One simple machine shows it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which machine breaks it?
    right:
    - Columns [2, 0] and [0, 1]
    wrong:
    - t: Columns [1, 1] and [1, 1]
      note: This one is flat, so nothing undoes it. You want one that can be undone.
    - t: None, it works for all of them
      note: 'Try the wide one: it has two zeros.'
    reply: The zeros would turn into 1 divided by 0. The real undo has the columns [0.5, 0] and [0, 1].
  format: steps
  prompt: '**Claim:** to undo a machine, replace every number in it by 1 divided by that number.'
  reference_answer: The undo is a machine of its own. You find it by asking what sends the columns back.
  difficulty: 2
- key: undo-claims-2
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - Try it on the machine that doubles the width.
  - Try it on one that squashes everything flat.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whenever A keeps two directions.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Each one takes back what the other did
    wrong:
    - t: The order of machines never matters
      note: It often does. This is one of the pairs where it doesn’t.
    - t: A and B are the same machine
      note: Mirrors are. Leaning right and leaning left aren’t.
    reply: Lean right, lean left. Lean left, lean right. Either way you’re home.
  format: steps
  prompt: '**Claim:** if machine B undoes machine A, then A undoes B.'
  reference_answer: 'An undo and its machine can trade places: both ways, nothing changes.'
  difficulty: 2
  case_of: undo-claims
- key: undo-claims-3
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - Try it on the machine that doubles the width.
  - Try it on one that squashes everything flat.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Knowing it isn’t always enough.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: When does it fail?
    right:
    - When the determinant is 0
    wrong:
    - t: When the determinant is negative
      note: That’s only flipped over. Flip it back.
    - t: When the numbers are large
      note: Large stretches shrink back just fine.
    reply: Different corners landed on one spot. Knowing the machine doesn’t tell you which corner was which.
  format: steps
  prompt: '**Claim:** if you know exactly which machine ran, you can always get the poster back.'
  reference_answer: A flat machine sends many posters to the same line, so the way back has no single answer.
  difficulty: 2
  case_of: undo-claims
- key: undo-claims-4
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - Try it on the machine that doubles the width.
  - Try it on one that squashes everything flat.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The two have to cancel.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Determinants multiply, and together they make 1
    wrong:
    - t: The undo is always smaller
      note: Not if the machine shrinks things. Then the undo grows them.
    - t: Areas can’t change twice
      note: They change every time a machine runs.
    reply: '4 × ¼ = 1: no change in all.'
  format: steps
  prompt: '**Claim:** if a machine makes areas 4 times as big, its undo makes them a quarter as big.'
  reference_answer: Run both, and nothing changes. So the two determinants multiply to 1.
  difficulty: 2
  case_of: undo-claims
- key: last-one-first
  concept: undo-in-reverse
  kind: check
  dimension: application
  solved:
  - List what happened, first to last.
  - Start with the last thing.
  - Take back one step at a time.
  parts:
  - kind: order
    ask: Put the undo steps in order.
    right:
    - Move 3 to the left
    - Turn a quarter right
    - Halve the width
    reply: Last in, first out.
  - kind: choice
    ask: What goes wrong if you halve the width before turning back?
    right:
    - The wrong direction gets halved
    wrong:
    - t: 'Nothing: order doesn’t matter'
      note: Try it on [2, 0], the wide side of a doubled square.
    - t: The poster gets lost
      note: Nothing gets squashed flat. It just comes out the wrong shape.
    reply: The wide side points up now, so you’d halve the short side.
  format: steps
  prompt: Every poster got twice as wide, then turned a quarter left, then moved 3 to the right.
  reference_answer: 'Undo the last step first: move 3 to the left, then turn a quarter right, then halve the width.'
  difficulty: 2
- key: last-one-first-2
  concept: undo-in-reverse
  kind: check
  dimension: application
  solved:
  - List what happened, first to last.
  - Start with the last thing.
  - Take back one step at a time.
  parts:
  - kind: order
    ask: Put the undo steps in order.
    right:
    - Unlock `rating`
    - Empty `rating`
    - Remove `rating`
    reply: Last in, first out.
  - kind: choice
    ask: Why not remove `rating` first?
    right:
    - Then there’s nothing left to empty
    wrong:
    - t: It would take longer
      note: Speed isn’t the trouble. The next step would fail.
    - t: It’s fine to do it first
      note: Then “Empty `rating`” looks for a column that’s gone.
    reply: Each step stands on the ones before it.
  format: steps
  prompt: An app update added a new `rating` column, then filled it in, then locked it, so nobody can change it.
    The update has to be taken back.
  reference_answer: 'Undo the last step first: unlock `rating`, then empty `rating`, then remove `rating`.'
  difficulty: 2
  case_of: last-one-first
- key: last-one-first-3
  concept: undo-in-reverse
  kind: check
  dimension: application
  solved:
  - List what happened, first to last.
  - Start with the last thing.
  - Take back one step at a time.
  parts:
  - kind: order
    ask: Put the undo steps in order.
    right:
    - Take the square root
    - Take away 6
    - Halve it
    reply: Last in, first out.
  - kind: choice
    ask: Which number was it?
    right:
    - '2'
    wrong:
    - t: '4'
      note: Halve it as well.
    - t: −1
      note: That halves before taking 6 away.
    reply: '10, then 4, then 2. Check: 2 × 2 + 6 = 10, and 10 × 10 = 100.'
  format: steps
  prompt: A number got doubled, then 6 was added, then the result was squared. It came out as 100, and it was never
    negative.
  reference_answer: 'Undo the last step first: take the square root, then take away 6, then halve it.'
  difficulty: 2
  case_of: last-one-first
- key: rewind
  concept: undo-in-reverse
  kind: check
  dimension: application
  code:
  - chain = turn @ wide
  - back = inv(turn) @ inv(wide)
  - print(back @ chain)
  - '# [[2.  0. ] [0.  0.5]]'
  solved:
  - Say what the undo should do.
  - The machine next to the arrow runs first.
  - Check it on the wide machine.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 is what really happened. Which line should take it back?
    reply: '`inv(wide)` stands next to the poster, so it runs first. The turn came last.'
  - kind: fix
    ask: Fix it.
    text: back = {{inv(wide) @ inv(turn)}}
    tiles:
    - t: inv(turn) @ wide
      note: The width stays doubled, and now it’s twice as tall too.
    - t: turn @ wide
      note: That runs the same chain again.
    reply: Now the turn is taken back first, then the width.
    typed:
    - back = inv(turn @ wide)
    - back = inv(chain)
    slips:
    - t: back = inv(wide @ turn)
      note: That’s the undo of the other order.
    - t: back = wide @ turn
      note: Neither of these goes back.
  - kind: choice
    ask: Why did it fail?
    right:
    - The steps are taken back in the wrong order
    wrong:
    - t: It flips the table instead of undoing it
      note: Nothing gets flipped here.
    - t: It divides number by number
      note: Nothing is divided number by number here.
    - t: The machine is flat, so there’s no way back
      note: Its determinant isn’t 0, so there is a way back.
    - t: It runs the machine once more
      note: It does try to go back. It’s how it does it.
    reply: The turn ran last, so it has to be taken back first.
  format: steps
  prompt: 'The posters went through `turn @ wide`: first wider, then turned. `back` should bring them home.'
  reference_answer: The undo of `turn @ wide` is `inv(wide) @ inv(turn)`.
  difficulty: 2
- key: rewind-2
  concept: undo-in-reverse
  kind: check
  dimension: application
  code:
  - chain = lean @ tall
  - back = inv(tall) @ inv(lean)
  - print(back @ chain)
  - '# [[1. 0.] [0. 1.]]'
  solved:
  - Say what the undo should do.
  - The machine next to the arrow runs first.
  - Check it on the wide machine.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Together they do nothing
    wrong:
    - t: Both lines use the same two names
      note: So does the wrong order.
    - t: There’s no error message
      note: The wrong order gives none either.
    reply: '[1, 0] stays and [0, 1] stays: every poster is home.'
  format: steps
  prompt: 'The posters went through `lean @ tall`: first taller, then leaned. `back` should bring them home.'
  reference_answer: The lean came last and is taken back first. `back @ chain` leaves everything in place.
  difficulty: 2
  case_of: rewind
- key: rewind-3
  concept: undo-in-reverse
  kind: check
  dimension: application
  code:
  - edits = [lean, turn, wide]
  - 'for edit in edits:'
  - '    photo = inv(edit) @ photo'
  solved:
  - Say what the undo should do.
  - The machine next to the arrow runs first.
  - Check it on the wide machine.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 is what happened, and line 3 takes back one edit. Which line picks which one comes next?
    reply: It starts with the oldest edit.
  - kind: fix
    ask: Fix it.
    text: 'for edit in {{reversed(edits)}}:'
    tiles:
    - t: sorted(edits)
      note: Sorting has nothing to do with when they happened.
    - t: edits[1:]
      note: That skips the oldest and still starts too early.
    reply: Now the newest edit is taken back first.
    typed:
    - 'for edit in edits[::-1]:'
    slips:
    - t: 'for edit in edits[-1]:'
      note: That goes through the last edit only, row by row.
    - t: 'for edit in reversed(edits[1:]):'
      note: Right order, but the oldest edit stays.
  - kind: choice
    ask: Why did it fail?
    right:
    - The steps are taken back in the wrong order
    wrong:
    - t: It flips the table instead of undoing it
      note: Nothing gets flipped here.
    - t: It divides number by number
      note: Nothing is divided number by number here.
    - t: The machine is flat, so there’s no way back
      note: Its determinant isn’t 0, so there is a way back.
    - t: It runs the machine once more
      note: It does try to go back. It’s how it does it.
    reply: The newest edit sits on top, so it has to go first.
  format: steps
  prompt: A photo app keeps a list of edits, oldest first. “Undo all” should bring the photo back.
  reference_answer: Go through the list from the newest to the oldest.
  difficulty: 2
  case_of: rewind
- key: no-way-back
  concept: inverse-matrices
  kind: check
  dimension: application
  code:
  - wide = np.array([[2, 0], [0, 1]])
  - back = 1 / wide
  - print(back)
  - '# [[0.5 inf] [inf 1. ]]'
  solved:
  - Say what the undo should do.
  - The machine next to the arrow runs first.
  - Check it on the wide machine.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 is the wide machine. `inf` means a division by 0. Which line divides?
    reply: Line 2 divides 1 by every number, zeros too.
  - kind: fix
    ask: Fix it.
    text: back = {{inv(wide)}}
    tiles:
    - t: wide.T
      note: Flipped, the wide machine is still the wide machine.
    - t: -wide
      note: That makes it wider still, and turns it around.
    reply: '`inv` finds the machine that takes `wide` back: [[0.5, 0], [0, 1]].'
    typed:
    - back = np.linalg.inv(wide)
    - back = np.array([[0.5, 0], [0, 1]])
    - back = np.array([[1/2, 0], [0, 1]])
    slips:
    - t: back = 0.5 * wide
      note: That gives [[1, 0], [0, 0.5]]. The width stays doubled.
    - t: back = 2 / wide
      note: Still dividing by those zeros.
  - kind: choice
    ask: Why did it fail?
    right:
    - It divides number by number
    wrong:
    - t: The steps are taken back in the wrong order
      note: There’s only one step to take back, or the order is right.
    - t: It flips the table instead of undoing it
      note: Nothing gets flipped here.
    - t: The machine is flat, so there’s no way back
      note: Its determinant isn’t 0, so there is a way back.
    - t: It runs the machine once more
      note: It does try to go back. It’s how it does it.
    reply: An undo is a machine of its own, not 1 over each number.
  format: steps
  prompt: The wide machine ran on every poster. `back` should halve the width again.
  reference_answer: '`inv(wide)` looks for the machine that brings the columns home.'
  difficulty: 2
- key: no-way-back-2
  concept: inverse-matrices
  kind: check
  dimension: application
  code:
  - lean = np.array([[1, 1], [0, 1]])
  - back = lean.T
  - print(back @ lean)
  - '# [[1 1] [1 2]]'
  solved:
  - Say what the undo should do.
  - The machine next to the arrow runs first.
  - Check it on the wide machine.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 leans to the right. Line 3 only checks. Which line should take it back?
    reply: Line 2 trades rows and columns. That’s a new lean, not a way back.
  - kind: fix
    ask: Fix it.
    text: back = {{inv(lean)}}
    tiles:
    - t: lean @ lean
      note: That leans it twice.
    - t: 1 / lean
      note: There’s a 0 in it, so that divides by 0.
    reply: Now `back @ lean` leaves everything in place.
    typed:
    - back = np.linalg.inv(lean)
    - back = np.array([[1, -1], [0, 1]])
    slips:
    - t: back = -lean
      note: That leans it once more, and turns it around.
    - t: back = lean
      note: That leans it once more.
  - kind: choice
    ask: Why did it fail?
    right:
    - It flips the table instead of undoing it
    wrong:
    - t: The steps are taken back in the wrong order
      note: There’s only one step to take back, or the order is right.
    - t: It divides number by number
      note: Nothing is divided number by number here.
    - t: The machine is flat, so there’s no way back
      note: Its determinant isn’t 0, so there is a way back.
    - t: It runs the machine once more
      note: It does try to go back. It’s how it does it.
    reply: Flipping takes back a turn, and that’s a lucky case.
  format: steps
  prompt: The lean machine ran on every poster. `back` should lean them the other way.
  reference_answer: '`.T` only undoes turns and mirrors. `inv` works for any machine that isn’t flat.'
  difficulty: 2
  case_of: no-way-back
- key: no-way-back-3
  concept: inverse-matrices
  kind: check
  dimension: application
  code:
  - flat = np.array([[1, 3], [2, 6]])
  - nudged = flat + [[0.000001, 0], [0, 0]]
  - print(inv(nudged) @ squashed)
  solved:
  - Say what the undo should do.
  - The machine next to the arrow runs first.
  - Check it on the wide machine.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: '`inv(flat)` stops with an error, and that error is right. Which line hides it?'
    reply: Line 2 changes the machine a tiny bit, so the error goes away.
  - kind: fix
    ask: Take the trick out.
    text: nudged = {{flat}}
    tiles:
    - t: flat + 1
      note: That’s another machine altogether.
    - t: flat.T
      note: Flipped, it’s just as flat, and it isn’t the machine that ran.
    reply: Now `inv` stops with an error, and nobody gets a false answer.
    typed:
    - nudged = 1 * flat
    - nudged = flat.copy()
    - nudged = flat * 1
    slips:
    - t: nudged = flat + [[0.1, 0], [0, 0]]
      note: A bigger nudge hides it just as well.
    - t: nudged = flat - [[0.000001, 0], [0, 0]]
      note: That’s the same trick with a minus.
  - kind: choice
    ask: Why can’t it work?
    right:
    - The machine is flat, so there’s no way back
    wrong:
    - t: The steps are taken back in the wrong order
      note: There’s only one step to take back, or the order is right.
    - t: It flips the table instead of undoing it
      note: Nothing gets flipped here.
    - t: It divides number by number
      note: Nothing is divided number by number here.
    - t: It runs the machine once more
      note: It does try to go back. There’s just nowhere to go.
    reply: Many corners end up on the same spot. No trick can tell which one yours was.
  format: steps
  prompt: This machine squashed every poster onto one line, and `squashed` is where one corner lies now. The program
    should say that the corner is lost. It prints an answer instead, and it’s wrong.
  reference_answer: An error can be the right answer. The corner is lost, so look for a copy of the poster.
  difficulty: 2
  case_of: no-way-back
- key: inverse-recall-1
  concept: inverse-matrices
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    'Yes':
    - '3'
    - −1
    - '0.2'
    'No':
    - '0'
  replies:
  - piece: −1
    note: Flipped, not flat. A mirror is like that, and it undoes itself.
  - piece: '0.2'
    note: Smaller isn’t flat. Make it bigger again.
  format: sort
  prompt: Can the machine be undone? Sort by its determinant.
  reference_answer: 0 is flat, and only flat is lost.
  difficulty: 1
- key: inverse-apply-1
  concept: inverse-matrices
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: A machine with the columns [3, 0] and [1, 1] sent a corner to [5, 2]. How far across was the corner before?
  reference_answer: Up says it took 2 of [1, 1]. That leaves 3 across, so 1 of [3, 0].
  difficulty: 2
- key: inverse-distinguish-1
  concept: inverse-matrices
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Running it once more:
    - Mirror left to right
    - Turn half around
    Another machine:
    - Double the width
    - Turn a quarter left
    Nothing does:
    - Squash onto one line
  replies:
  - piece: Turn half around
    note: Half around twice is all the way around.
  format: sort
  prompt: What takes each machine back? Sort them.
  reference_answer: Ask what you’d do by hand to put it right.
  difficulty: 2
- key: inverse-transfer-1
  concept: inverse-matrices
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Many numbers end in the same digit
    correct: true
  - text: One digit is too short to read
    note: It’s easy to read. It just fits many numbers.
  - text: The program ran too fast
    note: Speed has nothing to do with it.
  format: choice
  prompt: A program keeps only the last digit of each phone number. Why can’t anyone get the numbers back?
  reference_answer: Nobody can say which of them it was. A flat machine does the same to the corners of a poster.
  difficulty: 3
- key: inverse-connect-1
  concept: inverse-matrices
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - (a, c), (b, d) = M
  - det = a * d - b * c
  - can_undo = det > 0
  wrong: 2
  fix: can_undo = not np.isclose(det, 0)
  decoys:
  - can_undo = det != 0
  - can_undo = np.isclose(det, 0)
  replies:
  - piece: can_undo = det != 0
    note: Rounding can leave a tiny number where 0 should be.
  - piece: can_undo = np.isclose(det, 0)
    note: That says True for the flat ones.
  format: fix
  prompt: This should say whether a machine can be undone. None of them shrinks a picture to almost nothing. Fix
    the wrong line.
  reference_answer: Mirrors are below 0 and can be undone. Rounding can hide a 0.
  difficulty: 3
- key: reverse-recall-1
  concept: undo-in-reverse
  kind: end_check
  stage: recall
  dimension: recall
  text: back = inv({{wide}}) @ inv({{turn}})
  code: true
  decoys:
  - lean
  format: blanks
  prompt: Fill in the undo of `turn @ wide`.
  reference_answer: The turn ran last, so its undo stands next to the poster and runs first.
  difficulty: 2
- key: reverse-apply-1
  concept: undo-in-reverse
  kind: end_check
  stage: apply
  dimension: application
  items:
  - Halve the width
  - Move 4 to the left
  - Mirror it
  format: order
  prompt: A poster got mirrored left to right, then moved 4 to the right, then made twice as wide. Put the undo
    steps in order.
  reference_answer: The last step comes off first.
  difficulty: 2
- key: reverse-distinguish-1
  concept: undo-in-reverse
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Either order works:
    - Double the width, double the height
    - Turn left, turn left again
    Only in reverse:
    - Double the width, turn left
    - Turn left, move 3 right
  replies:
  - piece: Double the width, double the height
    note: One is about across, the other about up. They never meet.
  format: sort
  prompt: For which chains does the undo work in either order?
  reference_answer: If two steps can swap, so can their undos.
  difficulty: 3
- key: reverse-transfer-1
  concept: undo-in-reverse
  kind: end_check
  stage: transfer
  dimension: application
  items:
  - Screw on the lid
  - Put the jar in the box
  - Close the box
  format: order
  prompt: You open a box, take out a jar and unscrew its lid. In which order do you put things back?
  reference_answer: The last thing you did is the first you take back.
  difficulty: 1
- key: reverse-connect-1
  concept: undo-in-reverse
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: '`inv(a) @ inv(b) @ inv(c)`'
    correct: true
  - text: '`inv(c) @ inv(b) @ inv(a)`'
    note: Here `inv(a)` stands next to the poster, so it runs first. `c` came last.
  - text: '`c @ b @ a`'
    note: That runs the chain again.
  format: choice
  prompt: '`chain` ran `a` first, then `b`, then `c`. What is its undo?'
  reference_answer: '`inv(c)` stands next to the poster and runs first. Then `inv(b)`, then `inv(a)`.'
  difficulty: 3
- key: back-to-the-paper-3
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 5]
    names:
    - across
    - up
    arrows:
    - at: [3, 2]
      t: 1st
    - at: [1, 2]
      t: 2nd
    machine:
      columns: [[3, 2], [1, 2]]
      shape: square
  solved:
  - Take the first column [a, b] and the second [c, d].
  - Work out a × d, then b × c, and subtract.
  - Every area gets multiplied by that. A minus means it was flipped over.
  parts:
  - kind: number
    ask: What is the determinant?
    right: 4
    reply: 3 × 2 − 2 × 1 = 4.
    slips:
    - t: 8
      note: Subtract the second product. Don’t add it.
  - kind: number
    ask: How many squares does the poster cover now?
    right: 8
    reply: '2 squares, each 4 times as big: 8.'
    slips:
    - t: 6
      note: Areas get multiplied, not added to.
  format: steps
  prompt: A machine has the columns [3, 2] and [1, 2]. The poster covered 2 squares before. The picture shows what
    happens to one square.
  reference_answer: '3 × 2 − 2 × 1 = 4. 2 squares, each 4 times as big: 8.'
  difficulty: 2
  case_of: back-to-the-paper
- key: back-to-close-enough-3
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - What does a computer do to 0.1?
  - Pick a test that allows for it.
  parts:
  - kind: choice
    ask: What happened?
    right:
    - The decimals got rounded
    wrong:
    - t: 0.1 × 3 isn’t 0.3
      note: On paper it is.
    - t: Python takes away first
      note: It multiplies first, just as you would.
    reply: Neither 0.1 nor 0.3 fits exactly into ones and zeros.
  - kind: choice
    ask: Which test says True?
    right:
    - '`np.isclose(0.1 * 3, 0.3)`'
    wrong:
    - t: '`0.1 * 3 == 0.3`'
      note: The same exact test, written another way.
    - t: '`0.1 * 3 < 0.3`'
      note: It came out a tiny bit above 0.3.
    reply: It allows for the rounding.
  format: steps
  prompt: 0.1 × 3 should be 0.3. Python says that `0.1 * 3 - 0.3 == 0` is False.
  reference_answer: Rounding changes the last digits. Ask whether they’re close.
  difficulty: 2
  case_of: back-to-close-enough
- key: back-to-the-recipe-3
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Write one equation for across and one for up.
  - Try small whole numbers first.
  parts:
  - kind: choice
    ask: Which mix does it?
    right:
    - 2 of the first, 3 of the second
    wrong:
    - t: 3 of the first, 2 of the second
      note: That gives [5, 6]. Try them the other way around.
    - t: 1 of the first, 4 of the second
      note: That gives [5, 2].
    reply: 2 × [1, 2] + 3 × [1, 0] = [5, 4].
  format: steps
  prompt: You can use [1, 2] and [1, 0] as often as you like. How do you make [5, 4]?
  reference_answer: 2 of the first and 3 of the second make [5, 4].
  difficulty: 2
  case_of: back-to-the-recipe
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: matrix-determinant -->
<!-- short -->

<!-- task: back-to-the-paper -->

<!-- task: back-to-close-enough -->

<!-- task: back-to-the-recipe -->

## Can you get it back? {#back}
<!-- locator: Idea 2 -->
<!-- concept: inverse-matrices -->
<!-- short -->

The wrong machine ran on 5,000 posters, and the originals are gone. You know which machine it was: its columns are [2, 1] and [1, 1].

<!-- figure: 1 -->

### Undo it
Run a machine, then try to take it back.

<!-- figure: 2 -->

### Build the undo yourself
This time there’s no button. The poster has already leaned.

<!-- figure: 3 -->

<!-- figure: 4 -->

<!-- task: where-it-was -->

<!-- task: which-one-undoes-it -->

<!-- task: back-or-lost -->

## Two steps back {#reverse}
<!-- locator: Idea 3 -->
<!-- concept: undo-in-reverse -->
<!-- short -->

### Shoes before socks
In the morning it’s socks, then shoes. At night the shoes come off first.

This poster got twice as wide, and then turned a quarter to the left. Bring it home.

<!-- figure: 1 -->

<!-- task: last-one-first -->

<!-- task: rewind -->

<!-- task: no-way-back -->

## Try to break it {#together}
<!-- locator: Idea 4 -->
<!-- concept: inverse-matrices -->
<!-- short -->

<!-- task: undo-claims -->

### Tell a friend
You can take a machine back unless it squashed something flat. With several steps, take back the last one first.

Next time there are no new ideas: **every poster in the shop hangs in the wrong corner**, and you find out why.

## Can you get it back? {#full-back}
<!-- locator: Full text -->

A machine with the columns [2, 1] and [1, 1] sent a corner to [5, 3]. Where was it? You need an amount x of the first column and an amount y of the second:

- across: 2x + y = 5
- up: x + y = 3

Take the second line away from the first: x = 2, so y = 1. The corner was on [2, 1]. There’s no other mix, so there’s no other answer.

The machine that does this for every point at once is the **inverse**. It sends the first column back to [1, 0] and the second one back to [0, 1]. For a 2 by 2 table there’s a recipe: swap the two numbers on the main diagonal, put a minus in front of the other two, and divide everything by the determinant. That division is why a determinant of 0 has no inverse.

- The undo of doubling the width halves it.
- The undo of a quarter turn left is a quarter turn right.
- The undo of leaning right leans left.
- A mirror undoes itself.

Two shortcuts don’t work. “1 divided by every number” breaks on the first 0. And flipping the table (`.T`) only undoes turns and mirrors.

If a machine is flat, nothing brings the picture back. `np.linalg.inv` stops with an error, or, after rounding, it hands back giant numbers. Don’t nudge the machine to make the error go away. You’d get posters that look like an answer and aren’t.

When you want just one answer, engineers write `np.linalg.solve(M, landed)`. It finds where that one point was without building the whole undo, and it rounds less on the way.

## Two steps back {#full-reverse}
<!-- locator: Full text -->

To take back several steps, start with the last one. Socks go on before shoes, and shoes come off before socks.

`turn @ wide` makes a poster wider and then turns it. Its undo is `inv(wide) @ inv(turn)`. Read it from the right: first the turn is taken back, then the width.

What if you mix them up? The wide side points **up** after the turn. If you halve the width now, you halve the short side. Then you turn it back, and the poster is still too wide, and too thin as well.

The same rule runs through software:

- **Undo in an editor** takes back the newest change first.
- **Rolling back an update** removes the newest step first, since each step may need the ones before it.
- **Closing things** goes in reverse: what you opened last, you close first.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Finding matrix inverses](https://understandinglinearalgebra.org/sec-matrix-inverse.html) in Understanding Linear Algebra by David Austin, a free textbook with exercises.
