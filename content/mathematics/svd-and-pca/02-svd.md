---
slug: svd
title: 'SVD: a table in simple pieces'
objectives:
- Split a table into pieces, and rebuild it from the largest ones
- Say how much of a table a few pieces keep
- Read the three parts of an SVD in code
concepts:
- singular-value-decomposition
exercises:
- key: back-to-rank
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - Is every row a stretched copy of the first one?
  parts:
  - kind: choice
    ask: How many?
    right:
    - One
    wrong:
    - t: Three
      note: The other rows only repeat the first one, stretched.
    - t: Two
      note: Both other rows are stretched copies of the first.
    reply: '3 × and 2 × the first row: its rank is 1.'
  format: steps
  prompt: A table has the rows [1, 2], [3, 6], [2, 4]. How many different directions are in its rows?
  reference_answer: '3 × and 2 × the first row: its rank is 1.'
  difficulty: 2
- key: back-to-rank-2
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - Is every row a stretched copy of the first one?
  parts:
  - kind: choice
    ask: How many?
    right:
    - Two
    wrong:
    - t: One
      note: '[2, 1] isn’t a stretched copy of [1, 2].'
    - t: Three
      note: Rows with two numbers can’t have three directions.
    reply: The second row copies the first. The third one goes another way, so the rank is 2.
  format: steps
  prompt: A table has the rows [1, 2], [2, 4], [2, 1]. How many different directions are in its rows?
  reference_answer: The second row copies the first. The third one goes another way, so the rank is 2.
  difficulty: 2
  case_of: back-to-rank
- key: back-to-rank-3
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - Is every row a stretched copy of the first one?
  parts:
  - kind: choice
    ask: How many?
    right:
    - One
    wrong:
    - t: Two
      note: A minus only turns it around. The line is the same.
    - t: Three
      note: The other rows only repeat the first one, stretched.
    reply: '−0.5 × and 1.5 × the first row: its rank is 1.'
  format: steps
  prompt: A table has the rows [4, −2], [−2, 1], [6, −3]. How many different directions are in its rows?
  reference_answer: '−0.5 × and 1.5 × the first row: its rank is 1.'
  difficulty: 2
  case_of: back-to-rank
- key: back-to-stretching
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Split it into the two parts.
  - Stretch each part, once for each run.
  parts:
  - kind: choice
    ask: The spot?
    right:
    - '[10, 8]'
    wrong:
    - t: '[4, 2]'
      note: That’s after one run.
    - t: '[8, 4]'
      note: Runs multiply. They don’t add up.
    reply: 9 × [1, 1] + 1 × [1, −1] = [10, 8].
  format: steps
  prompt: A symmetric matrix stretches [1, 1] by 3 and [1, −1] by 1. It runs 2 times on [2, 0]. Where does that
    land?
  reference_answer: 9 × [1, 1] + 1 × [1, −1] = [10, 8].
  difficulty: 2
- key: back-to-stretching-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Split it into the two parts.
  - Stretch each part, once for each run.
  parts:
  - kind: choice
    ask: The spot?
    right:
    - '[16, 8]'
    wrong:
    - t: '[4, 2]'
      note: That’s after one run.
    - t: '[12, 6]'
      note: Runs multiply. They don’t add up.
    reply: 8 × [2, 1] + 0 × [−1, 2] = [16, 8].
  format: steps
  prompt: A symmetric matrix stretches [2, 1] by 2 and [−1, 2] by 0. It runs 3 times on [1, 3]. Where does that
    land?
  reference_answer: 8 × [2, 1] + 0 × [−1, 2] = [16, 8].
  difficulty: 2
  case_of: back-to-stretching
- key: back-to-stretching-3
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Split it into the two parts.
  - Stretch each part, once for each run.
  parts:
  - kind: choice
    ask: The spot?
    right:
    - '[27, 49]'
    wrong:
    - t: '[7, 9]'
      note: That’s after one run.
    - t: '[14, 18]'
      note: Runs multiply. They don’t add up.
    reply: 25 × [1, 2] + 1 × [2, −1] = [27, 49].
  format: steps
  prompt: A symmetric matrix stretches [1, 2] by 5 and [2, −1] by 1. It runs 2 times on [3, 1]. Where does that
    land?
  reference_answer: 25 × [1, 2] + 1 × [2, −1] = [27, 49].
  difficulty: 2
  case_of: back-to-stretching
