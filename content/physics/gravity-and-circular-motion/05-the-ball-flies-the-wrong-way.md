---
slug: the-ball-flies-the-wrong-way
title: The string is cut
objectives:
- Say which way a ball goes when its string is cut, and why
- Find the line that gives a ball a push nobody gives
- Tell this bug from others that look like it
concepts:
- claim-and-evidence
exercises:
- key: the-cut-string
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  ball [0, -5], v = [8, 0]
  - cut     string off at 2.0 s
  - rule    v = speed * outward
  - after   ball [0, -6], v = [0, -8]
  - speed   8 m/s, before and after
  solved:
  - 'Another game: a skater lets go of a rail and jumps sideways.'
  - 'Claim: letting go adds a push. A line “on release: v = v + side” is there only if you’re right.'
  - '“The skater jumps sideways” only repeats the complaint. Fix: letting go changes no velocity.'
  - If the skater still jumps without that line, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The game turns the velocity outward at the cut
    wrong:
    - t: The ball gets faster at the cut
      note: Line 5 says 8 m/s, before and after.
    - t: The string still pulls after the cut
      note: Then the ball would bend toward the hand, not fly away from it.
    - t: Gravity pulls it down the map
      note: The map is seen from above. Gravity points into the page.
    reply: It went to the right, and one moment later down the map.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 4 show what happened, not why. Line 5 clears the speed.
    reply: Only this rule gives the ball a new direction. Nothing real does.
    isLog: true
  - kind: fix
    ask: 'Your fix: what happens to v at the cut?'
    text: v after = {{v before}}
    tiles:
    - t: '[0, 0]'
      note: Then the ball stops dead. Who should stop it?
    - t: speed * inward
      note: Then it flies through the hand.
    reply: 'No force, no change: it goes straight on, along the circle’s edge.'
    typed: []
    slips:
    - t: v after = [8, 0]
      note: Right for this cut, wrong for a cut anywhere else on the circle.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Cut anywhere, and the ball still leaves along the line of the string
    wrong:
    - t: Cut later, and the ball leaves another way
      note: It should. It goes on the way it’s moving at that moment.
    - t: The ball still has 8 m/s after the cut
      note: It should. Nothing slows it down.
    reply: If the rule was the cause, that’s gone now.
  prompt: 'A player writes: “I swing the ball on its string and cut it. It shoots away from me, straight outward.
    That looks wrong!” The map is seen from above, with the hand at [0, 0].'
  reference_answer: 'The string only bent the path. Cut it, and the ball keeps the velocity it has: [8, 0], straight
    on. Outward was never the way it moved.'
  difficulty: 4
- key: the-cut-string-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  ball circles, 4 m from hand
  - cut     string = None at 3.0 s
  - pull    v*v/r to the hand, always
  - step    v = v + pull * dt
  - after   still 4 m from the hand
  solved:
  - 'Another game: a skater lets go of a rail and jumps sideways.'
  - 'Claim: letting go adds a push. A line “on release: v = v + side” is there only if you’re right.'
  - '“The skater jumps sideways” only repeats the complaint. Fix: letting go changes no velocity.'
  - If the skater still jumps without that line, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The pull goes on without a string
    wrong:
    - t: The cut comes too late
      note: It came at 3.0 s, and the ball circles on long after that.
    - t: The step leaves out the frame time
      note: Line 4 uses dt once, as it should.
    - t: The ball is too slow to fly away
      note: Any speed would take it away in a straight line.
    reply: A circle needs somebody who pulls. Here nobody does.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: 'Lines 1 and 5 are the complaint in numbers. Line 4 is right: it adds whatever pull there is.'
    reply: “Always” is the trouble. The string is gone, and its pull isn’t.
    isLog: true
  - kind: fix
    ask: 'Your fix: no string, no pull.'
    text: pull = {{needed if string else 0}}
    tiles:
    - t: needed * 0.5
      note: Half a pull, and still nobody who pulls.
    - t: -needed
      note: Now it’s pushed outward. Nobody does that either.
    reply: With the string it circles, without it it flies straight on.
    typed:
    - pull = needed if string else 0.0
    slips:
    - t: pull = 0
      note: Then the ball never circles, not even on its string.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without a string, the path still bends
    wrong:
    - t: With a string, the path still bends
      note: It should.
    - t: The ball leaves the screen after the cut
      note: 'It should: straight on, and gone.'
    reply: A bend without a pull would mean that something else turns it.
  prompt: 'A player writes: “I cut the string, and the ball just keeps going around in a circle. There’s nothing
    there!” Seen from above.'
  reference_answer: “Needed for the circle” isn’t a force by itself. The string gave it, so it ends with the string.
  difficulty: 4
  case_of: the-cut-string
