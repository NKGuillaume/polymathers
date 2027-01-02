---
slug: take-k-off-the-diagonal
title: Finding eigenvalues
objectives:
- Test whether a number is an eigenvalue
- Find both eigenvalues of a small matrix by hand
- Read eigenvectors out of NumPy without mixing them up
concepts:
- finding-eigenvalues
exercises:
- key: back-to-a-stretch
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - How many times the first arrow is the second?
  - Mind the signs.
  parts:
  - kind: number
    ask: The eigenvalue?
    right: 4
    reply: '[12, 4] is 4 × [3, 1].'
    slips:
    - t: 9
      note: That’s how much was added to the first number. What was it multiplied by?
  format: steps
  prompt: A sends [3, 1] to [12, 4]. What’s the eigenvalue?
  reference_answer: '[12, 4] is 4 × [3, 1].'
  difficulty: 2
- key: back-to-a-stretch-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - How many times the first arrow is the second?
  - Mind the signs.
  parts:
  - kind: number
    ask: The eigenvalue?
    right: -1
    reply: '[−2, 2] is −1 × [2, −2].'
    slips:
    - t: 1
      note: The signs flipped, so there’s a minus.
  format: steps
  prompt: A sends [2, −2] to [−2, 2]. What’s the eigenvalue?
  reference_answer: '[−2, 2] is −1 × [2, −2].'
  difficulty: 2
  case_of: back-to-a-stretch
- key: back-to-a-stretch-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - How many times the first arrow is the second?
  - Mind the signs.
  parts:
  - kind: number
    ask: The eigenvalue?
    right: 0.2
    reply: '[1, 2] is 0.2 × [5, 10].'
    slips:
    - t: 5
      note: It got shorter, not longer.
  format: steps
  prompt: A sends [5, 10] to [1, 2]. What’s the eigenvalue?
  reference_answer: '[1, 2] is 0.2 × [5, 10].'
  difficulty: 2
  case_of: back-to-a-stretch
- key: back-to-what-gets-lost
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - How do the two columns cancel?
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[1, 1]'
    wrong:
    - t: '[1, −1]'
      note: That lands on [−2, 2].
    - t: None of them
      note: The two columns lie on one line, so there is one.
    reply: One of each column cancels.
  format: steps
  prompt: A machine has the columns [−1, 1] and [1, −1]. Which arrow lands on [0, 0]?
  reference_answer: One of each column cancels.
  difficulty: 2
- key: back-to-what-gets-lost-2
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - How do the two columns cancel?
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[1, −2]'
    wrong:
    - t: '[2, −1]'
      note: That lands on [3, 3].
    - t: '[1, 2]'
      note: That lands on [4, 4].
    reply: '[2, 2] less 2 × [1, 1].'
  format: steps
  prompt: A machine has the columns [2, 2] and [1, 1]. Which arrow lands on [0, 0]?
  reference_answer: '[2, 2] less 2 × [1, 1].'
  difficulty: 2
  case_of: back-to-what-gets-lost
- key: back-to-what-gets-lost-3
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - How do the two columns cancel?
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[2, 1]'
    wrong:
    - t: '[1, 2]'
      note: That lands on [−3, −9].
    - t: '[2, −1]'
      note: That lands on [4, 12].
    reply: 2 × [1, 3] and one [−2, −6] cancel.
  format: steps
  prompt: A machine has the columns [1, 3] and [−2, −6]. Which arrow lands on [0, 0]?
  reference_answer: 2 × [1, 3] and one [−2, −6] cancel.
  difficulty: 2
  case_of: back-to-what-gets-lost
- key: back-to-the-determinant
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 6], [1, 3]])
  solved:
  - Top left × bottom right, less the other two.
  - 0 means that everything lands on one line.
  parts:
  - kind: number
    ask: The determinant?
    right: 0
    reply: 2 × 3 − 6 × 1 = 0.
    slips:
    - t: 12
      note: Take the second product away. Don’t add it.
  format: steps
  prompt: What’s the determinant of A?
  reference_answer: It’s 0, so A is flat.
  difficulty: 2
