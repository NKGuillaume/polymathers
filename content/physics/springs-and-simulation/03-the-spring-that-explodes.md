---
slug: the-spring-that-explodes
title: Speed before position
objectives:
- Work out how much energy a spring holds
- Say why moving with the old velocity makes energy from nothing
- Fix the loop, and check it with the energy
concepts:
- spring-energy
- speed-before-position
exercises:
- key: joules-in-a-spring
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Energy in a spring: ½ × stiffness × stretch × stretch.'
  - Nothing rubs, so all of it turns into motion.
  - ½ × mass × speed × speed.
  parts:
  - kind: number
    ask: How much energy does the spring hold, in J?
    right: 4
    reply: ½ × 200 × 0.2 × 0.2 = 4.
    slips:
    - t: 8
      note: The force starts at 0 and grows, so it’s only half on average.
    - t: 40
      note: That’s the force, in newtons. Energy needs the way as well.
    - t: 20
      note: 'The stretch counts twice: once for the force, once for the way.'
    - t: 40000
      note: Use meters, not centimeters.
  - kind: number
    ask: How fast does it fly off, in m/s?
    right: 2
    reply: ½ × 2 × 2 × 2 = 4.
    slips:
    - t: 4
      note: That’s v × v. Which number times itself gives that?
  prompt: A spring shoots a ball. The spring has 200 N/m and is pressed together by 20 cm. It pushes 2 kg away on
    a level, smooth track.
  reference_answer: '½ × 200 × 0.2 × 0.2 = 4 J. All of it turns into motion: ½ × 2 × v × v = 4, so v × v = 4 and
    v = 2 m/s.'
  difficulty: 2
- key: joules-in-a-spring-2
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Energy in a spring: ½ × stiffness × stretch × stretch.'
  - Nothing rubs, so all of it turns into motion.
  - ½ × mass × speed × speed.
  parts:
  - kind: number
    ask: How much energy does the spring hold, in J?
    right: 18
    reply: ½ × 400 × 0.3 × 0.3 = 18.
    slips:
    - t: 36
      note: The force starts at 0 and grows, so it’s only half on average.
    - t: 120
      note: That’s the force, in newtons. Energy needs the way as well.
    - t: 60
      note: 'The stretch counts twice: once for the force, once for the way.'
    - t: 180000
      note: Use meters, not centimeters.
  - kind: number
    ask: How fast does it fly off, in m/s?
    right: 6
    reply: ½ × 1 × 6 × 6 = 18.
    slips:
    - t: 36
      note: That’s v × v. Which number times itself gives that?
    - t: 18
      note: Kinetic energy is ½ × mass × speed × speed. Undo each step.
  prompt: A spring pushes off a cart. The spring has 400 N/m and is pressed together by 30 cm. It pushes 1 kg away
    on a level, smooth track.
  reference_answer: '½ × 400 × 0.3 × 0.3 = 18 J. All of it turns into motion: ½ × 1 × v × v = 18, so v × v = 36
    and v = 6 m/s.'
  difficulty: 2
  case_of: joules-in-a-spring
- key: joules-in-a-spring-3
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Energy in a spring: ½ × stiffness × stretch × stretch.'
  - Nothing rubs, so all of it turns into motion.
  - ½ × mass × speed × speed.
  parts:
  - kind: number
    ask: How much energy does the spring hold, in J?
    right: 8
    reply: ½ × 100 × 0.4 × 0.4 = 8.
    slips:
    - t: 16
      note: The force starts at 0 and grows, so it’s only half on average.
    - t: 40
      note: That’s the force, in newtons. Energy needs the way as well.
    - t: 20
      note: 'The stretch counts twice: once for the force, once for the way.'
    - t: 80000
      note: Use meters, not centimeters.
  - kind: number
    ask: How fast does it fly off, in m/s?
    right: 8
    reply: ½ × 0.25 × 8 × 8 = 8.
    slips:
    - t: 64
      note: That’s v × v. Which number times itself gives that?
    - t: 32
      note: Kinetic energy is ½ × mass × speed × speed. Undo each step.
  prompt: A toy shoots a puck. The spring has 100 N/m and is pressed together by 40 cm. It pushes 0.25 kg away on
    a level, smooth track.
  reference_answer: '½ × 100 × 0.4 × 0.4 = 8 J. All of it turns into motion: ½ × 0.25 × v × v = 8, so v × v = 64
    and v = 8 m/s.'
  difficulty: 2
  case_of: joules-in-a-spring