- key: the-cut-string-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  ball [4, 0], v = [0, 6]
  - pull    [-9, 0] m/s², from string
  - cut     v = v + pull, string off
  - after   v = [-9, 6]
  - step    x = x + v * dt
  solved:
  - 'Another game: a skater lets go of a rail and jumps sideways.'
  - 'Claim: letting go adds a push. A line “on release: v = v + side” is there only if you’re right.'
  - '“The skater jumps sideways” only repeats the complaint. Fix: letting go changes no velocity.'
  - If the skater still jumps without that line, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The cut adds a whole second of pull at once
    wrong:
    - t: The pull of the string is worked out wrongly
      note: 6 × 6 ÷ 4 = 9, toward the hand. Line 2 is right.
    - t: The ball was flying inward before the cut
      note: 'Line 1 says [0, 6]: straight up the map.'
    - t: The step forgets the frame time
      note: Line 5 uses dt once, as it should.
    reply: −9 m/s to the side, from one moment to the next.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 2 is right as long as there’s a string. Lines 1 and 4 show what came in and what came out.
    reply: A cut takes a pull away. This one adds the biggest pull of all.
    isLog: true
  - kind: fix
    ask: 'Your fix: what happens to v at the cut?'
    text: v after = {{v before}}
    tiles:
    - t: v before - pull
      note: 'Now it jumps outward instead: [9, 6].'
    - t: pull
      note: That’s an acceleration, not a velocity.
    reply: '[0, 6] before the cut, [0, 6] after it.'
    typed: []
    slips:
    - t: v after = v before + pull * dt
      note: A smaller jump. But the string is gone, so there’s nothing to add.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The cut still changes the velocity
    wrong:
    - t: The ball moves away from the hand after that
      note: 'It should: straight up the map, and so further away.'
    - t: The pull is 0 after the cut
      note: It should be. That’s what cutting means.
    reply: Cutting changes the force. The velocity can’t jump.
  prompt: 'A tester writes: “When I let go, the ball jumps toward my hand first and then flies past it.” Seen from
    above, with the hand at [0, 0].'
  reference_answer: Letting go takes the pull away. The ball keeps [0, 6] and flies straight on.
  difficulty: 4
  case_of: the-cut-string
- key: looks-the-same
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - bend    r = 20 m, grip up to 6000 N
  - sign    36 km/h
  - speed   v = sign
  - car     mass = 1000 kg
  - needs   1000*v*v/20 = 64800 N
  solved:
  - 'Another game: a boat and a car both “drift”. One has wind, the other a wrong wheel size.'
  - The same words, two causes. So read the log of this one from the start.
  - Which number doesn’t fit the others? Work it out once by hand.
  - Then name a result that would clear your suspect.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The game takes km/h for m/s
    wrong:
    - t: The game adds an outward force
      note: No line adds one. The car needs more than the road gives, so it slides.
    - t: The road has too little grip
      note: At the speed on the sign, 6000 N would be enough.
    - t: The sum in line 5 is wrong
      note: mass × speed × speed ÷ radius is the right rule.
    reply: 36 km/h is 10 m/s, and the game drives at 36 m/s.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 2 is a fine sign. Line 5 shows how big the trouble is, and not where it comes from.
    reply: A number in km/h goes straight into a rule that wants m/s.
    isLog: true
  - kind: fix
    ask: 'Your fix: turn the sign into m/s.'
    text: v = {{sign / 3.6}}
    tiles:
    - t: sign * 3.6
      note: Now it’s faster still.
    - t: sign / 20
      note: The radius has its place in the rule already.
    reply: 10 m/s needs 5000 N, and the road can give 6000.
    typed:
    - v = sign * 1000 / 3600
    slips:
    - t: v = 10
      note: Right for this sign, wrong for the next one.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - It still slides at 10 m/s
    wrong:
    - t: The car slides if you drive at 15 m/s
      note: 'It should: that needs 11250 N.'
    - t: The sign still says 36
      note: It should. Drivers read it in km/h.
    reply: Then the speed wouldn’t be the cause.
  prompt: 'A tester writes: “Another thing that flies outward! The car leaves the bend, although the sign allows
    that speed.”'
  reference_answer: 'The path looks the same as the cut string, and the cause is another one: a unit. The car needed
    64800 N instead of 5000.'
  difficulty: 4
