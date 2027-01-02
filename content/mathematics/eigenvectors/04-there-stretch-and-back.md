---
slug: there-stretch-and-back
title: Diagonalization
objectives:
- Take a matrix apart into three easy moves
- Run a matrix many times in one line
- Tell when a matrix can’t be taken apart
concepts:
- diagonalization
exercises:
- key: back-to-a-power
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 27
    reply: 3 × 3 × 3.
    slips:
    - t: 9
      note: That’s after two steps. Or 3 + 3 + 3, and the steps multiply.
  format: steps
  prompt: An eigenvector has the eigenvalue 3. After 3 steps, what has it been multiplied by?
  reference_answer: 3 × 3 × 3.
  difficulty: 2
- key: back-to-a-power-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 16
    reply: Four flips cancel, and 2 × 2 × 2 × 2 = 16.
    slips:
    - t: -16
      note: An even number of flips brings it back.
    - t: -8
      note: That’s after three steps, or −2 added up four times.
  format: steps
  prompt: An eigenvector has the eigenvalue −2. After 4 steps, what has it been multiplied by?
  reference_answer: Four flips cancel, and 2 × 2 × 2 × 2 = 16.
  difficulty: 2
  case_of: back-to-a-power
- key: back-to-a-power-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 0.001
    reply: A tenth of a tenth of a tenth.
    slips:
    - t: 0.3
      note: Multiply the three tenths. Don’t add them.
    - t: 0.01
      note: That’s after two steps.
  format: steps
  prompt: An eigenvector has the eigenvalue 0.1. After 3 steps, what has it been multiplied by?
  reference_answer: A tenth of a tenth of a tenth.
  difficulty: 2
  case_of: back-to-a-power
- key: back-to-both-ways
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - P goes from new to old.
  parts:
  - kind: choice
    ask: Which line?
    right:
    - '`np.linalg.solve(P, film)`'
    wrong:
    - t: '`P @ film`'
      note: P takes new numbers. Yours are old.
    - t: '`film + P`'
      note: Adding isn’t converting.
    reply: What has to go into P to get the film?
  format: steps
  prompt: P has the new axes as its columns. You have a film in old numbers. What gives you the new ones?
  reference_answer: What has to go into P to get the film?
  difficulty: 2
- key: back-to-both-ways-2
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - P goes from new to old.
  parts:
  - kind: choice
    ask: Which line?
    right:
    - '`P @ film`'
    wrong:
    - t: '`np.linalg.solve(P, film)`'
      note: That goes from old to new. Yours are new already.
    - t: '`P.T @ film`'
      note: A flip isn’t a conversion.
    reply: So many of each new axis, added up.
  format: steps
  prompt: P has the new axes as its columns. You have a film in new numbers. What gives you the old ones?
  reference_answer: So many of each new axis, added up.
  difficulty: 2
  case_of: back-to-both-ways
- key: back-to-both-ways-3
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - P goes from new to old.
  parts:
  - kind: choice
    ask: Which line?
    right:
    - '`np.linalg.inv(P) @ film`'
    wrong:
    - t: '`P @ P @ film`'
      note: That goes the wrong way, twice.
    - t: '`P @ film`'
      note: P takes new numbers. Yours are old.
    reply: The inverse takes P back, so it goes from old to new.
  format: steps
  prompt: P has the new axes as its columns. You have a film in old numbers. What gives you the new ones?
  reference_answer: The inverse takes P back, so it goes from old to new.
  difficulty: 2
  case_of: back-to-both-ways
- key: back-to-the-other-one
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 2], [3, 1]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: -1
    reply: 4 − 1 = 3 = 2 + 1, and 4 × −1 = −4 = 2 × 1 − 2 × 3.
    slips:
    - t: 3
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 4. What’s the other one?
  reference_answer: 4 − 1 = 3 = 2 + 1, and 4 × −1 = −4 = 2 × 1 − 2 × 3.
  difficulty: 2
- key: back-to-the-other-one-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[5, 1], [3, 3]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: 2
    reply: 6 + 2 = 5 + 3, and 6 × 2 = 12 = 5 × 3 − 1 × 3.
    slips:
    - t: 8
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 6. What’s the other one?
  reference_answer: 6 + 2 = 5 + 3, and 6 × 2 = 12 = 5 × 3 − 1 × 3.
  difficulty: 2
  case_of: back-to-the-other-one