- key: back-to-leftover-parts
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - The arrow minus its shadow.
  parts:
  - kind: choice
    ask: Left over?
    right:
    - '[1, −1]'
    wrong:
    - t: '[7, 5]'
      note: That adds them.
    - t: '[−1, 1]'
      note: Start from the arrow and take the shadow away.
    reply: '[4, 2] − [3, 3] = [1, −1].'
  - kind: number
    ask: Dot it with the line’s arrow. What comes out?
    right: 0
    reply: 'As it should: a right angle.'
  format: steps
  prompt: The shadow of [4, 2] on the line through [1, 1] is [3, 3]. What is left over?
  reference_answer: '[1, −1] is left over, and it crosses the line at a right angle.'
  difficulty: 2
- key: back-to-leftover-parts-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - The arrow minus its shadow.
  parts:
  - kind: choice
    ask: Left over?
    right:
    - '[−1, 2]'
    wrong:
    - t: '[11, 8]'
      note: That adds them.
    - t: '[1, −2]'
      note: Start from the arrow and take the shadow away.
    reply: '[5, 5] − [6, 3] = [−1, 2].'
  - kind: number
    ask: Dot it with the line’s arrow. What comes out?
    right: 0
    reply: 'As it should: a right angle.'
  format: steps
  prompt: The shadow of [5, 5] on the line through [2, 1] is [6, 3]. What is left over?
  reference_answer: '[−1, 2] is left over, and it crosses the line at a right angle.'
  difficulty: 2
  case_of: back-to-leftover-parts
- key: back-to-leftover-parts-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - The arrow minus its shadow.
  parts:
  - kind: choice
    ask: Left over?
    right:
    - '[2, −2]'
    wrong:
    - t: '[4, 0]'
      note: That adds them.
    - t: '[−2, 2]'
      note: Start from the arrow and take the shadow away.
    reply: '[3, −1] − [1, 1] = [2, −2].'
  - kind: number
    ask: Dot it with the line’s arrow. What comes out?
    right: 0
    reply: 'As it should: a right angle.'
  format: steps
  prompt: The shadow of [3, −1] on the line through [1, 1] is [1, 1]. What is left over?
  reference_answer: '[2, −2] is left over, and it crosses the line at a right angle.'
  difficulty: 2
  case_of: back-to-leftover-parts
- key: rebuild-one-spot
  concept: singular-value-decomposition
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'One piece gives: its size × the person’s number × the film’s number.'
  - Work out each piece on its own.
  - Add them up.
  parts:
  - kind: number
    ask: What does the first piece say?
    right: 2
    reply: 10 × 0.4 × 0.5 = 2.
  - kind: number
    ask: And both together?
    right: 3
    reply: 'The second piece adds 1: 3 stars.'
    slips:
    - t: 1
      note: Both numbers have the same sign, so the second piece adds.
  - kind: choice
    ask: A third piece has the size 0.2. Could it change the 3 by a whole star?
    right:
    - No, it’s far too small
    wrong:
    - t: Yes, every piece counts the same
      note: The size says how much a piece counts.
    - t: Yes, if there are many films
      note: Each spot in the table only gets its own part of the piece.
    reply: In a piece, the squares of all the people’s numbers add up to 1, and so do the films’. So none is above
      1, and the piece can’t add more than 0.2.
  format: steps
  prompt: |-
    A table of stars is split into pieces. For Nora and Storm, the first two are:

    - size 10, Nora 0.4, Storm 0.5
    - size 5, Nora 0.4, Storm 0.5
  reference_answer: '2 from the first piece and 1 from the second: 3 stars.'
  difficulty: 2
