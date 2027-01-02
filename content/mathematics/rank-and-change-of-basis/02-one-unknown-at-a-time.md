---
slug: one-unknown-at-a-time
title: 'Elimination: one at a time'
objectives:
- Take rows away from each other until the answer can be read off
- Tell which steps are safe, and why
- Spot the step that went wrong in a program
concepts:
- row-reduction
exercises:
- key: back-to-how-many
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - x + y = 4
  - 2x + 2y = 9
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
      note: That would need an 8 on the right.
    reply: Doubled, the first line says 8, not 9.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  format: steps
  prompt: How many pairs x and y fit both lines?
  reference_answer: Doubled, the first line says 8, not 9.
  difficulty: 2
- key: back-to-how-many-2
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - x + 2y = 5
  - 2x + y = 4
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
      note: The second line isn’t the first one, stretched.
    reply: The left sides are different mixes, so the lines cross.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  format: steps
  prompt: How many pairs x and y fit both lines?
  reference_answer: The left sides are different mixes, so the lines cross.
  difficulty: 2
  case_of: back-to-how-many
- key: back-to-how-many-3
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - x + 3y = 2
  - 2x + 6y = 4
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
      note: Doubled, the first line says 4. They agree.
    reply: The second line is the first one, doubled on both sides.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  format: steps
  prompt: How many pairs x and y fit both lines?
  reference_answer: The second line is the first one, doubled on both sides.
  difficulty: 2
  case_of: back-to-how-many
- key: back-to-nearly-zero
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Is every number in it exact in a computer?
  - Halves and quarters are. Tenths aren’t.
  parts:
  - kind: choice
    ask: What does Python say?
    right:
    - 'False'
    wrong:
    - t: 'True'
      note: On paper it is 0. In a computer, 0.1 is rounded.
    reply: 0.1 is rounded, so something tiny is left.
  format: steps
  prompt: A program asks `0.3 - 0.1 * 3 == 0`.
  reference_answer: 0.1 is rounded, so something tiny is left.
  difficulty: 2
- key: back-to-nearly-zero-2
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Is every number in it exact in a computer?
  - Halves and quarters are. Tenths aren’t.
  parts:
  - kind: choice
    ask: What does Python say?
    right:
    - 'True'
    wrong:
    - t: 'False'
      note: Rounding hits tenths, not halves.
    reply: A half is exact in a computer.
  format: steps
  prompt: A program asks `0.5 * 4 - 2 == 0`.
  reference_answer: A half is exact in a computer.
  difficulty: 2
  case_of: back-to-nearly-zero
- key: back-to-nearly-zero-3
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Is every number in it exact in a computer?
  - Halves and quarters are. Tenths aren’t.
  parts:
  - kind: choice
    ask: What does Python say?
    right:
    - 'True'
    wrong:
    - t: 'False'
      note: The tiny leftover is well within what `isclose` allows.
    reply: It asks for close, not for equal.
  format: steps
  prompt: A program asks `np.isclose(0.3 - 0.1 * 3, 0)`.
  reference_answer: It asks for close, not for equal.
  difficulty: 2
  case_of: back-to-nearly-zero
- key: back-to-lists
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - 'First stretch: 2 × [1, 3] is [2, 6].'
  - Then take it away, place by place.
  parts:
  - kind: choice
    ask: What’s left?
    right:
    - '[3, 1]'
    wrong:
    - t: '[4, 4]'
      note: That takes [1, 3] away only once.
    - t: '[7, 13]'
      note: That adds it. Take it away.
    reply: '[5, 7] less [2, 6].'
  format: steps
  prompt: Take 2 × [1, 3] away from [5, 7]. What’s left?
  reference_answer: '[3, 1] is left.'
  difficulty: 2
