---
slug: which-rows-say-something-new
title: 'Rank: which rows are new?'
objectives:
- Count how many rows of a table really say something new
- 'Read the last row: nothing new, or a contradiction'
- Check whether the rows pin down one answer
concepts:
- matrix-rank
- last-row-says
exercises:
- key: back-to-spare-arrows
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Is one of them another one, stretched?
  - Three arrows on a flat page always have a spare.
  parts:
  - kind: choice
    ask: How many?
    right:
    - '2'
    wrong:
    - t: '3'
      note: One of them is another one, doubled.
    - t: '1'
      note: '[1, 1] isn’t on the line of the other two.'
    reply: '[4, 2] is [2, 1] doubled. [1, 1] goes another way.'
  format: steps
  prompt: 'Three arrows: [2, 1], [4, 2] and [1, 1]. How many directions do they really bring?'
  reference_answer: '[4, 2] is [2, 1] doubled. [1, 1] goes another way.'
  difficulty: 2
- key: back-to-spare-arrows-2
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Is one of them another one, stretched?
  - Three arrows on a flat page always have a spare.
  parts:
  - kind: choice
    ask: How many?
    right:
    - '1'
    wrong:
    - t: '2'
      note: Turned around, it’s still on the same line.
    - t: '3'
      note: Each of them is [1, 3], stretched.
    reply: 'All three lie on one line: [1, 3], doubled, and turned around.'
  format: steps
  prompt: 'Three arrows: [1, 3], [2, 6] and [−1, −3]. How many directions do they really bring?'
  reference_answer: 'All three lie on one line: [1, 3], doubled, and turned around.'
  difficulty: 2
  case_of: back-to-spare-arrows
- key: back-to-spare-arrows-3
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Is one of them another one, stretched?
  - Three arrows on a flat page always have a spare.
  parts:
  - kind: choice
    ask: How many?
    right:
    - '2'
    wrong:
    - t: '3'
      note: The third one is a mix of the other two.
    - t: '1'
      note: The first two already go different ways.
    reply: '[3, 5] is 3 of the first and 5 of the second.'
  format: steps
  prompt: 'Three arrows: [1, 0], [0, 1] and [3, 5]. How many directions do they really bring?'
  reference_answer: '[3, 5] is 3 of the first and 5 of the second.'
  difficulty: 2
  case_of: back-to-spare-arrows
- key: back-to-two-lines
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - x + y = 3
  - 3x + 3y = 9
  solved:
  - Is one left side the other one, stretched?
  - If so, is the right side stretched just as much?
  parts:
  - kind: choice
    ask: How many?
    right:
    - Endlessly many
    wrong:
    - t: Exactly one
      note: The second line says nothing new.
    - t: None
      note: 3 × 3 is 9, so they agree.
    reply: The second line is the first one, three times over.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  format: steps
  prompt: How many pairs x and y fit both lines?
  reference_answer: The second line is the first one, three times over.
  difficulty: 2
- key: back-to-two-lines-2
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - 2x + y = 5
  - x + y = 3
  solved:
  - Is one left side the other one, stretched?
  - If so, is the right side stretched just as much?
  parts:
  - kind: choice
    ask: How many?
    right:
    - Exactly one
    wrong:
    - t: None
      note: Side by side needs the same mix on the left.
    - t: Endlessly many
      note: The first line isn’t the second one, stretched.
    reply: The left sides are different mixes, so the lines cross.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  format: steps
  prompt: How many pairs x and y fit both lines?
  reference_answer: The left sides are different mixes, so the lines cross.
  difficulty: 2
  case_of: back-to-two-lines
- key: back-to-two-lines-3
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - x − y = 2
  - 2x − 2y = 1
  solved:
  - Is one left side the other one, stretched?
  - If so, is the right side stretched just as much?
  parts:
  - kind: choice
    ask: How many?
    right:
    - None
    wrong:
    - t: Exactly one
      note: The left sides are stretched copies. The two lines never cross.
    - t: Endlessly many
      note: That would need a 4 on the right.
    reply: Doubled, the first line says 4, not 1.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  format: steps
  prompt: How many pairs x and y fit both lines?
  reference_answer: Doubled, the first line says 4, not 1.
  difficulty: 2
  case_of: back-to-two-lines