- key: rebuild-one-spot-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'One piece gives: its size × the person’s number × the film’s number.'
  - Work out each piece on its own.
  - Add them up.
  parts:
  - kind: number
    ask: What does the first piece say?
    right: 3
    reply: 10 × 0.6 × 0.5 = 3.
  - kind: number
    ask: And both together?
    right: 4
    reply: 'The second piece adds 1: 4 stars.'
    slips:
    - t: 2
      note: Both numbers have the same sign, so the second piece adds.
  - kind: choice
    ask: A third piece has the size 0.2. Could it change the 4 by a whole star?
    right:
    - No, it’s far too small
    wrong:
    - t: Yes, every piece counts the same
      note: The size says how much a piece counts.
    - t: Yes, if there are many films
      note: Each spot in the table only gets its own part of the piece.
    reply: In a piece, the squares of all the people’s numbers add up to 1, and so do the films’. So none is above
      1, and the piece can’t add more than 0.2.
  format: steps
  prompt: |-
    A table of stars is split into pieces. For Leo and Paris, the first two are:

    - size 10, Leo 0.6, Paris 0.5
    - size 5, Leo −0.5, Paris −0.4
  reference_answer: '3 from the first piece and 1 from the second: 4 stars.'
  difficulty: 2
  case_of: rebuild-one-spot
- key: rebuild-one-spot-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'One piece gives: its size × the person’s number × the film’s number.'
  - Work out each piece on its own.
  - Add them up.
  parts:
  - kind: number
    ask: What does the first piece say?
    right: 4
    reply: 20 × 0.4 × 0.5 = 4.
  - kind: number
    ask: And both together?
    right: 3
    reply: 'The second piece adds −1: 3 stars.'
    slips:
    - t: 5
      note: Mind the signs of the second piece.
  - kind: choice
    ask: A third piece has the size 0.2. Could it change the 3 by a whole star?
    right:
    - No, it’s far too small
    wrong:
    - t: Yes, every piece counts the same
      note: The size says how much a piece counts.
    - t: Yes, if there are many films
      note: Each spot in the table only gets its own part of the piece.
    reply: In a piece, the squares of all the people’s numbers add up to 1, and so do the films’. So none is above
      1, and the piece can’t add more than 0.2.
  format: steps
  prompt: |-
    A table of stars is split into pieces. For Tess and Crash, the first two are:

    - size 20, Tess 0.4, Crash 0.5
    - size 4, Tess 0.5, Crash −0.5
  reference_answer: '4 from the first piece and −1 from the second: 3 stars.'
  difficulty: 2
  case_of: rebuild-one-spot
- key: how-much-stays
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Square every size.
  - Add up the squares you keep, and divide by all of them.
  parts:
  - kind: number
    ask: What do all the squared sizes add up to?
    right: 50
    reply: 49 + 1 = 50.
  - kind: number
    ask: How many percent of that is kept?
    right: 98
    reply: 49 / 50 = 98 percent.
    slips:
    - t: 88
      note: Square the sizes first.
  - kind: choice
    ask: Is it a good short copy?
    right:
    - Yes, nearly everything is still there
    wrong:
    - t: No, half of the pieces are gone
      note: The number of pieces doesn’t matter. Their sizes do.
    - t: Nobody can tell
      note: The sizes tell you.
    reply: 98 percent of the squares are in the first piece.
  format: steps
  prompt: The pieces of a table have the sizes 7, 1. Someone keeps only the first piece.
  reference_answer: 49 of 50 is 98 percent. 98 percent of the squares are in the first piece.
  difficulty: 2
- key: how-much-stays-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Square every size.
  - Add up the squares you keep, and divide by all of them.
  parts:
  - kind: number
    ask: What do all the squared sizes add up to?
    right: 25
    reply: 16 + 9 = 25.
  - kind: number
    ask: How many percent of that is kept?
    right: 64
    reply: 16 / 25 = 64 percent.
    slips:
    - t: 57
      note: Square the sizes first.
  - kind: choice
    ask: Is it a good short copy?
    right:
    - No, more than a third is gone
    wrong:
    - t: Yes, the largest piece is always enough
      note: Only if the others are much smaller.
    - t: Yes, 4 is more than 3
      note: It’s larger, but 3 is too much to throw away.
    reply: The second piece is almost as large as the first.
  format: steps
  prompt: The pieces of a table have the sizes 4, 3. Someone keeps only the first piece.
  reference_answer: 16 of 25 is 64 percent. The second piece is almost as large as the first.
  difficulty: 2
  case_of: how-much-stays
