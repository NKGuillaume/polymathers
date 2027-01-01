---
slug: the-car-that-bounces-higher
title: The car that bounces higher
objectives:
- Say in one sentence what feeds the bouncing of a car
- Point to the line of a log that backs you up
- Tell a wrong force from a wrong loop by changing one thing
concepts:
- claim-and-evidence
exercises:
- key: higher-each-time
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - bounces  5, 6.8, 9.4, 12.8 cm
  - order    first v, then place
  - spring   -30000 * place
  - damper   300 * v
  - step     0.01 s, every computer
  solved:
  - 'A smaller case: “My swing goes higher and higher, and nobody pushes.”'
  - 'One line says: push = 5 * v. Forward it pushes forward, backward it pushes backward. That feeds it.'
  - Put a minus there. If it still gets higher, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The damper pushes along with the motion
    wrong:
    - t: The car moves with the old velocity
      note: Line 2 says that the velocity is updated first.
    - t: The spring pushes away from rest
      note: Line 3 has its minus. Without it, the car wouldn’t come back at all.
    - t: The bump in the road was too high
      note: A bump starts the bouncing. It can’t make each bounce higher than the last.
    reply: Going up, it pushes up. Going down, it pushes down. That feeds the bouncing.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Line 1 is the complaint. Lines 2, 3 and 5 are as they should be.
    reply: 'A plus: the force has the same sign as the velocity.'
    isLog: true
  - kind: fix
    ask: 'Your fix: which force calms the car?'
    text: damper = {{-300 * v}}
    tiles:
    - t: 300 * abs(v)
      note: That always pushes up, even while the car is going up.
    - t: -300 * place
      note: That’s one more spring. It doesn’t look at the motion.
    reply: Now the bounces are 5, 3.7, 2.7, 1.9 cm.
    typed:
    - damper = -v * 300
    - damper = 300 * -v
    slips:
    - t: damper = 0
      note: Then nothing feeds the bouncing, but nothing calms it either.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the damper off, it still bounces higher
    wrong:
    - t: With the fix, each bounce is lower
      note: That’s what you’d expect if you’re right.
    - t: With a heavier car, each bounce takes longer
      note: It should, with any damper.
    reply: Then the energy would come from somewhere else.
  prompt: 'A player writes: “I drove over one small bump. Now my car bounces higher and higher, until it jumps over
    houses!”'
  reference_answer: A damper has to push against the motion. This one pushed along with it, so each bounce got more
    energy.
  difficulty: 4
- key: higher-each-time-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - bounces  5, 6.8, 9.4, 12.8 cm
  - car      -0.5 m/s, going down
  - wheel    0 m/s, on the road
  - rule     -300 * (wheel - car)
  - damper   -150 N, pushing down
  solved:
  - 'A smaller case: “My swing goes higher and higher, and nobody pushes.”'
  - 'One line says: push = 5 * v. Forward it pushes forward, backward it pushes backward. That feeds it.'
  - Put a minus there. If it still gets higher, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The rule takes the difference the wrong way around
    wrong:
    - t: The wheel isn’t moving, and that’s the trouble
      note: On a flat road it shouldn’t move up or down.
    - t: The damper is far too weak to stop the car
      note: A weak one calms the car slowly. It never makes the hops higher.
    - t: The car falls too fast for this spring
      note: 0.5 m/s is an ordinary speed for a bump.
    reply: The car goes down, and the damper pushes it down as well.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 2 and 3 are the facts, and line 5 is what comes out. Which line turns one into the other?
    reply: wheel − car is +0.5 here, and the car goes down.
    isLog: true
  - kind: fix
    ask: 'Your fix: how fast does the car move, seen from the wheel?'
    text: damper = -300 * {{(car - wheel)}}
    tiles:
    - t: (car + wheel)
      note: Right only while the wheel stands still. On the next bump it’s wrong.
    - t: abs(car - wheel)
      note: That pushes down all the time.
    reply: '−300 × (−0.5 − 0) = +150 N: up, against the motion.'
    typed:
    - damper = 300 * (wheel - car)
    - damper = -300 * (-wheel + car)
    slips:
    - t: damper = -300 * car
      note: That forgets the wheel. On a bump, the wheel moves, too.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the fix, the damper still pushes down here
    wrong:
    - t: With the fix, the hops get lower
      note: That’s what you’d expect if you’re right.
    - t: With the fix, the damper does nothing when car and wheel move together
      note: It should be so. Then there’s nothing to calm.
    reply: The car is going down, so a right damper has to push up.
  prompt: 'A player writes: “The new wheels are great, but at each bump my car starts to hop, and every hop is higher!”'
  reference_answer: The velocity of the car, seen from the wheel, is car − wheel. Turned around, the damper pushes
    along with the motion.
  difficulty: 4
  case_of: higher-each-time
