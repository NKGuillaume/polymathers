---
slug: symmetric-matrices
title: 'Symmetric matrices: no twist'
objectives:
- Recognize a symmetric matrix, and make one
- Find its two crossed directions and their stretches
- Run it by stretching projections
concepts:
- symmetric-matrices
exercises:
- key: back-to-the-flip
  concept: transpose
  kind: check
  dimension: application
  solved:
  - The flip trades rows and columns.
  parts:
  - kind: choice
    ask: Where is it now?
    right:
    - Row 1, column 4
    wrong:
    - t: Row 4, column 1
      note: That’s before the flip.
    - t: Row 2, column 4
      note: The flip doesn’t count from the other end.
    reply: Its two address numbers trade places.
  format: steps
  prompt: '`ratings` has 6 rows and 4 columns. The 5 sits at row 4, column 1, counted from 0. Where is it in `ratings.T`?'
  reference_answer: Row 4, column 1 becomes row 1, column 4.
  difficulty: 2
- key: back-to-the-flip-2
  concept: transpose
  kind: check
  dimension: application
  solved:
  - The flip trades rows and columns.
  parts:
  - kind: choice
    ask: Where is it now?
    right:
    - Row 3, column 0
    wrong:
    - t: Row 0, column 3
      note: That’s before the flip.
    - t: Row 1, column 0
      note: The flip doesn’t count from the other end.
    reply: Its two address numbers trade places.
  format: steps
  prompt: '`hours` has 3 rows and 5 columns. The 8 sits at row 0, column 3, counted from 0. Where is it in `hours.T`?'
  reference_answer: Row 0, column 3 becomes row 3, column 0.
  difficulty: 2
  case_of: back-to-the-flip
- key: back-to-the-flip-3
  concept: transpose
  kind: check
  dimension: application
  solved:
  - The flip trades rows and columns.
  parts:
  - kind: choice
    ask: Where is it now?
    right:
    - Row 0, column 5
    wrong:
    - t: Row 5, column 0
      note: That’s before the flip.
    - t: Row 1, column 5
      note: The flip doesn’t count from the other end.
    reply: Its two address numbers trade places.
  format: steps
  prompt: '`prices` has 7 rows and 2 columns. The 9 sits at row 5, column 0, counted from 0. Where is it in `prices.T`?'
  reference_answer: Row 5, column 0 becomes row 0, column 5.
  difficulty: 2
  case_of: back-to-the-flip
- key: back-to-staying-on-the-line
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Send it through.
  - Is what comes out a stretched copy of what went in?
  parts:
  - kind: choice
    ask: Where does [1, 1] land?
    right:
    - '[3, 3]'
    wrong:
    - t: '[4, 4]'
      note: That adds [1, 1] once more. The two columns are all you need.
    - t: '[6, 6]'
      note: That takes each column twice. Once is enough.
    reply: 1 × [3, 1] + 1 × [0, 2] = [3, 3].
  - kind: choice
    ask: An eigenvector?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Compare the two: is it the same direction?'
    reply: '[3, 3] is 3 × [1, 1], so it stays on its line.'
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: A machine has the columns [3, 1] and [0, 2]. Is [1, 1] one of its eigenvectors?
  reference_answer: '[1, 1] lands on [3, 3]. That’s 3 × [1, 1], on the same line.'
  difficulty: 2
- key: back-to-staying-on-the-line-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Send it through.
  - Is what comes out a stretched copy of what went in?
  parts:
  - kind: choice
    ask: Where does [1, 2] land?
    right:
    - '[4, 2]'
    wrong:
    - t: '[5, 1]'
      note: That trades the two numbers of [1, 2]. The first one belongs to the first column.
    - t: '[3, 1]'
      note: That takes one of each column. You need 1 of the first and 2 of the second.
    reply: 1 × [2, 0] + 2 × [1, 1] = [4, 2].
  - kind: choice
    ask: An eigenvector?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: 'Compare the two: is it the same direction?'
    reply: '[4, 2] isn’t a stretched copy of [1, 2]. It turned.'
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: A machine has the columns [2, 0] and [1, 1]. Is [1, 2] one of its eigenvectors?
  reference_answer: '[1, 2] lands on [4, 2]. It left its line.'
  difficulty: 2
  case_of: back-to-staying-on-the-line