- key: how-much-stays-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Square every size.
  - Add up the squares you keep, and divide by all of them.
  parts:
  - kind: number
    ask: What do all the squared sizes add up to?
    right: 100
    reply: 81 + 16 + 1 + 1 + 1 = 100.
  - kind: number
    ask: How many percent of that is kept?
    right: 81
    reply: 81 / 100 = 81 percent.
    slips:
    - t: 56
      note: Square the sizes first.
  - kind: choice
    ask: Is it a good short copy?
    right:
    - It depends on what it’s for
    wrong:
    - t: Yes, one piece is always enough
      note: 'Look at the second one: 16 of 100 is gone with it.'
    - t: No, four of five pieces are gone
      note: The number of pieces doesn’t matter. Their sizes do.
    reply: '81 percent is a rough copy: fine for a hint, too rough for a bill.'
  format: steps
  prompt: The pieces of a table have the sizes 9, 4, 1, 1, 1. Someone keeps only the first piece.
  reference_answer: '81 of 100 is 81 percent. 81 percent is a rough copy: fine for a hint, too rough for a bill.'
  difficulty: 2
  case_of: how-much-stays
- key: svd-claims
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - 'Think of the four-by-four table: sizes 12, 6, 2 and 0.'
  - Then of a long, thin table.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Wide, tall or square.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - '`A.T @ A` is always symmetric'
    wrong:
    - t: Every table has an inverse
      note: Most don’t. A wide one never does.
    - t: Every table is symmetric
      note: Few are. `A.T @ A` always is.
    reply: Its crossed directions give each film its numbers, and they always exist.
  format: steps
  prompt: '**Claim:** every table can be split like this, whatever its shape.'
  reference_answer: 'The split has a name: singular value decomposition, or SVD. It works for any table of numbers.'
  difficulty: 2
- key: svd-claims-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - 'Think of the four-by-four table: sizes 12, 6, 2 and 0.'
  - Then of a long, thin table.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Often a few are enough.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which table with 1,000 people needs one piece?
    right:
    - One where everybody’s row is a stretched copy of the same row
    wrong:
    - t: One where everybody likes other films
      note: Then their rows go in many directions, and it takes many pieces.
    - t: One with 1,000 films
      note: The size of the table doesn’t settle it.
    reply: One direction, one piece. The number of pieces is the rank.
  format: steps
  prompt: '**Claim:** a table with 1,000 people needs 1,000 pieces.'
  reference_answer: You need as many pieces as the table has directions. That’s its rank.
  difficulty: 2
  case_of: svd-claims
- key: svd-claims-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - 'Think of the four-by-four table: sizes 12, 6, 2 and 0.'
  - Then of a long, thin table.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: No other two-piece copy misses by less.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The squares you lose are the squares you drop
    wrong:
    - t: The largest come first in the list
      note: They do, but the order isn’t the reason.
    - t: Two pieces are always enough
      note: They may not be. They’re still the best two.
    reply: So drop the smallest ones.
  format: steps
  prompt: '**Claim:** if you may keep only two pieces, keep the two largest.'
  reference_answer: Every dropped piece adds its squared size to the misses.
  difficulty: 2
  case_of: svd-claims
- key: svd-claims-4
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - 'Think of the four-by-four table: sizes 12, 6, 2 and 0.'
  - Then of a long, thin table.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The signs are a coin toss.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Why doesn’t that matter?
    right:
    - Person and film flip together
    wrong:
    - t: Signs are always positive in the end
      note: The second piece takes stars away as well.
    - t: NumPy sorts the signs
      note: It sorts the sizes, and leaves the signs alone.
    reply: −0.5 × −0.5 is the same as 0.5 × 0.5.
  format: steps
  prompt: '**Claim:** the pieces come with the signs you expect: action fans above 0, romance fans below.'
  reference_answer: Flip the signs of all people and all films in one piece, and the table is the same. So never
    read a meaning into a single sign.
  difficulty: 2
  case_of: svd-claims
