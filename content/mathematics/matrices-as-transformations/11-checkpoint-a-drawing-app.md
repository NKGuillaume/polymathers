---
slug: checkpoint-a-drawing-app
title: 'Checkpoint: a drawing app'
objectives:
- Use every idea of the unit in a new setting
- Work out matrix answers by hand
- Pick the right idea when nobody tells you which one it is
concepts:
- matrix-transformations
- matrix-multiplication
- the-extra-one
- matrix-determinant
- inverse-matrices
exercises:
- key: a-stamp-with-three-dots
  concept: matrix-transformations
  kind: check
  dimension: application
  solved:
  - 'Send every dot through the tool: read its landing spots down the columns.'
  - Write all the results down before you compare.
  parts:
  - kind: number
    ask: How far across does the furthest dot land?
    right: 7
    reply: The dots land 7, 3 and 1 across.
    slips:
    - t: 6
      note: That’s 3 × 2 alone. The 1 up adds its share too.
    - t: 4
      note: That’s [−1, 4] without its −1. Send all three dots through.
  - kind: number
    ask: How far up is that same dot?
    right: 4
    reply: 1 × 2 + 2 × 1 = 4. It’s [2, 1], and it lands on [7, 4].
    slips:
    - t: 7
      note: That’s how high the highest dot goes. Stay with the one furthest right.
  format: steps
  prompt: A stamp has three dots, at [2, 1], [0, 3] and [−1, 4]. The tool `np.array([[3, 1], [1, 2]])` runs over
    it. Which dot is furthest to the right now?
  reference_answer: '[2, 1] lands on [7, 4], [0, 3] on [3, 6] and [−1, 4] on [1, 7]. The first one is furthest right.'
  difficulty: 3
- key: a-stamp-with-three-dots-2
  concept: matrix-transformations
  kind: check
  dimension: application
  solved:
  - Send both ends through the tool.
  - The middle is half of the two added up.
  parts:
  - kind: number
    ask: How far across is the new middle?
    right: 3
    reply: The ends land 0 and 6 across. Halfway is 3.
    slips:
    - t: 6
      note: That’s one of the ends. The middle lies between them.
    - t: 1
      note: That’s halfway for the heights, before the tool ran.
  - kind: number
    ask: And how far up?
    right: 3
    reply: The ends land 6 and 0 up. Halfway is 3.
    slips:
    - t: 6
      note: That’s one of the ends.
  format: steps
  prompt: A line runs from the dot [1, 2] to the dot [3, 0]. The tool `np.array([[2, -1], [0, 3]])` runs over both
    dots. Where is the middle of the new line?
  reference_answer: The ends land on [0, 6] and [6, 0], so the middle is [3, 3].
  difficulty: 3
  case_of: a-stamp-with-three-dots
- key: a-stamp-with-three-dots-3
  concept: matrix-transformations
  kind: check
  dimension: application
  solved:
  - '[2, 0] is [1, 0] doubled. So where does [1, 0] land?'
  - '[1, 1] is one of each.'
  parts:
  - kind: number
    ask: How far across is that?
    right: 4
    reply: '[1, 0] lands on [3, 1]. Add [1, 4], and it’s 4 across.'
    slips:
    - t: 7
      note: That adds [6, 2], which is where [2, 0] lands. You need [1, 0].
  - kind: number
    ask: And how far up?
    right: 5
    reply: 1 + 4 = 5.
    slips:
    - t: 6
      note: That adds the 2 of [6, 2]. You need half of it.
  format: steps
  prompt: Nobody knows what a tool does. It sent the dot [2, 0] to [6, 2], and the dot [0, 1] to [1, 4]. Where will
    it send [1, 1]?
  reference_answer: '[1, 0] lands on half of [6, 2], which is [3, 1]. So [1, 1] lands on [3, 1] + [1, 4] = [4, 5].'
  difficulty: 3
  case_of: a-stamp-with-three-dots
- key: the-secret-tool
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Even steps stay even in a matrix.
  - Work out where the last dot would have to go.
  - Compare with where it did go.
  parts:
  - kind: number
    ask: If it is a matrix, how far up does [3, 2] land?
    right: 7
    reply: From 1 to 4 is 3 up, so the next step goes 3 up again.
    slips:
    - t: 5
      note: That adds the first two landing spots. But [1, 0] + [2, 1] is [3, 1], not [3, 2].
  - kind: choice
    ask: So, is it one matrix?
    right:
    - 'No'
    wrong:
    - t: Yes, all three moved up
      note: They did, and the steps are 3 and 4. They should be the same.
    - t: Nobody can tell from three dots
      note: One dot in the wrong place is enough to say no.
    reply: It should be [4, 7], and it went to [4, 8].
  format: steps
  prompt: 'Three dots stood in a row, with even steps: [1, 0], [2, 1], [3, 2]. A secret tool sent them to [2, 1],
    [3, 4] and [4, 8]. Is it one matrix?'
  reference_answer: 'Even steps stay even: [2, 1], [3, 4], and then [4, 7]. It went to [4, 8], so this isn’t one
    matrix.'
  difficulty: 4
- key: the-secret-tool-2
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - '[0, 0] shows how far everything was moved.'
  - Take that away from every landing spot.
  parts:
  - kind: number
    ask: How far across is that?
    right: 2
    reply: 3 − 1 = 2. The move was [1, 0].
    slips:
    - t: 3
      note: That still has the move in it.
  - kind: choice
    ask: What does the whole tool do?
    right:
    - Double everything, then move 1 to the right
    wrong:
    - t: Move 1 to the right, then double everything
      note: Then [0, 0] would go to [2, 0].
    - t: Triple the width
      note: Then [0, 0] would stay where it is.
    reply: Without the move, [1, 0] goes to [2, 0] and [0, 1] to [0, 2].
  format: steps
  prompt: A secret tool sent [0, 0] to [1, 0], [1, 0] to [3, 0], and [0, 1] to [1, 2]. Take a move away first, and
    a matrix is left. Where does that matrix send [1, 0]?
  reference_answer: '[0, 0] went to [1, 0], so there’s a move of [1, 0]. The rest is a matrix with the columns [2,
    0] and [0, 2].'
  difficulty: 4
  case_of: the-secret-tool
- key: the-secret-tool-3
  concept: fixed-middle
  kind: check
  dimension: application
  solved:
  - Build the last dot from the dots you know.
  - Work out where it would have to go.
  - Compare with where it did go.
  parts:
  - kind: number
    ask: If it is a matrix, how far across does [3, 1] land?
    right: 2
    reply: '[3, 1] is two of [1, 0] and one of [1, 1]: 2 × 1 + 0 = 2.'
    slips:
    - t: 3
      note: That takes three of [1, 0]. [1, 1] already brings one along.
  - kind: number
    ask: And how far up?
    right: 7
    reply: 2 × 2 + 3 = 7.
    slips:
    - t: 9
      note: That takes three of [1, 0]. [1, 1] already brings one along.
    - t: 5
      note: That’s one of each. [3, 1] needs two of [1, 0].
  - kind: choice
    ask: Does it fit?
    right:
    - Yes, all four dots fit
    wrong:
    - t: No, [0, 3] is higher than [1, 2]
      note: That’s allowed. A matrix may send dots up, down or anywhere else.
    - t: No, [0, 0] should have moved
      note: Every matrix leaves it alone.
    reply: It should land on [2, 7], and it did.
  format: steps
  prompt: A secret tool sent [0, 0] to [0, 0], [1, 0] to [1, 2], [1, 1] to [0, 3], and [3, 1] to [2, 7]. Does this
    fit one matrix?
  reference_answer: 2 × [1, 2] + [0, 3] = [2, 7], just as it landed.
  difficulty: 4
  case_of: the-secret-tool