- key: back-to-clearing-a-line
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + 2y = 5
  - 3x + 7y = 17
  solved:
  - How often does the first line’s x go into the second?
  - Take that many first lines away, on both sides.
  parts:
  - kind: choice
    ask: The new second line?
    right:
    - y = 2
    wrong:
    - t: 7y = 17
      note: The first line has a y and a 5 to take away as well.
    - t: 5y = 12
      note: That takes the first line away only once. You need three.
    reply: That’s the second line less 3 × the first.
  format: steps
  prompt: Clear x from the second line. What does it say then?
  reference_answer: Take the first line away 3 times, and y = 2 is left.
  difficulty: 2
- key: back-to-clearing-a-line-2
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + y = 4
  - 2x + 5y = 11
  solved:
  - How often does the first line’s x go into the second?
  - Take that many first lines away, on both sides.
  parts:
  - kind: choice
    ask: The new second line?
    right:
    - 3y = 3
    wrong:
    - t: 4y = 7
      note: That takes the first line away only once.
    - t: 7y = 19
      note: That adds the first lines. Take them away.
    reply: That’s the second line less 2 × the first.
  format: steps
  prompt: Clear x from the second line. What does it say then?
  reference_answer: Take the first line away 2 times, and 3y = 3 is left.
  difficulty: 2
  case_of: back-to-clearing-a-line
- key: back-to-clearing-a-line-3
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - 2x + y = 6
  - 4x + 3y = 14
  solved:
  - How often does the first line’s x go into the second?
  - Take that many first lines away, on both sides.
  parts:
  - kind: choice
    ask: The new second line?
    right:
    - y = 2
    wrong:
    - t: 3y = 14
      note: The y and the 6 of the first line have to go along.
    - t: −y = −10
      note: That takes four first lines away. Two are enough.
    reply: That’s the second line less 2 × the first.
  format: steps
  prompt: Clear x from the second line. What does it say then?
  reference_answer: Take the first line away 2 times, and y = 2 is left.
  difficulty: 2
  case_of: back-to-clearing-a-line
- key: what-is-the-rank
  concept: matrix-rank
  kind: check
  dimension: application
  solved:
  - Start with the first row. That’s 1, unless it’s all zeros.
  - Take the next row. Is it a mix of the rows so far?
  - Only count it if it isn’t.
  parts:
  - kind: number
    ask: The rank?
    right: 2
    reply: The third row is the first two added up, so it brings nothing new.
    slips:
    - t: 3
      note: One row is the other two added up.
    - t: 7
      note: That counts the numbers that aren’t 0. Count the rows that bring something new.
  format: steps
  prompt: A table of films has the rows [1, 0, 1], [0, 1, 1] and [1, 1, 2]. What’s its rank?
  reference_answer: The third row is the first two added up, so it brings nothing new.
  difficulty: 2
  confidence: true
- key: what-is-the-rank-2
  concept: matrix-rank
  kind: check
  dimension: application
  solved:
  - Start with the first row. That’s 1, unless it’s all zeros.
  - Take the next row. Is it a mix of the rows so far?
  - Only count it if it isn’t.
  parts:
  - kind: number
    ask: The rank?
    right: 1
    reply: All three are [2, 1], stretched.
    slips:
    - t: 3
      note: They’re all the same film, stretched.
    - t: 2
      note: The second and the third are both [2, 1], stretched.
  format: steps
  prompt: A table of films has the rows [2, 1], [6, 3] and [4, 2]. What’s its rank?
  reference_answer: All three are [2, 1], stretched.
  difficulty: 2
  case_of: what-is-the-rank
  confidence: true
