---
slug: every-poster-in-the-wrong-corner
title: Posters in the wrong corner
objectives:
- Say in one sentence what went wrong on the wall
- Point to the one line of a log that backs you up
- Fix the cause, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: wrong-corner
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - posters  5,000 printed, 0 errors
  - chain    turn @ move
  - middle   hangs off the wall, not in the corner
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every poster.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The turn comes after the move
    wrong:
    - t: The turn goes the wrong way
      note: They do lie the way the shop wants.
    - t: The move is a few squares too short
      note: It’s 6 and 1 either way, only in other directions.
    - t: The posters are too big
      note: Nobody complained about the size.
    reply: So the turn swings the whole trip around.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 3 is the complaint again. Lines 1 and 4 only say that the program ran.
    reply: '`move` stands next to the poster, so it runs first. Then the turn sends [6, 1] to [−1, 6].'
    isLog: true
  - kind: fix
    ask: 'Your fix: turn first, then move.'
    text: chain = {{move @ turn}}
    tiles:
    - t: turn
      note: Then they never leave the middle.
    - t: move @ move @ turn
      note: That moves them twice as far.
    reply: Turn in the middle first, then move to [6, 1].
    typed:
    - chain = move.dot(turn)
    - chain = np.dot(move, turn)
    slips:
    - t: chain = turn @ move
      note: That’s the order that went wrong.
    - t: chain = move
      note: Then they stop lying on their side.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Turned first, they still land on [−1, 6]
    wrong:
    - t: A smaller poster lands on [−1, 6] as well
      note: Your claim expects that. The order is wrong for every size.
    - t: Another shop, which only moves its posters, has no trouble
      note: That shop never turns anything, so it doesn’t test the order.
    reply: Then the order isn’t the cause.
  format: steps
  prompt: 'The shop writes: “Every poster should lie on its side in the corner [6, 1]. They do lie on their side,
    but up at [−1, 6], off the wall!”'
  reference_answer: '`turn @ move` moves first and then swings the trip around. `move @ turn` turns in place and
    then moves.'
  difficulty: 4
- key: wrong-corner-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - wanted   [1, 0] lands on [0, 1], [0, 1] lands on [-1, 0]
  - typed    turn = np.array([[0, 1], [-1, 0]])
  - posters  first corner should be up, is down
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every poster.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The landing spots were typed as rows
    wrong:
    - t: The shop mixed up left and right in its order
      note: '[1, 0] landing on [0, 1] is a turn to the left. They’re right.'
    - t: The turn ran twice
      note: Then the posters would be upside down.
    - t: The posters got mirrored
      note: A mirror flips the writing. This is only a turn.
    reply: NumPy reads rows. The spots belong in the columns.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is the order, and line 3 is the complaint again. Which line shows what the program was told?
    reply: 'Read down its columns: [0, −1] and [1, 0]. That’s a turn to the right.'
    isLog: true
  - kind: fix
    ask: 'Your fix: put the landing spots into the columns.'
    text: turn = np.array([[0, 1], [-1, 0]]){{.T}}
    tiles:
    - t: ' @ move'
      note: That adds a move. The turn still goes right.
    - t: ' * 2'
      note: Twice as big, and still turned right.
    reply: The flip puts the landing spots into the columns.
    typed:
    - turn = np.array([[0, -1], [1, 0]])
    - turn = np.transpose([[0, 1], [-1, 0]])
    - turn = -np.array([[0, 1], [-1, 0]])
    slips:
    - t: turn = np.array([[0, 1], [1, 0]])
      note: That’s a mirror. The writing would be backward.
    - t: turn = np.array([[1, 0], [0, 1]])
      note: That doesn’t turn anything.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the spots in the columns, it still turns right
    wrong:
    - t: The next poster turns to the right as well
      note: Your claim expects that. Nothing has been fixed yet.
    - t: Fewer posters come out tomorrow
      note: The number of posters says nothing about the turn.
    reply: Then something else turns them.
  format: steps
  prompt: 'The shop writes: “We asked for a quarter turn to the left. Every poster is turned to the right!”'
  reference_answer: The landing spots are the columns, and NumPy is typed row by row. Flip the table with `.T`.
  difficulty: 4
  case_of: wrong-corner
