---
slug: twice-as-far-on-a-slower-laptop
title: Half as far on a slower laptop
objectives:
- Say in one sentence what a game gets wrong
- Point to the line of a log that backs you up
- Fix the cause for every computer, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: slower-laptop
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - server  answered in 30 ms
  - step    x = x + v
  - friend  10 frames a second, 120 m
  - laptop  5 frames a second, 60 m
  - both    v = 6, key held for 2 s
  solved:
  - 'Another game: a tap drips 1 drop in every frame, and the fast computer fills its cup sooner.'
  - 'Claim: it counts frames, not time. The line that says “+1 each frame” shows it.'
  - '“The fast cup is full” only repeats the complaint. Fix: drops per second × dt.'
  - If the cups still fill at different times, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - It moves 6 m in every frame
    wrong:
    - t: The frame time is multiplied in twice
      note: Then the slower laptop would get further, not less far.
    - t: The laptop has a lower v than the friend
      note: Line 5 says 6 for both.
    - t: The server answers the laptop too slowly
      note: 30 ms is quick, and the step doesn’t ask the server.
    reply: It should be 6 m in every second. Twice as many frames, twice as many steps.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Lines 3 and 4 are the complaint in numbers. Lines 1 and 5 are the same for both.
    reply: x is in meters and v in m/s. They can’t be added.
    isLog: true
  - kind: fix
    ask: 'Your fix: one frame’s worth of meters.'
    text: x = x + {{v * dt}}
    tiles:
    - t: v * dt * dt
      note: 'Now the laptop gets twice as far: 2.4 m and 1.2 m.'
    - t: v * 2
      note: That helps the laptop and makes the friend’s character fly.
    reply: Now both get 12 m.
    typed:
    - x = x + v * dt
    - x += v * dt
    - x = x + dt * v
    slips:
    - t: x = x + v / 2
      note: Both get slower, and one still gets twice as far.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The laptop still falls behind
    wrong:
    - t: The friend’s character slows down
      note: 'It should: it was ten times too fast.'
    - t: The laptop still draws fewer frames
      note: It always will. That isn’t the bug.
    reply: If both frame rates give the same distance, the claim holds.
  prompt: 'A player writes: “My laptop is slower than my friend’s computer. With the same key, my character gets
    only half as far!”'
  reference_answer: Without dt, the computer that draws more frames moves more. With v × dt, both get 12 m.
  difficulty: 4
- key: slower-laptop-2
  case_of: slower-laptop
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - sister  10 frames a second, 1.2 m
  - tablet  5 frames a second, 2.4 m
  - both    v = 6 m/s, key held for 2 s
  - step    x = x + v * dt * dt
  - server  no errors tonight
  solved:
  - 'Another game: a tap drips 1 drop in every frame, and the fast computer fills its cup sooner.'
  - 'Claim: it counts frames, not time. The line that says “+1 each frame” shows it.'
  - '“The fast cup is full” only repeats the complaint. Fix: drops per second × dt.'
  - If the cups still fill at different times, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - dt is multiplied in twice
    wrong:
    - t: The tablet runs the loop more often
      note: 'It runs it half as often: 5 times a second, not 10.'
    - t: The tablet uses a higher v
      note: Both have 6 m/s.
    - t: The frame time is left out
      note: Then the slower tablet would get half as far, not twice.
    reply: 'A frame twice as long counts four times, and there are half as many: twice as far.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 and 2 repeat the complaint in numbers. Line 3 is the same for both, and line 5 only says that
      nothing crashed.
    reply: m/s × s × s isn’t meters. A unit check finds this one in ten seconds.
    isLog: true
  - kind: fix
    ask: 'Your fix: one frame’s worth of meters.'
    text: x = x + {{v * dt}}
    tiles:
    - t: v
      note: 'Without dt, the slower tablet gets half as far: 60 m and 120 m.'
    - t: v * dt * dt / 2
      note: Still twice as far on the tablet, only less on both.
    reply: 'Now both get 12 m: 6 m/s for 2 s.'
    typed:
    - x = x + v * dt
    - x += v * dt
    - x = x + dt * v
    slips:
    - t: x = x + v * dt * 2
      note: Better units, but everybody runs twice as fast.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The two still get different distances
    wrong:
    - t: Both now get further than before
      note: They should. 6 m/s for 2 s is 12 m.
    - t: The tablet still draws fewer frames
      note: It always will. That isn’t the bug.
    reply: Then something else would depend on the computer.
  prompt: 'The fix is out. Now a player writes: “On my old tablet the character gets twice as far as on my sister’s,
    with the same key!”'
  reference_answer: dt went in twice, so longer frames counted too much. With v × dt both computers get 12 m.
  difficulty: 4