- key: what-is-the-rank-3
  concept: matrix-rank
  kind: check
  dimension: application
  solved:
  - Start with the first row. That’s 1, unless it’s all zeros.
  - Take the next row. Is it a mix of the rows so far?
  - Only count it if it isn’t.
  parts:
  - kind: number
    ask: The rank?
    right: 2
    reply: '[1, 2] and [3, 1] go different ways. A row of zeros never counts.'
    slips:
    - t: 3
      note: A row of zeros is 0 times any other row.
  format: steps
  prompt: A table of films has the rows [1, 2], [0, 0] and [3, 1]. What’s its rank?
  reference_answer: '[1, 2] and [3, 1] go different ways. A row of zeros never counts.'
  difficulty: 2
  case_of: what-is-the-rank
  confidence: true
- key: what-is-the-rank-4
  concept: matrix-rank
  kind: check
  dimension: application
  solved:
  - Start with the first row. That’s 1, unless it’s all zeros.
  - Take the next row. Is it a mix of the rows so far?
  - Only count it if it isn’t.
  parts:
  - kind: number
    ask: The rank?
    right: 3
    reply: 'No row is a mix of the other two: each one has something only it has.'
    slips:
    - t: 1
      note: Each row holds a single 1, and in a different place.
    - t: 9
      note: That counts all the numbers. Count the rows that bring something new.
  format: steps
  prompt: A table of films has the rows [1, 0, 0], [0, 1, 0] and [0, 0, 1]. What’s its rank?
  reference_answer: 'No row is a mix of the other two: each one has something only it has.'
  difficulty: 2
  case_of: what-is-the-rank
  confidence: true
- key: enough-to-settle-it
  concept: matrix-rank
  kind: check
  dimension: application
  groups:
    Settle it:
    - '[1, 0, 0], [0, 1, 0], [0, 0, 1]'
    - '[1, 1, 0], [0, 1, 1], [0, 0, 1]'
    Leave it open:
    - '[1, 0, 1], [0, 1, 0]'
    - '[1, 0, 0], [0, 1, 0], [1, 1, 0]'
    - '[1, 1, 1], [2, 2, 2], [3, 3, 3]'
  replies:
  - piece: '[1, 0, 0], [0, 1, 0], [1, 1, 0]'
    note: Three films, and none of them says anything about comedy.
  - piece: '[1, 0, 1], [0, 1, 0]'
    note: Two rows can’t pin down three numbers.
  format: sort
  prompt: 'A taste has three numbers: action, romance and comedy. Which films settle it, whatever the true taste
    is?'
  reference_answer: Three unknown numbers need a rank of 3. More rows don’t help if they’re mixes of the others.
  difficulty: 2
- key: enough-to-settle-it-2
  concept: matrix-rank
  kind: check
  dimension: application
  groups:
    Settle it:
    - '[1, 0], [1, 1]'
    - '[2, 4], [1, 2], [0, 1]'
    Leave it open:
    - '[3, 1], [6, 2]'
    - '[1, 1], [2, 2], [5, 5]'
    - '[4, 0], [2, 0], [1, 0]'
  replies:
  - piece: '[2, 4], [1, 2], [0, 1]'
    note: One of them is a repeat. The other two are enough.
  - piece: '[4, 0], [2, 0], [1, 0]'
    note: Three films, and none of them says anything about romance.
  format: sort
  prompt: 'A taste has two numbers: action and romance. Which films settle it, whatever the true taste is?'
  reference_answer: Two unknown numbers need a rank of 2. Three films can still have a rank of 1.
  difficulty: 2
  case_of: enough-to-settle-it
- key: enough-to-settle-it-3
  concept: matrix-rank
  kind: check
  dimension: application
  groups:
    Rank goes up to 3:
    - '[0, 0, 1]'
    - '[1, 0, 0]'
    Rank stays at 2:
    - '[1, 3, 1]'
    - '[2, 4, 0]'
    - '[0, 0, 0]'
  replies:
  - piece: '[1, 3, 1]'
    note: That’s the first two rows added up.
  - piece: '[0, 0, 0]'
    note: A row of zeros never says anything.
  format: sort
  prompt: What does one more film do to the rank of the table [1, 2, 0], [0, 1, 1]?
  reference_answer: A new row counts only if it isn’t a mix of the rows that are there.
  difficulty: 2
  case_of: enough-to-settle-it
