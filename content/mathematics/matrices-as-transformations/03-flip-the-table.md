---
slug: flip-the-table
title: Who rated what?
objectives:
- Flip a table so its rows become columns
- Tell from two shapes whether a product runs, and what comes out
- Score every person with every film in one line
concepts:
- transpose
- shapes-that-fit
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
- key: back-to-one-score
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 8
    reply: 5 + 3 = 8.
    slips:
    - t: 15
      note: Add the two products. Don’t multiply them.
  format: steps
  prompt: What is the dot product of [5, 1] and [1, 3]?
  reference_answer: 5 + 3 = 8.
  difficulty: 2
- key: back-to-one-score-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 1
    reply: 5 − 4 = 1.
    slips:
    - t: 9
      note: The second product is 4 × −1, so take 4 away.
  format: steps
  prompt: What is the dot product of [1, 4] and [5, −1]?
  reference_answer: 5 − 4 = 1.
  difficulty: 2
  case_of: back-to-one-score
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
- key: will-it-run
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
    - (3, 5)
    wrong:
    - t: (5, 3)
      note: The rows come from the first table, so 3 goes first.
    - t: (2, 2)
      note: Those are the middle numbers. They cancel out.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (3, 2), and `B` has the shape (2, 5).'
  reference_answer: '(3, 2) @ (2, 5): the middle numbers match, and (3, 5) comes out.'
  difficulty: 2
- key: will-it-run-2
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
      note: 'Look at the two middle numbers: 3 and 4.'
    reply: The middle numbers are 3 and 4. They have to be the same.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which one does run?
    right:
    - '`A.T @ B`'
    wrong:
    - t: '`B @ A`'
      note: '(4, 2) and (4, 3): the middle numbers are 2 and 4.'
    - t: '`A @ B.T`'
      note: '(4, 3) and (2, 4): the middle numbers are 3 and 2.'
    reply: '(3, 4) and (4, 2): the middle numbers are both 4.'
  format: steps
  prompt: '`A` has the shape (4, 3), and `B` has the shape (4, 2).'
  reference_answer: 3 and 4 differ, so `A @ B` stops with an error. `A.T @ B` runs.
  difficulty: 2
  case_of: will-it-run
- key: will-it-run-3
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
      note: 'Look at the two middle numbers: 6 and 6.'
    reply: The middle numbers are 6 and 6, so they fit.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: What shape comes out?
    right:
    - (2, 1)
    wrong:
    - t: (6, 6)
      note: Those are the middle numbers. They cancel out.
    - t: (1, 2)
      note: The rows come from the first table, so 2 goes first.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (2, 6), and `B` has the shape (6, 1).'
  reference_answer: '(2, 6) @ (6, 1): the middle numbers match, and (2, 1) comes out.'
  difficulty: 2
  case_of: will-it-run
- key: will-it-run-4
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
      note: 'Look at the two middle numbers: 2 and 3.'
    reply: The middle numbers are 2 and 3. They have to be the same.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which one does run?
    right:
    - '`A @ B.T`'
    wrong:
    - t: '`B @ A`'
      note: '(3, 2) and (5, 2): the middle numbers are 2 and 5.'
    - t: '`A.T @ B`'
      note: '(2, 5) and (3, 2): the middle numbers are 5 and 3.'
    reply: '(5, 2) and (2, 3): the middle numbers are both 2.'
  format: steps
  prompt: '`A` has the shape (5, 2), and `B` has the shape (3, 2).'
  reference_answer: 2 and 3 differ, so `A @ B` stops with an error. `A @ B.T` runs.
  difficulty: 2
  case_of: will-it-run
- key: one-of-twelve
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Leo and Paris
    wrong:
    - t: Tess and Chase
      note: 'Count from 0: row 1 is Leo.'
    - t: June and Tess
      note: The rows of `scores` are people, not films.
    reply: Row 1, column 3.
  - kind: number
    ask: What is the score?
    right: 17
    reply: 1 × 1 + 4 × 4 = 17.
    slips:
    - t: 8
      note: 'Multiply matching places, then add: 1 × 1 and 4 × 4.'
  format: steps
  prompt: This scores every person with every film. What is `scores[1][3]`?
  reference_answer: 'It’s Leo with Paris: 1 × 1 + 4 × 4 = 17.'
  difficulty: 2
- key: one-of-twelve-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Maya and June
    wrong:
    - t: Leo and Crash
      note: The row comes first, and row 0 is Maya.
    - t: Maya and Crash
      note: 'Count from 0: column 1 is June.'
    reply: Row 0, column 1.
  - kind: number
    ask: What is the score?
    right: 8
    reply: 5 × 1 + 1 × 3 = 8.
    slips:
    - t: 16
      note: That’s Maya with Crash, or June’s list turned around. June is [1, 3].
  format: steps
  prompt: This scores every person with every film. What is `scores[0][1]`?
  reference_answer: 'It’s Maya with June: 5 × 1 + 1 × 3 = 8.'
  difficulty: 2
  case_of: one-of-twelve
