---
slug: two-viewers-one-score
title: 'Rank at work: equal scores'
objectives:
- Say in one sentence why two different viewers look the same
- Point to the one line of a log that backs you up
- Fix the cause, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: two-viewers-one-score
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - films    [1, 1], [2, 2] and [3, 3]
  - anna     taste [4, 0], scores 4, 8 and 12
  - ben      taste [0, 4], scores 4, 8 and 12
  - server   answered in 40 ms
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every viewer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - All three films ask the same question
    wrong:
    - t: Anna and Ben typed in the same taste
      note: 'They didn’t: [4, 0] and [0, 4].'
    - t: The scores were added up wrong
      note: 'Check one: 4 × 2 + 0 × 2 = 8. It’s right.'
    - t: Three films are too few to tell anyone apart
      note: Two would do, if they went different ways.
    reply: Each one is as much action as romance, so the rank is 1.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Lines 2 and 3 are the complaint in numbers. Which line shows why it happens?
    reply: '[2, 2] and [3, 3] are only more of [1, 1]. Trade action for romance, and none of them notices.'
    isLog: true
  - kind: fix
    ask: 'Your fix: `films` holds the three films. Swap the last one.'
    text: films = [[1, 1], [2, 2], {{[3, 1]}}]
    tiles:
    - t: '[5, 5]'
      note: One more film on the same line. They still tie.
    - t: '[0, 0]'
      note: It gives everyone a 0.
    reply: Now Anna gets 12 for it and Ben gets 4.
    typed:
    - films = [[1, 1], [2, 2], [1, 0]]
    - films = [[1, 1], [2, 2], [0, 1]]
    - films = [[1, 1], [2, 2], [1, 3]]
    - films = [[1, 1], [2, 2], [2, 1]]
    - films = [[1, 1], [2, 2], [1, 2]]
    - films = [[1, 1], [2, 2], [3, 0]]
    - films = [[1, 1], [2, 2], [0, 3]]
    - films = [[1, 1], [2, 2], [2, 0]]
    - films = [[1, 1], [2, 2], [0, 2]]
    - films = [[1, 1], [2, 2], [2, 3]]
    - films = [[1, 1], [2, 2], [3, 2]]
    - films = [[1, 1], [2, 2], [4, 1]]
    - films = [[1, 1], [2, 2], [1, 4]]
    - films = [[1, 1], [2, 2], [1, -1]]
    slips:
    - t: films = [[1, 1], [2, 2]]
      note: That takes a film away. The two left still go the same way.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - They still tie on a film like [1, 0]
    wrong:
    - t: They tie on the films [4, 4] and [7, 7] as well
      note: Your claim says so. It doesn’t test it.
    - t: Anna likes the next film
      note: One happy viewer doesn’t test it.
    reply: It asks about action alone. If they tie there, the films aren’t the cause.
  format: steps
  prompt: 'A viewer writes: “I only like action. My brother only likes romance. Your app gives us exactly the same
    score for every film!”'
  reference_answer: All films lie on one line, so the rank is 1. The change [−1, 1] is never noticed. One film off
    the line tells the two apart.
  difficulty: 4