- key: read-the-end
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + 2y = 5
  - 0 = 0
  solved:
  - Read the last line first.
  - If it says 0 = 0, count the lines that are left.
  - Compare with the number of letters.
  parts:
  - kind: choice
    ask: How many answers are there?
    right:
    - Endlessly many
    wrong:
    - t: Exactly one
      note: x + 2y = 5 is a whole line of answers.
    - t: None
      note: 0 = 0 is true. It just says nothing.
    reply: 0 = 0 is always true, so only one line is left for two letters.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: What did the second rating tell you?
    right:
    - Nothing new
    wrong:
    - t: That y is 0
      note: It says nothing about y at all.
    - t: That someone made a mistake
      note: 0 = 0 is no contradiction.
    reply: It was the first one in disguise.
  format: steps
  prompt: All the steps are done. This is what’s left.
  reference_answer: 0 = 0 is always true, so only one line is left for two letters. It was the first one in disguise.
  difficulty: 2
- key: read-the-end-2
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + y = 4
  - 0 = 3
  solved:
  - Read the last line first.
  - If it says 0 = 0, count the lines that are left.
  - Compare with the number of letters.
  parts:
  - kind: choice
    ask: How many answers are there?
    right:
    - None
    wrong:
    - t: Exactly one
      note: Try any x and y you like. The last line still says 0 = 3.
    - t: Endlessly many
      note: The first line has endlessly many answers. The last one refuses them all.
    reply: 0 = 3 is never true, whatever x and y are.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: What went on with the ratings?
    right:
    - They disagree
    wrong:
    - t: One of them was repeated
      note: Then the last line would say 0 = 0.
    - t: There are too few of them
      note: Too few leaves things open. It never gives 0 = 3.
    reply: No taste could have given both.
  format: steps
  prompt: All the steps are done. This is what’s left.
  reference_answer: 0 = 3 is never true, whatever x and y are. No taste could have given both.
  difficulty: 2
  case_of: read-the-end
- key: read-the-end-3
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + y + z = 6
  - y + 2z = 5
  - 0 = 0
  solved:
  - Read the last line first.
  - If it says 0 = 0, count the lines that are left.
  - Compare with the number of letters.
  parts:
  - kind: choice
    ask: How many answers are there?
    right:
    - Endlessly many
    wrong:
    - t: Exactly one
      note: Pick any z you like, and you can still find y and x.
    - t: None
      note: 0 = 0 is true. It just says nothing.
    reply: Two lines are left for three letters, so one stays free.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: What is the rank of the left side?
    right:
    - '2'
    wrong:
    - t: '3'
      note: The last line went empty.
    - t: '1'
      note: The first two lines both say something.
    reply: Two lines still say something.
  format: steps
  prompt: All the steps are done. This is what’s left.
  reference_answer: Two lines are left for three letters, so one stays free. Two lines still say something.
  difficulty: 2
  case_of: read-the-end
- key: read-the-end-4
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + 3y = 7
  - 2y = 4
  solved:
  - Read the last line first.
  - If it says 0 = 0, count the lines that are left.
  - Compare with the number of letters.
  parts:
  - kind: choice
    ask: How many answers are there?
    right:
    - Exactly one
    wrong:
    - t: None
      note: '2y = 4 is fine: y = 2.'
    - t: Endlessly many
      note: The last line pins down y, and then the first one pins down x.
    reply: 'Two lines for two letters: y = 2, and then x = 1.'
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: How do you see it without solving?
    right:
    - No line went empty
    wrong:
    - t: There are more numbers than letters
      note: That’s true of every one of these tables.
    - t: The right sides aren’t 0
      note: A 0 on the right would be fine.
    reply: Each letter still has a line of its own.
  format: steps
  prompt: All the steps are done. This is what’s left.
  reference_answer: 'Two lines for two letters: y = 2, and then x = 1. Each letter still has a line of its own.'
  difficulty: 2
  case_of: read-the-end