- key: one-of-twelve-3
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Tess and Chase
    wrong:
    - t: Leo and June
      note: 'Count from 0: row 2 is Tess.'
    - t: Maya and Paris
      note: Row 2 is Tess, and column 2 is Chase.
    reply: Row 2, column 2.
  - kind: number
    ask: What is the score?
    right: 18
    reply: 3 × 5 + 3 × 1 = 18.
    slips:
    - t: 12
      note: That’s Crash or June. Chase is [5, 1].
  format: steps
  prompt: This scores every person with every film. What is `scores[2][2]`?
  reference_answer: 'It’s Tess with Chase: 3 × 5 + 3 × 1 = 18.'
  difficulty: 2
  case_of: one-of-twelve
- key: one-of-twelve-4
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Leo and Crash
    wrong:
    - t: Maya and June
      note: That’s `scores[0][1]`. After the flip, the rows are films.
    - t: Leo and June
      note: Row 0 of the flipped table is Crash.
    reply: Row 0, column 1.
  - kind: number
    ask: What is the score?
    right: 7
    reply: 1 × 3 + 4 × 1 = 7.
    slips:
    - t: 8
      note: That’s Maya with June. After the flip, the rows are films.
  format: steps
  prompt: This scores every person with every film. What is `scores.T[0][1]`?
  reference_answer: 'It’s Leo with Crash: 1 × 3 + 4 × 1 = 7.'
  difficulty: 2
  case_of: one-of-twelve
- key: the-shapes-clash
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - sideways = films.reshape(2, 4)
  - 'print((tastes @ sideways)[0])     # [20  6  6 19]'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The two tables are right, and line 4 only multiplies. Which line changes `films`?
    reply: Line 3 pours the numbers into a new shape, row after row.
  - kind: fix
    ask: Fix it.
    text: sideways = films.{{T}}
    tiles:
    - t: copy()
      note: That’s the same table again, so the shapes don’t fit.
    - t: reshape(4, 2)
      note: That’s the shape it already has.
    reply: Now each column is one film, and Maya’s row says [16, 8, 26, 9].
    typed:
    - sideways = np.transpose(films)
    - sideways = films.transpose()
    slips:
    - t: sideways = films.reshape(2, 4).T
      note: That flips the mixed-up table. The films stay torn apart.
  - kind: choice
    ask: Why are the scores wrong?
    right:
    - The numbers were refilled, not flipped
    wrong:
    - t: The middle numbers of the shapes differ
      note: The shapes fit, and that’s why nobody noticed.
    - t: It read a person where a film was asked
      note: The row it reads isn’t the trouble.
    - t: The rows of the result are people
      note: Look again at what goes wrong. It isn’t which way the result lies.
    - t: The table was flipped twice
      note: Count the flips again.
    reply: '`reshape` keeps the reading order. The first column became [3, 5], and no film is [3, 5].'
  format: steps
  prompt: It ran. It’s wrong. Maya’s score for Chase should be 5 × 5 + 1 × 1 = 26, in third place.
  reference_answer: '`reshape` pours the same numbers into a new shape. Only `.T` trades rows and columns.'
  difficulty: 2
- key: the-shapes-clash-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - 'scores = tastes @ films   # ValueError: (3,2) and (4,2)'
  - print(scores.shape)
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Both tables are right: one row for each person, one row for each film. Which line joins them?'
    reply: Line 3 puts (3, 2) next to (4, 2).
  - kind: fix
    ask: Fix it.
    text: scores = tastes @ films.{{T}}
    tiles:
    - t: shape
      note: That’s only the two sizes, not the table.
    - t: size
      note: That’s one number, 8. It isn’t a table.
    reply: '(3, 2) and (2, 4) fit, and (3, 4) comes out: a score for each pair.'
    typed:
    - scores = np.dot(tastes, films.T)
    - scores = np.matmul(tastes, films.T)
    - scores = tastes.dot(films.T)
    - scores = (films @ tastes.T).T
    slips:
    - t: scores = films @ tastes
      note: (4, 2) and (3, 2) don’t fit either.
    - t: scores = films @ tastes.T
      note: 'That runs, but its shape is (4, 3): a row for each film.'
    - t: scores = tastes.T @ films
      note: '(2, 3) and (4, 2): the middle numbers are 3 and 4.'
  - kind: choice
    ask: Why did it stop?
    right:
    - The middle numbers of the shapes differ
    wrong:
    - t: The numbers were refilled, not flipped
      note: Nothing gets poured into a new shape here.
    - t: It read a person where a film was asked
      note: The row it reads isn’t the trouble.
    - t: The rows of the result are people
      note: Look again at what goes wrong. It isn’t which way the result lies.
    - t: The table was flipped twice
      note: Nothing was flipped at all. That’s the trouble.
    reply: Each row of `tastes` has 2 numbers. It needs columns of 2 to meet them, and `films` has columns of 4.
  format: steps
  prompt: One line should score all three people with all four films. It stops with an error.
  reference_answer: A row of tastes needs a column of films to meet. Flip `films`, so each film stands upright.
  difficulty: 2
  case_of: the-shapes-clash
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
    - t: The middle numbers of the shapes differ
      note: There’s no product that fails here.
    - t: The numbers were refilled, not flipped
      note: Nothing gets poured into a new shape here.
    - t: The rows of the result are people
      note: There’s no product here, only one table.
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
- key: a-row-for-each-film
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = films @ tastes.T
  - 'print(scores.shape)               # (4, 3)'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - '(4, 2) and (2, 3) fit: 4 films, 3 people'
    wrong:
    - t: It ran without an error
      note: So does `reshape`, and that mixes everything up.
    - t: '`tastes` should always be flipped'
      note: It depends on what you want one row for.
    reply: Rows come from the first table, so each row is a film.
  format: steps
  prompt: This time the goal is a row for each film, with everybody’s score in it.
  reference_answer: Rows of the result come from the first table. Here that’s films.
  difficulty: 2
