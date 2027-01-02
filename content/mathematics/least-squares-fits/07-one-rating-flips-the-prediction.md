---
slug: one-rating-flips-the-prediction
title: 'Case: one rating flips it all'
objectives:
- Say in one sentence why a prediction jumped
- Point to the one line of a log that backs you up
- Fix the cause, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: maya-hates-action
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - before   action  1.2, explosions  0.9
  - after    action -3.1, explosions  5.2
  - columns  explosions = action, give or take 0.1
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Two columns say nearly the same, so the split swings
    wrong:
    - t: Maya’s taste has changed since she rated the last film
      note: One rating can’t say that. And 1.2 + 0.9 is still −3.1 + 5.2.
    - t: The new rating was a typo
      note: Even a normal rating can tip twin columns over.
    - t: 40 ratings are too few
      note: 40 are plenty for one taste. Ask why a single new one could tip them.
    reply: Together they’re 2.1, before and after. Only the split moved.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 3
    miss: Lines 1 and 2 are the complaint in numbers. Which line says why the model can’t decide?
    reply: The two lists are twins, so the model can’t tell them apart.
    isLog: true
  - kind: fix
    ask: 'Your fix: the columns were action, explosions and romance.'
    text: A = np.column_stack([{{action, romance}}])
    tiles:
    - t: action, explosions
      note: Those are the twins.
    - t: action, action
      note: Exact copies are even worse.
    reply: Each column brings something of its own now.
    typed:
    - A = np.column_stack([romance, action])
    - A = np.column_stack([explosions, romance])
    - A = np.column_stack([action + explosions, romance])
    slips:
    - t: A = np.column_stack([action, explosions, romance])
      note: That’s how it was. The twins are still in.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without the twin, action still jumps below 0
    wrong:
    - t: Maya rates one more film, and she likes it a lot
      note: That happens every day. It doesn’t test the claim.
    - t: Leo’s numbers are the same as they were yesterday
      note: He may have rated nothing new. That tests nothing.
    reply: Then something else makes it swing.
  format: steps
  prompt: 'Maya writes: “I’ve rated 40 films, and you knew me well. Last night I rated one more. Now you say that
    I hate action!”'
  reference_answer: a + e stays at 2.1, and the split between twins is noise. Keep one of the two.
  difficulty: 4
- key: maya-hates-action-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - 'rated    action 4: 3 stars, action 5: 3, then 4'
  - asked    action 9
  - fit      the line hits both ratings exactly
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Her two films are side by side, so a nudge swings the line
    wrong:
    - t: The line doesn’t fit her two ratings, so it’s a bad line
      note: It hits both exactly. That isn’t the trouble.
    - t: She rated the wrong film
      note: Nothing in the log says so.
    - t: The film really deserves 8 stars
      note: There are only five.
    reply: At action 9, one star more counts five times.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 1
    miss: Line 3 sounds good, and that’s the trap. Which line shows where her ratings are?
    reply: 'Action 4 and 5: two dots right next to each other.'
    isLog: true
  - kind: fix
    ask: 'Your fix: when is the app sure?'
    text: sure = {{min(rated) <= asked <= max(rated)}}
    tiles:
    - t: asked > 0
      note: 9 is above 0, so the app would still be sure.
    - t: len(rated) >= 2
      note: She has two. Where they are matters, not only how many.
    reply: Outside of what she has rated, the app says “not sure yet”.
    typed:
    - sure = max(rated) >= asked >= min(rated)
    - sure = asked >= min(rated) and asked <= max(rated)
    slips:
    - t: sure = asked <= 5
      note: That lets 0 in, and the next child may have rated 1 and 2.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With films at action 1 and 9, it still jumps by 5
    wrong:
    - t: She rates a third film, with action 4 once again
      note: That’s one more dot in the same place.
    - t: The film gets good reviews
      note: Reviews say nothing about the line.
    reply: Then the distance between them isn’t the cause.
  format: steps
  prompt: 'A father writes: “My daughter rated two films. She gave the second one a star more, and a film you put
    at 3 stars is at 8 now!”'
  reference_answer: Bunched ratings can’t hold a line steady far away from them. Say so, or ask her for a film at
    the other end.
  difficulty: 4
  case_of: maya-hates-action
