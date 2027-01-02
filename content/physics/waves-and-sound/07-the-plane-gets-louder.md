---
slug: the-plane-gets-louder
title: The plane gets louder
objectives:
- Say why a canceling earbud makes a noise louder
- Point to the line that backs your claim
- Say which result would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: louder-with-canceling
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plane   120 Hz, height 4
  - mic     heard = 4
  - chip    copy = heard
  - ear     height 8
  solved:
  - 'A smaller case: a noise of 2, and at the ear it’s 4.'
  - Something adds 2. The loudspeaker is the only other thing that plays.
  - 'So look for what makes the copy help the noise: its sign, its moment or its height. Then change only that,
    and measure again.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The copy isn’t turned over
    wrong:
    - t: The copy comes too late
      note: Line 3 doesn’t say anything about a delay.
    - t: The copy is far too strong
      note: It’s 4, just like the noise.
    - t: The plane got louder at that moment
      note: Line 1 says 4, before and after.
    reply: 4 and 4 push the same way.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 are as they should be. Line 4 shows that something is wrong, not why.
    isLog: true
    reply: The copy has the same sign as the noise.
  - kind: fix
    ask: 'Your fix: what should the chip play?'
    text: copy = {{-heard}}
    tiles:
    - t: 2 * heard
      note: Then it’s 12 at the ear.
    - t: heard / 2
      note: 'Better, but still louder than without it: 6.'
    typed:
    - copy = -1 * heard
    - copy = 0 - heard
    slips:
    - t: copy = 0
      note: Then nothing is canceled. It stays at 4.
    reply: Turned over, it pulls where the noise pushes. 4 − 4 = 0.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the minus in place, it’s still 8
    wrong:
    - t: With the minus in place, it’s 0
      note: That’s what you expect.
    - t: With the earbuds off, it’s 4
      note: That only says how loud the plane is.
    reply: Then the sign wasn’t the cause.
  prompt: 'A passenger writes: “I press the button for silence, and the plane gets twice as loud! The earbuds are
    brand new.”'
  reference_answer: 4 + 4 = 8. Without the minus, the copy doubles the noise.
  difficulty: 4
- key: louder-with-canceling-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plane   120 Hz, wave 8.3 ms, height 4
  - chip    copy turned over, height 4
  - chip    wait = 4 ms
  - ear     height 8
  solved:
  - 'A smaller case: a noise of 2, and at the ear it’s 4.'
  - Something adds 2. The loudspeaker is the only other thing that plays.
  - 'So look for what makes the copy help the noise: its sign, its moment or its height. Then change only that,
    and measure again.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The copy comes half a wave too late
    wrong:
    - t: The copy isn’t turned over
      note: Line 2 says that it is.
    - t: The copy is too weak
      note: Too weak would still help a bit.
    - t: The plane is louder than last time
      note: Line 1 says 4. At the ear it’s 8.
    reply: 4 ms is about half of 8.3 ms.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 are fine. Line 4 shows that something is wrong, not why.
    isLog: true
    reply: One wave takes 8.3 ms. 4 ms is about half of it.
  - kind: fix
    ask: 'Your fix: how long may the chip wait?'
    text: wait = {{0.1}} ms
    tiles:
    - t: '2'
      note: That’s a quarter of a wave. It’s still louder than without the copy.
    - t: '4.2'
      note: That’s even closer to half a wave.
    slips:
    - t: wait = 8
      note: Nearly a whole wave. That works for this hum, but not for anything that changes.
    reply: 0.1 of 8.3 ms is about 1% of a wave. The old version was that fast.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With 0.1 ms, it’s still 8
    wrong:
    - t: With 0.1 ms, it’s nearly 0
      note: That’s what you expect.
    - t: With 4 ms, it’s 8 again
      note: That speaks for you.
    reply: Then the delay wasn’t the cause.
  prompt: 'A passenger writes: “Since the last update, they make the plane louder. Before that, they were great.”'
  reference_answer: 'Turned over and half a wave late: top meets top again, 4 + 4 = 8.'
  difficulty: 4
  case_of: louder-with-canceling