- key: make-it-fit
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + 2y = 4
  - 3x + 6y = k
  solved:
  - Do the steps as always, and keep the k.
  - The left side of the last line goes empty.
  - What does its right side have to be?
  parts:
  - kind: number
    ask: Which k?
    right: 12
    reply: 'Take the first line away 3 times: 0 = k − 12. So k has to be 12.'
    slips:
    - t: 4
      note: That fits x + 2y. The second line is three times that.
    - t: 0
      note: Then 0 = −12, and that’s never true.
  format: steps
  prompt: 'Two ratings, and one of them is smudged: k. For which k is there any answer at all?'
  reference_answer: 'Take the first line away 3 times: 0 = k − 12. So k has to be 12.'
  difficulty: 2
- key: make-it-fit-2
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + y = 3
  - x + 2y = 5
  - 2x + 3y = k
  solved:
  - Do the steps as always, and keep the k.
  - The left side of the last line goes empty.
  - What does its right side have to be?
  parts:
  - kind: number
    ask: Which k?
    right: 8
    reply: The third line is the first two added up, so k = 3 + 5.
    slips:
    - t: 5
      note: That’s the second line. The third is both together.
    - t: 13
      note: Add 3 and 5. Nothing gets doubled here.
  format: steps
  prompt: 'Three ratings, and the last one is smudged: k. For which k is there any answer at all?'
  reference_answer: The third line is the first two added up, so k = 3 + 5.
  difficulty: 2
  case_of: make-it-fit
- key: make-it-fit-3
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - 2x − y = 1
  - −4x + 2y = k
  solved:
  - Do the steps as always, and keep the k.
  - The left side of the last line goes empty.
  - What does its right side have to be?
  parts:
  - kind: number
    ask: Which k?
    right: -2
    reply: 'Add the first line twice: 0 = k + 2. So k has to be −2.'
    slips:
    - t: 2
      note: The left side is −2 times the first one, and the right side has to be as well.
  format: steps
  prompt: 'Two ratings, and one of them is smudged: k. For which k is there any answer at all?'
  reference_answer: 'Add the first line twice: 0 = k + 2. So k has to be −2.'
  difficulty: 2
  case_of: make-it-fit
- key: is-it-settled
  concept: matrix-rank
  kind: check
  dimension: application
  code:
  - films = np.array([[1, 0, 1], [0, 1, 1]])
  - rank = np.linalg.matrix_rank(films)
  - settled = rank == films.shape[0]
  - 'print(settled)                    # True'
  solved:
  - What is a row here, and what is a column?
  - One answer needs a rank as big as the number of unknown numbers.
  - Try it on a small table by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Two films and a rank of 2: lines 1 and 2 are right. Which line decides what the rank has to reach?'
    reply: Line 3 compares with the number of films.
  - kind: fix
    ask: Fix it.
    text: settled = rank == films.{{shape[1]}}
    tiles:
    - t: size
      note: That’s 6, all the numbers in the table.
    - t: ndim
      note: That’s 2 for every table there is.
    reply: '`shape[1]` is the number of columns: 3 unknown numbers. The rank is only 2.'
    typed:
    - settled = films.shape[1] == rank
    - settled = rank == len(films[0])
    - settled = rank == len(films.T)
    - settled = rank >= films.shape[1]
    slips:
    - t: settled = rank == len(films)
      note: That’s the number of films again.
    - t: settled = rank == 3
      note: Right for this table, wrong for the next one with two columns.
    - t: settled = rank > films.shape[0]
      note: The rank can never be larger than the number of rows.
  - kind: choice
    ask: Why did it say True?
    right:
    - It counts ratings, not unknown numbers
    wrong:
    - t: Square says nothing about repeats
      note: Nobody relies on the table being square here.
    - t: It never checks that the ratings agree
      note: Whether the ratings agree isn’t asked here.
    - t: The films went in as columns
      note: Each film is a row, as it should be.
    - t: It rounds too early
      note: Nothing gets rounded here.
    reply: Two films, and two that bring something new. But a taste has three numbers.
  format: steps
  prompt: '`settled` should say whether the ratings pin down a taste. Two films with three numbers each can’t, and
    it says True.'
  reference_answer: 'One answer needs a rank as big as the number of columns: one for each unknown number.'
  difficulty: 2
