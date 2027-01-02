---
slug: flip-the-table
title: Who rated what?
objectives:
- Flip a table so its rows become columns
- Say where a number goes, and what its new row means
- Tell a flip from a refill
concepts:
- transpose
retired:
- back-to-one-score
- will-it-run
- one-of-twelve
- the-shapes-clash
- a-row-for-each-film
- shapes-recall-1
- shapes-apply-1
- shapes-distinguish-1
- shapes-transfer-1
- shapes-connect-1
exercises:
- key: back-to-chains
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
    - '[−1, 6]'
    wrong:
    - t: '[−2, 3]'
      note: That runs `tall` first. `turn` stands next to the arrow.
    - t: '[−1, 3]'
      note: That’s only half of the way. `tall` still has to run.
    reply: '`turn` runs first: [−1, 3]. Then `tall`: [−1, 6].'
  format: steps
  prompt: '`turn` turns a quarter to the left. `tall` doubles the height. Where does `tall @ turn @ [3, 1]` land?'
  reference_answer: '`turn` runs first: [−1, 3]. Then `tall`: [−1, 6].'
  difficulty: 2
- key: back-to-chains-2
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
    - '[−3, 1]'
    wrong:
    - t: '[−1, 1]'
      note: That runs `mirror` first. `lean` stands next to the arrow.
    - t: '[3, 1]'
      note: That’s only half of the way. `mirror` still has to run.
    reply: '`lean` runs first: [3, 1]. Then `mirror`: [−3, 1].'
  format: steps
  prompt: '`lean` leans to the right, so [0, 1] lands on [1, 1]. `mirror` mirrors left to right. Where does `mirror
    @ lean @ [2, 1]` land?'
  reference_answer: '`lean` runs first: [3, 1]. Then `mirror`: [−3, 1].'
  difficulty: 2
  case_of: back-to-chains
- key: back-to-swapping
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Follow [1, 0] both ways.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Follow [1, 0] to see it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Where does [1, 0] end up when the stretch comes first?
    right:
    - '[0, 1]'
    wrong:
    - t: '[0, 2]'
      note: That’s when the turn comes first.
    - t: '[1, 0]'
      note: The turn moves it, whatever comes first.
    reply: Up doesn’t matter to [1, 0] yet, so it only turns. The other way it ends on [0, 2].
  format: steps
  prompt: '**Claim:** a quarter turn to the left can swap places with doubling the height.'
  reference_answer: 'Stretch first: [0, 1]. Turn first: [0, 2]. They can’t swap.'
  difficulty: 2
- key: back-to-swapping-2
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Follow [1, 0] both ways.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Both only touch across.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Where does [1, 0] end up, in both orders?
    right:
    - '[−2, 0]'
    wrong:
    - t: '[2, 0]'
      note: The mirror runs in both orders.
    - t: '[−1, 0]'
      note: The stretch runs in both orders.
    reply: Doubled and turned around, or turned around and doubled.
  format: steps
  prompt: '**Claim:** mirroring left to right can swap places with doubling the width.'
  reference_answer: 'Both only touch across: times 2 and times −1, in any order.'
  difficulty: 2
  case_of: back-to-swapping
- key: where-did-it-go
  concept: transpose
  kind: check
  dimension: application
  confidence: true
  solved:
  - Row and column trade places.
  - The number itself doesn’t change.
  - Rows and columns are counted from 0.
  parts:
  - kind: choice
    ask: Where is the 9 now?
    right:
    - Row 0, column 4
    wrong:
    - t: Row 4, column 0
      note: That’s where it was. Row and column trade places.
    - t: Row 0, column 0
      note: The old row number becomes the new column number.
    reply: The 9 moves from row 4, column 0 to row 0, column 4.
  - kind: choice
    ask: What does `ratings.T.shape` say?
    right:
    - (3, 5)
    wrong:
    - t: (5, 3)
      note: That’s the shape before the flip.
    - t: (15, 1)
      note: Flipping keeps a table. It doesn’t line all the numbers up.
    reply: Rows and columns traded places, so the two sizes did too.
  format: steps
  prompt: '`ratings` has 5 rows and 3 columns. The number at row 4, column 0 is 9. Where is it in `ratings.T`?'
  reference_answer: The 9 moves from row 4, column 0 to row 0, column 4.
  difficulty: 2
- key: where-did-it-go-2
  concept: transpose
  kind: check
  dimension: application
  confidence: true
  solved:
  - Row and column trade places.
  - The number itself doesn’t change.
  - Rows and columns are counted from 0.
  parts:
  - kind: choice
    ask: Where is the 7 now?
    right:
    - Row 5, column 1
    wrong:
    - t: Row 1, column 5
      note: That’s where it was. Row and column trade places.
    - t: Row 5, column 5
      note: The old row number becomes the new column number.
    reply: The 7 moves from row 1, column 5 to row 5, column 1.
  - kind: choice
    ask: What does `sales.T.shape` say?
    right:
    - (6, 2)
    wrong:
    - t: (2, 6)
      note: That’s the shape before the flip.
    - t: (12, 1)
      note: Flipping keeps a table. It doesn’t line all the numbers up.
    reply: Rows and columns traded places, so the two sizes did too.
  format: steps
  prompt: '`sales` has 2 rows and 6 columns. The number at row 1, column 5 is 7. Where is it in `sales.T`?'
  reference_answer: The 7 moves from row 1, column 5 to row 5, column 1.
  difficulty: 2
  case_of: where-did-it-go
- key: where-did-it-go-3
  concept: transpose
  kind: check
  dimension: application
  confidence: true
  solved:
  - Row and column trade places.
  - The number itself doesn’t change.
  - Rows and columns are counted from 0.
  parts:
  - kind: choice
    ask: Where is the 6 now?
    right:
    - Row 3, column 12
    wrong:
    - t: Row 12, column 3
      note: That’s where it was. Row and column trade places.
    - t: Row 3, column 3
      note: The old row number becomes the new column number.
    reply: The 6 moves from row 12, column 3 to row 3, column 12.
  - kind: choice
    ask: What does `grades.T.shape` say?
    right:
    - (4, 30)
    wrong:
    - t: (30, 4)
      note: That’s the shape before the flip.
    - t: (120, 1)
      note: Flipping keeps a table. It doesn’t line all the numbers up.
    reply: Rows and columns traded places, so the two sizes did too.
  format: steps
  prompt: '`grades` has 30 rows and 4 columns. The number at row 12, column 3 is 6. Where is it in `grades.T`?'
  reference_answer: The 6 moves from row 12, column 3 to row 3, column 12.
  difficulty: 2
  case_of: where-did-it-go
- key: where-did-it-go-4
  concept: transpose
  kind: check
  dimension: application
  confidence: true
  solved:
  - Row and column trade places.
  - The number itself doesn’t change.
  - Rows and columns are counted from 0.
  parts:
  - kind: choice
    ask: Where is the 8 now?
    right:
    - Row 1, column 0
    wrong:
    - t: Row 0, column 1
      note: That’s where it was. Row and column trade places.
    - t: Row 1, column 1
      note: The old row number becomes the new column number.
    reply: The 8 moves from row 0, column 1 to row 1, column 0.
  - kind: choice
    ask: What does `steps.T.shape` say?
    right:
    - (2, 7)
    wrong:
    - t: (7, 2)
      note: That’s the shape before the flip.
    - t: (14, 1)
      note: Flipping keeps a table. It doesn’t line all the numbers up.
    reply: Rows and columns traded places, so the two sizes did too.
  format: steps
  prompt: '`steps` has 7 rows and 2 columns. The number at row 0, column 1 is 8. Where is it in `steps.T`?'
  reference_answer: The 8 moves from row 0, column 1 to row 1, column 0.
  difficulty: 2
  case_of: where-did-it-go
- key: what-a-flip-does
  concept: transpose
  kind: check
  dimension: application
  solved:
  - 'Try a tiny table: [[1, 2], [3, 4]].'
  - Flip it on paper.
  - One table that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever its shape.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Row and column trade places twice
    wrong:
    - t: Most tables look the same flipped
      note: Few do. Try [[1, 2], [3, 4]].
    - t: Flipping changes nothing
      note: One flip does. The second one takes it back.
    reply: Row 2, column 5 becomes row 5, column 2, and then row 2, column 5 again.
  format: steps
  prompt: '**Claim:** flip a table twice, and you have the first table back.'
  reference_answer: Each number goes from row r, column c to row c, column r, and then back.
  difficulty: 2
- key: what-a-flip-does-2
  concept: transpose
  kind: check
  dimension: application
  solved:
  - 'Try a tiny table: [[1, 2], [3, 4]].'
  - Flip it on paper.
  - One table that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The shape stays. The numbers may not.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which table breaks it?
    right:
    - '[[1, 2], [3, 4]]'
    wrong:
    - t: '[[7, 0], [0, 7]]'
      note: The two zeros trade places, and nobody can tell.
    - t: '[[1, 5], [5, 2]]'
      note: The two fives trade places, and nobody can tell.
    reply: The 2 and the 3 trade places.
  format: steps
  prompt: '**Claim:** a table with as many rows as columns looks the same after a flip.'
  reference_answer: It only looks the same if the numbers across the diagonal match.
  difficulty: 2
  case_of: what-a-flip-does
- key: what-a-flip-does-3
  concept: transpose
  kind: check
  dimension: application
  solved:
  - 'Try a tiny table: [[1, 2], [3, 4]].'
  - Flip it on paper.
  - One table that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It happens to work for turns.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which machine breaks it?
    right:
    - '[[2, 0], [0, 1]], the wide one'
    wrong:
    - t: '[[0, −1], [1, 0]], the turn'
      note: Flipped, it turns right. That does undo a turn to the left.
    - t: '[[1, 0], [0, 1]], doing nothing'
      note: Flipped, it still does nothing, and there’s nothing to undo.
    reply: Flipped, it’s the same machine. Running it again gives four times the width.
  format: steps
  prompt: '**Claim:** flipping a machine’s table gives a machine that undoes it.'
  reference_answer: A flip only trades rows and columns. Undoing a stretch takes a shrink.
  difficulty: 2
  case_of: what-a-flip-does
- key: what-a-flip-does-4
  concept: transpose
  kind: check
  dimension: application
  solved:
  - 'Try a tiny table: [[1, 2], [3, 4]].'
  - Flip it on paper.
  - One table that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: It moves them and changes none.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Each number just gets a new address
    wrong:
    - t: The shape stays the same
      note: 'It doesn’t: 3 rows and 4 columns become 4 rows and 3 columns.'
    - t: The first row stays the first row
      note: It becomes the first column.
    reply: The same numbers, in new rows and columns.
  format: steps
  prompt: '**Claim:** a flip keeps every number in the table.'
  reference_answer: Every number moves from row r, column c to row c, column r. None is lost.
  difficulty: 2
  case_of: what-a-flip-does
- key: one-row-is-enough
  concept: transpose
  kind: check
  dimension: application
  groups:
    ratings:
    - What did Maya rate?
    - What is Leo’s highest rating?
    ratings.T:
    - Who liked June?
    - What is the average for Paris?
  replies:
  - piece: Who liked June?
    note: June is a column in `ratings`. After the flip, it’s a row.
  - piece: What is Leo’s highest rating?
    note: Leo has a row of his own already.
  format: sort
  prompt: '`ratings` has a row for each person and a column for each film. Which table answers each question from
    a single **row**?'
  reference_answer: Ask what you want one row for. One row for each person is `ratings`. One row for each film is
    `ratings.T`.
  difficulty: 2
- key: one-row-is-enough-2
  concept: transpose
  kind: check
  dimension: application
  groups:
    hours:
    - Who studied most on Monday?
    - How many hours in all on Friday?
    hours.T:
    - Which was Ana’s best day?
    - How long did Ben study this week?
  replies:
  - piece: Which was Ana’s best day?
    note: Ana is a column in `hours`. After the flip, she has a row.
  format: sort
  prompt: '`hours` has a row for each day and a column for each student. Which table answers each question from
    a single **row**?'
  reference_answer: A question about one day reads a row of `hours`. A question about one student reads a row of
    `hours.T`.
  difficulty: 2
  case_of: one-row-is-enough
- key: one-row-is-enough-3
  concept: transpose
  kind: check
  dimension: application
  groups:
    stock:
    - What does the airport shop have?
    - Is the city shop out of anything?
    stock.T:
    - Which shops have umbrellas?
    - How many mugs are there in all?
  replies:
  - piece: How many mugs are there in all?
    note: Mugs are a column in `stock`. After the flip, they’re a row.
  format: sort
  prompt: '`stock` has a row for each shop and a column for each product. Which table answers each question from
    a single **row**?'
  reference_answer: One shop is a row of `stock`. One product is a row of `stock.T`.
  difficulty: 2
  case_of: one-row-is-enough
- key: whose-row-is-it
  concept: transpose
  kind: check
  dimension: application
  code:
  - 'ratings = np.array([[5, 1, 4, 2],   # maya'
  - '                    [1, 5, 2, 4],   # leo'
  - '                    [3, 4, 0, 5]])  # tess'
  - june = ratings[1]
  - 'print(june)                       # [1 5 2 4]'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The table is right. June got three ratings, and this prints four numbers.
    reply: Line 4 takes row 1, and that’s Leo.
  - kind: fix
    ask: Fix it.
    text: june = {{ratings.T}}[1]
    tiles:
    - t: ratings
      note: That’s Leo’s row again.
    - t: ratings.T.T
      note: Flipped twice, it’s the first table again.
    reply: 'In the flipped table, row 1 is June: [1, 5, 4].'
    typed:
    - june = ratings[:, 1]
    - june = np.transpose(ratings)[1]
    slips:
    - t: june = ratings.T[2]
      note: Films are counted from 0. That’s Chase.
    - t: june = ratings[1, :]
      note: That’s Leo’s row, written another way.
    - t: june = ratings[2]
      note: That’s Tess.
  - kind: choice
    ask: Why did it print four numbers?
    right:
    - It read a person where a film was asked
    wrong:
    - t: June is missing from the table
      note: June is the second column.
    - t: The numbers were refilled, not flipped
      note: Nothing gets poured into a new shape here.
    - t: The print line is in the wrong place
      note: It prints what it was given.
    - t: The table was flipped twice
      note: Count the flips again.
    reply: Rows are people here. Leo rated four films.
  format: steps
  prompt: This should print everybody’s rating of June, the second film.
  reference_answer: Rows are people. For a film, read a column, or a row of the flipped table.
  difficulty: 2
- key: whose-row-is-it-2
  concept: transpose
  kind: check
  dimension: application
  code:
  - 'ratings = np.array([[5, 1, 4, 2],   # maya'
  - '                    [1, 5, 2, 4],   # leo'
  - '                    [3, 4, 0, 5]])  # tess'
  - 'table = ratings.T                 # one row for each film'
  - 'print(len(table))                 # 4'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 5
    miss: Line 4 says what it does, and it does it. `len` counts rows. Rows of what?
    reply: Line 5 counts the rows of the flipped table, and those are films.
  - kind: fix
    ask: Fix it.
    text: print(len({{ratings}}))
    tiles:
    - t: table
      note: That counts films again.
    - t: ratings[0]
      note: 'That counts the ratings in one row: 4 films.'
    reply: 'One row for each person: 3.'
    typed:
    - print(table.shape[1])
    - print(len(table.T))
    - print(ratings.shape[0])
    - print(len(table[0]))
    slips:
    - t: print(table.shape[0])
      note: 'That’s the rows of the flipped table: 4 films.'
    - t: print(len(table) - 1)
      note: Right this time, and wrong for the next table.
  - kind: choice
    ask: Why did it say 4?
    right:
    - '`len` counts rows, and rows were films'
    wrong:
    - t: A person was counted twice
      note: There are 3 people, and nobody was counted.
    - t: The flip added a row
      note: A flip adds nothing. It trades rows and columns.
    reply: After the flip there’s one row for each film.
  format: steps
  prompt: 'This should print how many people rated: 3.'
  reference_answer: '`len(table)` counts rows. Know what a row stands for before you count.'
  difficulty: 2
  case_of: whose-row-is-it
- key: back-to-chains-3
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
    - '[6, 2]'
    wrong:
    - t: '[4, 2]'
      note: That runs `wide` first. `lean` stands next to the arrow.
    - t: '[3, 2]'
      note: That’s only half of the way. `wide` still has to run.
    reply: '`lean` runs first: [3, 2]. Then `wide`: [6, 2].'
  format: steps
  prompt: '`lean` leans to the right, so [0, 1] lands on [1, 1]. `wide` doubles the width. Where does `wide @ lean
    @ [1, 2]` land?'
  reference_answer: '`lean` runs first: [3, 2]. Then `wide`: [6, 2].'
  difficulty: 2
  case_of: back-to-chains
- key: back-to-swapping-3
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Follow [1, 1] both ways.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Each one minds its own direction.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Where does [1, 1] end up, in both orders?
    right:
    - '[2, 2]'
    wrong:
    - t: '[4, 1]'
      note: Only one of them is about across.
    - t: '[2, 1]'
      note: That’s after the width. The height still doubles.
    reply: One doubles across, the other doubles up. Neither touches the other’s number.
  format: steps
  prompt: '**Claim:** doubling the width can swap places with doubling the height.'
  reference_answer: One changes only across, the other only up, so the order doesn’t show.
  difficulty: 2
  case_of: back-to-swapping
- key: flip-or-refill
  concept: transpose
  kind: check
  dimension: analysis
  solved:
  - Pick one number and say what its row and column mean.
  - Find the same number in each answer.
  - Does everything in its new row belong together?
  parts:
  - kind: choice
    ask: Which table is right?
    right:
    - '[[7, 5, 8], [9, 6, 4]]'
    wrong:
    - t: '[[7, 9, 5], [6, 8, 4]]'
      note: That pours the numbers in row after row. The first row now mixes two tests.
    - t: '[[8, 5, 7], [4, 6, 9]]'
      note: The right numbers, with the students in backward order.
    reply: The first row is the first test, with every student in the old order.
  - kind: choice
    ask: Someone uses `grades.reshape(2, 3)`. What goes wrong?
    right:
    - One row mixes different tests
    wrong:
    - t: The shape comes out wrong
      note: (2, 3) is the right shape. That’s why nobody notices.
    - t: Some numbers get lost
      note: All of them are still there, at the wrong address.
    reply: The shape is right and the contents aren’t, and there’s no error.
  format: steps
  prompt: '`grades` has a row for each student and a column for each test: [[7, 9], [5, 6], [8, 4]]. You want a row for
    each test.'
  reference_answer: A flip moves each number to its new address. `reshape` only refills the table.
  difficulty: 3
- key: flip-or-refill-2
  concept: transpose
  kind: check
  dimension: analysis
  solved:
  - Pick one number and say what its row and column mean.
  - Find the same number in each answer.
  - Does everything in its new row belong together?
  parts:
  - kind: choice
    ask: Which table is right?
    right:
    - '[[8, 2], [3, 9], [5, 4]]'
    wrong:
    - t: '[[8, 3], [5, 2], [9, 4]]'
      note: That pours the numbers in row after row. The first row now mixes two days.
    - t: '[[2, 8], [9, 3], [4, 5]]'
      note: The right numbers, with the shops in backward order.
    reply: The first row is the first day, with every shop in the old order.
  - kind: choice
    ask: Someone uses `sales.reshape(3, 2)`. What goes wrong?
    right:
    - One row mixes different days
    wrong:
    - t: The shape comes out wrong
      note: (3, 2) is the right shape. That’s why nobody notices.
    - t: Some numbers get lost
      note: All of them are still there, at the wrong address.
    reply: The shape is right and the contents aren’t, and there’s no error.
  format: steps
  prompt: '`sales` has a row for each shop and a column for each day: [[8, 3, 5], [2, 9, 4]]. You want a row for each
    day.'
  reference_answer: A flip moves each number to its new address. `reshape` only refills the table.
  difficulty: 3
  case_of: flip-or-refill
- key: flip-or-refill-3
  concept: transpose
  kind: check
  dimension: analysis
  solved:
  - Pick one number and say what its row and column mean.
  - Find the same number in each answer.
  - Does everything in its new row belong together?
  parts:
  - kind: choice
    ask: Which table is right?
    right:
    - '[[1, 7, 3], [6, 2, 8]]'
    wrong:
    - t: '[[1, 6, 7], [2, 3, 8]]'
      note: That pours the numbers in row after row. The first row now mixes two months.
    - t: '[[3, 7, 1], [8, 2, 6]]'
      note: The right numbers, with the citys in backward order.
    reply: The first row is the first month, with every city in the old order.
  - kind: choice
    ask: Someone uses `rain.reshape(2, 3)`. What goes wrong?
    right:
    - One row mixes different months
    wrong:
    - t: The shape comes out wrong
      note: (2, 3) is the right shape. That’s why nobody notices.
    - t: Some numbers get lost
      note: All of them are still there, at the wrong address.
    reply: The shape is right and the contents aren’t, and there’s no error.
  format: steps
  prompt: '`rain` has a row for each city and a column for each month: [[1, 6], [7, 2], [3, 8]]. You want a row for each
    month.'
  reference_answer: A flip moves each number to its new address. `reshape` only refills the table.
  difficulty: 3
  case_of: flip-or-refill
- key: transpose-recall-1
  concept: transpose
  kind: end_check
  stage: recall
  dimension: application
  text: Row {{1}}, column {{3}}
  decoys:
  - '2'
  - '4'
  format: blanks
  prompt: In `ratings`, row 3 is Maya and column 1 is Heist. Where does Maya’s rating of Heist stand in `ratings.T`?
  reference_answer: The films are the rows now, and the people are the columns.
  difficulty: 2
- key: transpose-recall-2
  concept: transpose
  kind: end_check
  stage: recall
  dimension: recall
  text: ({{2}}, {{6}})
  decoys:
  - '12'
  - '3'
  format: blanks
  prompt: '`A` has 6 rows and 2 columns. What is the shape of `A.T`?'
  reference_answer: Rows and columns trade places, so (6, 2) becomes (2, 6).
  difficulty: 1
- key: transpose-apply-1
  concept: transpose
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{1}}, {{4}}]'
  decoys:
  - '2'
  - '3'
  - '5'
  format: blanks
  prompt: '`A` is [[1, 2, 3], [4, 5, 6]]. What is the first row of `A.T`?'
  reference_answer: 'The first row of the flipped table is the first column: 1, then 4.'
  difficulty: 2
- key: transpose-distinguish-1
  concept: transpose
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Trades rows and columns:
    - A.T
    - np.transpose(A)
    Pours the numbers into a new shape:
    - A.reshape(4, 3)
    - A.reshape(2, 6)
  replies:
  - piece: A.reshape(4, 3)
    note: Same shape as `A.T`, other contents.
  format: sort
  prompt: '`A` is a table with 3 rows and 4 columns. What does each line do?'
  reference_answer: Both can end up as (4, 3). Only the transpose keeps each column together.
  difficulty: 3
- key: transpose-transfer-1
  concept: transpose
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Trade its rows and columns
    correct: true
  - text: Sort its rows
    note: The rows would still be hours.
  - text: Delete the first column
    note: That loses a day.
  format: choice
  prompt: A timetable has a row for each hour and a column for each day. You want to print one line for each day.
    What do you do first?
  reference_answer: One line for each day means one row for each day.
  difficulty: 2
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: matrix-multiplication -->
<!-- short -->

<!-- task: back-to-chains -->

<!-- task: back-to-swapping -->

## Who rated what? {#flip}
<!-- locator: Idea 2 -->
<!-- concept: transpose -->
<!-- short -->

`ratings` has a row for each person and a column for each film. Leo is row 1 and Chase is column 2, counted from 0.

The film team wants a row for each **film**.

<!-- figure: 1 -->

### Flip it
Tap a number, and the lines below say where it is. Then flip the table.

<!-- figure: 2 -->

### Only the address changes
Leo’s rating of Chase was `ratings[1][2]`. In the flipped table it’s `ratings.T[2][1]`.

<!-- figure: 3 -->

<!-- task: where-did-it-go -->

<!-- task: what-a-flip-does -->

<!-- task: one-row-is-enough -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: transpose -->
<!-- short -->

<!-- task: whose-row-is-it -->

<!-- task: flip-or-refill -->

### Tell a friend
`.T` trades rows and columns. Every number keeps its value and gets a new address.

Next puzzle: three people, four films, twelve scores. Can **one line** of Python work them all out?

## Flip the table {#full-flip}
<!-- locator: Full text -->

`ratings` has a row for each person and a column for each film. That’s handy for “what did Maya rate?” and awkward for “who liked June?”.

The **transpose** trades rows and columns. The number at row r, column c moves to row c, column r. A table with 3 rows and 4 columns becomes one with 4 rows and 3 columns. No number changes, and a second flip takes you back.

In Python it’s `ratings.T`. Now `ratings.T[1]` is everything June got.

Two things it isn’t:

- **It isn’t `reshape`.** `ratings.reshape(4, 3)` has the right shape and the wrong contents. It pours the numbers in row after row, so people and films get mixed up, without any error.
- **It isn’t an undo.** For a turn, the flipped table happens to turn it back. For a stretch, the flipped table is the same stretch.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Matrix multiplication](https://textbooks.math.gatech.edu/ila/matrix-multiplication.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook. It shows why rows and columns matter as soon as you multiply.