- key: louder-with-canceling-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plane   120 Hz, wave 8.3 ms, height 4
  - chip    wait = 0.1 ms
  - chip    copy = -3 * heard
  - ear     height -8
  solved:
  - 'A smaller case: a noise of 2, and at the ear it’s 4.'
  - Something adds 2. The loudspeaker is the only other thing that plays.
  - 'So look for what makes the copy help the noise: its sign, its moment or its height. Then change only that,
    and measure again.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The copy is far too strong
    wrong:
    - t: The copy isn’t turned over
      note: There’s a minus in line 3.
    - t: The copy comes too late
      note: Line 2 says 0.1 ms. One wave takes 8.3 ms.
    - t: The microphone hears too little
      note: It hears 4, just like the ear would.
    reply: −12 against 4.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 are fine. Line 4 shows that something is wrong, not why.
    isLog: true
    reply: 3 times the noise, turned over. 4 − 12 = −8.
  - kind: fix
    ask: 'Your fix: how strong should the copy be?'
    text: copy = {{-1}} * heard
    tiles:
    - t: '-2'
      note: 4 − 8 = −4. As loud as without it.
    - t: '3'
      note: That’s 16 at the ear. The minus is needed.
    typed:
    - copy = -heard
    slips:
    - t: copy = 0 * heard
      note: Then it stays at 4.
    reply: 'Just as high as the noise: 4 − 4 = 0.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - At −1, it’s still 8
    wrong:
    - t: At −1, it’s 0
      note: That’s what you expect.
    - t: At −2, it’s 4
      note: 'That fits: 4 − 8 = −4.'
    reply: Then the strength wasn’t the cause.
  prompt: 'A passenger writes: “I set canceling to maximum. Now it’s worse than without it!”'
  reference_answer: '4 − 12 = −8: twice as high as the noise, and upside down.'
  difficulty: 4
  case_of: louder-with-canceling
- key: louder-or-not
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - off     plane 8, voice 2
  - button  canceling on
  - on      plane 1, voice 2
  solved:
  - 'A smaller case: you turn off the fridge, and now you hear the clock.'
  - The clock ticks as before. It’s the hum that went away.
  - 'So compare each sound with itself: before and after.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The voice only stands out
    wrong:
    - t: The chip adds to the voice
      note: 'Compare the voice in both lines: 2 and 2.'
    - t: The plane drowns out the copy
      note: 'The copy works: 8 became 1.'
    - t: The neighbor talks louder now
      note: The microphone says 2, both times.
    reply: The plane went down, the voice stayed.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 is how it was before. Which line shows what the button did?
    isLog: true
    reply: Voice 2, as before. Plane 1, and before that it was 8.
  - kind: number
    ask: The voice was a quarter as high as the plane. How many times as high is it now?
    right: 2
    slips:
    - t: 1
      note: Voice 2, plane 1.
    - t: 0.25
      note: That was before.
    reply: 2 ÷ 1 = 2. No wonder that you hear it.
  prompt: 'A passenger writes: “With canceling on, my neighbor’s voice gets louder. It has to be a bug.”'
  reference_answer: Nothing got louder. The hum is gone, so you notice the rest. It’s not a bug.
  difficulty: 4
- key: louder-or-not-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - row 12  plane 4, at the ear 0
  - row 30  plane 7, at the ear 3
  - 'chip    highest copy: 4'
  solved:
  - 'A smaller case: you turn off the fridge, and now you hear the clock.'
  - The clock ticks as before. It’s the hum that went away.
  - 'So compare each sound with itself: before and after.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The noise is higher than the copy can get
    wrong:
    - t: The earbuds broke on the way to row 30
      note: 'They still do all they can: 4.'
    - t: The copy comes too late in row 30
      note: It takes the full 4 away from 7.
    - t: The plane is quieter in row 30
      note: Line 2 says 7.
    reply: Row 30 is beside the engine.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 show what happened. Which line says why there can’t be more?
    isLog: true
    reply: More than 4 isn’t possible. 7 − 4 = 3 is left.
  - kind: number
    ask: How high would the copy have to get for silence in row 30?
    right: 7
    slips:
    - t: 3
      note: That’s what’s missing.
    - t: 4
      note: That’s what it can do now.
    reply: As high as the noise.
  prompt: 'A passenger writes: “In row 12 I had silence. In row 30 they hum. They must have broken on the way.”'
  reference_answer: A small loudspeaker has a limit. Above it, some of the noise is left. But it’s still less than
    without it.
  difficulty: 4
  case_of: louder-or-not