- key: spring-and-motion
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - Count both kinds of energy.
  - What is the speed at the far end?
  - ½ × stiffness × stretch × stretch = all of it.
  parts:
  - kind: number
    ask: How much energy is there in all, in J?
    right: 12.5
    reply: 4.5 + 8 = 12.5.
    slips:
    - t: 4.5
      note: That’s in the spring. But the thing is moving, too.
    - t: 8
      note: That’s the motion. But the spring is stretched, too.
    - t: 25
      note: Both sums have a ½ in front.
  - kind: number
    ask: How far from rest does it get at most, in m?
    right: 0.5
    reply: At the far end the speed is 0, so the spring holds all 12.5 J.
    slips:
    - t: 0.3
      note: That’s where it is now. But it’s still moving.
    - t: 0.25
      note: That’s stretch × stretch. Take the root.
  prompt: A cart swings on a spring. It has 1 kg, and the spring has 100 N/m. Right now it’s 0.3 m away from rest
    and moves at 4 m/s. Nothing rubs.
  reference_answer: '4.5 J in the spring and 8 J of motion: 12.5 J. At the far end all of it is in the spring: ½
    × 100 × 0.5 × 0.5 = 12.5, so 0.5 m.'
  difficulty: 2
- key: spring-and-motion-2
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - Count both kinds of energy.
  - What is the speed at the far end?
  - ½ × stiffness × stretch × stretch = all of it.
  parts:
  - kind: number
    ask: How much energy is there in all, in J?
    right: 200
    reply: 72 + 128 = 200.
    slips:
    - t: 72
      note: That’s in the spring. But the thing is moving, too.
    - t: 128
      note: That’s the motion. But the spring is stretched, too.
    - t: 400
      note: Both sums have a ½ in front.
  - kind: number
    ask: How far from rest does it get at most, in m?
    right: 1
    reply: At the far end the speed is 0, so the spring holds all 200 J.
    slips:
    - t: 0.6
      note: That’s where it is now. But it’s still moving.
  prompt: A block swings on a spring. It has 4 kg, and the spring has 400 N/m. Right now it’s 0.6 m away from rest
    and moves at 8 m/s. Nothing rubs.
  reference_answer: '72 J in the spring and 128 J of motion: 200 J. At the far end all of it is in the spring: ½
    × 400 × 1 × 1 = 200, so 1 m.'
  difficulty: 2
  case_of: spring-and-motion
- key: spring-and-motion-3
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - Count both kinds of energy.
  - What is the speed at the far end?
  - ½ × stiffness × stretch × stretch = all of it.
  parts:
  - kind: number
    ask: How much energy is there in all, in J?
    right: 6.25
    reply: 4 + 2.25 = 6.25.
    slips:
    - t: 4
      note: That’s in the spring. But the thing is moving, too.
    - t: 2.25
      note: That’s the motion. But the spring is stretched, too.
    - t: 12.5
      note: Both sums have a ½ in front.
  - kind: number
    ask: How far from rest does it get at most, in m?
    right: 0.5
    reply: At the far end the speed is 0, so the spring holds all 6.25 J.
    slips:
    - t: 0.4
      note: That’s where it is now. But it’s still moving.
    - t: 0.25
      note: That’s stretch × stretch. Take the root.
  prompt: A weight slides back and forth on a spring. It has 2 kg, and the spring has 50 N/m. Right now it’s 0.4
    m away from rest and moves at 1.5 m/s. Nothing rubs.
  reference_answer: '4 J in the spring and 2.25 J of motion: 6.25 J. At the far end all of it is in the spring:
    ½ × 50 × 0.5 × 0.5 = 6.25, so 0.5 m.'
  difficulty: 2
  case_of: spring-and-motion