- key: a-row-for-each-film-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - hours = np.array([[2, 1], [0, 3]])
  - pay = np.array([[4, 5], [6, 2], [1, 1]])
  - total = hours @ pay.T
  - 'print(total.shape)                # (2, 3)'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The tables are right and the shapes fit. What does a row of the result stand for?
    reply: Line 3 gives a row for each student.
  - kind: fix
    ask: Fix it.
    text: total = {{pay}} @ hours.T
    tiles:
    - t: hours
      note: (2, 2) and (2, 2) fit, but that scores students with students.
    - t: pay.T
      note: '(2, 3) and (2, 2): the middle numbers are 3 and 2.'
    reply: (3, 2) and (2, 2) fit, and the rows are jobs now.
    typed:
    - total = (hours @ pay.T).T
    - total = np.dot(pay, hours.T)
    - total = np.matmul(pay, hours.T)
    slips:
    - t: total = pay @ hours
      note: It runs, but each job’s row meets a subject, not a student.
    - t: total = hours @ pay
      note: '(2, 2) and (3, 2): the middle numbers are 2 and 3.'
  - kind: choice
    ask: Why isn’t it what was asked?
    right:
    - The rows come from the first table
    wrong:
    - t: The shapes don’t fit
      note: 'They do: (2, 2) and (2, 3).'
    - t: One job is missing
      note: All three are there, as columns.
    reply: That was `hours`, so each row is a student.
  format: steps
  prompt: '`hours` has a row for each of 2 students: [math, art]. `pay` has a row for each of 3 jobs: [math, art].
    The goal is a row for each job.'
  reference_answer: The first table gives the rows. For a row for each job, `pay` goes first.
  difficulty: 2
  case_of: a-row-for-each-film
- key: a-row-for-each-film-3
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - alike = films @ films.T
  - 'print(alike.shape)                # (4, 4)'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - '(4, 2) and (2, 4) fit: films with films'
    wrong:
    - t: The result is square
      note: '`films.T @ films` is square too, and it scores no films.'
    - t: It ran without an error
      note: So does `reshape`, and that mixes everything up.
    reply: Each row is a film and each column is a film.
  format: steps
  prompt: This should give every pair of films a score, to find films that are alike.
  reference_answer: Rows and columns are both films, so each number compares two of them.
  difficulty: 2
  case_of: a-row-for-each-film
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
- key: shapes-recall-1
  concept: shapes-that-fit
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Runs:
    - (2, 5)
    - (2, 1)
    Stops:
    - (4, 2)
    - (5, 4)
  replies:
  - piece: (4, 2)
    note: 'The same shape isn’t what counts: 2 columns meet 4 rows.'
  format: sort
  prompt: '`A` has the shape (4, 2). Which shapes can stand to its right, as `B` in `A @ B`?'
  reference_answer: A has 2 columns, so B needs 2 rows. Its columns can be as many as you like.
  difficulty: 2
- key: shapes-apply-1
  concept: shapes-that-fit
  kind: end_check
  stage: apply
  dimension: application
  text: ({{7}}, {{2}})
  decoys:
  - '3'
  - '21'
  - '6'
  format: blanks
  prompt: '`A` is (7, 3) and `B` is (3, 2). What is the shape of `A @ B`?'
  reference_answer: The middle numbers match, and the outer ones are left.
  difficulty: 2
