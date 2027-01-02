---
slug: where-repeated-steps-settle
title: Steady states
objectives:
- Work out next month from this month’s shares
- Find the split that no longer changes
- Tell when a system never settles
concepts:
- steady-state
exercises:
- key: back-to-many-steps
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 0.125
    reply: ½ × ½ × ½ is an eighth.
    slips:
    - t: 1.5
      note: Multiply the three halves. Don’t add them.
    - t: 0.25
      note: That’s after two steps.
  format: steps
  prompt: An eigenvector has the eigenvalue 0.5. After 3 steps, what has it been multiplied by?
  reference_answer: ½ × ½ × ½ is an eighth.
  difficulty: 2
- key: back-to-many-steps-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 32
    reply: 2 × 2 × 2 × 2 × 2.
    slips:
    - t: 10
      note: Multiply the five twos. Don’t add them.
    - t: 16
      note: That’s after four steps.
  format: steps
  prompt: An eigenvector has the eigenvalue 2. After 5 steps, what has it been multiplied by?
  reference_answer: 2 × 2 × 2 × 2 × 2.
  difficulty: 2
  case_of: back-to-many-steps
- key: back-to-many-steps-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: -1
    reply: Seven flips. An odd number of them leaves it flipped.
    slips:
    - t: 1
      note: That’s for an even number of flips.
    - t: -7
      note: Multiply. Don’t add.
  format: steps
  prompt: An eigenvector has the eigenvalue −1. After 7 steps, what has it been multiplied by?
  reference_answer: Seven flips. An odd number of them leaves it flipped.
  difficulty: 2
  case_of: back-to-many-steps
- key: back-to-three-moves
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Read a product from the right.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '`P @ D @ inv(P)`'
    wrong:
    - t: '`inv(P) @ D @ P`'
      note: This goes the wrong way first.
    - t: '`D @ P @ inv(P)`'
      note: '`P @ inv(P)` does nothing, so only D is left.'
    reply: Onto the new axes, stretch, and back.
  format: steps
  prompt: P holds the eigenvectors of A, and D the eigenvalues. Which product is A?
  reference_answer: Onto the new axes, stretch, and back.
  difficulty: 2
- key: back-to-three-moves-2
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Read a product from the right.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '`inv(P)`'
    wrong:
    - t: '`P`'
      note: It stands on the left, so it comes last.
    - t: '`D`'
      note: It stretches along the new axes, and nobody is on them yet.
    reply: Old numbers have to go onto the new axes before D can stretch them.
  format: steps
  prompt: A is `P @ D @ inv(P)`. Which move happens first?
  reference_answer: Old numbers have to go onto the new axes before D can stretch them.
  difficulty: 2
  case_of: back-to-three-moves
- key: back-to-three-moves-3
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Read a product from the right.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '`D @ D`'
    wrong:
    - t: '`D`'
      note: Two steps stretch twice.
    - t: '`D @ P @ D`'
      note: The P meets an `inv(P)`, and they cancel.
    reply: The way back and the way there cancel in the middle.
  format: steps
  prompt: A is `P @ D @ inv(P)`. In A @ A, what’s left between the first P and the last `inv(P)`?
  reference_answer: The way back and the way there cancel in the middle.
  difficulty: 2
  case_of: back-to-three-moves
- key: back-to-the-line
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[3, 1], [1, 3]])
  solved:
  - Send each arrow through.
  - Compare it with where it started.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[1, 1]'
    wrong:
    - t: '[1, −1]'
      note: It lands on [2, −2], so its factor is 2.
    - t: '[1, 0]'
      note: It lands on [3, 1], so it turns.
    reply: It lands on [4, 4].
  format: steps
  prompt: Which arrow does A stretch by 4?
  reference_answer: It lands on [4, 4].
  difficulty: 2
- key: back-to-the-line-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[3, 1], [1, 3]])
  solved:
  - Send each arrow through.
  - Compare it with where it started.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[2, −2]'
    wrong:
    - t: '[2, 2]'
      note: It lands on [8, 8], so its factor is 4.
    - t: '[0, 2]'
      note: It lands on [2, 6], so it turns.
    reply: It lands on [4, −4].
  format: steps
  prompt: Which arrow does A stretch by 2?
  reference_answer: It lands on [4, −4].
  difficulty: 2
  case_of: back-to-the-line
