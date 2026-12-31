---
slug: a-hundred-steps-at-once
title: 'Matrix powers: 100 steps'
objectives:
- Split an arrow into parts that don’t turn
- Jump many steps ahead without doing them one by one
- Say which parts grow, fade or stay
concepts:
- repeated-matrix-steps
exercises:
- key: back-to-the-factor
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - How many times the first arrow is the second?
  - Mind the signs.
  parts:
  - kind: number
    ask: The eigenvalue?
    right: 3
    reply: '[6, −3] is 3 × [2, −1].'
    slips:
    - t: -3
      note: The signs didn’t change. 3 × [2, −1] is [6, −3].
  format: steps
  prompt: A sends [2, −1] to [6, −3]. What’s the eigenvalue?
  reference_answer: '[6, −3] is 3 × [2, −1].'
  difficulty: 2
- key: back-to-the-factor-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - How many times the first arrow is the second?
  - Mind the signs.
  parts:
  - kind: number
    ask: The eigenvalue?
    right: -2
    reply: '[−2, −8] is −2 × [1, 4].'
    slips:
    - t: 2
      note: The signs flipped, so there’s a minus.
  format: steps
  prompt: A sends [1, 4] to [−2, −8]. What’s the eigenvalue?
  reference_answer: '[−2, −8] is −2 × [1, 4].'
  difficulty: 2
  case_of: back-to-the-factor
- key: back-to-the-factor-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - How many times the first arrow is the second?
  - Mind the signs.
  parts:
  - kind: number
    ask: The eigenvalue?
    right: 0.5
    reply: '[2, 1] is 0.5 × [4, 2].'
    slips:
    - t: 2
      note: It got shorter, not longer.
  format: steps
  prompt: A sends [4, 2] to [2, 1]. What’s the eigenvalue?
  reference_answer: '[2, 1] is 0.5 × [4, 2].'
  difficulty: 2
  case_of: back-to-the-factor
- key: back-to-the-second-one
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 2], [4, 3]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: -1
    reply: 5 − 1 = 4 = 1 + 3, and 5 × −1 = −5 = 1 × 3 − 2 × 4.
    slips:
    - t: 4
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 5. What’s the other one?
  reference_answer: 5 − 1 = 4 = 1 + 3, and 5 × −1 = −5 = 1 × 3 − 2 × 4.
  difficulty: 2
- key: back-to-the-second-one-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[6, 2], [2, 3]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: 2
    reply: 7 + 2 = 6 + 3, and 7 × 2 = 14 = 6 × 3 − 2 × 2.
    slips:
    - t: 9
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 7. What’s the other one?
  reference_answer: 7 + 2 = 6 + 3, and 7 × 2 = 14 = 6 × 3 − 2 × 2.
  difficulty: 2
  case_of: back-to-the-second-one
- key: back-to-the-second-one-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[4, 2], [1, 5]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: 3
    reply: 6 + 3 = 4 + 5, and 6 × 3 = 18 = 4 × 5 − 2 × 1.
    slips:
    - t: 9
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 6. What’s the other one?
  reference_answer: 6 + 3 = 4 + 5, and 6 × 3 = 18 = 4 × 5 − 2 × 1.
  difficulty: 2
  case_of: back-to-the-second-one
- key: back-to-the-parts
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - So many [1, 1], plus 3 × [1, −1], make [7, 1].
  parts:
  - kind: number
    ask: The missing number?
    right: 4
    reply: 4 × [1, 1] + 3 × [1, −1] = [7, 1].
    slips:
    - t: 7
      note: That’s an old number. How many [1, 1] go in?
    - t: 3
      note: That’s how many [1, −1] go in.
  format: steps
  prompt: The new axes are [1, 1] and [1, −1]. The film [7, 1] is [?, 3] on them. What’s the missing number?
  reference_answer: The film is [4, 3] on the new axes.
  difficulty: 2
- key: back-to-the-parts-2
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - So many [1, 2], plus 1 × [1, 0], make [4, 6].
  parts:
  - kind: number
    ask: The missing number?
    right: 3
    reply: 3 × [1, 2] + 1 × [1, 0] = [4, 6].
    slips:
    - t: 4
      note: That’s an old number. Only [1, 2] brings any height, and you need 6.
  format: steps
  prompt: The new axes are [1, 2] and [1, 0]. The film [4, 6] is [?, 1] on them. What’s the missing number?
  reference_answer: The film is [3, 1] on the new axes.
  difficulty: 2
  case_of: back-to-the-parts
