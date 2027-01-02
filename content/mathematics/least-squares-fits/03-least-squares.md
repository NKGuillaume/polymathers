---
slug: least-squares
title: 'Least squares: the best line'
objectives:
- Find the line with the smallest squared misses
- Check a fitted line with two sums
- Fit a line in code
concepts:
- least-squares-fit
exercises:
- key: back-to-leftovers
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow.
  - Dot what’s left with the line’s arrow.
  parts:
  - kind: number
    ask: What is the leftover dotted with the line’s arrow?
    right: 0
    reply: '[−1, 2] · [2, 1] = 0.'
  - kind: choice
    ask: So, is it the shadow?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Only a dot product of 0 makes it the shadow.
    reply: 0 means a right angle, and that’s the closest spot.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: Is [6, 3] the shadow of [5, 5] on the line through [2, 1]?
  reference_answer: '[−1, 2] · [2, 1] = 0. So it’s the shadow.'
  difficulty: 2
- key: back-to-leftovers-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow.
  - Dot what’s left with the line’s arrow.
  parts:
  - kind: number
    ask: What is the leftover dotted with the line’s arrow?
    right: -1
    reply: '[1, −2] · [1, 1] = −1.'
  - kind: choice
    ask: So, is it the shadow?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Only a dot product of 0 makes it the shadow.
    reply: It isn’t 0, so a closer spot is further along or further back.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: Is [4, 4] the shadow of [5, 2] on the line through [1, 1]?
  reference_answer: '[1, −2] · [1, 1] = −1. So it isn’t the shadow.'
  difficulty: 2
  case_of: back-to-leftovers
- key: back-to-leftovers-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow.
  - Dot what’s left with the line’s arrow.
  parts:
  - kind: number
    ask: What is the leftover dotted with the line’s arrow?
    right: 0
    reply: '[−2, 1] · [1, 2] = 0.'
  - kind: choice
    ask: So, is it the shadow?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Only a dot product of 0 makes it the shadow.
    reply: 0 means a right angle, and that’s the closest spot.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: Is [3, 6] the shadow of [1, 7] on the line through [1, 2]?
  reference_answer: '[−2, 1] · [1, 2] = 0. So it’s the shadow.'
  difficulty: 2
  case_of: back-to-leftovers
- key: back-to-no-answer
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Solve the first two.
  - Try the result in the third.
  parts:
  - kind: number
    ask: 'From the first two: what is x?'
    right: 3
    reply: x = 3 and y = 2 fit the first two.
  - kind: choice
    ask: Do these fit the third as well?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Put both numbers into the third equation.
    reply: The third one disagrees, so nothing fits all three.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: |-
    Two unknowns, three equations:

    - x + y = 5
    - x − y = 1
    - 2x + y = 9

    Is there an answer that fits all three?
  reference_answer: The first two give x = 3, y = 2. The third one disagrees, so there’s no exact answer.
  difficulty: 2
- key: back-to-no-answer-2
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Solve the first two.
  - Try the result in the third.
  parts:
  - kind: number
    ask: 'From the first two: what is x?'
    right: 4
    reply: x = 4 and y = 2 fit the first two.
  - kind: choice
    ask: Do these fit the third as well?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Put both numbers into the third equation.
    reply: All three agree.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: |-
    Two unknowns, three equations:

    - x + y = 6
    - x − y = 2
    - x + 3y = 10

    Is there an answer that fits all three?
  reference_answer: The first two give x = 4, y = 2. The third one agrees.
  difficulty: 2
  case_of: back-to-no-answer
- key: back-to-no-answer-3
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Solve the first two.
  - Try the result in the third.
  parts:
  - kind: number
    ask: 'From the first two: what is x?'
    right: 3
    reply: x = 3 and y = 2 fit the first two.
  - kind: choice
    ask: Do these fit the third as well?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Put both numbers into the third equation.
    reply: The third one disagrees, so nothing fits all three.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: |-
    Two unknowns, three equations:

    - x + 2y = 7
    - x = 3
    - x + y = 6

    Is there an answer that fits all three?
  reference_answer: The first two give x = 3, y = 2. The third one disagrees, so there’s no exact answer.
  difficulty: 2
  case_of: back-to-no-answer