- key: back-to-the-determinant-2
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 3], [2, 4]])
  solved:
  - Top left × bottom right, less the other two.
  - 0 means that everything lands on one line.
  parts:
  - kind: number
    ask: The determinant?
    right: -2
    reply: 1 × 4 − 3 × 2 = −2.
    slips:
    - t: 10
      note: Take the second product away. Don’t add it.
    - t: 2
      note: 'First the diagonal, then the other two: 4 − 6.'
  format: steps
  prompt: What’s the determinant of A?
  reference_answer: It’s −2.
  difficulty: 2
  case_of: back-to-the-determinant
- key: back-to-the-determinant-3
  concept: matrix-determinant
  kind: check
  dimension: application
  code:
  - A = np.array([[-1, 2], [2, -4]])
  solved:
  - Top left × bottom right, less the other two.
  - 0 means that everything lands on one line.
  parts:
  - kind: number
    ask: The determinant?
    right: 0
    reply: −1 × −4 − 2 × 2 = 0.
    slips:
    - t: 8
      note: '2 × 2 has to go: 4 − 4.'
  format: steps
  prompt: What’s the determinant of A?
  reference_answer: It’s 0, so A is flat.
  difficulty: 2
  case_of: back-to-the-determinant
- key: find-the-factors
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[4, 1], [2, 3]])
  solved:
  - 'The two eigenvalues add up to the diagonal: top left plus bottom right.'
  - They multiply to the determinant.
  - Which two numbers do both?
  - 'For the arrow: send each one through and look.'
  parts:
  - kind: number
    ask: The larger one?
    right: 5
    reply: 5 + 2 = 7 and 5 × 2 = 10.
    slips:
    - t: 7
      note: That’s what the two add up to.
    - t: 10
      note: That’s what the two multiply to.
    - t: 4
      note: That’s the largest number on the diagonal. It’s an eigenvalue only if a 0 stands beside it.
  - kind: number
    ask: The smaller one?
    right: 2
    reply: Take 2 off the diagonal, and what’s left is flat, just as for 5.
  - kind: choice
    ask: Which arrow gets multiplied by 5?
    right:
    - '[1, 1]'
    wrong:
    - t: '[1, −2]'
      note: It lands on [2, −4]. That’s the other one.
    - t: '[1, 0]'
      note: It lands on [4, 2], so it turns.
    reply: It lands on [5, 5].
  format: steps
  prompt: Find the two eigenvalues of A, the larger one first.
  reference_answer: The eigenvalues are 5 and 2. It lands on [5, 5].
  difficulty: 2
- key: find-the-factors-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 2], [2, 1]])
  solved:
  - 'The two eigenvalues add up to the diagonal: top left plus bottom right.'
  - They multiply to the determinant.
  - Which two numbers do both?
  - 'For the arrow: send each one through and look.'
  parts:
  - kind: number
    ask: The larger one?
    right: 3
    reply: 3 + −1 = 2 and 3 × −1 = −3.
    slips:
    - t: 2
      note: That’s what the two add up to.
    - t: -3
      note: That’s what the two multiply to.
    - t: 1
      note: That’s the largest number on the diagonal. It’s an eigenvalue only if a 0 stands beside it.
  - kind: number
    ask: The smaller one?
    right: -1
    reply: Take −1 off the diagonal, and what’s left is flat, just as for 3.
  - kind: choice
    ask: Which arrow gets multiplied by 3?
    right:
    - '[1, 1]'
    wrong:
    - t: '[1, −1]'
      note: It lands on [−1, 1]. That’s the other one.
    - t: '[2, 1]'
      note: It lands on [4, 5], so it turns.
    reply: It lands on [3, 3].
  format: steps
  prompt: Find the two eigenvalues of A, the larger one first.
  reference_answer: The eigenvalues are 3 and −1. It lands on [3, 3].
  difficulty: 2
  case_of: find-the-factors