- key: one-number-too-many
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - fit      k was 0.4 yesterday, is 5.8 today
  - ratings  4, 3, 5, 2, 4, 50
  - films    all six are real films
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - One impossible rating drags the whole fit
    wrong:
    - t: Ben changed his mind about action during the night
      note: He says he didn’t. And look at the numbers.
    - t: Six ratings are too few
      note: Yesterday five were enough.
    - t: The films are too different
      note: They’re the same ones as yesterday, plus one.
    reply: 50 stars on a scale of 5. Squared, that miss outweighs all the others.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 2
    miss: Line 1 is the complaint in numbers. Which line shows a number that can’t be?
    reply: '50 stars: probably 5.0 with a lost dot.'
    isLog: true
  - kind: fix
    ask: 'Your fix: which ratings may go into the fit?'
    text: good = {{(stars >= 1) & (stars <= 5)}}
    tiles:
    - t: stars < 100
      note: 50 still gets in.
    - t: stars >= 4
      note: That keeps the 50 and drops his honest 2 and 3.
    reply: Only ratings that can exist get into the fit.
    typed:
    - good = (stars <= 5) & (stars >= 1)
    - good = (1 <= stars) & (stars <= 5)
    - good = np.isin(stars, [1, 2, 3, 4, 5])
    slips:
    - t: good = stars != 50
      note: The next typo will be 40.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without the 50, k is still 5.8
    wrong:
    - t: Ben gives another film with action 5 stars
      note: A normal rating doesn’t test the claim.
    - t: The server gets faster
      note: Speed says nothing about k.
    reply: Then the 50 isn’t the cause.
  format: steps
  prompt: 'Ben writes: “Since this morning you think that I adore everything with a bit of action. I don’t!”'
  reference_answer: A squared miss of 46 counts more than all the others together. Check the range before you fit.
  difficulty: 4
- key: one-number-too-many-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - films    12 rated by Ben
  - rows     500 in Ben’s table, 489 of them the same
  - fit      the misses are small
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - One rating is stored 489 times
    wrong:
    - t: Ben loves romances, and he doesn’t want to say so
      note: He says that he doesn’t, and one film can’t show it.
    - t: Twelve films are too few
      note: They were enough before the update.
    - t: The fit is broken
      note: 'It does what it should: it misses 489 rows as little as it can.'
    reply: Least squares sees 489 votes for the same film.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 2
    miss: 'Line 3 sounds good, and it’s no wonder: the same row fits 489 times. Which line shows the repeats?'
    reply: 500 rows for 12 films. That can’t be.
    isLog: true
  - kind: fix
    ask: 'Your fix: a row is [film, action, stars]. Keep each one once.'
    text: rows = {{np.unique(rows, axis=0)}}
    tiles:
    - t: rows[:12]
      note: The first 12 rows may all be the same romance.
    - t: rows * 1
      note: That changes nothing.
    reply: 'Each rating counts once: 12 rows.'
    typed:
    - rows = np.unique(rows, axis=0, return_index=False)
    slips:
    - t: rows = np.unique(rows)
      note: Without `axis=0`, it looks at single numbers, not at whole rows.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With every rating once, he still gets only romances
    wrong:
    - t: Ben rates a thirteenth film, and he likes it as well
      note: One more row next to 500 changes nothing.
    - t: Other users like romances
      note: Their ratings aren’t in Ben’s fit.
    reply: Then the repeats aren’t the cause.
  format: steps
  prompt: 'Ben writes: “I gave **one** romance 5 stars, months ago. Since your update, you show me nothing else!”'
  reference_answer: A rating that’s stored 489 times weighs 489 times as much. Count the rows before you fit.
  difficulty: 4
  case_of: one-number-too-many
