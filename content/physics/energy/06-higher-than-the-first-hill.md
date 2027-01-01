---
slug: higher-than-the-first-hill
title: The second hill is too high
objectives:
- Say how high a car without a motor can get, and why
- Find the line that makes energy from nothing
- Tell this bug from rides that only look wrong
concepts:
- claim-and-evidence
exercises:
- key: over-the-second-hill
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start   h = 20 m, v = 0, no motor
  - down    v*v = v*v + 20 * drop
  - up      v*v = v*v - 16 * climb
  - top 2   h = 24 m, v = 4 m/s
  solved:
  - 'A smaller case: a ball falls 1 m and gets 20 for it. Going up 1 m costs 18.'
  - 'So after each trip 2 are left over. That’s the trouble in one sentence: up is cheaper than down.'
  - The line with 18 backs that up. If the ball still gets too high with 20, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Climbing costs too little
    wrong:
    - t: The car gets too fast on the way down
      note: 20 × 20 = 400, so 20 m/s at the bottom. That’s right.
    - t: The car gets a push at the start
      note: Line 1 says v = 0, and no motor.
    - t: The second hill is too short to slow it down
      note: A hill takes energy by its height, not by its length.
    reply: Down gives 20 for each meter, up takes only 16.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 4 show that something is wrong, not why. Line 2 is the right rule.
    reply: 2 × g is 20, on the way up as well.
    isLog: true
  - kind: fix
    ask: 'Your fix: what does a climb cost?'
    text: v*v = v*v - {{20 * climb}}
    tiles:
    - t: 18 * climb
      note: Still too little. It would reach 22 m.
    - t: 10 * climb
      note: Now climbing is even cheaper.
    reply: Now it uses up its 400 after 20 m. That’s as high as it began.
    typed:
    - v*v = v*v - 2 * 10 * climb
    - v*v = v*v - climb * 20
    slips:
    - t: v*v = 0
      note: Then it stops at once, on every hill.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - It still gets above 20 m
    wrong:
    - t: It can’t reach the top
      note: It should. 24 m is more than it can reach.
    - t: It still gets 20 m/s at the bottom
      note: 'It should: 20 × 20 = 2 × 10 × 20.'
    reply: Then the extra energy comes from somewhere else.
  prompt: 'A player writes: “My car starts from rest on the first hill and rolls over the second one. But the second
    one is higher! Who pushes it?”'
  reference_answer: Going down gave 20 × 20 = 400. Going up 24 m took only 16 × 24 = 384. A meter up has to cost
    what a meter down gives.
  difficulty: 4
- key: over-the-second-hill-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start   h = 20 m, v = 0, no motor
  - bottom  v = 20 m/s
  - valley  v = v * 1.1
  - up      v*v = v*v - 20 * climb
  - top 2   h = 24 m, v = 2 m/s
  solved:
  - 'A smaller case: a ball falls 1 m and gets 20 for it. Going up 1 m costs 18.'
  - 'So after each trip 2 are left over. That’s the trouble in one sentence: up is cheaper than down.'
  - The line with 18 backs that up. If the ball still gets too high with 20, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The valley gives speed for free
    wrong:
    - t: The climb costs too little
      note: '20 for each meter: line 4 is right.'
    - t: The car is already too fast at the bottom
      note: From 20 m, 20 m/s is right.
    - t: The start has hidden speed
      note: Line 1 says v = 0.
    reply: 10% more speed, and nobody pushed.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 2 and 4 are right. Lines 1 and 5 show that something is wrong, not why.
    reply: 'No motor, no hand, no slope: nobody gives this speed.'
    isLog: true
  - kind: fix
    ask: 'Your fix: what happens in the valley?'
    text: v = {{v}}
    tiles:
    - t: v * 1.01
      note: Less, but still a gift in every valley.
    - t: v + 1
      note: Another gift.
    reply: On a level, smooth piece of track the speed stays.
    typed:
    - v = v * 1
    - v = v * 1.0
    slips:
    - t: v = 20
      note: Right for this hill, wrong for the next one.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - It still gets above 20 m
    wrong:
    - t: It has the same speed after the valley
      note: It should.
    - t: It slows down going up
      note: It should. Motion turns into height.
    reply: Then the valley wasn’t the cause.
  prompt: 'A player writes: “Every valley makes my car stronger. It starts from rest, and the hills I can reach
    get higher and higher!”'
  reference_answer: 22 m/s instead of 20 is enough for 24.2 m. Somebody may have added it for fun. Without a motor,
    a car can’t gain energy on level track.
  difficulty: 4
  case_of: over-the-second-hill