- key: back-to-lists-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - 'First stretch: 3 × [1, −1] is [3, −3].'
  - Then take it away, place by place.
  parts:
  - kind: choice
    ask: What’s left?
    right:
    - '[1, 4]'
    wrong:
    - t: '[1, −2]'
      note: Taking away −3 adds 3.
    - t: '[3, 2]'
      note: That takes [1, −1] away only once.
    reply: '[4, 1] less [3, −3].'
  format: steps
  prompt: Take 3 × [1, −1] away from [4, 1]. What’s left?
  reference_answer: '[1, 4] is left.'
  difficulty: 2
  case_of: back-to-lists
- key: back-to-lists-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - 'First stretch: 2 × [3, 1, 4] is [6, 2, 8].'
  - Then take it away, place by place.
  parts:
  - kind: choice
    ask: What’s left?
    right:
    - '[0, 0, 1]'
    wrong:
    - t: '[3, 1, 5]'
      note: That takes [3, 1, 4] away only once.
    - t: '[0, 0, 5]'
      note: The last place needs 2 × 4 taken away as well.
    reply: '[6, 2, 9] less [6, 2, 8].'
  format: steps
  prompt: Take 2 × [3, 1, 4] away from [6, 2, 9]. What’s left?
  reference_answer: '[0, 0, 1] is left.'
  difficulty: 2
  case_of: back-to-lists
- key: clear-the-x
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + 2y = 7
  - 3x + y = 11
  confidence: true
  solved:
  - Look at the x in both lines. How many times does the first one go into the second?
  - Take that many first lines away from the second, on both sides.
  - Now one letter is left. Read it off.
  parts:
  - kind: number
    ask: How many first lines do you take away from the second, so that its x is gone?
    right: 3
    reply: 3 × 1 is 3, so the x cancels.
    slips:
    - t: 2
      note: 2 × 1 is 2. The second line has 3 x.
  - kind: number
    ask: How many y are left in the second line?
    right: -5
    reply: 1 − 3 × 2 = −5.
    slips:
    - t: 7
      note: Take them away. Don’t add them.
    - t: -1
      note: You take the whole first line away that many times, y included.
  - kind: number
    ask: What’s on its right side now?
    right: -10
    reply: 11 − 3 × 7 = −10. So −5y = −10, and y is 2.
    slips:
    - t: 11
      note: The right side goes along. Take the same number of first lines away there.
    - t: 4
      note: That’s one first line. You need as many as on the left.
  - kind: number
    ask: So what is x?
    right: 3
    reply: 'Put y = 2 into the first line: 1 × 3 + 2 × 2 = 7.'
    slips:
    - t: 2
      note: That’s y. Put it into the first line.
  format: steps
  prompt: x is a viewer’s action and y their romance. Each line is one rating.
  reference_answer: 'Take 3 of the first line away from the second: −5y = −10. So y = 2, and then x = 3.'
  difficulty: 2
- key: clear-the-x-2
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - 2x + y = 8
  - 4x + 5y = 22
  confidence: true
  solved:
  - Look at the x in both lines. How many times does the first one go into the second?
  - Take that many first lines away from the second, on both sides.
  - Now one letter is left. Read it off.
  parts:
  - kind: number
    ask: How many first lines do you take away from the second, so that its x is gone?
    right: 2
    reply: 2 × 2 is 4, so the x cancels.
    slips:
    - t: 4
      note: 4 first lines have 8 x. The second line has 4.
  - kind: number
    ask: How many y are left in the second line?
    right: 3
    reply: 5 − 2 × 1 = 3.
    slips:
    - t: 7
      note: Take them away. Don’t add them.
    - t: 4
      note: You take the whole first line away that many times, y included.
  - kind: number
    ask: What’s on its right side now?
    right: 6
    reply: 22 − 2 × 8 = 6. So 3y = 6, and y is 2.
    slips:
    - t: 22
      note: The right side goes along. Take the same number of first lines away there.
    - t: 14
      note: That’s one first line. You need as many as on the left.
  - kind: number
    ask: So what is x?
    right: 3
    reply: 'Put y = 2 into the first line: 2 × 3 + 1 × 2 = 8.'
    slips:
    - t: 2
      note: That’s y. Put it into the first line.
  format: steps
  prompt: x is a viewer’s action and y their romance. Each line is one rating.
  reference_answer: 'Take 2 of the first line away from the second: 3y = 6. So y = 2, and then x = 3.'
  difficulty: 2
  case_of: clear-the-x