- key: two-tools-one-button
  concept: matrix-multiplication
  kind: check
  dimension: application
  code:
  - first  = np.array([[1, 2], [0, 1]])
  - button = np.array([[2, 5], [1, 4]])
  solved:
  - '`first` leaves [1, 0] alone. So what does the first column of `button` tell you?'
  - The second column of `button` is `second` run on [2, 1].
  parts:
  - kind: number
    ask: Top left of `second`?
    right: 2
    reply: '`first` leaves [1, 0] alone, so `second` sends it to [2, 1].'
    slips:
    - t: 5
      note: That’s the second column of `button`.
  - kind: number
    ask: Bottom left?
    right: 1
    reply: '[1, 0] ends on [2, 1], so 1 is the lower number.'
    slips:
    - t: 4
      note: That’s the second column of `button`.
  - kind: number
    ask: Top right?
    right: 1
    reply: '[2, 1] lands on [5, 4]. Two first columns are [4, 2], so [1, 2] is left.'
    slips:
    - t: 5
      note: That still has two first columns in it.
  - kind: number
    ask: Bottom right?
    right: 2
    reply: 4 − 2 × 1 = 2.
    slips:
    - t: 4
      note: That still has two first columns in it.
  format: steps
  prompt: 'The app rolls two tools into one button: `button = second @ first`. The numbers of `second` got lost.'
  reference_answer: '`second` is [[2, 1], [1, 2]]. Check: it sends [2, 1] to [5, 4], the second column of `button`.'
  difficulty: 4
- key: two-tools-one-button-2
  concept: matrix-multiplication
  kind: check
  dimension: application
  solved:
  - Two runs are `tool @ tool`.
  - Send each column of the tool through the tool.
  parts:
  - kind: number
    ask: Top left?
    right: 1
    reply: 1 × 1 + 1 × 0 = 1.
    slips:
    - t: 2
      note: That adds the two runs. They run one after the other.
  - kind: number
    ask: Top right?
    right: 3
    reply: 1 × 1 + 1 × 2 = 3.
    slips:
    - t: 1
      note: Don’t square each number. The top row meets the second column.
    - t: 2
      note: That adds the two runs. They run one after the other.
  - kind: choice
    ask: And after three runs, where does [1, 0] land?
    right:
    - '[1, 0]'
    wrong:
    - t: '[3, 0]'
      note: Nothing stretches it. Its landing spot is [1, 0].
    - t: '[1, 3]'
      note: That mixes in the second column. [1, 0] takes none of it.
    reply: One run leaves it alone, so three runs do too.
  format: steps
  prompt: 'A pattern brush runs the same tool again and again: `tool = np.array([[1, 1], [0, 2]])`. After two runs,
    one matrix can do the job of both. What are its two top numbers?'
  reference_answer: '`tool @ tool` is [[1, 3], [0, 4]]. [1, 0] stays where it is, however often you run it.'
  difficulty: 4
  case_of: two-tools-one-button
- key: two-tools-one-button-3
  concept: matrix-multiplication
  kind: check
  dimension: application
  code:
  - first  = np.array([[1, 3], [2, k]])
  - second = np.array([[2, 0], [1, 1]])
  - button = np.array([[2, 6], [3, 7]])
  solved:
  - A row of `second` meets a column of `first`.
  - Which number of `button` needs k?
  parts:
  - kind: number
    ask: What is k?
    right: 4
    reply: The bottom right of `button` is 1 × 3 + 1 × k = 7, so k = 4.
    slips:
    - t: 7
      note: That’s the number in `button`. 3 of it comes from the 3 above k.
    - t: 10
      note: The 3 is part of the 7. Take it away.
  - kind: number
    ask: One press of `button` runs over the pen at [1, 1]. How far up does it land?
    right: 10
    reply: 3 + 7 = 10.
    slips:
    - t: 8
      note: 'That’s how far across: 2 + 6.'
    - t: 6
      note: 'That’s after `first` alone: 2 + 4.'
  format: steps
  prompt: '`button = second @ first`, and one number of `first` got smudged.'
  reference_answer: 1 × 3 + 1 × k = 7 gives k = 4. `button` sends [1, 1] to [8, 10].
  difficulty: 4
  case_of: two-tools-one-button
- key: which-came-first
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Try one order all the way through.
  - Then the other.
  - Which one ends where the pen did?
  parts:
  - kind: choice
    ask: First button?
    right:
    - Triple
    wrong:
    - t: Swap
      note: '[1, 2] goes to [2, 1], and then to [6, 1].'
    - t: Either one
      note: The two orders end in different places. Try both.
    reply: '[1, 2] goes to [3, 2], and then to [2, 3].'
  - kind: number
    ask: In the other order, how far across would the pen be?
    right: 6
    reply: '[1, 2] swaps to [2, 1], and triples to [6, 1].'
    slips:
    - t: 3
      note: That’s after tripling the 1. In this order the 2 is across.
  format: steps
  prompt: “Swap” trades across and up. “Triple” makes everything three times as wide. An artist pressed both. The
    pen went from [1, 2] to [2, 3]. Which button came first?
  reference_answer: 'Triple first: [3, 2], then [2, 3]. Swap first: [2, 1], then [6, 1].'
  difficulty: 4
- key: which-came-first-2
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Work out one order.
  - Does the other order change anything?
  parts:
  - kind: number
    ask: How wide is it?
    right: 6
    reply: 'Twice as wide and three times as wide: 6.'
    slips:
    - t: 5
      note: Two stretches in a row multiply. They don’t add.
  - kind: number
    ask: How high is it?
    right: 5
    reply: Five times as high, and then that stays.
    slips:
    - t: 6
      note: The other tool leaves the height alone.
  - kind: choice
    ask: Does it matter that nobody remembers the order?
    right:
    - 'No'
    wrong:
    - t: Yes, order always matters
      note: It often does. Try both orders here.
    - t: Only for the height
      note: The height is 5 in both orders.
    reply: Both only stretch across and up, so neither gets in the other’s way.
  format: steps
  prompt: One tool has the columns [2, 0] and [0, 5], another one [3, 0] and [0, 1]. An artist runs both on a drawing
    1 wide and 1 high, and forgets which came first. How big is the drawing now?
  reference_answer: It’s 6 wide and 5 high, in either order.
  difficulty: 4
  case_of: which-came-first
