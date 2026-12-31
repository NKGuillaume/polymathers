---
slug: arrows-that-dont-turn
title: 'Eigenvectors: no turning'
objectives:
- Tell an arrow that is only stretched from one that turns
- Read the stretch factor off, minus sign included
- Check in code whether an arrow stays on its line
concepts:
- eigenvectors-and-eigenvalues
exercises:
- key: back-to-new-numbers
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - So many [1, 1], plus 1 × [1, −1], make [4, 2].
  parts:
  - kind: number
    ask: The missing number?
    right: 3
    reply: 3 × [1, 1] + 1 × [1, −1] = [4, 2].
    slips:
    - t: 4
      note: That’s an old number. How many [1, 1] go in?
  format: steps
  prompt: The new axes are [1, 1] and [1, −1]. The film [4, 2] is [?, 1] on them. What’s the missing number?
  reference_answer: The film is [3, 1] on the new axes.
  difficulty: 2
- key: back-to-new-numbers-2
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - So many [2, 1], plus 2 × [0, 1], make [6, 5].
  parts:
  - kind: number
    ask: The missing number?
    right: 3
    reply: 3 × [2, 1] + 2 × [0, 1] = [6, 5].
    slips:
    - t: 6
      note: The axis has 2 across, so fewer fit.
  format: steps
  prompt: The new axes are [2, 1] and [0, 1]. The film [6, 5] is [?, 2] on them. What’s the missing number?
  reference_answer: The film is [3, 2] on the new axes.
  difficulty: 2
  case_of: back-to-new-numbers
- key: back-to-new-numbers-3
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - So many [1, 3], plus 1 × [1, 0], make [3, 6].
  parts:
  - kind: number
    ask: The missing number?
    right: 2
    reply: 2 × [1, 3] + 1 × [1, 0] = [3, 6].
    slips:
    - t: 6
      note: The axis has 3 up, so fewer fit.
  format: steps
  prompt: The new axes are [1, 3] and [1, 0]. The film [3, 6] is [?, 1] on them. What’s the missing number?
  reference_answer: The film is [2, 1] on the new axes.
  difficulty: 2
  case_of: back-to-new-numbers
- key: back-to-going-back
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - So many of the first axis, plus so many of the second.
  parts:
  - kind: choice
    ask: The old numbers?
    right:
    - '[4, 4]'
    wrong:
    - t: '[4, 0]'
      note: Those are the new numbers. The other person would read them as old ones.
    - t: '[2, 2]'
      note: 2 × [1, 1] would be 2 on the new axes.
    reply: 4 × [1, 1] and none of [1, −1].
  format: steps
  prompt: The new axes are [1, 1] and [1, −1]. After a change, a film is [4, 0] on the **new** axes. What do you
    tell someone who uses the old ones?
  reference_answer: 4 × [1, 1] and none of [1, −1].
  difficulty: 2
- key: back-to-going-back-2
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - So many of the first axis, plus so many of the second.
  parts:
  - kind: choice
    ask: The old numbers?
    right:
    - '[3, −3]'
    wrong:
    - t: '[0, 3]'
      note: Those are the new numbers. The other person would read them as old ones.
    - t: '[3, 3]'
      note: The second axis goes down as it goes across.
    reply: None of [1, 1] and 3 × [1, −1].
  format: steps
  prompt: The new axes are [1, 1] and [1, −1]. After a change, a film is [0, 3] on the **new** axes. What do you
    tell someone who uses the old ones?
  reference_answer: None of [1, 1] and 3 × [1, −1].
  difficulty: 2
  case_of: back-to-going-back
