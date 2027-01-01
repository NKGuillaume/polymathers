---
slug: the-friends-who-dont-match
title: The friends who don’t match
objectives:
- Say in one sentence what an app got wrong
- Point to the one line of a log that backs you up
- Fix the cause, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: far-apart
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - priya    joined 2 weeks ago, 31 ratings
  - tastes   maya [5, 1]  priya [10, 2]  leo [1, 4]
  - result   maya to priya 5.1, maya to leo 5.0
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the app got wrong.
  - Find the line that best separates your claim from the others.
  - Fix the cause, for everyone.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Same mix, bigger numbers
    wrong:
    - t: Their tastes really differ
      note: Turn both into arrows first. Do they?
    - t: Priya’s two places are swapped
      note: A swap of [5, 1] gives [1, 5]. Compare that with the log.
    - t: Priya hasn’t rated enough
      note: The count alone cannot settle that. Can you explain the ranking using just the scores on file?
    reply: Both numbers in Priya’s profile are twice Maya’s.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 3 is the complaint again, in numbers. Lines 1 and 4 don’t say anything about taste.
    reply: 'Priya’s list is exactly 2 × Maya’s: one line, two lengths.'
    isLog: true
  - kind: fix
    ask: 'Your fix: compare people by mix.'
    text: 'measure = {{"angle"}}   # was "distance"'
    tiles:
    - t: '"length"'
      note: Priya’s arrow is twice as long, so they’d still look different.
    - t: '"distance"'
      note: That’s the measure that got it wrong.
    reply: Angle compares people by mix.
    typed:
    - measure = "angle"
    - measure = "cosine"
    slips:
    - t: measure = "length"
      note: Priya’s arrow is twice as long, so they’d still look different.
    - t: priya = priya / 2
      note: It fixes Priya and nobody else who rates high.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Leo still ranks first on these same lists
    wrong:
    - t: Leo’s distance to Maya changes along with Priya’s
      note: It should. Everyone is measured the new way.
    - t: Priya rates another film
      note: That tells you nothing about the fix.
    reply: Maya and Priya should have angle 0°. If Leo wins, check which lists and measure the ranking actually
      used.
  format: steps
  prompt: 'Maya writes: “Priya and I love the same films. You say we’re far apart, and that I’m closer to Leo.”'
  reference_answer: '[10, 2] is [5, 1] doubled. Angle sees one direction, distance sees a gap.'
  difficulty: 4
- key: far-apart-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - import   40 films, 0 errors
  - fields   ours [A, R], partner [R, A]
  - 'leo      taste [1, 4], top pick: Blast Off'
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the app got wrong.
  - Find the line that best separates your claim from the others.
  - Fix the cause, for everyone.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The partner lists romance first
    wrong:
    - t: Leo’s taste has changed
      note: It still says [1, 4].
    - t: Long films are winning again
      note: The log gives no running times. Check what the two columns mean.
    - t: Forty films is too many
      note: The number of films doesn’t change their order.
    reply: Their first place means romance, and ours means action.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 3 is the complaint again. Line 1 says nothing crashed, which isn’t the same as nothing’s wrong.
    reply: The headers settle the order. One reversed pair of scores alone could be a coincidence.
    isLog: true
  - kind: fix
    ask: 'Your fix: `sent` is the partner’s list, [romance, action]. Store it in our order.'
    text: film = [sent[1], {{sent[0]}}]
    tiles:
    - t: '0'
      note: That deletes the partner’s romance number.
    - t: sent[1]
      note: That stores action twice.
    reply: Now action stands first, as in our own list.
    typed:
    - film = sent[::-1]
    slips:
    - t: film = [sent[0], 0]
      note: That deletes one of the partner’s numbers.
    - t: film = [-sent[0], sent[1]]
      note: That turns romance into its opposite.
    - t: film = [sent[0], sent[1]]
      note: That’s the partner’s order, unchanged.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A partner row [3, 1] still loads as [3, 1]
    wrong:
    - t: The next 40 partner films take twice as long to load
      note: Speed says nothing about order.
    - t: Leo rates something new
      note: That changes Leo, not the import.
    reply: The imported row should read [1, 3]. Use unequal entries so a missed swap is visible.
  format: steps
  prompt: 'Support writes: “We copied 40 partner rows as sent. Now romance fans get car chases. A means action and
    R means romance.”'
  reference_answer: The partner’s first place means romance. Swap the two places when the films come in.
  difficulty: 4
  case_of: far-apart