- key: louder-or-not-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plane   4 on both sides
  - chips   copy -4 on both sides
  - ears    left 3, right 0
  - 'tips    left: loose, 1 of 4 gets in'
  solved:
  - 'A smaller case: you turn off the fridge, and now you hear the clock.'
  - The clock ticks as before. It’s the hum that went away.
  - 'So compare each sound with itself: before and after.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The copy leaks out on the left
    wrong:
    - t: The left microphone is deaf
      note: It heard 4, as the right one did.
    - t: The left copy has the wrong sign
      note: Then it would be more than 4 at the ear.
    - t: The plane is louder on the left
      note: 4 on both sides.
    reply: The plug sits loosely.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 to 3 are equal for both ears, or show only what you hear. Which line says why?
    isLog: true
    reply: Only 1 of 4 gets to the eardrum.
  - kind: number
    ask: How many percent of the copy get lost on the left?
    right: 75
    slips:
    - t: 25
      note: That’s what gets to the eardrum.
    - t: 3
      note: 3 of 4. In percent?
    reply: 3 of 4.
  prompt: 'A passenger writes: “The left one is broken. I hear the plane there, and on the right it’s quiet.”'
  reference_answer: Push it in firmly or take a bigger tip. The chip is fine.
  difficulty: 4
  case_of: louder-or-not
- key: which-line-decides
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 120 Hz    at the ear 1
  - 500 Hz    at the ear 3
  - 2000 Hz   at the ear 8
  - battery   80%
  solved:
  - 'A smaller case: you think the cable is broken. Your log says “new cable: works” and “new battery: no change”.'
  - The battery says nothing about the cable. The new cable does.
  - Look for the line where only your suspect was changed.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: Low tones work, and the battery has nothing to do with it. Where would a slow chip show first?
    isLog: true
    reply: At 2000 Hz the waves are short, so the same delay is a big part of one.
  - kind: choice
    ask: Which test would settle it?
    right:
    - Make the chip faster, and try 2000 Hz again
    wrong:
    - t: Charge the battery, and try 120 Hz again
      note: Both tell you nothing about the speed of the chip.
    - t: Play the 2000 Hz twice as high
      note: Then it’s 16 instead of 8, for any cause.
    reply: Change only what you suspect, and look where it hurt.
  prompt: 'You claim: **“The chip is too slow for high tones.”** It gets every noise at a height of 4.'
  reference_answer: 'The higher the tone, the worse it gets. That fits a fixed delay, and it doesn’t fit a wrong
    sign: that would hurt at 120 Hz, too.'
  difficulty: 3
- key: which-line-decides-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - left bud, left ear     loud
  - right bud, right ear   quiet
  - left bud, right ear    loud
  - new battery            no change
  solved:
  - 'A smaller case: you think the cable is broken. Your log says “new cable: works” and “new battery: no change”.'
  - The battery says nothing about the cable. The new cable does.
  - Look for the line where only your suspect was changed.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: 'Lines 1 and 2 fit both: a bad earbud and a bad ear. The battery is no suspect.'
    isLog: true
    reply: The trouble moved along with the earbud.
  - kind: choice
    ask: And if it had been quiet in line 3?
    right:
    - Then the cause would be your left ear
    wrong:
    - t: Then the left earbud would be broken for sure
      note: It would have worked there.
    - t: Then the battery would be the cause
      note: Nobody touched the battery there.
    reply: Swap one thing, and see whether the trouble moves with it.
  prompt: 'You claim: **“It’s the left earbud, not my left ear.”**'
  reference_answer: Swapping splits two causes that always came together before.
  difficulty: 3
  case_of: which-line-decides
- key: which-line-decides-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - May 2, old version   at the ear 1
  - May 3, new version   at the ear 8
  - May 3, old again     at the ear 1
  - May 4, new battery   at the ear 8
  solved:
  - 'A smaller case: you think the cable is broken. Your log says “new cable: works” and “new battery: no change”.'
  - The battery says nothing about the cable. The new cable does.
  - Look for the line where only your suspect was changed.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: Lines 1 and 2 show that it got worse on May 3. Much else may have changed that day. Which line rules that
      out?
    isLog: true
    reply: The same day, the same plane, only the version is different.
  - kind: choice
    ask: Which result would speak against you?
    right:
    - The old version is just as loud on that day
    wrong:
    - t: The new version is loud on another day, too
      note: That speaks for you.
    - t: Other people have the new version, too
      note: That alone says nothing. What do they hear?
    reply: Then it wasn’t the update, but something about May 3.
  prompt: 'You claim: **“The update did it.”**'
  reference_answer: Before and after isn’t enough. Going back to the old version is the test.
  difficulty: 3
  case_of: which-line-decides