- key: both-orders
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Velocity: old + acceleration × step.'
  - 'Place: old + velocity × step. Which velocity?'
  - The second time, take the one you’ve just worked out.
  parts:
  - kind: number
    ask: The new velocity, in m/s?
    right: 0.6
    reply: 1 + (−4) × 0.1 = 0.6.
    slips:
    - t: 1.4
      note: Look at the sign of the acceleration.
    - t: -3
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: The new place if you move with the old velocity, in m?
    right: 0.5
    reply: 0.4 + 1 × 0.1 = 0.5.
    slips:
    - t: 0.46
      note: That’s with the new velocity. Here it’s the old one’s turn.
    - t: 1.4
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: And if you update the velocity first and move with the new one, in m?
    right: 0.46
    reply: 0.4 + 0.6 × 0.1 = 0.46.
    slips:
    - t: 0.5
      note: That’s with the old velocity.
    - t: 0.56
      note: Start from the old place, not from the one you’ve just worked out.
  prompt: 'A cart on a spring. Now: place 0.4 m, velocity 1 m/s, and the spring gives an acceleration of −4 m/s².
    Do one step of 0.1 s, in both orders.'
  reference_answer: 'New velocity: 1 + (−4) × 0.1 = 0.6 m/s. With the old one, the place is 0.5 m. With the new
    one, it’s 0.4 + 0.6 × 0.1 = 0.46 m.'
  difficulty: 2
- key: both-orders-2
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Velocity: old + acceleration × step.'
  - 'Place: old + velocity × step. Which velocity?'
  - The second time, take the one you’ve just worked out.
  parts:
  - kind: number
    ask: The new velocity, in m/s?
    right: 1.5
    reply: 2 + (−5) × 0.1 = 1.5.
    slips:
    - t: 2.5
      note: Look at the sign of the acceleration.
    - t: -3
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: The new place if you move with the old velocity, in m?
    right: 0.7
    reply: 0.5 + 2 × 0.1 = 0.7.
    slips:
    - t: 0.65
      note: That’s with the new velocity. Here it’s the old one’s turn.
    - t: 2.5
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: And if you update the velocity first and move with the new one, in m?
    right: 0.65
    reply: 0.5 + 1.5 × 0.1 = 0.65.
    slips:
    - t: 0.7
      note: That’s with the old velocity.
    - t: 0.85
      note: Start from the old place, not from the one you’ve just worked out.
  prompt: 'A block on a spring. Now: place 0.5 m, velocity 2 m/s, and the spring gives an acceleration of −5 m/s².
    Do one step of 0.1 s, in both orders.'
  reference_answer: 'New velocity: 2 + (−5) × 0.1 = 1.5 m/s. With the old one, the place is 0.7 m. With the new
    one, it’s 0.5 + 1.5 × 0.1 = 0.65 m.'
  difficulty: 2
  case_of: both-orders
- key: both-orders-3
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Velocity: old + acceleration × step.'
  - 'Place: old + velocity × step. Which velocity?'
  - The second time, take the one you’ve just worked out.
  parts:
  - kind: number
    ask: The new velocity, in m/s?
    right: 1.3
    reply: 1 + 3 × 0.1 = 1.3.
    slips:
    - t: 0.7
      note: Look at the sign of the acceleration.
    - t: 4
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: The new place if you move with the old velocity, in m?
    right: -0.2
    reply: −0.3 + 1 × 0.1 = −0.2.
    slips:
    - t: -0.17
      note: That’s with the new velocity. Here it’s the old one’s turn.
    - t: 0.7
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: And if you update the velocity first and move with the new one, in m?
    right: -0.17
    reply: −0.3 + 1.3 × 0.1 = −0.17.
    slips:
    - t: -0.2
      note: That’s with the old velocity.
    - t: -0.07
      note: Start from the old place, not from the one you’ve just worked out.
  prompt: 'A cart on a spring, to the left of rest. Now: place −0.3 m, velocity 1 m/s, and the spring gives an acceleration
    of 3 m/s². Do one step of 0.1 s, in both orders.'
  reference_answer: 'New velocity: 1 + 3 × 0.1 = 1.3 m/s. With the old one, the place is −0.2 m. With the new one,
    it’s −0.3 + 1.3 × 0.1 = −0.17 m.'
  difficulty: 2
  case_of: both-orders