- key: back-to-the-line-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[3, 1], [1, 3]])
  solved:
  - Send each arrow through.
  - Compare it with where it started.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[1, 2]'
    wrong:
    - t: '[3, 3]'
      note: 'It lands on [12, 12]: 4 times itself.'
    - t: '[−1, 1]'
      note: 'It lands on [−2, 2]: twice itself.'
    reply: It lands on [5, 7], which is another direction.
  format: steps
  prompt: Which of these arrows does A turn?
  reference_answer: It lands on [5, 7], which is another direction.
  difficulty: 2
  case_of: back-to-the-line
- key: one-month-on
  concept: steady-state
  kind: check
  dimension: application
  confidence: true
  solved:
  - Who stays, and who comes over?
  - Each column says what happens to one group.
  - 'Then ask: did the split change?'
  parts:
  - kind: number
    ask: How many are at Mill after one month?
    right: 100
    reply: 80 stay and 20 come over.
    slips:
    - t: 80
      note: Those are the ones who stay. Some come over from Oak.
  - kind: number
    ask: And at Oak?
    right: 200
    reply: 180 stay and 20 come over. Together it’s still 300.
    slips:
    - t: 180
      note: Those are the ones who stay. Some come over from Mill.
  - kind: choice
    ask: What have you found?
    right:
    - A split that no longer changes
    wrong:
    - t: A split where nobody moves
      note: People still move. They just trade places evenly.
    - t: Nothing special
      note: It’s the same before and after.
    reply: As many leave Mill as come back.
  format: steps
  prompt: 'Every month, 20% of the people at Mill move to Oak, and 10% of the people at Oak move to Mill. Right
    now it’s [100, 200]: 100 at Mill, 200 at Oak.'
  reference_answer: After one month it’s [100, 200]. Nothing changed, so it’s a steady state.
  difficulty: 2
- key: one-month-on-2
  concept: steady-state
  kind: check
  dimension: application
  confidence: true
  solved:
  - Who stays, and who comes over?
  - Each column says what happens to one group.
  - 'Then ask: did the split change?'
  parts:
  - kind: number
    ask: How many are at Mill after one month?
    right: 26
    reply: 20 stay and 6 come over.
    slips:
    - t: 20
      note: Those are the ones who stay. Some come over from Oak.
  - kind: number
    ask: And at Oak?
    right: 74
    reply: 54 stay and 20 come over. Together it’s still 100.
    slips:
    - t: 54
      note: Those are the ones who stay. Some come over from Mill.
  - kind: choice
    ask: What have you found?
    right:
    - A split that still changes
    wrong:
    - t: A split that no longer changes
      note: It went from [40, 60] to [26, 74].
    - t: A split that will empty one side
      note: Some always come back, so neither side runs empty.
    reply: 20 leave Mill and 6 come over, so it isn’t even yet.
  format: steps
  prompt: 'Every month, 50% of the people at Mill move to Oak, and 10% of the people at Oak move to Mill. Right
    now it’s [40, 60]: 40 at Mill, 60 at Oak.'
  reference_answer: After one month it’s [26, 74].
  difficulty: 2
  case_of: one-month-on
- key: one-month-on-3
  concept: steady-state
  kind: check
  dimension: application
  confidence: true
  solved:
  - Who stays, and who comes over?
  - Each column says what happens to one group.
  - 'Then ask: did the split change?'
  parts:
  - kind: number
    ask: How many are at the gym after one week?
    right: 40
    reply: 28 stay and 12 come over.
    slips:
    - t: 28
      note: Those are the ones who stay. Some come over from the pool.
  - kind: number
    ask: And at the pool?
    right: 60
    reply: 48 stay and 12 come over. Together it’s still 100.
    slips:
    - t: 48
      note: Those are the ones who stay. Some come over from the gym.
  - kind: choice
    ask: What have you found?
    right:
    - A split that no longer changes
    wrong:
    - t: A split where nobody moves
      note: People still move. They just trade places evenly.
    - t: Nothing special
      note: It’s the same before and after.
    reply: As many leave the gym as come back.
  format: steps
  prompt: 'Every week, 30% of the people at the gym move to the pool, and 20% of the people at the pool move to
    the gym. Right now it’s [40, 60]: 40 at the gym, 60 at the pool.'
  reference_answer: After one week it’s [40, 60]. Nothing changed, so it’s a steady state.
  difficulty: 2
  case_of: one-month-on