- key: nothing-moves
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - move     [[1, 0, 4], [0, 1, 0], [0, 0, 1]]
  - corner   sent as [2, 3, 0], comes out as [2, 3, 0]
  - posters  5,000 printed, 0 errors
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every poster.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The corners were sent with a 0 at the end
    wrong:
    - t: The move is built wrong
      note: Its third column is [4, 0, 1]. That’s 4 to the right.
    - t: The posters did move, but 4 is too small to see
      note: It’s more than the width of a poster.
    - t: The program never ran
      note: It printed 5,000 posters.
    reply: The third column counts 0 times, so nothing is added.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is how it should be. Lines 3 and 4 only say that the program ran.
    reply: It ends with a 0, and out comes the same corner.
    isLog: true
  - kind: fix
    ask: 'Your fix: send the corner so that it can move.'
    text: corner = [2, 3, {{1}}]
    tiles:
    - t: '4'
      note: That moves it by 16.
    - t: '0'
      note: That’s the one that keeps it in place.
    reply: 2 + 4 × 1 = 6, so the corner moves to [6, 3].
    typed:
    - corner = np.array([2, 3, 1])
    - corner = [2, 3] + [1]
    slips:
    - t: corner = [6, 3, 0]
      note: That moves this corner by hand. The next 5,000 stay where they are.
    - t: corner = [2, 3]
      note: 'Then the shapes don’t fit: the machine wants three numbers.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a 1 at the end, it still doesn’t move
    wrong:
    - t: With a 1 at the end, the corner [0, 0] moves as well
      note: It should. Everything moves by the same amount.
    - t: A bigger poster doesn’t move either
      note: It has a 0 at the end as well. Nothing new.
    reply: Then the 0 isn’t the cause.
  format: steps
  prompt: 'The shop writes: “We asked for the posters 4 to the right. They haven’t moved at all.”'
  reference_answer: 'The extra number says how often the move is added: 1 for a corner. With 0, nothing moves.'
  difficulty: 4
- key: nothing-moves-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - nail     [3, 2] lands on [1, 5], should stay
  - posters  5,000 printed, 0 errors
  - chain    back @ turn
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every poster.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The nail never went to the middle
    wrong:
    - t: The turn goes the wrong way
      note: Then the nail would still stay put. It doesn’t.
    - t: The shop put the nail in the wrong place
      note: The shop chose [3, 2]. The program has to follow it.
    - t: The posters are too heavy
      note: It’s a program, not a wall.
    reply: It turns around [0, 0] and then gets moved “back”.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 is the complaint again. Lines 2 and 4 only say that the program ran.
    reply: Only two steps. Nothing moves the nail to the middle before the turn.
    isLog: true
  - kind: fix
    ask: 'Your fix: put in the missing step.'
    text: chain = back @ turn @ {{to_middle}}
    tiles:
    - t: back
      note: That moves it even further from the middle.
    - t: turn
      note: Now it turns twice, still around [0, 0].
    reply: To the middle, turn, and back. The nail stays put.
    typed:
    - chain = back.dot(turn).dot(to_middle)
    slips:
    - t: chain = to_middle @ turn @ back
      note: 'That runs it the wrong way around: `back` stands next to the poster.'
    - t: chain = turn
      note: That turns around [0, 0], so the nail still moves.
    - t: chain = back @ to_middle @ turn
      note: The turn comes first here, so it’s still around [0, 0].
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With all three steps, the nail still moves
    wrong:
    - t: The next poster hangs in the air too
      note: Your claim expects that. Nothing has been fixed yet.
    - t: With all three steps, another corner of the poster moves
      note: It should. Only the nail stays put.
    reply: Then a missing step isn’t the cause.
  format: steps
  prompt: 'The shop writes: “Turn each poster around its own nail, at [3, 2]. The nail should stay put. Now the
    posters hang in the air next to the wall!”'
  reference_answer: A machine turns around [0, 0]. Move the nail there, turn, and move it back.
  difficulty: 4
  case_of: nothing-moves