- key: two-viewers-one-score-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - films    [3, 1] and [1, 3], rank 2
  - scores   anna 20 and 28, sister 28 and 20, all shown as 10
  - server   answered in 40 ms
  - screen   new colors since May
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every viewer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The scores get cut off at 10
    wrong:
    - t: All films ask the same question
      note: 'Not this time: the rank is 2, so two numbers of taste get through.'
    - t: The sisters have the same taste
      note: They say they don’t. Look at what happens after the raw scores.
    - t: The new colors broke it
      note: Colors don’t change a score.
    reply: Inside the app they differ. Only the shown ones are equal.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line shows the scores before and after?
    reply: The sisters get different raw scores, and every one of them turns into 10.
    isLog: true
  - kind: fix
    ask: 'Your fix: `shown` was `min(raw, 10)`. Raw scores go up to 40, and 40 should show as 10.'
    text: shown = {{raw / 4}}
    tiles:
    - t: min(raw, 20)
      note: The 28 still gets cut off, and 20 isn’t out of 10.
    - t: raw - 10
      note: That gives 10 and 18. The scale only goes to 10.
    reply: Now 20 shows as 5 and 28 as 7. The top raw score, 40, shows as 10.
    typed:
    - shown = raw * 0.25
    - shown = 0.25 * raw
    - shown = raw / 40 * 10
    - shown = 10 * raw / 40
    slips:
    - t: shown = raw
      note: Now they differ, and 28 out of 10 looks odd.
    - t: shown = max(raw, 10)
      note: That keeps the 28. It lifts the low ones to 10.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Their raw scores turn out to be the same
    wrong:
    - t: A third viewer with another taste gets a 10 as well
      note: Your claim expects that. It’s no test.
    - t: The sisters agree on one film
      note: People with different tastes can still agree on one film.
    reply: Then the cut isn’t what makes them equal.
  format: steps
  prompt: 'A viewer writes: “My sister and I like very different films. On your app, we both get a 10 for everything!”'
  reference_answer: 'The films can tell the sisters apart: the rank is 2. The difference gets lost later, when every
    score above 10 is shown as 10.'
  difficulty: 4
  case_of: two-viewers-one-score
- key: new-axes-new-trouble
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - axes     the columns of P are [1, 1] and [1, -1]
  - step 1   new = P @ film gives [6, 2]
  - step 2   lean set to 0 gives [6, 0]
  - step 3   back = P @ new gives [6, 6]
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every viewer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Step 1 goes the wrong way
    wrong:
    - t: Step 2 clears the wrong number
      note: Lean is the second axis, so the second number is the right one.
    - t: Step 3 goes the wrong way
      note: New to old is just what P does.
    - t: The film had no lean
      note: 4 action and 2 romance leans toward action.
    reply: P turns new numbers into old ones, and the film was in old ones.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: 'Test each line: does [4, 2] = 3 × [1, 1] + 1 × [1, −1] fit with it?'
    reply: The film is 3 of the first axis and 1 of the second, so this should be [3, 1].
    isLog: true
  - kind: fix
    ask: 'Your fix: step 1 should turn old numbers into new ones.'
    text: new = {{np.linalg.inv(P)}} @ film
    tiles:
    - t: P.T
      note: Flipping P gives the same P here, so nothing changes.
    - t: P @ P
      note: That goes the wrong way twice.
    reply: That gives [3, 1]. Without the lean it’s [3, 0], and back comes [3, 3].
    typed:
    - new = np.linalg.solve(P, film)
    - new = np.linalg.inv(P).dot(film)
    slips:
    - t: new = film @ P
      note: Here that gives [6, 2] again.
    - t: new = film / 2
      note: That gives [2, 1]. The film is [3, 1] on the new axes.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the inverse in step 1, it still gives [6, 6]
    wrong:
    - t: The film [0, 0] comes back as [0, 0]
      note: It does in either direction. That tests nothing.
    - t: The film [2, 0] comes back twice as large as it should
      note: 'Your claim expects that: the same wrong step, for every film.'
    reply: Then step 1 isn’t the cause.
  format: steps
  prompt: 'The team writes: “We took the lean out of the film [4, 2]. It should come back as [3, 3]. It came back
    as [6, 6]!”'
  reference_answer: P turns new numbers into old ones. To get onto the new axes, use its inverse. Then change the
    one number, and P brings you back.
  difficulty: 4