- key: over-the-second-hill-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - car     400 kg, riders 100 kg
  - start   h = 20 m, v = 0, no motor
  - gets    (car + riders) * 10 * h
  - climb   costs car * 10 * h
  - full    up to 25 m
  solved:
  - 'A smaller case: a ball falls 1 m and gets 20 for it. Going up 1 m costs 18.'
  - 'So after each trip 2 are left over. That’s the trouble in one sentence: up is cheaper than down.'
  - The line with 18 backs that up. If the ball still gets too high with 20, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The climb leaves the riders out
    wrong:
    - t: Heavy cars store too much energy at the start
      note: 500 × 10 × 20 is right for a full car.
    - t: Empty cars have too little energy
      note: They get back up to 20 m, as they should.
    - t: The riders push the car
      note: They only sit there.
    reply: They come down with the car, but ride up for free.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Line 3 counts everybody, as it should. Line 5 is the complaint in numbers.
    reply: On the way up, only the car’s own mass is paid for.
    isLog: true
  - kind: fix
    ask: 'Your fix: who has to be lifted?'
    text: costs {{(car + riders)}} * 10 * h
    tiles:
    - t: riders
      note: And who lifts the car?
    - t: (car - riders)
      note: Then riders make the climb even cheaper.
    reply: Now the mass cancels, and full and empty cars get equally high.
    typed:
    - costs (riders + car) * 10 * h
    slips:
    - t: costs 500 * 10 * h
      note: Right for this car, wrong for one with fewer riders.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Full cars still get higher than empty ones
    wrong:
    - t: Full cars have more energy than empty ones
      note: They should. They need more, too.
    - t: Both stop at 20 m
      note: They should. That’s how high they began.
    reply: Then the riders weren’t the cause.
  prompt: 'A player writes: “Full cars start from rest and roll over a hill that’s higher than the first one. Empty
    cars don’t!”'
  reference_answer: The start gave 100000 J for 500 kg. Lifting only 400 kg with it goes up to 25 m. The same mass
    has to go down and up.
  difficulty: 4
  case_of: over-the-second-hill
- key: higher-and-still-fine
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start   h = 20 m, v = 10 m/s
  - down    v*v = v*v + 20 * drop
  - up      v*v = v*v - 20 * climb
  - top 2   h = 24 m, no motor
  solved:
  - 'A smaller case: a toy car rolls from 1 m and gets over 1.2 m.'
  - 'It started at 2 m/s: 2 × 2 ÷ 20 = 0.2 m extra. 1 + 0.2 = 1.2, so it’s fine.'
  - 'Look for what gave it more: speed at the start, a motor, or a second zero.'
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'No bug: it was moving at the start'
    wrong:
    - t: The climb costs too little again
      note: 20 for each meter, down and up. That’s right.
    - t: 'No bug: a motor helps it over the top'
      note: Line 4 says that there’s none.
    reply: It had motion as well as height.
  - kind: line
    ask: Which line gives it away?
    right: 1
    miss: Lines 2 and 3 are the same as in a good game. Line 4 only says what happened.
    reply: 10 m/s is energy, too.
    isLog: true
  - kind: number
    ask: How high could it get at most, in m?
    right: 25
    reply: 20 + 100 ÷ 20 = 25.
    slips:
    - t: 20
      note: That’s for a start from rest.
    - t: 30
      note: 10 m/s are worth 100 ÷ 20 m, not 10.
  prompt: 'A tester writes: “The same bug again! This car also rolls over a 24 m hill after a hill of 20 m.”'
  reference_answer: 10 × 10 ÷ 20 = 5 m extra. So 25 m is the limit, and 24 m is fine.
  difficulty: 4
- key: higher-and-still-fine-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start   v = 0, no motor
  - sign 1  20 m above the station
  - sign 2  24 m above the valley
  - map     station is 6 m over valley
  - up      costs 20 * climb
  solved:
  - 'A smaller case: a toy car rolls from 1 m and gets over 1.2 m.'
  - 'It started at 2 m/s: 2 × 2 ÷ 20 = 0.2 m extra. 1 + 0.2 = 1.2, so it’s fine.'
  - 'Look for what gave it more: speed at the start, a motor, or a second zero.'
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The two signs count from different zeros
    wrong:
    - t: The climb costs too little again
      note: Line 5 says 20 for each meter. That’s right.
    - t: The car got a push before the first hill
      note: Line 1 says v = 0.
    reply: Two heights can be compared only from one zero.
  - kind: line
    ask: Which line gives it away?
    right: 4
    miss: Lines 2 and 3 are the two signs. Which line ties them together?
    reply: So the station’s zero is 6 m above the other one.
    isLog: true
  - kind: number
    ask: How high is the first hill above the valley, in m?
    right: 26
    reply: 20 + 6 = 26.
    slips:
    - t: 20
      note: That’s above the station.
    - t: 14
      note: The station is above the valley, so add.
  prompt: 'A tester writes: “The same bug again! The first hill has 20 m on its sign, the second one 24 m, and the
    car gets over it.”'
  reference_answer: From the valley, the first hill is 26 m high and the second one 24 m. The car goes from higher
    to lower, as it should.
  difficulty: 4
  case_of: higher-and-still-fine