- key: clear-the-x-3
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + y = 6
  - 5x + 2y = 18
  confidence: true
  solved:
  - Look at the x in both lines. How many times does the first one go into the second?
  - Take that many first lines away from the second, on both sides.
  - Now one letter is left. Read it off.
  parts:
  - kind: number
    ask: How many first lines do you take away from the second, so that its x is gone?
    right: 5
    reply: 5 × 1 is 5, so the x cancels.
    slips:
    - t: 4
      note: Then one x is left.
  - kind: number
    ask: How many y are left in the second line?
    right: -3
    reply: 2 − 5 × 1 = −3.
    slips:
    - t: 7
      note: Take them away. Don’t add them.
    - t: 1
      note: You take the whole first line away that many times, y included.
  - kind: number
    ask: What’s on its right side now?
    right: -12
    reply: 18 − 5 × 6 = −12. So −3y = −12, and y is 4.
    slips:
    - t: 18
      note: The right side goes along. Take the same number of first lines away there.
    - t: 12
      note: That’s one first line. You need as many as on the left.
  - kind: number
    ask: So what is x?
    right: 2
    reply: 'Put y = 4 into the first line: 1 × 2 + 1 × 4 = 6.'
    slips:
    - t: 4
      note: That’s y. Put it into the first line.
  format: steps
  prompt: x is a viewer’s action and y their romance. Each line is one rating.
  reference_answer: 'Take 5 of the first line away from the second: −3y = −12. So y = 4, and then x = 2.'
  difficulty: 2
  case_of: clear-the-x
- key: clear-the-x-4
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + 3y = 9
  - 2x + y = 8
  confidence: true
  solved:
  - Look at the x in both lines. How many times does the first one go into the second?
  - Take that many first lines away from the second, on both sides.
  - Now one letter is left. Read it off.
  parts:
  - kind: number
    ask: How many first lines do you take away from the second, so that its x is gone?
    right: 2
    reply: 2 × 1 is 2, so the x cancels.
    slips:
    - t: 1
      note: Then one x is left.
  - kind: number
    ask: How many y are left in the second line?
    right: -5
    reply: 1 − 2 × 3 = −5.
    slips:
    - t: 7
      note: Take them away. Don’t add them.
    - t: -2
      note: You take the whole first line away that many times, y included.
  - kind: number
    ask: What’s on its right side now?
    right: -10
    reply: 8 − 2 × 9 = −10. So −5y = −10, and y is 2.
    slips:
    - t: 8
      note: The right side goes along. Take the same number of first lines away there.
    - t: -1
      note: That’s one first line. You need as many as on the left.
  - kind: number
    ask: So what is x?
    right: 3
    reply: 'Put y = 2 into the first line: 1 × 3 + 3 × 2 = 9.'
    slips:
    - t: 2
      note: That’s y. Put it into the first line.
  format: steps
  prompt: x is a viewer’s action and y their romance. Each line is one rating.
  reference_answer: 'Take 2 of the first line away from the second: −5y = −10. So y = 2, and then x = 3.'
  difficulty: 2
  case_of: clear-the-x
- key: climb-the-stairs
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + y + z = 9
  - y + 2z = 10
  - 3z = 12
  solved:
  - The last line has only one letter in it. Start there.
  - Put what you found into the line above.
  - Then do the same once more.
  parts:
  - kind: number
    ask: What is z?
    right: 4
    reply: 3 × 4 = 12.
    slips:
    - t: 12
      note: That’s all of them together. How much is one z?
  - kind: number
    ask: What is y?
    right: 2
    reply: The second line with z = 4 gives y = 2.
    slips:
    - t: 10
      note: You left z out. Put it in first.
  - kind: number
    ask: And x?
    right: 3
    reply: The first line with y = 2 and z = 4 gives x = 3.
    slips:
    - t: 7
      note: You left z out.
    - t: 5
      note: You left y out.
  format: steps
  prompt: Three ratings, tidied up already. x is action, y romance and z comedy.
  reference_answer: 'From the bottom up: z = 4, y = 2, x = 3.'
  difficulty: 2
