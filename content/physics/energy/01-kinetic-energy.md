---
slug: kinetic-energy
title: Kinetic energy
objectives:
- Work out the energy of a moving thing
- Say why twice the speed is four times the energy
- Get the speed back from the energy
concepts:
- kinetic-energy
exercises:
- key: at-two-speeds
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Speed times itself.
  - Times the mass, then half of it.
  - Put the new speed in and start again.
  parts:
  - kind: number
    ask: How much kinetic energy is that, in J?
    right: 250
    reply: ½ × 20 × 5 × 5 = 250.
    slips:
    - t: 500
      note: Take half of that.
    - t: 50
      note: 'The speed counts twice: speed × speed.'
    - t: 100
      note: The speed counts twice, and then take half.
  - kind: number
    ask: And at 10 m/s, in J?
    right: 1000
    reply: '2 times as fast, 4 times the energy: 1000.'
    slips:
    - t: 500
      note: That’s 2 times as much. But the speed counts twice.
    - t: 250
      note: It’s faster now, so it has more.
  prompt: A dog of 20 kg moves at 5 m/s.
  reference_answer: '½ × 20 × 5 × 5 = 250 J. At 2 times the speed it’s 2 × 2 = 4 times as much: 1000 J.'
  difficulty: 2
- key: at-two-speeds-2
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Speed times itself.
  - Times the mass, then half of it.
  - Put the new speed in and start again.
  parts:
  - kind: number
    ask: How much kinetic energy is that, in J?
    right: 9
    reply: ½ × 2 × 3 × 3 = 9.
    slips:
    - t: 18
      note: Take half of that.
    - t: 3
      note: 'The speed counts twice: speed × speed.'
    - t: 6
      note: The speed counts twice, and then take half.
  - kind: number
    ask: And at 12 m/s, in J?
    right: 144
    reply: '4 times as fast, 16 times the energy: 144.'
    slips:
    - t: 36
      note: That’s 4 times as much. But the speed counts twice.
    - t: 9
      note: It’s faster now, so it has more.
  prompt: A ball of 2 kg moves at 3 m/s.
  reference_answer: '½ × 2 × 3 × 3 = 9 J. At 4 times the speed it’s 4 × 4 = 16 times as much: 144 J.'
  difficulty: 2
  case_of: at-two-speeds
- key: at-two-speeds-3
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Speed times itself.
  - Times the mass, then half of it.
  - Put the new speed in and start again.
  parts:
  - kind: number
    ask: How much kinetic energy is that, in J?
    right: 1000
    reply: ½ × 80 × 5 × 5 = 1000.
    slips:
    - t: 2000
      note: Take half of that.
    - t: 200
      note: 'The speed counts twice: speed × speed.'
    - t: 400
      note: The speed counts twice, and then take half.
  - kind: number
    ask: And at 15 m/s, in J?
    right: 9000
    reply: '3 times as fast, 9 times the energy: 9000.'
    slips:
    - t: 3000
      note: That’s 3 times as much. But the speed counts twice.
    - t: 1000
      note: It’s faster now, so it has more.
  prompt: A scooter with its rider, 80 kg in all, moves at 5 m/s.
  reference_answer: '½ × 80 × 5 × 5 = 1000 J. At 3 times the speed it’s 3 × 3 = 9 times as much: 9000 J.'
  difficulty: 2
  case_of: at-two-speeds
- key: back-to-the-speed
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - Double the energy, divide by the mass.
  - That’s speed × speed.
  - Which number times itself gives it?
  parts:
  - kind: number
    ask: How fast is it, in m/s?
    right: 10
    reply: ½ × 2 × 10 × 10 = 100.
    slips:
    - t: 100
      note: That’s speed × speed. Which number times itself gives that?
    - t: 50
      note: Don’t forget the half, and the speed counts twice.
  - kind: number
    ask: Later it has 400 J, 4 times as much. How fast is it now, in m/s?
    right: 20
    reply: ½ × 2 × 20 × 20 = 400.
    slips:
    - t: 40
      note: 'Put it in and check: that gives far more than 400 J.'
    - t: 400
      note: That’s speed × speed.
    - t: 10
      note: More energy of motion means more speed.
  prompt: A drone has a mass of 2 kg and a kinetic energy of 100 J.
  reference_answer: 'speed × speed = 2 × 100 ÷ 2 = 100, so 10 m/s. 4 times the energy is only 2 times the speed:
    20 m/s.'
  difficulty: 2
