---
slug: which-part-wins
title: The dominant eigenvector
objectives:
- Say where a start points after many steps
- Tell from two eigenvalues how fast that happens
- Find the dominant eigenvector in code
concepts:
- strongest-direction
exercises:
- key: back-to-the-balance
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - As many go one way as the other.
  - How many leave Mill each night?
  parts:
  - kind: number
    ask: Bikes at Oak?
    right: 20
    reply: Just as many leave Oak as leave Mill.
    slips:
    - t: 15
      note: '15 is half of Mill. Ask how many leave Mill: 10. That has to be half of Oak.'
    - t: 30
      note: Then 10 would go one way and 15 the other.
  format: steps
  prompt: Each night, a third of the bikes at Mill end up at Oak, and half of the bikes at Oak end up at Mill. The
    numbers no longer change, and Mill has 30. How many bikes are at Oak?
  reference_answer: 'Oak has 20 bikes: as many go one way as the other.'
  difficulty: 2
- key: back-to-the-balance-2
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - As many go one way as the other.
  - How many leave Mill each night?
  parts:
  - kind: number
    ask: Bikes at Oak?
    right: 20
    reply: Just as many leave Oak as leave Mill.
    slips:
    - t: 40
      note: Then 10 would go one way and 20 the other.
    - t: 80
      note: Oak loses them faster, so it has to have fewer.
  format: steps
  prompt: Each night, a quarter of the bikes at Mill end up at Oak, and half of the bikes at Oak end up at Mill.
    The numbers no longer change, and Mill has 40. How many bikes are at Oak?
  reference_answer: 'Oak has 20 bikes: as many go one way as the other.'
  difficulty: 2
  case_of: back-to-the-balance
- key: back-to-the-balance-3
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - As many go one way as the other.
  - How many leave Mill each night?
  parts:
  - kind: number
    ask: Bikes at Oak?
    right: 10
    reply: Just as many leave Oak as leave Mill.
    slips:
    - t: 50
      note: Then 5 would go one way and 25 the other.
    - t: 5
      note: That’s how many ride each night. It’s half of Oak.
  format: steps
  prompt: Each night, a tenth of the bikes at Mill end up at Oak, and half of the bikes at Oak end up at Mill. The
    numbers no longer change, and Mill has 50. How many bikes are at Oak?
  reference_answer: 'Oak has 10 bikes: as many go one way as the other.'
  difficulty: 2
  case_of: back-to-the-balance
- key: back-to-four-steps
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 81
    reply: 3 × 3 × 3 × 3.
    slips:
    - t: 12
      note: Multiply the four threes. Don’t add them.
    - t: 27
      note: That’s after three steps.
  format: steps
  prompt: An eigenvector has the eigenvalue 3. After 4 steps, what has it been multiplied by?
  reference_answer: 3 × 3 × 3 × 3.
  difficulty: 2
- key: back-to-four-steps-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 0.25
    reply: Two flips cancel, and half of a half is a quarter.
    slips:
    - t: -0.25
      note: An even number of flips brings it back.
    - t: -1
      note: Multiply the two halves. Don’t add them.
  format: steps
  prompt: An eigenvector has the eigenvalue −0.5. After 2 steps, what has it been multiplied by?
  reference_answer: Two flips cancel, and half of a half is a quarter.
  difficulty: 2
  case_of: back-to-four-steps
- key: back-to-four-steps-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Each step multiplies once more.
  parts:
  - kind: number
    ask: By what?
    right: 1000
    reply: 10 × 10 × 10.
    slips:
    - t: 30
      note: Multiply the three tens. Don’t add them.
  format: steps
  prompt: An eigenvector has the eigenvalue 10. After 3 steps, what has it been multiplied by?
  reference_answer: 10 × 10 × 10.
  difficulty: 2
  case_of: back-to-four-steps
- key: back-to-the-smaller-one
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[3, 1], [2, 2]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: 1
    reply: 4 + 1 = 3 + 2, and 4 × 1 = 3 × 2 − 1 × 2.
    slips:
    - t: 5
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 4. What’s the other one?
  reference_answer: 4 + 1 = 3 + 2, and 4 × 1 = 3 × 2 − 1 × 2.
  difficulty: 2
- key: back-to-the-smaller-one-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[2, 5], [1, 6]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: 1
    reply: 7 + 1 = 2 + 6, and 7 × 1 = 2 × 6 − 5 × 1.
    slips:
    - t: 8
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 7. What’s the other one?
  reference_answer: 7 + 1 = 2 + 6, and 7 × 1 = 2 × 6 − 5 × 1.
  difficulty: 2
  case_of: back-to-the-smaller-one