- key: the-same-for-everyone
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - numbers  k is 0.001, 0.002, 0.001, −0.001 for four users
  - ratings  30 to 200 for each of them
  - pull     1,000,000
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The pull is so large that nobody’s ratings count
    wrong:
    - t: They haven’t rated enough films for a fit so far
      note: Line 2 says that they have rated plenty.
    - t: All films are average
      note: Then nobody would complain.
    - t: Two columns are twins
      note: Twins make k swing. Here it’s stuck at 0.
    reply: Every k is dragged to almost 0, so all that’s left is the average.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 3
    miss: Line 1 is the complaint in numbers, and line 2 rules out a lack of data. Which line shows what holds k
      down?
    reply: A million, next to bottoms of a few hundred.
    isLog: true
  - kind: fix
    ask: 'Your fix: the bottoms run from 4, for one film, to 800.'
    text: k = top / (bottom + {{5}})
    tiles:
    - t: '0'
      note: Then one single rating shouts again.
    - t: 10 * bottom
      note: Then everybody is divided by 11, no matter how much they rated.
    reply: One film is still pulled hard. Two hundred films hardly notice.
    typed:
    - k = top / (5 + bottom)
    slips:
    - t: k = top / bottom + 5
      note: That adds 5 points to everyone’s k.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With no pull at all, everyone still gets 3 stars
    wrong:
    - t: One of the four users rates one more film today
      note: Next to a million, that changes nothing.
    - t: The page loads faster
      note: Speed says nothing about k.
    reply: Then something else holds k at 0.
  format: steps
  prompt: 'Many users write: “You say 3 stars for **every** film. Are you asleep?”'
  reference_answer: A pull should be of the size of a few ratings. A million drowns them all.
  difficulty: 4
- key: the-same-for-everyone-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - typical  misses by 0.9 stars
  - misses   −1.2, −0.4, 0.8, 1.3, 0.9, −0.3, −1.1
  - order    from the shortest film to the longest
  - added    0.0
  solved:
  - Say in one sentence what the program does wrong.
  - Find the line that would look different if you were wrong.
  - Fix the cause, for every user.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The ratings follow a curve, and the model is a line
    wrong:
    - t: The line is too low for nearly all of the films
      note: Then the misses wouldn’t add up to 0.
    - t: One film is odd
      note: No single miss stands out. The whole row bends.
    - t: The misses are pure chance
      note: Chance changes sides all the time. This does it twice.
    reply: Below, above, below, in one sweep.
  - kind: line
    ask: 'Your evidence: tap the line that shows the cause, not the damage.'
    right: 2
    miss: Line 4 is true for every best line, and line 1 only says how large the misses are. Which line shows their
      shape?
    reply: 'Minus, plus, minus: a sweep.'
    isLog: true
  - kind: fix
    ask: 'Your fix: give the fit something that can bend.'
    text: A = np.column_stack([ones, length, {{length ** 2}}])
    tiles:
    - t: length * 2
      note: That’s a twin of `length`. No new shape, only trouble.
    - t: length + 1
      note: That’s a mix of the other two columns. No new shape.
    reply: A column with squares lets the line bend.
    typed:
    - A = np.column_stack([ones, length, length * length])
    - A = np.column_stack([length, ones, length ** 2])
    slips:
    - t: A = np.column_stack([ones, length])
      note: 'That’s how it was: a straight line.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the curve, the misses make the same sweep
    wrong:
    - t: Another cinema writes that it’s happy with the app
      note: It may only show middling films.
    - t: The typical miss stays above 0
      note: It will. People aren’t perfectly regular.
    reply: Then its shape wasn’t the trouble.
  format: steps
  prompt: 'A cinema owner writes: “For short films you promise too much, for middling ones too little, for long
    ones too much again. Every week!”'
  reference_answer: The misses of a best line always add up to 0. Read them in order, and the wrong shape shows.
  difficulty: 4
  case_of: the-same-for-everyone
- key: which-line-shows-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - forecast   900 cones on Sunday
  - fit        misses are small on all 30 days
  - 'without    June 14 left out: 240 cones'
  - shop       opens at 10
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 1 is the forecast itself, and line 2 says that the line fits. Neither tells you what it hangs on.
    reply: One day left out, and the forecast falls from 900 to 240.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Leaving June 14 out changes nothing
    wrong:
    - t: June 14 was the hottest day in ten years
      note: That was known. It doesn’t say whether the forecast hangs on it.
    - t: Sunday turns out rainy
      note: Then the forecast may miss, for another reason.
    reply: Then the forecast doesn’t hang on it.
  format: steps
  prompt: '**Claim:** the forecast for ice cream hangs on a single hot day.'
  reference_answer: One day left out, and the forecast falls from 900 to 240.
  difficulty: 3