- key: which-came-first-3
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Try one order all the way through.
  - Then the other.
  - Which one ends where the pen did?
  parts:
  - kind: choice
    ask: First button?
    right:
    - Slant
    wrong:
    - t: Flip
      note: '[0, 3] goes to [0, −3], and then to [−6, −3].'
    - t: Either one
      note: The two orders end in different places. Try both.
    reply: '[0, 3] goes to [6, 3], and then to [6, −3].'
  - kind: number
    ask: In the other order, how far across would the pen be?
    right: -6
    reply: Flipped first it’s [0, −3]. The slant then takes −3 of [2, 1].
    slips:
    - t: 6
      note: In that order, up is already down when the slant comes.
  format: steps
  prompt: “Slant” sends [0, 1] to [2, 1] and leaves [1, 0] alone. “Flip” sends [0, 1] to [0, −1] and leaves [1,
    0] alone. An artist pressed both. The pen went from [0, 3] to [6, −3]. Which button came first?
  reference_answer: 'Slant first: [6, 3], then [6, −3]. Flip first: [0, −3], then [−6, −3].'
  difficulty: 4
  case_of: which-came-first
- key: how-much-ink
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# how many strokes, rows: 2 drawings, columns: pen, brush, spray'
  - strokes = np.array([[4, 1, 0], [2, 3, 1]])
  - '# drops a stroke, rows: black, red, columns: pen, brush, spray'
  - ink = np.array([[1, 1, 2], [0, 2, 2]])
  solved:
  - What does each row and each column stand for?
  - The lists that meet have to be about the same things.
  - Then multiply matching places, and add.
  parts:
  - kind: choice
    ask: Which line gives that?
    right:
    - '`strokes @ ink.T`'
    wrong:
    - t: '`strokes @ ink`'
      note: '(2, 3) and (2, 3): the middle numbers are 3 and 2.'
    - t: '`strokes.T @ ink`'
      note: 'It runs: (3, 2) and (2, 3). But then drawings meet colors, and that means nothing.'
    reply: Pen, brush and spray meet pen, brush and spray. Out comes a row for each drawing.
  - kind: number
    ask: How many drops of red does the second drawing take?
    right: 8
    reply: 2 × 0 + 3 × 2 + 1 × 2 = 8.
    slips:
    - t: 7
      note: 'That’s its black: 2 × 1 + 3 × 1 + 1 × 2. Red is the second row of `ink`.'
    - t: 2
      note: That’s the first drawing. Yours is in the second row.
  format: steps
  prompt: '`strokes` counts strokes, and `ink` says how many drops one stroke takes. You want the drops that each
    drawing takes, for each color.'
  reference_answer: '`strokes @ ink.T` lets tools meet tools. The second drawing takes 2 × 0 + 3 × 2 + 1 × 2 = 8
    of red.'
  difficulty: 4
- key: how-much-ink-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# how many strokes, rows: 2 drawings, columns: pen, brush, spray'
  - strokes = np.array([[4, 1, 0], [2, 3, 1]])
  - '# for one stroke with pen, brush, spray'
  - seconds = np.array([2, 5, 5])
  solved:
  - What does each row and each column stand for?
  - The lists that meet have to be about the same things.
  - Then multiply matching places, and add.
  parts:
  - kind: choice
    ask: Which line gives that?
    right:
    - '`strokes @ seconds`'
    wrong:
    - t: '`seconds @ strokes`'
      note: A list of 3 can’t meet columns of 2.
    - t: '`strokes.T @ seconds`'
      note: After the flip, a row has 2 numbers. `seconds` has 3.
    reply: Each drawing’s row meets the seconds, and gives one number.
  - kind: number
    ask: How long did the second drawing take?
    right: 24
    reply: 2 × 2 + 3 × 5 + 1 × 5 = 24.
    slips:
    - t: 13
      note: 'That’s the first drawing: 4 × 2 + 1 × 5 + 0 × 5.'
  format: steps
  prompt: '`strokes` counts strokes, and every stroke takes a few seconds. You want one number for each drawing:
    how long it took.'
  reference_answer: '`strokes @ seconds` gives [13, 24]: one number for each drawing.'
  difficulty: 4
  case_of: how-much-ink
- key: how-much-ink-3
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# how many strokes, rows: 2 drawings, columns: pen, brush, spray'
  - strokes = np.array([[4, 1, 0], [2, 3, 1]])
  - '# drops a stroke, rows: black, red, columns: pen, brush, spray'
  - ink = np.array([[1, 1, 2], [0, 2, 2]])
  - ''
  - '# cents for one drop: black, red'
  - price = np.array([2, 3])
  solved:
  - What does each row and each column stand for?
  - The lists that meet have to be about the same things.
  - Then multiply matching places, and add.
  parts:
  - kind: choice
    ask: Which line gives that?
    right:
    - '`strokes @ ink.T @ price`'
    wrong:
    - t: '`strokes @ ink @ price`'
      note: '(2, 3) and (2, 3): the middle numbers are 3 and 2.'
    - t: '`strokes @ price`'
      note: 'Tools would meet colors: 3 numbers and 2.'
    reply: First drops for each drawing and color, then the colors meet their prices.
  - kind: number
    ask: What does the second drawing cost?
    right: 38
    reply: 'It takes 7 black and 8 red: 7 × 2 + 8 × 3 = 38.'
    slips:
    - t: 16
      note: 'That’s the first drawing: 5 × 2 + 2 × 3.'
    - t: 15
      note: That’s how many drops it takes. Now the prices.
  format: steps
  prompt: Each drop of color has a price. You want to know what each drawing costs.
  reference_answer: '`strokes @ ink.T` gives the drops, [[5, 2], [7, 8]]. With the prices that’s 16 and 38 cents.'
  difficulty: 4
  case_of: how-much-ink
- key: one-table-two-questions
  concept: transpose
  kind: check
  dimension: application
  solved:
  - Write the flipped table down.
  - What is one row of it now?
  parts:
  - kind: number
    ask: What’s the first number in its last row?
    right: 2
    reply: 'The last row is the last day: 2 and 3.'
    slips:
    - t: 1
      note: That’s the last row before the flip.
  - kind: number
    ask: Add up its second row. What do you get?
    right: 5
    reply: 'The second day: 0 + 5.'
    slips:
    - t: 9
      note: 'That’s the second user: 1 + 5 + 3.'
  - kind: choice
    ask: What did you just add up?
    right:
    - One day, for all users
    wrong:
    - t: One user, for all days
      note: That was a row before the flip.
    - t: Everything
      note: That would be 18.
    reply: Days are rows now.
  format: steps
  prompt: 'The app keeps `table = np.array([[7, 0, 2], [1, 5, 3]])`: a row for each user, a column for each day.
    The team prints `table.T`.'
  reference_answer: 'Flipped, it’s [[7, 1], [0, 5], [2, 3]]. Its second row is the second day: 0 + 5 = 5.'
  difficulty: 3
- key: one-table-two-questions-2
  concept: transpose
  kind: check
  dimension: application
  solved:
  - Flip the table first.
  - Then read its columns.
  parts:
  - kind: number
    ask: How far across is that?
    right: 2
    reply: 'The flipped tool is [[2, 0], [5, 1]]: 2 + 0 = 2.'
    slips:
    - t: 7
      note: That’s the tool without the flip.
  - kind: number
    ask: And how far up?
    right: 6
    reply: 5 + 1 = 6.
    slips:
    - t: 1
      note: That’s the tool without the flip.
  format: steps
  prompt: A tool is `np.array([[2, 5], [0, 1]])`. Someone types `tool.T` by accident. Where does the pen tip at
    [1, 1] go now?
  reference_answer: The flipped tool sends [1, 0] to [2, 5] and [0, 1] to [0, 1]. So [1, 1] lands on [2, 6].
  difficulty: 3
  case_of: one-table-two-questions