- key: back-to-the-smaller-one-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - A = np.array([[1, 2], [2, 1]])
  solved:
  - The two add up to the diagonal.
  - 'Check: they multiply to the determinant.'
  parts:
  - kind: number
    ask: The other one?
    right: -1
    reply: 3 − 1 = 1 + 1, and 3 × −1 = 1 × 1 − 2 × 2.
    slips:
    - t: 2
      note: That’s what the two add up to.
  format: steps
  prompt: One eigenvalue of A is 3. What’s the other one?
  reference_answer: 3 − 1 = 1 + 1, and 3 × −1 = 1 × 1 − 2 × 2.
  difficulty: 2
  case_of: back-to-the-smaller-one
- key: how-fast
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - Each step multiplies what’s left over by that eigenvalue.
  - Work it out step by step.
  parts:
  - kind: number
    ask: How far off is it after 3 months?
    right: 10
    reply: 80, 40, 20, 10.
    slips:
    - t: 40
      note: That’s after one.
    - t: 120
      note: Each step multiplies again. The steps don’t add up.
  - kind: choice
    ask: Another split has 0.9 there instead. What’s different?
    right:
    - It takes much longer to settle
    wrong:
    - t: It settles faster
      note: 0.9 is closer to 1, so more is left over each time.
    - t: It never settles
      note: Below 1 always dies out. It only takes longer.
    reply: Only a tenth of the gap closes each time.
  format: steps
  prompt: A split settles. The part that has to die out has the eigenvalue 0.5, and right now it’s off by 80 people.
    How long does it take?
  reference_answer: After 3 months it’s off by 10. The closer that eigenvalue is to 1, the longer it takes.
  difficulty: 2
  confidence: true
- key: how-fast-2
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - Each step multiplies what’s left over by that eigenvalue.
  - Work it out step by step.
  parts:
  - kind: number
    ask: How far off is it after 2 weeks?
    right: 5
    reply: 500, 50, 5.
    slips:
    - t: 50
      note: That’s after one.
    - t: 100
      note: Each step multiplies again. The steps don’t add up.
  - kind: choice
    ask: Another split has 0.9 there instead. What’s different?
    right:
    - It takes much longer to settle
    wrong:
    - t: It settles faster
      note: 0.9 is closer to 1, so more is left over each time.
    - t: It never settles
      note: Below 1 always dies out. It only takes longer.
    reply: Only a tenth of the gap closes each time.
  format: steps
  prompt: A split settles. The part that has to die out has the eigenvalue 0.1, and right now it’s off by 500 people.
    How long does it take?
  reference_answer: After 2 weeks it’s off by 5. The closer that eigenvalue is to 1, the longer it takes.
  difficulty: 2
  case_of: how-fast
  confidence: true
- key: how-fast-3
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - Each step multiplies what’s left over by that eigenvalue.
  - Work it out step by step.
  parts:
  - kind: number
    ask: How far off is it after 3 days?
    right: 2
    reply: 250, 50, 10, 2.
    slips:
    - t: 50
      note: That’s after one.
    - t: 150
      note: Each step multiplies again. The steps don’t add up.
  - kind: choice
    ask: Another split has 0.9 there instead. What’s different?
    right:
    - It takes much longer to settle
    wrong:
    - t: It settles faster
      note: 0.9 is closer to 1, so more is left over each time.
    - t: It never settles
      note: Below 1 always dies out. It only takes longer.
    reply: Only a tenth of the gap closes each time.
  format: steps
  prompt: A split settles. The part that has to die out has the eigenvalue 0.2, and right now it’s off by 250 people.
    How long does it take?
  reference_answer: After 3 days it’s off by 2. The closer that eigenvalue is to 1, the longer it takes.
  difficulty: 2
  case_of: how-fast
  confidence: true
- key: who-wins
  concept: strongest-direction
  kind: check
  dimension: application
  groups:
    Along u:
    - u × 3, w × 2
    - u × 1, w × 0.4
    - u × −2, w × 1.5
    Along w:
    - u × 0.9, w × 1
    - u × 2, w × −5
  replies:
  - piece: u × 0.9, w × 1
    note: The part along u dies out, and w stays.
  - piece: u × 2, w × −5
    note: The sign flips each time. The size is what wins.
  - piece: u × −2, w × 1.5
    note: 'Ignore the sign: 2 is more than 1.5.'
  format: sort
  prompt: A start is made of u and w. A runs many times. Which way does the result point in the end?
  reference_answer: The largest eigenvalue wins, signs ignored. The other part may even grow, just more slowly.
  difficulty: 2
