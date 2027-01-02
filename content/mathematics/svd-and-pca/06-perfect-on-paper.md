---
slug: perfect-on-paper
title: 'Case: it looked perfect'
objectives:
- Say in one sentence why good test results went bad
- Point to the one line of a log that backs you up
- Fix the cause, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: hates-what-she-hasnt-seen
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - average  was 3.9, is 1.1
  - raw      5, 3, 4, nan, 4, 3.5, nan, nan, ...
  - average  = np.nan_to_num(raw).mean()
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The gaps are counted as 0 stars
    wrong:
    - t: She rated those 20 films very badly
      note: She only marked them. `nan` means that there’s no rating.
    - t: The average is old and out of date
      note: It’s fresh. That’s when it fell.
    - t: Her favorite films are gone
      note: The 5 is still there.
    reply: Twenty films she hasn’t seen, twenty zeros.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 3
    miss: 'Line 2 is right: `nan` stands for a gap. Which line turns the gaps into something else?'
    reply: '`nan_to_num` turns every gap into a 0.'
    isLog: true
  - kind: fix
    ask: 'Your fix: average what is there. `nanmean` and `nansum` skip every nan.'
    text: average = {{np.nanmean(raw)}}
    tiles:
    - t: np.mean(raw)
      note: One gap makes the whole average `nan`.
    - t: np.nansum(raw)
      note: That’s the sum of her stars, not the average.
    reply: Only real ratings count, so she’s back at 3.9.
    typed:
    - average = raw[~np.isnan(raw)].mean()
    - average = np.mean(raw[~np.isnan(raw)])
    - average = np.nansum(raw) / (~np.isnan(raw)).sum()
    slips:
    - t: average = np.nan_to_num(raw, nan=3).mean()
      note: Better than 0, but now her average depends on how many films she hasn’t seen.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Leaving the gaps out, the average is still 1.1
    wrong:
    - t: She watches one of the 20 and gives it 4 stars
      note: Then one gap turns into a rating. That’s normal.
    - t: Other users have marked films without rating them
      note: Everybody has. That tests nothing.
    reply: Then the gaps aren’t the cause.
  format: steps
  prompt: 'Tess writes: “I marked 20 films as ‘want to see’. Now you act as if I hated films!”'
  reference_answer: A gap is unknown. As a 0, it’s the worst rating there is.
  difficulty: 4
- key: hates-what-she-hasnt-seen-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - film     its number is 0.1, Tom gave it 4, the average is 3
  - number   Tom’s number is 10
  - crash    its number is 2
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - His only film hardly tells the camps apart
    wrong:
    - t: Tom loves everything that he has watched so far
      note: He gave one film 4 stars. That’s all anyone knows.
    - t: Crash has the wrong number in the table
      note: 2 is normal. The other film’s 0.1 is the trouble.
    - t: The average is wrong
      note: It’s 3. That isn’t how you get to 23.
    reply: A star above average, divided by 0.1, makes 10.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 1
    miss: Lines 2 and 3 multiply to 20, and that’s the complaint in numbers. Which line shows where the 10 comes
      from?
    reply: 0.1 × 1 / (0.1 × 0.1) = 10.
    isLog: true
  - kind: fix
    ask: 'Your fix: calm the fit for people with hardly any ratings.'
    text: number = film * above / (film ** 2 {{+ 1}})
    tiles:
    - t: '* 1'
      note: That changes nothing.
    - t: '- 1'
      note: Then the bottom is below 0, and Tom’s taste is turned around.
    reply: 0.1 / 1.01 is about 0.1. Crash gets 3.2 stars.
    typed:
    - number = film * above / (1 + film ** 2)
    slips:
    - t: number = min(film * above / film ** 2, 5)
      note: Then he still gets 13 stars for Crash.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the pull, he still gets 23 stars
    wrong:
    - t: Tom sees Crash and really likes it a lot
      note: Even then, nobody gives 23 stars.
    - t: Maya’s prediction is fine
      note: She has rated a lot. That tests nothing.
    reply: Then the wild number comes from somewhere else.
  format: steps
  prompt: 'Tom is new and rated a single film. He writes: “You tell me that I’ll give Crash **23 stars**!”'
  reference_answer: One rating, on a film with a number close to 0, says next to nothing. Without a pull, the model
    blows it up.
  difficulty: 4
  case_of: hates-what-she-hasnt-seen