- key: one-table-two-questions-3
  concept: transpose
  kind: check
  dimension: application
  solved:
  - Which number trades places with which?
  - Two of the four never move.
  parts:
  - kind: number
    ask: What’s its bottom left number?
    right: 7
    reply: It trades places with the 7 at the top right, and nothing may change.
    slips:
    - t: 4
      note: The 4 stays in its corner. The other one trades places with the 7.
  - kind: number
    ask: What do its columns add up to? Give the second one.
    right: 16
    reply: 7 + 9 = 16.
    slips:
    - t: 11
      note: 'That’s the first one: 4 + 7.'
  format: steps
  prompt: A square table looks the same after a flip. Its top row is [4, 7], and its bottom right number is 9.
  reference_answer: The table is [[4, 7], [7, 9]]. Its second column adds up to 16.
  difficulty: 3
  case_of: one-table-two-questions
- key: adding-two-corners
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - slide = np.array([[1, 0, 10], [0, 1, 0], [0, 0, 1]])
  - total = np.array([1, 2, 1]) + np.array([4, 0, 1])
  solved:
  - A place ends in 1, and the move is added that many times.
  - Work out the last number first.
  parts:
  - kind: number
    ask: What’s the last number of the sum, `total[2]`?
    right: 2
    reply: 1 + 1 = 2. The sum isn’t a place any more.
    slips:
    - t: 1
      note: Both corners bring a 1 along.
  - kind: number
    ask: How far across does `slide @ total` land?
    right: 25
    reply: 1 + 4 is 5, and the 10 is added twice.
    slips:
    - t: 15
      note: The last number is 2, so the move counts twice.
  - kind: number
    ask: Halve everything. How far across is the middle?
    right: 12.5
    reply: 25 / 2 = 12.5. The corners land 11 and 14 across, and that’s halfway.
    slips:
    - t: 25
      note: That’s still the sum. Halve it.
  format: steps
  prompt: To find the middle of two corners, the app adds them and lets `slide` run. It halves the sum last. `slide`
    moves 10 to the right.
  reference_answer: 'The sum ends in 2, so the move is added twice: 5 + 20 = 25. Half of it is 12.5, just between
    the two moved corners.'
  difficulty: 4
- key: adding-two-corners-2
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - slide = np.array([[1, 0, 10], [0, 1, 0], [0, 0, 1]])
  - line = np.array([4, 3, 1]) - np.array([1, 2, 1])
  solved:
  - A place ends in 1, and the move is added that many times.
  - Work out the last number first.
  parts:
  - kind: number
    ask: What’s the last number of `line`?
    right: 0
    reply: 1 − 1 = 0.
    slips:
    - t: 1
      note: Each end has a 1, and one is taken away from the other.
  - kind: number
    ask: How far across is `slide @ line`?
    right: 3
    reply: 4 − 1 = 3, and the move is added 0 times.
    slips:
    - t: 13
      note: The last number is 0, so the move is switched off.
  - kind: choice
    ask: Is that right?
    right:
    - Yes, both ends slid, so the step between them is the same
    wrong:
    - t: No, it should be 13 across
      note: The ends moved, and the gap between them didn’t.
    - t: No, a line can’t end in 0
      note: A step from one place to another does, and that’s what switches the move off.
    reply: Each end moved 10 to the right.
  format: steps
  prompt: How far does a line go across, and how far up? The app takes one end away from the other. Then the whole
    drawing slides 10 to the right.
  reference_answer: 'A step between two places ends in 0. So a slide leaves it alone: 3 across, 1 up.'
  difficulty: 4
  case_of: adding-two-corners
- key: adding-two-corners-3
  concept: the-extra-one
  kind: check
  dimension: application
  code:
  - slide = np.array([[1, 0, 10], [0, 1, 0], [0, 0, 1]])
  - zoom = np.array([[2, 0, 0], [0, 2, 0], [0, 0, 1]])
  - button = zoom @ slide
  solved:
  - The one on the right runs first.
  - 'Follow the middle: where does [0, 0] end up?'
  parts:
  - kind: number
    ask: What’s the top right number of `button`?
    right: 20
    reply: The middle slides to 10, and the zoom makes that 20.
    slips:
    - t: 10
      note: That’s for `slide @ zoom`. Here the slide runs first and gets doubled.
  - kind: number
    ask: One upright line of the page lands at 0 across. How far across was it before?
    right: -10
    reply: −10 slides to 0, and twice 0 is 0.
    slips:
    - t: -20
      note: That slides to −10, and the zoom makes it −20.
    - t: 10
      note: That slides to 20, further away. It has to come from the left.
  format: steps
  prompt: Zooming makes everything twice as big, and `slide` moves 10 to the right. The app rolls them into one
    button.
  reference_answer: '`button` is [[2, 0, 20], [0, 2, 0], [0, 0, 1]], so a spot x lands at 2x + 20. That’s 0 for
    x = −10.'
  difficulty: 4
  case_of: adding-two-corners