- key: back-to-the-other-one-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 4], [2, 3]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: -1
    reply: 5 − 1 = 4 = 1 + 3, and 5 × −1 = −5 = 1 × 3 − 4 × 2.
    slips:
    - t: 4
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 5. What’s the other one?
  reference_answer: 5 − 1 = 4 = 1 + 3, and 5 × −1 = −5 = 1 × 3 − 4 × 2.
  difficulty: 2
  case_of: back-to-the-other-one
- key: one-run-in-three-moves
  concept: diagonalization
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'Onto the new axes: how many of each eigenvector are in the start?'
  - 'Stretch: multiply each new number by its own eigenvalue.'
  - 'Back: so many of each eigenvector, added up.'
  parts:
  - kind: number
    ask: 'Onto the new axes: [5, 1] is [?, 2] there. What’s missing?'
    right: 3
    reply: 3 × [1, 1] + 2 × [1, −1] = [5, 1].
    slips:
    - t: 5
      note: That’s its old first number. How many of the first eigenvector go in?
  - kind: number
    ask: Stretch. What’s the second new number now?
    right: 2
    reply: 2 × 1 = 2. The first one is 3 × 3 = 9.
    slips:
    - t: 6
      note: That’s the other arrow’s factor.
  - kind: number
    ask: Back to the old axes. What’s the first old number?
    right: 11
    reply: 9 × [1, 1] + 2 × [1, −1] = [11, 7].
    slips:
    - t: 9
      note: That’s a new number. Turn it back into old ones.
    - t: 7
      note: That’s the second one.
  format: steps
  prompt: The eigenvectors of A are [1, 1], with 3, and [1, −1], with 1. Run A once on [5, 1], in three moves.
  reference_answer: '[5, 1] is [3, 2] on the new axes. Stretched it’s [9, 2], and back on the old axes [11, 7].'
  difficulty: 2
- key: one-run-in-three-moves-2
  concept: diagonalization
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'Onto the new axes: how many of each eigenvector are in the start?'
  - 'Stretch: multiply each new number by its own eigenvalue.'
  - 'Back: so many of each eigenvector, added up.'
  parts:
  - kind: number
    ask: 'Onto the new axes: [4, 0] is [?, 2] there. What’s missing?'
    right: 2
    reply: 2 × [1, 1] + 2 × [1, −1] = [4, 0].
    slips:
    - t: 4
      note: That’s its old first number. How many of the first eigenvector go in?
  - kind: number
    ask: Stretch. What’s the second new number now?
    right: -2
    reply: 2 × −1 = −2. The first one is 2 × 2 = 4.
    slips:
    - t: 4
      note: That’s the other arrow’s factor.
    - t: 2
      note: You haven’t stretched it yet.
  - kind: number
    ask: Back to the old axes. What’s the first old number?
    right: 2
    reply: 4 × [1, 1] + −2 × [1, −1] = [2, 6].
    slips:
    - t: 4
      note: That’s a new number. Turn it back into old ones.
    - t: 6
      note: That’s the second one.
  format: steps
  prompt: The eigenvectors of A are [1, 1], with 2, and [1, −1], with −1. Run A once on [4, 0], in three moves.
  reference_answer: '[4, 0] is [2, 2] on the new axes. Stretched it’s [4, −2], and back on the old axes [2, 6].'
  difficulty: 2
  case_of: one-run-in-three-moves
- key: one-run-in-three-moves-3
  concept: diagonalization
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'Onto the new axes: how many of each eigenvector are in the start?'
  - 'Stretch: multiply each new number by its own eigenvalue.'
  - 'Back: so many of each eigenvector, added up.'
  parts:
  - kind: number
    ask: 'Onto the new axes: [4, 3] is [?, 2] there. What’s missing?'
    right: 1
    reply: 1 × [2, 1] + 2 × [1, 1] = [4, 3].
    slips:
    - t: 4
      note: That’s its old first number. How many of the first eigenvector go in?
  - kind: number
    ask: Stretch. What’s the second new number now?
    right: 4
    reply: 2 × 2 = 4. The first one is 1 × 5 = 5.
    slips:
    - t: 10
      note: That’s the other arrow’s factor.
    - t: 2
      note: You haven’t stretched it yet.
  - kind: number
    ask: Back to the old axes. What’s the first old number?
    right: 14
    reply: 5 × [2, 1] + 4 × [1, 1] = [14, 9].
    slips:
    - t: 5
      note: That’s a new number. Turn it back into old ones.
    - t: 9
      note: That’s the second one.
  format: steps
  prompt: The eigenvectors of A are [2, 1], with 5, and [1, 1], with 2. Run A once on [4, 3], in three moves.
  reference_answer: '[4, 3] is [1, 2] on the new axes. Stretched it’s [5, 4], and back on the old axes [14, 9].'
  difficulty: 2
  case_of: one-run-in-three-moves