- key: back-to-staying-on-the-line-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Send it through.
  - Is what comes out a stretched copy of what went in?
  parts:
  - kind: choice
    ask: Where does [1, −1] land?
    right:
    - '[−1, 1]'
    wrong:
    - t: '[1, −1]'
      note: That trades the two numbers of [1, −1]. The first one belongs to the first column.
    - t: '[3, 3]'
      note: That takes one of each column. You need 1 of the first and −1 of the second.
    reply: 1 × [1, 2] + −1 × [2, 1] = [−1, 1].
  - kind: choice
    ask: An eigenvector?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Compare the two: is it the same direction?'
    reply: '[−1, 1] is −1 × [1, −1], so it stays on its line.'
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: A machine has the columns [1, 2] and [2, 1]. Is [1, −1] one of its eigenvectors?
  reference_answer: '[1, −1] lands on [−1, 1]. That’s −1 × [1, −1], on the same line.'
  difficulty: 2
  case_of: back-to-staying-on-the-line
- key: back-to-shadows
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the line’s arrow dotted with itself.
  parts:
  - kind: number
    ask: How many of the line’s arrow is it?
    right: 4
    reply: 8 / 2 = 4, so the shadow is [4, 4].
    slips:
    - t: 8
      note: Divide that by [1, 1] · [1, 1], which is 2.
  format: steps
  prompt: What is the shadow of [5, 3] on the line through [1, 1]?
  reference_answer: 8 / 2 = 4, so the shadow is [4, 4].
  difficulty: 2
- key: back-to-shadows-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the line’s arrow dotted with itself.
  parts:
  - kind: number
    ask: How many of the line’s arrow is it?
    right: 2
    reply: 10 / 5 = 2, so the shadow is [2, 4].
    slips:
    - t: 10
      note: Divide that by [1, 2] · [1, 2], which is 5.
  format: steps
  prompt: What is the shadow of [4, 3] on the line through [1, 2]?
  reference_answer: 10 / 5 = 2, so the shadow is [2, 4].
  difficulty: 2
  case_of: back-to-shadows
- key: back-to-shadows-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Dot the two arrows.
  - Divide by the line’s arrow dotted with itself.
  parts:
  - kind: number
    ask: How many of the line’s arrow is it?
    right: 2
    reply: 4 / 2 = 2, so the shadow is [2, −2].
    slips:
    - t: 4
      note: Divide that by [1, −1] · [1, −1], which is 2.
  format: steps
  prompt: What is the shadow of [3, −1] on the line through [1, −1]?
  reference_answer: 4 / 2 = 2, so the shadow is [2, −2].
  difficulty: 2
  case_of: back-to-shadows
- key: same-after-the-flip
  concept: symmetric-matrices
  kind: check
  dimension: application
  groups:
    Symmetric:
    - '[[1, 5], [5, 2]]'
    - '[[0, 3], [3, 0]]'
    - '[[4, 0], [0, 7]]'
    Not symmetric:
    - '[[2, 1], [0, 2]]'
    - '[[0, −1], [1, 0]]'
  replies:
  - piece: '[[0, −1], [1, 0]]'
    note: −1 and 1 are partners, and they differ.
  - piece: '[[4, 0], [0, 7]]'
    note: The partners are the two zeros. The diagonal has no partners.
  format: sort
  prompt: Which of these tables are symmetric, so the same after a flip?
  reference_answer: 'Look across the diagonal: top right and bottom left have to match.'
  difficulty: 2
- key: same-after-the-flip-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  groups:
    Symmetric:
    - Miles between two cities, in a straight line
    - Films two people both saw
    Not symmetric:
    - Who follows whom
    - Who beat whom at chess
    - Money lent from one to the other
  replies:
  - piece: Who follows whom
    note: You can follow someone who doesn’t follow you.
  - piece: Miles between two cities, in a straight line
    note: There and back is the same distance.
  format: sort
  prompt: Each table compares the same list with itself. Which ones are symmetric for sure?
  reference_answer: Ask whether trading the two names could change the number.
  difficulty: 2
  case_of: same-after-the-flip
