---
slug: what-a-matrix-cant-see
title: 'Null space: the blind spot'
objectives:
- Find the change that lands on [0, 0]
- Write down every input that gives the same output
- Count how many directions a matrix loses
concepts:
- rank-and-null-space
- unseen-change
exercises:
- key: back-to-clearing
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + 2y = 5
  - 3x + y = 5
  solved:
  - Take the first line away as often as x fits into the second.
  - Do the same on the right side.
  parts:
  - kind: number
    ask: y?
    right: 2
    reply: Three times the first line away leaves −5y = −10.
    slips:
    - t: 1
      note: That’s x. Put y = 2 into the first line and you get it.
  format: steps
  prompt: Clear x from the second line. What is y?
  reference_answer: Three times the first line away leaves −5y = −10.
  difficulty: 2
- key: back-to-clearing-2
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + y = 6
  - 2x + 5y = 18
  solved:
  - Take the first line away as often as x fits into the second.
  - Do the same on the right side.
  parts:
  - kind: number
    ask: y?
    right: 2
    reply: Twice the first line away leaves 3y = 6.
    slips:
    - t: 4
      note: That’s x.
  format: steps
  prompt: Clear x from the second line. What is y?
  reference_answer: Twice the first line away leaves 3y = 6.
  difficulty: 2
  case_of: back-to-clearing
- key: back-to-clearing-3
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - 2x + y = 7
  - 4x + 5y = 17
  solved:
  - Take the first line away as often as x fits into the second.
  - Do the same on the right side.
  parts:
  - kind: number
    ask: y?
    right: 1
    reply: Twice the first line away leaves 3y = 3.
    slips:
    - t: 3
      note: That’s x, or what 3y is.
  format: steps
  prompt: Clear x from the second line. What is y?
  reference_answer: Twice the first line away leaves 3y = 3.
  difficulty: 2
  case_of: back-to-clearing
- key: back-to-the-last-row
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + 4y = 2
  - 0 = 6
  solved:
  - Read the last line. Can it ever be true?
  parts:
  - kind: choice
    ask: What does it say?
    right:
    - There’s no answer
    wrong:
    - t: There’s exactly one answer
      note: No x and y make 0 = 6 true.
    - t: There are endlessly many
      note: That’s for 0 = 0.
    reply: 0 = 6 is never true.
  format: steps
  prompt: The steps are done, and this is left. What does it mean?
  reference_answer: 0 = 6 is never true.
  difficulty: 2
- key: back-to-the-last-row-2
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + 4y = 2
  - 0 = 0
  solved:
  - Read the last line. Can it ever be true?
  parts:
  - kind: choice
    ask: What does it say?
    right:
    - There are endlessly many
    wrong:
    - t: There’s exactly one answer
      note: x + 4y = 2 is a whole line of answers.
    - t: There’s no answer
      note: 0 = 0 is always true.
    reply: 0 = 0 says nothing, so one line is left for two letters.
  format: steps
  prompt: The steps are done, and this is left. What does it mean?
  reference_answer: 0 = 0 says nothing, so one line is left for two letters.
  difficulty: 2
  case_of: back-to-the-last-row
- key: back-to-the-last-row-3
  concept: last-row-says
  kind: check
  dimension: application
  code:
  - x + 4y = 2
  - 3y = 0
  solved:
  - Read the last line. Can it ever be true?
  parts:
  - kind: choice
    ask: What does it say?
    right:
    - There’s exactly one answer
    wrong:
    - t: There’s no answer
      note: '3y = 0 is fine: y is 0.'
    - t: There are endlessly many
      note: The last line pins down y.
    reply: 3y = 0, so y is 0 and x is 2.
  format: steps
  prompt: The steps are done, and this is left. What does it mean?
  reference_answer: 3y = 0, so y is 0 and x is 2.
  difficulty: 2
  case_of: back-to-the-last-row
- key: back-to-flat
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Work out the determinant.
  - 'Or look: do both columns lie on one line?'
  parts:
  - kind: choice
    ask: What happens?
    right:
    - Squashes them to nothing
    wrong:
    - t: Makes them 6 times as big
      note: 1 × 6 is only half of it. Take 3 × 2 away.
    - t: Leaves them as they are
      note: Then the determinant would be 1.
    reply: '[2, 6] is [1, 3] doubled, so everything lands on one line.'
  format: steps
  prompt: A machine has the columns [1, 3] and [2, 6]. What does it do to areas?
  reference_answer: '[2, 6] is [1, 3] doubled, so everything lands on one line.'
  difficulty: 2