- key: slower-laptop-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - both    a = 2 m/s², from rest, 1 s
  - friend  10 frames, ends at 20 m/s
  - laptop  5 frames, ends at 10 m/s
  - step    v = v + a
  - step    x = x + v * dt
  solved:
  - 'Another game: a tap drips 1 drop in every frame, and the fast computer fills its cup sooner.'
  - 'Claim: it counts frames, not time. The line that says “+1 each frame” shows it.'
  - '“The fast cup is full” only repeats the complaint. Fix: drops per second × dt.'
  - If the cups still fill at different times, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - It gains 2 m/s in every frame
    wrong:
    - t: The laptop has a smaller a
      note: Line 1 says 2 m/s² for both.
    - t: The position forgets the frame time
      note: Line 5 uses dt once, as it should.
    - t: The laptop’s kart is heavier
      note: Nothing in the log is about weight.
    reply: It should be 2 m/s in every second. More frames, more gains, and even 10 m/s is too much for 1 s.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 2 and 3 are the complaint in numbers. Line 1 is the same for both, and line 5 is fine.
    reply: v is in m/s and a in m/s². They can’t be added.
    isLog: true
  - kind: fix
    ask: 'Your fix: one frame’s worth of speed.'
    text: v = v + {{a * dt}}
    tiles:
    - t: a / dt
      note: Dividing by a tenth makes it ten times bigger.
    - t: a * dt * dt
      note: That’s in meters, not in m/s.
    reply: Both end at 2 m/s after one second.
    typed:
    - v = v + a * dt
    - v += a * dt
    - v = v + dt * a
    slips:
    - t: v = a * dt
      note: That throws away the speed it had.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The karts still end at different speeds
    wrong:
    - t: Both karts are slower than before
      note: 'They should be: 2 m/s² for 1 s gives 2 m/s.'
    - t: The laptop still draws 5 frames
      note: It always will. That isn’t the bug.
    reply: If both end at 2 m/s, the claim holds.
  prompt: 'A player writes: “On my laptop the kart picks up speed half as fast as on my friend’s computer.”'
  reference_answer: An acceleration is for a whole second. Each frame gets its share, a × dt, and then every computer
    ends at 2 m/s.
  difficulty: 4
  case_of: slower-laptop
- key: everywhere-the-same
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - level   street, speed sign says 36
  - 'change  yesterday: v = sign'
  - step    x = x + v * dt
  - 'frames  10 and 5 a second: same'
  solved:
  - 'Another game: every door opens 60 times too late, on every computer.'
  - Frames can’t be it, because all computers agree. So look for a unit or a formula.
  - A line says “delay = minutes”, and the timer counts seconds. That line is your evidence.
  - If a door with the right unit still opens late, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The sign is in km/h, and the game takes it as m/s
    wrong:
    - t: The frame time is missing in the step
      note: Then the two computers would differ. Line 4 says they don’t.
    - t: The karts accelerate too long
      note: The step uses one steady v.
    - t: The street is too short
      note: A short street doesn’t change the speed.
    reply: 36 km/h is only 10 m/s.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 shows the number, not what was done with it. Line 3 is right, and line 4 clears the frame time.
    reply: The change came yesterday, and it puts a km/h number into v.
    isLog: true
  - kind: fix
    ask: 'Your fix: turn the sign into m/s.'
    text: v = {{sign / 3.6}}
    tiles:
    - t: sign * 3.6
      note: 'That makes the karts faster still: about 130 m/s.'
    - t: sign * dt
      note: dt already has its place in the step.
    reply: 36 ÷ 3.6 = 10 m/s.
    typed:
    - v = sign / 3.6
    - v = sign * 1000 / 3600
    slips:
    - t: v = 10
      note: Right for this sign, wrong for the next one.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With v = 10 the karts are still too fast
    wrong:
    - t: Another level feels slower
      note: Only levels with a sign should change.
    - t: The sign still says 36
      note: It should. Players read it in km/h.
    reply: Then the speed wouldn’t come from the sign.
  prompt: 'A tester writes: “Since yesterday the karts on the street level are far too fast. On every computer.”'
  reference_answer: Every computer shows it, so it isn’t the frame time. The sign gives km/h, and the game needs
    m/s.
  difficulty: 4