- key: find-the-factors-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[5, -2], [1, 2]])
  solved:
  - 'The two eigenvalues add up to the diagonal: top left plus bottom right.'
  - They multiply to the determinant.
  - Which two numbers do both?
  - 'For the arrow: send each one through and look.'
  parts:
  - kind: number
    ask: The larger one?
    right: 4
    reply: 4 + 3 = 7 and 4 × 3 = 12.
    slips:
    - t: 7
      note: That’s what the two add up to.
    - t: 12
      note: That’s what the two multiply to.
    - t: 5
      note: That’s the largest number on the diagonal. It’s an eigenvalue only if a 0 stands beside it.
  - kind: number
    ask: The smaller one?
    right: 3
    reply: Take 3 off the diagonal, and what’s left is flat, just as for 4.
  - kind: choice
    ask: Which arrow gets multiplied by 4?
    right:
    - '[2, 1]'
    wrong:
    - t: '[1, 1]'
      note: It lands on [3, 3]. That’s the other one.
    - t: '[1, 0]'
      note: It lands on [5, 1], so it turns.
    reply: It lands on [8, 4].
  format: steps
  prompt: Find the two eigenvalues of A, the larger one first.
  reference_answer: The eigenvalues are 4 and 3. It lands on [8, 4].
  difficulty: 2
  case_of: find-the-factors
- key: find-the-factors-4
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 3], [1, 3]])
  solved:
  - 'The two eigenvalues add up to the diagonal: top left plus bottom right.'
  - They multiply to the determinant.
  - Which two numbers do both?
  - 'For the arrow: send each one through and look.'
  parts:
  - kind: number
    ask: The larger one?
    right: 4
    reply: 4 + 0 = 4 and 4 × 0 = 0.
    slips:
    - t: 3
      note: That’s the largest number on the diagonal. It’s an eigenvalue only if a 0 stands beside it.
  - kind: number
    ask: The smaller one?
    right: 0
    reply: Take 0 off the diagonal, and what’s left is flat, just as for 4.
  - kind: choice
    ask: Which arrow gets multiplied by 4?
    right:
    - '[1, 1]'
    wrong:
    - t: '[3, −1]'
      note: It lands on [0, 0]. That’s the other one.
    - t: '[0, 1]'
      note: It lands on [3, 3], so it turns.
    reply: It lands on [4, 4].
  format: steps
  prompt: Find the two eigenvalues of A, the larger one first.
  reference_answer: The eigenvalues are 4 and 0. It lands on [4, 4].
  difficulty: 2
  case_of: find-the-factors
- key: test-a-factor
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[6, 2], [2, 3]])
  solved:
  - Take k off the top left and the bottom right.
  - Work out the determinant of what’s left.
  - 0 means that some arrow gets lost there, and A only stretches that arrow, k times.
  parts:
  - kind: number
    ask: Take k off both numbers on the diagonal. What’s the determinant now?
    right: 0
    reply: −1 × −4 − 2 × 2 = 0.
    slips:
    - t: 14
      note: That’s the determinant of A itself. Take k off first.
    - t: -7
      note: Take it off both numbers on the diagonal.
  - kind: choice
    ask: Is 7 an eigenvalue?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Flat is what you were looking for.
    reply: What’s left is flat, so some arrow lands on [0, 0].
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which arrow belongs to it?
    right:
    - '[2, 1]'
    wrong:
    - t: '[1, 2]'
      note: It lands on [10, 8], so it turns.
    - t: '[1, 1]'
      note: It lands on [8, 5], so it turns.
    reply: It lands on [14, 7].
  format: steps
  prompt: Test whether k = 7 is an eigenvalue of A.
  reference_answer: '[[−1, 2], [2, −4]] is flat. It sends [2, 1] to zero, so A sends [2, 1] to 7 × [2, 1].'
  difficulty: 2
  confidence: true