- key: shapes-distinguish-1
  concept: shapes-that-fit
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Runs:
    - P @ Q.T
    - Q @ P.T
    Stops with an error:
    - P @ Q
    - P.T @ Q
    - Q @ P
  replies:
  - piece: P.T @ Q
    note: '(2, 3) and (4, 2): the middle numbers are 3 and 4.'
  format: sort
  prompt: '`P` is (3, 2) and `Q` is (4, 2). Which of these run?'
  reference_answer: Only a 2 meeting a 2 fits here.
  difficulty: 3
- key: shapes-transfer-1
  concept: shapes-that-fit
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: One bill for each customer
    correct: true
  - text: One price for each product
    note: That’s what went in.
  - text: The total for the whole shop
    note: You’d still have to add the bills up.
  format: choice
  prompt: '`orders` has a row for each customer and a column for each of 5 products. `prices` is a column with 5
    prices. What does `orders @ prices` give you?'
  reference_answer: 'Each customer’s row meets the prices: amount times price, added up.'
  difficulty: 3
- key: shapes-connect-1
  concept: shapes-that-fit
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - 'ratings = np.ones((3, 4))  # people, films'
  - 'genres = np.ones((4, 2))   # films, genres'
  - totals = genres @ ratings
  wrong: 2
  fix: totals = ratings @ genres
  decoys:
  - totals = ratings @ genres.T
  - totals = ratings * genres
  replies:
  - piece: totals = ratings @ genres.T
    note: Now 4 columns meet 2 rows, and it stops again.
  - piece: totals = ratings * genres
    note: '`*` needs two tables of the same shape, so it stops too.'
  format: fix
  prompt: 'This should give each person a total for each genre: 3 rows and 2 columns. It stops with an error.'
  reference_answer: '(3, 4) and (4, 2): the films meet in the middle, and people and genres are left.'
  difficulty: 3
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
- key: back-to-one-score-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 14
    reply: 6 + 8 = 14.
    slips:
    - t: 48
      note: Add the two products. Don’t multiply them.
  format: steps
  prompt: What is the dot product of [2, 2] and [3, 4]?
  reference_answer: 6 + 8 = 14.
  difficulty: 2
  case_of: back-to-one-score
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: matrix-multiplication -->
<!-- short -->

<!-- task: back-to-chains -->

<!-- task: back-to-swapping -->

<!-- task: back-to-one-score -->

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

## Do the shapes fit? {#shapes}
<!-- locator: Idea 3 -->
<!-- concept: shapes-that-fit -->
<!-- short -->

### Twelve scores in one line
`tastes` has a row for each of 3 people. `films` has a row for each of 4 films. Both rows are [action, romance].

`@` lets every row on the left meet every column on the right.

<!-- figure: 1 -->

<!-- task: will-it-run -->

<!-- task: one-of-twelve -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: shapes-that-fit -->
<!-- short -->

<!-- task: a-row-for-each-film -->

<!-- task: the-shapes-clash -->

<!-- task: whose-row-is-it -->

### Tell a friend
`.T` trades rows and columns. `@` lets rows meet columns, so the middle numbers have to match.

Next puzzle: no matrix can move [0, 0]. Yet every drawing app moves pictures with one. **How?**

## Flip the table {#full-flip}
<!-- locator: Full text -->

`ratings` has a row for each person and a column for each film. That’s handy for “what did Maya rate?” and awkward for “who liked June?”.

The **transpose** trades rows and columns. The number at row r, column c moves to row c, column r. A table with 3 rows and 4 columns becomes one with 4 rows and 3 columns. No number changes, and a second flip takes you back.

In Python it’s `ratings.T`. Now `ratings.T[1]` is everything June got.

Two things it isn’t:

- **It isn’t `reshape`.** `ratings.reshape(4, 3)` has the right shape and the wrong contents. It pours the numbers in row after row, so people and films get mixed up, without any error.
- **It isn’t an undo.** For a turn, the flipped table happens to turn it back. For a stretch, the flipped table is the same stretch.

## Do the shapes fit? {#full-shapes}
<!-- locator: Full text -->

`A @ B` lets every row of A meet every column of B. Each meeting is a dot product, and it fills one place in the result.

So the shapes tell you two things before you run anything. Write them side by side: (3, 2) and (2, 4).

1. **The middle numbers must match.** A row with 2 numbers can only meet a column with 2 numbers.
2. **The outer numbers are the result.** 3 rows from A and 4 columns from B: (3, 4).

`tastes` has a row [action, romance] for each person. `films` has a row [action, romance] for each film. For a score, a row of tastes has to meet a film standing upright. So it’s `tastes @ films.T`, and one line gives all twelve scores.

Matching numbers are not enough. If a partner’s films are stored as [romance, action], the shapes fit and every score is wrong. The middle numbers have to **mean** the same thing too.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Matrix multiplication](https://textbooks.math.gatech.edu/ila/matrix-multiplication.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook. It shows the same product row by row and column by column.