- key: back-to-going-back-3
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - So many of the first axis, plus so many of the second.
  parts:
  - kind: choice
    ask: The old numbers?
    right:
    - '[2, 5]'
    wrong:
    - t: '[2, 1]'
      note: Those are the new numbers. The other person would read them as old ones.
    - t: '[4, 1]'
      note: 2 × [1, 2] is [2, 4]. Then add [0, 1].
    reply: 2 × [1, 2] + 1 × [0, 1].
  format: steps
  prompt: The new axes are [1, 2] and [0, 1]. After a change, a film is [2, 1] on the **new** axes. What do you
    tell someone who uses the old ones?
  reference_answer: 2 × [1, 2] + 1 × [0, 1].
  difficulty: 2
  case_of: back-to-going-back
- key: back-to-the-landing-spot
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [0, 3]])
  solved:
  - Each row of A meets the arrow.
  - Or take so many of the first column, plus so many of the second.
  parts:
  - kind: choice
    ask: Its new spot?
    right:
    - '[4, 6]'
    wrong:
    - t: '[2, 7]'
      note: That reads the rows of A as landing spots. They’re the columns.
    - t: '[3, 5]'
      note: That adds instead of multiplying.
    reply: 1 × [2, 0] + 2 × [1, 3] = [4, 6].
  format: steps
  prompt: Where does [1, 2] land?
  reference_answer: It lands on [4, 6].
  difficulty: 2
- key: back-to-the-landing-spot-2
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 4], [2, 0]])
  solved:
  - Each row of A meets the arrow.
  - Or take so many of the first column, plus so many of the second.
  parts:
  - kind: choice
    ask: Its new spot?
    right:
    - '[6, 4]'
    wrong:
    - t: '[4, 8]'
      note: That reads the rows of A as landing spots. They’re the columns.
    - t: '[5, 2]'
      note: That’s one of each column. You need two of the first.
    reply: 2 × [1, 2] + 1 × [4, 0] = [6, 4].
  format: steps
  prompt: Where does [2, 1] land?
  reference_answer: It lands on [6, 4].
  difficulty: 2
  case_of: back-to-the-landing-spot
- key: back-to-the-landing-spot-3
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - A = np.array([[0, -1], [1, 0]])
  solved:
  - Each row of A meets the arrow.
  - Or take so many of the first column, plus so many of the second.
  parts:
  - kind: choice
    ask: Its new spot?
    right:
    - '[−1, 3]'
    wrong:
    - t: '[1, −3]'
      note: That turns the other way. Read the columns from the top down.
    - t: '[3, 1]'
      note: It’s a quarter turn, so nothing stays where it is.
    reply: 3 × [0, 1] + 1 × [−1, 0] = [−1, 3].
  format: steps
  prompt: Where does [3, 1] land?
  reference_answer: It lands on [−1, 3].
  difficulty: 2
  case_of: back-to-the-landing-spot
- key: does-it-turn
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[4, 1], [2, 3]])
  confidence: true
  solved:
  - 'Send the arrow through: so many of the first column, plus so many of the second.'
  - Is the result the same arrow, times one number?
  - Both places need the same factor.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 5
    reply: 1 × 4 + 1 × 1 = 5.
    slips:
    - t: 6
      note: That reads the first column as a row. The top row is what makes the first number.
  - kind: number
    ask: And how far up?
    right: 5
    reply: So it lands on [5, 5].
    slips:
    - t: 4
      note: That uses the second column as a row. Take the bottom row.
  - kind: choice
    ask: Does A turn it?
    right:
    - No, it only gets multiplied by 5
    wrong:
    - t: Yes, it points another way now
      note: '[5, 5] and [1, 1] lie on one line.'
    - t: No, it only gets multiplied by 2
      note: 2 × [1, 1] would be [2, 2].
    reply: '[5, 5] is 5 × [1, 1].'
  format: steps
  prompt: Send [1, 1] through A.
  reference_answer: '[1, 1] lands on [5, 5]. That’s 5 × [1, 1], so it’s an eigenvector with the eigenvalue 5.'
  difficulty: 2