- key: one-month-on-4
  concept: steady-state
  kind: check
  dimension: application
  confidence: true
  solved:
  - Who stays, and who comes over?
  - Each column says what happens to one group.
  - 'Then ask: did the split change?'
  parts:
  - kind: number
    ask: How many are at the gym after one week?
    right: 65
    reply: 45 stay and 20 come over.
    slips:
    - t: 45
      note: Those are the ones who stay. Some come over from the pool.
  - kind: number
    ask: And at the pool?
    right: 35
    reply: 30 stay and 5 come over. Together it’s still 100.
    slips:
    - t: 30
      note: Those are the ones who stay. Some come over from the gym.
  - kind: choice
    ask: What have you found?
    right:
    - A split that still changes
    wrong:
    - t: A split that no longer changes
      note: It went from [50, 50] to [65, 35].
    - t: A split that will empty one side
      note: Some always come back, so neither side runs empty.
    reply: 5 leave the gym and 20 come over, so it isn’t even yet.
  format: steps
  prompt: 'Every week, 10% of the people at the gym move to the pool, and 40% of the people at the pool move to
    the gym. Right now it’s [50, 50]: 50 at the gym, 50 at the pool.'
  reference_answer: After one week it’s [65, 35].
  difficulty: 2
  case_of: one-month-on
- key: find-the-balance
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - At that split, as many leave one place as leave the other.
  - 30% of the one has to be 10% of the other.
  - So how many times larger does the second group have to be?
  parts:
  - kind: number
    ask: How many times as many people have to be at Leaf as at Bean?
    right: 3
    reply: 10% of 3 times as many is 30% of the others.
    slips:
    - t: 0.3333
      note: It’s the other way around. The place that people leave more easily has to be the smaller one.
  - kind: number
    ask: So how many are at Bean?
    right: 100
    reply: 400 people in 4 equal parts, and one part is at Bean.
    slips:
    - t: 300
      note: That’s Leaf.
  - kind: number
    ask: How many move from Bean to Leaf each week then?
    right: 30
    reply: '30% of 100. And 10% of 300 come back: just as many.'
    slips:
    - t: 0
      note: Nothing changes in the split, and still people move.
  format: steps
  prompt: Every week, 30% of the people at Bean move to Leaf, and 10% of the people at Leaf move to Bean. There
    are 400 people in all. At which split does nothing change any more?
  reference_answer: '[100, 300]: 30 go one way and 30 the other.'
  difficulty: 2
- key: find-the-balance-2
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - At that split, as many leave one place as leave the other.
  - 20% of the one has to be 5% of the other.
  - So how many times larger does the second group have to be?
  parts:
  - kind: number
    ask: How many times as many people have to be at the train as at the bus?
    right: 4
    reply: 5% of 4 times as many is 20% of the others.
    slips:
    - t: 0.25
      note: It’s the other way around. The place that people leave more easily has to be the smaller one.
  - kind: number
    ask: So how many are at the bus?
    right: 200
    reply: 1000 people in 5 equal parts, and one part is at the bus.
    slips:
    - t: 800
      note: That’s the train.
  - kind: number
    ask: How many move from the bus to the train each month then?
    right: 40
    reply: '20% of 200. And 5% of 800 come back: just as many.'
    slips:
    - t: 0
      note: Nothing changes in the split, and still people move.
  format: steps
  prompt: Every month, 20% of the people at the bus move to the train, and 5% of the people at the train move to
    the bus. There are 1000 people in all. At which split does nothing change any more?
  reference_answer: '[200, 800]: 40 go one way and 40 the other.'
  difficulty: 2
  case_of: find-the-balance
- key: find-the-balance-3
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - At that split, as many leave one place as leave the other.
  - 10% of the one has to be 5% of the other.
  - So how many times larger does the second group have to be?
  parts:
  - kind: number
    ask: How many times as many people have to be at PC as at Mac?
    right: 2
    reply: 5% of 2 times as many is 10% of the others.
    slips:
    - t: 0.5
      note: It’s the other way around. The place that people leave more easily has to be the smaller one.
  - kind: number
    ask: So how many are at Mac?
    right: 100
    reply: 300 people in 3 equal parts, and one part is at Mac.
    slips:
    - t: 200
      note: That’s PC.
  - kind: number
    ask: How many move from Mac to PC each year then?
    right: 10
    reply: '10% of 100. And 5% of 200 come back: just as many.'
    slips:
    - t: 0
      note: Nothing changes in the split, and still people move.
  format: steps
  prompt: Every year, 10% of the people at Mac move to PC, and 5% of the people at PC move to Mac. There are 300
    people in all. At which split does nothing change any more?
  reference_answer: '[100, 200]: 10 go one way and 10 the other.'
  difficulty: 2
  case_of: find-the-balance