- key: who-wins-2
  concept: strongest-direction
  kind: check
  dimension: application
  groups:
    Settle:
    - 1 and 0.3
    - 1 and −0.6
    Grow without end:
    - 1.2 and 0.5
    - 3 and 1
    Fade to nothing:
    - 0.8 and 0.1
  replies:
  - piece: 1 and −0.6
    note: It swings back and forth, less each time, and comes to rest.
  - piece: 3 and 1
    note: The part with 3 takes over, and it never stops.
  format: sort
  prompt: The eigenvalues of five systems are given. Do they settle on a split that stays the same?
  reference_answer: Look at the largest one. 1 settles, above 1 grows, below 1 fades.
  difficulty: 2
  case_of: who-wins
- key: who-wins-3
  concept: strongest-direction
  kind: check
  dimension: application
  groups:
    Very good:
    - u × 2, w × 1
    - u × 1, w × 0.5
    Still poor:
    - u × 1.01, w × 1
    - u × 1, w × 0.99
  replies:
  - piece: u × 1, w × 0.99
    note: After 20 steps, 82% of w is still there.
  - piece: u × 2, w × 1
    note: u is a million times as large by then.
  format: sort
  prompt: A runs 20 times on a start with a bit of both parts. How good is the guess “it points along u”?
  reference_answer: What counts is one eigenvalue divided by the other. Close to 1, it takes a long time.
  difficulty: 2
  case_of: who-wins
- key: winner-claims
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - Split the start into eigenvector parts.
  - Multiply each part again and again.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It has to be there at all.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: The eigenvectors are [1, 1] with 3 and [1, −1] with 2. Which start breaks it?
    right:
    - '[2, −2]'
    wrong:
    - t: '[5, −4]'
      note: That’s half of [1, 1] and 4.5 of [1, −1]. The half is enough.
    - t: '[−1, −1]'
      note: That’s all [1, 1], pointing the other way.
    reply: It’s 2 × [1, −1] and nothing of [1, 1]. 0 times anything stays 0.
  format: steps
  prompt: '**Claim:** whatever the start, the part with the largest eigenvalue wins.'
  reference_answer: If the start has none of the winning part, that part never shows up. A random start is almost
    never that unlucky.
  difficulty: 2
- key: winner-claims-2
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - Split the start into eigenvector parts.
  - Multiply each part again and again.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: They grow at the same rate.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What does the arrow do instead?
    right:
    - It swings between two directions
    wrong:
    - t: It stops moving
      note: Both parts triple with every step.
    - t: It turns toward the part with 3
      note: −3 is just as large. The gap between the two never grows.
    reply: One part keeps its sign, and the other flips each time.
  format: steps
  prompt: '**Claim:** with the eigenvalues 3 and −3 and some of both parts in the start, neither part ever wins.'
  reference_answer: The size decides, and 3 and −3 have the same size.
  difficulty: 2
  case_of: winner-claims
- key: winner-claims-3
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - Split the start into eigenvector parts.
  - Multiply each part again and again.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Then the second part hardly falls behind.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair takes longest?
    right:
    - 1 and 0.99
    wrong:
    - t: 1 and 0.1
      note: Nine tenths of the gap are gone after one step.
    - t: 1 and 0.5
      note: Half of the gap is gone after one step.
    reply: Each step closes only a hundredth of the gap.
  format: steps
  prompt: '**Claim:** with 1 as the largest eigenvalue, the closer the second one is to 1, the longer it takes.'
  reference_answer: What counts is the second eigenvalue divided by the first. Close to 1 means slow.
  difficulty: 2
  case_of: winner-claims