- key: back-to-flat-2
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Work out the determinant.
  - 'Or look: do both columns lie on one line?'
  parts:
  - kind: choice
    ask: What happens?
    right:
    - Makes them 3 times as big
    wrong:
    - t: Squashes them to nothing
      note: The columns go different ways.
    - t: Makes them 5 times as big
      note: Subtract the second product. Don’t add it.
    reply: 2 × 2 − 1 × 1 = 3.
  format: steps
  prompt: A machine has the columns [2, 1] and [1, 2]. What does it do to areas?
  reference_answer: 2 × 2 − 1 × 1 = 3.
  difficulty: 2
  case_of: back-to-flat
- key: back-to-flat-3
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Work out the determinant.
  - 'Or look: do both columns lie on one line?'
  parts:
  - kind: choice
    ask: What happens?
    right:
    - Squashes them to nothing
    wrong:
    - t: Makes them 8 times as big
      note: 2 × 2 − (−1) × (−4) = 0.
    - t: Flips them over
      note: Then the determinant would be below 0. It’s 0.
    reply: '[−4, 2] is −2 times [2, −1].'
  format: steps
  prompt: A machine has the columns [2, −1] and [−4, 2]. What does it do to areas?
  reference_answer: '[−4, 2] is −2 times [2, −1].'
  difficulty: 2
  case_of: back-to-flat
- key: the-blind-spot
  concept: rank-and-null-space
  kind: check
  dimension: application
  confidence: true
  solved:
  - You want so much of the first column, plus so much of the second, to cancel out.
  - How many of the second column undo the first ones?
  parts:
  - kind: number
    ask: '[2, ?] lands on [0, 0]. What’s the missing number?'
    right: -1
    reply: 2 × [1, 2] plus −1 × [2, 4] is [0, 0].
    slips:
    - t: 1
      note: Then both columns add up. They should cancel.
    - t: -2
      note: 2 × [1, 2] is [2, 4]. How many of the second column take that away?
  - kind: choice
    ask: '[3, 2] lands on [7, 14]. What else lands there?'
    right:
    - '[5, 1]'
    wrong:
    - t: '[2, 4]'
      note: It lands on [10, 20]. Send it through the columns.
    - t: '[5, 2]'
      note: It lands on [9, 18]. Send it through the columns.
    reply: It’s [3, 2] plus [2, −1], and that change isn’t seen.
  format: steps
  prompt: A machine has the columns [1, 2] and [2, 4]. Some change makes no difference to what comes out.
  reference_answer: '[2, −1] lands on [0, 0]. So [3, 2] and [5, 1] both land on [7, 14].'
  difficulty: 2
- key: the-blind-spot-2
  concept: rank-and-null-space
  kind: check
  dimension: application
  confidence: true
  solved:
  - You want so much of the first column, plus so much of the second, to cancel out.
  - How many of the second column undo the first ones?
  parts:
  - kind: number
    ask: '[1, ?] lands on [0, 0]. What’s the missing number?'
    right: 1
    reply: 1 × [2, 1] plus 1 × [−2, −1] is [0, 0].
    slips:
    - t: -1
      note: Then you get [4, 2]. The second column is already turned around.
  - kind: choice
    ask: '[4, 1] lands on [6, 3]. What else lands there?'
    right:
    - '[5, 2]'
    wrong:
    - t: '[5, 1]'
      note: It lands on [8, 4]. Send it through the columns.
    reply: It’s [4, 1] plus [1, 1], and that change isn’t seen.
  format: steps
  prompt: A machine has the columns [2, 1] and [−2, −1]. Some change makes no difference to what comes out.
  reference_answer: '[1, 1] lands on [0, 0]. So [4, 1] and [5, 2] both land on [6, 3].'
  difficulty: 2
  case_of: the-blind-spot
- key: the-blind-spot-3
  concept: rank-and-null-space
  kind: check
  dimension: application
  confidence: true
  solved:
  - You want so much of the first column, plus so much of the second, to cancel out.
  - How many of the second column undo the first ones?
  parts:
  - kind: number
    ask: '[1, ?] lands on [0, 0]. What’s the missing number?'
    right: -3
    reply: 1 × [3, 3] plus −3 × [1, 1] is [0, 0].
    slips:
    - t: 3
      note: Then both columns add up. They should cancel.
    - t: -1
      note: That leaves [2, 2].
  - kind: choice
    ask: '[1, 5] lands on [8, 8]. What else lands there?'
    right:
    - '[2, 2]'
    wrong:
    - t: '[−2, 6]'
      note: It lands on [0, 0]. Send it through the columns.
    - t: '[2, 5]'
      note: It lands on [11, 11]. Send it through the columns.
    reply: It’s [1, 5] plus [1, −3], and that change isn’t seen.
  format: steps
  prompt: A machine has the columns [3, 3] and [1, 1]. Some change makes no difference to what comes out.
  reference_answer: '[1, −3] lands on [0, 0]. So [1, 5] and [2, 2] both land on [8, 8].'
  difficulty: 2
  case_of: the-blind-spot