- key: back-to-the-parts-3
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - So many [1, 1], plus −2 × [1, −1], make [0, 4].
  parts:
  - kind: number
    ask: The missing number?
    right: 2
    reply: 2 × [1, 1] + −2 × [1, −1] = [0, 4].
    slips:
    - t: 0
      note: 'That’s an old number. Both arrows go in: [2, 2] and [−2, 2].'
    - t: -2
      note: That’s how many [1, −1] go in.
  format: steps
  prompt: The new axes are [1, 1] and [1, −1]. The film [0, 4] is [?, −2] on them. What’s the missing number?
  reference_answer: The film is [2, −2] on the new axes.
  difficulty: 2
  case_of: back-to-the-parts
- key: jump-ahead
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  confidence: true
  solved:
  - Split the start into so many of the first eigenvector, plus so many of the second.
  - Multiply each part by its own eigenvalue, once for each step.
  - Add the parts up again.
  parts:
  - kind: number
    ask: How many [1, 1] are in the start?
    right: 3
    reply: '[4, 2] is 3 × [1, 1] plus 1 × [1, −1].'
    slips:
    - t: 1
      note: That’s how many [1, −1] there are.
    - t: 4
      note: That’s its first number. Split it into the two arrows.
  - kind: number
    ask: After 3 steps, what has that part been multiplied by?
    right: 8
    reply: 2 × 2 × 2 = 8.
    slips:
    - t: 6
      note: Each step multiplies again. The steps don’t add up.
  - kind: number
    ask: Add the parts up again. What’s the first number now?
    right: 25
    reply: 24 × [1, 1] plus 1 × [1, −1] is [25, 23].
    slips:
    - t: 7
      note: That’s after one step.
    - t: 21
      note: 'Each step multiplies again: 2 × 2 × 2, not 2 × 3.'
    - t: 19
      note: 'Each step multiplies again: 2 × 2 × 2, not 2 × 3.'
  - kind: number
    ask: And the second?
    right: 23
    reply: So it ends at [25, 23], and you never ran A.
    slips:
    - t: 5
      note: That’s after one step.
    - t: 15
      note: 'Each step multiplies again: 2 × 2 × 2, not 2 × 3.'
    - t: 17
      note: 'Each step multiplies again: 2 × 2 × 2, not 2 × 3.'
  format: steps
  prompt: A stretches [1, 1] by 2 and [1, −1] by 1. You start at [4, 2] and run A 3 times.
  reference_answer: '[4, 2] = 3 × [1, 1] + 1 × [1, −1]. After 3 steps: 24 × [1, 1] + 1 × [1, −1] = [25, 23].'
  difficulty: 2
- key: jump-ahead-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  confidence: true
  solved:
  - Split the start into so many of the first eigenvector, plus so many of the second.
  - Multiply each part by its own eigenvalue, once for each step.
  - Add the parts up again.
  parts:
  - kind: number
    ask: How many [1, 1] are in the start?
    right: 2
    reply: '[3, 1] is 2 × [1, 1] plus 1 × [1, −1].'
    slips:
    - t: 1
      note: That’s how many [1, −1] there are.
    - t: 3
      note: That’s its first number. Split it into the two arrows.
  - kind: number
    ask: After 3 steps, what has that part been multiplied by?
    right: 27
    reply: 3 × 3 × 3 = 27.
    slips:
    - t: 9
      note: Each step multiplies again. The steps don’t add up.
  - kind: number
    ask: Add the parts up again. What’s the first number now?
    right: 53
    reply: 54 × [1, 1] plus −1 × [1, −1] is [53, 55].
    slips:
    - t: 5
      note: That’s after one step.
    - t: 15
      note: 'Each step multiplies again: 3 × 3 × 3, not 3 × 3.'
    - t: 17
      note: 'Each step multiplies again: 3 × 3 × 3, not 3 × 3.'
  - kind: number
    ask: And the second?
    right: 55
    reply: So it ends at [53, 55], and you never ran A.
    slips:
    - t: 7
      note: That’s after one step.
    - t: 21
      note: 'Each step multiplies again: 3 × 3 × 3, not 3 × 3.'
    - t: 19
      note: 'Each step multiplies again: 3 × 3 × 3, not 3 × 3.'
  format: steps
  prompt: A stretches [1, 1] by 3 and [1, −1] by −1. You start at [3, 1] and run A 3 times.
  reference_answer: '[3, 1] = 2 × [1, 1] + 1 × [1, −1]. After 3 steps: 54 × [1, 1] + −1 × [1, −1] = [53, 55].'
  difficulty: 2
  case_of: jump-ahead