- key: five-thousand-black-pages
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - machine  columns [0.1, 1] and [0.3, 3]
  - posters  5,000 printed, 0 errors
  - 'det      0.00000000000000005, so not 0: go ahead'
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every poster.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The machine was flat, and the test missed it
    wrong:
    - t: The printer ran out of white after the first poster
      note: Then the first poster would be fine. All 5,000 are black.
    - t: The undo ran in the wrong order
      note: There’s only one machine here.
    - t: The machine flipped the posters
      note: Then the determinant would be well below 0, and it could be undone.
    reply: Its two columns lie on one line. Nothing brings that back.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 shows a flat machine. Which line shows that the program didn’t notice?
    reply: It should be exactly 0. Rounding left a tiny number, and the test let it pass.
    isLog: true
  - kind: fix
    ask: 'Your fix: `can_undo` was `det != 0`. Allow for the rounding.'
    text: can_undo = not {{np.isclose(det, 0)}}
    tiles:
    - t: det == 0
      note: That’s the test that missed it.
    - t: det < 0
      note: It came out a tiny bit above 0, so this lets it through.
    reply: Close to 0 now counts as flat, so the program stops.
    typed:
    - can_undo = abs(det) > 1e-9
    - can_undo = abs(det) > 0.000001
    - can_undo = abs(det) > 1e-6
    - can_undo = not np.isclose(0, det)
    slips:
    - t: can_undo = det != 0
      note: That’s the test that missed it.
    - t: can_undo = det > 0
      note: It came out a tiny bit above 0, and this refuses every mirror.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The columns turn out to be on different lines
    wrong:
    - t: The exact determinant turns out to be 0
      note: That’s just what you claim. It backs you up.
    - t: The next machine works fine
      note: It may not be flat. That doesn’t test this one.
    reply: Then the machine isn’t flat, and something else went wrong.
  format: steps
  prompt: 'The shop writes: “You promised us the originals back. We got 5,000 black pages!”'
  reference_answer: '[0.3, 3] is three times [0.1, 1], so the machine is flat. Test for zero with `np.isclose`,
    and tell the shop that the originals are gone.'
  difficulty: 4
- key: five-thousand-black-pages-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - poster   6 squares before the machine
  - machine  columns [0, 1] and [1, 0]
  - det      -1
  - order    5000 * 6 * -1
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every poster.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The minus only means flipped over
    wrong:
    - t: The posters take no paper
      note: 'The size is in the 1: just as much as before.'
    - t: The determinant was worked out wrong, and it’s 1
      note: 0 × 0 − 1 × 1 = −1. It’s right.
    - t: The machine is flat
      note: Then the determinant would be 0.
    reply: Each poster needs 6 squares, front or back.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 to 3 are all right. Which line uses the minus as an amount?
    reply: It multiplies by −1, as if a flip could give paper back.
    isLog: true
  - kind: fix
    ask: 'Your fix: order by size, whichever side shows.'
    text: paper = 5000 * 6 * {{abs(det)}}
    tiles:
    - t: (det + 1)
      note: That’s 0, so nobody gets any paper.
    - t: det
      note: That’s how the minus got in.
    reply: '`abs` keeps the size and drops the minus: 30,000.'
    typed:
    - paper = abs(5000 * 6 * det)
    - paper = 5000 * abs(6 * det)
    - paper = 30000 * abs(det)
    slips:
    - t: paper = 5000 * 6 * -det
      note: Right for a flipped machine, wrong for the next one that isn’t.
    - t: paper = 5000 * 6 * -1
      note: Still −30,000.
    - t: paper = 5000 * 6
      note: Right for this machine. The next one may be twice as big.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Laid out flat, a flipped poster needs less paper
    wrong:
    - t: The supplier raises the price
      note: Price says nothing about size.
    - t: The next order, for 6,000 posters, says −36,000 squares
      note: 'Your claim expects that: more posters, and the same minus.'
    reply: Then the minus would mean something for the order.
  format: steps
  prompt: 'The paper supplier writes: “Your order says −30,000 squares of paper. What does that mean?”'
  reference_answer: The size of the determinant is the paper. The minus says that you see the back.
  difficulty: 4
  case_of: five-thousand-black-pages
- key: what-counts
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - monday    300 photos, 12 complaints
  - 'photo 7   turned, then cropped: head missing'
  - 'photo 7   cropped, then turned: all there'
  - server    answered in 40 ms
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 shows the trouble, and it could have other causes. Look for the line where only the order changed.
    reply: Same photo, same two steps, other order. The head is back.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Heads go missing in the other order too
    wrong:
    - t: On Tuesday, 15 people complain instead of 12
      note: More trouble doesn’t say where it comes from.
    - t: Photo 8 has no people in it
      note: No head, no test.
    reply: Then the order isn’t the cause.
  format: steps
  prompt: '**Claim:** the photo app turns pictures before it crops them, and that cuts off heads.'
  reference_answer: Same photo, same two steps, other order. The head is back.
  difficulty: 3