- key: read-the-energy
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  code:
  - step 0   energy 64 J
  - step 1   energy 80 J
  - step 2   energy 100 J
  solved:
  - Divide each number by the one before.
  - Multiply the last one by that factor.
  - 'Energy from nothing: which line of a spring loop does that?'
  parts:
  - kind: number
    ask: By which factor does the energy grow in each step?
    right: 1.25
    reply: 80 ÷ 64 = 1.25, and 100 ÷ 80 = 1.25.
    slips:
    - t: 16
      note: That’s how much is added in the first step. In the next one it’s more.
    - t: 0.25
      note: That’s the part that is added. What do you multiply the whole by?
  - kind: number
    ask: What will step 3 show, in J?
    right: 125
    reply: 100 × 1.25 = 125.
    slips:
    - t: 120
      note: It doesn’t add the same amount each time. It multiplies.
    - t: 100
      note: Nothing in this log stays the same.
  - kind: choice
    ask: Where do you look first?
    right:
    - At the velocity that moves the cart
    wrong:
    - t: At how heavy the cart is
      note: A heavier cart doesn’t make energy from nothing.
    - t: At how far it was pulled out at first
      note: That sets how much energy there is at step 0. It doesn’t make it grow.
    reply: With the old velocity, each step adds energy.
  prompt: A cart swings on a spring in a game. Nothing rubs, and nobody pushes. This is its log.
  reference_answer: 80 ÷ 64 = 1.25, each time. 100 × 1.25 = 125 J. In nature the energy would stay, so the loop
    makes it.
  difficulty: 2
- key: read-the-energy-2
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  code:
  - step 0   energy 40 J
  - step 1   energy 60 J
  - step 2   energy 90 J
  solved:
  - Divide each number by the one before.
  - Multiply the last one by that factor.
  - 'Energy from nothing: which line of a spring loop does that?'
  parts:
  - kind: number
    ask: By which factor does the energy grow in each step?
    right: 1.5
    reply: 60 ÷ 40 = 1.5, and 90 ÷ 60 = 1.5.
    slips:
    - t: 20
      note: That’s how much is added in the first step. In the next one it’s more.
    - t: 0.5
      note: That’s the part that is added. What do you multiply the whole by?
  - kind: number
    ask: What will step 3 show, in J?
    right: 135
    reply: 90 × 1.5 = 135.
    slips:
    - t: 120
      note: It doesn’t add the same amount each time. It multiplies.
    - t: 90
      note: Nothing in this log stays the same.
  - kind: choice
    ask: Where do you look first?
    right:
    - At the velocity that moves the cart
    wrong:
    - t: At how heavy the cart is
      note: A heavier cart doesn’t make energy from nothing.
    - t: At how far it was pulled out at first
      note: That sets how much energy there is at step 0. It doesn’t make it grow.
    reply: With the old velocity, each step adds energy.
  prompt: A heavy cart swings on a stiff spring. Nothing rubs, and nobody pushes. This is its log.
  reference_answer: 60 ÷ 40 = 1.5, each time. 90 × 1.5 = 135 J. In nature the energy would stay, so the loop makes
    it.
  difficulty: 2
  case_of: read-the-energy