- key: one-number-fit
  concept: least-squares-fit
  kind: check
  dimension: application
  confidence: true
  solved:
  - Dot the action list with the points list.
  - Dot the action list with itself.
  - Divide the first by the second, as for a shadow.
  parts:
  - kind: number
    ask: Which k fits best?
    right: 1
    reply: 9 / 9 = 1.
    slips:
    - t: 9
      note: Divide that by [1, 2, 2] · [1, 2, 2], which is 9.
  - kind: number
    ask: How much do the squared misses add up to?
    right: 9
    reply: 'The misses are [2, −2, 1]. Squared and added: 9.'
    slips:
    - t: 1
      note: Square each miss before you add. Otherwise pluses and minuses cancel out.
    - t: 5
      note: Square each miss before you add.
  - kind: choice
    ask: Could another k do better?
    right:
    - No, the misses are at a right angle to the action list
    wrong:
    - t: Yes, one that goes exactly through one of the dots
      note: Going through a dot isn’t the goal. With any other k, the squares add up to more.
    - t: Nobody can tell without trying them all
      note: 'The dot product with the misses tells you: it’s 0.'
    reply: '[2, −2, 1] · [1, 2, 2] = 0.'
  format: steps
  prompt: 'Leo gave 3 films up to 10 points. Their action is [1, 2, 2], and the points above average are [3, 0,
    3]. The model is: points = k × action.'
  reference_answer: k = 9 / 9 = 1. The misses [2, −2, 1] add up to 9 when squared, and no other k gets below that.
  difficulty: 2
- key: one-number-fit-2
  concept: least-squares-fit
  kind: check
  dimension: application
  confidence: true
  solved:
  - Dot the action list with the points list.
  - Dot the action list with itself.
  - Divide the first by the second, as for a shadow.
  parts:
  - kind: number
    ask: Which k fits best?
    right: 2
    reply: 12 / 6 = 2.
    slips:
    - t: 12
      note: Divide that by [1, 1, 2] · [1, 1, 2], which is 6.
  - kind: number
    ask: How much do the squared misses add up to?
    right: 2
    reply: 'The misses are [1, −1, 0]. Squared and added: 2.'
    slips:
    - t: 0
      note: Square each miss before you add. Otherwise pluses and minuses cancel out.
  - kind: choice
    ask: Could another k do better?
    right:
    - No, the misses are at a right angle to the action list
    wrong:
    - t: Yes, one that goes exactly through one of the dots
      note: Going through a dot isn’t the goal. With any other k, the squares add up to more.
    - t: Nobody can tell without trying them all
      note: 'The dot product with the misses tells you: it’s 0.'
    reply: '[1, −1, 0] · [1, 1, 2] = 0.'
  format: steps
  prompt: 'Tess gave 3 films up to 10 points. Their action is [1, 1, 2], and the points above average are [3, 1,
    4]. The model is: points = k × action.'
  reference_answer: k = 12 / 6 = 2. The misses [1, −1, 0] add up to 2 when squared, and no other k gets below that.
  difficulty: 2
  case_of: one-number-fit