- key: back-to-the-speed-2
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - Double the energy, divide by the mass.
  - That’s speed × speed.
  - Which number times itself gives it?
  parts:
  - kind: number
    ask: How fast is it, in m/s?
    right: 6
    reply: ½ × 50 × 6 × 6 = 900.
    slips:
    - t: 36
      note: That’s speed × speed. Which number times itself gives that?
    - t: 18
      note: Don’t forget the half, and the speed counts twice.
  - kind: number
    ask: Later it has 8100 J, 9 times as much. How fast is it now, in m/s?
    right: 18
    reply: ½ × 50 × 18 × 18 = 8100.
    slips:
    - t: 54
      note: 'Put it in and check: that gives far more than 8100 J.'
    - t: 324
      note: That’s speed × speed.
    - t: 6
      note: More energy of motion means more speed.
  prompt: A deer has a mass of 50 kg and a kinetic energy of 900 J.
  reference_answer: 'speed × speed = 2 × 900 ÷ 50 = 36, so 6 m/s. 9 times the energy is only 3 times the speed:
    18 m/s.'
  difficulty: 2
  case_of: back-to-the-speed
- key: back-to-the-speed-3
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - Double the energy, divide by the mass.
  - That’s speed × speed.
  - Which number times itself gives it?
  parts:
  - kind: number
    ask: How fast is it, in m/s?
    right: 4
    reply: ½ × 4 × 4 × 4 = 32.
    slips:
    - t: 16
      note: That’s speed × speed. Which number times itself gives that?
    - t: 8
      note: Don’t forget the half, and the speed counts twice.
  - kind: number
    ask: Later it has 800 J, 25 times as much. How fast is it now, in m/s?
    right: 20
    reply: ½ × 4 × 20 × 20 = 800.
    slips:
    - t: 100
      note: 'Put it in and check: that gives far more than 800 J.'
    - t: 400
      note: That’s speed × speed.
    - t: 4
      note: More energy of motion means more speed.
  prompt: A cleaning robot has a mass of 4 kg and a kinetic energy of 32 J.
  reference_answer: 'speed × speed = 2 × 32 ÷ 4 = 16, so 4 m/s. 25 times the energy is only 5 times the speed: 20
    m/s.'
  difficulty: 2
  case_of: back-to-the-speed
- key: how-many-times
  concept: kinetic-energy
  kind: check
  dimension: application
  format: sort
  groups:
    Also 18 J:
    - 1 kg at 6 m/s
    - 36 kg at 1 m/s
    Twice as much:
    - 8 kg at 3 m/s
    - 2 kg at 6 m/s
    4 times as much:
    - 16 kg at 3 m/s
    - 4 kg at 6 m/s
  replies:
  - piece: 1 kg at 6 m/s
    note: 'A quarter of the mass, but twice the speed: 4 times. They cancel.'
  - piece: 2 kg at 6 m/s
    note: 'Half the mass, twice the speed: half of 4 times.'
  - piece: 4 kg at 6 m/s
    note: Twice the speed counts twice.
  prompt: A robot of 4 kg at 3 m/s has 18 J. How much do these have?
  reference_answer: Twice the mass is twice the energy. Twice the speed is 4 times the energy.
  difficulty: 2
- key: how-many-times-2
  concept: kinetic-energy
  kind: check
  dimension: application
  format: sort
  groups:
    Also 100 J:
    - 8 kg at 5 m/s
    - 50 kg at 2 m/s
    Twice as much:
    - 4 kg at 10 m/s
    - 16 kg at 5 m/s
    4 times as much:
    - 2 kg at 20 m/s
    - 8 kg at 10 m/s
  replies:
  - piece: 8 kg at 5 m/s
    note: 4 times the mass, half the speed. They cancel.
  - piece: 16 kg at 5 m/s
    note: Half the speed is a quarter of the energy, but it has 8 times the mass.
  - piece: 2 kg at 20 m/s
    note: Twice the speed counts twice.
  prompt: A robot of 2 kg at 10 m/s has 100 J. How much do these have?
  reference_answer: Twice the mass is twice the energy. Twice the speed is 4 times the energy.
  difficulty: 2
  case_of: how-many-times