- key: does-it-turn-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 3], [2, 2]])
  confidence: true
  solved:
  - 'Send the arrow through: so many of the first column, plus so many of the second.'
  - Is the result the same arrow, times one number?
  - Both places need the same factor.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 1
    reply: 1 × 1 + 0 × 3 = 1.
  - kind: number
    ask: And how far up?
    right: 2
    reply: So it lands on [1, 2].
    slips:
    - t: 3
      note: That uses the second column as a row. Take the bottom row.
  - kind: choice
    ask: Does A turn it?
    right:
    - Yes, it points another way now
    wrong:
    - t: No, it only got longer
      note: 'It got longer, and it turned: [1, 0] was flat, and [1, 2] isn’t.'
    - t: No, its first number is still 1
      note: Both numbers have to grow by the same factor.
    reply: '[1, 2] isn’t [1, 0] times one number.'
  format: steps
  prompt: Send [1, 0] through A.
  reference_answer: '[1, 0] lands on [1, 2]. It turned, so it isn’t an eigenvector.'
  difficulty: 2
  case_of: does-it-turn
- key: does-it-turn-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 2], [2, 1]])
  confidence: true
  solved:
  - 'Send the arrow through: so many of the first column, plus so many of the second.'
  - Is the result the same arrow, times one number?
  - Both places need the same factor.
  parts:
  - kind: number
    ask: How far across does it land?
    right: -1
    reply: 1 × 1 + −1 × 2 = −1.
  - kind: number
    ask: And how far up?
    right: 1
    reply: So it lands on [−1, 1].
  - kind: choice
    ask: Does A turn it?
    right:
    - No, it only gets multiplied by −1
    wrong:
    - t: Yes, it points another way now
      note: It points right back along its own line. That counts as not turning.
    - t: No, it only gets multiplied by 1
      note: 'Look at the signs: they traded places.'
    reply: '[−1, 1] is −1 × [1, −1].'
  format: steps
  prompt: Send [1, −1] through A.
  reference_answer: '[1, −1] lands on [−1, 1]. That’s −1 × [1, −1], so it’s an eigenvector with the eigenvalue −1.'
  difficulty: 2
  case_of: does-it-turn
- key: does-it-turn-4
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[3, 2], [1, 2]])
  confidence: true
  solved:
  - 'Send the arrow through: so many of the first column, plus so many of the second.'
  - Is the result the same arrow, times one number?
  - Both places need the same factor.
  parts:
  - kind: number
    ask: How far across does it land?
    right: 4
    reply: 2 × 3 + −1 × 2 = 4.
    slips:
    - t: 5
      note: That reads the first column as a row. The top row is what makes the first number.
  - kind: number
    ask: And how far up?
    right: 0
    reply: So it lands on [4, 0].
    slips:
    - t: 2
      note: That uses the second column as a row. Take the bottom row.
  - kind: choice
    ask: Does A turn it?
    right:
    - Yes, it points another way now
    wrong:
    - t: No, it only got longer
      note: 'It did get longer, and it left its line: [2, −1] went down, and it lands on the flat axis.'
    - t: No, one number doubled
      note: Both numbers have to grow by the same factor.
    reply: '[4, 0] isn’t [2, −1] times one number.'
  format: steps
  prompt: Send [2, −1] through A.
  reference_answer: '[2, −1] lands on [4, 0]. It turned, so it isn’t an eigenvector.'
  difficulty: 2
  case_of: does-it-turn
- key: stretched-or-turned
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  groups:
    Only stretched:
    - '[1, 0]'
    - '[0, −5]'
    Turned as well:
    - '[1, 1]'
    - '[2, −1]'
  replies:
  - piece: '[1, 1]'
    note: It lands on [3, 2]. The two numbers grew by different factors.
  - piece: '[0, −5]'
    note: 'It lands on [0, −10]: twice itself.'
  format: sort
  prompt: '`A = np.array([[3, 0], [0, 2]])` triples the width and doubles the height. What happens to each arrow?'
  reference_answer: Only the two axes keep their direction. Anything in between tips toward the stronger one.
  difficulty: 2