- key: jumped-the-line
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - tess     action 3, romance 4
  - 'change   new column added last night: stunts'
  - columns  action 4 2 0 5, stunts 4 2 0 5
  - picks    yesterday Paris Rain, today Crash Kiss
  solved:
  - Say in one sentence what the app got wrong.
  - Find the line that best separates your claim from the others.
  - Fix the cause, for everyone.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Action is being counted twice
    wrong:
    - t: Tess likes action more now
      note: Her list still says 3 and 4.
    - t: The new column is too small
      note: Size isn’t the problem. Look at what’s in it.
    - t: Action and romance got swapped
      note: Then a romance-heavy taste would have flipped. It hasn’t.
    reply: Stunts is a copy, so action gets two votes.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 2 tells you when it started. Another line tells you why.
    reply: The two columns match film by film. It’s a spare.
    isLog: true
  - kind: fix
    ask: 'Your fix: keep only the columns you need.'
    text: columns = ["action", {{"romance"}}]
    tiles:
    - t: '"stunts"'
      note: Romance is the one you can’t lose.
    - t: '"action"'
      note: Action would still get two votes.
    reply: One vote each for action and romance.
    typed:
    - columns = ["romance", "action"]
    - columns = ["stunts", "romance"]
    - columns = ["romance", "stunts"]
    slips:
    - t: columns = ["action", "romance", "stunts", "stunts"]
      note: Now action gets three votes.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Crash Kiss still wins without stunts
    wrong:
    - t: Tess watches Crash Kiss tonight and gives it 5 stars
      note: She might. That doesn’t test the ranking.
    - t: The page gets faster
      note: Nice, but it isn’t evidence.
    reply: Then the copy wasn’t the cause.
  format: steps
  prompt: 'Tess writes: “Paris Rain was my top pick for weeks. Today it’s Crash Kiss. I didn’t change anything.”'
  reference_answer: Stunts repeats action, so action votes twice. Drop the copy.
  difficulty: 4
- key: jumped-the-line-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - zoe      signed up on a phone
  - taste    zoe [0, 0], length 0
  - scores   nan nan nan nan
  - server   answered in 40 ms
  solved:
  - Say in one sentence what the app got wrong.
  - Find the line that best separates your claim from the others.
  - Fix the cause, for everyone.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Zoe has no direction yet
    wrong:
    - t: Zoe dislikes everything
      note: Then she’d have negative numbers.
    - t: The phone app is broken
      note: It’s showing exactly what it was sent.
    - t: The films have no scores
      note: The same films score fine for Maya.
    reply: She hasn’t rated anything, so there’s no arrow.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: 'Line 3 is the complaint again. `nan` means “not a number”: it’s what you get for 0 divided by 0. Another
      line says why.'
    reply: A length of 0 means dividing by 0.
    isLog: true
  - kind: fix
    ask: 'Your fix: `popular()` lists what everyone’s watching. Use it for people with no arrow.'
    text: picks = {{popular}}() if length(zoe) == 0 else similar(zoe)
    tiles:
    - t: similar
      note: That still divides by a length of 0.
    - t: random
      note: Any film at all isn’t much of a welcome.
    reply: '`popular()` lists what everyone’s watching, which works for people with no arrow.'
    typed:
    - picks = similar(zoe) if length(zoe) > 0 else popular()
    - picks = similar(zoe) if length(zoe) != 0 else popular()
    slips:
    - t: zoe = [1, 1]
      note: That invents a taste for her.
    - t: zoe = maya
      note: Now Zoe gets Maya’s films.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - She rates five films, still blank
    wrong:
    - t: She rates nothing all week, and it stays blank
      note: Then nothing gets tested.
    - t: Maya’s scores change
      note: Maya was never affected.
    reply: Then the missing direction wasn’t the cause.
  format: steps
  prompt: 'Zoe writes: “I just joined. Every film shows a blank where the match should be.”'
  reference_answer: A new customer is [0, 0], and nobody can divide by a length of 0. Show what’s popular instead.
  difficulty: 4
  case_of: jumped-the-line
- key: evidence-or-noise
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - monday    search 0.2 s, 900 visitors
  - tuesday   update installed
  - wednesday search 1.4 s, 910 visitors
  - thursday  nice weather
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: That line would look the same if the update were innocent.
    reply: After the update the search took 1.4 s, with about as many visitors.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Without the update it’s still 1.4 s
    wrong:
    - t: Fewer people visit on Friday
      note: That says nothing about speed after an update.
    - t: The update changed 300 files, more than ever before
      note: Size isn’t a cause.
    reply: Then something else slowed it down.
  format: steps
  prompt: '**Claim:** the update made the search slower.'
  reference_answer: After the update the search took 1.4 s, with about as many visitors.
  difficulty: 3