- key: looks-the-same-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - cut     v = [6, 0], 20 m high
  - plan    2 s in the air, 12 m far
  - step    x = 6 * t
  - rule    fallen = 10 * t * t
  - landed  after 1.4 s, 8.5 m far
  solved:
  - 'Another game: a boat and a car both “drift”. One has wind, the other a wrong wheel size.'
  - The same words, two causes. So read the log of this one from the start.
  - Which number doesn’t fit the others? Work it out once by hand.
  - Then name a result that would clear your suspect.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The ball falls too fast
    wrong:
    - t: The cut gives it the wrong direction
      note: Flat, as it was moving. The tester says so, too.
    - t: Its sideways speed is too small
      note: 8.5 m in 1.4 s is 6 m/s. That’s right.
    - t: The plan is wrong
      note: 5 × 2 × 2 = 20 m, so 2 s is right.
    reply: The right way at the right speed, but down too early.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: 'Line 3 is right: nothing changes the sideways speed. Lines 2 and 5 are the complaint in numbers.'
    reply: From rest, a ball falls 5 × t × t meters, not 10.
    isLog: true
  - kind: fix
    ask: 'Your fix: the way it falls in t seconds.'
    text: fallen = {{5 * t * t}}
    tiles:
    - t: 10 * t
      note: That’s how fast it falls, not how far.
    - t: 5 * t
      note: That would be a steady 5 m/s.
    reply: 20 m after 2 s, and 12 m far.
    typed:
    - fallen = 5 * t**2
    - fallen = 10 * t * t / 2
    slips:
    - t: fallen = 20
      note: Then it’s on the ground at once.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - From 5 m up, it still doesn’t take 1 s
    wrong:
    - t: From 5 m up, it lands nearer
      note: 'It should: less time, less way.'
    - t: It hits the ground faster than it left
      note: It should. It gains speed on the way down.
    reply: Another height tests the rule. 20 m alone could fit by luck.
  prompt: 'A tester writes: “I cut the string, and the ball leaves the right way. But it lands too near.” This one
    is seen from the side.'
  reference_answer: The cut was fine. The fall forgot that the ball starts at 0 downward, so a half was missing.
  difficulty: 4
  case_of: looks-the-same
- key: looks-the-same-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  ball [5, 0], v = [0, 7]
  - cut     v stays as it is
  - after   ball [5, 7], v = [0, 7]
  - screen  row 0 is at the top
  - draw    row = y
  solved:
  - 'Another game: a boat and a car both “drift”. One has wind, the other a wrong wheel size.'
  - The same words, two causes. So read the log of this one from the start.
  - Which number doesn’t fit the others? Work it out once by hand.
  - Then name a result that would clear your suspect.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Up in the sums is down on the screen
    wrong:
    - t: The cut turns the velocity around
      note: Lines 1 and 3 both say [0, 7].
    - t: The ball is pulled back by the string
      note: After the cut nothing changes v.
    - t: The ball moves too fast to follow
      note: The direction is wrong, not the speed.
    reply: The physics is right. Only the drawing is upside down.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 5
    miss: Lines 1 to 3 show that the sums are right. Line 4 is how screens work, and no mistake.
    reply: A bigger y should be higher up, so it needs a smaller row.
    isLog: true
  - kind: fix
    ask: 'Your fix: where to draw it.'
    text: row = {{height - y}}
    tiles:
    - t: height + y
      note: That’s below the screen.
    - t: y - height
      note: That’s above the screen, and still upside down.
    reply: Now a bigger y is higher on the screen.
    typed:
    - row = -y + height
    slips:
    - t: row = -y
      note: Row 0 is the top, so this is above the screen.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a growing y it still moves down
    wrong:
    - t: With a shrinking y the ball moves down
      note: It should.
    - t: The ball keeps [0, 7] after the cut
      note: It should. The sums were right all along.
    reply: Then the drawing wouldn’t be the cause.
  prompt: 'A tester writes: “I cut the string when the ball is moving up the screen, and it flies down.” Seen from
    above.'
  reference_answer: The ball did go straight on. Screens count rows from the top, so the picture has to be turned
    over.
  difficulty: 4
  case_of: looks-the-same