- key: plane-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'You say: “The copy isn’t turned over. That’s why the plane is louder.”'
  reference_answer: Say what you think, point to what shows it, and say what would change your mind.
  difficulty: 1
  text: That’s your {{claim}}. The log line “copy = heard” is your {{evidence}}. And “with a minus it’s still loud”
    is the result that would {{prove you wrong}}.
  decoys:
  - fix
  - guess
  - back you up
- key: plane-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: An earbud makes things worse. In which order do you go about it?
  reference_answer: Claim, evidence, fix, test. If you change two things at once, you won’t know which one it was.
  difficulty: 1
  items:
  - Say what you think is wrong
  - Point to the line in the log that shows it
  - Change only that
  - Measure again, and see if it is gone
- key: plane-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The noise is at 6. At the ear you measure 9. You claim that the copy has the wrong sign. How high must
    the copy be, if you’re right?
  reference_answer: 6 + 3 = 9. With a minus, 3 would be left.
  difficulty: 2
  answer: 3
  tolerance: 0
- key: plane-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'An earbud makes a hum twice as loud. Two suspects: a wrong sign, or a delay of half a wave. Which one
    fits the result?'
  reference_answer: A wrong sign hurts every tone equally. A delay hurts the short waves first.
  difficulty: 3
  groups:
    A wrong sign:
    - All tones are twice as loud, low and high
    A delay:
    - Low tones are quiet, high ones are loud
    - A faster chip makes it better
  replies:
  - piece: A faster chip makes it better
    note: A faster chip can’t change a sign.
- key: plane-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: “Since I water it every day, my plant has yellow leaves. It’s the water.” Which result would speak against
    that?
  reference_answer: If it happens without much water, the water isn’t the cause.
  difficulty: 3
  options:
  - text: A plant with less water turns yellow, too
    correct: true
  - text: The leaves get more and more yellow
    note: That fits the claim.
  - text: The soil in the pot is wet all day long
    note: That fits the claim as well.
- key: plane-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: 'You claim: “Their earbud gets louder because the tip sits loosely.” Which results speak for you, and
    which against?'
  reference_answer: If the cure works, the claim stands. If the same looseness does no harm elsewhere, it’s in trouble.
  difficulty: 3
  groups:
    For you:
    - Pushed in firmly, it gets quiet
    - With a bigger tip, it gets quiet
    Against you:
    - Pushed in firmly, it is as loud as before
    - The other bud sits just as loosely and is quiet
  replies:
  - piece: The other bud sits just as loosely and is quiet
    note: Then a loose tip alone doesn’t make it loud.
---

## The plane gets louder {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

You’re on the support team for a pair of earbuds. They should cancel the noise of a plane. Since this morning, the reports don’t stop.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In the logs, **height** is how high a wave is, and **at the ear** is what’s left when noise and copy have met.

<!-- task: louder-with-canceling -->

<!-- task: louder-or-not -->

<!-- task: which-line-decides -->

### Case closed
Three things make a copy go bad: the sign, the moment and the strength. Each one leaves its own trace in the log.

And sometimes nothing got louder. It only got quieter around it.

## When a copy makes it worse {#full-incident}
<!-- locator: Full text -->

An earbud cancels a noise with its upside-down copy. If the plane gets louder, the copy is helping the noise. There are only three ways to get there:

- **The sign.** The copy isn’t turned over. Then every tone gets louder, low and high.
- **The moment.** The copy comes late. Then the high tones get louder first, because their waves are short. A deep hum may still be fine.
- **The strength.** The copy is more than twice as high as the noise. Then what’s left is upside down, and higher than before.

So one measurement isn’t enough. Try a low tone and a high one. If only the high one is loud, it’s the delay.

**Compare each sound with itself.** When the hum is gone, a voice seems louder, though it’s as high as before. That’s not a bug. The same goes for a seat beside the engine: some noise is left there, but less than without the earbuds.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Superposition and Interference](https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference) in College Physics 2e by OpenStax, a free textbook.