- key: same-after-the-flip-3
  concept: symmetric-matrices
  kind: check
  dimension: application
  groups:
    Symmetric:
    - '[[3, −2], [−2, 3]]'
    - '[[1, 0], [0, 1]]'
    Not symmetric:
    - '[[1, 2], [3, 1]]'
    - '[[5, 5], [0, 5]]'
    - '[[2, 4], [−4, 2]]'
  replies:
  - piece: '[[2, 4], [−4, 2]]'
    note: 4 and −4 are partners, and they differ.
  - piece: '[[1, 2], [3, 1]]'
    note: The diagonal matches. The partners, 2 and 3, don’t.
  format: sort
  prompt: Which of these tables are symmetric, so the same after a flip?
  reference_answer: 'Look across the diagonal: top right and bottom left have to match.'
  difficulty: 2
  case_of: same-after-the-flip
- key: the-other-direction
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - A symmetric matrix has crossed directions.
  - In two dimensions, swap the numbers and flip one sign.
  - Send that arrow through and read off the stretch.
  parts:
  - kind: choice
    ask: Which arrow keeps to its line as well?
    right:
    - '[1, −1]'
    wrong:
    - t: '[1, 0]'
      note: It lands on [3, 1]. It turned.
    - t: '[1, 2]'
      note: It lands on [5, 7]. It turned.
    reply: 'It crosses [1, 1] at a right angle: 1 × 1 + 1 × −1 = 0.'
  - kind: number
    ask: By how much is [1, −1] stretched?
    right: 2
    reply: '[1, −1] lands on [2, −2], and that’s 2 × [1, −1].'
    slips:
    - t: 4
      note: That’s the stretch of [1, 1]. Send [1, −1] through.
  format: steps
  prompt: The matrix [[3, 1], [1, 3]] stretches [1, 1] by 4. Find its other direction.
  reference_answer: '[1, −1] crosses [1, 1] at a right angle. It lands on [2, −2], so its stretch is 2.'
  difficulty: 2
- key: the-other-direction-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - A symmetric matrix has crossed directions.
  - In two dimensions, swap the numbers and flip one sign.
  - Send that arrow through and read off the stretch.
  parts:
  - kind: choice
    ask: Which arrow keeps to its line as well?
    right:
    - '[1, −2]'
    wrong:
    - t: '[1, 2]'
      note: It lands on [10, 8]. The numbers are swapped, and one sign still has to flip.
    - t: '[−2, −1]'
      note: That’s the first direction, pointing backward.
    reply: 'It crosses [2, 1] at a right angle: 2 × 1 + 1 × −2 = 0.'
  - kind: number
    ask: By how much is [1, −2] stretched?
    right: 2
    reply: '[1, −2] lands on [2, −4], and that’s 2 × [1, −2].'
    slips:
    - t: 7
      note: That’s the stretch of [2, 1]. Send [1, −2] through.
  format: steps
  prompt: The matrix [[6, 2], [2, 3]] stretches [2, 1] by 7. Find its other direction.
  reference_answer: '[1, −2] crosses [2, 1] at a right angle. It lands on [2, −4], so its stretch is 2.'
  difficulty: 2
  case_of: the-other-direction
- key: the-other-direction-3
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - A symmetric matrix has crossed directions.
  - In two dimensions, swap the numbers and flip one sign.
  - Send that arrow through and read off the stretch.
  parts:
  - kind: choice
    ask: Which arrow keeps to its line as well?
    right:
    - '[2, −1]'
    wrong:
    - t: '[2, 1]'
      note: It lands on [4, 8]. The numbers are swapped, and one sign still has to flip.
    - t: '[−1, −2]'
      note: That’s the first direction, pointing backward.
    reply: 'It crosses [1, 2] at a right angle: 1 × 2 + 2 × −1 = 0.'
  - kind: number
    ask: By how much is [2, −1] stretched?
    right: 0
    reply: '[2, −1] lands on [0, 0], and that’s 0 × [2, −1].'
    slips:
    - t: 5
      note: That’s the stretch of [1, 2]. Send [2, −1] through.
  format: steps
  prompt: The matrix [[1, 2], [2, 4]] stretches [1, 2] by 5. Find its other direction.
  reference_answer: '[2, −1] crosses [1, 2] at a right angle. It lands on [0, 0], so its stretch is 0.'
  difficulty: 2
  case_of: the-other-direction