- key: the-blind-spot-4
  concept: rank-and-null-space
  kind: check
  dimension: application
  confidence: true
  solved:
  - You want so much of the first column, plus so much of the second, to cancel out.
  - How many of the second column undo the first ones?
  parts:
  - kind: number
    ask: '[3, ?] lands on [0, 0]. What’s the missing number?'
    right: 1
    reply: 3 × [1, −1] plus 1 × [−3, 3] is [0, 0].
    slips:
    - t: -1
      note: Then you get [6, −6]. The second column is already turned around.
    - t: 3
      note: 3 of the second column are [−9, 9].
  - kind: choice
    ask: '[0, 2] lands on [−6, 6]. What else lands there?'
    right:
    - '[3, 3]'
    wrong:
    - t: '[1, 5]'
      note: It lands on [−14, 14]. Send it through the columns.
    - t: '[3, 2]'
      note: It lands on [−3, 3]. Send it through the columns.
    reply: It’s [0, 2] plus [3, 1], and that change isn’t seen.
  format: steps
  prompt: A machine has the columns [1, −1] and [−3, 3]. Some change makes no difference to what comes out.
  reference_answer: '[3, 1] lands on [0, 0]. So [0, 2] and [3, 3] both land on [−6, 6].'
  difficulty: 2
  case_of: the-blind-spot
- key: count-whats-lost
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - Every direction that goes in either comes out, or lands on [0, 0].
  - The rank counts the ones that come out.
  parts:
  - kind: number
    ask: How many separate directions are never seen?
    right: 1
    reply: 3 go in, 2 come out, so 1 is lost.
    slips:
    - t: 0
      note: 3 numbers go in, and only 2 directions come out.
    - t: 2
      note: 'That’s the rank: what does come out.'
  - kind: choice
    ask: Could a better machine with 2 scores see everything?
    right:
    - 'No'
    wrong:
    - t: Yes, with bigger numbers
      note: The size of the numbers doesn’t add a row.
    - t: Yes, if no number is 0
      note: 2 rows are 2 rows, and the rank can’t be larger.
    reply: With 2 rows the rank is at most 2, and 3 directions go in.
  format: steps
  prompt: A viewer is 3 numbers. A machine turns them into 2 scores, and its rank is 2. The rank counts the directions
    that come out.
  reference_answer: 3 go in, 2 come out, so 1 is lost. With 2 rows the rank is at most 2, and 3 directions go in.
  difficulty: 2
- key: count-whats-lost-2
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - Every direction that goes in either comes out, or lands on [0, 0].
  - The rank counts the ones that come out.
  parts:
  - kind: number
    ask: How many separate directions are never seen?
    right: 1
    reply: 4 go in, 3 come out, so 1 is lost.
    slips:
    - t: 0
      note: It has 4 rows, but only 3 bring something new.
    - t: 3
      note: 'That’s the rank: what does come out.'
  - kind: choice
    ask: Can the photo be brought back from the new numbers?
    right:
    - 'No'
    wrong:
    - t: Yes, 4 in and 4 out
      note: Count directions, not numbers. One got lost.
    - t: Yes, with elimination
      note: You’d end with 0 = 0 and endlessly many photos.
    reply: Many photos give the same 4 numbers.
  format: steps
  prompt: A photo is 4 numbers. A machine turns them into 4 new ones, and its rank is 3. The rank counts the directions
    that come out.
  reference_answer: 4 go in, 3 come out, so 1 is lost. Many photos give the same 4 numbers.
  difficulty: 2
  case_of: count-whats-lost
- key: count-whats-lost-3
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - Every direction that goes in either comes out, or lands on [0, 0].
  - The rank counts the ones that come out.
  parts:
  - kind: number
    ask: How many separate directions are never seen?
    right: 4
    reply: 5 go in, 1 comes out, so 4 are lost.
    slips:
    - t: 1
      note: 'That’s the rank: what does come out.'
    - t: 5
      note: Then every score would be 0.
  - kind: choice
    ask: What does one score tell you about a viewer?
    right:
    - One thing out of five
    wrong:
    - t: Everything, if it’s exact
      note: However exact, it’s still one number for five.
    - t: Nothing
      note: It does rule out everyone with another score.
    reply: Endlessly many viewers share every score.
  format: steps
  prompt: A viewer is 5 numbers. A machine turns them into 1 score, and it isn’t always 0. The rank counts the directions
    that come out.
  reference_answer: 5 go in, 1 comes out, so 4 are lost. Endlessly many viewers share every score.
  difficulty: 2
  case_of: count-whats-lost