- key: settling-claims
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - Think of two shelves and people walking between them.
  - Try a start with everyone on one side.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The split stands still, the people don’t.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What’s really the same?
    right:
    - As many come as go
    wrong:
    - t: The same people stay in place
      note: Nobody checks who. Only how many.
    - t: Nobody wants to move
      note: They move every month.
    reply: Like a full bathtub with the tap on and the drain open.
  format: steps
  prompt: '**Claim:** at a steady state, nobody moves any more.'
  reference_answer: A steady state is a balance, not a standstill.
  difficulty: 2
- key: settling-claims-2
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - Think of two shelves and people walking between them.
  - Try a start with everyone on one side.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Each column hands out one whole group.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What does a column that adds up to 0.9 mean?
    right:
    - 10% of that group leave for good
    wrong:
    - t: The table was typed as rows
      note: It may be, but a column of 0.9 on its own says that people are missing.
    - t: That group grows
      note: Then it would add up to more than 1.
    reply: Each month a tenth of them is on neither shelf.
  format: steps
  prompt: '**Claim:** if every column of shares adds up to 1, nobody gets lost.'
  reference_answer: Shares of one group add up to the whole group, so the total stays.
  difficulty: 2
  case_of: settling-claims
- key: settling-claims-3
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - Think of two shelves and people walking between them.
  - Try a start with everyone on one side.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: One way of moving never comes to rest.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which one?
    right:
    - Everyone switches sides, every month
    wrong:
    - t: Half of each group switches
      note: That settles after a single month.
    - t: 10% switch each way
      note: Slowly, but it settles at half and half.
    reply: '[12, 0], [0, 12], [12, 0]… It has the eigenvalue −1, and that part never dies out.'
  format: steps
  prompt: '**Claim:** shares like these always settle, whatever they are.'
  reference_answer: It settles if every other eigenvalue is smaller than 1, sign ignored.
  difficulty: 2
  case_of: settling-claims
- key: settling-claims-4
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - Think of two shelves and people walking between them.
  - Try a start with everyone on one side.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: It’s one with a very ordinary eigenvalue.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which eigenvalue?
    right:
    - '1'
    wrong:
    - t: '0'
      note: Then everybody would be gone after a step.
    - t: '2'
      note: Then there would be twice as many people.
    reply: One more step leaves it as it is.
  format: steps
  prompt: '**Claim:** a steady state is an eigenvector.'
  reference_answer: A @ v = v is A @ v = k v with k = 1.
  difficulty: 2
  case_of: settling-claims
- key: settle-in-code
  concept: steady-state
  kind: check
  dimension: application
  code:
  - 'now = np.array([12, 0])           # action, romance'
  - move = np.array([[0.5, 0.5], [0.25, 0.75]])
  - next_month = move @ now
  - 'print(next_month, next_month.sum())   # [6. 3.] 9.0'
  solved:
  - What does each column stand for?
  - Run one step by hand.
  - Do the numbers still add up to the total?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The start is right, and line 3 is one step. Add up each column of `move`.
    reply: The columns add up to 0.75 and 1.25. The groups went in as rows.
  - kind: fix
    ask: Fix it.
    text: move = np.array([[0.5, 0.5], [0.25, 0.75]]){{.T}}
    tiles:
    - t: ' / 0.75'
      note: Then the first column adds up to 1, but the second to 1.67.
    - t: ' * 2'
      note: Then the columns add up to 1.5 and 2.5.
    reply: Now each column adds up to 1, and [6, 6] comes out.
    typed:
    - move = np.array([[0.5, 0.25], [0.5, 0.75]])
    - move = np.column_stack([[0.5, 0.5], [0.25, 0.75]])
    - move = np.transpose([[0.5, 0.5], [0.25, 0.75]])
    slips:
    - t: move = np.array([[0.25, 0.75], [0.5, 0.5]])
      note: The rows changed places. The columns still don’t add up to 1.
  - kind: choice
    ask: Why did 3 people vanish?
    right:
    - The shares were typed as rows
    wrong:
    - t: The numbers grow until they don’t fit
      note: 'Nothing grows here: shares only get handed around.'
    - t: Length 1 isn’t the same as adding up to 1
      note: No arrow is made 1 long here. This is just one step.
    - t: It picks an arrow by its place
      note: It doesn’t pick an arrow here. It runs one step.
    reply: Read down, the first column says 50% stay and 25% switch. That’s only 75%.
  format: steps
  prompt: Half of the action fans switch each month, and a quarter of the romance fans. There are 12 viewers. After
    one month, only 9 are left.
  reference_answer: Each column holds the shares of one group, and they add up to 1.
  difficulty: 2