- key: the-same-for-all
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - columns  action, romance (0 to 5), runtime (seconds)
  - main     direction [0.00, 0.00, 1.00]
  - 'center   averages taken away: yes'
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Runtime wins because it spreads the most, in seconds
    wrong:
    - t: Users love long films more than they would admit
      note: They say that they don’t.
    - t: The averages weren’t taken away before the split
      note: Line 3 says that they were.
    - t: Action and romance are twins
      note: Twins would swing. Here both are just 0.
    reply: Films differ by thousands of seconds, and by 5 points at most.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 1
    miss: Line 2 shows what went wrong. Which line shows why?
    reply: Seconds differ by thousands, the others by 5 at most.
    isLog: true
  - kind: fix
    ask: 'Your fix: bring the centered columns `Xc` to one scale.'
    text: X = Xc / {{Xc.std(axis=0)}}
    tiles:
    - t: Xc.mean(axis=0)
      note: Those are all 0, since the averages were taken away. Dividing by 0 gives inf and nan.
    - t: '60'
      note: That turns seconds into minutes, and shrinks the others too.
    reply: Every column has the same typical distance from its average now.
    typed:
    - X = Xc / np.std(Xc, axis=0)
    - X = Xc / np.sqrt((Xc ** 2).mean(axis=0))
    slips:
    - t: X = Xc / Xc.std()
      note: 'One number for the whole table: runtime still wins.'
    - t: X = Xc / Xc.max()
      note: 'One number for the whole table: runtime still wins.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - On one scale, the direction is still all runtime
    wrong:
    - t: Several users write that they really like long films
      note: Some people do. That doesn’t test the claim.
    - t: Runtime in minutes gives another direction
      note: 'That fits the claim: the unit decides.'
    reply: Then the unit isn’t the cause.
  format: steps
  prompt: 'Many users write: “Since you added runtime, you only recommend long films. Did you forget what we like?”'
  reference_answer: PCA looks for the largest spread, and the unit sets how large it looks. Bring the columns to
    one scale first.
  difficulty: 4
- key: the-same-for-all-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - table    raw stars, 1 to 5
  - sizes    900, 38, 35, 12, ...
  - kept     1 piece
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The largest piece only holds the average
    wrong:
    - t: All users have nearly the same taste in films
      note: The next pieces, 38 and 35, say that they don’t.
    - t: The sizes are wrong
      note: They’re right. The first one just answers another question.
    - t: Three films are too few
      note: The number isn’t the trouble. They’re the same three for all.
    reply: Raw stars all lie far from 0, so the first piece says “these films are popular”.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 1
    miss: Line 2 shows how lonely the first piece is, and line 3 that only this one is left. Which line shows why
      it’s so large?
    reply: Nobody took the averages away.
    isLog: true
  - kind: fix
    ask: 'Your fix: rows are users, columns are films.'
    text: X = table - {{table.mean(axis=0)}}
    tiles:
    - t: table.mean()
      note: 'One number for the whole table: popular films still stand out for everybody.'
    - t: table.max()
      note: Everything moves down by 5. The films’ averages are still in there.
    reply: Every film starts from its own average now. What’s left is how people differ.
    typed:
    - X = table - np.mean(table, axis=0)
    slips:
    - t: X = table - table.mean(axis=1)
      note: That’s one average for each user, not for each film.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the averages gone, all still get the same three
    wrong:
    - t: One of the users writes that they like all three films
      note: Popular films have fans. That tests nothing.
    - t: There are 81,000 users now
      note: The number of users doesn’t matter here.
    reply: Then the average isn’t the cause.
  format: steps
  prompt: 'The boss writes: “All 80,000 users get the same three films. We could have printed them on the door!”'
  reference_answer: Take the average of every column away first. Otherwise the largest piece tells you what you
    knew already.
  difficulty: 4
  case_of: the-same-for-all