- key: read-the-energy-3
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  code:
  - step 0   energy 50 J
  - step 1   energy 60 J
  - step 2   energy 72 J
  solved:
  - Divide each number by the one before.
  - Multiply the last one by that factor.
  - 'Energy from nothing: which line of a spring loop does that?'
  parts:
  - kind: number
    ask: By which factor does the energy grow in each step?
    right: 1.2
    reply: 60 ÷ 50 = 1.2, and 72 ÷ 60 = 1.2.
    slips:
    - t: 10
      note: That’s how much is added in the first step. In the next one it’s more.
    - t: 0.2
      note: That’s the part that is added. What do you multiply the whole by?
  - kind: number
    ask: What will step 3 show, in J?
    right: 86.4
    reply: 72 × 1.2 = 86.4.
    slips:
    - t: 84
      note: It doesn’t add the same amount each time. It multiplies.
    - t: 72
      note: Nothing in this log stays the same.
  - kind: choice
    ask: Where do you look first?
    right:
    - At the velocity that moves the cart
    wrong:
    - t: At how heavy the cart is
      note: A heavier cart doesn’t make energy from nothing.
    - t: At how far it was pulled out at first
      note: That sets how much energy there is at step 0. It doesn’t make it grow.
    reply: With the old velocity, each step adds energy.
  prompt: A light cart swings on a soft spring. Nothing rubs, and nobody pushes. This is its log.
  reference_answer: 60 ÷ 50 = 1.2, each time. 72 × 1.2 = 86.4 J. In nature the energy would stay, so the loop makes
    it.
  difficulty: 2
  case_of: read-the-energy
- key: true-for-the-loop
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved: &id001
  - Say in your own words what is claimed.
  - Look for a case where it goes wrong.
  - One such case is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: A shorter step adds less, but never nothing.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The factor for each step is always above 1
    wrong:
    - t: Short steps take the computer more time
      note: That’s true, but it says nothing about energy.
    - t: Each step adds the same number of joules
      note: It multiplies. The more energy there is, the more comes on top.
    reply: 1.0016 doesn’t look like much. After 500 steps it’s more than double.
  prompt: '**Claim:** on a swinging spring, a loop that takes all numbers from the start of the step adds energy
    each time, however short the step is.'
  reference_answer: Each step multiplies the energy by a number above 1. A shorter step brings it closer to 1, but
    never down to 1.
  difficulty: 2
- key: true-for-the-loop-2
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Nearly. But not exactly.
    inOrder: *id002
  - kind: choice
    ask: What does it really do?
    right:
    - It wobbles around the true value
    wrong:
    - t: It grows, only more slowly than before
      note: Over many rounds it doesn’t grow.
    - t: It shrinks a little in every round
      note: It comes back up each time.
    reply: It doesn’t run away, and for a game that’s what counts.
  prompt: '**Claim:** if you update the velocity first, the energy stays exactly the same.'
  reference_answer: With a step that’s short enough, the energy goes up and down a little during each round, and
    it doesn’t run away.
  difficulty: 2
  case_of: true-for-the-loop
- key: true-for-the-loop-3
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Try one step by hand, both ways.
    inOrder: *id002
  - kind: choice
    ask: What breaks it?
    right:
    - One line uses what the other one changes
    wrong:
    - t: The computer does the last line first
      note: It goes from top to bottom, always.
    - t: The velocity is a bigger number than the place
      note: Sizes don’t matter here. Who uses whose number?
    reply: The order decides which velocity the cart gets to see.
  prompt: '**Claim:** in a loop, you can swap the line for the velocity and the line for the place. The result is
    the same.'
  reference_answer: The line for the place uses the velocity. So it matters whether that has been updated before.
  difficulty: 2
  case_of: true-for-the-loop