- key: jump-ahead-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  confidence: true
  solved:
  - Split the start into so many of the first eigenvector, plus so many of the second.
  - Multiply each part by its own eigenvalue, once for each step.
  - Add the parts up again.
  parts:
  - kind: number
    ask: How many [2, 1] are in the start?
    right: 1
    reply: '[3, 0] is 1 × [2, 1] plus 1 × [1, −1].'
    slips:
    - t: 3
      note: That’s its first number. Split it into the two arrows.
  - kind: number
    ask: After 4 steps, what has that part been multiplied by?
    right: 16
    reply: 2 × 2 × 2 × 2 = 16.
    slips:
    - t: 8
      note: Each step multiplies again. The steps don’t add up.
  - kind: number
    ask: Add the parts up again. What’s the first number now?
    right: 32
    reply: 16 × [2, 1] plus 0 × [1, −1] is [32, 16].
    slips:
    - t: 4
      note: That’s after one step.
    - t: 16
      note: 'Each step multiplies again: 2 × 2 × 2 × 2, not 2 × 4.'
  - kind: number
    ask: And the second?
    right: 16
    reply: So it ends at [32, 16], and you never ran A.
    slips:
    - t: 2
      note: That’s after one step.
    - t: 8
      note: 'Each step multiplies again: 2 × 2 × 2 × 2, not 2 × 4.'
  format: steps
  prompt: A stretches [2, 1] by 2 and [1, −1] by 0. You start at [3, 0] and run A 4 times.
  reference_answer: '[3, 0] = 1 × [2, 1] + 1 × [1, −1]. After 4 steps: 16 × [2, 1] + 0 × [1, −1] = [32, 16].'
  difficulty: 2
  case_of: jump-ahead
- key: jump-ahead-4
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  confidence: true
  solved:
  - Split the start into so many of the first eigenvector, plus so many of the second.
  - Multiply each part by its own eigenvalue, once for each step.
  - Add the parts up again.
  parts:
  - kind: number
    ask: How many [1, 0] are in the start?
    right: 3
    reply: '[5, 2] is 3 × [1, 0] plus 2 × [1, 1].'
    slips:
    - t: 2
      note: That’s how many [1, 1] there are.
    - t: 5
      note: That’s its first number. Split it into the two arrows.
  - kind: number
    ask: After 2 steps, what has that part been multiplied by?
    right: 9
    reply: 3 × 3 = 9.
    slips:
    - t: 6
      note: Each step multiplies again. The steps don’t add up.
  - kind: number
    ask: Add the parts up again. What’s the first number now?
    right: 35
    reply: 27 × [1, 0] plus 8 × [1, 1] is [35, 8].
    slips:
    - t: 13
      note: That’s after one step.
    - t: 26
      note: 'Each step multiplies again: 3 × 3, not 3 × 2.'
  - kind: number
    ask: And the second?
    right: 8
    reply: So it ends at [35, 8], and you never ran A.
    slips:
    - t: 4
      note: That’s after one step.
  format: steps
  prompt: A stretches [1, 0] by 3 and [1, 1] by 2. You start at [5, 2] and run A 2 times.
  reference_answer: '[5, 2] = 3 × [1, 0] + 2 × [1, 1]. After 2 steps: 27 × [1, 0] + 8 × [1, 1] = [35, 8].'
  difficulty: 2
  case_of: jump-ahead