- key: the-other-direction-4
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - A symmetric matrix has crossed directions.
  - In two dimensions, swap the numbers and flip one sign.
  - Send that arrow through and read off the stretch.
  parts:
  - kind: choice
    ask: Which arrow keeps to its line as well?
    right:
    - '[1, −1]'
    wrong:
    - t: '[0, 1]'
      note: It lands on [3, 1]. It turned.
    - t: '[2, 2]'
      note: That’s the first direction again, only longer.
    reply: 'It crosses [1, 1] at a right angle: 1 × 1 + 1 × −1 = 0.'
  - kind: number
    ask: By how much is [1, −1] stretched?
    right: -2
    reply: '[1, −1] lands on [−2, 2], and that’s −2 × [1, −1].'
    slips:
    - t: 4
      note: That’s the stretch of [1, 1]. Send [1, −1] through.
  format: steps
  prompt: The matrix [[1, 3], [3, 1]] stretches [1, 1] by 4. Find its other direction.
  reference_answer: '[1, −1] crosses [1, 1] at a right angle. It lands on [−2, 2], so its stretch is −2.'
  difficulty: 2
  case_of: the-other-direction
- key: symmetric-claims
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Try a small symmetric matrix, such as [[2, 1], [1, 2]].
  - Then try one that isn’t symmetric.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Only the crossed directions stay.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which arrow shows it for [[2, 1], [1, 2]]?
    right:
    - '[1, 0]'
    wrong:
    - t: '[1, 1]'
      note: It lands on [3, 3], on its own line.
    - t: '[3, −3]'
      note: It lands on [3, −3]. It didn’t move at all.
    reply: It lands on [2, 1], so it turned.
  format: steps
  prompt: '**Claim:** a symmetric matrix keeps **every** arrow on its own line.'
  reference_answer: Arrows between the two directions get pulled toward the one with the larger stretch.
  difficulty: 2
- key: symmetric-claims-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Try a small symmetric matrix, such as [[2, 1], [1, 2]].
  - Then try one that isn’t symmetric.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever the shape of `A`.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Each number dots two columns, in either order
    wrong:
    - t: '`A` was symmetric to begin with'
      note: It doesn’t have to be. It doesn’t even have to be square.
    - t: Multiplying always makes things symmetric
      note: '`A @ A` often isn’t.'
    reply: Column 1 with column 2 gives the same as column 2 with column 1.
  format: steps
  prompt: '**Claim:** for any table `A`, the table `A.T @ A` is symmetric.'
  reference_answer: The number at row r, column c is column r dotted with column c. A dot product doesn’t care about
    the order.
  difficulty: 2
  case_of: symmetric-claims
- key: symmetric-claims-3
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Try a small symmetric matrix, such as [[2, 1], [1, 2]].
  - Then try one that isn’t symmetric.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Try a stretch and a swap.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - '[[2, 0], [0, 1]] and [[0, 1], [1, 0]]'
    wrong:
    - t: '[[2, 0], [0, 1]] and [[1, 0], [0, 3]]'
      note: Together they’re [[2, 0], [0, 3]]. That’s symmetric.
    - t: '[[1, 0], [0, 1]] and [[2, 1], [1, 2]]'
      note: The first one does nothing.
    reply: Swap first, then stretch, gives [[0, 2], [1, 0]]. 2 and 1 don’t match.
  format: steps
  prompt: '**Claim:** run two symmetric matrices one after the other, and together they’re symmetric.'
  reference_answer: Each one stretches along its own pair of directions. If the pairs differ, the two together can
    turn things.
  difficulty: 2
  case_of: symmetric-claims
- key: symmetric-claims-4
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Try a small symmetric matrix, such as [[2, 1], [1, 2]].
  - Then try one that isn’t symmetric.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: They also have to cross at a right angle.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which matrix breaks it?
    right:
    - '[[2, 1], [0, 1]]'
    wrong:
    - t: '[[3, 0], [0, 1]]'
      note: This one is symmetric.
    - t: '[[0, −1], [1, 0]]'
      note: A quarter turn has no eigenvector at all.
    reply: '[1, 0] stays on its line, and so does [1, −1]. They don’t cross at a right angle.'
  format: steps
  prompt: '**Claim:** a matrix with two eigenvectors is symmetric.'
  reference_answer: Symmetric means crossed directions at a right angle. Two slanted ones aren’t enough.
  difficulty: 2
  case_of: symmetric-claims