- key: take-it-apart
  concept: diagonalization
  kind: check
  dimension: application
  code:
  - P = np.column_stack([[1, 1], [1, -2]])
  solved:
  - P has the eigenvectors as its columns.
  - D has the eigenvalues on its diagonal, in the same order.
  - The move that comes first stands on the right.
  parts:
  - kind: choice
    ask: Which D goes with this P?
    right:
    - '[[5, 0], [0, 2]]'
    wrong:
    - t: '[[2, 0], [0, 5]]'
      note: That would stretch [1, 1] by 2.
    - t: '[[0, 5], [2, 0]]'
      note: The factors belong on the main diagonal.
    reply: 5 stands in the first column, just as [1, 1] does in P.
  - kind: number
    ask: What stands at the top left of D after 3 steps?
    right: 125
    reply: 5 × 5 × 5 = 125. Along the new axes, that’s all a step does.
    slips:
    - t: 15
      note: Each step multiplies again.
  - kind: choice
    ask: Which line runs A 3 times? `Dn` is D after 3 steps.
    right:
    - '`P @ Dn @ inv(P)`'
    wrong:
    - t: '`inv(P) @ Dn @ P`'
      note: The first move would take new numbers. The start is in old ones.
    - t: '`Dn @ P @ inv(P)`'
      note: '`P @ inv(P)` does nothing, so only the stretch is left.'
    reply: 'Read it from the right: onto the new axes, stretch, and back.'
  format: steps
  prompt: 'A stretches [1, 1] by 5 and [1, −2] by 2. Take it apart: A = P D P⁻¹. Here’s P.'
  reference_answer: D is [[5, 0], [0, 2]], and `P @ Dn @ inv(P)` runs A 3 times.
  difficulty: 2
- key: take-it-apart-2
  concept: diagonalization
  kind: check
  dimension: application
  code:
  - P = np.column_stack([[1, 1], [1, -1]])
  solved:
  - P has the eigenvectors as its columns.
  - D has the eigenvalues on its diagonal, in the same order.
  - The move that comes first stands on the right.
  parts:
  - kind: choice
    ask: Which D goes with this P?
    right:
    - '[[3, 0], [0, −1]]'
    wrong:
    - t: '[[−1, 0], [0, 3]]'
      note: That would stretch [1, 1] by −1.
    - t: '[[0, 3], [−1, 0]]'
      note: The factors belong on the main diagonal.
    reply: 3 stands in the first column, just as [1, 1] does in P.
  - kind: number
    ask: What stands at the top left of D after 4 steps?
    right: 81
    reply: 3 × 3 × 3 × 3 = 81. Along the new axes, that’s all a step does.
    slips:
    - t: 12
      note: Each step multiplies again.
  - kind: choice
    ask: Which line runs A 4 times? `Dn` is D after 4 steps.
    right:
    - '`P @ Dn @ inv(P)`'
    wrong:
    - t: '`inv(P) @ Dn @ P`'
      note: The first move would take new numbers. The start is in old ones.
    - t: '`Dn @ P @ inv(P)`'
      note: '`P @ inv(P)` does nothing, so only the stretch is left.'
    reply: 'Read it from the right: onto the new axes, stretch, and back.'
  format: steps
  prompt: 'A stretches [1, 1] by 3 and [1, −1] by −1. Take it apart: A = P D P⁻¹. Here’s P.'
  reference_answer: D is [[3, 0], [0, −1]], and `P @ Dn @ inv(P)` runs A 4 times.
  difficulty: 2
  case_of: take-it-apart