- key: higher-each-time-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - truck    damping 400, calms down
  - sports   damping -300, 5, 6.8, 9.4
  - rule     damper = -damping * v
  - order    first v, then place
  solved:
  - 'A smaller case: “My swing goes higher and higher, and nobody pushes.”'
  - 'One line says: push = 5 * v. Forward it pushes forward, backward it pushes backward. That feeds it.'
  - Put a minus there. If it still gets higher, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The damping of this one car has the wrong sign
    wrong:
    - t: The rule for the damper has the wrong sign
      note: The truck uses the same rule, and it calms down.
    - t: The sports car is much too light
      note: A light car bounces faster, not higher each time.
    - t: The loop updates the place first
      note: Line 4 says that the velocity comes first.
    reply: 'Minus times minus is plus: this damper pushes along.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Lines 3 and 4 are the same for both cars. What is different?
    reply: The minus is already in the rule. This number brings a second one.
    isLog: true
  - kind: fix
    ask: Your fix in the file of the sports car.
    text: damping = {{300}}
    tiles:
    - t: '0'
      note: Then nothing calms the car. It would bounce for a long time.
    - t: '-30'
      note: That still feeds the bouncing, only more slowly.
    reply: '−300 × v: against the motion, as for the truck.'
    typed: []
    slips:
    - t: damping = -400
      note: Now it’s like the truck in size, but it still has the wrong sign.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With 300 in the file, it still bounces higher
    wrong:
    - t: With −400 in the file, the truck bounces higher, too
      note: That’s what you’d expect if you’re right.
    - t: With 300 in the file, the car calms down
      note: That’s what you’d expect if you’re right.
    reply: Then the number wouldn’t be the cause.
  prompt: 'A player writes: “The truck is fine. But the new sports car bounces higher after each bump!”'
  reference_answer: One car is wrong, the others are right. So the rule is fine, and a number that goes into it
    isn’t.
  difficulty: 4
  case_of: higher-each-time
- key: another-wild-ride
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - bounces  5, 9.4, 17.5 cm
  - damper   none
  - spring   -30000 * place
  - step     0.02 s
  - place    place + old_v * step
  solved:
  - 'A smaller case: “My lamp on a spring bobs wider and wider.” There’s no damper in the log.'
  - So the damper can’t be it. Look at the spring, the step and the order.
  - Change one of them, and leave the others as they are.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The car moves with the old velocity
    wrong:
    - t: The damper pushes along with the motion
      note: There is no damper in this car.
    - t: The spring pushes away from rest
      note: Then the car would never come back down.
    - t: Without a damper, cars do that
      note: Nothing calms it, but nothing gives it energy either.
    reply: No damper, and still there’s energy from nothing. So look at the loop.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 5
    miss: Lines 2 and 3 say what acts on the car. None of that makes energy. Line 4 is short enough.
    reply: This adds energy in every step.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: place = place + {{new_v}} * step
    tiles:
    - t: old_v / 2
      note: Half the old velocity is still the old one. And the car would move too slowly.
    - t: a
      note: An acceleration changes the velocity, not the place.
    reply: Now it stays near 5 cm, as it should.
    typed:
    - place = place + step * new_v
    slips:
    - t: place = place + new_v
      note: The step is missing.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the new velocity, it still bounces higher
    wrong:
    - t: With a damper, it bounces less
      note: A damper hides it. That says nothing about the cause.
    - t: With the new velocity, it bounces equally high
      note: That’s what you’d expect if you’re right.
    reply: Then the order wouldn’t be the cause.
  prompt: 'A tester writes: “I took the dampers out for a show. The car should now bounce equally high each time.
    It bounces higher!”'
  reference_answer: On the screen it looks like the bad damper. But this car has none, so the energy comes from
    the loop.
  difficulty: 4