- key: why-a-right-angle
  concept: symmetric-matrices
  kind: check
  dimension: application
  code:
  - S u . v = 3 (u . v)
  - u . S v = 1 (u . v)
  - S u . v = u . S v
  - 3 (u . v) = 1 (u . v), so u . v = 1
  solved:
  - Go through it line by line, with the two numbers from the first sentence.
  - 'Ask of each line: does it follow from what stands above it?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: 'Lines 1 to 3 hold: u and v are stretched, and S may change sides. What number is three times itself?'
    reply: 3 × something can only equal 1 × the same thing if it’s 0.
  - kind: fix
    ask: Fix it.
    text: 3 (u . v) = 1 (u . v), so u . v = {{0}}
    tiles:
    - t: '3'
      note: 3 × 3 is 9, and 1 × 3 is 3. They aren’t equal.
    - t: '-1'
      note: 3 × −1 is −3, and 1 × −1 is −1. They aren’t equal.
    reply: 0 is the only number that is three times itself. So u and v cross at a right angle.
  - kind: choice
    ask: Where did the reasoning use that S is symmetric?
    right:
    - Line 3
    wrong:
    - t: Line 1
      note: That only says what u is stretched by.
    - t: Line 2
      note: That only says what v is stretched by.
    reply: For other matrices, S can’t change sides like that.
  format: steps
  prompt: Why do the two directions cross at a right angle? A symmetric matrix S stretches u by 3 and v by 1. One
    line of this reasoning is wrong.
  reference_answer: Only 0 is three times itself, so u · v = 0. Without the symmetry, line 3 fails.
  difficulty: 2
- key: why-a-right-angle-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  code:
  - S u . v = 7 (u . v)
  - u . S v = 7 (u . v)
  - S u . v = u . S v
  - 7 (u . v) = 2 (u . v), so u . v = 0
  solved:
  - Go through it line by line, with the two numbers from the first sentence.
  - 'Ask of each line: does it follow from what stands above it?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 uses the stretch of u, and it’s 7. What is v stretched by?
    reply: v is stretched by 2, not by 7.
  - kind: fix
    ask: Fix it.
    text: u . S v = {{2}} (u . v)
    tiles:
    - t: '14'
      note: The two stretches aren’t multiplied. Only v goes through S here.
    - t: '9'
      note: The two stretches aren’t added. Only v goes through S here.
    reply: Now the two sides say 7 times and 2 times the same number.
    slips:
    - t: u . S v = 7 (u . v)
      note: That’s the stretch of u.
  - kind: choice
    ask: What if both stretches were 7?
    right:
    - Then u and v could cross at any angle
    wrong:
    - t: Then u · v would still have to be 0
      note: 'Try [[7, 0], [0, 7]]: it stretches every arrow by 7.'
    - t: Then S wouldn’t be symmetric
      note: '[[7, 0], [0, 7]] is symmetric.'
    reply: 7 × something = 7 × the same thing is always true, so it says nothing.
  format: steps
  prompt: Why do the two directions cross at a right angle? A symmetric matrix S stretches u by 7 and v by 2. One
    line of this reasoning is wrong.
  reference_answer: 7 (u · v) = 2 (u · v) forces u · v = 0. With two equal stretches, every direction works, and
    you may pick two that cross.
  difficulty: 2
  case_of: why-a-right-angle
- key: run-it-by-shadows
  concept: symmetric-matrices
  kind: check
  dimension: application
  confidence: true
  solved:
  - Cast the arrow on each crossed direction.
  - Stretch each shadow by its own number.
  - Add the two up.
  parts:
  - kind: choice
    ask: What are its shadows, first on [1, 1], then on [1, −1]?
    right:
    - '[3, 3] and [2, −2]'
    wrong:
    - t: '[6, 6] and [4, −4]'
      note: Together they have to make [5, 1] again. Divide by the arrow dotted with itself.
    - t: '[2, −2] and [3, 3]'
      note: Those are swapped. The first one has to lie along [1, 1].
    reply: 6 / 2 of [1, 1], and 4 / 2 of [1, −1]. Together they’re [5, 1].
  - kind: number
    ask: How far across does it land?
    right: 16
    reply: 4 × [3, 3] + 2 × [2, −2] = [16, 8].
    slips:
    - t: 20
      note: That stretches the whole arrow by 4. Each shadow has its own number.
  - kind: number
    ask: And how far up?
    right: 8
    reply: 12 − 4 = 8.
  format: steps
  prompt: A symmetric matrix stretches [1, 1] by 4 and [1, −1] by 2. Where does it send [5, 1]?
  reference_answer: The shadows [3, 3] and [2, −2] become [12, 12] and [4, −4]. Together that’s [16, 8].
  difficulty: 2