- key: is-it-settled-2
  concept: matrix-rank
  kind: check
  dimension: application
  code:
  - films = np.array([[1, 2], [3, 6]])
  - rows, columns = films.shape
  - settled = rows == columns
  - 'print(settled)                    # True'
  solved:
  - What is a row here, and what is a column?
  - One answer needs a rank as big as the number of unknown numbers.
  - Try it on a small table by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The films are as given, and line 2 reads their shape. Which line makes up its mind too soon?
    reply: Line 3 only checks that the table is square.
  - kind: fix
    ask: Fix it.
    text: settled = {{np.linalg.matrix_rank(films)}} == columns
    tiles:
    - t: films.size
      note: That’s 4, all the numbers in the table.
    - t: len(films)
      note: That’s the number of rows again.
    reply: The rank is 1, and there are 2 unknown numbers. Not settled.
    typed:
    - settled = columns == np.linalg.matrix_rank(films)
    - settled = np.linalg.matrix_rank(films) == films.shape[1]
    slips:
    - t: settled = np.linalg.matrix_rank(films) == 2
      note: Right for this table, wrong for the next one with three columns.
    - t: settled = rows >= columns
      note: Three copies of one film would still pass.
    - t: settled = films[0] != films[1]
      note: They do differ. One is still the other one, stretched.
  - kind: choice
    ask: Why did it say True?
    right:
    - Square says nothing about repeats
    wrong:
    - t: Rank counts columns, never rows
      note: The program never asks for the rank. It only looks at the shape.
    - t: It never checks that the ratings agree
      note: Whether the ratings agree isn’t asked here.
    - t: The films went in as columns
      note: Each film is a row, as it should be.
    - t: It rounds too early
      note: Nothing gets rounded here.
    reply: Two films, two numbers. But the second film repeats the first.
  format: steps
  prompt: '`settled` should say whether the ratings pin down a taste. These two films are the same mix, and it says
    True.'
  reference_answer: Count the rows that bring something new, not all the rows.
  difficulty: 2
  case_of: is-it-settled
- key: is-it-settled-3
  concept: matrix-rank
  kind: check
  dimension: application
  code:
  - films = np.array([[1, 0], [0, 1], [1, 1], [2, 3]])
  - rank = np.linalg.matrix_rank(films)
  - settled = rank == films.shape[1]
  - 'print(rank, settled)              # 2 True'
  solved:
  - What is a row here, and what is a column?
  - One answer needs a rank as big as the number of unknown numbers.
  - Try it on a small table by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How can a rank of 2 be right for four films?
    right:
    - Two of them are mixes of the other two
    wrong:
    - t: Rank only looks at the first two rows
      note: It looks at all of them. Reorder them and it’s still 2.
    - t: Rank counts columns, never rows
      note: Rows or columns, the count comes out the same.
    reply: '[1, 1] and [2, 3] are made of [1, 0] and [0, 1].'
  format: steps
  prompt: '`settled` should say whether these four ratings pin down a taste with two numbers.'
  reference_answer: The rank is 2, and a taste has 2 numbers. So it’s settled.
  difficulty: 2
  case_of: is-it-settled
- key: rank-recall-1
  concept: matrix-rank
  kind: end_check
  stage: recall
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: 'The films so far, one row each: [1, 2], [2, 4], [0, 1], [1, 3]. Go from the top. Which row is the first
    that says nothing new?'
  reference_answer: '[2, 4] is 2 × [1, 2]. Row 4 brings nothing new either, so the rank is 2.'
  difficulty: 2
