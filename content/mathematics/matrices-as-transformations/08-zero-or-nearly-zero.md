---
slug: zero-or-nearly-zero
title: Zero, or nearly zero?
objectives:
- Say why a computer rounds 0.1
- Test for zero in a way that survives rounding
- Tell when `==` is safe and when it isn’t
concepts:
- nearly-zero
exercises:
- key: back-to-the-sign
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - The size tells you how many times the paper.
  - The sign tells you which side you see.
  parts:
  - kind: number
    ask: How many squares does the poster cover now?
    right: 12
    reply: '4 squares, each 3 times as big: 12.'
    slips:
    - t: -12
      note: Paper can’t be less than nothing. The minus only says it’s flipped.
  - kind: choice
    ask: Which side of it do you see?
    right:
    - The back, as in a mirror
    wrong:
    - t: The front
      note: 'Look at the sign: a minus flips it over.'
    - t: Neither, it’s flat
      note: Only a determinant of 0 is flat.
    reply: Below zero means that it was flipped over.
  format: steps
  prompt: A machine has the determinant −3. It runs on a poster that covers 4 squares.
  reference_answer: It covers 12 squares, and you see the back.
  difficulty: 2
- key: back-to-the-sign-2
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - The size tells you how many times the paper.
  - The sign tells you which side you see.
  parts:
  - kind: number
    ask: How many squares does the poster cover now?
    right: 4
    reply: '8 squares, each 0.5 times as big: 4.'
    slips:
    - t: 8.5
      note: Areas get multiplied, not added to.
  - kind: choice
    ask: Which side of it do you see?
    right:
    - The front
    wrong:
    - t: The back, as in a mirror
      note: 'Look at the sign: a minus flips it over.'
    - t: Neither, it’s flat
      note: Only a determinant of 0 is flat.
    reply: Above zero, so nothing was flipped over.
  format: steps
  prompt: A machine has the determinant 0.5. It runs on a poster that covers 8 squares.
  reference_answer: It covers 4 squares, and you see the front.
  difficulty: 2
  case_of: back-to-the-sign
- key: back-to-the-sign-3
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - The size tells you how many times the paper.
  - The sign tells you which side you see.
  parts:
  - kind: number
    ask: How many squares does the poster cover now?
    right: 14
    reply: '7 squares, each 2 times as big: 14.'
    slips:
    - t: -14
      note: Paper can’t be less than nothing. The minus only says it’s flipped.
    - t: 5
      note: Areas get multiplied, not added to.
  - kind: choice
    ask: Which side of it do you see?
    right:
    - The back, as in a mirror
    wrong:
    - t: The front
      note: 'Look at the sign: a minus flips it over.'
    - t: Neither, it’s flat
      note: Only a determinant of 0 is flat.
    reply: Below zero means that it was flipped over.
  format: steps
  prompt: A machine has the determinant −2. It runs on a poster that covers 7 squares.
  reference_answer: It covers 14 squares, and you see the back.
  difficulty: 2
  case_of: back-to-the-sign
- key: back-to-order
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Follow [0, 1] both ways.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Follow [0, 1] to see it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Where does [0, 1] end up when a lean to the right comes first?
    right:
    - '[2, 1]'
    wrong:
    - t: '[1, 1]'
      note: That’s when the stretch comes first.
    - t: '[0, 2]'
      note: That would double the height.
    reply: It leans to [1, 1], and then widens to [2, 1]. The other way it ends on [1, 1].
  format: steps
  prompt: '**Claim:** a lean to the right can swap places with doubling the width.'
  reference_answer: 'Lean first: [2, 1]. Stretch first: [1, 1]. They can’t swap.'
  difficulty: 2
- key: back-to-order-2
  concept: order-of-machines
  kind: check
  dimension: application
  solved:
  - Follow [2, 1] both ways.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Both only change signs.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Where does [2, 1] end up, in both orders?
    right:
    - '[2, −1]'
    wrong:
    - t: '[−2, −1]'
      note: That’s half a turn on its own.
    - t: '[−2, 1]'
      note: That’s the mirror on its own.
    reply: Half a turn gives [−2, −1], and the mirror makes it [2, −1]. The other way gives the same.
  format: steps
  prompt: '**Claim:** half a turn can swap places with a mirror left to right.'
  reference_answer: Half a turn flips both signs, and the mirror flips one. The order doesn’t matter.
  difficulty: 2
  case_of: back-to-order