- key: another-wild-ride-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - place    5, 7.7, 18.9, 50.6 cm
  - time     0, 0.1, 0.2, 0.3 s
  - spring   30000 * place
  - damper   -300 * v
  - order    first v, then place
  solved:
  - 'A smaller case: “My lamp on a spring bobs wider and wider.” There’s no damper in the log.'
  - So the damper can’t be it. Look at the spring, the step and the order.
  - Change one of them, and leave the others as they are.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The spring pushes away from rest
    wrong:
    - t: The damper pushes along with the motion
      note: Line 4 has its minus. And a bad damper makes the car bounce, not fly off.
    - t: The car moves with the old velocity
      note: Line 5 says no. And then it would still swing back each time.
    - t: The bump was much too high
      note: 5 cm is a small bump. A spring should bring the car back.
    reply: The higher the car is, the harder it’s pushed up.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 is the complaint. Lines 4 and 5 are right.
    reply: A plus. At 5 cm above rest, it pushes up.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: spring = {{-30000}} * place
    tiles:
    - t: 30000 / 100
      note: Weaker, but still the wrong way.
    - t: '-300'
      note: The right way, but 100 times too weak. The car would sink onto the wheels.
    reply: 'At 5 cm: −1500 N, back toward rest.'
    typed:
    - spring = -place * 30000
    slips:
    - t: spring = -30000
      note: That pushes down all the time, wherever the car is.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the minus, it still never comes back
    wrong:
    - t: With the minus, it swings around its place of rest
      note: That’s what you’d expect if you’re right.
    - t: With a stiffer spring, it flies off sooner
      note: That’s what you’d expect if you’re right.
    reply: Then the sign wouldn’t be the cause.
  prompt: 'A tester writes: “One bump, and the car shoots into the sky. It doesn’t bounce. It just never comes back!”'
  reference_answer: Bouncing higher and never coming back are two different signs. If it doesn’t swing at all, look
    at the spring.
  difficulty: 4
  case_of: another-wild-ride
- key: another-wild-ride-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - fast     step 0.01 s, calm
  - laptop   5, −26, 114, −495 cm
  - laptop   step 0.25 s
  - damper   -300 * v
  - order    first v, then place
  solved:
  - 'A smaller case: “My lamp on a spring bobs wider and wider.” There’s no damper in the log.'
  - So the damper can’t be it. Look at the spring, the step and the order.
  - Change one of them, and leave the others as they are.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The step on the laptop is too long
    wrong:
    - t: The damper pushes along with the motion
      note: Line 4 is right. And on the fast computer the car is calm.
    - t: The laptop adds numbers in a wrong way
      note: It adds as well as the fast one. It only draws fewer frames.
    - t: The car moves with the old velocity
      note: Line 5 says no, and both computers use the same order.
    reply: One bounce takes about 0.6 s. A step of 0.25 s is far too rough for that.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 4 and 5 are the same on both computers. What is different on the laptop?
    reply: 25 times as long as on the fast computer.
    isLog: true
  - kind: fix
    ask: 'Your fix: cut a long frame into short steps of 0.01 s.'
    text: steps = 0.25 / {{0.01}}
    tiles:
    - t: '0.25'
      note: That’s one step, just as now.
    - t: '1'
      note: That’s a quarter of a step.
    reply: 25 short steps in each frame, and the car is calm on both.
    typed:
    - steps = 25
    slips:
    - t: steps = 2
      note: 'Two steps of 0.125 s. Five of them make a whole bounce: still very rough.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With 25 short steps, it still explodes there
    wrong:
    - t: With a step of 0.25 s, the fast computer explodes, too
      note: That’s what you’d expect if you’re right.
    - t: With 25 short steps, the laptop has more to do
      note: It does, but that says nothing about the cause.
    reply: Then the step wouldn’t be the cause.
  prompt: 'A tester writes: “On my computer the car is calm. On my old laptop it jumps up and down in every frame,
    higher each time!”'
  reference_answer: Only the slow computer shows it, and the car changes sides in every frame. Both are signs of
    a step that is too long.
  difficulty: 4
  case_of: another-wild-ride
