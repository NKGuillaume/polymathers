---
slug: nobody-left-in-a-year
title: Eigenvectors at work
objectives:
- Say in one sentence where a forecast goes wrong
- Point to the one line of a log that backs you up
- Fix the cause, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: nobody-left-in-a-year
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - month    M is [[0.5, 0.25], [0.5, 0.75]], columns add up to 1
  - today    1,200 for action, 0 for romance
  - call     year = M ** 12 @ today
  - year     0.3 for action, 0.3 for romance
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every forecast.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - It never ran the month 12 times
    wrong:
    - t: The viewers get bored and leave
      note: Every column adds up to 1, so nobody gets lost.
    - t: The largest eigenvalue is below 1
      note: Columns that add up to 1 always give the eigenvalue 1.
    - t: 12 months are too few
      note: They’re plenty. It’s as good as settled after 5.
    reply: It raised each number in the table to the 12th power.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 4 is the complaint in numbers. Which line shows what the program did?
    reply: '`**` works number by number. 0.5 twelve times is almost 0, and 1,200 of that is 0.3.'
    isLog: true
  - kind: fix
    ask: 'Your fix: run the month 12 times.'
    text: year = {{np.linalg.matrix_power(M, 12)}} @ today
    tiles:
    - t: (M * 12)
      note: That makes every share 12 times as large.
    - t: (M ** 12).round(2)
      note: Rounded, it’s 0 for all but one number.
    reply: Now it’s 400 and 800, and still 1,200 in all.
    typed:
    - year = np.linalg.matrix_power(M, 12).dot(today)
    slips:
    - t: year = M @ today
      note: That’s one month.
    - t: year = M @ today * 12
      note: 'That’s one month, times 12: 14,400 people.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Run by hand, month by month, it’s empty too
    wrong:
    - t: The new total is 1,200
      note: That’s what your claim expects.
    - t: In the first month, 600 viewers switch to romance
      note: They do each month. Nobody is lost by that.
    reply: Then the way it was called isn’t the cause.
  format: steps
  prompt: 'The team writes: “We have 1,200 viewers, and nobody ever leaves. The app says that in a year we’ll have
    none!”'
  reference_answer: '`M ** 12` raises each number on its own. `np.linalg.matrix_power(M, 12)` runs the matrix 12
    times.'
  difficulty: 4
- key: nobody-left-in-a-year-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - server   answered in 40 ms
  - month    nobody joins or leaves, columns add up to 1
  - vals     1 and -1
  - check    settles = vals[0] == 1, so True
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every forecast.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - One part swings forever
    wrong:
    - t: The matrix has no steady state
      note: 'It has one: 600 and 600. This start never gets there.'
    - t: It needs another year
      note: Nothing gets smaller here, however long you wait.
    - t: The audience grows
      note: It’s 1,200 every month.
    reply: Its eigenvalue is −1, and the check never looked at it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line shows a part that never gets smaller?
    reply: Times −1 flips a part every month, and it stays just as large.
    isLog: true
  - kind: fix
    ask: 'Your fix: the other part has to die out.'
    text: settles = vals[0] == 1 and {{abs(vals[1]) < 1}}
    tiles:
    - t: vals[1] < 1
      note: −1 is less than 1, so it still says yes.
    - t: vals[1] != 0
      note: −1 isn’t 0, so it still says yes.
    reply: The size of −1 is 1, so this says no.
    typed:
    - settles = vals[0] == 1 and -1 < vals[1] < 1
    - settles = vals[0] == 1 and np.abs(vals[1]) < 1
    - settles = vals[0] == 1 and 1 > abs(vals[1])
    slips:
    - t: settles = vals[0] == 1 and vals[1] > 0
      note: Right for this one. But −0.2 settles too, and this says no.
    - t: settles = vals[1] == 1
      note: That asks for a second part that stays. It says no, for the wrong reason.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The eigenvalue −1 turns out to be −0.1
    wrong:
    - t: Another start swings as well
      note: Your claim expects that.
    - t: A start at 600 and 600 would stand still
      note: It would. No part swings there.
    reply: Then its part would be gone after a few months.
  format: steps
  prompt: 'The team writes: “The app said that the audience settles. After a year, it still goes 900 and 300, then
    300 and 900, then back!”'
  reference_answer: The eigenvalue 1 alone isn’t enough. Every other eigenvalue has to be smaller than 1, minus
    signs ignored.
  difficulty: 4
  case_of: nobody-left-in-a-year