- key: stretched-or-turned-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  groups:
    Stays on its own line:
    - '[3, 0]'
    - '[0, 2]'
    Leaves its line:
    - '[1, 1]'
    - '[−2, 1]'
  replies:
  - piece: '[3, 0]'
    note: It lands on [−3, 0]. That’s −1 times itself.
  - piece: '[1, 1]'
    note: It lands on [−1, 1].
  format: sort
  prompt: 'A mirror trades left and right: `A = np.array([[-1, 0], [0, 1]])`. What happens to each arrow?'
  reference_answer: What lies flat gets turned right around, with the eigenvalue −1. What stands upright stays,
    with the eigenvalue 1.
  difficulty: 2
  case_of: stretched-or-turned
- key: stretched-or-turned-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  groups:
    Only stretched:
    - '[2, 2]'
    - '[−3, −3]'
    - '[4, −4]'
    Turned as well:
    - '[1, 0]'
    - '[2, 1]'
  replies:
  - piece: '[−3, −3]'
    note: It lands on [−9, −9], which is 3 times itself.
  - piece: '[1, 0]'
    note: It lands on [2, 1]. Longer, and turned.
  format: sort
  prompt: '`A = np.array([[2, 1], [1, 2]])`. What happens to each arrow?'
  reference_answer: Everything on the lines through [1, 1] and [1, −1] stays on its line. Everything else turns.
  difficulty: 2
  case_of: stretched-or-turned
- key: eigen-claims
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Think of turns, mirrors, stretches and leans.
  - Follow a few arrows by hand.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Some turn everything.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which one leaves no arrow on its line?
    right:
    - A quarter turn
    wrong:
    - t: A mirror
      note: Arrows along the mirror line stay put.
    - t: Doubling everything
      note: Then every arrow stays on its line.
    reply: Every arrow ends up at a right angle to where it was.
  format: steps
  prompt: '**Claim:** every matrix has some arrow that it doesn’t turn.'
  reference_answer: A quarter turn turns every arrow. So a matrix can have no such direction at all.
  difficulty: 2
- key: eigen-claims-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Think of turns, mirrors, stretches and leans.
  - Follow a few arrows by hand.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: It’s about the line, not the length.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - 5 times as much in, 5 times as much out
    wrong:
    - t: '[5, 10] is longer'
      note: Longer or shorter, the line is what counts.
    - t: 5 is an eigenvalue
      note: The 5 is only how much of the arrow you take.
    reply: So [5, 10] lands on the same multiple of itself.
  format: steps
  prompt: '**Claim:** if [1, 2] is an eigenvector, so is [5, 10].'
  reference_answer: Every stretch of an eigenvector is one too, with the same eigenvalue.
  difficulty: 2
  case_of: eigen-claims
- key: eigen-claims-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Think of turns, mirrors, stretches and leans.
  - Follow a few arrows by hand.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It also has to stay on its line.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which example breaks it?
    right:
    - '[1, 0] lands on [2, 1]'
    wrong:
    - t: '[1, 1] lands on [3, 3]'
      note: That one is an eigenvector.
    - t: '[2, 0] lands on [1, 0]'
      note: It’s shorter, and it is an eigenvector.
    reply: Longer, and it points another way.
  format: steps
  prompt: '**Claim:** an arrow that gets longer is an eigenvector.'
  reference_answer: Length says nothing. Look at the direction.
  difficulty: 2
  case_of: eigen-claims
- key: eigen-claims-4
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Think of turns, mirrors, stretches and leans.
  - Follow a few arrows by hand.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Flat machines have one.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What does it mean?
    right:
    - Some arrow lands on [0, 0]
    wrong:
    - t: The arrow is [0, 0]
      note: '[0, 0] itself never counts, or every number would be an eigenvalue.'
    - t: Nothing changes
      note: That’s the eigenvalue 1.
    reply: 0 times itself. That’s the null space from the last unit.
  format: steps
  prompt: '**Claim:** an eigenvalue can be 0.'
  reference_answer: An eigenvector with the eigenvalue 0 is an arrow in the null space.
  difficulty: 2
  case_of: eigen-claims