- key: which-line-shows-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - planet  radius 40 m, no air
  - circle  r = 50 m, g = 2 m/s² there
  - ship    8 m/s, engine off
  - log     ground hit after 5 s
  solved:
  - 'Another claim: “the soup is cold because the stove was off.”'
  - '“The soup is cold” fits any reason. “Stove: 0 watts” is there only if you’re right.'
  - 'Test: turn the stove on. If the soup stays cold, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Lines 1 and 2 hold for every ship there. Line 4 is what you want to explain.
    reply: 'The circle needs 10 m/s: 10 × 10 ÷ 50 = 2.'
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - At 10 m/s it comes down as well
    wrong:
    - t: At 8 m/s it comes down again
      note: That’s what you expect if you’re right.
    - t: With the engine off it stays silent
      note: Nobody claims anything about the noise.
    reply: Then something else brings it down.
  prompt: '**Claim:** the satellite comes down because it’s too slow for its circle.'
  reference_answer: speed × speed = g × radius = 100, so the circle needs 10 m/s. The ship has 8.
  difficulty: 3
- key: which-line-shows-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - jump    10 m/s up, 4 m/s sideways
  - rule    t = up / 10
  - landed  4 m away, after 1 s
  - floor   level
  solved:
  - 'Another claim: “the soup is cold because the stove was off.”'
  - '“The soup is cold” fits any reason. “Stove: 0 watts” is there only if you’re right.'
  - 'Test: turn the stove on. If the soup stays cold, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 3 is the complaint in numbers. Lines 1 and 4 are the same in a good game.
    reply: After up ÷ 10 seconds the character is at the top.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With 2 * up / 10 it still lands at 4 m
    wrong:
    - t: With t = 2 * up / 10 it lands 8 m away
      note: That’s what you expect if you’re right.
    - t: It jumps less far with 2 m/s sideways
      note: It would do that in any game.
    reply: Then the time wasn’t the cause.
  prompt: '**Claim:** jumps are too short because the game counts only the way up.'
  reference_answer: The way down takes as long as the way up. With 2 s, the jump covers 8 m.
  difficulty: 3
  case_of: which-line-shows-it
- key: which-line-shows-it-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - roof    20 m, no air
  - light   1 kg, lands after 2.0 s
  - heavy   4 kg, lands after 1.0 s
  - rule    a = mass * 10
  solved:
  - 'Another claim: “the soup is cold because the stove was off.”'
  - '“The soup is cold” fits any reason. “Stove: 0 watts” is there only if you’re right.'
  - 'Test: turn the stove on. If the soup stays cold, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 4
    miss: Lines 2 and 3 show what happens. Line 1 is the same for both.
    reply: That’s the pull in N, used as an acceleration.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Divided by the mass, they still land apart
    wrong:
    - t: Divided by the mass, they land together now
      note: That’s what you expect if you’re right.
    - t: From a higher roof both take longer
      note: They always do.
    reply: Then the mass comes in somewhere else.
  prompt: '**Claim:** crates land at different moments because the game forgets to divide by the mass.'
  reference_answer: With a = 40 m/s² the heavy crate needs 1 s for 20 m, and the light one 2 s. Divided by the mass,
    both get 10 m/s².
  difficulty: 3
  case_of: which-line-shows-it
- key: string-recall-a
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: Seen from above, a ball circles your hand. Right now it’s to the right of you and moves up the map at
    6 m/s. The string breaks.
  reference_answer: The string took its pull away, and nothing else. So the velocity stays as it was at that moment.
  difficulty: 1
  format: blanks
  text: One second later its velocity is {{6 m/s up the map}}, and the force on it is {{none}}. In your drawing
    it has moved {{6 m}} along a straight line.
  decoys:
  - 6 m/s to the right
  - outward