- key: higher-and-still-fine-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start   h = 20 m, v = 0
  - down    v*v = v*v + 20 * drop
  - chain   1000 N, for 30 m uphill
  - up      v*v = v*v - 20 * climb
  solved:
  - 'A smaller case: a toy car rolls from 1 m and gets over 1.2 m.'
  - 'It started at 2 m/s: 2 × 2 ÷ 20 = 0.2 m extra. 1 + 0.2 = 1.2, so it’s fine.'
  - 'Look for what gave it more: speed at the start, a motor, or a second zero.'
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'No bug: a chain pulls it up'
    wrong:
    - t: The climb costs too little again
      note: 'Line 4 is right: 20 for each meter.'
    - t: It gains too much on the way down
      note: 'Line 2 is right: 20 for each meter.'
    reply: The extra energy has a giver.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: Line 1 says that it started from rest. Lines 2 and 4 are right.
    reply: A force over a distance gives energy.
    isLog: true
  - kind: number
    ask: How much work does the chain do, in J?
    right: 30000
    reply: 1000 × 30 = 30000.
    slips:
    - t: 33.33
      note: Force times distance, not divided.
    - t: 4000
      note: The chain pulls along 30 m, not 4.
  prompt: 'A tester writes: “The same bug again! A 500 kg car starts from rest at 20 m and gets over a 24 m hill.”'
  reference_answer: 30000 J lift 500 kg by another 6 m, so the car could get up to 26 m. Ask who gives the energy.
    Here somebody does.
  difficulty: 4
  case_of: higher-and-still-fine
- key: which-line-backs-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - drop    from 5 m, at rest
  - hits    at 10 m/s
  - floor   v = -1.2 * v
  - bounce  up to 7.2 m
  solved:
  - 'A smaller case: “the lamp stays dark because the plug is out.”'
  - 'The line “plug: out” backs it up. The line “room: dark” only repeats the trouble.'
  - Put the plug in. If it still stays dark, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Lines 1 and 2 are right. Line 4 is what you want to explain.
    reply: From 10 to 12 m/s, and nobody pushed.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With v = -1 * v it still gets to 7.2 m
    wrong:
    - t: With v = -1 * v it bounces up to 5 m
      note: That’s what you expect if you’re right.
    - t: From 10 m it bounces higher than from 5 m
      note: It would do that in any game.
    reply: Then the floor’s rule wasn’t the cause.
  prompt: '**Claim:** the ball bounces too high because the floor gives back more speed than it got.'
  reference_answer: 12 m/s are enough for 144 ÷ 20 = 7.2 m. A real floor gives back a little less than it got.
  difficulty: 3
- key: which-line-backs-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - track   level, no motor
  - speed   10, then 11, then 12 m/s
  - rub     work = + friction * way
  - mass    500 kg all the time
  solved:
  - 'A smaller case: “the lamp stays dark because the plug is out.”'
  - 'The line “plug: out” backs it up. The line “room: dark” only repeats the trouble.'
  - Put the plug in. If it still stays dark, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 is the complaint in numbers. Lines 1 and 4 say what can’t be the cause.
    reply: Friction points against the way, so its work is minus.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Without friction, it still gets faster
    wrong:
    - t: With friction switched off, it keeps its speed
      note: That’s what you expect if you’re right.
    - t: With more friction, it gets faster sooner
      note: That fits your claim as well.
    reply: Then something else gives the energy.
  prompt: '**Claim:** the cart gets faster on level track because friction has the wrong sign.'
  reference_answer: With the plus sign, friction gives energy. It should take it and turn it into heat.
  difficulty: 3
  case_of: which-line-backs-it
- key: which-line-backs-it-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start   h = 20 m, v = 0, 500 kg
  - rules   20 * drop, 20 * climb
  - wheels  10000 J of heat
  - stop    h = 18 m
  solved:
  - 'A smaller case: “the lamp stays dark because the plug is out.”'
  - 'The line “plug: out” backs it up. The line “room: dark” only repeats the trouble.'
  - Put the plug in. If it still stays dark, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 is right in both directions. Line 4 is what you want to explain.
    reply: 10000 J are the weight of 5000 N times 2 m.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Without friction, it still stops at 18 m
    wrong:
    - t: With no friction at all, it gets up to 20 m
      note: That’s what you expect if you’re right.
    - t: With more friction, it stops lower
      note: That fits your claim as well.
    reply: Then the 2 m get lost in another way.
  prompt: '**Claim:** the car stops 2 m below the height it started from, because friction turned a part into heat.'
  reference_answer: 10000 ÷ 5000 = 2 m. Coming back a little lower is no bug. Coming back higher would be one.
  difficulty: 3
  case_of: which-line-backs-it