- key: how-many-times-3
  concept: kinetic-energy
  kind: check
  dimension: application
  format: sort
  groups:
    It changes:
    - A car brakes for a red light
    - A swimmer gets faster
    It stays:
    - A bus drives around a bend at a steady speed
    - A train rolls along at a steady speed
  replies:
  - piece: A bus drives around a bend at a steady speed
    note: The velocity turns, but the speed stays. Kinetic energy has no direction.
  prompt: Does the kinetic energy change?
  reference_answer: Only mass and speed are in it. The direction isn’t.
  difficulty: 2
  case_of: how-many-times
- key: true-for-motion
  concept: kinetic-energy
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
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It’s 4 times as much.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - '1000 kg at 10 m/s: 50,000 J. At 20 m/s: 200,000 J'
    wrong:
    - t: '1000 kg at 10 m/s: 50,000 J. 2000 kg at 10 m/s: 100,000 J'
      note: That’s twice the mass. The claim is about twice the speed.
    - t: '1000 kg at 0 m/s: 0 J. 2000 kg at 0 m/s: 0 J'
      note: Twice 0 is 0, so the claim fits there.
    reply: 50,000 × 4 = 200,000.
  prompt: '**Claim:** a car at twice the speed has twice the kinetic energy.'
  reference_answer: The speed is multiplied by itself, so twice the speed gives 2 × 2 = 4 times the energy.
  difficulty: 2
- key: true-for-motion-2
  concept: kinetic-energy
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
    reply: It’s never below zero.
    inOrder: *id002
  - kind: choice
    ask: Which cart breaks it?
    right:
    - 2 kg at −3 m/s has 9 J
    wrong:
    - t: 2 kg at 3 m/s has 9 J
      note: This one rolls to the right. The claim is about the left.
    - t: 2 kg at 0 m/s has 0 J
      note: This one doesn’t roll at all.
    reply: −3 × −3 = 9, so the minus is gone.
  prompt: '**Claim:** if right is plus, a cart that rolls to the left has a kinetic energy below zero.'
  reference_answer: A speed times itself is never below zero. Kinetic energy says how much, never which way.
  difficulty: 2
  case_of: true-for-motion
- key: true-for-motion-3
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever the speed is.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - The mass goes in only once
    wrong:
    - t: Heavy things are always faster
      note: The claim is about the same speed.
    - t: The mass is multiplied by itself
      note: Only the speed is.
    reply: '½ × mass × speed × speed: double the mass, double the result.'
  prompt: '**Claim:** at the same speed, twice the mass has twice the kinetic energy.'
  reference_answer: Mass counts once, speed counts twice.
  difficulty: 2
  case_of: true-for-motion
- key: energy-code
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 3    # kg'
  - 'v = 4       # m/s'
  - energy = 0.5 * mass * v
  - 'print(energy)   # 6.0'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Work out ½ × 3 × 4 × 4. Which line leaves something out?
    reply: Line 3 uses the speed only once.
  - kind: fix
    ask: Fix it.
    text: energy = 0.5 * mass * {{v * v}}
    tiles:
    - t: v * 2
      note: 'Twice the speed isn’t the speed times itself: 12 J.'
    - t: v / 2
      note: 'Now it’s even less: 3 J.'
    reply: 0.5 × 3 × 16 = 24 J.
    typed:
    - energy = 0.5 * mass * v**2
    - energy = mass * v * v / 2
    - energy = 0.5 * 3 * 4 * 4
    slips:
    - t: energy = mass * v * v
      note: That’s 48. The half is missing.
  - kind: choice
    ask: How would a player notice?
    right:
    - Fast boards would stop too soon
    wrong:
    - t: Fast boards would never stop at all
      note: They’d have too little energy, so they’d stop too soon.
    - t: Heavy boards would weigh nothing
      note: The weight isn’t in this code.
    reply: With line 3, twice the speed gives only twice the way to stop.
  prompt: A skateboard of 3 kg rolls at 4 m/s. It should have 24 J.
  reference_answer: Kinetic energy is half the mass times speed times speed.
  difficulty: 2