- key: find-the-strongest
  concept: strongest-direction
  kind: check
  dimension: application
  code:
  - A = np.array([[2.0, 1.0], [1.0, 2.0]])
  - v = np.array([1.0, 0.0])
  - 'for _ in range(2000):'
  - '    v = A @ v'
  - 'print(v / np.linalg.norm(v))      # [nan nan]'
  solved:
  - Run two or three steps by hand.
  - What happens to the length? And to the direction?
  - Which parts are in the start?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Lines 1 to 3 are right. 3 to the 2,000th has 955 digits. Which line lets the numbers grow?
    reply: Line 4 triples the arrow each time, until it no longer fits.
  - kind: fix
    ask: Fix it.
    text: '    v = A @ v / {{np.linalg.norm(A @ v)}}'
    tiles:
    - t: '2'
      note: It still grows by one and a half each time.
    - t: v
      note: That divides number by number, and one of them is 0.
    reply: The direction is all you want, so bring the length back to 1 after every step.
    typed:
    - '    v = (A @ v) / np.linalg.norm(A @ v)'
    - '    v = A @ v / max(abs(A @ v))'
    - '    v = A @ v / 3'
    - '    v = A @ v / np.linalg.norm(v)'
    slips:
    - t: '    v = A @ v / 4'
      note: Now it shrinks with every step. In the end its length is too small to hold and counts as 0, and you
        can’t divide by that.
  - kind: choice
    ask: Why did it break?
    right:
    - The numbers grow until they don’t fit
    wrong:
    - t: The shares were typed as rows
      note: There are no shares here, and [[2, 1], [1, 2]] is the same either way.
    - t: Length 1 isn’t the same as adding up to 1
      note: Nothing has to add up to 1 here. Only the direction counts.
    - t: It picks an arrow by its place
      note: It never picks from a list. It makes the arrow itself.
    reply: Computers hold numbers up to about 308 digits. After that it’s infinity, and infinity divided by infinity
      is no number.
  format: steps
  prompt: Run A again and again, and the arrow turns toward the strongest direction. This program runs it 2,000
    times and prints `[nan nan]`.
  reference_answer: Only the direction matters, so shorten the arrow after every step.
  difficulty: 2
- key: find-the-strongest-2
  concept: strongest-direction
  kind: check
  dimension: application
  code:
  - A = np.array([[2.0, 1.0], [1.0, 2.0]])
  - 'v = np.array([1.0, -1.0])         # any start will do?'
  - 'for _ in range(50):'
  - '    v = A @ v / np.linalg.norm(A @ v)'
  - 'print(v)                          # [ 0.707 -0.707]'
  solved:
  - Run two or three steps by hand.
  - What happens to the length? And to the direction?
  - Which parts are in the start?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The matrix is right, and each step keeps the length at 1. What does A do to this start?
    reply: '[1, −1] is an eigenvector. A never turns it.'
  - kind: fix
    ask: Fix it.
    text: v = np.array([1.0, {{0.0}}])
    tiles:
    - t: '-1.0'
      note: That’s the start that got stuck.
    reply: '[1, 0] has some of both parts, and the one along [1, 1] takes over.'
    typed:
    - v = np.array([1.0, 0])
    - v = np.array([0.0, 1.0])
    - v = np.array([1.0, 2.0])
    - v = np.array([1.0, 1.0])
    - v = np.random.rand(2)
    slips:
    - t: v = np.array([2.0, -2.0])
      note: Twice as long, and on the same line.
    - t: v = np.array([-1.0, 1.0])
      note: Turned around, and on the same line.
  - kind: choice
    ask: Why did it get stuck?
    right:
    - The start has nothing along [1, 1]
    wrong:
    - t: 50 steps are too few
      note: With almost any other start, 10 are plenty.
    - t: '[1, −1] has the larger factor'
      note: Its factor is 1. The other one is 3.
    reply: The strongest part can only win if it’s there at all.
  format: steps
  prompt: '`v` should end up along the strongest direction, [1, 1]. It never leaves the line of [1, −1].'
  reference_answer: Start with a bit of everything. Programs usually pick a random start.
  difficulty: 2
  case_of: find-the-strongest
- key: find-the-strongest-3
  concept: strongest-direction
  kind: check
  dimension: application
  code:
  - A = np.array([[4.0, 1.0], [2.0, 3.0]])
  - v = np.array([1.0, 0.0])
  - 'for _ in range(50):'
  - '    v = A @ v / np.linalg.norm(A @ v)'
  - 'print(v)                          # [0.707 0.707]'
  - 'print(np.linalg.norm(A @ v))      # 5.0'
  solved:
  - Run two or three steps by hand.
  - What happens to the length? And to the direction?
  - Which parts are in the start?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: What do the two lines tell you?
    right:
    - '[1, 1] is the strongest, times 5'
    wrong:
    - t: Every arrow gets 5 times as long
      note: '[1, −2] gets only twice as long.'
    - t: '[1, 1] is the only eigenvector'
      note: '[1, −2] is one too. It just doesn’t win.'
    reply: '[1, 1] lands on [5, 5]. The other factor, 2, has been left behind.'
  format: steps
  prompt: The program looks for the strongest direction and measures its factor.
  reference_answer: Any start with a bit of [1, 1] in it ends up there.
  difficulty: 2
  case_of: find-the-strongest
- key: strongest-recall-1
  concept: strongest-direction
  kind: end_check
  stage: recall
  dimension: application
  answer: -0.9
  tolerance: 0.001
  format: numeric
  prompt: A matrix has the eigenvalues 0.5, −0.9 and 0.2. The start has some of every part. After many steps, one
    part is much larger than the others. What’s its eigenvalue?
  reference_answer: They all fade, and the one farthest from 0 fades slowest. The minus only makes it swing.
  difficulty: 2