- key: hill-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: A car starts from rest on a hill of 20 m and has no motor.
  reference_answer: It can’t get more energy than it began with, and friction turns some of it into heat.
  difficulty: 1
  format: blanks
  text: Without friction, it can get up to {{20 m}} again. With friction it stops {{below}} that. A log that says
    22 m points to {{a bug}}.
  decoys:
  - 40 m
  - above
  - heat
- key: hill-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: After a climb, a car has 500 J more than before. You find a chain that pulled it with 50 N for 10 m.
  reference_answer: 'Work brings energy in: 50 N × 10 m = 500 J.'
  difficulty: 1
  format: blanks
  text: The chain did {{500 J}} of work, so the log is {{fine}}. Without any chain, motor or hand, it would be {{a
    bug}}.
  decoys:
  - 5 J
  - friction
- key: hill-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 17
  tolerance: 0
  unit: m
  prompt: 'You claim: “The game gives each car 2000 J for free in the valley.” A 100 kg car starts from rest at
    15 m. If you’re right, how high does it get on the other side, in m? Take g = 10 m/s².'
  reference_answer: 2000 J lift 1000 N by 2 m. So look for 17 m in the log.
  difficulty: 2
- key: hill-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    It may be right:
    - It was already moving at the start
    - Someone on the track pushed it
    It’s a bug:
    - It weighs less going up than going down
    - A level track makes it faster
  replies:
  - piece: It weighs less going up than going down
    note: Then the climb costs less than the fall gave.
  prompt: A car without a motor gets higher than it began. Which findings explain it, and which ones point to a
    bug?
  reference_answer: Motion and pushes bring real energy. Changing the rules on the way makes energy from nothing.
  difficulty: 3
- key: hill-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: In a thick cup it gets cold just as quickly
    correct: true
  - text: In a thick cup it stays hot for longer
    note: That’s what you’d expect if you’re right.
  - text: In the thin cup it gets cold quickly again the next day
    note: You knew that already. It fits other causes as well.
  prompt: “My tea gets cold so quickly because this cup is so thin.” Which result would prove that wrong?
  reference_answer: If the thick cup is no better, the thin wall isn’t the cause.
  difficulty: 3
- key: hill-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: 'You claim: “This car gets too high because climbing costs too little.” Your fix takes 20 for each meter
    up. Which results speak for you, and which against?'
  reference_answer: If the fix cures it, the climb was the cause. If a car gains energy on a level track, something
    else gives it away.
  difficulty: 3
  format: sort
  groups:
    For you:
    - With the fix, it stops at the old height
    - Before the fix, 10 m up took only 160
    Against you:
    - With the fix, it still gets too high
    - Without any climb, it gets faster
---

## The second hill is too high {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Your game has a roller coaster now. Players love it. But since the last update, some cars climb higher than the hill they came from.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In these logs, **h** is the height, **v** the speed, and **v*v** the speed times itself. Take g = 10 m/s².

<!-- task: over-the-second-hill -->

<!-- task: higher-and-still-fine -->

<!-- task: which-line-backs-it -->

### Case closed
A car that starts from rest, with nobody to push it, never gets higher than it began. If it does, ask one question: who gave the energy?

Sometimes somebody did, and the game is right.

## Energy from nowhere {#full-incident}
<!-- locator: Full text -->

A car stands still on a hill of 20 m. It rolls down, through the valley and up the next hill, with no motor. The next hill is 24 m high, and the car gets over it. That can’t happen.

At the start, all its energy is height. On the way down it turns into motion: speed × speed grows by 20 for every meter, and that’s 400 at the bottom. On the way up, every meter costs 20 again. After 20 m nothing is left. So 20 m is the limit, and with real wheels it’s a bit less.

In the broken game, a meter up cost only 16. The car came to the second top with energy to spare. Two relatives of this bug turned up as well: a valley that made the car faster for free, and riders who counted on the way down but not on the way up. All three make energy from nothing.

**Check the sum.** Add height and motion at the start, and again at the end. If the second number is bigger, somebody must have done work on the car. If nobody did, you’ve found a bug.

Not every high hill is a bug. The car may have been moving at the start. A chain may pull it. Or the two heights were counted from different zeros.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Conservation of Energy](https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy) in College Physics 2e by OpenStax, a free textbook.