- key: test-a-factor-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 3], [1, 4]])
  solved:
  - Take k off the top left and the bottom right.
  - Work out the determinant of what’s left.
  - 0 means that some arrow gets lost there, and A only stretches that arrow, k times.
  parts:
  - kind: number
    ask: Take k off both numbers on the diagonal. What’s the determinant now?
    right: -4
    reply: −1 × 1 − 3 × 1 = −4.
    slips:
    - t: 5
      note: That’s the determinant of A itself. Take k off first.
    - t: -7
      note: Take it off both numbers on the diagonal.
  - kind: choice
    ask: Is 3 an eigenvalue?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Only a determinant of 0 says yes.
    reply: What’s left isn’t flat, so only [0, 0] lands on zero.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: Test whether k = 3 is an eigenvalue of A.
  reference_answer: '[[−1, 3], [1, 1]] has the determinant −4. Not flat, so 3 is no eigenvalue.'
  difficulty: 2
  case_of: test-a-factor
  confidence: true
- key: test-a-factor-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[3, 1], [4, 3]])
  solved:
  - Take k off the top left and the bottom right.
  - Work out the determinant of what’s left.
  - 0 means that some arrow gets lost there, and A only stretches that arrow, k times.
  parts:
  - kind: number
    ask: Take k off both numbers on the diagonal. What’s the determinant now?
    right: 0
    reply: −2 × −2 − 1 × 4 = 0.
    slips:
    - t: 5
      note: That’s the determinant of A itself. Take k off first.
    - t: -10
      note: Take it off both numbers on the diagonal.
  - kind: choice
    ask: Is 5 an eigenvalue?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Flat is what you were looking for.
    reply: What’s left is flat, so some arrow lands on [0, 0].
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which arrow belongs to it?
    right:
    - '[1, 2]'
    wrong:
    - t: '[2, 1]'
      note: It lands on [7, 11], so it turns.
    - t: '[1, −2]'
      note: It lands on [1, −2]. That’s the eigenvalue 1.
    reply: It lands on [5, 10].
  format: steps
  prompt: Test whether k = 5 is an eigenvalue of A.
  reference_answer: '[[−2, 1], [4, −2]] is flat. It sends [1, 2] to zero, so A sends [1, 2] to 5 × [1, 2].'
  difficulty: 2
  case_of: test-a-factor
  confidence: true
- key: finding-claims
  concept: finding-eigenvalues
  kind: check
  dimension: application
  solved:
  - Take k off the diagonal and work out the determinant.
  - Try it on [[2, 1], [1, 2]], on a lean and on a quarter turn.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: One old friend refuses.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which machine has no such k?
    right:
    - A quarter turn
    wrong:
    - t: A mirror
      note: k = 1 and k = −1 both work there.
    - t: A lean
      note: 'k = 1 works there: the flat arrows stay.'
    reply: It leaves k × k + 1, and that’s never 0. No arrow stays on its line.
  format: steps
  prompt: '**Claim:** some ordinary number k always makes the determinant 0.'
  reference_answer: A quarter turn turns every arrow, so no ordinary number can be an eigenvalue.
  difficulty: 2
- key: finding-claims-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  solved:
  - Take k off the diagonal and work out the determinant.
  - Try it on [[2, 1], [1, 2]], on a lean and on a quarter turn.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: A is flat before you take anything off.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What does that eigenvalue mean?
    right:
    - Some arrow lands on [0, 0]
    wrong:
    - t: Every arrow lands on [0, 0]
      note: Only one direction has to.
    - t: Nothing changes
      note: That’s the eigenvalue 1.
    reply: '0 times itself: an arrow in the null space.'
  format: steps
  prompt: '**Claim:** if the determinant of A is 0, then 0 is an eigenvalue.'
  reference_answer: Taking 0 off changes nothing, and what’s left is flat. So 0 passes the test.
  difficulty: 2
  case_of: finding-claims
- key: finding-claims-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  solved:
  - Take k off the diagonal and work out the determinant.
  - Try it on [[2, 1], [1, 2]], on a lean and on a quarter turn.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Sometimes the two are the same.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which one has only one?
    right:
    - '[[1, 1], [0, 1]]'
    wrong:
    - t: '[[2, 1], [1, 2]]'
      note: It has 3 and 1.
    - t: '[[3, 0], [0, 5]]'
      note: 'It has 3 and 5: each axis has its own.'
    reply: (1 − k) × (1 − k) is 0 only for k = 1.
  format: steps
  prompt: '**Claim:** a 2 by 2 matrix has two different eigenvalues.'
  reference_answer: The lean has only the eigenvalue 1, and only the flat direction belongs to it.
  difficulty: 2
  case_of: finding-claims