- key: everywhere-the-same-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plan    a = 4 m/s², 3 s, 18 m
  - units   checked, all fine
  - rule    x = a * t * t
  - frames  10 or 5 a second, both 36 m
  solved:
  - 'Another game: every door opens 60 times too late, on every computer.'
  - Frames can’t be it, because all computers agree. So look for a unit or a formula.
  - A line says “delay = minutes”, and the timer counts seconds. That line is your evidence.
  - If a door with the right unit still opens late, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - It ignores the slow start
    wrong:
    - t: The frame time is multiplied in twice
      note: Then the two computers would differ. Line 4 says they don’t.
    - t: The units of the rule are wrong
      note: m/s² × s × s is meters. Line 2 is right.
    - t: The plan is wrong
      note: 'From 0 to 12 m/s the average is 6, for 3 s: 18 m. The plan is right.'
    reply: 4 × 3 = 12 m/s is only its last velocity. On average it has 6.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: 'Line 2 is true and doesn’t help: units can’t see a missing half. Lines 1 and 4 are the complaint in numbers.'
    reply: This rule takes the last velocity for the whole time.
    isLog: true
  - kind: fix
    ask: 'Your fix: use the average velocity.'
    text: x = {{a * t / 2}} * t
    tiles:
    - t: a * t
      note: That’s the last velocity again.
    - t: a / 2
      note: That gives 6, and it’s no longer in meters.
    reply: '6 m/s on average, for 3 s: 18 m.'
    typed:
    - x = a * t * t / 2
    - x = a * t / 2 * t
    - x = a * t**2 / 2
    - x = 0.5 * a * t * t
    slips:
    - t: x = 18
      note: Right for this rocket only.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A second rocket misses its plan
    wrong:
    - t: The units stay the same
      note: 'They should: they were fine all along.'
    - t: The rocket lands earlier on the map
      note: 'It should: 18 m instead of 36.'
    reply: One rocket could fit by luck. A second one tests the rule.
  prompt: 'A tester writes: “The rocket always flies twice as far as the plan says. On every computer.”'
  reference_answer: From rest, the average velocity is half of the last one, so a 1/2 was missing. Units don’t show
    that, an easy case does.
  difficulty: 4
  case_of: everywhere-the-same
- key: which-line-proves-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - door    opens for a key within 1 m
  - door    at 12 m from the left edge
  - key     at 4 m from the flag
  - flag    at 8 m from the left edge
  - sound   the lock clicked
  solved:
  - 'Another claim: “the lamp is dark because it’s unplugged.”'
  - “The room is dark” fits either way. “The plug lies on the floor” is there only if you’re right.
  - 'Test: plug it in. If it stays dark, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 3 is the one that counts from somewhere else. Without it, all places would share one zero.
    reply: '4 m from the flag is 12 m from the edge: right at the door.'
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - It stays shut with the key at 12 m
    wrong:
    - t: The key has another color
      note: The rule only asks for the place.
    - t: Somebody moves the flag one meter further
      note: That changes the numbers, not the reason.
    reply: Then the zero wasn’t the trouble.
  prompt: '**Claim:** the door stays shut because the key is counted from another zero.'
  reference_answer: The key is at 4 + 8 = 12 m, where the door is. If it still doesn’t open there, the claim is
    wrong.
  difficulty: 3
- key: which-line-proves-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - ghost   start 8 m, end 2 m, 3 s
  - screen  ghost moves to the right
  - rule    v = abs(end - start) / 3
  - music   plays as it should
  solved:
  - 'Another claim: “the lamp is dark because it’s unplugged.”'
  - “The room is dark” fits either way. “The plug lies on the floor” is there only if you’re right.
  - 'Test: plug it in. If it stays dark, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 is what you see, not why. Line 1 is the same with or without the bug.
    reply: abs turns −6 into 6, so left becomes right.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - It still goes right without abs
    wrong:
    - t: A ghost that goes right is drawn correctly
      note: 'It should be: abs leaves plus alone.'
    - t: The music stops
      note: Music has nothing to do with the sign.
    reply: Then something else turns the picture around.
  prompt: '**Claim:** the ghost is drawn backward because somebody dropped the minus sign.'
  reference_answer: 2 − 8 = −6, and abs throws the sign away. Take it out, and the ghost should go left.
  difficulty: 3
  case_of: which-line-proves-it