- key: back-to-order-3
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
    ask: Where does [1, 0] end up when a mirror left to right comes first?
    right:
    - '[0, −1]'
    wrong:
    - t: '[0, 1]'
      note: That’s when the turn comes first.
    - t: '[−1, 0]'
      note: That’s the mirror on its own.
    reply: It mirrors to [−1, 0], and then turns to [0, −1]. The other way it ends on [0, 1].
  format: steps
  prompt: '**Claim:** a mirror left to right can swap places with a quarter turn to the left.'
  reference_answer: 'Mirror first: [0, −1]. Turn first: [0, 1]. They can’t swap.'
  difficulty: 2
  case_of: back-to-order
- key: back-to-table-shapes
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
    - (4, 6)
    wrong:
    - t: (6, 4)
      note: The rows come from the first table, so 4 goes first.
    - t: (2, 2)
      note: Those are the middle numbers. They disappear.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (4, 2), and `B` has the shape (2, 6).'
  reference_answer: '(4, 2) @ (2, 6): the middle numbers match, and (4, 6) comes out.'
  difficulty: 2
- key: back-to-table-shapes-2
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
      note: 'Look at the two middle numbers: 5 and 3.'
    reply: The middle numbers are 5 and 3. They have to be the same.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which one does run?
    right:
    - '`A.T @ B`'
    wrong:
    - t: '`B @ A`'
      note: '(3, 2) and (3, 5): the middle numbers are 2 and 3.'
    - t: '`A @ B.T`'
      note: '(3, 5) and (2, 3): the middle numbers are 5 and 2.'
    reply: '(5, 3) and (3, 2): the middle numbers are both 3.'
  format: steps
  prompt: '`A` has the shape (3, 5), and `B` has the shape (3, 2).'
  reference_answer: 5 and 3 differ, so `A @ B` stops with an error. `A.T @ B` runs.
  difficulty: 2
  case_of: back-to-table-shapes
- key: back-to-table-shapes-3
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
      note: 'Look at the two middle numbers: 4 and 4.'
    reply: The middle numbers are 4 and 4, so they fit.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: What shape comes out?
    right:
    - (1, 3)
    wrong:
    - t: (4, 4)
      note: Those are the middle numbers. They disappear.
    - t: (3, 1)
      note: The rows come from the first table, so 1 goes first.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (1, 4), and `B` has the shape (4, 3).'
  reference_answer: '(1, 4) @ (4, 3): the middle numbers match, and (1, 3) comes out.'
  difficulty: 2
  case_of: back-to-table-shapes
- key: equal-or-close
  concept: nearly-zero
  kind: check
  dimension: application
  groups:
    'True':
    - '`2 * 3 - 6 == 0`'
    - '`0.5 + 0.25 == 0.75`'
    - '`np.isclose(0.1 + 0.2, 0.3)`'
    'False':
    - '`0.1 + 0.2 == 0.3`'
    - '`0.1 * 3 - 0.3 == 0`'
  replies:
  - piece: '`0.5 + 0.25 == 0.75`'
    note: A half and a quarter fit exactly into a computer’s ones and zeros.
  - piece: '`0.1 + 0.2 == 0.3`'
    note: A tenth never fits exactly. The sum comes out at 0.30000000000000004.
  format: sort
  prompt: What does Python print for each line?
  reference_answer: Whole numbers, halves and quarters are exact. Most other decimals are rounded a tiny bit.
  difficulty: 2
- key: equal-or-close-2
  concept: nearly-zero
  kind: check
  dimension: application
  groups:
    'True':
    - '`7 - 7 == 0`'
    - '`0.25 * 4 == 1`'
    - '`np.isclose(0.1 + 0.7, 0.8)`'
    'False':
    - '`0.1 + 0.7 == 0.8`'
    - '`1.1 * 3 == 3.3`'
  replies:
  - piece: '`0.25 * 4 == 1`'
    note: A quarter is exact in a computer.
  - piece: '`0.1 + 0.7 == 0.8`'
    note: It comes out at 0.7999999999999999.
  format: sort
  prompt: What does Python print for each line?
  reference_answer: '`==` asks for every last digit. `np.isclose` allows for the rounding.'
  difficulty: 2
  case_of: equal-or-close