- key: in-the-long-run
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  groups:
    Grows and grows:
    - '1.1'
    - '3'
    Dies out:
    - '0.9'
    - '0'
    - −0.5
    Stays the same size:
    - '1'
    - −1
  replies:
  - piece: −0.5
    note: It flips each time and halves each time. Half of a half of a half is soon nothing.
  - piece: '1.1'
    note: 10% more each step. After 50 steps that’s over 100 times as much.
  - piece: −1
    note: It flips each time, and its length never changes.
  format: sort
  prompt: A step runs again and again. What happens to a part with this eigenvalue?
  reference_answer: Forget the sign. Above 1 grows, below 1 dies out, and exactly 1 keeps its size.
  difficulty: 2
- key: in-the-long-run-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  groups:
    Practically only u, and huge:
    - u + w
    - 0.01 u + 100 w
    Practically nothing:
    - w
    - 50 w
  replies:
  - piece: 0.01 u + 100 w
    note: After 10 steps, u is 1024 times as large and w about 1000 times smaller.
  - piece: 50 w
    note: 50 halved again and again still goes to nothing.
  format: sort
  prompt: 'Each start is split into eigenvector parts: u has the eigenvalue 2, and w has 0.5. After many steps,
    what’s left?'
  reference_answer: However small the growing part is at the start, it wins in the end. If it isn’t there at all,
    it never shows up.
  difficulty: 2
  case_of: in-the-long-run
- key: in-the-long-run-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  groups:
    Grows and grows:
    - 'Savings: × 1.02 a year'
    - 'Rumor: × 3 a day'
    Dies out:
    - 'Extra heat in the tea: × 0.8 a minute'
    - 'Medicine in the blood: × 0.5 every 4 hours'
  replies:
  - piece: 'Savings: × 1.02 a year'
    note: Slow, and still above 1. It doubles in about 35 years.
  format: sort
  prompt: 'Tea, savings, a rumor and a medicine: each is multiplied by one number per step. What happens in the
    long run?'
  reference_answer: Above 1 grows, below 1 dies out. How far it is from 1 tells you how fast.
  difficulty: 2
  case_of: in-the-long-run
- key: power-claims
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Think of the parts, one by one.
  - What does one more step do to each?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Entry by entry isn’t step by step.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: For which kind of matrix does it work?
    right:
    - One with zeros off the diagonal
    wrong:
    - t: One with small numbers
      note: '[[1, 1], [0, 1]] has small ones. Two steps give [[1, 2], [0, 1]].'
    - t: One with equal numbers
      note: '[[1, 1], [1, 1]] twice is [[2, 2], [2, 2]].'
    reply: Then each axis minds its own business.
  format: steps
  prompt: '**Claim:** to run A twice, square every number in it.'
  reference_answer: 'A twice is A @ A: rows meet columns. You can only count on squaring the numbers when everything
    off the diagonal is 0.'
  difficulty: 2
- key: power-claims-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Think of the parts, one by one.
  - What does one more step do to each?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Those arrows stay on their lines, step after step.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What happens to an eigenvalue of 3?
    right:
    - It becomes 9
    wrong:
    - t: It stays 3
      note: Two steps stretch twice.
    - t: It becomes 6
      note: The steps multiply. They don’t add.
    reply: Three times as long, and then three times that.
  format: steps
  prompt: '**Claim:** every eigenvector of A is also an eigenvector of A @ A.'
  reference_answer: Running A twice squares every eigenvalue, and every eigenvector of A stays one.
  difficulty: 2
  case_of: power-claims
- key: power-claims-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Think of the parts, one by one.
  - What does one more step do to each?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Nothing comes from nothing.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which start breaks it?
    right:
    - One with none of that part in it
    wrong:
    - t: One with very little of it
      note: A tiny part that doubles each week is soon the largest.
    - t: One with a minus on it
      note: It grows just the same, only the other way.
    reply: 0 times 1,024 is still 0.
  format: steps
  prompt: '**Claim:** the part with the largest eigenvalue shows up in every start, sooner or later.'
  reference_answer: A step stretches the parts that are there. It never makes a new one.
  difficulty: 2
  case_of: power-claims