- key: strongest-apply-1
  concept: strongest-direction
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: The eigenvalues are 1 and 0.5. The part that dies out is 64 at the start. How large is it after 4 steps?
  reference_answer: 64, 32, 16, 8, 4.
  difficulty: 2
- key: strongest-distinguish-1
  concept: strongest-direction
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Settles:
    - 1 and 0.9
    - 1 and −0.2
    Swings forever:
    - 1 and −1
    Grows:
    - 1.05 and 0.4
  replies:
  - piece: 1 and −0.2
    note: It swings a little, less each time.
  format: sort
  prompt: The eigenvalues are given. What happens in the long run?
  reference_answer: 1 stays, −1 flips forever, above 1 grows.
  difficulty: 3
- key: strongest-transfer-1
  concept: strongest-direction
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: The second, in spite of its small start
    correct: true
  - text: The first, because it starts 100 times larger
    note: A head start is a fixed factor. The gap in growth multiplies every year.
  - text: They end up equal
    note: The growth differs, so they only meet for a moment.
  format: choice
  prompt: Two savings plans start at 1,000 and at 10 dollars. The first grows by 1% a year, the second by 10%. Which
    is larger in the very long run?
  reference_answer: The larger growth factor wins in the end, however small its start. Only a start of 0 would stay
    behind.
  difficulty: 2
- key: strongest-connect-1
  concept: strongest-direction
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - vals, vecs = np.linalg.eig(A)
  - strongest = np.argmax(vals)
  - print(vecs[:, strongest])
  wrong: 1
  fix: strongest = np.argmax(np.abs(vals))
  decoys:
  - strongest = np.argmin(vals)
  - strongest = np.abs(np.argmax(vals))
  replies:
  - piece: strongest = np.argmin(vals)
    note: That’s right here by luck. With 5 and 1, it would pick the 1.
  - piece: strongest = np.abs(np.argmax(vals))
    note: That takes the minus off the place in the list, not off the eigenvalue.
  format: fix
  prompt: The eigenvalues are 2 and −3. After many steps, the arrows line up with the −3 direction. The program
    names the other one.
  reference_answer: Each step makes that part 3 times as long and turns it around. Size decides, and the sign doesn’t.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: steady-state -->
<!-- short -->

<!-- task: back-to-the-balance -->

<!-- task: back-to-four-steps -->

<!-- task: back-to-the-smaller-one -->

## Which part wins? {#strongest}
<!-- locator: Idea 2 -->
<!-- concept: strongest-direction -->
<!-- short -->

This machine makes [1, 1] half as long again with each run, so its factor is 1.5. It cuts [1, −1] in half.

The start is [4, −2]. That’s 1 × [1, 1] and 3 × [1, −1].

<!-- figure: 1 -->

### Let them race
Each press is one run. Watch which way “lands” is heading.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: who-wins -->

<!-- task: how-fast -->

<!-- task: find-the-strongest -->

## Try to break it {#together}
<!-- locator: Idea 3 -->
<!-- concept: strongest-direction -->
<!-- short -->

<!-- task: winner-claims -->

### Tell a friend
Repeat a step often enough, and only the part with the largest eigenvalue is left. A head start doesn’t help the others.

Next time there are no new ideas: **nobody ever leaves, and the forecast says that the app will be empty in a year**. You find out why.

## Which part wins? {#full-strongest}
<!-- locator: Full text -->

Split the start into eigenvector parts. After many steps, each part has been multiplied by its eigenvalue many times, so the one with the **largest eigenvalue, sign ignored**, drowns out the rest.

- Largest eigenvalue 1: it settles, unless there’s a −1 as well.
- Above 1: it grows without end, along that direction.
- Below 1: everything fades.

The **second largest** tells you how fast. Say the largest is 1. If the second is 0.25, three quarters of what’s left over vanish with every step. If it’s 0.99, you’ll wait a long time.

Programs use this to find the strongest eigenvector of giant matrices. Start with a random arrow, run the matrix, shorten the arrow to length 1, and repeat. Google’s first search engine ranked web pages like that: imagine a reader who keeps clicking on links at random, and ask on which pages they spend their time in the long run. That’s a steady state with billions of shelves.

Two traps. Without the shortening, the numbers grow until they no longer fit. And a start with nothing at all along the strongest direction can never get there, which is why programs pick a random one.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Finding eigenvectors numerically](https://understandinglinearalgebra.org/sec-power-method.html) in Understanding Linear Algebra by David Austin, a free textbook with exercises.