- key: spring-loop-code
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  code:
  - x, v, dt = 2, 0, 0.5
  - a = -4 * x
  - v_new = v + a * dt
  - x_new = x + v * dt
  - 'print(x_new)   # 2.0'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The velocity changes in line 3. Who doesn’t know that yet?
    reply: Line 4 still moves with the old velocity.
  - kind: fix
    ask: Fix it.
    text: x_new = x + {{v_new}} * dt
    tiles:
    - t: a
      note: An acceleration changes the velocity, not the place.
    - t: (v - v_new)
      note: That moves the cart away from rest, to 4 m.
    reply: 2 + (−4) × 0.5 = 0 m.
    typed:
    - x_new = x + dt * v_new
    - x_new = v_new * dt + x
    slips:
    - t: x_new = x + v_new
      note: The step is missing.
  - kind: choice
    ask: How do you check your fix?
    right:
    - Look at the energy after many rounds
    wrong:
    - t: Look whether the cart moves at all
      note: It moved before the fix as well.
    - t: Look at the place after one single step
      note: One step can’t show whether the swings keep growing.
    reply: With the old line, it grows each round. Now it should only wobble.
  prompt: 1 kg on a spring of 4 N/m, 2 m from rest. One step of 0.5 s. The swings grow in every round.
  reference_answer: Use the new velocity for the place. Then the energy doesn’t run away.
  difficulty: 2
- key: spring-loop-code-2
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  code:
  - m, k, x, v = 1, 4, 3, 0
  - moving = m * v * v / 2
  - spring = k * x * x
  - 'print(moving + spring)   # 36.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Work out both energies by hand. Which line is off?
    reply: Line 3 forgets the half.
  - kind: fix
    ask: Fix it.
    text: spring = k * {{x * x / 2}}
    tiles:
    - t: x / 2
      note: Then twice the stretch would give only twice the energy.
    - t: 2 * x * x
      note: 'That’s even more: 72 J.'
    reply: ½ × 4 × 3 × 3 = 18 J.
    typed:
    - spring = 0.5 * k * x * x
    - spring = k * x**2 / 2
    slips:
    - t: spring = k * x
      note: That’s the force of the spring, not its energy.
  - kind: choice
    ask: Why is there a ½ in the energy of a spring?
    right:
    - The force grows from 0, so it’s half on average
    wrong:
    - t: Half of the energy turns into heat
      note: A good spring loses almost nothing.
    - t: The cart moves only half of the time
      note: This is about the spring, not about the cart.
    reply: 'Average force × way: ½ × 12 N × 3 m.'
  prompt: 1 kg on a spring of 4 N/m, 3 m from rest and not moving. The game’s energy meter shows twice too much.
  reference_answer: Energy in a spring is ½ × stiffness × stretch × stretch.
  difficulty: 2
  case_of: spring-loop-code
- key: spring-loop-code-3
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  code:
  - x, v, dt = 2, 0, 0.1
  - v = v - 4 * x * dt
  - x = x + v * dt
  - e = v * v / 2 + 4 * x * x / 2
  - 'print(round(e, 2))   # 7.69'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - It only wobbles, and it will be back
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 7.69 J is the true energy after 0.1 s
      note: In nature it stays at 8 J. The loop is a little off for now.
    reply: 'Watch it over many rounds: it never runs away.'
  prompt: '1 kg on a spring of 4 N/m starts 2 m from rest, with 8 J. After one step a tester says: “7.69 J! Your
    loop loses energy.”'
  reference_answer: With the velocity first, the energy goes a little down and up again. That’s normal for this
    loop.
  difficulty: 2
  case_of: spring-loop-code
- key: stored-recall-a
  concept: spring-energy
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: It’s {{half}} of stiffness × stretch × {{stretch}}. So twice the stretch holds {{4 times}} the energy.
  decoys:
  - all
  - mass
  - twice
  prompt: How much energy does a stretched spring hold?
  reference_answer: ½ × stiffness × stretch × stretch, in joules.
  difficulty: 1
- key: stored-recall-b
  concept: spring-energy
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: J
  prompt: A spring of 600 N/m is pressed together by 0.1 m. How much energy does it hold, in J?
  reference_answer: ½ × 600 × 0.1 × 0.1 = 3 J.
  difficulty: 1
- key: stored-apply-a
  concept: spring-energy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m
  prompt: A spring of 500 N/m, pressed by 0.2 m, shoots a 0.5 kg ball straight up. How many meters higher than its
    start does the ball get, without air? Take g = 10 m/s².
  reference_answer: ½ × 500 × 0.04 = 10 J. 0.5 × 10 × height = 10, so 2 m.
  difficulty: 2