- key: run-it-by-shadows-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  confidence: true
  solved:
  - Cast the arrow on each crossed direction.
  - Stretch each shadow by its own number.
  - Add the two up.
  parts:
  - kind: choice
    ask: What are its shadows, first on [2, 1], then on [1, −2]?
    right:
    - '[4, 2] and [1, −2]'
    wrong:
    - t: '[8, 4] and [2, −4]'
      note: Together they have to make [5, 0] again. Divide by the arrow dotted with itself.
    - t: '[1, −2] and [4, 2]'
      note: Those are swapped. The first one has to lie along [2, 1].
    reply: 10 / 5 of [2, 1], and 5 / 5 of [1, −2]. Together they’re [5, 0].
  - kind: number
    ask: How far across does it land?
    right: 30
    reply: 7 × [4, 2] + 2 × [1, −2] = [30, 10].
    slips:
    - t: 35
      note: That stretches the whole arrow by 7. Each shadow has its own number.
  - kind: number
    ask: And how far up?
    right: 10
    reply: 14 − 4 = 10.
  format: steps
  prompt: A symmetric matrix stretches [2, 1] by 7 and [1, −2] by 2. Where does it send [5, 0]?
  reference_answer: The shadows [4, 2] and [1, −2] become [28, 14] and [2, −4]. Together that’s [30, 10].
  difficulty: 2
  case_of: run-it-by-shadows
- key: run-it-by-shadows-3
  concept: symmetric-matrices
  kind: check
  dimension: application
  confidence: true
  solved:
  - Cast the arrow on each crossed direction.
  - Stretch each shadow by its own number.
  - Add the two up.
  parts:
  - kind: choice
    ask: What are its shadows, first on [1, 1], then on [1, −1]?
    right:
    - '[2, 2] and [3, −3]'
    wrong:
    - t: '[4, 4] and [6, −6]'
      note: Together they have to make [5, −1] again. Divide by the arrow dotted with itself.
    - t: '[3, −3] and [2, 2]'
      note: Those are swapped. The first one has to lie along [1, 1].
    reply: 4 / 2 of [1, 1], and 6 / 2 of [1, −1]. Together they’re [5, −1].
  - kind: number
    ask: How far across does it land?
    right: 9
    reply: 3 × [2, 2] + 1 × [3, −3] = [9, 3].
    slips:
    - t: 15
      note: That stretches the whole arrow by 3. Each shadow has its own number.
  - kind: number
    ask: And how far up?
    right: 3
    reply: 6 − 3 = 3.
  format: steps
  prompt: A symmetric matrix stretches [1, 1] by 3 and [1, −1] by 1. Where does it send [5, −1]?
  reference_answer: The shadows [2, 2] and [3, −3] become [6, 6] and [3, −3]. Together that’s [9, 3].
  difficulty: 2
  case_of: run-it-by-shadows
- key: both-ways
  concept: symmetric-matrices
  kind: check
  dimension: application
  code:
  - friends = np.zeros((3, 3))
  - 'for a, b in [(0, 1), (1, 2)]:'
  - '    friends[a, b] = 1'
  - 'print((friends == friends.T).all())   # False'
  solved:
  - Write the small table down by hand.
  - Is it the same after a flip?
  - Look for the line that breaks that.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Line 1 makes an empty table, and line 2 goes through the pairs. Which line writes into the table?
    reply: Line 3 writes 0 with 1, and never 1 with 0.
  - kind: fix
    ask: Fix it.
    text: friends[a, b] = friends[{{b, a}}] = 1
    tiles:
    - t: a, a
      note: That puts people down as their own friends.
    - t: a, b
      note: That writes the same spot twice.
    reply: Every pair goes in twice, once on each side of the diagonal.
    typed:
    - friends[b, a] = friends[a, b] = 1
    slips:
    - t: friends[b, a] = 1
      note: Now only the other side gets written.
  - kind: choice
    ask: What’s wrong with the table?
    right:
    - Half of it was never filled
    wrong:
    - t: Friendship isn’t symmetric
      note: The task says that it goes both ways.
    - t: It should have one more row
      note: Three people, three rows, three columns.
    reply: The spots below the diagonal stayed 0.
  format: steps
  prompt: Friendship goes both ways, so this table should be symmetric. It isn’t.
  reference_answer: 'A pair has two spots in the table: [a, b] and [b, a].'
  difficulty: 2