- key: climb-the-stairs-2
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + 2y + z = 10
  - y + z = 5
  - 2z = 4
  solved:
  - The last line has only one letter in it. Start there.
  - Put what you found into the line above.
  - Then do the same once more.
  parts:
  - kind: number
    ask: What is z?
    right: 2
    reply: 2 × 2 = 4.
    slips:
    - t: 4
      note: That’s all of them together. How much is one z?
  - kind: number
    ask: What is y?
    right: 3
    reply: The second line with z = 2 gives y = 3.
    slips:
    - t: 5
      note: You left z out. Put it in first.
  - kind: number
    ask: And x?
    right: 2
    reply: The first line with y = 3 and z = 2 gives x = 2.
    slips:
    - t: 4
      note: You left z out.
    - t: 8
      note: You left y out.
  format: steps
  prompt: Three ratings, tidied up already. x is action, y romance and z comedy.
  reference_answer: 'From the bottom up: z = 2, y = 3, x = 2.'
  difficulty: 2
  case_of: climb-the-stairs
- key: climb-the-stairs-3
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + y + 3z = 10
  - 2y + z = 8
  - z = 2
  solved:
  - The last line has only one letter in it. Start there.
  - Put what you found into the line above.
  - Then do the same once more.
  parts:
  - kind: number
    ask: What is z?
    right: 2
    reply: 1 × 2 = 2.
  - kind: number
    ask: What is y?
    right: 3
    reply: The second line with z = 2 gives y = 3.
    slips:
    - t: 4
      note: You left z out. Put it in first.
    - t: 6
      note: That’s 2y. How much is one y?
    - t: 8
      note: That’s the whole right side. Take z away first.
  - kind: number
    ask: And x?
    right: 1
    reply: The first line with y = 3 and z = 2 gives x = 1.
    slips:
    - t: 7
      note: You left z out.
    - t: 4
      note: You left y out.
  format: steps
  prompt: Three ratings, tidied up already. x is action, y romance and z comedy.
  reference_answer: 'From the bottom up: z = 2, y = 3, x = 1.'
  difficulty: 2
  case_of: climb-the-stairs
- key: climb-the-stairs-4
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + 2z = 7
  - y + 4z = 13
  - 5z = 15
  solved:
  - The last line has only one letter in it. Start there.
  - Put what you found into the line above.
  - Then do the same once more.
  parts:
  - kind: number
    ask: What is z?
    right: 3
    reply: 5 × 3 = 15.
    slips:
    - t: 15
      note: That’s all of them together. How much is one z?
  - kind: number
    ask: What is y?
    right: 1
    reply: The second line with z = 3 gives y = 1.
    slips:
    - t: 13
      note: You left z out. Put it in first.
  - kind: number
    ask: And x?
    right: 1
    reply: The first line has no y. With z = 3 it gives x = 1.
    slips:
    - t: 7
      note: You left z out.
  format: steps
  prompt: Three ratings, tidied up already. x is action, y romance and z comedy.
  reference_answer: 'From the bottom up: z = 3, y = 1, x = 1.'
  difficulty: 2
  case_of: climb-the-stairs
- key: safe-or-not
  concept: row-reduction
  kind: check
  dimension: application
  groups:
    Safe:
    - Swap two lines
    - Double a whole line
    - Take one line away from another
    Not safe:
    - Multiply a line by 0
    - Add 1 to every x
  replies:
  - piece: Multiply a line by 0
    note: It turns into 0 = 0, and what it said is gone.
  - piece: Double a whole line
    note: Twice as much on both sides says the same thing.
  format: sort
  prompt: Which steps can you take without changing the answer?
  reference_answer: A safe step can be taken back. After times 0, there’s nothing left to take back.
  difficulty: 2