- key: count-whats-lost-4
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - Every direction that goes in either comes out, or lands on [0, 0].
  - The rank counts the ones that come out.
  parts:
  - kind: number
    ask: How many separate directions are never seen?
    right: 0
    reply: 2 go in, and both come out.
    slips:
    - t: 4
      note: Those are extra scores. Count what goes in.
    - t: 2
      note: 'That’s the rank: what does come out.'
  - kind: choice
    ask: Two viewers get the same 6 scores. What do you know?
    right:
    - They have the same taste
    wrong:
    - t: They may still differ
      note: Then their difference would land on zero, and nothing but [0, 0] does.
    - t: One of them made a mistake
      note: Two people can have the same taste.
    reply: Nothing gets lost, so different tastes always show.
  format: steps
  prompt: A machine turns 2 numbers into 6 scores, and its rank is 2. The rank counts the directions that come out.
  reference_answer: 2 go in, and both come out. Nothing gets lost, so different tastes always show.
  difficulty: 2
  case_of: count-whats-lost
- key: who-looks-the-same
  concept: unseen-change
  kind: check
  dimension: application
  groups:
    Notices it:
    - '[1, 0]'
    - '[2, 2]'
    - '[−1, 0]'
    Doesn’t:
    - '[1, −1]'
    - '[−3, 3]'
  replies:
  - piece: '[2, 2]'
    note: 2 + 2 = 4, so the score goes up by 4.
  - piece: '[−3, 3]'
    note: −3 + 3 = 0, so the score stays.
  format: sort
  prompt: One score is action plus romance, [1, 1]. Which changes in a viewer’s taste does it notice?
  reference_answer: Send the change through. If 0 comes out, nobody sees it.
  difficulty: 2
- key: who-looks-the-same-2
  concept: unseen-change
  kind: check
  dimension: application
  groups:
    Notices it:
    - '[1, −2]'
    - '[1, 1]'
    Doesn’t:
    - '[1, 2]'
    - '[−2, −4]'
    - '[0.5, 1]'
  replies:
  - piece: '[1, −2]'
    note: 2 × 1 − (−2) = 4.
  - piece: '[0.5, 1]'
    note: 2 × 0.5 − 1 = 0.
  format: sort
  prompt: One score is twice the action less the romance, [2, −1]. Which changes in a viewer’s taste does it notice?
  reference_answer: '[1, 2] isn’t seen, and neither is any stretch of it.'
  difficulty: 2
  case_of: who-looks-the-same
- key: who-looks-the-same-3
  concept: unseen-change
  kind: check
  dimension: application
  groups:
    At least one score moves:
    - '[1, −1, 0]'
    - '[0, 1, −1]'
    - '[1, 1, 1]'
    Both stay the same:
    - '[1, −1, 1]'
    - '[−2, 2, −2]'
  replies:
  - piece: '[1, −1, 0]'
    note: The first score stays. The second drops by 1.
  - piece: '[−2, 2, −2]'
    note: −2 + 2 = 0, and 2 − 2 = 0.
  format: sort
  prompt: A viewer is [action, romance, comedy]. One score is action plus romance, another is romance plus comedy.
    Which changes stay hidden from both?
  reference_answer: Hidden means that every score stays, not only one.
  difficulty: 2
  case_of: who-looks-the-same
- key: one-answer-then-all
  concept: unseen-change
  kind: check
  dimension: application
  groups:
    Same scores:
    - '[4, −1]'
    - '[2, 3]'
    - '[1, 5]'
    Other scores:
    - '[1, −2]'
    - '[4, 3]'
  replies:
  - piece: '[1, −2]'
    note: That’s the change on its own. It lands on zero, so it gives scores of 0.
  format: sort
  prompt: '[3, 1] is one taste that gives the scores on file. The machine never notices the change [1, −2]. Which
    other tastes give the same scores?'
  reference_answer: Start from [3, 1] and add [1, −2] as often as you like, forward or back.
  difficulty: 2
- key: one-answer-then-all-2
  concept: unseen-change
  kind: check
  dimension: application
  groups:
    Same scores:
    - '[5, 3]'
    - '[−1, 1]'
    Other scores:
    - '[3, 1]'
    - '[5, 1]'
    - '[2, 3]'
  replies:
  - piece: '[3, 1]'
    note: That’s the change on its own. It lands on zero, so it gives scores of 0.
  format: sort
  prompt: '[2, 2] is one taste that gives the scores on file. The machine never notices the change [3, 1]. Which
    other tastes give the same scores?'
  reference_answer: Start from [2, 2] and add [3, 1] as often as you like, forward or back.
  difficulty: 2
  case_of: one-answer-then-all