- key: both-ways-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  code:
  - pairs = np.array([[5, 4], [2, 5]])
  - both = (pairs + pairs) / 2
  - 'print(both)               # [[5. 4.] [2. 5.]]'
  solved:
  - Write the small table down by hand.
  - Is it the same after a flip?
  - Look for the line that breaks that.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'Line 1 is what they said: 4 in one order, 2 in the other. Which line should mix the two?'
    reply: Line 2 averages the table with itself, so nothing changes.
  - kind: fix
    ask: Fix it.
    text: both = (pairs + {{pairs.T}}) / 2
    tiles:
    - t: pairs * 2
      note: That makes everything one and a half times as big.
    - t: pairs[0]
      note: That adds the first row to every row.
    reply: 4 and 2 become 3 and 3.
    typed:
    - both = (pairs.T + pairs) / 2
    - both = 0.5 * (pairs + pairs.T)
    - both = pairs / 2 + pairs.T / 2
    slips:
    - t: both = pairs @ pairs.T
      note: That’s symmetric too, but it isn’t an average.
    - t: both = (pairs - pairs.T) / 2
      note: 'That gives half the difference: 1 and −1.'
  - kind: choice
    ask: Why is a table plus its flip symmetric?
    right:
    - Partners add up the same in either order
    wrong:
    - t: The flip fixes wrong ratings
      note: It only trades places.
    - t: Dividing by 2 evens it out
      note: Without the division it’s just as symmetric.
    reply: 4 + 2 = 2 + 4.
  format: steps
  prompt: Two people rated how well films go together, once in each order. Their table should become symmetric by
    averaging the two orders.
  reference_answer: '`A + A.T` puts both partners into both spots.'
  difficulty: 2
  case_of: both-ways
- key: symmetric-recall-1
  concept: symmetric-matrices
  kind: end_check
  stage: recall
  dimension: application
  answer: 7
  tolerance: 0
  format: numeric
  prompt: A table says how well each pair of friends gets along, so it’s symmetric. Row 2 is [1, 0, 7]. What stands
    in row 3, column 2?
  reference_answer: Row 3, column 2 is the same pair as row 2, column 3.
  difficulty: 2
- key: symmetric-recall-2
  concept: symmetric-matrices
  kind: end_check
  stage: recall
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: A symmetric matrix stretches [1, 1] by 4 and leaves [1, −1] as it is. Where does [2, 0] land? Give the
    first number.
  reference_answer: '[2, 0] = [1, 1] + [1, −1]. That lands on [4, 4] + [1, −1] = [5, 3].'
  difficulty: 2
- key: symmetric-apply-1
  concept: symmetric-matrices
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{3}}, {{1}}]'
  decoys:
  - '5'
  - '0'
  format: blanks
  prompt: A symmetric matrix has the top row [5, 3]. Its bottom right number is 1. What is its bottom row?
  reference_answer: The 3 at the top right has its partner at the bottom left.
  difficulty: 2
- key: symmetric-distinguish-1
  concept: symmetric-matrices
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Possible:
    - '[1, −3]'
    - '[−2, 6]'
    Impossible:
    - '[1, 3]'
    - '[3, −1]'
  replies:
  - piece: '[−2, 6]'
    note: −6 + 6 = 0.
  - piece: '[3, −1]'
    note: 9 − 1 = 8. Swap the numbers as well.
  format: sort
  prompt: One direction of a symmetric matrix is [3, 1]. The stretches differ. Which arrows can be its other direction?
  reference_answer: Its dot product with [3, 1] has to be 0.
  difficulty: 3
- key: symmetric-transfer-1
  concept: symmetric-matrices
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: A road that’s one-way
    correct: true
  - text: A new town
    note: It adds a row and a column, and the table can stay symmetric.
  - text: Heavier rain everywhere
    note: Both ways get slower.
  format: choice
  prompt: A travel app keeps a table of driving times between towns. One day it’s no longer symmetric. What could
    be the reason?
  reference_answer: There and back now take different roads.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: transpose -->