- key: one-number-fit-3
  concept: least-squares-fit
  kind: check
  dimension: application
  confidence: true
  solved:
  - Dot the action list with the points list.
  - Dot the action list with itself.
  - Divide the first by the second, as for a shadow.
  parts:
  - kind: number
    ask: Which k fits best?
    right: 2
    reply: 10 / 5 = 2.
    slips:
    - t: 10
      note: Divide that by [2, 1] · [2, 1], which is 5.
  - kind: number
    ask: How much do the squared misses add up to?
    right: 5
    reply: 'The misses are [−1, 2]. Squared and added: 5.'
    slips:
    - t: 1
      note: Square each miss before you add. Otherwise pluses and minuses cancel out.
    - t: 3
      note: Square each miss before you add.
  - kind: choice
    ask: Could another k do better?
    right:
    - No, the misses are at a right angle to the action list
    wrong:
    - t: Yes, one that goes exactly through one of the dots
      note: Going through a dot isn’t the goal. With any other k, the squares add up to more.
    - t: Nobody can tell without trying them all
      note: 'The dot product with the misses tells you: it’s 0.'
    reply: '[−1, 2] · [2, 1] = 0.'
  format: steps
  prompt: 'Ben gave 2 films up to 10 points. Their action is [2, 1], and the points above average are [3, 4]. The
    model is: points = k × action.'
  reference_answer: k = 10 / 5 = 2. The misses [−1, 2] add up to 5 when squared, and no other k gets below that.
  difficulty: 2
  case_of: one-number-fit
- key: one-number-fit-4
  concept: least-squares-fit
  kind: check
  dimension: application
  confidence: true
  solved:
  - Dot the action list with the points list.
  - Dot the action list with itself.
  - Divide the first by the second, as for a shadow.
  parts:
  - kind: number
    ask: Which k fits best?
    right: 2
    reply: 20 / 10 = 2.
    slips:
    - t: 20
      note: Divide that by [1, 3] · [1, 3], which is 10.
  - kind: number
    ask: How much do the squared misses add up to?
    right: 10
    reply: 'The misses are [3, −1]. Squared and added: 10.'
    slips:
    - t: 2
      note: Square each miss before you add. Otherwise pluses and minuses cancel out.
    - t: 4
      note: Square each miss before you add.
  - kind: choice
    ask: Could another k do better?
    right:
    - No, the misses are at a right angle to the action list
    wrong:
    - t: Yes, one that goes exactly through one of the dots
      note: Going through a dot isn’t the goal. With any other k, the squares add up to more.
    - t: Nobody can tell without trying them all
      note: 'The dot product with the misses tells you: it’s 0.'
    reply: '[3, −1] · [1, 3] = 0.'
  format: steps
  prompt: 'Ana gave 2 films up to 10 points. Their action is [1, 3], and the points above average are [5, 5]. The
    model is: points = k × action.'
  reference_answer: k = 20 / 10 = 2. The misses [3, −1] add up to 10 when squared, and no other k gets below that.
  difficulty: 2
  case_of: one-number-fit
- key: is-it-the-best-line
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Work out what the line says at each film.
  - Miss = what the film got, minus what the line says.
  - 'In the best line, both sums are 0: the misses, and the misses times action.'
  parts:
  - kind: number
    ask: What do the misses add up to?
    right: 0
    reply: The misses are −0.5, 1, −0.5.
    slips:
    - t: 2
      note: Keep the minus signs.
  - kind: number
    ask: And each miss times its action, added up?
    right: 0
    reply: −0.5 × 0 + 1 × 1 + −0.5 × 2 = 0.
  - kind: choice
    ask: Is it the best line?
    right:
    - Yes, nothing beats it
    wrong:
    - t: No, shift the whole line
      note: Shifting helps only if the misses add up to something else than 0.
    - t: No, tilt it
      note: Tilting helps only if the second sum isn’t 0.
    reply: Both sums are 0. The misses have nothing left that a line could use.
  format: steps
  prompt: 'Films with action 0, 1, 2 got 1, 3, 2 stars. Someone suggests the line: stars = 0.5 × action + 1.5.'
  reference_answer: The misses are −0.5, 1, −0.5. They add up to 0, and times action to 0. Both sums are 0. The
    misses have nothing left that a line could use.
  difficulty: 2