- key: one-answer-then-all-3
  concept: unseen-change
  kind: check
  dimension: application
  groups:
    Same scores:
    - '[2, 3]'
    - '[4, 2]'
    - '[−2, 5]'
    Other scores:
    - '[2, −1]'
    - '[0, 5]'
  replies:
  - piece: '[2, −1]'
    note: That’s the change on its own. It lands on zero, so it gives scores of 0.
  format: sort
  prompt: '[0, 4] is one taste that gives the scores on file. The machine never notices the change [2, −1]. Which
    other tastes give the same scores?'
  reference_answer: Start from [0, 4] and add [2, −1] as often as you like, forward or back.
  difficulty: 2
  case_of: one-answer-then-all
- key: blind-spot-claims
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Send the difference of the two through the machine.
  - Same output means that the difference lands on zero.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For every matrix.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Same output less same output is zero
    wrong:
    - t: The two inputs are nearly equal
      note: They can be miles apart.
    - t: The machine is flat
      note: It’s true for the others as well. Then the difference is just zero.
    reply: And a matrix sends a difference to the difference.
  format: steps
  prompt: '**Claim:** if two inputs give the same output, their difference lands on zero.'
  reference_answer: M @ a less M @ b is M @ (a − b). If the outputs are equal, that’s zero.
  difficulty: 2
- key: blind-spot-claims-2
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Send the difference of the two through the machine.
  - Same output means that the difference lands on zero.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: More scores can still repeat each other.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which three scores for [action, romance] still miss a change?
    right:
    - x + y, 2x + 2y and 3x + 3y
    wrong:
    - t: x, y and x + y
      note: The first two already see everything.
    - t: x + y, x − y and x
      note: x + y and x − y together see everything.
    reply: All three are the same score, stretched. None of them sees [1, −1].
  format: steps
  prompt: '**Claim:** a machine with more outputs than inputs sees every change.'
  reference_answer: Count the rank, not the scores.
  difficulty: 2
  case_of: blind-spot-claims
- key: blind-spot-claims-3
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Send the difference of the two through the machine.
  - Same output means that the difference lands on zero.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: However large it gets.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - 10 × zero is still zero
    wrong:
    - t: Large changes are rarer
      note: Rare or not, it holds for every one of them.
    - t: Ten is a small number
      note: It holds for a million times as well.
    reply: Stretch what goes in, and what comes out stretches too. Zero stays zero.
  format: steps
  prompt: '**Claim:** if a machine never notices a change, it doesn’t notice ten times that change either.'
  reference_answer: The unseen changes fill a whole line, or more.
  difficulty: 2
  case_of: blind-spot-claims
- key: blind-spot-claims-4
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Send the difference of the two through the machine.
  - Same output means that the difference lands on zero.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It only says something about the machine.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which example shows it?
    right:
    - A scale can’t tell gold from lead of equal weight
    wrong:
    - t: A scale shows 5 for 5 kilos
      note: That’s what it’s made for.
    - t: Two people weigh different amounts
      note: That’s a change the scale does see.
    reply: The scale sees the weight and nothing else. You’d still like to know.
  format: steps
  prompt: '**Claim:** a change that the machine doesn’t notice doesn’t matter.'
  reference_answer: Not seen isn’t the same as not there.
  difficulty: 2
  case_of: blind-spot-claims
- key: is-it-hidden
  concept: unseen-change
  kind: check
  dimension: application
  code:
  - scores = np.array([[1, 1, 0], [0, 1, 1]])
  - change = np.array([1, -1, 0])
  - 'moved = scores @ change           # [ 0 -1]'
  - hidden = np.any(moved == 0)
  - 'print(hidden)                     # True'
  solved:
  - What does each row of the matrix score?
  - Send the change through by hand.
  - Unseen means that every score stays the same.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: 'Line 3 is right: the first score stays, the second drops. Which line sums that up?'
    reply: '`any` is happy with one score that stays.'
  - kind: fix
    ask: Fix it.
    text: hidden = np.{{all}}(moved == 0)
    tiles:
    - t: max
      note: The larger of False and True is True again.
    - t: sum
      note: 'That counts how many stay: 1, and that counts as yes.'
    reply: '`all` wants every score to stay. Here it says False.'
    typed:
    - hidden = np.allclose(moved, 0)
    - hidden = not np.any(moved)
    - hidden = (moved == 0).all()
    - hidden = not np.any(moved != 0)
    slips:
    - t: hidden = moved[0] == 0
      note: That looks at the first score only.
    - t: hidden = moved.sum() == 0
      note: Right here, by luck. A change of +1 and −1 would add up to 0.
  - kind: choice
    ask: Why did it say True?
    right:
    - One score staying the same isn’t enough
    wrong:
    - t: It looks at the scores, not at the viewers
      note: It looks at the right thing here.
    - t: The extra score is made from the others
      note: No score is made from the others here.
    - t: Rounding keeps it from being exactly 0
      note: Whole numbers aren’t rounded.
    - t: The change went in on the wrong side
      note: The matrix stands on the left, as it should.
    reply: The first score stays at 0, and that was enough for `any`.
  format: steps
  prompt: '`hidden` should say whether neither score notices the change. The second score does move, and it says
    True.'
  reference_answer: Hidden means hidden from every score.
  difficulty: 2