- key: finding-claims-4
  concept: finding-eigenvalues
  kind: check
  dimension: application
  solved:
  - Take k off the diagonal and work out the determinant.
  - Try it on [[2, 1], [1, 2]], on a lean and on a quarter turn.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The other product is always 0.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What are the eigenvalues of [[3, 7], [0, 5]]?
    right:
    - 3 and 5
    wrong:
    - t: 3 and 7
      note: The 7 gets multiplied by 0. It never counts.
    - t: 8 and 15
      note: That’s the sum and the product of the two.
    reply: (3 − k) × (5 − k) − 7 × 0 is 0 for those two.
  format: steps
  prompt: '**Claim:** with a 0 below the diagonal, the diagonal shows the eigenvalues.'
  reference_answer: The determinant of what’s left is just the diagonal, multiplied. It’s 0 when k is one of its
    numbers.
  difficulty: 2
  case_of: finding-claims
- key: read-them-out
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[4, 1], [2, 3]])
  - 'vals, vecs = np.linalg.eig(A)     # factors, then arrows'
  - v = vecs[0]
  - 'print(np.allclose(A @ v, vals[0] * v))   # False'
  solved:
  - '`eig` hands back the factors, and a table with one eigenvector in each column.'
  - '`vecs[:, i]` is column i, and it belongs to `vals[i]`.'
  - 'Check: A @ v should be the factor times v.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are right, and line 4 only checks. Which line picks the arrow?
    reply: '`vecs[0]` is the first row. It takes one number from each arrow.'
  - kind: fix
    ask: Fix it.
    text: v = vecs[{{:, 0}}]
    tiles:
    - t: '0, :'
      note: That’s the first row again, written another way.
    - t: '1'
      note: That’s the second row.
    reply: 'All rows, column 0: that’s the arrow for `vals[0]`.'
    typed:
    - v = vecs.T[0]
    slips:
    - t: v = vecs[0, :]
      note: That’s the first row again, written another way.
    - t: v = vals
      note: Those are the factors, not an arrow.
    - t: v = vecs[:, 1]
      note: That’s the arrow for `vals[1]`.
  - kind: choice
    ask: Why did the check fail?
    right:
    - NumPy keeps eigenvectors in the columns
    wrong:
    - t: The factors come in no special order
      note: It doesn’t rely on the order here.
    - t: Only the diagonal should lose k
      note: No k is taken off in this program.
    - t: The arrow has the length 1
      note: The length doesn’t matter here.
    reply: A row of `vecs` mixes numbers from both arrows.
  format: steps
  prompt: '`v` should be the eigenvector that belongs to `vals[0]`. The check at the end says False.'
  reference_answer: '`vecs[:, i]` goes with `vals[i]`.'
  difficulty: 2