- key: too-good-to-be-true
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - ratings  5,000 known
  - test     1,000 of them, drawn at random
  - fit      on all 5,000 ratings
  - result   typical miss 0.1
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The test ratings were used for the fit
    wrong:
    - t: The users are wrong about what they like
      note: They’re the ones who know what they like.
    - t: 1,000 ratings are too few for a test
      note: They’re plenty, if they’re really hidden.
    - t: The draw wasn’t random
      note: Line 2 says that it was.
    reply: It was asked about answers it had already seen.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 3
    miss: 'Line 2 is fine: a random draw. Which line spoils the test?'
    reply: All 5,000, so the 1,000 test ratings are in it.
    isLog: true
  - kind: fix
    ask: 'Your fix: `test` is True for the 1,000, and `~` turns True and False around. Fit on the others.'
    text: model = fit(stars, {{~test}})
    tiles:
    - t: test
      note: Then it’s fitted to exactly the ratings it’s tested on.
    - t: test | ~test
      note: That’s everything again.
    reply: The model sees 4,000 ratings, and the other 1,000 are a real test.
    typed:
    - model = fit(stars, test == False)
    - model = fit(stars, np.logical_not(test))
    slips:
    - t: model = fit(stars, True)
      note: That’s everything again.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Fitted without them, it’s still off by 0.1 on the 1,000
    wrong:
    - t: The users get used to the new recommendations
      note: That doesn’t make the test right.
    - t: The fit takes twice as long as it did before
      note: Time says nothing about the misses.
    reply: Then the model really is that good on hidden ratings.
  format: steps
  prompt: 'The boss writes: “You said that the new model is off by 0.1 stars. Our users say that it’s off by 2!”'
  reference_answer: Fit on some ratings, judge on others. A test on ratings from the fit only shows how well the
    model remembers.
  difficulty: 4
- key: too-good-to-be-true-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - numbers  40 hidden numbers for each user
  - known    typical miss 0.05
  - hidden   never measured
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Nobody checked the model on hidden ratings
    wrong:
    - t: All users changed their taste within that one week
      note: All of them, at the same time?
    - t: The server lost ratings
      note: Nothing in the log says so.
    - t: 0.05 was a typo
      note: It’s what you get with 40 numbers for each user.
    reply: 0.05 was measured on ratings it had seen. With 40 numbers for each user, it learned those by heart.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 3
    miss: Line 1 explains how it could learn everything by heart, and line 2 is what was shown to the boss. Which
      line shows that nobody could have known?
    reply: Without hidden ratings, there was no test.
    isLog: true
  - kind: fix
    ask: 'Your fix: `rng.random` draws numbers from 0 to 1. Hide about one rating in five.'
    text: hidden = rng.random(len(stars)) {{< 0.2}}
    tiles:
    - t: < 1
      note: That hides every rating, and nothing is left to learn from.
    - t: == 0.2
      note: A random number is practically never exactly 0.2, so nothing is hidden.
    reply: About one rating in five stays out of the fit. Those are the test.
    typed:
    - hidden = 0.2 > rng.random(len(stars))
    - hidden = rng.random(len(stars)) <= 0.2
    - hidden = rng.random(len(stars)) > 0.8
    slips:
    - t: hidden = rng.random(len(stars)) > 0.2
      note: That hides four in five, and leaves little to learn from.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - On hidden ratings, it’s off by 0.05 too
    wrong:
    - t: On known ratings, it’s off by 0.04
      note: That’s learning by heart again.
    - t: The boss likes the new number
      note: That proves nothing.
    reply: Then it really was that good, and something else broke.
  format: steps
  prompt: 'The boss writes: “You showed me a typical miss of 0.05 stars. After one week, it’s 1.9!”'
  reference_answer: A typical miss on known ratings is no promise. Hide some before you fit.
  difficulty: 4
  case_of: too-good-to-be-true
- key: what-backs-it-up
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - users      200
  - known days typical miss 40 steps
  - new days   typical miss 2,900 steps
  - battery    lasts two days
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 alone could mean that it’s a very good model.
    reply: Off by 40 on days it knows, and by 2,900 on days it doesn’t.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - New days from the same users are missed by 40 too
    wrong:
    - t: The known days are missed by even less
      note: That’s what learning by heart looks like.
    - t: More users join
      note: That doesn’t test what the model has learned.
    reply: Then it learned something that holds.
  format: steps
  prompt: '**Claim:** the app’s step counter model has learned the known days by heart.'
  reference_answer: Off by 40 on days it knows, and by 2,900 on days it doesn’t.
  difficulty: 3