- key: incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Say what you think is wrong
  - Find what shows it
  - Change the cause
  - Try what could prove you wrong
  prompt: Your game does something odd. Put your steps in order.
  reference_answer: Claim, evidence, fix, test.
  difficulty: 1
- key: incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'Your claim: “the clock runs slow because it counts frames.” Sort what the log says.'
  reference_answer: Evidence would be missing if the claim were false. The complaint and “it ran” are there either
    way.
  difficulty: 1
  format: sort
  groups:
    Backs the claim:
    - 'rule: clock = clock + 1 each frame'
    - 'test: at 5 frames a second it runs half as fast'
    Says nothing about why:
    - 'player: “the clock is slow!”'
    - 'game: started without an error'
- key: incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3.0
  tolerance: 0
  unit: times
  prompt: A step adds v × dt × dt. One computer draws 30 frames a second, another one 10. How many times as far
    does the slower one get?
  reference_answer: 'Each of its frames is 3 times as long and counts 9 times, with a third of the frames: 9 ÷ 3
    = 3.'
  difficulty: 2
- key: incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Fixes the cause:
    - Use the frame time once in the step
    - Compute the step from m/s and seconds
    Hides it:
    - Halve the speed on laptops
    - Tell players to buy a faster computer
  replies:
  - piece: Halve the speed on laptops
    note: The next laptop has another frame rate, and it’s wrong again.
  prompt: Karts are too fast on slow laptops. What fixes the cause, and what only hides it?
  reference_answer: A fix works for every frame rate. A patch works for the computer you looked at.
  difficulty: 3
- key: incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Bread with fresh yeast is flat as well
    correct: true
  - text: The flat bread tastes fine
    note: Taste says nothing about the yeast.
  - text: The yeast was cheap
    note: Cheap isn’t old, and it isn’t a test.
  prompt: “My bread is flat because the yeast was old.” Which result would prove that wrong?
  reference_answer: If fresh yeast gives flat bread too, the cause is something else.
  difficulty: 3
- key: incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: On a fast computer a character gets twice as far as on a slow one. Somebody changed the step to x = x
    + v * dt. Which test tells you most?
  reference_answer: The claim is about frame rates, so change only the frame rate. If the distances still differ,
    the claim was wrong.
  difficulty: 3
  format: choice
  options:
  - text: Same key, same seconds, two frame rates
    correct: true
  - text: The fast computer, played for an hour longer
    note: One frame rate can’t show a difference between two.
  - text: A new character with a higher v on both computers
    note: A higher v moves both further. It doesn’t show whether frames still count.
---

## The same key, another distance {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Your game is out, and players are writing in. There’s no new idea here, only a broken game.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In these logs, **dt** is the length of one frame in seconds.

<!-- task: slower-laptop -->

<!-- task: everywhere-the-same -->

<!-- task: which-line-proves-it -->

### Case closed
Same key, same two seconds, different distance: that smells like frames. The same mistake on every computer points to a formula or a unit.

And the unit check from the last lesson would have caught the first bug before the release: m and m/s can’t be added.

## Why the slower laptop fell behind {#full-incident}
<!-- locator: Full text -->

A game moves things in small steps, one for each frame. A step should add velocity times the length of the frame: **x = x + v × dt**. With 10 frames a second, dt is 0.1 s. With 5 frames, it’s 0.2 s. Twice as long, half as many, the same distance: 12 m in 2 s at 6 m/s.

The broken game left dt out. Every frame adds the full 6, so the computer that draws more frames gets further: 120 m against 60 m.

Multiplying by dt twice gives the opposite. A frame twice as long then counts four times as much. With half as many frames, the slower computer gets twice as far: 2.4 m against 1.2 m.

Both bugs fail the unit check. x is in meters, so what you add has to be in meters too. v × dt is. v alone isn’t, and v × dt × dt isn’t either.

When the mistake is the same on every computer, the frames aren’t to blame. Look for a formula without its 1/2, or a number in km/h.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fix Your Timestep!](https://gafferongames.com/post/fix_your_timestep/) by Glenn Fiedler, on how real games keep their physics the same on every computer.