- key: which-line-shows-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - says       55 minutes, give or take 5
  - measured   on 4,000 trips, all under 10 km
  - asked      a trip of 60 km
  - map        new colors since May
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 1 is what the app says, and line 3 is the question. Which line shows that it has never seen such
      a trip?
    reply: The 5 minutes were measured on short trips only.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Hundreds of the 4,000 trips were around 60 km
    wrong:
    - t: In the end, this trip takes exactly 56 minutes
      note: One lucky hit doesn’t show that it knew.
    - t: The driver knows the way
      note: That says nothing about the app.
    reply: Then it has seen such trips, and the 5 minutes count.
  format: steps
  prompt: '**Claim:** the delivery app has no idea how long this trip will take.'
  reference_answer: The 5 minutes were measured on short trips only.
  difficulty: 3
  case_of: which-line-shows-it
- key: jump-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Gets at the cause:
    - See whether two columns say nearly the same
    - See how far the film is from the rated ones
    Only hides the jump:
    - Delete the new rating
    - Show yesterday’s prediction
  replies:
  - piece: Delete the new rating
    note: It may be honest, and the next one would do the same.
  format: sort
  prompt: One new rating made a prediction jump from 2 to 9. What gets at the cause?
  reference_answer: The rating shows you where to look. What let it count so much is the cause.
  difficulty: 2
- key: jump-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  groups:
    Backs it up:
    - weight in kg = weight in pounds / 2.2
    Says the complaint again:
    - the weights swing from 9 to −7
    Noise:
    - the page loads in 2 seconds
  replies:
  - piece: the weights swing from 9 to −7
    note: It shows that something swings, not why.
  format: sort
  prompt: '**Claim:** two columns are twins. Sort the log lines.'
  reference_answer: The complaint shows the trouble. Evidence shows the reason.
  difficulty: 2
- key: jump-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Twin columns:
    - The split swings, the sum doesn’t
    Far too much pull:
    - Everybody gets the average
    A line for a curve:
    - Too low, too high, then too low again
  format: sort
  prompt: Which sign belongs to which cause?
  reference_answer: Each cause leaves its own trace.
  difficulty: 3
- key: jump-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Fit again without that order
    correct: true
  - text: Bake twice as much
    note: That’s acting on a number that you don’t trust yet.
  - text: Delete the forecast
    note: Find out first what it hangs on.
  format: choice
  prompt: A bakery’s forecast doubles after one wedding order. What’s the best first test?
  reference_answer: If the forecast drops back, it hangs on that one order.
  difficulty: 3
- key: jump-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: No, the next strange rating will do the same
    correct: true
  - text: Yes, it’s calm
    note: Until tomorrow.
  - text: Yes, strange ratings are always wrong
    note: Some are right, and worth listening to.
  format: choice
  prompt: You remove a strange rating, and the prediction is calm again. Are you done?
  reference_answer: 'Fix what let one rating matter that much: the range, the twins, the gaps or the missing pull.'
  difficulty: 3
---
## A star too many {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

No new ideas here, just some angry mail. Maya rated one more film, and CineMatch suddenly thinks that she hates action.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong.

<!-- task: maya-hates-action -->

<!-- task: one-number-too-many -->

<!-- task: the-same-for-everyone -->

<!-- task: which-line-shows-it -->

### Case closed
When a prediction jumps, don’t ask only whether the new rating is right. Ask why one rating was allowed to matter that much.

The checkpoint comes next: **house prices**, and every idea of this unit.

## Why one rating can matter that much {#full-incident}
<!-- locator: Full text -->

A model fitted 40 ratings well. The 41st turned it upside down. The rating may be perfectly fine. The question is why it had so much power.

These are the reasons to check, one by one:

1. **Twins.** Two columns say nearly the same. Their sum is steady, and the split between them swings. Look at the sum before you look at the parts.
2. **Bunched ratings.** All examples lie in one place, and the question is far away.
3. **An impossible number.** 50 stars out of 5. Misses are squared, so one absurd value outweighs a hundred normal ones.
4. **Repeats.** One rating is stored hundreds of times, and counts hundreds of times.
5. **The wrong pull.** Without any, a single rating shouts. With far too much, nobody is heard.

And one that doesn’t jump at all: a line where a curve is needed. It’s wrong in the same way every week.

The quickest test for the first four is the same: leave the suspicious rating out, with all its copies, and fit again. If the answer jumps back, you’ve found what it hangs on. That still isn’t the cause. The cause is what let it swing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Anscombe’s quartet](https://en.wikipedia.org/wiki/Anscombe%27s_quartet) on Wikipedia: four sets of dots with the same best line. In one of them, a single dot decides everything.