- key: show-me-the-line
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - car      300 kg, four wheels
  - spring   pushes up, the car is low
  - damper   pushes down, going down
  - screen   bounces get higher
  solved:
  - 'A smaller case: “the lamp bobs so long because its damper is off.”'
  - 'The line “damper: 0” backs it up. The line “lamp: bobs” only repeats the trouble.'
  - Switch it on. If the lamp bobs just as long, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 4 is what you want to explain. Line 2 is just what a spring should do.
    reply: 'Down and down: the damper pushes along.'
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Without the damper, they still get higher
    wrong:
    - t: Without the damper, the bounces stay equal
      note: That’s what you’d expect if you’re right.
    - t: The same happens with a red car
      note: The color has nothing to do with it.
    reply: Then something else would feed it.
  prompt: '**Claim:** the damper feeds the bouncing instead of calming it.'
  reference_answer: A damper should push up while the car goes down. To test it, take it out.
  difficulty: 3
- key: show-me-the-line-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - load     1500 N on each side
  - left     spring 30000 N/m
  - right    spring 15000 N/m
  - screen   leans to the right
  solved:
  - 'A smaller case: “the lamp bobs so long because its damper is off.”'
  - 'The line “damper: 0” backs it up. The line “lamp: bobs” only repeats the trouble.'
  - Switch it on. If the lamp bobs just as long, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 4 is what you want to explain. Line 1 is equal for both sides, and line 2 is the normal spring.
    reply: 'Half as stiff: 10 cm of stretch against 5 cm.'
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With two equal springs, it still leans
    wrong:
    - t: With two equal springs, it stands straight
      note: That’s what you’d expect if you’re right.
    - t: With more load on both sides, it leans more
      note: That’s what you’d expect if you’re right.
    reply: Then the spring wasn’t the cause.
  prompt: '**Claim:** the car leans to the right because the spring on that side is softer.'
  reference_answer: 1500 ÷ 15000 = 0.1 m on the right, and 0.05 m on the left. Swap in an equal spring and look
    again.
  difficulty: 3
  case_of: show-me-the-line
- key: show-me-the-line-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - rules    the same in both runs
  - run 1    step 0.25 s, explodes
  - run 2    step 0.01 s, calm
  - car      300 kg in both runs
  solved:
  - 'A smaller case: “the lamp bobs so long because its damper is off.”'
  - 'The line “damper: 0” backs it up. The line “lamp: bobs” only repeats the trouble.'
  - Switch it on. If the lamp bobs just as long, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 only shows the trouble. You need the run where one thing is different.
    reply: Only the step has changed, and the trouble is gone.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With steps of 0.01 s, it explodes as well
    wrong:
    - t: With steps of 0.25 s, other cars explode, too
      note: That fits your claim. It doesn’t speak against it.
    - t: With steps of 0.01 s, the computer has more to do
      note: True, but it doesn’t test the claim.
    reply: Then the step wouldn’t be the cause.
  prompt: '**Claim:** the explosion comes from the long step, not from the rules.'
  reference_answer: Change one thing only. If the trouble goes away, you’ve found it.
  difficulty: 3
  case_of: show-me-the-line
- key: damper-recall-a
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: Up is plus. A car is 3 cm above its place of rest, and right now it’s moving down.
  reference_answer: The spring looks at the place, the damper at the velocity.
  difficulty: 1
  format: blanks
  text: The spring pushes it {{down}}, toward rest. The damper pushes it {{up}}, against the motion. When the car
    stands still for an instant, the damper pushes with {{0 N}}.
  decoys:
  - sideways
  - the greatest force