- key: equal-or-close-3
  concept: nearly-zero
  kind: check
  dimension: application
  groups:
    Exactly equal:
    - A list has 12 films
    - Two usernames match
    - Someone’s birthday is today
    Close enough:
    - Three measured parts add up to 1
    - An average rating came out at 3.7
  replies:
  - piece: An average rating came out at 3.7
    note: Averages are divided, so the last digits get rounded.
  - piece: A list has 12 films
    note: You count films, and counting is exact.
  format: sort
  prompt: Which test should each check use?
  reference_answer: Counts, names and dates are exact. Measured and divided numbers are rounded.
  difficulty: 2
  case_of: equal-or-close
- key: small-or-flat
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Ask where the number came from.
  - Whole numbers are exact, most decimals aren’t.
  - Try a very small machine too.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Small isn’t the same as flat.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which machine breaks it?
    right:
    - One that shrinks width and height to 0.00001
    wrong:
    - t: One with the columns [1, 2] and [2, 4]
      note: This one really is flat.
    - t: One that turns half around
      note: Its determinant is 1, so the test says False.
    reply: Its determinant is 0.0000000001. That’s tiny, and you can still make it big again.
  format: steps
  prompt: '**Claim:** when `np.isclose(det, 0)` says True, the machine squashes everything flat.'
  reference_answer: The test can’t tell “rounded from 0” from “really that small”. If your machine shrinks a lot,
    look at its columns too.
  difficulty: 2
- key: small-or-flat-2
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Ask where the number came from.
  - Whole numbers are exact, most decimals aren’t.
  - Try a very small machine too.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Nothing gets rounded on the way.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Whole numbers aren’t rounded
    wrong:
    - t: The determinant is never tiny
      note: It can be 0, and that’s what you’re testing for.
    - t: '`==` ignores rounding'
      note: It doesn’t. There’s nothing to ignore here.
    reply: 4 × 3 − 6 × 2 is exactly 0, down to the last digit.
  format: steps
  prompt: '**Claim:** if you work out a × d − b × c from small whole numbers, `== 0` is a safe test.'
  reference_answer: Products and differences of small whole numbers are exact, so 0 comes out as 0.
  difficulty: 2
  case_of: small-or-flat
- key: small-or-flat-3
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Ask where the number came from.
  - Whole numbers are exact, most decimals aren’t.
  - Try a very small machine too.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Rounding comes in between.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which one breaks it?
    right:
    - '`0.7 - 0.6 - 0.1`'
    wrong:
    - t: '`7 - 6 - 1`'
      note: 'Whole numbers are exact: 0.'
    - t: '`0.75 - 0.5 - 0.25`'
      note: 'Halves and quarters are exact as well: 0.'
    reply: It gives a tiny number just below 0, and not 0.
  format: steps
  prompt: '**Claim:** if a difference should be 0, a computer gives 0.'
  reference_answer: A tenth is rounded before the sum even starts.
  difficulty: 2
  case_of: small-or-flat