- key: is-it-the-best-line-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Work out what the line says at each film.
  - Miss = what the film got, minus what the line says.
  - 'In the best line, both sums are 0: the misses, and the misses times action.'
  parts:
  - kind: number
    ask: What do the misses add up to?
    right: 0
    reply: The misses are 0, −1, 1.
    slips:
    - t: 2
      note: Keep the minus signs.
  - kind: number
    ask: And each miss times its action, added up?
    right: 1
    reply: 0 × 0 + −1 × 1 + 1 × 2 = 1.
  - kind: choice
    ask: Is it the best line?
    right:
    - No, tilt it
    wrong:
    - t: Yes, nothing beats it
      note: The first sum is 0. The second one has to be 0 as well.
    - t: No, shift the whole line
      note: The misses already add up to 0, so the height is right for this slope.
    reply: The second sum is above 0, so films with more action are missed upward. The line has to get steeper.
  format: steps
  prompt: 'Films with action 0, 1, 2 got 0, 0, 3 stars. Someone suggests the line: stars = 1 × action + 0.'
  reference_answer: The misses are 0, −1, 1. They add up to 0, and times action to 1. The second sum is above 0,
    so films with more action are missed upward. The line has to get steeper.
  difficulty: 2
  case_of: is-it-the-best-line
- key: is-it-the-best-line-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Work out what the line says at each film.
  - Miss = what the film got, minus what the line says.
  - 'In the best line, both sums are 0: the misses, and the misses times action.'
  parts:
  - kind: number
    ask: What do the misses add up to?
    right: 3
    reply: The misses are 2, −1, 2.
    slips:
    - t: 5
      note: Keep the minus signs.
  - kind: number
    ask: And each miss times its action, added up?
    right: 6
    reply: 2 × 1 + −1 × 2 + 2 × 3 = 6.
  - kind: choice
    ask: Is it the best line?
    right:
    - No, shift the whole line
    wrong:
    - t: Yes, nothing beats it
      note: Then both sums would be 0.
    - t: No, it has to hit a dot
      note: The best line often hits none.
    reply: The misses add up to 3, one for each film. The line sits too low.
  format: steps
  prompt: 'Films with action 1, 2, 3 got 4, 3, 8 points. Someone suggests the line: points = 2 × action + 0.'
  reference_answer: The misses are 2, −1, 2. They add up to 3, and times action to 6. The misses add up to 3, one
    for each film. The line sits too low.
  difficulty: 2
  case_of: is-it-the-best-line
- key: two-sums-two-equations
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - 'The two equations are given: one for each sum.'
  - Take a multiple of the first from the second, so that only the slope is left.
  - Then put the slope back in.
  parts:
  - kind: number
    ask: What is the slope?
    right: 0.5
    reply: 'Take 2 times the first from the second: 2 × slope = 1.'
    slips:
    - t: -0.5
      note: 'Mind the signs: subtract in the same order on both sides.'
  - kind: number
    ask: And the start?
    right: 1
    reply: 3 × start = 6 − 6 × 0.5, so start = 1.
    slips:
    - t: 2
      note: That’s the average. It’s only the start of a flat line.
  format: steps
  prompt: |-
    Films with action 1, 2, 3 got 1, 3, 2 stars. The two sums are 0 when

    - 3 × start + 6 × slope = 6
    - 6 × start + 14 × slope = 13
  reference_answer: The best line is stars = 0.5 × action + 1.
  difficulty: 2
- key: two-sums-two-equations-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - 'The two equations are given: one for each sum.'
  - Take a multiple of the first from the second, so that only the slope is left.
  - Then put the slope back in.
  parts:
  - kind: number
    ask: What is the slope?
    right: 2
    reply: 'Take 2 times the first from the second: 2 × slope = 4.'
    slips:
    - t: -2
      note: 'Mind the signs: subtract in the same order on both sides.'
  - kind: number
    ask: And the start?
    right: -1
    reply: 3 × start = 9 − 6 × 2, so start = −1.
    slips:
    - t: 3
      note: That’s the average. It’s only the start of a flat line.
  format: steps
  prompt: |-
    Films with action 1, 2, 3 got 2, 1, 6 points. The two sums are 0 when

    - 3 × start + 6 × slope = 9
    - 6 × start + 14 × slope = 22
  reference_answer: The best line is points = 2 × action − 1.
  difficulty: 2
  case_of: two-sums-two-equations