<!-- short -->

<!-- task: back-to-the-flip -->

<!-- task: back-to-staying-on-the-line -->

<!-- task: back-to-shadows -->

## Same after the flip {#symmetric}
<!-- locator: Idea 2 -->
<!-- concept: symmetric-matrices -->
<!-- short -->

Maya and Leo talk about films a lot. Each week, both keep 2 parts of their own taste and take 1 part from the other.

What Maya takes from Leo is what Leo takes from Maya. So the table is the same after a flip: **[[2, 1], [1, 2]]**.

<!-- figure: 1 -->

### Look for the quiet arrows
Most arrows get turned a little. Two lines stay put.

<!-- figure: 2 -->

### Two lines that cross
[1, 1] gets three times as long. [1, −1] stays as it is. Everything else turns.

You know arrows like these: they’re its eigenvectors.

<!-- figure: 3 -->

<!-- task: same-after-the-flip -->

<!-- task: the-other-direction -->

<!-- task: why-a-right-angle -->

## Split, stretch, add {#stretch}
<!-- locator: Idea 3 -->
<!-- concept: symmetric-matrices -->
<!-- short -->

### Easier than changing axes
You can run any matrix with enough eigenvectors by changing to their axes and back. Here the axes cross at a right angle, so projections do the job: split the arrow, stretch each part, add.

<!-- figure: 4 -->

<!-- task: run-it-by-shadows -->

<!-- task: symmetric-claims -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: symmetric-matrices -->
<!-- short -->

<!-- task: both-ways -->

### Tell a friend
A matrix that’s the same after a flip only stretches, along lines that cross at right angles.

Next puzzle: a table of ratings isn’t symmetric, and not even square. **Can you still take it apart into simple stretches?**

## Same after the flip {#full-symmetric}
<!-- locator: Full text -->

A matrix is **symmetric** if it’s the same after a flip: the number at row r, column c equals the one at row c, column r. Tables of distances are like that. So is any table that compares a list with itself, where the order of the two doesn’t matter.

Symmetric matrices are the calm ones. They never twist: there’s no spin in them, only two stretches. An arrow between the two directions does turn, but only because one part of it grows more than the other. Other matrices can run out of eigenvectors. These always have enough, and you can pick them so that they cross at right angles. Along each of them, the matrix only stretches.

For [[2, 1], [1, 2]], the crossed directions are [1, 1], which gets 3 times as long, and [1, −1], which stays as it is.

**Why a right angle?** Say S stretches u by 3 and v by 1. Then S u · v is 3 times u · v. And u · S v is 1 times u · v. For a symmetric matrix, S may change sides in a dot product, so the two are equal. But the only number that is three times itself is 0. So u · v = 0.

One recipe makes a symmetric matrix from any table: `A.T @ A`. Its numbers are the columns of A dotted with each other, and a dot product doesn’t care about the order. You’ll need this one soon.

## Split, stretch, add {#full-stretch}
<!-- locator: Full text -->

Crossed directions and shadows belong together. On lines that cross at a right angle, the shadows of an arrow add up to the arrow.

So here’s a second way to run a symmetric matrix:

1. Project the arrow onto each crossed direction. (We also say: cast its shadow.)
2. Stretch each shadow by the number that belongs to that direction.
3. Add them up.

[4, 2] on [1, 1] and [1, −1] gives [3, 3] and [1, −1]. The matrix [[2, 1], [1, 2]] makes that 3 × [3, 3] + 1 × [1, −1] = [10, 8]. Send [4, 2] through the matrix and you get the same.

Why bother? Because running it a hundred times is just as easy. The first shadow grows by 3 a hundred times, the second stays. You also see what happens in the long run: the part with the largest stretch wins, and the arrow points more and more that way.

And you see which parts are worth keeping. If one stretch is 1,000 and the other is 0.1, you can forget the second shadow and hardly miss it. The next lessons live from this.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Symmetric matrices](https://understandinglinearalgebra.org/sec-symmetric-matrices.html) in Understanding Linear Algebra by David Austin, an open textbook that starts from the same picture of crossed directions.