- key: take-it-apart-3
  concept: diagonalization
  kind: check
  dimension: application
  code:
  - P = np.column_stack([[2, 1], [1, 1]])
  solved:
  - P has the eigenvectors as its columns.
  - D has the eigenvalues on its diagonal, in the same order.
  - The move that comes first stands on the right.
  parts:
  - kind: choice
    ask: Which D goes with this P?
    right:
    - '[[4, 0], [0, 3]]'
    wrong:
    - t: '[[3, 0], [0, 4]]'
      note: That would stretch [2, 1] by 3.
    - t: '[[0, 4], [3, 0]]'
      note: The factors belong on the main diagonal.
    reply: 4 stands in the first column, just as [2, 1] does in P.
  - kind: number
    ask: What stands at the top left of D after 2 steps?
    right: 16
    reply: 4 × 4 = 16. Along the new axes, that’s all a step does.
    slips:
    - t: 8
      note: Each step multiplies again.
  - kind: choice
    ask: Which line runs A 2 times? `Dn` is D after 2 steps.
    right:
    - '`P @ Dn @ inv(P)`'
    wrong:
    - t: '`inv(P) @ Dn @ P`'
      note: The first move would take new numbers. The start is in old ones.
    - t: '`Dn @ P @ inv(P)`'
      note: '`P @ inv(P)` does nothing, so only the stretch is left.'
    reply: 'Read it from the right: onto the new axes, stretch, and back.'
  format: steps
  prompt: 'A stretches [2, 1] by 4 and [1, 1] by 3. Take it apart: A = P D P⁻¹. Here’s P.'
  reference_answer: D is [[4, 0], [0, 3]], and `P @ Dn @ inv(P)` runs A 2 times.
  difficulty: 2
  case_of: take-it-apart
- key: three-move-claims
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Which arrows does the matrix leave on their lines?
  - You need two different directions, so that they can serve as axes.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It needs enough eigenvectors.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which machine has too few?
    right:
    - The one that leans
    wrong:
    - t: The one that doubles everything
      note: Every arrow is an eigenvector there.
    - t: The one that mirrors
      note: 'It has two: along the mirror line, and straight across it.'
    reply: Only the flat direction stays. One direction can’t serve as two axes.
  format: steps
  prompt: '**Claim:** every matrix can be taken apart into P D P⁻¹.'
  reference_answer: You need as many eigenvector directions as there are axes.
  difficulty: 2
- key: three-move-claims-2
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Which arrows does the matrix leave on their lines?
  - You need two different directions, so that they can serve as axes.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: They come in pairs.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: P has its two columns swapped. What do you do with D?
    right:
    - Swap its two factors as well
    wrong:
    - t: Nothing
      note: Then each arrow gets the other one’s factor.
    - t: Flip it with `.T`
      note: A diagonal matrix looks the same after a flip.
    reply: Each factor has to stand under its own arrow.
  format: steps
  prompt: '**Claim:** the order of the eigenvectors in P doesn’t matter, as long as D follows it.'
  reference_answer: Column i of P and entry i of D belong together.
  difficulty: 2
  case_of: three-move-claims
- key: three-move-claims-3
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Which arrows does the matrix leave on their lines?
  - You need two different directions, so that they can serve as axes.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The stretch in the middle does nothing.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What’s left of P D P⁻¹?
    right:
    - 'P P⁻¹: there and straight back'
    wrong:
    - t: P alone
      note: P⁻¹ still stands there, and it takes P back.
    - t: D alone
      note: D does nothing here. What stands around it?
    reply: And that’s the machine that leaves everything alone.
  format: steps
  prompt: '**Claim:** if both eigenvalues are 1 and there are two eigenvector directions, A changes nothing.'
  reference_answer: With D doing nothing, you go there and straight back.
  difficulty: 2
  case_of: three-move-claims