- key: stored-distinguish-a
  concept: spring-energy
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Twice as much:
    - The force
    - The stretch
    4 times as much:
    - The energy it holds
    The same:
    - The stiffness
  replies:
  - piece: The energy it holds
    note: Twice the way, and twice the force on average.
  - piece: The stiffness
    note: It’s still as many newtons for each meter.
  prompt: You stretch a spring twice as far as before. What happens to each of these?
  reference_answer: Force goes with the stretch, energy with stretch × stretch.
  difficulty: 3
- key: stored-transfer-a
  concept: spring-energy
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: It collects your work and gives it back fast
    correct: true
  - text: It makes more energy than you put in
    note: You’d never get out more than you put in.
  - text: It makes the arrow lighter while it flies
    note: The mass of the arrow stays the same.
  prompt: You pull a bow slowly for 2 s. The arrow shoots off in a few hundredths of a second. What does the bow
    do for you?
  reference_answer: The energy is the same, the time is much shorter. So the power is far greater than that of your
    arms.
  difficulty: 3
- key: order-recall-a
  concept: speed-before-position
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Update the {{velocity}} first. Then move the cart with the {{new}} velocity, not with the {{old}} one.
  decoys:
  - mass
  - place
  prompt: A spring in your game swings wider and wider, though nobody pushes it. What do you change in the loop?
  reference_answer: Speed before position.
  difficulty: 1
- key: order-recall-b
  concept: speed-before-position
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: If the cart moves with the old velocity, the energy {{grows}} in every step. With the new one it only {{wobbles}},
    as long as the step isn’t too {{long}}.
  decoys:
  - shrinks
  - short
  - stays exact
  prompt: What does the energy of a spring do in each kind of loop?
  reference_answer: One runs away, the other one doesn’t.
  difficulty: 1
- key: order-apply-a
  concept: speed-before-position
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.5
  tolerance: 0
  unit: m
  prompt: A cart on a spring is at 1 m and stands still. Its acceleration is −8 m/s². The step is 0.25 s, and the
    velocity is updated first. Where is the cart after one step, in m?
  reference_answer: 'Velocity: −8 × 0.25 = −2 m/s. Place: 1 − 2 × 0.25 = 0.5 m.'
  difficulty: 2
- key: order-distinguish-a
  concept: speed-before-position
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Takes the cause away:
    - Update the velocity first, then move
    Only hides it for a while:
    - Use shorter steps
    - Start with a smaller stretch
  replies:
  - piece: Start with a smaller stretch
    note: It starts smaller, but it grows by the same factor.
  - piece: Use shorter steps
    note: The factor gets closer to 1, but it stays above 1.
  prompt: Three ways to change a loop in which a spring explodes slowly. What does each one do?
  reference_answer: The cause is the old velocity. Everything else only buys time.
  difficulty: 3
- key: order-transfer-a
  concept: speed-before-position
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: Whether it moves with the old velocity
    correct: true
  - text: Whether the sun has enough mass in the game
    note: Another mass gives another path, but not one that keeps growing.
  - text: Whether space has enough drag in the game
    note: There’s no air in space. Drag would only hide the trouble.
  prompt: A planet goes around its sun in your game. Nothing slows it or pushes it, yet its path gets wider each
    time. What do you check first?
  reference_answer: 'It’s the same loop as for the spring: a pull toward the middle, and energy that grows from
    nothing.'
  difficulty: 3
- key: order-connect-a
  concept: speed-before-position
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - x, v, dt = 1, 0, 0.1
  - 'for i in range(1000):'
  - '    a = -4 * x'
  - '    x_new = x + v * dt'
  - '    v = v + a * dt'
  - '    x = x_new'
  - print(abs(x) < 2)
  wrong: 3
  fix: '    x_new = x + (v + a * dt) * dt'
  decoys:
  - '    x_new = x - v * dt'
  - '    x_new = x + dt'
  replies:
  - piece: '    x_new = x + dt'
    note: That moves the cart by the same bit each time, whatever its velocity is.
  prompt: A cart swings on a spring. After 100 s it should still be less than 2 m from rest. Fix the wrong line.
  reference_answer: v + a × dt is the new velocity. Moving with it keeps the swings from growing.
  difficulty: 3