- key: the-wrong-group
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - server   answered in 40 ms
  - vals     0.25 and 1
  - vecs     [[-0.71, -0.45], [0.71, -0.89]]
  - picked   steady = vecs[1]
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every forecast.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - It took a row, and eigenvectors are columns
    wrong:
    - t: The viewers never settle
      note: '1 and 0.25: one part stays, and the other dies out.'
    - t: It took the wrong eigenvalue
      note: Number 1 in the list is the eigenvalue 1. That’s the right one.
    - t: Some viewers left the app, so a number went below 0
      note: Then the eigenvalue 1 would be missing.
    reply: So it mixed one number from each eigenvector.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 2 and 3 are what NumPy found, and both are right. Which line uses them wrongly?
    reply: '`vecs[1]` is the second row. The second column is what belongs to the eigenvalue 1.'
    isLog: true
  - kind: fix
    ask: 'Your fix: pick the eigenvector that belongs to the eigenvalue 1.'
    text: steady = {{vecs[:, 1]}}
    tiles:
    - t: vecs[:, 0]
      note: That column belongs to 0.25, the part that dies out.
    - t: vecs[0]
      note: Still a row.
    reply: 'That’s [−0.45, −0.89]: one to two. The minus on both only points the arrow the other way.'
    typed:
    - steady = vecs[:, np.argmax(vals)]
    - steady = vecs.T[1]
    - steady = vecs[:, -1]
    - steady = -vecs[:, 1]
    slips:
    - t: steady = abs(vecs[1])
      note: 'No minus any more, and still a row: one number from each eigenvector.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The column changes its mix after one more month
    wrong:
    - t: Both of its numbers have a minus
      note: Turned around, it’s the same line. The mix is the same.
    - t: There are more viewers next year
      note: The mix can stay the same with more of them.
    reply: Then it isn’t the steady one either.
  format: steps
  prompt: 'The team writes: “We asked for the mix of viewers that stays the same every month. The app says [0.71,
    −0.89]. Minus viewers?”'
  reference_answer: '`vecs` holds one eigenvector in each column. `vecs[:, 1]` belongs to `vals[1]`, which is 1.'
  difficulty: 4
- key: the-wrong-group-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - server   answered in 40 ms
  - vals     0.5 and 1.5
  - picked   grows = vecs[:, 0]
  - ads      all on that group
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every forecast.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - It took the first column without looking
    wrong:
    - t: No group grows
      note: 1.5 is above 1, so one does.
    - t: It took a row
      note: '`vecs[:, 0]` is a column. Is it the right one?'
    - t: The ads annoyed people, and that drove them away
      note: The factor was 0.5 before the first ad ran.
    reply: That one belongs to 0.5. The one that grows comes second.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 2 is what NumPy found, and it’s right. Which line picks a group?
    reply: NumPy promises no order. Here the smaller eigenvalue came first.
    isLog: true
  - kind: fix
    ask: 'Your fix: pick the column of the largest eigenvalue.'
    text: grows = vecs[:, {{np.argmax(abs(vals))}}]
    tiles:
    - t: np.argmin(abs(vals))
      note: That’s the place of the smallest one.
    - t: max(abs(vals))
      note: That’s the eigenvalue itself, 1.5. You need its place.
    reply: It looks for the place of the largest one, wherever it stands.
    typed:
    - grows = vecs[:, np.argmax(vals)]
    - grows = vecs[:, np.abs(vals).argmax()]
    - grows = vecs[:, vals.argmax()]
    slips:
    - t: grows = vecs[:, 1]
      note: Right today. Another matrix may come out the other way around.
    - t: grows = vecs[:, -1]
      note: Right today. Another matrix may come out the other way around.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The first column belongs to 1.5 after all
    wrong:
    - t: The group is popular on Mondays
      note: One weekday says nothing about month after month.
    - t: The other group is much smaller than this one today
      note: A small part with the larger factor still wins.
    reply: Then the program picked the right group.
  format: steps
  prompt: 'The team writes: “You told us which group of viewers will take over. We spent our ads on it, and it halves
    every month!”'
  reference_answer: '`eig` hands back the eigenvalues in no special order. Find the largest with `argmax`, and take
    that column.'
  difficulty: 4
  case_of: the-wrong-group