- key: safe-or-not-2
  concept: row-reduction
  kind: check
  dimension: application
  groups:
    Still true:
    - y = 3
    - 2x + 4y = 16
    - 2x + 3y = 13
    Not true any more:
    - 2x + 4y = 8
    - y = 5
  replies:
  - piece: 2x + 4y = 8
    note: The left side doubled and the right side didn’t.
  - piece: y = 5
    note: Taking the second line away leaves 8 − 5 on the right.
  - piece: 2x + 3y = 13
    note: That’s the two lines added up.
  format: sort
  prompt: The first line is x + 2y = 8, the second is x + y = 5. Which new line is still true for the same x and
    y?
  reference_answer: Do the same to both sides, and what was true stays true.
  difficulty: 2
  case_of: safe-or-not
- key: safe-or-not-3
  concept: row-reduction
  kind: check
  dimension: application
  groups:
    Can be taken back:
    - Halve a whole line
    - Add 3 first lines to the second
    - Swap the first and the last line
    Can’t:
    - Cross out a line you don’t like
    - Set the right side to 0
  replies:
  - piece: Halve a whole line
    note: Double it again.
  - piece: Set the right side to 0
    note: Nobody could say what stood there.
  format: sort
  prompt: Which steps can you take back?
  reference_answer: If you can take a step back, nothing got lost, so the answer is the same.
  difficulty: 2
  case_of: safe-or-not
- key: steps-in-code
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - 'rows = np.array([[2, 1, 4], [3, 4, 11]])   # x, y, score'
  - times = rows[1, 0] / rows[0, 0]
  - rows[1] = rows[1] - times * rows[0]
  - 'print(rows[1])                    # [0 2 5]'
  - 'print(rows[1, 2] / rows[1, 1])    # 2.5'
  solved:
  - Do the steps on paper first.
  - Then follow the program line by line.
  - Compare each row with yours.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 1
    miss: '`times` is 1.5, as it should be, and line 3 takes the right row away. It should give 2.5y = 5. Where
      did the .5 go?'
    reply: Whole numbers go in, so NumPy keeps only whole numbers. 2.5 becomes 2.
  - kind: fix
    ask: Fix it.
    text: rows = np.array([[2, 1, 4], [3, 4, 11]], dtype={{float}})
    tiles:
    - t: int
      note: That’s what NumPy picked by itself.
    - t: bool
      note: That turns every number into True or False.
    reply: Now the table can hold 2.5, and y = 5 / 2.5 = 2.
    typed:
    - rows = np.array([[2.0, 1, 4], [3, 4, 11]])
    - rows = np.array([[2., 1., 4.], [3., 4., 11.]])
    - rows = np.array([[2, 1, 4], [3, 4, 11]]).astype(float)
    - rows = np.array([[2., 1, 4], [3, 4, 11]])
    - rows = np.array([[2, 1, 4], [3, 4, 11]], dtype=np.float64)
    - rows = np.array([[2, 1, 4], [3, 4, 11]], dtype='float')
    slips:
    - t: rows = np.array([[2, 1, 4], [3, 4, 11]], dtype=int)
      note: That’s what NumPy picked by itself.
  - kind: choice
    ask: Why did y come out wrong?
    right:
    - Whole-number tables drop the decimals
    wrong:
    - t: The right side was left behind
      note: The right side goes along here.
    - t: It divides by a 0 at the top
      note: The top number isn’t 0 here.
    - t: The row was changed too early
      note: Nothing is used after it was changed.
    - t: It takes away too many rows
      note: The number of rows is right.
    reply: The step was right. The table had no room for 2.5.
  format: steps
  prompt: The program clears the x from the second row. y should come out as 2, and it says 2.5.
  reference_answer: A table that starts with whole numbers stays that way. Ask for `float` before you do row steps.
  difficulty: 2