- key: it-never-fires
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - det = 0.1 * 3 - 0.3 * 1
  - flat = det == 0
  - 'if flat:'
  - '    print("careful, this is flat")'
  - 'print(flat)                       # False'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 multiplies the right numbers. Print `det` and you’d see a tiny number just above 0. Which line
      can’t handle that?
    reply: Line 2 wants an exact 0.
  - kind: fix
    ask: Fix it.
    text: flat = np.{{isclose}}(det, 0)
    tiles:
    - t: equal
      note: That asks for an exact match, just like `==`.
    - t: greater
      note: That asks whether it’s above 0. It is, by a tiny bit.
    reply: It allows for the rounding, and says True.
    typed:
    - flat = np.isclose(0, det)
    - flat = abs(det) < 1e-9
    - flat = abs(det) < 0.000001
    - flat = abs(det) < 1e-6
    - flat = abs(det) < 1e-8
    - flat = abs(det) < 1e-10
    - flat = round(det, 9) == 0
    slips:
    - t: flat = det < 0
      note: Then every mirror would count as flat, and this one still doesn’t.
    - t: flat = int(det) == 0
      note: That cuts off the decimals, so a determinant of 0.9 would count as flat too.
    - t: flat = det <= 0
      note: It came out a tiny bit above 0, so this says False as well.
  - kind: choice
    ask: Why did the test say False?
    right:
    - Rounding hid a zero
    wrong:
    - t: The wrong numbers were multiplied
      note: Each product takes the numbers it should.
    - t: A minus was read as “flat”
      note: Nobody misread a minus sign here.
    - t: The machine isn’t flat
      note: It is flat. The question is why the test missed that.
    reply: 0.1 and 0.3 are rounded inside the computer, so the difference isn’t exactly 0.
  format: steps
  prompt: 'This machine squashes everything flat: its columns are [0.1, 1] and [0.3, 3]. The warning never shows
    up.'
  reference_answer: Decimals get rounded. Ask whether the number is close to 0.
  difficulty: 2
- key: it-never-fires-2
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - parts = [0.6, 0.3, 0.1]
  - total = parts[0] + parts[1] + parts[2]
  - ok = total == 1
  - 'print(ok)                         # False'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The parts are right and all three get added. `total` comes out at 0.9999999999999999. Which line can’t
      handle that?
    reply: Line 3 wants an exact 1.
  - kind: fix
    ask: Fix it.
    text: ok = np.{{isclose}}(total, 1)
    tiles:
    - t: equal
      note: That asks for an exact match, just like `==`.
    - t: less
      note: That would accept 0.2 as well.
    reply: It allows for the rounding, and says True.
    typed:
    - ok = np.isclose(1, total)
    - ok = abs(total - 1) < 1e-9
    - ok = abs(total - 1) < 1e-6
    - ok = abs(1 - total) < 1e-9
    - ok = round(total, 9) == 1
    slips:
    - t: ok = total <= 1
      note: That also accepts a mix that adds up to 0.2.
    - t: ok = total > 0.9
      note: Then 0.95 and 5 would both be fine.
    - t: ok = round(total) == 1
      note: That rounds 1.4 down to 1, so a bad mix gets through.
  - kind: choice
    ask: Why was a good mix refused?
    right:
    - Rounding changed the last digits
    wrong:
    - t: One part was left out
      note: Line 2 adds all three.
    - t: 0.6 + 0.3 + 0.1 isn’t 1
      note: On paper it is.
    reply: None of the three parts fits exactly into a computer’s ones and zeros.
  format: steps
  prompt: The three parts of a paint mix should add up to 1. They do on paper, and the program refuses them.
  reference_answer: Compare rounded numbers with `np.isclose`, and never with `==`.
  difficulty: 2
  case_of: it-never-fires
- key: built-from-halves
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Take the biggest piece that fits.
  - See what’s left.
  - A number that never comes out even has to be rounded.
  parts:
  - kind: number
    ask: You start with 0.5. Which piece is still missing?
    right: 0.125
    reply: 0.5 + 0.125 = 0.625, exactly.
    slips:
    - t: 0.25
      note: That makes 0.75, which is too much.
  - kind: choice
    ask: Which of these can’t be built, however many pieces you take?
    right:
    - '0.675'
    wrong:
    - t: '0.375'
      note: 0.25 + 0.125 does it.
    - t: '0.875'
      note: 0.5 + 0.25 + 0.125 does it.
    reply: 0.5 + 0.125 + 0.03125 is 0.65625, and it goes on like that forever.
  format: steps
  prompt: 'A computer builds a number from pieces: 0.5, 0.25, 0.125, 0.0625, and so on. Each piece is half the one
    before. Build 0.625.'
  reference_answer: 0.625 is 0.5 + 0.125, so it’s stored exactly. 0.675 never comes out even, so it gets rounded.
  difficulty: 2