- key: two-sums-two-equations-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - 'The two equations are given: one for each sum.'
  - Take a multiple of the first from the second, so that only the slope is left.
  - Then put the slope back in.
  parts:
  - kind: number
    ask: What is the slope?
    right: -0.5
    reply: 'Take 2 times the first from the second: 2 × slope = −1.'
    slips:
    - t: 0.5
      note: 'Mind the signs: subtract in the same order on both sides.'
  - kind: number
    ask: And the start?
    right: 5
    reply: 3 × start = 12 − 6 × −0.5, so start = 5.
    slips:
    - t: 4
      note: That’s the average. It’s only the start of a flat line.
  format: steps
  prompt: |-
    Films with action 1, 2, 3 got 5, 3, 4 stars. The two sums are 0 when

    - 3 × start + 6 × slope = 12
    - 6 × start + 14 × slope = 23
  reference_answer: The best line is stars = −0.5 × action + 5.
  difficulty: 2
  case_of: two-sums-two-equations
- key: best-line-claims
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Sketch a few dots and a line.
  - Move one dot, or add one.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It may miss every one.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which dots show it?
    right:
    - Action 0, 2, 4, 6 with 2, 1, 2, 5 stars
    wrong:
    - t: Action 0, 2 with 1, 3 stars
      note: With two dots, the line hits both.
    - t: Action 0, 2, 4 with 1, 2, 3 stars
      note: These lie on one line, so it hits all three.
    reply: The best line misses all four by 1 star.
  format: steps
  prompt: '**Claim:** the best line goes through at least one of the dots.'
  reference_answer: Least squares shares the misses out. It doesn’t care about hitting a dot.
  difficulty: 2
- key: best-line-claims-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Sketch a few dots and a line.
  - Move one dot, or add one.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Its squared misses are 0.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Squares can’t add up to less than 0
    wrong:
    - t: Least squares always hits the dots
      note: Only when it can.
    - t: Dots on a line are close together
      note: They can be as far apart as you like.
    reply: So a line without any miss can’t be beaten.
  format: steps
  prompt: '**Claim:** if all the dots lie on one line, least squares finds that line.'
  reference_answer: When there’s an exact answer, the best answer is the exact one.
  difficulty: 2
  case_of: best-line-claims
- key: best-line-claims-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Sketch a few dots and a line.
  - Move one dot, or add one.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It’s worse than that.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: How much does a miss of 6 count, next to a miss of 3?
    right:
    - 4 times as much
    wrong:
    - t: 2 times as much
      note: That’s for plain misses. These are squared.
    - t: 6 times as much
      note: 36 is 6 × 6, but the other one counts 9.
    reply: 36 against 9.
  format: steps
  prompt: '**Claim:** a dot that is missed by twice as much counts twice as much.'
  reference_answer: Twice the miss makes four times the square. One far-off dot can pull the whole line.
  difficulty: 2
  case_of: best-line-claims
- key: best-line-claims-4
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Sketch a few dots and a line.
  - Move one dot, or add one.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For any dots.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Otherwise you could shift the line and do better
    wrong:
    - t: The best line has no misses
      note: It has. They cancel out.
    - t: Half of the dots are above it
      note: One dot far above can balance three below.
    reply: If the misses add up to more than 0, the line sits too low.
  format: steps
  prompt: '**Claim:** the misses of the best line, slope and start both free, add up to 0.'
  reference_answer: Shifting is one of the two things a line can do. At the best line, neither shifting nor tilting
    helps.
  difficulty: 2
  case_of: best-line-claims