- key: many-steps-in-code
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [1, 2]])
  - start = np.array([1, 0])
  - three = A ** 3
  - 'print(three @ start)              # [8 1]'
  solved:
  - Work out two steps by hand.
  - Compare with what the program prints.
  - Which line isn’t a matrix step?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The matrix and the start are right. Which line should make three steps out of one?
    reply: '`A ** 3` cubes each number on its own: [[8, 1], [1, 8]].'
  - kind: fix
    ask: Fix it.
    text: three = {{np.linalg.matrix_power(A, 3)}}
    tiles:
    - t: 3 * A
      note: That’s one step, three times as large.
    - t: np.power(A, 3)
      note: That cubes each number too.
    reply: That’s A @ A @ A, and it sends [1, 0] to [14, 13].
    typed:
    - three = A @ A @ A
    slips:
    - t: three = A * A * A
      note: '`*` multiplies number by number as well.'
    - t: three = A @ A
      note: That’s only two steps.
  - kind: choice
    ask: Why did it come out as [8, 1]?
    right:
    - '`**` works on each number alone'
    wrong:
    - t: The start is the wrong arrow
      note: '[1, 0] is just the start you wanted.'
    - t: '`@` goes the wrong way around'
      note: A stands left of the start, as it should.
    - t: It starts counting too early
      note: The number of steps is right.
    reply: The 2 became 8 and the 1 stayed 1. No row met a column.
  format: steps
  prompt: The program should run A three times on [1, 0]. By hand you get [14, 13].
  reference_answer: '`**` works entry by entry. For steps use `np.linalg.matrix_power`, or `@` again and again.'
  difficulty: 2
- key: many-steps-in-code-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [1, 2]])
  - 'taste = np.array([1, 0])           # week 0'
  - 'for week in range(2):'
  - '    taste = A @ taste'
  - 'print(taste)                      # [5 4]'
  solved:
  - Work out two steps by hand.
  - Compare with what the program prints.
  - Which line isn’t a matrix step?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are right, and line 4 is one real step. How many steps does it make?
    reply: '`range(2)` runs twice, so it stops in week 2.'
  - kind: fix
    ask: Fix it.
    text: 'for week in range({{3}}):'
    tiles:
    - t: '4'
      note: That goes on to week 4.
    - t: '1'
      note: That’s one step.
    reply: Three steps lead from week 0 to week 3.
    typed:
    - 'for week in range(0, 3):'
    - 'for week in range(1, 4):'
    - 'for week in [1, 2, 3]:'
    slips:
    - t: 'for week in range(1, 3):'
      note: That’s 1 and 2, so still two steps.
  - kind: choice
    ask: How do you check it by hand?
    right:
    - ½ × 27 + ½ × 1 = 14
    wrong:
    - t: 2 × 3 = 6
      note: That’s one step made three times as large.
    - t: 2³ = 8
      note: That cubes one number of A.
    reply: '[1, 0] is half of [1, 1] and half of [1, −1]. One half grows 27 times.'
  format: steps
  prompt: 'Week 0 is the start. The program should print where the taste is in week 3: [14, 13].'
  reference_answer: Count the steps, not the weeks you can name. From week 0 to week 3 it’s three.
  difficulty: 2
  case_of: many-steps-in-code
- key: many-steps-in-code-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 1], [1, 2]])
  - up, down = np.array([1, 1]), np.array([1, -1])
  - fast = 0.5 * 3**10 * up + 0.5 * 1**10 * down
  - slow = np.linalg.matrix_power(A, 10) @ np.array([1, 0])
  - 'print(fast)                       # [29525. 29524.]'
  - 'print(slow)                       # [29525 29524]'
  solved:
  - Work out two steps by hand.
  - Compare with what the program prints.
  - Which line isn’t a matrix step?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Here `**` is fine. Why?
    right:
    - 3 is a single number, the eigenvalue
    wrong:
    - t: The matrix is small
      note: For [[2, 1], [1, 2]] itself, `**` gives the wrong thing.
    - t: 10 is an even number
      note: That only matters for negative eigenvalues.
    reply: Along an eigenvector, a step is just “times 3”. Ten of them are 3 to the 10th.
  format: steps
  prompt: The program jumps 10 weeks ahead with the eigenvectors, and checks itself.
  reference_answer: Powers of a matrix are hard, and powers of a number are easy. Eigenvectors turn one into the
    other.
  difficulty: 2
  case_of: many-steps-in-code