- key: evidence-or-noise-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - visitors  4,000 opened the page
  - failed    Ana@Mail.com, BO@mail.com, Cy@Mail.com
  - server    no crashes
  - page      new button color since May
  solved:
  - Read the claim.
  - 'Ask of each line: would it look the same if the claim were false?'
  - Only a line that would look different is evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: That line would look the same if capitals were fine.
    reply: Every failed address has capitals in it.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - ana@mail.com fails as well
    wrong:
    - t: BO tries again tomorrow
      note: Same address, same test. Nothing new.
    - t: Fewer visitors next week
      note: That doesn’t test the capitals.
    reply: Then capitals aren’t what stops people.
  format: steps
  prompt: '**Claim:** the login page loses people who type their email with capitals.'
  reference_answer: Every failed address has capitals in it.
  difficulty: 3
  case_of: evidence-or-noise
- key: evidence-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Claim:
    - It’s slow because nothing gets stored for reuse
    Evidence:
    - 'The log says: 0 stored results used'
    Would prove it wrong:
    - With storing switched on, it’s just as slow
  format: sort
  prompt: Notes from a team whose search got slow. What is each note?
  reference_answer: A claim can be tested, evidence comes from the log, and the last kind says in advance what would
    sink the claim.
  difficulty: 2
- key: evidence-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  groups:
    Backs it up:
    - zoe [0, 0], length 0
    Says the complaint again:
    - 'scores: none shown'
    Noise:
    - server answered in 40 ms
    - zoe uses a phone
  replies:
  - piece: 'scores: none shown'
    note: It shows that something broke, not why.
  format: sort
  prompt: |-
    Zoe is new and writes: “I get no scores.”

    **Claim:** the app divides by 0 for new customers. Sort the log lines.
  reference_answer: The cause is a length of 0. The missing scores are only what it leads to.
  difficulty: 2
- key: evidence-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Fixes the cause:
    - Compare by angle
    Hides it:
    - Halve Priya’s ratings
    - Never show a distance above 5
    - Tell Priya to rate lower
  replies:
  - piece: Halve Priya’s ratings
    note: The next person who rates high has the same trouble.
  format: sort
  prompt: People who rate high look far from everyone. Which changes fix the cause, and which only hide it?
  reference_answer: A fix that works for one name isn’t a fix.
  difficulty: 3
- key: evidence-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: The soil at the bottom is soaking wet
    correct: true
  - text: The plant was cheap
    note: That doesn’t test the claim.
  - text: The leaves are brown, and some have fallen off
    note: Brown leaves come with too little water and with too much.
  format: choice
  prompt: “My plant died because I watered it too little.” What would prove that wrong?
  reference_answer: Wet soil can’t come from too little water.
  difficulty: 3
- key: evidence-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: Whether the partner sends minutes
    correct: true
  - text: Whether the server is fast enough
    note: Speed doesn’t change a distance.
  - text: Whether they really watch that much
    note: Sixty times more than anyone? Look at the change first.
  format: choice
  prompt: 'Since last night, a partner’s customers look about 60 times further away than everyone else. Yesterday’s
    change: their viewing times were added. What do you check first?'
  reference_answer: Our lists are in hours, and an hour has 60 minutes. The number points at the units.
  difficulty: 3
---
## Something’s off with the matches {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

No new ideas here, just a broken app. You’ll say what’s wrong, point to what shows it, fix it, then say what would prove you wrong.

<!-- task: far-apart -->

<!-- task: jumped-the-line -->

<!-- task: evidence-or-noise -->

### Case closed
You made a claim, backed it with a line from the log, fixed it, and said what would change your mind.

Before you trust any score, ask what it counts and what it ignores.

## Claim, evidence, fix, test {#full-incident}
<!-- locator: Full text -->

When an app gives a wrong answer, four short steps keep you honest.

1. **Claim.** Say in one sentence what went wrong. “The app measures distance, so doubling Maya’s profile makes a matching mix look far away.” One sentence, one cause.
2. **Evidence.** Find the line that best separates your claim from the others. From Maya to Priya the gap is [5, 1], about 5.1 long. From Maya to Leo it’s [−4, 3], exactly 5 long. That predicts the ranking in the log.
3. **Fix.** Repair the cause for everybody. Halving Priya’s numbers makes one ticket go away and leaves the next person who rates high with the same trouble.
4. **Test.** Before you ship, say what would prove you wrong. Keep the profiles fixed. Priya should tie Maya at 0° and beat Leo. If Leo still wins, the change alone hasn’t fixed the ranking. If you can’t name such a result, you don’t have a claim yet.

The log lines that sound busy are often noise. “Answered in 40 ms” and “0 errors” say that the program ran. They don’t say that it was right.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Effective troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) in Site Reliability Engineering, a free book by engineers at Google. It uses the same loop on much bigger systems.