- key: steps-in-code-2
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - rows = np.array([[0., 1., 2.], [2., 3., 8.]])
  - 'rows = rows[[0, 1]]               # which row goes on top'
  - times = rows[1, 0] / rows[0, 0]
  - rows[1] = rows[1] - times * rows[0]
  solved:
  - Do the steps on paper first.
  - Then follow the program line by line.
  - Compare each row with yours.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The ratings are as given. Line 3 divides by the number at the top left. Which line put a 0 there?
    reply: Line 2 keeps the row with 0 x on top.
  - kind: fix
    ask: Fix it.
    text: rows = rows[[{{1, 0}}]]
    tiles:
    - t: 0, 0
      note: That’s the same row twice. The other one is gone.
    - t: 1, 1
      note: That’s the same row twice. The other one is gone.
    reply: Now 2x + 3y = 8 is on top. The other row has no x already.
    typed:
    - rows = rows[::-1]
    - rows = np.flipud(rows)
    slips:
    - t: rows = rows[[0, 1]] + 1
      note: Adding 1 to every number changes what the lines say.
  - kind: choice
    ask: Why did it go wrong?
    right:
    - It divides by a 0 at the top
    wrong:
    - t: The right side was left behind
      note: The right side goes along here.
    - t: Whole-number tables drop the decimals
      note: There are no decimals to lose here.
    - t: The row was changed too early
      note: Nothing is used after it was changed.
    - t: It takes away too many rows
      note: The number of rows is right.
    reply: A row without x can’t clear the x from another one.
  format: steps
  prompt: The program should solve these two lines. Instead of numbers it gets `inf` and `nan`.
  reference_answer: If the top left number is 0, swap the rows first. Swapping is safe.
  difficulty: 2
  case_of: steps-in-code
- key: steps-in-code-3
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - left = np.array([[1., 1.], [2., 5.]])
  - right = np.array([4., 14.])
  - 'left[1] = left[1] - 2 * left[0]   # [0. 3.]'
  - 'right[1] = right[1] - right[0]    # 10.0'
  - 'print(right[1] / left[1, 1])      # 3.33'
  solved:
  - Do the steps on paper first.
  - Then follow the program line by line.
  - Compare each row with yours.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Line 3 takes the first line away twice, and that’s right. What happens on the other side?
    reply: Line 4 takes it away only once.
  - kind: fix
    ask: Fix it.
    text: right[1] = right[1] - {{2 * right[0]}}
    tiles:
    - t: right[0] / 2
      note: The left side took it away twice, not half.
    - t: 2 * right[1]
      note: That takes the second line from itself.
    reply: 14 − 2 × 4 = 6, and 6 / 3 = 2.
    typed:
    - right[1] = right[1] - right[0] * 2
    - right[1] -= 2 * right[0]
    - right[1] = right[1] - right[0] - right[0]
    slips:
    - t: right[1] = right[1] + 2 * right[0]
      note: The left side took them away. This adds them.
  - kind: choice
    ask: Why is the answer off?
    right:
    - The right side was left behind
    wrong:
    - t: It divides by a 0 at the top
      note: The top number isn’t 0 here.
    - t: Whole-number tables drop the decimals
      note: There are no decimals to lose here.
    - t: The row was changed too early
      note: Nothing is used after it was changed.
    - t: It takes away too many rows
      note: 'It’s the other way around: it takes away too few on the right.'
    reply: Left took two first lines away, right only one.
  format: steps
  prompt: The table on the left comes out right, and the answer is still wrong. x + y = 4 and 2x + 5y = 14 should
    give y = 2.
  reference_answer: Whatever you do on the left, do on the right.
  difficulty: 2
  case_of: steps-in-code