- key: energy-code-2
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 6    # kg'
  - 'v = 2       # m/s'
  - energy = 0.5 * (mass * v)**2
  - 'print(energy)   # 72.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Which number may be multiplied by itself, and which one may not? Look at the brackets.
    reply: In line 3 the brackets square the mass as well.
  - kind: fix
    ask: Fix it.
    text: energy = 0.5 * {{mass * v**2}}
    tiles:
    - t: mass * v
      note: 'Now the speed counts only once: 6 J.'
    - t: mass**2 * v
      note: It’s the speed that counts twice, not the mass.
    reply: 0.5 × 6 × 4 = 12 J.
    typed:
    - energy = 0.5 * mass * v * v
    - energy = mass * v**2 / 2
    slips:
    - t: energy = mass * v**2
      note: That’s 24. The half is missing.
  - kind: choice
    ask: What would the first version do with a cart twice as heavy?
    right:
    - Give it 4 times the energy
    wrong:
    - t: Give it the same energy
      note: The mass is in there, and squared.
    - t: Give it twice the energy, as it should
      note: That’s what the fixed one does.
    reply: 'Mass counts once: twice the mass, twice the energy.'
  prompt: A cart of 6 kg rolls at 2 m/s. It should have 12 J.
  reference_answer: 'Only the speed is squared: 0.5 × 6 × 2 × 2 = 12 J.'
  difficulty: 2
  case_of: energy-code
- key: energy-code-3
  concept: kinetic-energy
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 10   # kg'
  - 'v = -6      # m/s'
  - energy = 0.5 * mass * v * v
  - 'print(energy)   # 180.0'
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
    - −6 × −6 is plus 36
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The sled is too heavy for a minus
      note: With any mass it would be above zero.
    reply: A sled to the left is as hard to stop as one to the right.
  prompt: 'Right is plus, and a sled slides to the left. A tester says: “v is minus, so the energy must be minus,
    too.”'
  reference_answer: 0.5 × 10 × 36 = 180 J. Kinetic energy has no direction, so it’s never below zero.
  difficulty: 2
  case_of: energy-code
- key: move-recall-1
  concept: kinetic-energy
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Kinetic energy is {{half}} of the mass times speed times {{speed}}. Its unit is the {{joule}}.
  decoys:
  - all
  - time
  - newton
  prompt: What is kinetic energy made of?
  reference_answer: ½ × mass × speed × speed, in joules.
  difficulty: 1
- key: move-recall-2
  concept: kinetic-energy
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 60
  tolerance: 0
  unit: J
  prompt: A goat of 30 kg runs at 2 m/s. What is its kinetic energy, in J?
  reference_answer: ½ × 30 × 2 × 2 = 60 J.
  difficulty: 1
- key: move-recall-3
  concept: kinetic-energy
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Three times the mass means {{3}} times the kinetic energy. Three times the speed means {{9}} times the kinetic
    energy.
  decoys:
  - '6'
  - '27'
  prompt: What does more mass do, and what does more speed do?
  reference_answer: 'The mass counts once. The speed counts twice: 3 × 3 = 9.'
  difficulty: 1
- key: move-apply-1
  concept: kinetic-energy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3000
  tolerance: 0
  unit: J
  prompt: An 80 kg cyclist speeds up from 5 m/s to 10 m/s. How much kinetic energy is added, in J?
  reference_answer: '4000 J after, 1000 J before: 3000 J more.'
  difficulty: 2
- key: move-apply-2
  concept: kinetic-energy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: m/s
  prompt: A puck of 0.2 kg has a kinetic energy of 40 J. How fast is it, in m/s?
  reference_answer: '2 × 40 ÷ 0.2 = 400, and 20 × 20 = 400: 20 m/s.'
  difficulty: 2
- key: move-distinguish-1
  concept: kinetic-energy
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Velocity:
    - It has a direction
    - It can be below zero
    Kinetic energy:
    - It’s counted in joules
    - You need the mass for it
  replies:
  - piece: It can be below zero
    note: Minus can mean “to the left”. Energy of motion has no left or right.
  prompt: Velocity and kinetic energy both belong to a moving thing. Which one is meant?
  reference_answer: Velocity says how fast and which way. Kinetic energy says how much the motion holds, for this
    mass.
  difficulty: 3