- key: repeat-recall-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: recall
  dimension: recall
  text: '{{81}} times'
  decoys:
  - '12'
  - '7'
  - '64'
  format: blanks
  prompt: An eigenvector has the eigenvalue 3. After 4 steps, it’s how many times as long?
  reference_answer: 3 × 3 × 3 × 3 = 81.
  difficulty: 1
- key: repeat-recall-2
  concept: repeated-matrix-steps
  kind: end_check
  stage: recall
  dimension: recall
  items:
  - Split the start into eigenvector parts
  - Multiply each part by its eigenvalue to the nth
  - Add the parts up again
  format: order
  prompt: In which order do you jump many steps ahead?
  reference_answer: Each part minds its own business, so a power of a number is enough.
  difficulty: 1
- key: repeat-apply-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: apply
  dimension: application
  answer: 32
  tolerance: 0
  format: numeric
  prompt: A doubles [1, 1] and sends [1, −1] to zero. The start is [5, 3]. What is the **first** number after 3
    steps?
  reference_answer: '[5, 3] = 4 × [1, 1] + 1 × [1, −1]. The first part grows 8 times: 32 × [1, 1]. The second is
    gone.'
  difficulty: 3
- key: repeat-distinguish-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Dies out:
    - '0.99'
    - −0.3
    Keeps its size:
    - '1'
    - −1
    Grows:
    - −2
    - '1.01'
  replies:
  - piece: −2
    note: It flips each time and doubles each time.
  - piece: '0.99'
    note: 'Slowly, and surely: after 500 steps less than 1% is left.'
  format: sort
  prompt: Each number is an eigenvalue. What happens to its part after many steps?
  reference_answer: Ignore the sign, and compare with 1.
  difficulty: 2
- key: repeat-transfer-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: transfer
  dimension: application
  answer: 320
  tolerance: 0
  format: numeric
  prompt: A colony doubles every hour. It starts with 5 cells. How many are there after 6 hours?
  reference_answer: 5 × 2 × 2 × 2 × 2 × 2 × 2 = 5 × 64.
  difficulty: 2
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: eigenvectors-and-eigenvalues -->
<!-- short -->

<!-- task: back-to-the-factor -->

<!-- task: back-to-the-second-one -->

<!-- task: back-to-the-parts -->

## Week after week {#repeat}
<!-- locator: Idea 2 -->
<!-- concept: repeated-matrix-steps -->
<!-- short -->

This machine runs every week. It keeps one and a half times each number, and adds half of the other.

An action fan starts at [2, 0]. A week later it’s [3, 1], then [5, 3].

<!-- figure: 1 -->

### Run it a few times
Each press is one week. Watch what grows, and what doesn’t.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- figure: 4 -->

<!-- task: jump-ahead -->

<!-- task: in-the-long-run -->

<!-- task: power-claims -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: repeated-matrix-steps -->
<!-- short -->

<!-- task: many-steps-in-code -->

### Tell a friend
Split the start into eigenvector parts. Many steps are then only powers of a number, one for each part.

Next puzzle: can you take the machine **itself** apart, so that a hundred runs fit into one short line?

## Week after week {#full-repeat}
<!-- locator: Full text -->

A machine that runs once a week: 1.5 of each number, plus 0.5 of the other. A taste goes from [2, 0] to [3, 1], [5, 3], [9, 7]. Where is it in week 100?

You could multiply a hundred times. Or you look for the arrows that don’t turn. This machine doubles [1, 1] and leaves [1, −1] alone. And [2, 0] is one of each:

[2, 0] = 1 × [1, 1] + 1 × [1, −1].

Each week doubles the first part and does nothing to the second. So in week n you have 2ⁿ × [1, 1] + [1, −1]. Week 10 is [1025, 1023], and week 100 takes one line on a calculator.

In general: **split, multiply each part by its eigenvalue to the nth, add up again**.

That also tells you what happens in the long run. Ignore the sign of an eigenvalue:

- above 1, its part grows without end
- below 1, its part dies out
- at exactly 1, its part keeps its size

Compound interest works like this, and so do rumors, cooling tea and medicine in the blood. Each is “times the same number, again and again”. Eigenvectors let you see a tangled system as a few of those, side by side.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Diagonalization, similarity, and powers of a matrix](https://understandinglinearalgebra.org/sec-eigen-diag.html) in Understanding Linear Algebra by David Austin, a free textbook with exercises.