- key: more-films-than-numbers
  concept: least-squares-fit
  kind: check
  dimension: application
  code:
  - action = np.array([0, 2, 4, 6])
  - stars = np.array([2, 1, 2, 5])
  - A = np.column_stack([action, np.ones(4)])
  - 'slope, start = np.linalg.solve(A, stars)   # must be square'
  solved:
  - How many equations are there, and how many unknowns?
  - Print the shape of `A` and one row of it.
  - Check the misses at the end.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The ratings are right, and so is `A`. Which line wants an exact answer?
    reply: '`solve` only takes as many equations as unknowns. Here it’s four against two.'
  - kind: fix
    ask: Fix it.
    text: slope, start = np.linalg.solve(A.T @ A, {{A.T @ stars}})
    tiles:
    - t: stars
      note: '`A.T @ A` is (2, 2), and `stars` has 4 numbers. They don’t fit.'
    - t: A @ stars
      note: '(4, 2) and 4 numbers: that doesn’t run.'
    reply: 'Two equations for two unknowns: slope 0.5, start 1.'
    typed:
    - slope, start = np.linalg.lstsq(A, stars)[0]
    - slope, start = np.linalg.lstsq(A, stars, rcond=None)[0]
    - slope, start = np.linalg.inv(A.T @ A) @ A.T @ stars
    - slope, start = np.linalg.pinv(A) @ stars
    slips:
    - t: slope, start = np.linalg.solve(A[:2], stars[:2])
      note: That runs, but it only looks at the first two films.
    - t: slope, start = np.linalg.inv(A) @ stars
      note: '`A` isn’t square, so it has no inverse.'
  - kind: choice
    ask: What does multiplying by `A.T` do?
    right:
    - It asks for misses at a right angle to both columns
    wrong:
    - t: It drops the two worst films
      note: All four films stay in.
    - t: It rounds the ratings
      note: Nothing gets rounded.
    reply: That’s the test for the shadow, once for each column.
  format: steps
  prompt: 'Four films, two unknowns: slope and start. `A` has a row for each film: its action, and a 1 for the start.
    The program stops with an error.'
  reference_answer: '`A.T @ A` and `A.T @ stars` are the two sums. `np.linalg.lstsq(A, stars)` does it all in one
    go.'
  difficulty: 2
- key: more-films-than-numbers-2
  concept: least-squares-fit
  kind: check
  dimension: application
  code:
  - action = np.array([0, 2, 4, 6])
  - stars = np.array([2, 1, 2, 5])
  - A = np.column_stack([action])
  - fit = np.linalg.lstsq(A, stars)[0]
  - 'print(fit)                # [0.71428571]'
  solved:
  - How many equations are there, and how many unknowns?
  - Print the shape of `A` and one row of it.
  - Check the misses at the end.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Two numbers should come out, and only one does. Where does the program say what a line may use?
    reply: '`A` has only the action column, so the line can tilt and can’t shift.'
  - kind: fix
    ask: Fix it.
    text: A = np.column_stack([action, {{np.ones(4)}}])
    tiles:
    - t: np.zeros(4)
      note: 0 times anything adds nothing.
    - t: action
      note: The same column twice brings nothing new.
    reply: 'Now the line has a start as well: [0.5, 1].'
    typed:
    - A = np.column_stack([action, [1, 1, 1, 1]])
    - A = np.column_stack([action, action ** 0])
    - A = np.vander(action, 2)
    slips:
    - t: A = np.column_stack([np.ones(4)])
      note: Now it can only shift. You need both.
  - kind: choice
    ask: What does the column of ones stand for?
    right:
    - Something every film gets
    wrong:
    - t: The first film
      note: It has a 1 for every film.
    - t: A rating of 1 star
      note: It’s not a rating. It’s multiplied by the start.
    reply: The start is added once for each film, whatever its action.
  format: steps
  prompt: The best line for these films is 0.5 × action + 1. This finds another one, through [0, 0].
  reference_answer: Each column is something the line may use. Without ones, every line goes through [0, 0].
  difficulty: 2
  case_of: more-films-than-numbers