- key: does-it-stay-on-its-line
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [1, 2]])
  - v = np.array([1, 0])
  - 'out = A @ v                       # [2 1]'
  - is_eigen = np.linalg.norm(out) > np.linalg.norm(v)
  - 'print(is_eigen)                   # True'
  solved:
  - Send the arrow through by hand first.
  - Is the result one number times the arrow, in both places?
  - Which line decides?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: '[1, 0] lands on [2, 1], just as line 3 says. Which line makes the wrong call?'
    reply: Line 4 only compares lengths.
  - kind: fix
    ask: Fix it.
    text: is_eigen = np.isclose({{v[0] * out[1] - v[1] * out[0]}}, 0)
    tiles:
    - t: out[0] - v[0]
      note: That only looks at how far across they are.
    - t: v @ out
      note: That’s 0 for a right angle, not for one line.
    reply: That’s the area between the two arrows. 0 means one line. Here it’s 1.
    typed:
    - is_eigen = np.isclose(out[0] * v[1] - out[1] * v[0], 0)
    - is_eigen = np.linalg.matrix_rank([v, out]) == 1
    - is_eigen = np.linalg.matrix_rank(np.array([v, out])) == 1
    - is_eigen = np.isclose(np.linalg.det([v, out]), 0)
    slips:
    - t: is_eigen = np.allclose(out, v)
      note: That only finds the factor 1.
    - t: is_eigen = np.allclose(out, 2 * v)
      note: That only finds the factor 2.
  - kind: choice
    ask: Why did it say True?
    right:
    - Longer isn’t the same as straight on
    wrong:
    - t: It looks at one number only
      note: Both numbers are compared here.
    - t: A minus isn’t a turn
      note: The sign isn’t what goes wrong here.
    - t: It checks for the factor 1 only
      note: Any factor is allowed here.
    reply: It did get longer. It also left its line.
  format: steps
  prompt: '`is_eigen` should say whether A keeps an arrow on its line. [1, 0] turns, and it says True.'
  reference_answer: 'Compare directions, not lengths: two arrows on one line have the area 0 between them.'
  difficulty: 2
- key: does-it-stay-on-its-line-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [2, 3]])
  - v = np.array([1, 1])
  - 'k = (A @ v)[0] / v[0]             # 3.0'
  - is_eigen = (A @ v)[0] == k * v[0]
  - 'print(is_eigen)                   # True'
  solved:
  - Send the arrow through by hand first.
  - Is the result one number times the arrow, in both places?
  - Which line decides?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: '[1, 1] lands on [3, 5], and 3 is a fair first guess for the factor. Which line checks the guess?'
    reply: k was made from the first numbers, so the first numbers always fit.
  - kind: fix
    ask: Fix it.
    text: is_eigen = np.allclose(A @ v, {{k * v}})
    tiles:
    - t: k
      note: That asks whether both numbers are k. [1, 2] lands on [4, 8], 4 times itself, and it would fail.
    - t: v
      note: That only finds the factor 1.
    reply: 3 × [1, 1] is [3, 3], and [1, 1] landed on [3, 5]. So it says False.
    typed:
    - is_eigen = np.allclose(k * v, A @ v)
    - is_eigen = (A @ v)[1] == k * v[1]
    - is_eigen = np.isclose((A @ v)[1], k * v[1])
    - is_eigen = np.allclose(A @ v - k * v, 0)
    slips:
    - t: is_eigen = k > 0
      note: That says nothing about the second number.
  - kind: choice
    ask: Why did it say True?
    right:
    - It looks at one number only
    wrong:
    - t: Longer isn’t the same as straight on
      note: It doesn’t go by length here.
    - t: A minus isn’t a turn
      note: The sign isn’t what goes wrong here.
    - t: It checks for the factor 1 only
      note: Any factor is allowed here.
    reply: The first number tripled. The second one grew five times.
  format: steps
  prompt: '`is_eigen` should say whether A keeps an arrow on its line. [1, 1] turns, and it says True.'
  reference_answer: The factor has to be the same in every place, so compare the whole arrow.
  difficulty: 2
  case_of: does-it-stay-on-its-line