- key: read-the-sizes
  concept: singular-value-decomposition
  kind: check
  dimension: application
  groups:
    One strong pattern:
    - 30, 0.4, 0.3, 0.2
    Two patterns:
    - 25, 18, 0.5, 0.2
    No short copy:
    - 6, 5.8, 5.5, 5.1
  replies:
  - piece: 6, 5.8, 5.5, 5.1
    note: 'No cliff: every piece matters about the same.'
  format: sort
  prompt: These are the sizes of three tables. What do they tell you?
  reference_answer: Look for the cliff. If there’s none, dropping any piece hurts.
  difficulty: 2
- key: read-the-sizes-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  groups:
    One:
    - 100, 2, 1, 1
    Three:
    - 40, 35, 30, 0.6, 0.5
    All:
    - 9, 8.5, 8.4, 8
  replies:
  - piece: 40, 35, 30, 0.6, 0.5
    note: The cliff comes after the third size.
  format: sort
  prompt: How many pieces would you keep?
  reference_answer: Keep what comes before the cliff.
  difficulty: 2
  case_of: read-the-sizes
- key: read-the-sizes-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  groups:
    Everybody agrees on every film:
    - 50, 0, 0, 0
    Two camps of fans:
    - 40, 20, 0.3, 0.1
    Ratings by dice:
    - 62, 15, 14, 13
  replies:
  - piece: 62, 15, 14, 13
    note: The first piece only holds the average roll. After that there’s no cliff, so there’s no pattern.
  - piece: 50, 0, 0, 0
    note: Every row is the same, so one piece holds it all.
  format: sort
  prompt: Which table is which?
  reference_answer: Agreement is one piece, and two camps add a second one. With dice, all the pieces after the
    average are about as large.
  difficulty: 2
  case_of: read-the-sizes
- key: two-pieces-back
  concept: singular-value-decomposition
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 4, 2, 1], [4, 5, 1, 2],
  - '                  [2, 1, 5, 4], [1, 2, 4, 5]])'
  - U, S, Vt = np.linalg.svd(stars)
  - k = 2
  - copy = U[:, :k] * S[:k] @ Vt[:, :k]
  - 'print(copy.round(1)[0])   # ValueError'
  solved:
  - '`np.linalg.svd` gives three things: people, sizes, films.'
  - People are columns of `U`. Films’ numbers are rows of `Vt`.
  - Rebuild one spot by hand to compare.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 5
    miss: The ratings and the split are fine, and k is 2 as asked. Which line picks the pieces?
    reply: Line 5 takes the first two **columns** of `Vt`. Its pieces are rows.
  - kind: fix
    ask: Fix it.
    text: copy = U[:, :k] * S[:k] @ {{Vt[:k]}}
    tiles:
    - t: Vt.T[:k]
      note: Those are the first two columns, lying down.
    - t: Vt[k:]
      note: Those are the pieces you wanted to drop.
    reply: (4, 2) and (2, 4) fit. Maya’s row comes back as [4.5, 4.5, 1.5, 1.5].
    typed:
    - copy = U[:, :k] @ np.diag(S[:k]) @ Vt[:k]
    - copy = (U[:, :k] * S[:k]) @ Vt[:k, :]
    - copy = U[:, :k] * S[:k] @ Vt[:k, :]
    slips:
    - t: copy = U[:k] * S[:k] @ Vt[:k]
      note: 'People’s numbers are the columns of `U`: `U[:, :k]`.'
    - t: copy = U * S @ Vt
      note: That’s all the pieces, so nothing is dropped.
  - kind: choice
    ask: How are the numbers of one piece stored?
    right:
    - People in a column of U, films in a row of Vt
    wrong:
    - t: Both in columns
      note: '`Vt` is flipped: each row belongs to one piece.'
    - t: Both in rows
      note: '`U` isn’t flipped: each column belongs to one piece.'
    reply: The t in `Vt` says that it has been flipped already.
  format: steps
  prompt: This should rebuild the ratings from the two largest pieces. It stops with an error.
  reference_answer: Piece number i is `U[:, i]`, `S[i]` and `Vt[i]`.
  difficulty: 2