- key: is-it-hidden-2
  concept: unseen-change
  kind: check
  dimension: application
  code:
  - scores = np.array([[1, 1], [2, 2]])
  - maya = np.array([4, 1])
  - leo = np.array([1, 4])
  - same_taste = np.allclose(scores @ maya, scores @ leo)
  - 'print(same_taste)                 # True'
  solved:
  - What does each row of the matrix score?
  - Send the change through by hand.
  - Unseen means that every score stays the same.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The two tastes are as given, and they differ. Which line compares something else?
    reply: Line 4 compares their scores, and both get [5, 10].
  - kind: fix
    ask: Fix it.
    text: same_taste = np.allclose({{maya, leo}})
    tiles:
    - t: maya, maya
      note: That’s always True.
    - t: scores @ maya, leo
      note: That compares her scores with his taste.
    reply: Compare the tastes themselves. Now it says False.
    typed:
    - same_taste = np.allclose(leo, maya)
    - same_taste = np.array_equal(maya, leo)
    - same_taste = np.allclose(maya - leo, 0)
    - same_taste = (maya == leo).all()
    - same_taste = np.all(maya == leo)
    slips:
    - t: same_taste = np.allclose(scores @ (maya - leo), 0)
      note: 'That’s the same question again: do the scores agree?'
    - t: same_taste = maya.sum() == leo.sum()
      note: Both add up to 5, and they still differ.
  - kind: choice
    ask: Why did it say True?
    right:
    - It looks at the scores, not at the viewers
    wrong:
    - t: One score staying the same isn’t enough
      note: It does ask for every score here.
    - t: The extra score is made from the others
      note: No score is made from the others here.
    - t: Rounding keeps it from being exactly 0
      note: Whole numbers aren’t rounded.
    - t: The change went in on the wrong side
      note: The matrix stands on the left, as it should.
    reply: '[3, −3] is the difference, and these scores never notice it.'
  format: steps
  prompt: '`same_taste` should say whether two viewers have the same taste. Maya and Leo differ, and it says True.'
  reference_answer: Equal scores only mean that the difference isn’t seen.
  difficulty: 2
  case_of: is-it-hidden
- key: is-it-hidden-3
  concept: unseen-change
  kind: check
  dimension: application
  code:
  - scores = np.array([[1, 1, 0], [0, 1, 1]])
  - hidden = np.array([1, -1, 1])
  - third = scores[0] + scores[1]
  - scores = np.vstack([scores, third])
  - 'print(scores @ hidden)            # [0 0 0]'
  solved:
  - What does each row of the matrix score?
  - Send the change through by hand.
  - Unseen means that every score stays the same.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The hidden change is right, and line 4 only stacks. Which line decides what the third score is?
    reply: 'Line 3 mixes the two old scores: [1, 2, 1].'
  - kind: fix
    ask: Fix it.
    text: third = np.array([{{1, 0, 0}}])
    tiles:
    - t: 1, 2, 1
      note: That’s the two old ones added up.
    - t: 1, 0, -1
      note: That’s the first one less the second. Still a mix.
    reply: Action alone isn’t a mix of the other two. Now the change gives [0, 0, 1].
    typed:
    - third = np.array([0, 1, 0])
    - third = np.array([0, 0, 1])
    - third = np.array([1, 1, 1])
    - third = np.array([1, 0, 1])
    slips:
    - t: third = 2 * scores[0]
      note: That’s the first score, doubled.
    - t: third = scores[0] - scores[1]
      note: Still a mix of the two old ones.
  - kind: choice
    ask: Why didn’t it help?
    right:
    - The extra score is made from the others
    wrong:
    - t: It looks at the scores, not at the viewers
      note: It looks at the right thing here.
    - t: One score staying the same isn’t enough
      note: It does ask for every score here.
    - t: Rounding keeps it from being exactly 0
      note: Whole numbers aren’t rounded.
    - t: The change went in on the wrong side
      note: The matrix stands on the left, as it should.
    reply: 0 plus 0 is 0. A mix of blind scores is blind to the same things.
  format: steps
  prompt: Two scores miss a change. The team adds a third one, and it still misses the same change.
  reference_answer: A new score only helps if it isn’t a mix of the old ones. Then the rank goes up.
  difficulty: 2
  case_of: is-it-hidden