- key: move-transfer-1
  concept: kinetic-energy
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: Outside a school, the speed limit drops from 50 to 25 km/h. A car keeps to the limit both times. How many
    percent of its kinetic energy does it still have at 25 km/h?
  reference_answer: 'Half the speed is ½ × ½ = ¼ of the energy: 25%. That’s what makes slow streets so much safer.'
  difficulty: 3
- key: move-connect-1
  concept: kinetic-energy
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - mass, v = 20, 5
  - energy = mass * v * v
  - print(energy)
  wrong: 1
  fix: energy = mass * v * v / 2
  decoys:
  - energy = mass * v / 2
  - energy = (mass * v)**2 / 2
  replies:
  - piece: energy = mass * v / 2
    note: That’s 50. The speed counts twice.
  - piece: energy = (mass * v)**2 / 2
    note: That squares the mass as well.
  prompt: A 20 kg cart at 5 m/s should have 250 J. Fix the wrong line.
  reference_answer: ½ × 20 × 5 × 5 = 250 J.
  difficulty: 3
---

## How much motion is that? {#motion}
<!-- locator: Idea 1 -->
<!-- concept: kinetic-energy -->
<!-- short -->

A skater rolls down a ramp and up the other side. How fast are they at the bottom? For that, you need a number that says how much motion they carry. Let’s find it on level ground first.

<!-- figure: 1 -->

### Draw the stop
This is a graph of the skater’s **velocity**. The grass slows them down evenly.

<!-- figure: 2 -->

### Twice, and twice again
Both stops, worked out.

<!-- figure: 3 -->

<!-- task: at-two-speeds -->

<!-- task: back-to-the-speed -->

<!-- task: how-many-times -->

## Speed counts twice {#twice}
<!-- locator: Idea 2 -->
<!-- concept: kinetic-energy -->
<!-- short -->

### Squared or doubled?
Your game shows the energy of a skater.

<!-- figure: 4 -->

<!-- task: true-for-motion -->

### Seen from the train

<!-- figure: 5 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: kinetic-energy -->
<!-- short -->

<!-- task: energy-code -->

### Tell a friend
A moving thing carries kinetic energy: half the mass times speed times speed. Twice the mass is twice the energy. Twice the speed is 4 times the energy.

Next puzzle: at the top of the ramp, the skater stands still and has no kinetic energy. At the bottom they have a lot. Where was it before?

## The energy of motion {#full-motion}
<!-- locator: Full text -->

A thing that moves can push, dent and carry. How much it can do is its **kinetic energy**:

**½ × mass × speed × speed**

The unit is the **joule**, J for short. A skater of 60 kg at 4 m/s has ½ × 60 × 4 × 4 = 480 J.

The mass counts once: twice the mass has twice the energy. The speed counts twice: 2 times as fast is 4 times the energy, 3 times as fast is 9 times, 10 times as fast is 100 times.

## Why the speed counts twice {#full-twice}
<!-- locator: Full text -->

Let something slow the skater down evenly, such as grass that takes off 2 m/s in every second.

- At 4 m/s they stop after 2 s. On average they’re 2 m/s fast, so they get 4 m far.
- At 8 m/s they stop after 4 s. On average they’re 4 m/s fast, so they get 16 m far.

Twice the speed means twice the time and twice the average speed. Together that’s 4 times the way. Cars follow the same rule. With the same brakes, a car at twice the speed needs 4 times the way to stop.

The half comes from here as well: on the way to a stop, the average speed is half of the first one.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Speed depends on where you look from. A cup on the table of a train stands still for the passengers and rushes past for somebody on the platform. So its kinetic energy depends on that as well. Choose one place to measure from and keep to it. In a game that’s usually the ground.

Kinetic energy has no direction and is never below zero. To say which way a thing moves, you still need its velocity.

Close to the speed of light the rule gives too little. At a tenth of that speed it’s still right to about 1%, so for skaters, cars and rockets you don’t have to care.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Kinetic Energy and the Work-Energy Theorem](https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem) in College Physics 2e by OpenStax, a free textbook.