- key: two-pieces-back-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  code:
  - piece = 6 * np.outer([.5, .5, -.5, -.5],
  - '                     [.5, .5, -.5, -.5])'
  - other = 6 * np.outer([-.5, -.5, .5, .5],
  - '                     [-.5, -.5, .5, .5])'
  - 'print((piece == other).all())   # True'
  solved:
  - '`np.linalg.svd` gives three things: people, sizes, films.'
  - People are columns of `U`. Films’ numbers are rows of `Vt`.
  - Rebuild one spot by hand to compare.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Why do both give the same table?
    right:
    - People and films flipped their signs together
    wrong:
    - t: 0.5 and −0.5 are nearly the same
      note: They’re opposites. Only the products agree.
    - t: The second piece is too small to matter
      note: Its size is 6. It moves every rating by 1.5 stars.
    reply: −0.5 × −0.5 = 0.5 × 0.5.
  format: steps
  prompt: Two computers split the same table. The first one says that Maya has 0.5 in the second piece, the other
    says −0.5.
  reference_answer: In each piece, all the signs can flip at once. So don’t write a test that compares them, and
    don’t read a meaning into one.
  difficulty: 2
  case_of: two-pieces-back
- key: two-pieces-back-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 4, 2, 1], [4, 5, 1, 2],
  - '                  [2, 1, 5, 4], [1, 2, 4, 5]])'
  - S = np.linalg.svd(stars)[1]
  - 'print(S.round(1))         # [12.  6.  2.  0.]'
  - share = S[:2].sum() / S.sum()
  - 'print(round(100 * share))   # 90'
  solved:
  - '`np.linalg.svd` gives three things: people, sizes, films.'
  - People are columns of `U`. Films’ numbers are rows of `Vt`.
  - Rebuild one spot by hand to compare.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 5
    miss: The sizes are right. Which line turns them into a share?
    reply: 'Line 5 adds the plain sizes: 18 of 20.'
  - kind: fix
    ask: Fix it.
    text: share = {{S[:2] @ S[:2]}} / (S @ S)
    tiles:
    - t: S[:2].sum()
      note: 'That’s 18. The bottom adds up squares now: 184.'
    - t: S[0] ** 2
      note: That’s 144, for the first piece alone.
    reply: '144 + 36 = 180, of 184: 98 percent.'
    typed:
    - share = np.sum(S[:2] ** 2) / np.sum(S ** 2)
    - share = (S[:2] ** 2).sum() / (S ** 2).sum()
    - share = 1 - S[2] ** 2 / (S ** 2).sum()
    slips:
    - t: share = S[0] / S.sum()
      note: That’s the plain size of the first piece only.
  - kind: choice
    ask: Why squares?
    right:
    - The misses are squared too
    wrong:
    - t: Sizes can be negative
      note: They never are.
    - t: Squares are always larger
      note: 0.5 squared is 0.25. That isn’t the reason.
    reply: Dropping a piece adds its squared size to the squared misses.
  format: steps
  prompt: How much of the table do two pieces keep? 180 of 184 would be 98 percent. This prints 90.
  reference_answer: What a copy keeps is measured in squared sizes.
  difficulty: 2
  case_of: two-pieces-back
- key: svd-recall-1
  concept: singular-value-decomposition
  kind: end_check
  stage: recall
  dimension: application
  answer: 0.4
  tolerance: 0.001
  format: numeric
  prompt: One piece of a table has the size 10, and Ana’s number in it is 0.5. At Ana and Heist, the piece adds
    2. What’s the number of Heist?
  reference_answer: 10 × 0.5 × film = 2, so the film’s number is 2 / 5 = 0.4.
  difficulty: 2
- key: svd-recall-2
  concept: singular-value-decomposition
  kind: end_check
  stage: recall
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: A table of 50 people and 20 films has the sizes 9, 4, 0, 0 and so on. How many pieces do you need to rebuild
    it exactly?
  reference_answer: A piece of size 0 adds nothing. As many pieces as the rank are enough.
  difficulty: 2
- key: svd-apply-1
  concept: singular-value-decomposition
  kind: end_check
  stage: apply
  dimension: application
  answer: -1
  tolerance: 0
  format: numeric
  prompt: A piece has the size 8. A person has 0.5 in it, and a film −0.25. What does the piece add to their spot?
  reference_answer: 8 × 0.5 × −0.25 = −1.
  difficulty: 2
- key: svd-distinguish-1
  concept: singular-value-decomposition
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    One person’s numbers:
    - U[0]
    One film’s numbers:
    - Vt[:, 0]
    The first piece’s films:
    - Vt[0]
  replies:
  - piece: Vt[:, 0]
    note: Each column of `Vt` is a film, and each row a piece.
  format: sort
  prompt: '`U, S, Vt = np.linalg.svd(A)`. The rows of `A` are people, the columns are films. What is what?'
  reference_answer: In `Vt`, pieces lie in rows. So one film is a column.
  difficulty: 3
- key: svd-transfer-1
  concept: singular-value-decomposition
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: 40,000
    correct: true
  - text: 1,000,000
    note: That’s the whole photo.
  - text: '20'
    note: Each piece needs a number for every row and every column.
  format: choice
  prompt: A gray photo is a table of 1,000 × 1,000 numbers. Someone stores its 20 largest pieces. How many numbers
    is that, about?
  reference_answer: Each piece takes 1,000 + 1,000 + 1 numbers. 20 of them make about 40,000, a small part of a
    million.
  difficulty: 3
---
## Rebuild a table from pieces {#pieces}
<!-- locator: Idea 1 -->
<!-- concept: singular-value-decomposition -->
<!-- short -->

Four people rated four films: 16 numbers. Maya and Ben love the two action films, Leo and Tess the two romances.

A **piece** is a very simple table: one size, one number for each person, one number for each film, all multiplied.

<!-- figure: 1 -->

### Add one piece at a time
Slide from one piece to three. Watch what each new piece brings in.

<!-- figure: 2 -->

### What’s in a piece?
The first piece has the size 12, and everybody has 0.5 in it. So it says 12 × 0.5 × 0.5 = 3 for every spot.

In the second piece, action fans and action films have 0.5, and the others have −0.5. In every piece, the squares of the people’s numbers add up to 1, and so do the films’.

<!-- figure: 3 -->

<!-- task: rebuild-one-spot -->

<!-- task: how-much-stays -->

<!-- task: svd-claims -->

<!-- task: read-the-sizes -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: rank-and-null-space -->
<!-- short -->

<!-- task: back-to-rank -->

<!-- task: back-to-stretching -->

<!-- task: back-to-leftover-parts -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: singular-value-decomposition -->
<!-- short -->

<!-- task: two-pieces-back -->

### Tell a friend
Any table is a stack of simple pieces, and the largest few tell most of the story.

Next puzzle: a thousand people, each with a hundred numbers. **If you could keep one number for each, which one?**

## Rebuild a table from pieces {#full-pieces}
<!-- locator: Full text -->

Take the simplest table you can think of: one number for each person, one for each film, and every spot is their product, times a size. Call that a **piece**.

The surprise: every table is a sum of pieces like that. This split is called the **singular value decomposition**, or SVD.

In the example, the first piece has the size 12. Everybody has 0.5, and so does every film. So each spot gets 12 × 0.5 × 0.5 = 3: the level that all share. The second piece, with size 6, has 0.5 for action fans and action films and −0.5 for the others. It adds 1.5 stars where the camps match, and takes 1.5 away where they don’t. The third, with size 2, adds the last half star.

You need as many pieces as the table has directions, and that’s its rank. A thousand people who all agree need one.

**A short copy.** Drop the smallest pieces, and you have the best copy that so few pieces can give. How good is it? Square the sizes: 144, 36 and 4. Two pieces keep 180 of 184, or 98 percent. Phones shrink pictures with the same idea: store the strong patterns, forget the weak ones.

**Where do the pieces come from?** `A.T @ A` is symmetric, so it has crossed directions. Those are the films’ numbers. Its stretches are the squared sizes: 144, 36 and 4.

In code: `U, S, Vt = np.linalg.svd(A)`. Piece number i is the column `U[:, i]`, the size `S[i]` and the row `Vt[i]`. The t means that `Vt` is flipped already.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Singular value decomposition](https://understandinglinearalgebra.org/sec-svd-intro.html) in Understanding Linear Algebra by David Austin, an open textbook. It builds the SVD from symmetric matrices, as we did.