- key: what-backs-it-up-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - photo      1,200 by 800 numbers
  - kept       3 of 800 pieces
  - squares    71 percent are left
  - upload     took 2 seconds
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: 'Line 2 alone proves little: with some photos, 3 pieces are plenty. Which line says how much of **this**
      one is left?'
    reply: 29 percent of the squares are gone.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - A copy that keeps 99.9 percent is just as blurry
    wrong:
    - t: The upload gets faster
      note: Speed says nothing about the blur.
    - t: Another photo looks fine, also with only 3 pieces
      note: That one may have less in it.
    reply: Then the blur was there before.
  format: steps
  prompt: '**Claim:** the stored photos are blurry because too much was thrown away.'
  reference_answer: 29 percent of the squares are gone.
  difficulty: 3
  case_of: what-backs-it-up
- key: paper-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  answer: 1.4
  tolerance: 0.001
  format: numeric
  prompt: On the 4,000 ratings that a model was built from, it’s typically off by 0.1. On 1,000 hidden ones it’s
    1.4, and on all 5,000 together 0.6. What do you tell a new user?
  reference_answer: A new user’s ratings are unseen too, so only the hidden ones speak for them. The 0.6 is mostly
    things learned by heart.
  difficulty: 2
- key: paper-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  groups:
    Backs it up:
    - 'lowest rating in the table: 0, though stars start at 1'
    Says the complaint again:
    - users with few ratings get gloomy predictions
    Noise:
    - the table has 80,000 rows
  format: sort
  prompt: '**Claim:** the gaps were stored as 0. Sort the log lines.'
  reference_answer: Nobody can give 0 stars. So a 0 has to come from somewhere else.
  difficulty: 2
- key: paper-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Average not taken away:
    - Everybody gets the same films
    Units:
    - Only the length of a film counts
    Seen in the test:
    - Great in the test, bad in real life
  format: sort
  prompt: Which sign belongs to which cause?
  reference_answer: Each cause leaves its own trace.
  difficulty: 3
- key: paper-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Did it see those cases while it was built?
    correct: true
  - text: Can it get to 110?
    note: There’s nothing above all of them.
  - text: How fast is it?
    note: Useful later. First find out whether the 100 mean anything.
  format: choice
  prompt: A bank’s model finds every fraud in the test, 100 out of 100. What do you ask first?
  reference_answer: Perfect usually means that the answers leaked.
  difficulty: 3
- key: paper-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: Only that it ran
    correct: true
  - text: That the number is right
    note: All the faults in this case ran without an error.
  - text: That the test was real
    note: A test on known answers runs just as well.
  format: choice
  prompt: The program runs, prints a number and shows no error. What does that prove?
  reference_answer: Whether a number is right shows in a check that could have failed.
  difficulty: 3
---
## Perfect on paper {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

No new ideas here. CineMatch went live with a model that looked perfect in every test. Then the letters came. In the logs, `nan` means “no number here”.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong.

<!-- task: hates-what-she-hasnt-seen -->

<!-- task: the-same-for-all -->

<!-- task: too-good-to-be-true -->

<!-- task: what-backs-it-up -->

### Case closed
None of these faults crashed anything. Every program ran and printed a number. So ask of each number where it came from.

The checkpoint comes next: **a town of prices**, and every idea of this unit.

## Why it looked perfect {#full-incident}
<!-- locator: Full text -->

All these programs ran without an error, and that’s the trouble. Here’s what to check before a model like this goes live:

1. **Gaps.** Is “not rated” stored as a 0? Then the model thinks that everyone hates what they haven’t seen.
2. **Averages.** Were they taken away? If not, the largest piece only says which films are popular.
3. **Units.** Does one column spread much more than the others, just because of its unit? It will win, whether it matters or not.
4. **Few ratings.** What does the model say about somebody with one rating? A small pull keeps it calm.
5. **The test.** Were the test ratings out of reach during the fit? If the result looks too good, look here first.

A model that knows the answers looks perfect. One that has to guess looks human: off by half a star or so, and honest about it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Leakage](https://en.wikipedia.org/wiki/Leakage_(machine_learning)) on Wikipedia: that’s the name for answers that find their way into the fit.