- key: damper-recall-b
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: A car bounces higher and higher. You change the damper and the loop at the same time, and the trouble
    is gone.
  reference_answer: Change one thing at a time. Then the result tells you something.
  difficulty: 1
  format: blanks
  text: Now you {{can’t}} tell which of the two it was. So put only {{one}} of them back. If the trouble {{returns}},
    you’ve found a cause.
  decoys:
  - can
  - both
- key: damper-apply-a
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 200
  tolerance: 0
  unit: N
  prompt: 'You claim: “The damper has the wrong sign.” It gives 400 N for each m/s. The car is going up at 0.5 m/s,
    and up is plus. If you’re right, which force does the log show for the damper, in N, with its sign?'
  reference_answer: 'It pushes along: 400 × 0.5 = +200 N. A right damper would show −200 N.'
  difficulty: 2
- key: damper-distinguish-a
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The damper is the cause:
    - Without it, the bounces stay equal
    Something else is:
    - Without it, they still get higher
    - Without it, the car still flies off
  replies:
  - piece: Without it, they still get higher
    note: There’s no damper now, so it can’t be feeding them.
  prompt: A car bounces higher each time. You take the damper out and look again. What does each result say?
  reference_answer: Take out one part. If the trouble goes with it, it came from there.
  difficulty: 3
- key: damper-transfer-a
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Turned to hot, it gets hot as well
    correct: true
  - text: Turned to hot, it gets cold
    note: That’s what you’d expect if you’re right.
  - text: The pipes are made of copper
    note: They could be swapped or not. It isn’t a test.
  prompt: “My shower gets hot when I turn it to cold, because the two pipes are swapped.” Which result would prove
    that wrong?
  reference_answer: With swapped pipes, hot has to give cold. If both ways give hot, it’s something else.
  difficulty: 3
- key: damper-connect-a
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: A car in your game bounces higher and higher. Put your work in order.
  reference_answer: First look, then claim, then change one thing, and then test it on the same bump. If it still
    gets higher, your claim was wrong.
  difficulty: 3
  format: order
  items:
  - Read the log of the wild ride
  - Say which line you think is the cause
  - Change only that line
  - Drive over the same bump again
---

## One bump, and it never ends {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Your game has a car now. Each wheel has a spring, and next to it a **damper**: a tube of thick oil that holds back whatever moves. The faster the car goes up or down, the harder the damper should push against it. So after a bump, the car comes to rest.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In these logs, up is plus, **place** is how high the car is above rest, and **v** is how fast it goes up.

<!-- task: higher-each-time -->

<!-- task: another-wild-ride -->

<!-- task: show-me-the-line -->

### Case closed
Energy from nothing can come from a force with the wrong sign, from the order of two lines or from a step that is too long. They look alike on the screen.

So take one thing out, or change one thing only, and look again.

## Why the car bounced higher {#full-incident}
<!-- locator: Full text -->

A spring alone would let a car bounce for a long time. So each wheel has a damper as well. Its force goes with the velocity and points against it: **damper = −damping × v**. It takes energy away in both directions, going up and going down, and turns it into heat in the oil.

In the game, the minus was missing. Going down, the damper pushed down. Going up, it pushed up. So it gave energy in each bounce: 5, 6.8, 9.4, 12.8 cm. With the minus, the same car makes 5, 3.7, 2.7, 1.9 cm. These numbers come from a simulation of a 300 kg car on a spring of 30,000 N/m.

The same picture on the screen can have other causes:

- **The old velocity.** Then the car bounces higher even without a damper.
- **A step that is too long.** Then only slow computers show it, and the car changes sides in every frame.
- **A spring with the wrong sign.** Then the car doesn’t bounce at all. It flies off and never comes back.

One test tells them apart: take the damper out. If the bounces stay equal now, the damper was feeding them.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Damped Harmonic Motion](https://openstax.org/books/college-physics-2e/pages/16-7-damped-harmonic-motion) in College Physics 2e by OpenStax, a free textbook.