- key: does-it-stay-on-its-line-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 2], [2, 1]])
  - v = np.array([1, -1])
  - 'out = A @ v                       # [-1  1]'
  - k = np.linalg.norm(out) / np.linalg.norm(v)
  - 'print(np.allclose(out, k * v))    # False'
  solved:
  - Send the arrow through by hand first.
  - Is the result one number times the arrow, in both places?
  - Which line decides?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: '[1, −1] lands on [−1, 1], which is −1 times itself. What does the program take for the factor?'
    reply: A length is never below 0, so k comes out as 1.
  - kind: fix
    ask: Fix it.
    text: k = {{out[0] / v[0]}}
    tiles:
    - t: out[0] + v[0]
      note: The factor multiplies. It doesn’t add.
    - t: abs(out[0] / v[0])
      note: That loses the sign again.
    reply: −1 / 1 = −1, and −1 × [1, −1] is [−1, 1].
    typed:
    - k = out[1] / v[1]
    - k = (v @ out) / (v @ v)
    - k = v @ out / (v @ v)
    slips:
    - t: k = np.linalg.norm(out - v)
      note: That’s how far the tip moved.
  - kind: choice
    ask: Why did it say False?
    right:
    - A minus isn’t a turn
    wrong:
    - t: Longer isn’t the same as straight on
      note: This arrow didn’t get longer, and it did stay on its line.
    - t: It looks at one number only
      note: Both numbers are compared here.
    - t: It checks for the factor 1 only
      note: A factor of 2 or 3 would pass too. Which kind never can?
    reply: It points right back along its own line. The factor is −1.
  format: steps
  prompt: '`is_eigen` should say whether A keeps an arrow on its line. [1, −1] does, and it says False.'
  reference_answer: A length can’t tell you the sign. Divide one number by the other.
  difficulty: 2
  case_of: does-it-stay-on-its-line
- key: does-it-stay-on-its-line-4
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[3, 1], [0, 2]])
  - v = np.array([1, -1])
  - 'print(A @ v)                      # [ 2 -2]'
  - 'print(np.allclose(A @ v, 2 * v))  # True'
  solved:
  - Send the arrow through by hand first.
  - Is the result one number times the arrow, in both places?
  - Which line decides?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: What does the last line tell you?
    right:
    - '[1, −1] is only stretched, by 2'
    wrong:
    - t: 2 is the only eigenvalue
      note: '3 is one as well: [1, 0] lands on [3, 0].'
    - t: Every arrow gets doubled
      note: '[1, 0] gets tripled.'
    reply: It lands on [2, −2], which is 2 × [1, −1].
  format: steps
  prompt: The program checks a guess that somebody made by hand.
  reference_answer: '[1, −1] is an eigenvector with the eigenvalue 2.'
  difficulty: 2
  case_of: does-it-stay-on-its-line
- key: eigen-recall-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: recall
  dimension: recall
  text: It {{stretches}} the arrow and never {{turns}} it off its line.
  decoys:
  - adds to
  - doubles
  format: blanks
  prompt: What does a matrix do to one of its eigenvectors?
  reference_answer: The stretch factor is the eigenvalue. A negative one points it back along the same line.
  difficulty: 1
- key: eigen-recall-2
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: recall
  dimension: recall
  text: '{{4}}'
  decoys:
  - '2'
  - '6'
  - '8'
  format: blanks
  prompt: A sends [2, 1] to [8, 4]. What is the eigenvalue?
  reference_answer: '[8, 4] is 4 × [2, 1].'
  difficulty: 1