- key: settle-in-code-2
  concept: steady-state
  kind: check
  dimension: application
  code:
  - move = np.array([[0.5, 0.25], [0.5, 0.75]])
  - vals, vecs = np.linalg.eig(move)
  - steady = vecs[:, np.argmax(vals)]
  - share = np.abs(steady)
  - 'print(share, share.sum())         # [0.447 0.894] 1.342'
  solved:
  - What does each column stand for?
  - Run one step by hand.
  - Do the numbers still add up to the total?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: 'Line 3 finds the arrow with the factor 1, and its direction is right: one to two. Which line makes shares
      out of it?'
    reply: Line 4 only drops the signs.
  - kind: fix
    ask: Fix it.
    text: share = steady / {{steady.sum()}}
    tiles:
    - t: '2'
      note: That’s right for no matrix in particular.
    - t: np.linalg.norm(steady)
      note: That makes its length 1, and it was already.
    reply: '[1/3, 2/3]. The sign cancels too, if there was one.'
    typed:
    - share = np.abs(steady) / np.abs(steady).sum()
    - share = steady / np.sum(steady)
    - share = steady / sum(steady)
    slips:
    - t: share = steady / steady.max()
      note: That makes one of the numbers 1. The two still don’t add up to 1.
    - t: share = np.abs(steady) / 2
      note: That’s right for no matrix in particular.
  - kind: choice
    ask: Why doesn’t it add up to 1?
    right:
    - Length 1 isn’t the same as adding up to 1
    wrong:
    - t: The numbers grow until they don’t fit
      note: 'Nothing grows here: shares only get handed around.'
    - t: The shares were typed as rows
      note: Each column holds the shares of one group here.
    - t: It picks an arrow by its place
      note: It looks for the factor 1 here.
    reply: '`eig` hands back arrows of length 1. The direction is right, and the size isn’t what you need.'
  format: steps
  prompt: '`share` should be the steady split as parts of the whole. It should add up to 1, and it doesn’t.'
  reference_answer: Divide by the sum to get shares, or by the sum and times the total to get people.
  difficulty: 2
  case_of: settle-in-code
- key: settle-in-code-3
  concept: steady-state
  kind: check
  dimension: application
  code:
  - move = np.array([[0.5, 0.25], [0.5, 0.75]])
  - many = np.linalg.matrix_power(move, 50)
  - 'print(many @ [12, 0])             # [4. 8.]'
  - 'print(many @ [0, 12])             # [4. 8.]'
  solved:
  - What does each column stand for?
  - Run one step by hand.
  - Do the numbers still add up to the total?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Why do both end on [4, 8]?
    right:
    - They only differ by a part that died out
    wrong:
    - t: They had the same start
      note: One started all action, the other all romance.
    - t: 50 is a multiple of both shares
      note: 49 months give the same result.
    reply: The difference, [12, −12], shrinks to a quarter each month.
  format: steps
  prompt: The program runs 50 months from two very different starts.
  reference_answer: The other eigenvalue is 0.25. After 50 months, nothing of that part is left.
  difficulty: 2
  case_of: settle-in-code
- key: steady-recall-1
  concept: steady-state
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Steady:
    - 400 and 800, then 400 and 800. 200 switched each way
    Not steady:
    - 400 and 800, then 800 and 400
    - 400 and 800, then 200 and 400
  replies:
  - piece: 400 and 800, then 200 and 400
    note: The mix is the same, but half the people are gone.
  format: sort
  prompt: Two groups of viewers, this month and next month. Which one is in a steady state?
  reference_answer: Only the split has to stay the same. People may still move, if as many come as go.
  difficulty: 2