- key: built-from-halves-2
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Take the biggest piece that fits.
  - See what’s left.
  - A number that never comes out even has to be rounded.
  parts:
  - kind: number
    ask: You start with 0.5. Which piece is still missing?
    right: 0.0625
    reply: 0.5 + 0.0625 = 0.5625, exactly.
    slips:
    - t: 0.125
      note: That makes 0.625, which is too much.
  - kind: choice
    ask: Which of these can’t be built, however many pieces you take?
    right:
    - '0.5125'
    wrong:
    - t: '0.1875'
      note: 0.125 + 0.0625 does it.
    - t: '0.8125'
      note: 0.5 + 0.25 + 0.0625 does it.
    reply: 0.5 + 0.0078125 is 0.5078125, and it goes on like that forever.
  format: steps
  prompt: 'A computer builds a number from pieces: 0.5, 0.25, 0.125, 0.0625, and so on. Each piece is half the one
    before. Build 0.5625.'
  reference_answer: 0.5625 is 0.5 + 0.0625, so it’s stored exactly. 0.5125 never comes out even, so it gets rounded.
  difficulty: 2
  case_of: built-from-halves
- key: built-from-halves-3
  concept: nearly-zero
  kind: check
  dimension: application
  solved:
  - Take the biggest piece that fits.
  - See what’s left.
  - A number that never comes out even has to be rounded.
  parts:
  - kind: number
    ask: You start with 0.25. Which piece is still missing?
    right: 0.0625
    reply: 0.25 + 0.0625 = 0.3125, exactly.
    slips:
    - t: 0.125
      note: That makes 0.375, which is too much.
  - kind: choice
    ask: Which of these can’t be built, however many pieces you take?
    right:
    - '0.2875'
    wrong:
    - t: '0.6875'
      note: 0.5 + 0.125 + 0.0625 does it.
    - t: '0.4375'
      note: 0.25 + 0.125 + 0.0625 does it.
    reply: 0.25 + 0.03125 is 0.28125, and it goes on like that forever.
  format: steps
  prompt: 'A computer builds a number from pieces: 0.5, 0.25, 0.125, 0.0625, and so on. Each piece is half the one
    before. Build 0.3125.'
  reference_answer: 0.3125 is 0.25 + 0.0625, so it’s stored exactly. 0.2875 never comes out even, so it gets rounded.
  difficulty: 2
  case_of: built-from-halves
- key: short-by-a-hair
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - paid, price = 3.30, 1.10
  - total = 3 * price
  - is_paid = paid >= total
  - 'print(is_paid)                    # False'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line compares too strictly?
    right: 3
    miss: On paper the total is 3.30. The computer says 3.3000000000000003. Which line can’t handle that?
    reply: Line 3 looks at every last digit.
  - kind: fix
    ask: Fix it.
    text: is_paid = {{round(paid - total, 2)}} >= 0
    tiles:
    - t: round(paid - total, 20)
      note: That still keeps the wrong digits.
    - t: total - paid
      note: Then someone who pays too little gets the stickers.
    reply: Rounded to whole cents, nothing is missing.
    typed:
    - is_paid = round(paid, 2) >= round(total, 2)
    - is_paid = paid >= round(total, 2)
    - is_paid = paid >= total or np.isclose(paid, total)
    - is_paid = np.isclose(paid, total) or paid >= total
    slips:
    - t: is_paid = paid > total
      note: Even stricter. Exact money still gets refused here.
    - t: is_paid = np.isclose(paid, total)
      note: Then someone who pays with 5 dollars gets refused.
    - t: is_paid = True
      note: Then everybody gets stickers for free.
  - kind: choice
    ask: Why wasn’t 3.30 enough?
    right:
    - Rounding pushed the total up a hair
    wrong:
    - t: Three times 1.10 is more than 3.30
      note: On paper they’re the same.
    - t: '`>=` only works on whole numbers'
      note: It works on any number, and looks at every last digit.
    reply: 1.10 doesn’t fit exactly, and three of them come out a tiny bit too high.
  format: steps
  prompt: Three stickers cost 1.10 dollars each. Someone pays with 3.30, and the machine asks for more. (`round(x,
    2)` keeps two digits after the point.)
  reference_answer: Round money to whole cents before you compare it.
  difficulty: 2