- key: what-counts-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - map       41 shops, all in the sea
  - server    answered in 90 ms
  - shop 1    sent as [2, 48], Paris is at [48, 2]
  - map       new colors since May
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: That line would look the same if nothing were swapped.
    reply: The same two numbers, in the other order.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Swapped back, the shops stay in the sea
    wrong:
    - t: A 42nd shop is sent the same way and lands in the sea too
      note: Your claim expects that. It’s the same mistake once more.
    - t: The colors change back
      note: Colors don’t move shops.
    reply: Then the order isn’t the cause.
  format: steps
  prompt: '**Claim:** the map is wrong because the two numbers of each address are swapped.'
  reference_answer: The same two numbers, in the other order.
  difficulty: 3
  case_of: what-counts
- key: wall-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: By hand, three steps take a corner to [2, 0], then [0, 2], then [5, 2]. The program gives [2, 0], [0,
    −2] and [5, −2]. Which step do you fix?
  reference_answer: Step 2 is the first one that differs. Step 3 adds 5 across, as it should, and only passes the
    mistake on.
  difficulty: 2
- key: wall-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  groups:
    Backs it up:
    - '`chain = turn @ move`'
    Says the complaint again:
    - posters hang off the wall
    Noise:
    - 5,000 printed, 0 errors
    - answered in 40 ms
  replies:
  - piece: posters hang off the wall
    note: It shows that something’s wrong, not what.
  format: sort
  prompt: '**Claim:** the posters move first and turn after. Sort the log lines.'
  reference_answer: The chain shows the order. The other line only repeats the complaint.
  difficulty: 2
- key: wall-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Spots typed as rows:
    - It turns right, not left
    Extra number is 0:
    - It never moves
    Turned after moving:
    - It lands far off, turned the right way
  format: sort
  prompt: Which mistake fits which sign?
  reference_answer: Each mistake leaves its own trace. Look at the trace before you touch the code.
  difficulty: 3
- key: wall-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Watch one run, step by step
    correct: true
  - text: Buy better wheels
    note: That’s a fix without a cause.
  - text: Tell it to drive 6 steps, and see if that helps
    note: You’d change something before you know what’s wrong.
  format: choice
  prompt: A robot should drive 5 steps and then turn left. It ends up somewhere else. What’s the best first test?
  reference_answer: The first step that goes wrong is the cause.
  difficulty: 3
- key: wall-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: 'Nothing: every machine keeps [0, 0]'
    correct: true
  - text: The turn works, since the corner landed where it should
    note: A broken turn keeps [0, 0] as well.
  - text: The turn is still broken
    note: It says nothing either way.
  format: choice
  prompt: You fixed a turn and try it on the corner [0, 0]. It lands where it should. What does that tell you?
  reference_answer: Test on a corner like [2, 3], away from the middle and off the axes.
  difficulty: 3
---
## Something’s off on the wall {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

No new ideas here, just a print shop in trouble. The posters should lie on their side in one corner. They turn up in another one.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong.

<!-- task: wrong-corner -->

<!-- task: nothing-moves -->

<!-- task: five-thousand-black-pages -->

<!-- task: what-counts -->

### Case closed
Follow one corner through every step. The first step where it goes wrong is your cause.

The checkpoint comes next: a **drawing app**, and every idea of this unit.

## Follow one corner {#full-incident}
<!-- locator: Full text -->

A program runs without an error, and every picture is in the wrong place. Where do you start?

**Pick one corner and follow it by hand.** [6, 1] was meant to be the end of the trip. After `move`, the middle stands on [6, 1]. After `turn`, it’s on [−1, 6]. So the turn happened after the move, and that’s your claim.

Then look for a line in the log that would be different if you were wrong. “Hangs off the wall” only repeats the complaint. `chain = turn @ move` shows the order.

These are the five ways a picture goes wrong most often:

1. **Rows and columns.** The landing spots are the columns, and NumPy is typed row by row. A turn goes the other way, or a lean lifts the bottom edge instead.
2. **Order.** The machine next to the point runs first.
3. **The extra 1.** It’s missing or 0, so nothing moves.
4. **The middle.** Turning happens around [0, 0], unless you move your point there first and back again.
5. **Zero and minus.** A flat machine can’t be undone, and a rounded 0 hides it. A minus is only the back of the paper.

Test your fix on a corner that is **not** on an axis and whose two numbers differ, such as [2, 3]. With [1, 1], a swapped order often goes unnoticed.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Describing and rendering a scene](https://www.gabrielgambetta.com/computer-graphics-from-scratch/10-describing-and-rendering-a-scene.html) in Computer Graphics from Scratch by Gabriel Gambetta, a free book that places whole scenes with the same steps in the same order.