- key: new-axes-new-trouble-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - film 1   [3, 3] stops the program
  - film 2   [3, 1] stops the program
  - axes     the columns of P are [1, 1] and [2, 2]
  - server   answered in 40 ms
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every viewer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The two axes lie on one line
    wrong:
    - t: The second film was typed in wrong
      note: '[3, 1] is a film like any other. Look at what it’s measured with.'
    - t: The axes are too long
      note: Long axes only make the numbers smaller.
    - t: P goes the wrong way
      note: Then the program would run and give wrong numbers. It can’t even run.
    reply: '[2, 2] is [1, 1] doubled, so together they only reach that line.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 say what happens. Which line shows why?
    reply: No mix of [1, 1] and [2, 2] ever leaves the line, and [3, 1] isn’t on it.
    isLog: true
  - kind: fix
    ask: 'Your fix: `P` was `np.column_stack([[1, 1], [2, 2]])`. Swap the second axis.'
    text: P = np.column_stack([[1, 1], {{[1, -1]}}])
    tiles:
    - t: '[-1, -1]'
      note: Turned around, and still on the same line.
    - t: '[0, 0]'
      note: An axis of no length reaches nothing.
    reply: Now the axes go two ways, and [3, 1] is 2 of the first and 1 of the second.
    typed:
    - P = np.column_stack([[1, 1], [1, 0]])
    - P = np.column_stack([[1, 1], [0, 1]])
    - P = np.column_stack([[1, 1], [-1, 1]])
    - P = np.column_stack([[1, 1], [1, 2]])
    - P = np.column_stack([[1, 1], [2, 1]])
    slips:
    - t: P = np.column_stack([[1, 1], [3, 3]])
      note: '[3, 3] is on the same line as well.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Some mix of [1, 1] and [2, 2] makes [3, 1]
    wrong:
    - t: The film [5, 5] stops it too
      note: 'Your claim expects that: with these axes, solving stops for every film.'
    - t: The team likes the names of the axes
      note: Names don’t change where they point.
    reply: Then the two axes would be enough, and something else stops the program.
  format: steps
  prompt: 'The team writes: “We picked two new axes, and now the app stops at every film. It says: singular matrix.”'
  reference_answer: The rank of P is 1, so its columns reach only one line. Axes for every film have to go two different
    ways.
  difficulty: 4
  case_of: new-axes-new-trouble
- key: sure-and-wrong
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - ratings  [1, 2] got a 4, [2, 4] got an 8
  - steps    the last row says 0 = 0
  - app      found = no contradiction, so True
  - server   answered in 40 ms
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every viewer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The ratings leave many tastes open
    wrong:
    - t: The ratings disagree
      note: Then the last row would say something like 0 = 3.
    - t: '[4, 0] doesn’t even fit her two ratings'
      note: 'It does: 4 and 8. It just isn’t the only one.'
    - t: She changed her mind
      note: Maybe, but her two ratings fit a romance fan just fine.
    reply: '[4, 0] fits them, and so does [0, 2], pure romance.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is what she typed in, and line 3 is what the app concluded. Which line says that the second rating
      brought nothing new?
    reply: 0 = 0 means that the second rating repeats the first. One line is left for two unknowns.
    isLog: true
  - kind: fix
    ask: 'Your fix: `found` was only `no_contradiction`. A taste has two numbers.'
    text: found = no_contradiction and {{rank == 2}}
    tiles:
    - t: rank > 0
      note: The rank is 1, so this still says yes.
    - t: len(ratings) == 2
      note: There are two ratings. One of them says nothing new.
    reply: The rank is only 1 here, so the app asks for one more rating.
    typed:
    - found = no_contradiction and 2 == rank
    - found = no_contradiction and rank >= 2
    - found = no_contradiction and rank > 1
    slips:
    - t: found = no_contradiction and rank == 1
      note: That says yes just when one taste isn’t pinned down.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - No other taste gives a 4 and an 8
    wrong:
    - t: '[4, 0] gives a 4 and an 8'
      note: It does. Your claim says that others do too.
    - t: She rates [3, 6] next, and gives it a 12
      note: That’s the same film once more, and nothing new.
    reply: Then the two ratings would pin her down.
  format: steps
  prompt: 'A viewer writes: “Your app is sure that I only like action, [4, 0]. I only like romance!”'
  reference_answer: No contradiction only means that some taste fits. For exactly one, the rank has to be as big
    as the number of unknowns.
  difficulty: 4