- key: short-by-a-hair-2
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - length, step = 0.3, 0.1
  - gaps = int(length / step)
  - 'print(gaps)                       # 2'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 has the right numbers. 0.3 / 0.1 comes out at 2.9999999999999996. What does `int` do with that?
    reply: Line 2 cuts off everything after the point.
  - kind: fix
    ask: Fix it.
    text: gaps = {{round(length / step)}}
    tiles:
    - t: int(length) / int(step)
      note: Both of those are 0, and you can’t divide by 0.
    - t: length // step
      note: That rounds down as well, so it still says 2.
    reply: It goes to the nearest whole number, and that’s 3.
    typed:
    - gaps = int(round(length / step))
    - gaps = int(length / step + 0.5)
    - gaps = int(np.round(length / step))
    slips:
    - t: gaps = int(length / step) + 1
      note: Right for this ruler. For 0.4 meters it says 5.
    - t: gaps = 3
      note: That types the answer in, and only for this ruler.
    - t: gaps = length / step
      note: That says 2.9999999999999996 gaps.
  - kind: choice
    ask: Why did it say 2?
    right:
    - The answer came out a hair below 3
    wrong:
    - t: A ruler has one gap less than marks
      note: True for marks, but the sum on paper is 0.3 / 0.1 = 3.
    - t: '`int` always takes one away'
      note: '`int(3.0)` is 3. It only drops what comes after the point.'
    reply: Tenths are rounded, so the division gives 2.9999999999999996. Cutting that off leaves 2.
  format: steps
  prompt: A ruler is 0.3 meters long and has a mark every 0.1 meters. That makes 3 gaps. The program says 2. (`int`
    drops everything after the point.)
  reference_answer: '`int` cuts off, and `round` goes to the nearest. After a division of decimals, a whole number
    can sit a hair too low.'
  difficulty: 2
  case_of: short-by-a-hair
- key: short-by-a-hair-3
  concept: nearly-zero
  kind: check
  dimension: application
  code:
  - 'paid, price = 330, 110            # cents'
  - total = 3 * price
  - is_paid = paid >= total
  - 'print(is_paid)                    # True'
  solved:
  - Work out the number by hand.
  - Say what it should mean.
  - Look at the smallest and strangest input.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Whole numbers aren’t rounded
    wrong:
    - t: 330 is a round number
      note: 0.1 looks round too, and a computer still changes it a tiny bit.
    - t: The code ran without an error
      note: Code that rounds in the wrong place runs without one, too.
    reply: 3 × 110 is exactly 330, down to the last digit.
  format: steps
  prompt: Three stickers cost 110 cents each. Someone pays with 330 cents.
  reference_answer: Count in cents, and nothing gets rounded.
  difficulty: 2
  case_of: short-by-a-hair
- key: zero-recall-1
  concept: nearly-zero
  kind: end_check
  stage: recall
  dimension: application
  groups:
    '`==` is fine':
    - Two counts of viewers
    - Two film titles
    Use `np.isclose`:
    - 0.1 + 0.2 and 0.3
    - 0 and a determinant of decimals
  format: sort
  prompt: You want to know whether two things are equal in Python. Where is `==` good enough?
  reference_answer: Counts and words are stored exactly. Results with decimals are often a hair off.
  difficulty: 2
- key: zero-apply-1
  concept: nearly-zero
  kind: end_check
  stage: apply
  dimension: application
  groups:
    'True':
    - '`0.125 * 2 == 0.25`'
    - '`np.isclose(0.2 + 0.4, 0.6)`'
    'False':
    - '`0.2 + 0.4 == 0.6`'
  format: sort
  prompt: Which of these does Python call True?
  reference_answer: An eighth and a quarter are exact. Fifths and tenths are rounded.
  difficulty: 2
- key: zero-distinguish-1
  concept: nearly-zero
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Could be:
    - It’s 0, and got rounded
    - The machine shrinks a lot
    Can’t be:
    - The machine flips the poster
    - The area stays the same
  replies:
  - piece: The machine shrinks a lot
    note: Tiny on purpose is possible. Look at the columns.
  format: sort
  prompt: A determinant prints as 0.0000000000000001. What could that mean? Sort the ideas.
  reference_answer: 'Nearly zero has two causes: rounding, or a machine that really is that small.'
  difficulty: 3