- key: apart-and-together
  concept: diagonalization
  kind: check
  dimension: application
  code:
  - A = np.array([[4, 1], [2, 3]])
  - 'P = np.column_stack([[1, 1], [1, -2]])   # factors: 5, then 2'
  - D = np.diag([2, 5])
  - 'print(P @ D @ np.linalg.inv(P))          # [[3. -1.] [-2. 4.]]'
  solved:
  - Which factor belongs to which arrow?
  - 'Read the product from the right: there, stretch, back.'
  - Send [1, 1] through and compare.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: '[1, 1] is stretched by 5 and [1, −2] by 2, as line 2 says. Which line mixes that up?'
    reply: Line 3 puts the 2 under [1, 1].
  - kind: fix
    ask: Fix it.
    text: D = np.diag([{{5, 2}}])
    tiles:
    - t: 5, 5
      note: Then both arrows are stretched by 5.
    - t: 1, -2
      note: Those are the numbers of the second arrow.
    reply: 5 goes with [1, 1], and 2 with [1, −2].
    typed:
    - D = np.array([[5, 0], [0, 2]])
    slips:
    - t: D = np.diag([4, 3])
      note: That’s the diagonal of A. You need its eigenvalues.
  - kind: choice
    ask: Why is it another matrix?
    right:
    - The factors don’t match the arrows
    wrong:
    - t: '`**` works on each number alone'
      note: There’s no power in this program.
    - t: The way back is the inverse, not the flip
      note: It does use the inverse here.
    - t: It starts counting too early
      note: Nothing is counted in this program.
    reply: It stretches [1, 1] by 2 and [1, −2] by 5.
  format: steps
  prompt: The program takes A apart and puts it back together. It should print A again.
  reference_answer: Column i of P goes with entry i of D.
  difficulty: 2
- key: apart-and-together-2
  concept: diagonalization
  kind: check
  dimension: application
  code:
  - A = np.array([[4, 1], [2, 3]])
  - 'P = np.column_stack([[1, 1], [1, -2]])   # factors: 5, then 2'
  - D = np.diag([5, 2])
  - 'print(P @ D @ P.T)                       # [[7 1] [1 13]]'
  solved:
  - Which factor belongs to which arrow?
  - 'Read the product from the right: there, stretch, back.'
  - Send [1, 1] through and compare.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The arrows and their factors match. Which line should go there, stretch, and come back?
    reply: Line 4 starts with a flip. That doesn’t bring old numbers onto the new axes.
  - kind: fix
    ask: Fix it.
    text: print(P @ D @ {{np.linalg.inv(P)}})
    tiles:
    - t: P
      note: That takes the numbers for new ones, twice.
    - t: np.linalg.inv(D)
      note: That undoes the stretch.
    reply: The inverse turns old numbers into new ones, and P turns them back.
    typed:
    - print(P @ D @ inv(P))
    slips:
    - t: print(np.linalg.inv(P) @ D @ P)
      note: Both moves are there, and in the wrong places.
    - t: print(P @ np.linalg.inv(P) @ D)
      note: '`P @ inv(P)` does nothing. Only D is left.'
  - kind: choice
    ask: Why is it another matrix?
    right:
    - The way back is the inverse, not the flip
    wrong:
    - t: '`**` works on each number alone'
      note: There’s no power in this program.
    - t: The factors don’t match the arrows
      note: Each factor stands under its own arrow.
    - t: It starts counting too early
      note: Nothing is counted in this program.
    reply: The flip only works if the new axes stand at a right angle and have the length 1.
  format: steps
  prompt: The program takes A apart and puts it back together. It should print A again.
  reference_answer: There with `inv(P)`, stretch with D, back with P.
  difficulty: 2
  case_of: apart-and-together
- key: apart-and-together-3
  concept: diagonalization
  kind: check
  dimension: application
  code:
  - A = np.array([[4, 1], [2, 3]])
  - vals, P = np.linalg.eig(A)
  - eight = P @ np.diag(vals ** 8) @ np.linalg.inv(P)
  - 'print(np.allclose(eight, np.linalg.matrix_power(A, 8)))   # True'
  solved:
  - Which factor belongs to which arrow?
  - 'Read the product from the right: there, stretch, back.'
  - Send [1, 1] through and compare.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Why is `**` fine in line 3?
    right:
    - It works on the eigenvalues, one by one
    wrong:
    - t: 8 is an even number
      note: An odd one works just as well.
    - t: A has no zeros in it
      note: Zeros in A wouldn’t matter.
    reply: Each one is a plain number, and each axis is on its own.
  format: steps
  prompt: The program runs A 8 times in three moves.
  reference_answer: Raise the eigenvalues, not the numbers in A.
  difficulty: 2
  case_of: apart-and-together
- key: diagonal-recall-1
  concept: diagonalization
  kind: end_check
  stage: recall
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: '[1, 1] has the eigenvalue 5, and [1, −1] has 2. You put [1, −1] into the first column of P. Which number
    has to stand first on the diagonal of D?'
  reference_answer: Each eigenvalue stands where its eigenvector stands. Either order works, as long as both use
    the same one.
  difficulty: 2