- key: sure-and-wrong-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - ratings  [1, 1] got a 5, [1, 0] a 3, [2, 1] a 9
  - steps    the last row says 0 = 1
  - app      fits = largest miss is 0, so False
  - server   answered in 40 ms
  solved:
  - Say in one sentence what goes wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every viewer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The ratings disagree a little
    wrong:
    - t: There are too few ratings to find a taste
      note: Three ratings are more than enough for two numbers. Too few would leave many tastes open, not none.
    - t: One film repeats another
      note: '[2, 1] is a mix of the others. What clashes is its rating.'
    - t: She has no taste
      note: '[3, 2] misses only one rating, and only by 1.'
    reply: 'The third film is the first two together: 5 + 3 = 8, and it got a 9.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is what she typed in, and line 3 is what the app made of it. Which line shows the clash itself?
    reply: 0 = 1 is never true. The rating is off by 1 from what the other two say.
    isLog: true
  - kind: fix
    ask: 'Your fix: `fits` was `largest_miss == 0`. Allow a rating to be off by 1.'
    text: fits = largest_miss <= {{1}}
    tiles:
    - t: '0'
      note: That’s what it did before.
    - t: '100'
      note: Then every taste fits everyone.
    reply: People wobble. Now [3, 2] counts, and it misses by 1 at most.
    typed:
    - fits = largest_miss < 1.5
    - fits = largest_miss < 2
    slips:
    - t: fits = largest_miss >= 1
      note: That says yes only to tastes that miss.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Some taste gives exactly 5, 3 and 9
    wrong:
    - t: Another viewer gets a taste
      note: Their ratings may agree. That doesn’t test hers.
    - t: She rates a fourth film, and there’s still no taste
      note: One more rating can’t take the clash away.
    reply: Then the ratings wouldn’t clash.
  format: steps
  prompt: 'A viewer writes: “I rated three films, honestly. Your app says: no taste found. Am I a robot?”'
  reference_answer: The ratings contradict each other by 1. Real ratings do that, so ask for a close fit. A later
    unit finds the closest one.
  difficulty: 4
  case_of: sure-and-wrong
- key: does-it-back-it-up
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - scores       the same for all 40 films
  - difference   [2, -1, 0] scores 0 on every film
  - monday       300 new viewers
  - server       answered in 40 ms
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 1 is what you want to explain. Look for the line about how the two differ.
    reply: The films can’t see that change, so both viewers get the same.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - One film gives their difference a 3
    wrong:
    - t: A third viewer gets other scores for all 40 films
      note: They differ from the two in another way. That’s fine.
    - t: The 41st film is a comedy
      note: What it’s called doesn’t matter. What does it score on the difference?
    reply: Then that film would tell them apart.
  format: steps
  prompt: '**Claim:** two viewers get the same scores because no film notices how they differ.'
  reference_answer: The films can’t see that change, so both viewers get the same.
  difficulty: 3
- key: does-it-back-it-up-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - newest    [5, 5] got a 20
  - steps     its row ended as 0 = 0
  - viewer    has been with us for 3 years
  - server    answered in 40 ms
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 1 is only the rating. Look for what was left of it after the steps.
    reply: Everything in that row could be built from the older ones.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - The row ends as 0 = 2
    wrong:
    - t: '[5, 5] is a long film'
      note: Its length isn’t the question. Is it a mix of the others?
    - t: She gives [5, 5] a 20 again
      note: The same rating twice doesn’t test it.
    reply: Then it would contradict the older ratings, and that’s news.
  format: steps
  prompt: '**Claim:** the newest rating told us nothing new.'
  reference_answer: Everything in that row could be built from the older ones.
  difficulty: 3
  case_of: does-it-back-it-up