- key: in-which-order
  concept: row-reduction
  kind: check
  dimension: application
  solved:
  - First get rid of one letter.
  - Then find the other one.
  - Then go back.
  parts:
  - kind: order
    ask: In which order?
    right:
    - Take the 1st line away from the 2nd, twice
    - 'Read off: −3y = −9'
    - So y = 3
    - 'Put y into the 1st line: x = 2'
    reply: Down to one letter, and back up again.
    wrong:
    - t: Take the 2nd line away from the 1st, once
      note: 'Then x is still there: −x + y = 1.'
    slips:
    - t: 'Put y into the 1st line: x = 2'
      before: So y = 3
      note: You need to know y first.
  - kind: number
    ask: 'Check in the 2nd line: what do 2 × 2 + 1 × 3 make?'
    right: 7
    reply: Just what the 2nd line says.
  format: steps
  prompt: Solve x + 2y = 8 and 2x + y = 7. Put the steps in order.
  reference_answer: 'Take the first line away twice: −3y = −9. So y = 3 and x = 2.'
  difficulty: 2
- key: in-which-order-2
  concept: row-reduction
  kind: check
  dimension: application
  solved:
  - First get rid of one letter.
  - Then find the other one.
  - Then go back.
  parts:
  - kind: order
    ask: In which order?
    right:
    - Take the 1st line away from the 2nd, 3 times
    - 'Read off: 2y = 4'
    - So y = 2
    - 'Put y into the 1st line: x = 3'
    reply: Down to one letter, and back up again.
    wrong:
    - t: Take the 1st line away from the 2nd, 5 times
      note: Then the y goes, and −2x is left. That’s a fine way too, but the next lines don’t follow it.
    slips:
    - t: 'Put y into the 1st line: x = 3'
      before: So y = 2
      note: You need to know y first.
  - kind: number
    ask: 'Check in the 2nd line: what do 3 × 3 + 5 × 2 make?'
    right: 19
    reply: Just what the 2nd line says.
  format: steps
  prompt: Solve x + y = 5 and 3x + 5y = 19. Put the steps in order.
  reference_answer: 'Take the first line away 3 times: 2y = 4. So y = 2 and x = 3.'
  difficulty: 2
  case_of: in-which-order
- key: in-which-order-3
  concept: row-reduction
  kind: check
  dimension: application
  solved:
  - First get rid of one letter.
  - Then find the other one.
  - Then go back.
  parts:
  - kind: order
    ask: In which order?
    right:
    - Take the 1st line away from the 2nd, twice
    - 'Read off: y = 3'
    - 'Put y into the 1st line: 2x = 4'
    - So x = 2
    reply: Down to one letter, and back up again.
    wrong:
    - t: Take the 1st line away from the 2nd, 4 times
      note: 4 first lines have 8 x. The 2nd line has only 4.
    slips:
    - t: So x = 2
      before: 'Put y into the 1st line: 2x = 4'
      note: x only shows once y is put in.
  - kind: number
    ask: 'Check in the 2nd line: what do 4 × 2 + 3 × 3 make?'
    right: 17
    reply: Just what the 2nd line says.
  format: steps
  prompt: Solve 2x + y = 7 and 4x + 3y = 17. Put the steps in order.
  reference_answer: 'Take the first line away twice: y = 3. Then 2x = 4, so x = 2.'
  difficulty: 2
  case_of: in-which-order
- key: elimination-recall-1
  concept: row-reduction
  kind: end_check
  stage: recall
  dimension: application
  text: Before, the row allowed {{one}} value of y. Now it allows {{every}} value.
  decoys:
  - 'no'
  - two
  replies:
  - piece: 'no'
    note: 0 = 0 is true, whatever y is.
    gap: 2
  format: blanks
  prompt: A row says y = 5. Someone multiplies the whole row by 0. What did that do?
  reference_answer: 0 = 0 is true for any y. The 5 is gone, and no later step brings it back.
  difficulty: 2