- key: eigen-apply-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: -6
  tolerance: 0
  format: numeric
  prompt: '[1, 3] is an eigenvector with the eigenvalue −2. What is the **second** number of A @ [1, 3]?'
  reference_answer: −2 × [1, 3] = [−2, −6].
  difficulty: 2
- key: eigen-distinguish-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Eigenvector:
    - '[1, 2] to [3, 6]'
    - '[4, 0] to [−4, 0]'
    - '[1, −1] to [0, 0]'
    Not one:
    - '[1, 0] to [1, 1]'
    - '[2, 1] to [4, 3]'
  replies:
  - piece: '[1, −1] to [0, 0]'
    note: 0 times itself, so the eigenvalue is 0.
  - piece: '[2, 1] to [4, 3]'
    note: The first number doubled, and the second tripled.
  format: sort
  prompt: A sends each arrow on the left to the spot on the right. Which ones are eigenvectors?
  reference_answer: Both numbers need the same factor.
  difficulty: 2
- key: eigen-transfer-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: A flagpole standing upright
    correct: true
  - text: A slanted roof
    note: It gets flatter, because only the width grows.
  - text: A path that runs diagonally
    note: It gets flatter, because only the width grows.
  format: choice
  prompt: A photo gets stretched to double its width. Which line in the picture keeps its direction?
  reference_answer: Upright lines have the eigenvalue 1, flat ones have 2, and everything in between tips.
  difficulty: 2
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: change-of-basis -->
<!-- short -->

<!-- task: back-to-new-numbers -->

<!-- task: back-to-going-back -->

<!-- task: back-to-the-landing-spot -->

## Does every arrow turn? {#eigen}
<!-- locator: Idea 2 -->
<!-- concept: eigenvectors-and-eigenvalues -->
<!-- short -->

Friends talk, and tastes rub off. Every week, CineMatch runs each taste through a machine: 2 of what you had, plus 1 of the other.

A pure action fan, [1, 0], becomes [2, 1]. Longer, and turned.

<!-- figure: 1 -->

### Hunt for one that doesn’t turn
Drag the taste around, and watch where it lands. You’re looking for the moment when both arrows lie on one line.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: does-it-turn -->

<!-- task: stretched-or-turned -->

### A machine with only one
This one leans everything to the right. The bottom stays, and the top slides over.

<!-- figure: 4 -->

<!-- task: eigen-claims -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: eigenvectors-and-eigenvalues -->
<!-- short -->

<!-- task: does-it-stay-on-its-line -->

### Tell a friend
Most arrows turn when a matrix hits them. A few directions only get stretched: those are the eigenvectors, and the stretch is the eigenvalue.

Next puzzle: you found them by dragging. How do you find them **without trying arrows at all**?

## Does every arrow turn? {#full-eigen}
<!-- locator: Full text -->

Spin a globe. Every city moves, except along the axis from pole to pole. Many matrices have directions like that: arrows that stay on their own line.

Take `A = np.array([[2, 1], [1, 2]])`. It sends [1, 0] to [2, 1]: longer, and turned. But it sends [1, 1] to [3, 3], which is just 3 × [1, 1]. And it sends [1, −1] to itself.

An arrow like that is an **eigenvector** of A, and the factor is its **eigenvalue**:

A @ v = k v, and v isn’t [0, 0].

What the eigenvalue tells you:

- **above 1:** it gets longer
- **between 0 and 1:** it gets shorter
- **1:** it stays as it is
- **0:** it lands on zero, so it’s in the null space
- **below 0:** it points the other way, on the same line

If v is an eigenvector, so is 5v, with the same eigenvalue. What counts is the line.

Not every matrix has them. A quarter turn turns every arrow. A lean to the right has just one direction, the flat one. (Books often write λ, the Greek letter lambda, for the eigenvalue.)

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Eigenvalues and eigenvectors](https://textbooks.math.gatech.edu/ila/eigenvectors.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can move.