- key: string-recall-b
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'You claim: “the ball flies outward because the cut turns its velocity.” You take that line out. Which
    results would prove you wrong?'
  reference_answer: A good test can come out against you. If the trouble stays without the line, the line wasn’t
    the cause.
  difficulty: 1
  format: sort
  groups:
    Proves you wrong:
    - It still flies outward
    - The velocity still changes at the cut
    Fits your claim:
    - It leaves along the circle’s edge
    - It keeps its 6 m/s
- key: string-apply-a
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 10
  tolerance: 0
  unit: m
  prompt: Seen from above, a ball circles a hand at [0, 0]. At [3, 0] it has the velocity [0, 5] when the string
    breaks. How far up the map is it 2 s later, in m?
  reference_answer: 'It keeps [0, 5] and goes straight on: 5 × 2 = 10 m up, still 3 m across.'
  difficulty: 2
- key: string-distinguish-a
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    A force that isn’t real:
    - Balls fly outward after every cut, at any speed
    - A ball keeps circling with no string
    A wrong number:
    - Cars slide only at places with a speed sign
    - Cars slide since the grip was typed in as 60, not 6000
  replies:
  - piece: A ball keeps circling with no string
    note: Something pulls it that isn’t there.
  prompt: A player says that something “flies outward”. Which report points to the force, and which one to a number?
  reference_answer: A wrong force shows at every speed. A wrong number shows only where that number is used.
  difficulty: 3
- key: string-transfer-a
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Move it away and see if it still droops
    correct: true
  - text: Open the window wider and see it droop more
    note: Too much cold harms most plants. That fits either way.
  - text: Ask how old the window is
    note: That says nothing about your plant.
  prompt: “The plant on my windowsill droops because of the cold air from the window.” Which test could prove that
    wrong?
  reference_answer: If it droops just as much away from the window, the cold air isn’t the cause.
  difficulty: 3
- key: string-connect-a
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: You took out the line that turned the ball’s velocity at the cut. One test at the bottom of the circle
    looks right. What next?
  reference_answer: 'A fix for one spot can be luck: the numbers may just fit there. Try the same claim at other
    spots.'
  difficulty: 3
  format: choice
  options:
  - text: Cut it at the top and at the side
    correct: true
  - text: Cut it at the bottom five more times
    note: The same case can’t show you anything new.
  - text: Swing it with a longer string and never cut it
    note: Without a cut, the changed line isn’t used.
---

## The ball flies the wrong way {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Your new level lets players swing a ball on a string and cut it loose. Since this morning, the messages keep coming.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In these logs **v** is the velocity, **[across, up the map]**, and **dt** is the length of one frame.

<!-- task: the-cut-string -->

<!-- task: looks-the-same -->

<!-- task: which-line-shows-it -->

### Case closed
A string only bends the path. Cut it, and the ball goes straight on with the velocity it has.

And not everything that leaves a circle has the same bug. Ask what gives the force, then check the numbers and the drawing.

## Why the ball flew outward {#full-incident}
<!-- locator: Full text -->

A ball circles on a string, seen from above. At the bottom of the circle it’s at [0, −5] and moves to the right: [8, 0]. The string pulls it toward the hand, and that pull does one thing only. It turns the velocity a little more, at every moment.

Now the string is cut. The pull is gone, and no other force is there. So the velocity stays as it is: **[8, 0], straight on**. That line touches the circle where the ball was and leaves it behind.

The broken game pointed the velocity outward at the cut, along the line of the string. It feels right, because your hand feels the string pull outward. But the ball never moved outward, and no force pushed it that way.

Two relatives of this bug turned up. In one, the pull went on without a string, so the ball kept circling. In the other, the cut added one more big pull, and the ball jumped toward the hand. The fix is the same for all three: the cut changes the **force**, never the velocity.

Some bugs only look alike. A car that slides out of a bend may have a speed in km/h. A ball that lands too near may fall with a missing half. And a ball that flies down instead of up may be right in the sums and upside down on the screen.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Centripetal Force](https://openstax.org/books/college-physics-2e/pages/6-3-centripetal-force) in College Physics 2e by OpenStax, a free textbook.