- key: back-to-adding-up
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - On crossed lines, the projections add up to the arrow.
  parts:
  - kind: choice
    ask: The arrow?
    right:
    - '[5, −1]'
    wrong:
    - t: '[−1, 5]'
      note: That takes the second one away. They add up.
    - t: '[5, 5]'
      note: The second one goes down by 3.
    reply: '[2, 2] + [3, −3] = [5, −1].'
  format: steps
  prompt: The projections of an arrow on two lines that cross at a right angle are [2, 2] and [3, −3]. What is the
    arrow?
  reference_answer: '[2, 2] + [3, −3] = [5, −1].'
  difficulty: 2
- key: back-to-adding-up-2
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - On crossed lines, the projections add up to the arrow.
  parts:
  - kind: choice
    ask: The arrow?
    right:
    - '[3, 4]'
    wrong:
    - t: '[5, 0]'
      note: That takes the second one away. They add up.
    - t: '[5, 4]'
      note: The second one goes back by 1.
    reply: '[4, 2] + [−1, 2] = [3, 4].'
  format: steps
  prompt: The projections of an arrow on two lines that cross at a right angle are [4, 2] and [−1, 2]. What is the
    arrow?
  reference_answer: '[4, 2] + [−1, 2] = [3, 4].'
  difficulty: 2
  case_of: back-to-adding-up
- key: back-to-adding-up-3
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - On crossed lines, the projections add up to the arrow.
  parts:
  - kind: choice
    ask: The arrow?
    right:
    - '[7, 1]'
    wrong:
    - t: '[−5, 5]'
      note: That takes the second one away. They add up.
    - t: '[7, 5]'
      note: The second one goes down by 2.
    reply: '[1, 3] + [6, −2] = [7, 1].'
  format: steps
  prompt: The projections of an arrow on two lines that cross at a right angle are [1, 3] and [6, −2]. What is the
    arrow?
  reference_answer: '[1, 3] + [6, −2] = [7, 1].'
  difficulty: 2
  case_of: back-to-adding-up
- key: squares-recall-3
  concept: least-squares-fit
  kind: end_check
  stage: recall
  dimension: application
  text: It sees {{9}} before, and {{6}} after.
  decoys:
  - '1'
  - '5'
  replies:
  - piece: '1'
    note: That’s the plain sum, where −2 and 2 cancel out. Square first.
  - piece: '5'
    note: That adds up the sizes. Square each miss first.
  format: blanks
  prompt: A line misses three films by 1, −2 and 2. You move it a little, and the last miss becomes 1. The others
    stay. What does least squares see?
  reference_answer: 'It adds up the squares: 1 + 4 + 4 = 9 before, and 1 + 4 + 1 = 6 after. The new line is better.'
  difficulty: 2
- key: squares-recall-4
  concept: least-squares-fit
  kind: end_check
  stage: recall
  dimension: application
  answer: 0.5
  tolerance: 0.001
  format: numeric
  prompt: A best line with a slope and a start is fitted to four films. Three of the misses are 1, −2 and 0.5. What’s
    the fourth?
  reference_answer: The misses of such a line add up to 0. Otherwise, shifting it up or down would help.
  difficulty: 2
- key: squares-apply-3
  concept: least-squares-fit
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: The model is stars = k × action. Two films have action 1 and 2, and got −1 and 3 stars, counted from the
    average. Which k fits best?
  reference_answer: '[1, 2] · [−1, 3] = 5, and [1, 2] · [1, 2] = 5. 5 / 5 = 1.'
  difficulty: 2