- key: is-it-hidden-4
  concept: unseen-change
  kind: check
  dimension: application
  code:
  - scores = np.array([[1, 2], [3, 6]])
  - change = np.array([2, -1])
  - 'print(scores @ change)            # [0 0]'
  - 'print(np.linalg.matrix_rank(scores))   # 1'
  solved:
  - What does each row of the matrix score?
  - Send the change through by hand.
  - Unseen means that every score stays the same.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How does the rank back it up?
    right:
    - 2 numbers go in, 1 comes out
    wrong:
    - t: The rank is always 1 less
      note: It’s 2 for a table that sees everything.
    - t: A rank of 1 means one score is 0
      note: Neither score is always 0. The second is the first one, tripled.
    reply: So exactly one direction is lost, and [2, −1] is on it.
  format: steps
  prompt: The program looks for a change that neither score notices.
  reference_answer: One direction in two gets lost. [2, −1] lands on zero, so it’s that one.
  difficulty: 2
  case_of: is-it-hidden
- key: null-recall-1
  concept: rank-and-null-space
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Hidden:
    - '[1, 2]'
    - '[−2, −4]'
    Noticed:
    - '[2, 1]'
    - '[1, 0]'
  replies:
  - piece: '[−2, −4]'
    note: 2 × −2 − (−4) = 0. Backward is hidden as well.
  - piece: '[2, 1]'
    note: 2 × 2 − 1 = 3.
  format: sort
  prompt: A score is 2 × the first number − the second. Which changes does it never notice?
  reference_answer: A change is hidden when the score of the change itself is 0.
  difficulty: 2
- key: null-recall-2
  concept: rank-and-null-space
  kind: end_check
  stage: recall
  dimension: recall
  text: '{{2}}'
  decoys:
  - '5'
  - '7'
  - '12'
  format: blanks
  prompt: 7 numbers go in, and the rank is 5. How many directions are lost?
  reference_answer: 'What goes in is what comes out plus what gets lost: 7 = 5 + 2.'
  difficulty: 1
- key: null-apply-1
  concept: rank-and-null-space
  kind: end_check
  stage: apply
  dimension: application
  answer: -2
  tolerance: 0
  format: numeric
  prompt: A machine has the columns [2, 6] and [1, 3]. [1, ?] lands on [0, 0]. What’s the missing number?
  reference_answer: '[2, 6] is twice [1, 3], so take two of the second away.'
  difficulty: 2
- key: null-distinguish-1
  concept: rank-and-null-space
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Loses one:
    - '[1, 1] and [3, 3]'
    - '[0, 0] and [1, 2]'
    Loses none:
    - '[1, 0] and [5, 1]'
    - '[1, 1] and [1, −1]'
  replies:
  - piece: '[0, 0] and [1, 2]'
    note: '[1, 0] lands on [0, 0], so it’s never seen.'
  format: sort
  prompt: Each machine is given by its columns. Does it lose a direction?
  reference_answer: Columns on one line, or a column of zeros, lose a direction.
  difficulty: 2
- key: null-transfer-1
  concept: rank-and-null-space
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Milk 1 dollar too high, bread 1 too low
    correct: true
  - text: Milk and bread both 1 too high
    note: The total would be 2 too high.
  - text: Milk entered twice
    note: The total would grow by the price of the milk.
  format: choice
  prompt: 'A till only prints the total: milk plus bread. Which mix-up will the total never show?'
  reference_answer: +1 and −1 cancel in the sum. That’s the till’s blind spot.
  difficulty: 2
- key: unseen-recall-1
  concept: unseen-change
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Fits:
    - '[3, 3]'
    - '[0, −6]'
    Doesn’t fit:
    - '[1, 3]'
    - '[4, 0]'
  replies:
  - piece: '[1, 3]'
    note: That’s the hidden change by itself. Add it to [2, 0].
  - piece: '[0, −6]'
    note: '[2, 0] − 2 × [1, 3] = [0, −6].'
  - piece: '[4, 0]'
    note: Twice an answer gives twice the scores.
  format: sort
  prompt: The taste [2, 0] fits all the ratings. The null space holds [1, 3] and its multiples. Which tastes fit
    as well?
  reference_answer: Start at [2, 0] and add any multiple of [1, 3].
  difficulty: 2
- key: unseen-apply-1
  concept: unseen-change
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: '[1, 4] fits, and the change [2, −1] is never noticed. Which other answer has 7 as its **first** number?
    Give its second number.'
  reference_answer: 'Add [2, −1] three times: [1 + 6, 4 − 3] = [7, 1].'
  difficulty: 2
- key: unseen-distinguish-1
  concept: unseen-change
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    The average moves:
    - Both marks go up by 5
    - One mark goes up by 2
    The average stays:
    - The two marks trade places
    - One goes up by 3, the other down by 3
  replies:
  - piece: The two marks trade places
    note: Same sum, same average.
  format: sort
  prompt: A school keeps only the average of two test marks. Which changes can it see?
  reference_answer: An average sees the sum of the two and nothing else.
  difficulty: 2