- key: the-missing-column
  concept: turn-in-place
  kind: check
  dimension: application
  code:
  - turn_here = np.array([
  - '    [0, -1, a],'
  - '    [1,  0, b],'
  - '    [0,  0, 1]])'
  solved:
  - One spot has to come out where it went in.
  - Send that spot through, and see what’s missing.
  parts:
  - kind: number
    ask: What is `a`?
    right: 5
    reply: 0 × 4 − 1 × 1 + a has to be 4, so a = 5.
    slips:
    - t: 4
      note: That’s the center itself. Send [4, 1] through and see what’s missing.
    - t: 3
      note: 'Mind the minus: −1 × 1 is −1. How far is it from −1 to 4?'
  - kind: number
    ask: What is `b`?
    right: -3
    reply: 1 × 4 + 0 × 1 + b has to be 1, so b = −3.
    slips:
    - t: 1
      note: That’s the center itself. Send [4, 1] through and see what’s missing.
    - t: 3
      note: 4 is already too high. You need to go down.
  format: steps
  prompt: One matrix should turn a sticker a quarter to the left **around its center, [4, 1]**. Two numbers are
    missing.
  reference_answer: '[4, 1] turns to [−1, 4]. To bring it back to [4, 1], add [5, −3].'
  difficulty: 4
- key: the-missing-column-2
  concept: turn-in-place
  kind: check
  dimension: application
  code:
  - zoom_here = np.array([
  - '    [2, 0, a],'
  - '    [0, 2, b],'
  - '    [0, 0, 1]])'
  solved:
  - One spot has to come out where it went in.
  - Send that spot through, and see what’s missing.
  parts:
  - kind: number
    ask: What is `a`?
    right: -3
    reply: 2 × 3 + a has to be 3, so a = −3.
    slips:
    - t: 3
      note: 6 is already too far. You need to go back.
  - kind: number
    ask: What is `b`?
    right: -2
    reply: 2 × 2 + b has to be 2, so b = −2.
    slips:
    - t: 2
      note: 4 is already too high. You need to go down.
  format: steps
  prompt: One matrix should make a sticker twice as big **around its center, [3, 2]**. Two numbers are missing.
  reference_answer: '[3, 2] doubles to [6, 4]. To bring it back, add [−3, −2].'
  difficulty: 4
  case_of: the-missing-column
- key: the-missing-column-3
  concept: turn-in-place
  kind: check
  dimension: application
  code:
  - mystery = np.array([
  - '    [-1,  0, 6],'
  - '    [ 0, -1, 2],'
  - '    [ 0,  0, 1]])'
  solved:
  - The spot goes in as [x, y] and comes out as [6 − x, 2 − y].
  - When are the two the same?
  parts:
  - kind: number
    ask: How far across is that?
    right: 3
    reply: 6 − 3 = 3.
    slips:
    - t: 6
      note: 'That’s where [0, 0] lands. Try it: 6 goes to 0.'
  - kind: number
    ask: And how far up?
    right: 1
    reply: 2 − 1 = 1.
    slips:
    - t: 2
      note: 'That’s where [0, 0] lands. Try it: 2 goes to 0.'
  format: steps
  prompt: This matrix turns a sticker half around. One spot of the page stays where it is, and it isn’t [0, 0].
    Which one?
  reference_answer: Across, x and 6 − x are the same at 3. Up, y and 2 − y are the same at 1.
  difficulty: 4
  case_of: the-missing-column
- key: areas-in-the-app
  concept: matrix-determinant
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 5]
    names:
    - across
    - up
    arrows:
    - at: [5, 1]
      t: '[5, 1]'
    - at: [1, 3]
      t: '[1, 3]'
    - at: [1, 3]
      from: [5, 1]
      tone: quiet
  solved:
  - Which number tells you how much areas grow?
  - Is that number asked for, or does it lead to the answer?
  parts:
  - kind: number
    ask: How big is the box?
    right: 14
    reply: 5 × 3 − 1 × 1 = 14.
    slips:
    - t: 16
      note: Take the second product away. Don’t add it.
  - kind: number
    ask: So how big is the triangle?
    right: 7
    reply: Half of 14.
    slips:
    - t: 14
      note: That’s the whole box.
  format: steps
  prompt: A triangle has its corners on [0, 0], [5, 1] and [1, 3]. It’s exactly half of the slanted box that its
    two arrows make.
  reference_answer: The box has the area 5 × 3 − 1 × 1 = 14, so the triangle has 7.
  difficulty: 3
- key: areas-in-the-app-2
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Which number tells you how much areas grow?
  - Is that number asked for, or does it lead to the answer?
  parts:
  - kind: number
    ask: How many squares did it cover before?
    right: 6
    reply: 3 × 1 − 1 × 1 = 2, so the tool doubled it. 12 / 2 = 6.
    slips:
    - t: 24
      note: That runs the tool once more. You want to go back.
    - t: 3
      note: 'The tool makes it 2 times as big: 3 × 1 − 1 × 1.'
  format: steps
  prompt: A tool with the columns [3, 1] and [1, 1] ran over a label. Now it covers 12 squares.
  reference_answer: 'The determinant is 2, so the label was half as big before: 6 squares.'
  difficulty: 3
  case_of: areas-in-the-app
- key: areas-in-the-app-3
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Which number tells you how much areas grow?
  - Is that number asked for, or does it lead to the answer?
  parts:
  - kind: number
    ask: At which k does every drawing turn into a line?
    right: 3
    reply: 2 × k − 1 × 6 is 0 at k = 3. Then [6, 3] is three times [2, 1].
    slips:
    - t: 12
      note: 'Try it: 2 × 12 − 6 = 18. You want 0.'
  - kind: number
    ask: At which k do areas get 4 times as big, front side up?
    right: 5
    reply: 2 × 5 − 6 = 4.
    slips:
    - t: 1
      note: 'That gives −4: four times as big, seen from behind.'
  format: steps
  prompt: A slider sets the number k in a tool with the columns [2, 1] and [6, k].
  reference_answer: The determinant is 2k − 6. It’s 0 at k = 3, and 4 at k = 5.
  difficulty: 3
  case_of: areas-in-the-app
- key: areas-in-the-app-4
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Which number tells you how much areas grow?
  - Is that number asked for, or does it lead to the answer?
  parts:
  - kind: number
    ask: How many squares does the label cover in the end?
    right: 24
    reply: '2 × 1 − 0 × 5 = 2, three times: 3 × 2 × 2 × 2.'
    slips:
    - t: 18
      note: 'Each run doubles what the last one left: 2 × 2 × 2 is 8.'
    - t: 6
      note: That’s after one run.
  format: steps
  prompt: A tool with the columns [2, 0] and [5, 1] runs three times in a row over a label of 3 squares.
  reference_answer: 'Each run doubles the area: 3, 6, 12, 24.'
  difficulty: 3
  case_of: areas-in-the-app
- key: never-quite-there
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - x = 0
  - 'while x != 1:'
  - '    x = x + 0.1'
  - '    draw(x)'
  solved:
  - Work out how often it should run.
  - What does a computer do to a tenth?
  parts:
  - kind: number
    ask: How many frames should it draw?
    right: 10
    reply: Ten steps of 0.1 make 1.
    slips:
    - t: 11
      note: It starts at 0 and draws after each step.
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 starts right, and the step is the one they wanted. Which line decides when it’s over?
    reply: It waits for exactly 1, and `x` comes out at 0.9999999999999999.
  - kind: fix
    ask: Fix it.
    text: 'while not {{np.isclose(x, 1)}}:'
    tiles:
    - t: x == 1
      note: That’s the same test, turned around.
    - t: x > 1
      note: It stands a tiny bit below 1 after ten steps, so an eleventh frame gets drawn.
    reply: Close to 1 now counts, so it stops after ten frames.
    typed:
    - 'while not np.isclose(1, x):'
    - 'while x < 0.95:'
    - 'while x < 0.99:'
    - 'while x < 0.999:'
    - 'while abs(x - 1) > 1e-9:'
    - 'while abs(x - 1) > 0.001:'
    - 'while round(x, 9) != 1:'
    slips:
    - t: 'while x < 1:'
      note: It stands a tiny bit below 1 after ten steps, so an eleventh frame gets drawn.
    - t: 'while x <= 1:'
      note: It stands a tiny bit below 1 after ten steps, so an eleventh frame gets drawn.
  format: steps
  prompt: This animation should stop once `x` is 1. It never stops.
  reference_answer: Ten rounded tenths miss 1 by a tiny bit. Ask whether `x` is close to 1.
  difficulty: 4
- key: never-quite-there-2
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - x = 0
  - 'while x != 1:'
  - '    x = x + step'
  - '    draw(x)'
  solved:
  - Count the steps from 0 to 1.
  - Which numbers does a computer round?
  parts:
  - kind: number
    ask: With `step = 0.25`, how many frames does it draw?
    right: 4
    reply: 0.25, 0.5, 0.75, 1. Quarters are exact, so it lands on 1 and stops.
    slips:
    - t: 3
      note: It draws the frame at 1 too, and stops after that.
    - t: 5
      note: It adds the step before it draws, so there’s no frame at 0.
  - kind: choice
    ask: With which step does it run forever?
    right:
    - '0.1'
    wrong:
    - t: '0.5'
      note: Halves are exact. It stops after 2 frames.
    - t: '1'
      note: It lands on 1 straight away.
    reply: A tenth is rounded, so ten of them end just beside 1.
  format: steps
  prompt: This loop draws one frame for each step. Somebody still has to choose `step`.
  reference_answer: Quarters and halves are exact in a computer. A tenth is rounded, so the sum passes 1 without
    ever being equal to it.
  difficulty: 4
  case_of: never-quite-there
- key: never-quite-there-3
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Work out the determinant.
  - Is the drawing gone, or only very small?
  parts:
  - kind: number
    ask: What is the determinant?
    right: 0.0001
    reply: 0.01 × 0.01 = 0.0001.
    slips:
    - t: 0.01
      note: That’s how much narrower things get. Areas shrink in both directions.
  - kind: choice
    ask: Does the tool squash everything flat?
    right:
    - No, it only makes everything very small
    wrong:
    - t: Yes, the number is nearly 0
      note: Small areas give a small number too. Look at the columns.
    reply: The two columns still point in two different directions.
  - kind: number
    ask: How many times as wide does the undo make a drawing?
    right: 100
    reply: 0.01 × 100 = 1.
    slips:
    - t: 10000
      note: That’s for the area. Only the width is asked for.
    - t: 0.01
      note: That’s the tool again. The undo makes things bigger.
  format: steps
  prompt: The app hides the undo button when `abs(det) < 0.001`. A tool has the columns [0.01, 0] and [0, 0.01],
    and its undo button is gone.
  reference_answer: 0.0001 is a tiny area, but not a flat one. The undo makes everything 100 times as wide and as
    high. A fixed limit can be fooled by small drawings.
  difficulty: 4
  case_of: never-quite-there
- key: what-the-undo-knows
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - An undo sends every landing spot back to where it came from.
  - Can you build the spot you’re asked about from spots you know?
  parts:
  - kind: number
    ask: How far across is that?
    right: 4
    reply: '[2, 6] is [0, 4] + [2, 2], so it came from [3, 1] + [1, 1].'
    slips:
    - t: 2
      note: That’s where you start. Which two known spots add up to [2, 6]?
  - kind: number
    ask: And how far up?
    right: 2
    reply: 1 + 1 = 2.
    slips:
    - t: 6
      note: That’s where you start. Which two known spots add up to [2, 6]?
  format: steps
  prompt: Nobody knows the numbers of a tool. It sent [3, 1] to [0, 4], and [1, 1] to [2, 2]. Its undo works. Where
    does the undo send [2, 6]?
  reference_answer: '[2, 6] = [0, 4] + [2, 2]. The undo sends it to [3, 1] + [1, 1] = [4, 2].'
  difficulty: 4
- key: what-the-undo-knows-2
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - '[2, 3] and which step make [5, 1]?'
  - What does the tool do to that step?
  parts:
  - kind: number
    ask: How far across does it send [3, −2]?
    right: 0
    reply: '[2, 3] + [3, −2] is [5, 1]. The step changed nothing, so it landed on [0, 0].'
    slips:
    - t: 4
      note: That’s where the two dots landed. [3, −2] is the step between them.
    - t: 3
      note: That’s where it starts. Compare the two dots.
  - kind: choice
    ask: The drawing has a dot on [4, 4] now. Where was it before?
    right:
    - Nobody can say
    wrong:
    - t: On [2, 3]
      note: It could just as well have been on [5, 1].
    - t: Halfway between them
      note: That’s one more place that lands there. There’s no reason to pick it.
    reply: On [2, 3], on [5, 1], or anywhere on the line through them.
  format: steps
  prompt: Nobody knows the numbers of a tool. It sent [2, 3] to [4, 4], and [5, 1] to [4, 4] as well.
  reference_answer: The step [3, −2] lands on [0, 0], so adding it changes nothing. A whole line of dots lands on
    [4, 4], and there’s no undo.
  difficulty: 4
  case_of: what-the-undo-knows
- key: what-the-undo-knows-3
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - What does the undo do to areas?
  - The tool does the opposite.
  parts:
  - kind: number
    ask: What is the determinant of the undo?
    right: 0.5
    reply: 0.5 × 1 − 0 × 3 = 0.5.
    slips:
    - t: 3.5
      note: 'Take the products away: 0.5 × 1 − 0 × 3.'
    - t: 2
      note: That’s the tool. The undo goes the other way.
  - kind: number
    ask: How many squares does the label cover after the tool ran?
    right: 16
    reply: The undo halves areas, so the tool doubles them.
    slips:
    - t: 4
      note: That’s what the undo would leave.
  format: steps
  prompt: Only the undo of a tool is written down. Its columns are [0.5, 0] and [3, 1]. A label covers 8 squares.
    The artist runs the tool on it, not the undo.
  reference_answer: 'The undo halves areas: its determinant is 0.5. So the tool doubles them, and 8 squares become
    16.'
  difficulty: 4
  case_of: what-the-undo-knows
- key: rewind-the-pen
  concept: undo-in-reverse
  kind: check
  dimension: application
  solved:
  - What happened last?
  - Take that back first, and keep the numbers.
  - Then the step before it.
  parts:
  - kind: number
    ask: How far across is that?
    right: 2
    reply: 'Move back: −2. Mirror: 2.'
    slips:
    - t: -4
      note: That mirrors first. The move came last, so take it back first.
    - t: -2
      note: That’s after moving back. The mirror still has to go.
  - kind: number
    ask: And how far up?
    right: 4
    reply: Neither step touched the height.
    slips:
    - t: -4
      note: A left to right mirror leaves the height alone.
  format: steps
  prompt: The pen was mirrored left to right, and then it moved 3 to the right. It’s at [1, 4] now. Where did it
    start?
  reference_answer: '[1, 4] moves back to [−2, 4], and the mirror sends it to [2, 4].'
  difficulty: 3
- key: rewind-the-pen-2
  concept: undo-in-reverse
  kind: check
  dimension: application
  solved:
  - What happened last?
  - Take that back first, and keep the numbers.
  - Then the step before it.
  parts:
  - kind: number
    ask: How far across is that?
    right: 2
    reply: Halved it’s [−3, 2]. A quarter to the right makes that [2, 3].
    slips:
    - t: -2
      note: That turns it left once more. Going back means turning right.
    - t: 4
      note: That turns it back. The doubling still has to go.
  - kind: number
    ask: And how far up?
    right: 3
    reply: What was 3 to the left is 3 up again.
    slips:
    - t: -3
      note: That turns it left once more. Going back means turning right.
    - t: 6
      note: That turns it back. The doubling still has to go.
  format: steps
  prompt: The pen turned a quarter to the left, and then everything was doubled. It’s at [−6, 4] now. Where did
    it start?
  reference_answer: 'Halve it: [−3, 2]. Turn it a quarter to the right: [2, 3].'
  difficulty: 3
  case_of: rewind-the-pen
- key: rewind-the-pen-3
  concept: undo-in-reverse
  kind: check
  dimension: application
  solved:
  - Undo takes back the newest step.
  - Which steps are left?
  parts:
  - kind: number
    ask: How far across is that?
    right: -1
    reply: 'Only the turn is left: [2, 1] goes to [−1, 2].'
    slips:
    - t: 2
      note: Two steps were taken back, not all three.
    - t: -2
      note: The doubling was the first to go.
  - kind: number
    ask: And how far up?
    right: 2
    reply: '[2, 1] turned a quarter to the left is [−1, 2].'
    slips:
    - t: 7
      note: The move was taken back as well.
    - t: 1
      note: Two steps were taken back, not all three.
  format: steps
  prompt: The pen started at [2, 1]. An artist pressed “turn a quarter left”, “move 5 up” and “double everything”.
    Then they pressed Undo twice. Where is the pen now?
  reference_answer: Undo takes back the doubling, then the move. The turn is left, so the pen is at [−1, 2].
  difficulty: 3
  case_of: rewind-the-pen
- key: letters-to-the-studio
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - history  turn, grow, new tool
  - tools    determinants 1, 4, -1
  - title    reads backward
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - The new tool is a mirror
    wrong:
    - t: The turn went too far
      note: A turn never makes writing read backward.
    - t: It got too big to read
      note: Big writing still reads forward.
    reply: It turns the poster over, and the writing with it.
  - kind: line
    ask: Tap the line that backs you up.
    right: 2
    miss: Line 3 is the complaint again. Line 1 only gives names. Which line shows what the tools do?
    reply: Below 0 means flipped over, and only the new tool is below 0.
    isLog: true
  - kind: number
    ask: How many times as big is the poster now?
    right: 4
    reply: 1 × 4 × 1. The minus only says which side shows.
    slips:
    - t: -4
      note: The size can’t be below 0. The minus only says which side shows.
  format: steps
  prompt: 'An artist writes: “I only turned my poster, made it bigger and used your new tool. Now the title reads
    backward!”'
  reference_answer: The new tool has the determinant −1. It mirrors the poster and keeps the size.
  difficulty: 4
- key: letters-to-the-studio-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - steps    turn, squeeze, grow
  - squeeze  columns [2, 1] and [4, 2]
  - undo     pressed 3 times
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - Squeeze made it flat, for good
    wrong:
    - t: The steps were undone in the wrong order
      note: Undo always starts with the newest.
    - t: One undo is missing
      note: There were three steps, and three undos.
    reply: Its two columns lie on one line.
  - kind: line
    ask: Tap the line that backs you up.
    right: 2
    miss: 'Lines 1 and 3 fit together: three steps, three undos. Which line shows a step with no way back?'
    reply: '[4, 2] is twice [2, 1], so everything lands on one line.'
    isLog: true
  - kind: number
    ask: What is the determinant of squeeze?
    right: 0
    reply: 2 × 2 − 1 × 4 = 0.
    slips:
    - t: 8
      note: Take the second product away. Don’t add it.
  format: steps
  prompt: 'An artist writes: “I pressed Undo for every step. My drawing isn’t back. It’s a line!”'
  reference_answer: Squeeze has the determinant 0. After it, nobody can tell where a point came from.
  difficulty: 4
  case_of: letters-to-the-studio
- key: letters-to-the-studio-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - flower   center at [5, 1]
  - zoom in  [[2, 0, -5], [0, 2, -1], [0, 0, 1]]
  - zoom out [[0.5, 0, 0], [0, 0.5, 0], [0, 0, 1]]
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - Zoom out shrinks toward [0, 0]
    wrong:
    - t: Zoom in grows from the wrong spot
      note: 'Send [5, 1] through it: 10 − 5 = 5 and 2 − 1 = 1. It stays put.'
    - t: Zoom out shrinks too much
      note: Half is right after twice as big.
    reply: It should shrink toward the flower.
  - kind: line
    ask: Tap the line that backs you up.
    right: 3
    miss: Send [5, 1] through both. The first one leaves it in place.
    reply: Its third column moves nothing, so [5, 1] doesn’t stay.
    isLog: true
  - kind: number
    ask: How far across does the center end up?
    right: 2.5
    reply: Zoom in leaves it at 5. Zoom out halves that.
    slips:
    - t: 5
      note: That’s where it should be. Send it through zoom out as well.
  format: steps
  prompt: 'An artist writes: “I zoom in on the spot, then zoom out on the spot. My flower should be back at [5,
    1], and it isn’t!”'
  reference_answer: Zoom in keeps [5, 1] in place. Zoom out halves everything toward [0, 0], so the center lands
    on [2.5, 0.5].
  difficulty: 4
  case_of: letters-to-the-studio
- key: unit-recall-1
  concept: matrix-transformations
  kind: end_check
  stage: recall
  dimension: application
  groups:
    The columns:
    - Where does [0, 1] go?
    The determinant:
    - How much ink does the drawing need now?
    - Can the tool be undone?
    The shape:
    - Can it take points with three numbers?
  replies:
  - piece: Can the tool be undone?
    note: Only flat is lost for good, and flat means that the determinant is 0.
  format: sort
  prompt: You get a tool as a table of numbers. Where do you look for each answer?
  reference_answer: Columns are landing spots, the determinant is about area, and the shape says what fits.
  difficulty: 2
- key: unit-apply-1
  concept: matrix-multiplication
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: '`grow` makes everything 3 times as big. `slide` moves 2 to the right. After `slide @ grow` a point is
    11 across. How far across was it before?'
  reference_answer: 'Take the slide back first: 9. Then a third of it: 3.'
  difficulty: 2
- key: unit-distinguish-1
  concept: matrix-determinant
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Flat:
    - '0'
    A quarter as big:
    - '0.5'
    Just as big, front side up:
    - −1
  format: sort
  prompt: Three tools, three determinants. Each tool runs **twice**. What does the drawing look like then?
  reference_answer: 'Two runs multiply: 0 × 0 = 0, 0.5 × 0.5 = 0.25 and −1 × −1 = 1.'
  difficulty: 2
- key: unit-transfer-1
  concept: the-extra-one
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Then each point goes through one machine
    correct: true
  - text: The result gets more exact
    note: It’s the same result.
  - text: Machines only work in threes
    note: Any number of them can run in a row.
  format: choice
  prompt: A game has 10,000 points. Each gets turned, doubled and moved. Why multiply the three machines together
    first?
  reference_answer: One product, made once, does the work of three for every point.
  difficulty: 3
- key: unit-connect-1
  concept: inverse-matrices
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: Different points land on one spot
    correct: true
  - text: 0 can’t be typed into NumPy
    note: It can. `inv` stops because there’s no answer.
  - text: The picture gets too large
    note: It loses its area. It doesn’t gain any.
  format: choice
  prompt: Why does a determinant of 0 mean that there’s no undo?
  reference_answer: Nobody can tell which of the points a spot came from.
  difficulty: 3
- key: above-two
  concept: matrix-transformations
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: A tool’s columns are [1, 3] and [2, −1]. How many of the dots [1, 0], [0, 1], [1, 1] and [2, 2] land **more
    than 2 up**?
  reference_answer: They land 3, −1, 2 and 4 up. Only the first and the last are above 2.
  difficulty: 2
- key: highest-corner
  concept: matrix-transformations
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: A square stamp has its corners on [0, 0], [1, 0], [1, 1] and [0, 1]. The tool’s columns are [3, 1] and
    [−1, 2]. How far **up** is the highest corner of the new shape?
  reference_answer: The corners land on [0, 0], [3, 1], [2, 3] and [−1, 2].
  difficulty: 2
- key: same-tool-again
  concept: matrix-transformations
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: '`np.array([[0, 2], [1, 0]])` runs over the pen at [3, 5], and then once more. How far **across** is the
    pen in the end?'
  reference_answer: First it lands on [10, 3], and then on [6, 10].
  difficulty: 2
- key: add-them-up
  concept: matrix-multiplication
  kind: end_check
  stage: apply
  dimension: application
  answer: 8
  tolerance: 0
  format: numeric
  prompt: Work out `np.array([[2, 0], [0, 3]]) @ np.array([[1, 0], [1, 1]])` on paper. What do its four numbers
    add up to?
  reference_answer: The product is [[2, 0], [3, 3]]. The other order would add up to 7.
  difficulty: 2
- key: three-in-a-chain
  concept: matrix-multiplication
  kind: end_check
  stage: apply
  dimension: application
  answer: 1.5
  tolerance: 0
  format: numeric
  prompt: '`half` makes everything half as big, and `tall` makes it 6 times as high. A line is 1 high. How high
    is it after `tall @ half @ half`?'
  reference_answer: Half of a half is 0.25, and 6 × 0.25 = 1.5.
  difficulty: 2
- key: times-itself
  concept: matrix-multiplication
  kind: end_check
  stage: apply
  dimension: application
  answer: 7
  tolerance: 0
  format: numeric
  prompt: What is the **top left** number of `np.array([[1, 2], [3, 1]]) @ np.array([[1, 2], [3, 1]])`?
  reference_answer: 1 × 1 + 2 × 3 = 7.
  difficulty: 2
- key: five-runs
  concept: the-extra-one
  kind: end_check
  stage: apply
  dimension: application
  answer: 23
  tolerance: 0
  format: numeric
  prompt: '`np.array([[1, 0, 4], [0, 1, -2], [0, 0, 1]])` runs 5 times over the corner [3, 3]. How far **across**
    does it end up?'
  reference_answer: 'Each run adds 4: 3 + 20 = 23.'
  difficulty: 2
- key: corner-to-the-start
  concept: the-extra-one
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: One matrix turns a page half around, and then moves it so that its corner [6, 4] ends on [0, 0]. What
    is the matrix’s **top right** number?
  reference_answer: Half around sends [6, 4] to [−6, −4]. The move has to add [6, 4].
  difficulty: 2
- key: stays-put
  concept: the-extra-one
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: '`np.array([[3, 0, -4], [0, 3, 0], [0, 0, 1]])` stretches a drawing. One spot on the floor, at 0 up, stays
    where it is. How far **across** is it?'
  reference_answer: 3 × 2 − 4 = 2. Every other spot on the floor moves.
  difficulty: 2
- key: find-the-width
  concept: matrix-determinant
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: A tool has the columns [k, 0] and [5, 4], and k is above 0. A label of 3 squares covers 24 afterward.
    What is k?
  reference_answer: Areas grew 8 times, and the determinant is k × 4. So k = 2.
  difficulty: 2
- key: ink-to-spare
  concept: matrix-determinant
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: A tool with the columns [2, 1] and [−1, 2] runs over a square stamp. After that it covers 45 squares.
    How long was one **side** of the stamp?
  reference_answer: 'The determinant is 2 × 2 − 1 × −1 = 5, so the stamp covered 9 squares: 3 by 3.'
  difficulty: 2
- key: out-and-in-again
  concept: matrix-determinant
  kind: end_check
  stage: apply
  dimension: application
  answer: 90
  tolerance: 0
  format: numeric
  prompt: Tool A has the determinant 3, tool B has −2. A sticker of 5 squares goes through A, then B, then A. How
    many squares does it cover?
  reference_answer: 5 × 3 × 2 × 3 = 90. The minus only turns it over.
  difficulty: 2
- key: its-own-undo
  concept: inverse-matrices
  kind: end_check
  stage: apply
  dimension: application
  answer: 0.5
  tolerance: 0
  format: numeric
  prompt: Run a tool twice, and nothing has changed. Its first column is [0, 2]. What is its **top right** number?
  reference_answer: '[1, 0] goes to [0, 2], and has to come back to [1, 0]. So [0, 2] lands on [1, 0], and [0, 1]
    on [0.5, 0].'
  difficulty: 2
- key: from-two-dots-back
  concept: inverse-matrices
  kind: end_check
  stage: apply
  dimension: application
  answer: 15
  tolerance: 0
  format: numeric
  prompt: The undo of a tool sends [6, 0] to [2, 0], and [0, 5] to [0, 1]. How many times as big does the **tool**
    make every area?
  reference_answer: 'The undo makes things a third as wide and a fifth as high. So the tool makes them 3 times as
    wide and 5 times as high: 3 × 5 = 15.'
  difficulty: 2
- key: more-undos-than-runs
  concept: inverse-matrices
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A tool makes everything 3 times as wide. The pen is at [36, 2]. The tool runs twice, and then its undo
    runs 4 times. How far **across** is the pen?
  reference_answer: 'Two undos take back the two runs. The other two make it a third as far, twice: 36, 12, 4.'
  difficulty: 2
---
## Checkpoint {#checkpoint}
<!-- locator: Idea 1 -->
<!-- concept: matrix-transformations -->
<!-- short -->

A drawing app calls its machines **tools**. The questions are new, and everything you need is in this unit.

Keep paper and a pencil ready: you’ll work out many answers yourself.

<!-- task: a-stamp-with-three-dots -->

<!-- task: one-table-two-questions -->

<!-- task: which-came-first -->

<!-- task: the-secret-tool -->

<!-- task: two-tools-one-button -->

<!-- task: areas-in-the-app -->

<!-- task: how-much-ink -->

<!-- task: adding-two-corners -->

<!-- task: never-quite-there -->

<!-- task: what-the-undo-knows -->

<!-- task: the-missing-column -->

<!-- task: rewind-the-pen -->

<!-- task: letters-to-the-studio -->

### Unit done
You can read a matrix, run several in the right order, measure what they do to a picture, and take them back when it’s possible.

Next unit: two very different viewers get **exactly the same score**. What did the machine throw away?

## The unit on one page {#full-checkpoint}
<!-- locator: Full text -->

- **Columns are landing spots.** The first column is where [1, 0] goes, the second is where [0, 1] goes. NumPy is typed row by row, so read down.
- **[0, 0] stays, and straight lines stay straight.** Whatever breaks that isn’t one matrix.
- **The machine next to the point runs first.** Most pairs can’t trade places.
- **`.T` trades rows and columns.** Shapes fit when the two middle numbers match, and they have to mean the same thing.
- **An extra 1 lets a matrix move things.** To turn on the spot: to the middle, turn, back.
- **The determinant, a × d − b × c, multiplies every area.** 0 is flat, a minus is flipped. For decimals, ask `np.isclose(det, 0)`.
- **A machine can be undone unless it’s flat.** Take back the last step first.