- key: never-quite-right
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - month    M is [[0.6, 0.3], [0.5, 0.8]]
  - check    its columns add up to 1.1 and 1.1
  - total    1,200, then 1,320, then 1,452
  - server   answered in 40 ms
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every forecast.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The shares hand out too many people
    wrong:
    - t: New viewers joined
      note: The team says nobody did.
    - t: The months were counted twice
      note: Then the split would be off. The total would still be 1,200.
    - t: Rounding adds a few people every single month
      note: 120 people in one month aren’t rounding.
    reply: 110% of each group end up somewhere, month after month.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 3 is the complaint in numbers. Which line shows where the extra people come from?
    reply: Everyone goes somewhere once, so each column has to add up to exactly 1.
    isLog: true
  - kind: fix
    ask: 'Your fix: make every column add up to 1. `M.sum(axis=0)` holds the two column sums.'
    text: M = M / {{M.sum(axis=0)}}
    tiles:
    - t: M.sum()
      note: That’s 2.2, all four numbers together. Then each column adds up to 0.5, and half the people vanish.
    - t: '2'
      note: Then each column adds up to 0.55.
    reply: Each column is divided by its own sum, so each one adds up to 1.
    typed:
    - M = M / 1.1
    - M = M / np.sum(M, axis=0)
    slips:
    - t: M = M - 0.1
      note: Then the columns add up to 0.9, and people vanish.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The columns turn out to add up to 1
    wrong:
    - t: Next month it says 1,597
      note: 'Your claim expects that: 10% more each time.'
    - t: Some people switch shelves
      note: Switching never changes the total.
    reply: Then the total couldn’t grow, and the extra people come from somewhere else.
  format: steps
  prompt: 'The team writes: “We have 1,200 viewers. Nobody joined, and the forecast says 1,320 next month and 1,452
    after that!”'
  reference_answer: Each column says where one whole group goes, so it adds up to 1. With 1.1, the largest eigenvalue
    is 1.1, and the total grows by 10% a month.
  difficulty: 4
- key: never-quite-right-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - server   answered in 40 ms
  - vals     1 and 0.98
  - check    settled = months >= 10, so True
  - total    1,200 every month
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every forecast.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The other part fades far too slowly
    wrong:
    - t: It will never settle
      note: 0.98 is below 1, so it will. It takes a few hundred months.
    - t: People leave the app
      note: The total is 1,200 every month.
    - t: It swings back and forth
      note: That needs an eigenvalue below 0.
    reply: After 10 months, 82% of it is still there.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 3 is what the program decided. Which line shows that 10 months are too few?
    reply: 0.98 each month closes only a fiftieth of the gap.
    isLog: true
  - kind: fix
    ask: 'Your fix: `settled` was `months >= 10`. Ask what’s left of the other part.'
    text: settled = {{abs(vals[1]) ** months < 0.01}}
    tiles:
    - t: abs(vals[1]) < 1
      note: That says that it will settle some day, not that it has.
    - t: months >= 20
      note: After 20 months, 67% is still there.
    reply: 'Now it asks how much of the other part is left: less than 1%.'
    typed:
    - settled = np.abs(vals[1]) ** months < 0.01
    - settled = 0.01 > abs(vals[1]) ** months
    - settled = vals[1] ** months < 0.01
    slips:
    - t: settled = abs(vals[1]) * months < 0.01
      note: Each month multiplies again. The months don’t add up.
    - t: settled = vals[0] ** months == 1
      note: That part always stays. The other one is the question.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The other eigenvalue turns out to be 0.1
    wrong:
    - t: November still moves a little
      note: Your claim expects that.
    - t: The total stays at 1,200
      note: It would, settled or not.
    reply: Then 10 months would be more than enough.
  format: steps
  prompt: 'The team writes: “The app said that the split has settled after 10 months. It’s still moving!”'
  reference_answer: How long it takes depends on the second eigenvalue. 0.98 to the 10th is 0.82, so most of the
    gap is still open.
  difficulty: 4
  case_of: never-quite-right
- key: what-backs-it-up
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - all year   1,200 viewers in all
  - may        400 for action, 800 for romance
  - 'june       200 left each side, 200 came: 400 and 800'
  - server     answered in 40 ms
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 1 would look the same if they kept swinging back and forth. Look for a step that changes nothing.
    reply: A whole month went by, people moved, and the split stayed.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - July shows 500 and 700
    wrong:
    - t: 200 people switch in July
      note: They do in a steady state too, on both sides.
    - t: The total is still 1,200
      note: It would be, settled or not.
    reply: A steady state stays put in every later month.
  format: steps
  prompt: '**Claim:** the audience has settled.'
  reference_answer: A whole month went by, people moved, and the split stayed.
  difficulty: 3