- key: zero-transfer-1
  concept: nearly-zero
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Use whole numbers as names
    correct: true
  - text: Add one more prize under 0.3
    note: It’s already there. The program looks for 0.30000000000000004.
  - text: Look the prize up a second time
    note: The sum comes out the same every time.
  format: choice
  prompt: A program keeps prizes under the names 0.1, 0.2 and 0.3. `prizes[0.1 + 0.2]` says that there’s no such
    name. What’s the best fix?
  reference_answer: A name has to match down to the last digit. Whole numbers do, and most decimals don’t.
  difficulty: 3
- key: zero-connect-1
  concept: nearly-zero
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - shelf = 0.3
  - box = 0.1
  - count = int(shelf / box)
  wrong: 2
  fix: count = round(shelf / box)
  decoys:
  - count = int(shelf / box) + 1
  - count = int(shelf) / int(box)
  replies:
  - piece: count = int(shelf / box) + 1
    note: That’s right here by luck. A shelf of 0.2 m would get 3 boxes.
  - piece: count = int(shelf) / int(box)
    note: Both become 0, and the program stops.
  format: fix
  prompt: A shelf is 0.3 m wide, and a box is 0.1 m. The shelves are always made for a whole number of boxes. The
    program says that 2 fit, but it’s 3.
  reference_answer: 0.3 / 0.1 comes out as 2.9999999999999996, and `int` cuts everything off after the point.
  difficulty: 3
---
## Zero, or nearly zero? {#zero}
<!-- locator: Idea 1 -->
<!-- concept: nearly-zero -->
<!-- short -->

The studio’s program looks for machines that squash posters flat. It missed one, and nobody can find a mistake in the sums.

Start with something smaller.

<!-- figure: 1 -->

### A tenth, built from halves
A computer builds numbers from a half, a quarter, an eighth, and so on. 0.75 is a half and a quarter. Now try 0.1.

<!-- figure: 2 -->

<!-- task: built-from-halves -->

### The warning that never came
Back to the studio. This machine is flat: its columns are [0.1, 1] and [0.3, 3]. On paper, 0.1 × 3 − 1 × 0.3 is exactly 0.

<!-- figure: 3 -->

<!-- task: equal-or-close -->

<!-- task: small-or-flat -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: matrix-determinant -->
<!-- short -->

<!-- task: back-to-the-sign -->

<!-- task: back-to-order -->

<!-- task: back-to-table-shapes -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: nearly-zero -->
<!-- short -->

<!-- task: it-never-fires -->

<!-- task: short-by-a-hair -->

### Tell a friend
A computer rounds most decimals. So don’t ask whether two of them are equal. Ask whether they’re **close**.

Next puzzle: someone ran the wrong machine on 5,000 posters, and the originals are gone. Can you get them **back**?

## Zero, or nearly zero? {#full-zero}
<!-- locator: Full text -->

A computer stores numbers in ones and zeros. Halves and quarters fit exactly. A tenth doesn’t, just as a third never ends when you write it in decimals. So 0.1 is stored a tiny bit off, and `0.1 + 0.2` comes out at 0.30000000000000004.

That matters whenever you compare. `det == 0` asks for every last digit. For the flat machine with the columns [0.1, 1] and [0.3, 3], the determinant comes out at 0.00000000000000005. The test says “not flat”, and the program goes on with nonsense.

Use `np.isclose(det, 0)`. It asks whether the difference is small enough to be rounding.

Two limits:

1. **Counting is exact.** Whole numbers, names and dates want `==`.
2. **Small isn’t flat.** A machine that shrinks everything to 0.00001 of its size has a determinant of 0.0000000001. `np.isclose` calls that zero, and yet you could undo it. When numbers are tiny on purpose, compare them with something of their own size.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Floating-point arithmetic: issues and limitations](https://docs.python.org/3/tutorial/floatingpoint.html) in the Python tutorial. It shows the exact number that stands behind 0.1.