- key: squares-distinguish-2
  concept: least-squares-fit
  kind: end_check
  stage: distinguish
  dimension: analysis
  items:
  - 2, −2, 2
  - 0, 0, 4
  - 3, −3, 0
  format: order
  prompt: Three lines, and their misses on the same films. Sort them from best to worst for least squares.
  reference_answer: The squares add up to 12, 16 and 18.
  difficulty: 3
- key: squares-transfer-2
  concept: least-squares-fit
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: The average of the guesses
    correct: true
  - text: The largest guess
    note: It misses all the others by a lot.
  - text: The guess of the farmer
    note: It may be the best guess. It isn’t the closest to all ten.
  format: choice
  prompt: Ten people guess the weight of a cow. Which single number has the smallest squared misses?
  reference_answer: 'The best flat line is the average: only then do the misses add up to 0.'
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: orthogonal-projection -->
<!-- short -->

<!-- task: back-to-leftovers -->

<!-- task: back-to-no-answer -->

<!-- task: back-to-adding-up -->

## Four films, one line {#line}
<!-- locator: Idea 2 -->
<!-- concept: least-squares-fit -->
<!-- short -->

Maya rated four films. Their action was 0, 2, 4 and 6, and she gave them 2, 1, 2 and 5 stars.

CineMatch wants a line: so many stars for each point of action. **No line goes through all four.**

<!-- figure: 1 -->

### Every miss gets a square
Each square is as wide as the miss is high. A good line keeps all the squares together small.

<!-- figure: 2 -->

### Why squares?
Someone suggests adding up the plain misses. Then a flat line at 2.5 stars looks perfect.

<!-- figure: 3 -->

### It’s a projection again
Write all four ratings as one arrow with four numbers. A line can only make some of those arrows. Least squares takes the closest one it can make.

<!-- figure: 4 -->

<!-- task: one-number-fit -->

<!-- task: is-it-the-best-line -->

### From two sums to two equations
The misses add up to 0. So what the line says adds up to what she gave:

films × start + all the action × slope = all the stars

Multiply each film by its action first, and the other sum gives a second equation. **Two unknowns, two equations.**

<!-- task: two-sums-two-equations -->

<!-- task: more-films-than-numbers -->

## Try to break it {#together}
<!-- locator: Idea 3 -->
<!-- concept: least-squares-fit -->
<!-- short -->

<!-- task: best-line-claims -->

### Tell a friend
When no line fits, take the one with the smallest squares. Its misses add up to 0, and so do the misses times action.

Next puzzle: for a new film, the line says 3.5 stars. **How sure is that?**

## Four films, one line {#full-line}
<!-- locator: Full text -->

Four ratings, one line, and no line goes through all of them. In the language of the last unit: four equations, two unknowns, no solution.

Giving up is one way. **Least squares** is the better one: take the line whose squared misses add up to the least. For Maya’s films, that’s 0.5 × action + 1. It misses every film by 1 star, and the squares add up to 4.

**Why squares?** Plain misses cancel out: a miss of 3 above and a miss of 3 below look like no miss at all. Squares don’t. They also punish big misses hard: twice as far off counts four times.

**It’s a shadow.** Put the four ratings into one arrow with four numbers. Changing slope and start, a line can reach many such arrows, but not this one. Least squares finds the closest arrow it can reach. And you know the test for closest: what’s left over is at a right angle to everything the line can use. The line uses two lists, action and ones. So there are two sums:

- the misses add up to 0,
- the misses times action add up to 0.

Turn that around, and you get two equations for slope and start. In code, `A` has a row for each film and a column for each thing the line may use:

```
A = np.column_stack([action, ones])
both = A.T @ A
np.linalg.solve(both, A.T @ stars)
```

Here’s the symmetric `A.T @ A` again. `np.linalg.lstsq(A, stars)` does the same in one step, and more safely.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The method of least squares](https://textbooks.math.gatech.edu/ila/least-squares.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook. It draws the shadow picture for three dots.