- key: steady-recall-2
  concept: steady-state
  kind: end_check
  stage: recall
  dimension: application
  answer: 0.1
  tolerance: 0.001
  format: numeric
  prompt: Each month, 0.7 of a group stay and 0.2 go to group B. The rest go to group C. Nobody leaves the app.
    What’s the share for C?
  reference_answer: 'The shares of one group add up to 1, because everyone ends up somewhere: 1 − 0.7 − 0.2 = 0.1.'
  difficulty: 2
- key: steady-apply-1
  concept: steady-state
  kind: end_check
  stage: apply
  dimension: application
  answer: 10
  tolerance: 0
  format: numeric
  prompt: Each day 40% of the bikes at the station end up in the park, and 10% of the bikes in the park end up at
    the station. There are 50 bikes. How many are at the **station** in the steady state?
  reference_answer: 'The park needs 4 times as many: 40% of 10 is 4, and 10% of 40 is 4.'
  difficulty: 3
- key: steady-distinguish-1
  concept: steady-state
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Steady:
    - A tub with the tap on and the drain open, level unchanged
    - A library that lends 50 books a day and gets 50 back
    Not steady:
    - A savings account that earns interest
    - A tub with the drain open and the tap off
  replies:
  - piece: A library that lends 50 books a day and gets 50 back
    note: Books move all day, and the number on the shelves stays.
  format: sort
  prompt: Is it a steady state? Something always moves.
  reference_answer: What counts is whether the total in each place stays the same.
  difficulty: 2
- key: steady-transfer-1
  concept: steady-state
  kind: end_check
  stage: transfer
  dimension: application
  answer: 9
  tolerance: 0
  format: numeric
  prompt: In a town, 10% of the healthy catch a cold each week, and 90% of the sick get well. In the steady state,
    how many healthy people are there for each sick one?
  reference_answer: 10% of the healthy has to equal 90% of the sick. So there are 9 times as many healthy people.
  difficulty: 3
---
## Does it ever settle? {#settle}
<!-- locator: Idea 1 -->
<!-- concept: steady-state -->
<!-- short -->

CineMatch has 1,200 viewers. Each month, half of the action fans switch to romance, and a quarter of the romance fans switch to action.

In January, everyone is an action fan.

<!-- figure: 1 -->

### Let the months pass
Numbers are in hundreds, so [12, 0] is everyone on the action shelf.

<!-- figure: 2 -->

### Find the split that stays
This time, just one month runs. Look for a start that lands on itself.

<!-- figure: 3 -->

<!-- figure: 4 -->

<!-- task: one-month-on -->

<!-- task: find-the-balance -->

<!-- task: settling-claims -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: repeated-matrix-steps -->
<!-- short -->

<!-- task: back-to-many-steps -->

<!-- task: back-to-three-moves -->

<!-- task: back-to-the-line -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: steady-state -->
<!-- short -->

<!-- task: settle-in-code -->

### Tell a friend
A steady state is a full bathtub with the tap on and the drain open. Water moves all the time, and the level stands still.

Next puzzle: a tiny part of a mix grows by half each week, and the huge rest shrinks. **Who wins**, and how soon?

## Does it ever settle? {#full-settle}
<!-- locator: Full text -->

1,200 viewers, two shelves. Each month half of the action fans switch, and a quarter of the romance fans do. Write the shares into a matrix, one **column** for each group: [0.5, 0.5] and [0.25, 0.75]. Each column adds up to 1, because nobody gets lost.

Starting from [1200, 0], the months go [600, 600], [450, 750], and soon it’s as good as [400, 800]. Start from [0, 1200], and you end up in the same place.

A split that one more step leaves alone is a **steady state**. It’s an eigenvector with the eigenvalue 1. To find it by hand, ask for a balance: as many leave as arrive. Half of the one group has to equal a quarter of the other, so the other has to be twice as large.

People still move. Think of a bathtub with the tap on and the drain open: the water is always new, and the level stands still.

Not everything settles. If everyone switches sides each month, it swings forever. That matrix has the eigenvalue −1, and its part never dies out.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Stochastic matrices](https://textbooks.math.gatech.edu/ila/stochastic-matrices.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, with the story of how Google ranked pages.