- key: diagonal-apply-1
  concept: diagonalization
  kind: end_check
  stage: apply
  dimension: application
  answer: 125
  tolerance: 0
  format: numeric
  prompt: D is [[2, 0], [0, 5]]. What is the bottom right number of D @ D @ D?
  reference_answer: 5 × 5 × 5. The two axes never mix.
  difficulty: 2
- key: diagonal-distinguish-1
  concept: diagonalization
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Enough:
    - Double the width
    - Mirror left to right
    - '[[2, 1], [1, 2]]'
    Not enough:
    - Lean to the right
    - A quarter turn
  replies:
  - piece: A quarter turn
    note: It turns every arrow.
  - piece: Lean to the right
    note: Only the flat direction stays.
  format: sort
  prompt: Which machines have enough eigenvector directions to be taken apart, with ordinary numbers?
  reference_answer: You need two different directions that stay on their lines.
  difficulty: 3
- key: diagonal-transfer-1
  concept: diagonalization
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Go where the work is easy, do it, come back
    correct: true
  - text: Do the same thing three times
    note: The three moves differ. The last one takes back the first.
  - text: The order doesn’t matter
    note: Cleaning it on the wall is just what they avoid.
  format: choice
  prompt: A clockmaker takes a clock to the bench, cleans it, and hangs it back on the wall. How is that like P
    D P⁻¹?
  reference_answer: P⁻¹ goes to the easy axes, D does the work there, and P comes back.
  difficulty: 2
- key: diagonal-connect-1
  concept: diagonalization
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - vals, P = np.linalg.eig(A)
  - D5 = np.diag(vals * 5)
  - five = P @ D5 @ np.linalg.inv(P)
  wrong: 1
  fix: D5 = np.diag(vals ** 5)
  decoys:
  - D5 = np.diag(vals)
  - D5 = np.diag(vals) + 5
  replies:
  - piece: D5 = np.diag(vals)
    note: That’s one step.
  - piece: D5 = np.diag(vals) + 5
    note: That adds 5 everywhere, even off the diagonal.
  format: fix
  prompt: This should run A five times. Fix the wrong line.
  reference_answer: Five steps multiply by the eigenvalue five times. That’s a power, not five times as much.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: repeated-matrix-steps -->
<!-- short -->

<!-- task: back-to-a-power -->

<!-- task: back-to-both-ways -->

<!-- task: back-to-the-other-one -->

## Three easy moves {#three-moves}
<!-- locator: Idea 2 -->
<!-- concept: diagonalization -->
<!-- short -->

The weekly machine is back: one and a half times each number, plus half of the other. It doubles [1, 1] and leaves [1, −1] alone.

Put three machines in a row. The first changes to the axes [1, 1] and [1, −1]. The second only stretches. The third changes back.

<!-- figure: 1 -->

### There, stretch, back
Press the three moves in order, and watch [2, 0].

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: one-run-in-three-moves -->

<!-- task: take-it-apart -->

<!-- task: three-move-claims -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: diagonalization -->
<!-- short -->

<!-- task: apart-and-together -->

### Tell a friend
Go to the axes where the machine only stretches, do the stretching there, and come back.

Next puzzle: viewers wander between two shelves, month after month. Does it ever **settle down**?

## Three easy moves {#full-three}
<!-- locator: Full text -->

Write the same idea with matrices. Put the eigenvectors into the columns of **P**, and the eigenvalues on the diagonal of **D**, in the same order. Then

A = P D P⁻¹.

Read it from the right. P⁻¹ turns old numbers into new ones, on the eigenvector axes. D stretches each axis by its own factor. P turns the result back into old numbers. **There, stretch, back.**

Run it twice, and the middle cancels: P D P⁻¹ P D P⁻¹ = P D D P⁻¹. So for n steps you go there once, stretch n times, and come back once: Aⁿ = P Dⁿ P⁻¹. And raising D to the nth is easy, because it only holds numbers on its diagonal.

Three things to watch out for:

- `A ** n` raises each number on its own. That’s right for D and wrong for A. Use `np.linalg.matrix_power(A, n)`.
- The first eigenvalue in D has to belong to the first column of P.
- Some matrices don’t have enough eigenvector directions. The one that leans has only the flat one, so it can’t be taken apart like this.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Diagonalization](https://textbooks.math.gatech.edu/ila/diagonalization.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can move.