- key: rank-apply-1
  concept: matrix-rank
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: What is the rank of the table with the rows [1, 2, 3], [2, 4, 6] and [0, 1, 1]?
  reference_answer: The second row is the first one, doubled. The third goes its own way.
  difficulty: 2
- key: rank-distinguish-1
  concept: matrix-rank
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    '1':
    - '[1, 1], [2, 2], [4, 4]'
    - '[0, 3], [0, 1], [0, 2]'
    '2':
    - '[1, 0], [0, 1], [7, 7]'
    - '[1, 2], [2, 4], [2, 1]'
  replies:
  - piece: '[1, 2], [2, 4], [2, 1]'
    note: '[2, 1] has the same numbers in another order, and it goes another way.'
  format: sort
  prompt: Each table has 3 rows. What is its rank?
  reference_answer: With two columns, the rank can’t be more than 2.
  difficulty: 2
- key: rank-transfer-1
  concept: matrix-rank
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: '2'
    correct: true
  - text: '5'
    note: Four of them repeat one review.
  - text: '1'
    note: The fifth friend has something of their own to tell.
  - text: '4'
    note: Those four are one story.
  format: choice
  prompt: Five friends tell you about a restaurant. Four of them read the same review and never went there. How
    many of the five stories really count?
  reference_answer: One review and one visit. Like the rank, count what’s new, not how many are talking.
  difficulty: 2
- key: rank-connect-1
  concept: matrix-rank
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - before = np.linalg.matrix_rank(rows)
  - more = np.vstack([rows, new])
  - after = np.linalg.matrix_rank(more)
  - is_new = after == before
  wrong: 3
  fix: is_new = after > before
  decoys:
  - is_new = after == len(more)
  - is_new = after > 0
  replies:
  - piece: is_new = after == len(more)
    note: That asks whether every film was new. After one repeat, it says no for ever.
  - piece: is_new = after > 0
    note: Any film that isn’t all zeros passes that.
  format: fix
  prompt: Does a new film tell us something that the earlier ones don’t? After [1, 1], the film [3, 3] brings nothing
    new. The program says True.
  reference_answer: A row that the others can make leaves the rank as it is. A new one raises it by 1.
  difficulty: 3
- key: last-row-recall-1
  concept: last-row-says
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    No answer:
    - 0 = 7
    - 0 = −1
    Nothing new:
    - 0 = 0
    One unknown found:
    - 4y = 8
  replies:
  - piece: 0 = −1
    note: Never true, whatever the size.
  format: sort
  prompt: What does each last row mean?
  reference_answer: Never true, always true, or an answer.
  difficulty: 1
- key: last-row-apply-1
  concept: last-row-says
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: x + 4y = 3 and 2x + 8y = k. For which k are there endlessly many answers?
  reference_answer: 'Take the first row away twice: 0 = k − 6. With k = 6 it says 0 = 0.'
  difficulty: 2
- key: last-row-distinguish-1
  concept: last-row-says
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Exactly one answer:
    - 3 full rows
    No answer:
    - 2 full rows and 0 = 5
    Endlessly many:
    - 2 full rows and 0 = 0
    - 1 full row and 0 = 0 twice
  replies:
  - piece: 2 full rows and 0 = 5
    note: One impossible row is enough.
  format: sort
  prompt: A system has three unknowns. After the steps, these rows are left. How does it end?
  reference_answer: First look for a contradiction. Then compare full rows with unknowns.
  difficulty: 3
- key: last-row-transfer-1
  concept: last-row-says
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Nothing new
    correct: true
  - text: That Ben has 10 dollars
    note: He only doubled what Ana said.
  - text: That Ana is wrong
    note: The two sentences agree.
  format: choice
  prompt: 'Ana: “Ben and I have 10 dollars together.” Ben: “Twice what we have together is 20.” What do you learn
    from Ben?'
  reference_answer: Take Ana’s sentence away twice, and 0 = 0 is left.
  difficulty: 2