- key: read-them-out-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [2, 3]])
  - 'vals, vecs = np.linalg.eig(A)     # the factors are 1 and 4'
  - strongest = vecs[:, 0]
  - 'print(np.allclose(A @ strongest, 4 * strongest))   # False'
  solved:
  - '`eig` hands back the factors, and a table with one eigenvector in each column.'
  - '`vecs[:, i]` is column i, and it belongs to `vals[i]`.'
  - 'Check: A @ v should be the factor times v.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are right. The largest factor is 4. Which line picks an arrow?
    reply: Line 3 always takes the first one, and that belongs to 1.
  - kind: fix
    ask: Fix it.
    text: strongest = vecs[:, {{np.argmax(vals)}}]
    tiles:
    - t: np.max(vals)
      note: That’s the factor itself, 4. You need its place.
    - t: np.argmin(vals)
      note: That’s the place of the smallest one.
    reply: '`argmax` says where the largest factor stands: place 1.'
    typed:
    - strongest = vecs[:, vals.argmax()]
    - strongest = vecs[:, np.argmax(abs(vals))]
    slips:
    - t: strongest = vecs[:, 1]
      note: Right for this matrix, wrong for the next one.
    - t: strongest = vecs[:, -1]
      note: Right for this matrix, wrong for the next one.
    - t: strongest = vecs[np.argmax(vals)]
      note: Right place, but that takes a row.
  - kind: choice
    ask: Why did it pick the wrong one?
    right:
    - The factors come in no special order
    wrong:
    - t: NumPy keeps eigenvectors in the columns
      note: The columns are read as columns here.
    - t: Only the diagonal should lose k
      note: No k is taken off in this program.
    - t: The arrow has the length 1
      note: The length doesn’t matter here.
    reply: Here the smaller factor comes first. Other matrices do it the other way around.
  format: steps
  prompt: '`strongest` should be the arrow with the largest factor. For this matrix it picks the other one.'
  reference_answer: Look for the largest factor instead of trusting the order.
  difficulty: 2
  case_of: read-them-out
- key: read-them-out-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [1, 2]])
  - 'vals, vecs = np.linalg.eig(A)     # the factors are 3 and 1'
  - strongest = vecs[:, np.argmax(vals)]
  - 'print(np.allclose(A @ strongest, 3 * strongest))   # True'
  solved:
  - '`eig` hands back the factors, and a table with one eigenvector in each column.'
  - '`vecs[:, i]` is column i, and it belongs to `vals[i]`.'
  - 'Check: A @ v should be the factor times v.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: NumPy says [0.71, 0.71]. Who’s right?
    right:
    - 'Both: it’s the same line'
    wrong:
    - t: NumPy, because it’s more exact
      note: '[1, 1] is exact too: it lands on [3, 3].'
    - t: You, because NumPy rounded
      note: '[0.71, 0.71] is [1, 1] made 1 long. Nothing went wrong.'
    reply: NumPy makes every eigenvector 1 long. Any stretch of it does the job.
  format: steps
  prompt: The program picks the strongest eigenvector. You worked out [1, 1] by hand.
  reference_answer: An eigenvector is a direction. [0.71, 0.71] and [1, 1] point the same way.
  difficulty: 2
  case_of: read-them-out
- key: finding-recall-1
  concept: finding-eigenvalues
  kind: end_check
  stage: recall
  dimension: application
  answer: -2
  tolerance: 0
  format: numeric
  prompt: Is 3 an eigenvalue of [[4, 2], [1, 3]]? Which determinant do you get on the way?
  reference_answer: 'Take 3 off the diagonal: [[1, 2], [1, 0]]. 1 × 0 − 2 × 1 = −2. That isn’t 0, so 3 isn’t an
    eigenvalue.'
  difficulty: 2
- key: finding-apply-1
  concept: finding-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: A is [[7, 2], [4, 5]], and one eigenvalue is 9. What’s the other one?
  reference_answer: 'They add up to 7 + 5 = 12. Check: 9 × 3 = 27 = 7 × 5 − 2 × 4.'
  difficulty: 2
- key: finding-distinguish-1
  concept: finding-eigenvalues
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Eigenvalue:
    - '3'
    - '5'
    Not one:
    - '1'
    - '8'
  replies:
  - piece: '8'
    note: That’s what the two add up to.
  - piece: '1'
    note: 'Take 1 off: [[2, 1], [0, 4]] isn’t flat.'
  format: sort
  prompt: Which numbers are eigenvalues of [[3, 1], [0, 5]]?
  reference_answer: With a 0 below the diagonal, the diagonal itself shows them.
  difficulty: 3
- key: finding-transfer-1
  concept: finding-eigenvalues
  kind: end_check
  stage: transfer
  dimension: application
  answer: 7
  tolerance: 0
  format: numeric
  prompt: Two numbers add up to 10 and multiply to 21. A 2 by 2 matrix has 10 as the sum of its diagonal and 21
    as its determinant. What’s its largest eigenvalue?
  reference_answer: 7 + 3 = 10 and 7 × 3 = 21.
  difficulty: 2