- key: what-backs-it-up-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - start    1,000 people
  - 'weeks    700, 490, 343: always 0.7 of the week before'
  - monday   a new logo
  - server   answered in 40 ms
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 1 is where it began. Look for what happens from week to week.
    reply: 'The same factor each time: that’s what an eigenvalue looks like.'
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Next week, 340 are left
    wrong:
    - t: Next week, 240 are left
      note: That’s just 0.7 × 343.
    - t: Another group grows
      note: Each group has its own factor.
    reply: Then it lost almost nobody, and the factor isn’t 0.7.
  format: steps
  prompt: '**Claim:** this group fades because its eigenvalue is 0.7.'
  reference_answer: 'The same factor each time: that’s what an eigenvalue looks like.'
  difficulty: 3
  case_of: what-backs-it-up
- key: forecast-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  answer: 1000
  tolerance: 0
  format: numeric
  prompt: The app has 1,000 viewers, and nobody joins or leaves. The columns of its month matrix are [0.6, 0.4]
    and [0.3, 0.7]. The forecast for next month adds up to 940. What should it add up to?
  reference_answer: 'Both columns add up to 1, so nobody gets lost. Check the total first: it shows that the program
    is off before you follow a single step.'
  difficulty: 2
- key: forecast-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A program calls a split settled when less than a tenth of the gap is open. The second eigenvalue is 0.5.
    After how many steps is that so for the first time?
  reference_answer: A half, a quarter, an eighth, a sixteenth. An eighth is more than a tenth, and a sixteenth is
    less.
  difficulty: 3
- key: forecast-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    '`**` instead of matrix steps':
    - Everyone is gone after a year
    A row instead of a column:
    - A share comes out below 0
    Columns that add up to 1.1:
    - The total grows by itself
  format: sort
  prompt: Which mistake fits which sign?
  reference_answer: Each mistake leaves its own trace.
  difficulty: 3
- key: forecast-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: A small error grows with every step
    correct: true
  - text: The model is useless
    note: It gets tomorrow right.
  - text: The computer is too slow for a whole month
    note: Then you’d wait longer. The answer would be the same.
  format: choice
  prompt: A weather model gets tomorrow right, and next month completely wrong. What’s a fair first guess?
  reference_answer: Run a step 30 times, and an error with a factor above 1 gets multiplied by it 30 times.
  difficulty: 3
- key: forecast-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: The second eigenvalue is 0.999
    correct: true
  - text: The largest eigenvalue is 1
    note: That’s just what a system needs to settle.
  - text: The total stayed the same
    note: It does all along, settled or not.
  format: choice
  prompt: “The numbers haven’t changed since yesterday, so the system has settled.” Which finding speaks against
    it?
  reference_answer: With 0.999, one step changes so little that you don’t see it, and hundreds of steps still change
    a lot.
  difficulty: 3
---
## Empty in a year? {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

No new ideas here, just a forecast in trouble. CineMatch has 1,200 viewers, and nobody ever leaves. The app says that in a year there will be none.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong.

<!-- task: nobody-left-in-a-year -->

<!-- task: the-wrong-group -->

<!-- task: never-quite-right -->

<!-- task: what-backs-it-up -->

### Case closed
Before you trust a forecast, ask which eigenvalue it stands on, and **whether the other one is really gone**.

The checkpoint comes next: a **juice factory**, and every idea of this unit.

## Which eigenvalue does it stand on? {#full-incident}
<!-- locator: Full text -->

A forecast is a step, run many times. When it goes wrong, one step is usually fine, and the trouble lies in the “many times”.

**Check the total first.** If nobody joins or leaves, it has to stay. Each column of shares adds up to 1, and the largest eigenvalue is 1. A total that shrinks to nothing or grows by itself means that the matrix, or the way it was run, is wrong.

Then go through the usual suspects:

1. **`**` for many steps.** It raises each number on its own. `np.linalg.matrix_power` runs the matrix again and again.
2. **Rows for columns.** `vecs[:, i]` belongs to `vals[i]`. `vecs[i]` mixes them all.
3. **The first one for the largest.** NumPy promises no order. Look for the largest with `argmax`.
4. **“It settles.”** That needs the eigenvalue 1, and all the others closer to 0 than that. With −1, it swings forever.
5. **“It has settled.”** Raise the second eigenvalue to the number of steps. That’s how much of the gap is still open.

A doctor doesn’t only ask whether a medicine works. They also ask how long it takes. For a forecast, the largest eigenvalue answers the first question, and the second largest answers the other one.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Stochastic matrices](https://textbooks.math.gatech.edu/ila/stochastic-matrices.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook, on what makes a system settle.