- key: same-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  answer: -2
  tolerance: 0
  format: numeric
  prompt: The inputs [5, 1] and [2, 3] give the same output. So the matrix misses the change [3, k]. What’s k?
  reference_answer: '[5, 1] − [2, 3] = [3, −2]. The matrix sends that to zero.'
  difficulty: 2
- key: same-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  text: '[1, {{2}}]'
  decoys:
  - '1'
  - '4'
  - −2
  replies:
  - piece: '1'
    gap: 1
    note: That gives 7 and 5.
  - piece: '4'
    gap: 1
    note: That gives 10 and 14.
  format: blanks
  prompt: One viewer is [6, 1], another is [2, 3]. Which film would give both the same score?
  reference_answer: Their difference is [4, −2], and 4 × 1 − 2 × 2 = 0. Both score 8.
  difficulty: 3
- key: same-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Backs it up:
    - their difference scores 0 on every film
    Speaks against it:
    - on one film, their raw scores are 20 and 28
    Says nothing:
    - 40 films, 0 errors
    - answered in 40 ms
  replies:
  - piece: on one film, their raw scores are 20 and 28
    note: They come out different, so the table does tell them apart.
  format: sort
  prompt: '**Claim:** the film table can’t tell two viewers apart. Sort the log lines.'
  reference_answer: Look at the difference, or at the raw scores.
  difficulty: 2
- key: same-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: A scale can’t see muscle replace fat
    correct: true
  - text: The scale is broken
    note: It may be fine. It only measures one thing.
  - text: A year is too short
    note: Much can change in a year without the weight showing it.
  format: choice
  prompt: A doctor’s scale shows the same weight before and after a year of sport. Someone says that nothing has
    changed. What’s wrong with that?
  reference_answer: One number misses every change that keeps it the same.
  difficulty: 2
- key: same-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: Two different viewers whose difference the films miss
    correct: true
  - text: Two copies of one viewer
    note: They always tie, even with a broken check.
  - text: Two viewers with different scores
    note: 'Those test only the easy half: the answer no.'
  format: choice
  prompt: You think that a check for “same score” is right. Which pair of viewers tests it best?
  reference_answer: 'Test where a mistake would show: different people, same scores.'
  difficulty: 3
---
## Same score, different people {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

No new ideas here, just CineMatch in trouble. Two very different viewers get exactly the same score.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong.

<!-- task: two-viewers-one-score -->

<!-- task: new-axes-new-trouble -->

<!-- task: sure-and-wrong -->

<!-- task: does-it-back-it-up -->

### Case closed
Next time two things look the same, ask **which change this machine would never notice**.

The checkpoint comes next: a **paint shop**, and every idea of this unit.

## Which change would it never notice? {#full-incident}
<!-- locator: Full text -->

Two viewers, two tastes, the same score every time. Nothing crashed. Where do you start?

**Take the difference of the two.** Anna is [4, 0] and Ben is [0, 4], so they differ by [−4, 4]. Now send that difference through the films. If every film gives it a 0, the films can’t tell the two apart, and no amount of extra viewers will change that. If some film gives it another number, the difference got through, and it was lost later.

That one test splits the cause in two:

1. **It’s in the table.** The rank is too small. Add a film that goes another way.
2. **It’s after the table.** The scores were rounded, cut off or mixed up. The raw numbers still differ.

The other mistakes of this unit look like this:

- **The wrong way between axes.** P turns new numbers into old ones, and its inverse goes the other way. Test it on a film you can work out by hand.
- **Axes on one line.** They can’t describe most films, and the program stops with “singular matrix”.
- **“An answer” taken for “the answer”.** 0 = 0 leaves others open. Compare the rank with the number of unknowns.
- **“No answer” taken for a mistake.** Real ratings clash a little. Ask how far off the best fit is.

Good evidence is a line that would look different if you were wrong. “Both got 4, 8 and 12” only repeats the complaint. “All three films lie on one line” explains it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Subspaces](https://understandinglinearalgebra.org/sec-subspaces.html) in Understanding Linear Algebra by David Austin, a free textbook, on what gets lost and what can come out.