- key: elimination-recall-2
  concept: row-reduction
  kind: end_check
  stage: recall
  dimension: recall
  text: '{{4}} times'
  decoys:
  - '3'
  - '7'
  - '10'
  format: blanks
  prompt: x + 3y = 10 and 4x + y = 7. How often do you take the first row away to clear x from the second?
  reference_answer: 4 × 1 is 4, so the x cancels.
  difficulty: 1
- key: elimination-apply-1
  concept: row-reduction
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: x + y = 7 and 2x + 5y = 20. What is y?
  reference_answer: 'Take the first row away twice: 3y = 6.'
  difficulty: 2
- key: elimination-distinguish-1
  concept: row-reduction
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Safe step:
    - 2nd row less 3 × 1st row
    - Swap the rows
    - 1st row times 5
    Changes the answer:
    - 2nd row times 0
    - Only the left side times 2
  replies:
  - piece: 1st row times 5
    note: 5x + 10y = 20 says the same as before.
  - piece: Only the left side times 2
    note: Do it on both sides, or the row says something else.
  format: sort
  prompt: You solve x + 2y = 4 and 3x + y = 7. Sort what a friend does.
  reference_answer: Both sides, and never times 0.
  difficulty: 2
- key: elimination-transfer-1
  concept: row-reduction
  kind: end_check
  stage: transfer
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: 3 pens and 2 pads cost 13 dollars. 3 pens and 5 pads cost 22. How much is one pad, in dollars?
  reference_answer: 'Take the first bill away from the second: 3 pads cost 9.'
  difficulty: 2
---
## One film less another {#eliminate}
<!-- locator: Idea 1 -->
<!-- concept: row-reduction -->
<!-- short -->

Nora’s ratings again: [2, 1] got a 5, and [1, 1] got a 3.

The first film is the second one plus one more action: [2, 1] − [1, 1] = [1, 0].

<!-- figure: 1 -->

### Take one line from the other
The lines are her two ratings. Below the picture you see them as a table.

<!-- figure: 2 -->

<!-- figure: 3 -->

### When once isn’t enough
Here the 1st row has 1 action and the 2nd has 2. So take it away twice.

<!-- figure: 4 -->

<!-- task: clear-the-x -->

<!-- task: climb-the-stairs -->

<!-- task: safe-or-not -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: solution-sets -->
<!-- short -->

<!-- task: back-to-how-many -->

<!-- task: back-to-lists -->

<!-- task: back-to-nearly-zero -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: row-reduction -->
<!-- short -->

<!-- task: in-which-order -->

<!-- task: steps-in-code -->

### Tell a friend
Take rows away from each other until every unknown stands alone. Every safe step can be taken back, so none of them moves the answer.

Next puzzle: a viewer rated four films, and the program says that it knows **only two things** about them. What happened to the other two?

## One film less another {#full-eliminate}
<!-- locator: Full text -->

Nora gave [2, 1] a 5 and [1, 1] a 3. Take the second film from the first, and [1, 0] is left. Take the scores apart as well: 5 − 3 = 2. So one unit of action is worth 2 to her, and then romance has to be 1.

That’s the whole trick. **Elimination** clears one unknown at a time:

1. Look at the first unknown. Take the first row away from each row below, as often as needed, until that unknown is gone there.
2. Do the same with the next unknown and the rows below it.
3. The last row now has one unknown. Read it off, and work your way back up.

With 1x + 2y = 8 and 2x + y = 7: take the first row away twice, and −3y = −9 is left. So y = 3, and then x = 2.

Three steps are safe, because each one can be taken back:

- **Swap** two rows.
- **Multiply** a row by any number except 0.
- **Take a multiple** of one row away from another.

Always do the same on both sides. And if the number you want to divide by is 0, swap the rows first.

It works for two unknowns and for two million. When a program calls `np.linalg.solve`, this is close to what runs inside, with the rows swapped so that it divides by large numbers and rounds less.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Row reduction](https://textbooks.math.gatech.edu/ila/row-reduction.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can move.