- key: last-row-connect-1
  concept: last-row-says
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - '*left, score = last'
  - is_empty = np.allclose(left, 0)
  - no_answer = is_empty and np.isclose(score, 0)
  wrong: 2
  fix: no_answer = is_empty and not np.isclose(score, 0)
  decoys:
  - no_answer = not is_empty
  - no_answer = is_empty or np.isclose(score, 0)
  replies:
  - piece: no_answer = not is_empty
    note: A full row is no contradiction.
  - piece: no_answer = is_empty or np.isclose(score, 0)
    note: 0 = 0 would count as a contradiction.
  format: fix
  prompt: This should say that no answer exists. `last` is the last row after all the steps, with the score at the
    end. Fix the wrong line.
  reference_answer: 0 = 0 is fine. Only an empty left side with something on the right is impossible.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: linear-independence -->
<!-- short -->

<!-- task: back-to-spare-arrows -->

<!-- task: back-to-two-lines -->

<!-- task: back-to-clearing-a-line -->

## Which rows say something new? {#rank}
<!-- locator: Idea 2 -->
<!-- concept: matrix-rank -->
<!-- short -->

Another viewer rated four films: [1, 1], [2, 2], [3, 3] and [1, 0].

<!-- figure: 1 -->

### A third rating joins in
Here [1, 0] got a 2 and [0, 1] got a 3. The third film, [1, 1], is just the two of them added up.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: what-is-the-rank -->

### An empty row
Sometimes a whole left side cancels. Here are two endings.

<!-- figure: 4 -->

<!-- task: read-the-end -->

<!-- task: make-it-fit -->

### One tool
`np.linalg.matrix_rank(films)` counts the rows that bring something new.

<!-- task: is-it-settled -->

## Is it settled? {#together}
<!-- locator: Idea 3 -->
<!-- concept: matrix-rank -->
<!-- short -->

<!-- task: enough-to-settle-it -->

### Tell a friend
Ten witnesses who repeat one story are one clue. The rank counts the clues, and a last row of 0 = 3 tells you that somebody is wrong.

Next puzzle: two people have completely different tastes, and a program gives them **exactly the same scores**. How can that be?

## Which rows say something new? {#full-rank}
<!-- locator: Full text -->

Put the films into a table, one row each. Go through them from the top. The **rank** is the number of rows that bring something new: rows that aren’t a mix of the rows before them.

- [1, 1], [2, 2], [3, 3] has the rank 1. It’s one film, stretched.
- [1, 0, 1], [0, 1, 1], [1, 1, 2] has the rank 2. The last row is the first two added up.
- A row of zeros never counts.

Think of clues in a detective story. Ten witnesses who all say “the car was red” are one clue.

The rank tells you how a system ends. Compare it with the number of **unknown numbers**, which is the number of columns:

- If the rank is as big as that, there’s at most one answer.
- If it’s smaller, some direction stays open. There are endlessly many answers, or none if the ratings disagree.

Two traps wait in code. Comparing the rank with the number of rows asks the wrong question. And a square table isn’t safe either, because one row can repeat another. To see whether an answer really fits, send it back: `films @ taste` should give the ratings.

## What does the last row say? {#full-last-row}
<!-- locator: Full text -->

Do the safe steps, and look at the rows whose left side went empty.

- **0 = 0** is always true. That row was a mix of the rows before it and said nothing new.
- **0 = 3** is never true. The equations disagree, so there’s no answer.

If there’s no such contradiction, count the rows that are left. That number is the rank. As many rows as unknowns means exactly one answer. Fewer rows leave some unknown free, so there are endlessly many.

It’s a good habit in any investigation: combine what you’ve been told until something simple is left. If you end up with “0 = 0”, someone repeated what you knew. If you end up with “0 = 3”, at least one of the statements is wrong, and it’s time to ask which.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Row reduction](https://textbooks.math.gatech.edu/ila/row-reduction.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook, on tables that end in a row of zeros.