- key: finding-connect-1
  concept: finding-eigenvalues
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - left_over = A - k
  - flat = np.linalg.det(left_over)
  - is_factor = np.isclose(flat, 0)
  wrong: 0
  fix: left_over = A - k * np.eye(2)
  decoys:
  - left_over = k * A
  - left_over = A / k
  replies:
  - piece: left_over = k * A
    note: That stretches the whole matrix.
  - piece: left_over = A / k
    note: That shrinks the whole matrix.
  format: fix
  prompt: This should test whether k is an eigenvalue of a 2 by 2 matrix. Fix the wrong line.
  reference_answer: '`A - k` takes k off every number. Only the diagonal should lose it.'
  difficulty: 3
---
## How do you find them? {#finding}
<!-- locator: Idea 1 -->
<!-- concept: finding-eigenvalues -->
<!-- short -->

`A = np.array([[2, 1], [1, 2]])` sends [1, 1] to [3, 3], so 3 is one of its eigenvalues. It leaves [1, −1] alone, so 1 is another.

<!-- figure: 1 -->

### Take k off the diagonal
You want A @ v = k v. Take k v away on both sides, and v lands on zero in a new matrix: A with k taken off the two numbers on its diagonal.

So look for a k that makes the new matrix **flat**. Here A has 2 and 2 on its diagonal, and 1 and 1 beside it.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: test-a-factor -->

### Two quick checks
For a 2 by 2 matrix you can often see the answer. The two eigenvalues **add up** to the diagonal, and they **multiply** to the determinant.

For [[2, 1], [1, 2]]: 3 + 1 = 2 + 2, and 3 × 1 = 2 × 2 − 1 × 1.

<!-- task: find-the-factors -->

<!-- task: finding-claims -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: eigenvectors-and-eigenvalues -->
<!-- short -->

<!-- task: back-to-a-stretch -->

<!-- task: back-to-what-gets-lost -->

<!-- task: back-to-the-determinant -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: finding-eigenvalues -->
<!-- short -->

### Let NumPy do it
`vals, vecs = np.linalg.eig(A)` hands you the eigenvalues, and a table with one eigenvector in each **column**.

<!-- task: read-them-out -->

### Tell a friend
Take k off the diagonal. If the rest is flat, k is an eigenvalue, and whatever the rest sends to zero is its eigenvector.

Next puzzle: a machine like this runs every week. What does a taste look like after **a hundred weeks**, without a hundred multiplications?

## How do you find them? {#full-finding}
<!-- locator: Full text -->

You want A @ v = k v. Move everything to one side, and v lands on zero in the matrix **A with k taken off its diagonal**. A matrix that sends a real arrow to zero is flat. So: find the k for which the determinant becomes 0.

For [[4, 1], [2, 3]]:

(4 − k) × (3 − k) − 1 × 2 = 0.

That holds for k = 5 and for k = 2. With k = 5, [[−1, 1], [2, −2]] is left, and it sends [1, 1] to zero. So [1, 1] is the eigenvector for 5. With k = 2, [[2, 1], [2, 1]] is left, and [1, −2] is the one.

Two quick checks for a 2 by 2 matrix:

- The eigenvalues add up to the diagonal: 5 + 2 = 4 + 3.
- They multiply to the determinant: 5 × 2 = 4 × 3 − 1 × 2.

For larger matrices, let NumPy do it: `vals, vecs = np.linalg.eig(A)`. Watch out for two things. The eigenvectors stand in the **columns** of `vecs`, so take `vecs[:, i]`, not `vecs[i]`. And the eigenvalues come in no particular order, so look for the largest with `np.argmax(vals)`.

Newer versions of NumPy print the eigenvalue 5 as `5.+0.j`. The part after the plus is 0 here, so read it as 5.

NumPy gives every eigenvector the length 1. So [1, 1] comes out as [0.71, 0.71], or as [−0.71, −0.71]. It’s the same line.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Eigenvalues and eigenvectors](https://textbooks.math.gatech.edu/ila/eigenvectors.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can move.