- key: unseen-transfer-1
  concept: unseen-change
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Whether you walked uphill or downhill
    correct: true
  - text: That you walked twice as far
    note: Your steps would about double.
  - text: That you stayed in bed
    note: The steps would drop to 0.
  format: choice
  prompt: A fitness app logs only your steps per day. What would it never notice?
  reference_answer: Same steps, different effort. Ask of every measure what it can’t see.
  difficulty: 2
- key: unseen-connect-1
  concept: unseen-change
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - one = np.array([3, 1])
  - unseen = np.array([1, -2])
  - fits = one * unseen
  wrong: 2
  fix: fits = one + 4 * unseen
  decoys:
  - fits = one @ unseen
  - fits = 4 * one + unseen
  replies:
  - piece: fits = one @ unseen
    note: That gives one number, not a taste.
  - piece: fits = 4 * one + unseen
    note: Four times the answer gives four times the scores.
  format: fix
  prompt: '`fits` should hold another answer, made from one answer and an unseen change. Fix the wrong line.'
  reference_answer: Add the unseen change as often as you like. Stretching the answer itself changes the scores.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: row-reduction -->
<!-- short -->

<!-- task: back-to-clearing -->

<!-- task: back-to-the-last-row -->

<!-- task: back-to-flat -->

## Different people, same scores {#blind}
<!-- locator: Idea 2 -->
<!-- concept: rank-and-null-space -->
<!-- short -->

CineMatch gives every viewer two scores. For now, both of them just add up: action plus romance.

Maya is [4, 1], an action fan. Leo is [1, 4], and loves romance.

<!-- figure: 1 -->

### Look for the blind spot
The machine sends [1, 0] and [0, 1] to the same spot, [1, 1]. Drag a taste and see where it lands.

<!-- figure: 2 -->

<!-- figure: 3 -->

### Every flat machine has one
This one sends [1, 0] to [1, 2] and [0, 1] to [2, 4].

<!-- figure: 4 -->

<!-- task: the-blind-spot -->

<!-- task: count-whats-lost -->

## All the answers at once {#unseen}
<!-- locator: Idea 3 -->
<!-- concept: unseen-change -->
<!-- short -->

### One answer gives you the rest
Say you know one taste that fits the scores. Add an unseen change, and it still fits. Take it away, and it fits as well.

So **all the answers = one answer + the null space**.

<!-- task: one-answer-then-all -->

<!-- task: who-looks-the-same -->

<!-- task: blind-spot-claims -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: unseen-change -->
<!-- short -->

<!-- task: is-it-hidden -->

### Tell a friend
Ask of every score: which change would it never notice? Those changes land on zero, and people who differ only by them look exactly alike.

Next puzzle: a film is [3, 1]. Someone else on the team swears that it’s [2, 1], and **both are right**.

## Different people, same scores {#full-blind}
<!-- locator: Full text -->

A matrix turns inputs into outputs, and sometimes different inputs give the same output. If both scores just add action and romance, then Maya, [4, 1], and Leo, [1, 4], both get 5 and 5.

Look at the difference between them: [3, −3]. Send it through on its own, and it lands on [0, 0]. All the arrows that land on zero together are called the **null space** of the matrix. Think of it as the blind spot of a camera: what moves there never shows up in the picture.

- [0, 0] is always in it. If nothing else is, the matrix sees every change.
- If an arrow is in it, so is every stretch of that arrow.

To find it, ask how the columns can cancel. With the columns [1, 2] and [2, 4], two of the first cancel one of the second, so [2, −1] is unseen.

How big is the blind spot? Count directions: **what goes in = what comes out + what gets lost**. What comes out is the rank. If a viewer is 5 numbers and the rank is 3, then 2 directions are lost. A score that turns 5 numbers into 1 loses at least 4.

## All the answers at once {#full-unseen}
<!-- locator: Full text -->

Suppose [3, 1] is one taste that fits the scores on file, and the matrix never notices [1, −2]. Then [4, −1] fits too, and [2, 3], and [1, 5]. Any two answers differ by something in the null space, so this way you get all of them:

**all the answers = one answer + the null space**

That explains why two ratings can leave one answer or endlessly many. If only [0, 0] is unseen, there’s one answer at most. If a whole direction is unseen, one answer brings endlessly many others with it.

It’s also a question worth asking of any number that sums something up. An average doesn’t notice when one person gains what another one loses. A total price doesn’t notice when two items trade prices. Before you trust a score, ask: **which change would it never notice?** And would you want to know about that change?

More scores only help if they aren’t mixes of the old ones. The sum of two blind scores is blind to the same things.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Basis and dimension](https://textbooks.math.gatech.edu/ila/dimension.html) and [the rank theorem](https://textbooks.math.gatech.edu/ila/rank-thm.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can move.