---

## It swings by itself {#grows}
<!-- locator: Idea 1 -->
<!-- concept: speed-before-position -->
<!-- short -->

You’ve built a cart on a spring with Euler’s loop. Each line takes the numbers from the start of the step, as you’ve learned it.

<!-- figure: 1 -->

## A meter for energy {#stored}
<!-- locator: Idea 2 -->
<!-- concept: spring-energy -->
<!-- short -->

### What a spring holds
To see what goes wrong, you need to count energy. So first: how much is in a spring?

<!-- figure: 1 -->

<!-- figure: 2 -->

<!-- task: joules-in-a-spring -->

<!-- task: spring-and-motion -->

## The spring that explodes {#explodes}
<!-- locator: Idea 3 -->
<!-- concept: speed-before-position -->
<!-- short -->

### Four loops, one cart

<!-- figure: 2 -->

### One step under the lens

<!-- figure: 3 -->

<!-- task: both-orders -->

<!-- task: read-the-energy -->

### A fix that only looks like one

<!-- figure: 4 -->

<!-- task: true-for-the-loop -->

### Still too long

<!-- figure: 5 -->

<!-- task: spring-loop-code -->

### Tell a friend
Count the energy, and you see what your eyes miss. Moving with the old velocity makes energy from nothing. Update the velocity first, then move, and the swings stay as they are.

Next puzzle: now your loop is a good one. You start it twice, with a difference as thin as a hair. Will both runs end in the same place?

## The energy in a spring {#full-energy}
<!-- locator: Full text -->

To stretch a spring, you push against a force that starts at 0 and grows. On average it’s half of the force at the end. So the work you do, and the energy that the spring holds, is

**energy = ½ × stiffness × stretch × stretch**

200 N/m and 10 cm give 1 J, 20 cm give 4 J. When a cart swings without rubbing, this energy turns into motion and back. The sum of both stays the same.

## Why the simple loop explodes {#full-explodes}
<!-- locator: Full text -->

Take 1 kg on a spring of 4 N/m, 2 m from rest and not moving. It has 8 J. Its acceleration is −8 m/s². After one step of 0.5 s, the velocity is −4 m/s.

- **With the old velocity** (0 m/s), the cart is still at 2 m. Now it has 8 J in the spring and 8 J of motion: 16 J. Every step doubles the energy again.
- **With the new velocity** (−4 m/s), the cart moves to 0 m. It has 8 J of motion and nothing in the spring: 8 J.

With the old velocity, each step multiplies the energy by 1 + (stiffness ÷ mass) × step × step. That’s always more than 1. With a short step it’s close to 1, but a game does 60 steps in a second, and it adds up.

So update the speed before the position:

1. acceleration from the place
2. new velocity from the acceleration
3. new place from the **new** velocity

One more detail. What matters is that one of the two lines already uses the other one’s new number. If a program moves first, and then works out the acceleration from the **new** place, its energy doesn’t run away either. The trouble comes when both lines look back to the start of the step.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The better loop isn’t exact. The energy wobbles a little in each round. With the cart above and steps of 0.1 s, that’s about a tenth up or down. But it doesn’t run away.

It does need a step that is short enough. If step × √(stiffness ÷ mass) is more than 2, this loop explodes as well. For 4 N/m and 1 kg that’s a step of 1 s. Stiff springs and light things need shorter steps.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Energy and the Simple Harmonic Oscillator](https://openstax.org/books/college-physics-2e/pages/16-5-energy-and-the-simple-harmonic-oscillator) in College Physics 2e by OpenStax, a free textbook.
- [Semi-implicit Euler method](https://en.wikipedia.org/wiki/Semi-implicit_Euler_method) on Wikipedia. That’s the official name of the better loop.
- [Single Spring](https://www.myphysicslab.com/springs/single-spring-en.html) by myPhysicsLab, a simulation that shows both kinds of energy.
