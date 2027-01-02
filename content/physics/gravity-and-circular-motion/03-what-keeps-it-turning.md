---
slug: what-keeps-it-turning
title: What keeps it turning
objectives:
- Say why a steady speed in a bend is still an acceleration
- Work out how big it is, and which way it points
- Name the real force that keeps something on its circle
concepts:
- centripetal-acceleration
- centripetal-force
exercises:
- key: how-hard-a-bend
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 m/s on a circle with a radius of 4 m.'
  - 2 × 2 ÷ 4 = 1 m/s².
  - 'Twice the speed: 4 × 4 ÷ 4 = 4 m/s². The speed counts twice.'
  parts:
  - kind: number
    ask: How big is its acceleration, in m/s²?
    right: 2
    reply: 6 × 6 ÷ 18 = 2, toward the center.
    slips:
    - t: 0.3333
      note: 'The speed counts twice: speed × speed. Check the units, too.'
    - t: 0
      note: The speed is steady, but the direction changes.
    - t: 36
      note: Now divide by the radius.
    - t: 0.6667
      note: Speed × speed isn’t the same as 2 × speed.
  - kind: number
    ask: And in the same bend at twice the speed, in m/s²?
    right: 8
    reply: 12 × 12 ÷ 18 = 8. That’s 4 times as much.
    slips:
    - t: 4
      note: Twice the speed turns twice as much velocity, in half the time. So it’s more than double.
    - t: 2
      note: The bend is the same, but the speed isn’t.
  prompt: A tram goes around a bend with a radius of 18 m, at a steady 6 m/s.
  reference_answer: '6 × 6 ÷ 18 = 2 m/s², toward the center. At 12 m/s it’s 8 m/s²: 4 times as much.'
  difficulty: 2
- key: how-hard-a-bend-2
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 m/s on a circle with a radius of 4 m.'
  - 2 × 2 ÷ 4 = 1 m/s².
  - 'Twice the speed: 4 × 4 ÷ 4 = 4 m/s². The speed counts twice.'
  parts:
  - kind: number
    ask: How big is its acceleration, in m/s²?
    right: 4
    reply: 10 × 10 ÷ 25 = 4, toward the center.
    slips:
    - t: 0.4
      note: 'The speed counts twice: speed × speed. Check the units, too.'
    - t: 0
      note: The speed is steady, but the direction changes.
    - t: 100
      note: Now divide by the radius.
    - t: 0.8
      note: Speed × speed isn’t the same as 2 × speed.
  - kind: number
    ask: And in the same bend at twice the speed, in m/s²?
    right: 16
    reply: 20 × 20 ÷ 25 = 16. That’s 4 times as much.
    slips:
    - t: 8
      note: Twice the speed turns twice as much velocity, in half the time. So it’s more than double.
    - t: 4
      note: The bend is the same, but the speed isn’t.
  prompt: A horse goes around a bend with a radius of 25 m, at a steady 10 m/s.
  reference_answer: '10 × 10 ÷ 25 = 4 m/s², toward the center. At 20 m/s it’s 16 m/s²: 4 times as much.'
  difficulty: 2
  case_of: how-hard-a-bend
- key: how-hard-a-bend-3
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 m/s on a circle with a radius of 4 m.'
  - 2 × 2 ÷ 4 = 1 m/s².
  - 'Twice the speed: 4 × 4 ÷ 4 = 4 m/s². The speed counts twice.'
  parts:
  - kind: number
    ask: How big is its acceleration, in m/s²?
    right: 8
    reply: 4 × 4 ÷ 2 = 8, toward the center.
    slips:
    - t: 2
      note: 'The speed counts twice: speed × speed. Check the units, too.'
    - t: 0
      note: The speed is steady, but the direction changes.
    - t: 16
      note: Now divide by the radius.
    - t: 4
      note: Speed × speed isn’t the same as 2 × speed.
  - kind: number
    ask: And in the same bend at twice the speed, in m/s²?
    right: 32
    reply: 8 × 8 ÷ 2 = 32. That’s 4 times as much.
    slips:
    - t: 16
      note: Twice the speed turns twice as much velocity, in half the time. So it’s more than double.
    - t: 8
      note: The bend is the same, but the speed isn’t.
  prompt: A skater goes around a bend with a radius of 2 m, at a steady 4 m/s.
  reference_answer: '4 × 4 ÷ 2 = 8 m/s², toward the center. At 8 m/s it’s 32 m/s²: 4 times as much.'
  difficulty: 2
  case_of: how-hard-a-bend
- key: two-arrows
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -6
    - 6
    y:
    - -6
    - 6
    names:
    - across
    - up the map
    stars:
    - at:
      - 5
      - 0
      t: runner
  solved:
  - The arrows start in the middle of the grid, wherever the runner is.
  - 'Velocity: along the circle, at a right angle to the line from the center.'
  - 'Acceleration: speed × speed ÷ radius, from the star toward the center.'
  parts:
  - kind: place
    ask: Drag the velocity arrow, in m/s.
    start:
    - 1
    - 1
    right:
    - 0
    - 4
    t: velocity
    reply: Along the circle, 4 long.
    slips:
    - t:
      - 0
      - -4
      note: Right line, wrong way. It runs up the map.
  - kind: place
    ask: Now the acceleration, in m/s².
    start:
    - 1
    - 1
    right:
    - -2
    - 0
    t: acceleration
    reply: 4 × 4 ÷ 8 = 2, from the runner toward the center.
    slips:
    - t:
      - 2
      - 0
      note: That points away from the center. Which way does the path bend?
  prompt: A ghost runs around a center, seen from above. Right now it’s at the star, on the right side of the circle,
    and runs up the map. Steady 4 m/s, radius 8 m.
  reference_answer: 'The velocity points along the circle: [0, 4]. The acceleration is 4 × 4 ÷ 8 = 2 m/s² and points
    to the center: [−2, 0].'
  difficulty: 2
- key: two-arrows-2
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -6
    - 6
    y:
    - -6
    - 6
    names:
    - across
    - up the map
    stars:
    - at:
      - 0
      - 5
      t: runner
  solved:
  - The arrows start in the middle of the grid, wherever the runner is.
  - 'Velocity: along the circle, at a right angle to the line from the center.'
  - 'Acceleration: speed × speed ÷ radius, from the star toward the center.'
  parts:
  - kind: place
    ask: Drag the velocity arrow, in m/s.
    start:
    - 1
    - 1
    right:
    - 3
    - 0
    t: velocity
    reply: Along the circle, 3 long.
    slips:
    - t:
      - -3
      - 0
      note: Right line, wrong way. It runs to the right.
  - kind: place
    ask: Now the acceleration, in m/s².
    start:
    - 1
    - 1
    right:
    - 0
    - -3
    t: acceleration
    reply: 3 × 3 ÷ 3 = 3, from the runner toward the center.
    slips:
    - t:
      - 0
      - 3
      note: That points away from the center. Which way does the path bend?
  prompt: A robot runs around a center, seen from above. Right now it’s at the star, at the top of the circle, and
    runs to the right. Steady 3 m/s, radius 3 m.
  reference_answer: 'The velocity points along the circle: [3, 0]. The acceleration is 3 × 3 ÷ 3 = 3 m/s² and points
    to the center: [0, −3].'
  difficulty: 2
  case_of: two-arrows
- key: two-arrows-3
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -6
    - 6
    y:
    - -6
    - 6
    names:
    - across
    - up the map
    stars:
    - at:
      - -5
      - 0
      t: runner
  solved:
  - The arrows start in the middle of the grid, wherever the runner is.
  - 'Velocity: along the circle, at a right angle to the line from the center.'
  - 'Acceleration: speed × speed ÷ radius, from the star toward the center.'
  parts:
  - kind: place
    ask: Drag the velocity arrow, in m/s.
    start:
    - 1
    - 1
    right:
    - 0
    - -6
    t: velocity
    reply: Along the circle, 6 long.
    slips:
    - t:
      - 0
      - 6
      note: Right line, wrong way. It runs down the map.
  - kind: place
    ask: Now the acceleration, in m/s².
    start:
    - 1
    - 1
    right:
    - 4
    - 0
    t: acceleration
    reply: 6 × 6 ÷ 9 = 4, from the runner toward the center.
    slips:
    - t:
      - -4
      - 0
      note: That points away from the center. Which way does the path bend?
  prompt: A dog runs around a center, seen from above. Right now it’s at the star, on the left side of the circle,
    and runs down the map. Steady 6 m/s, radius 9 m.
  reference_answer: 'The velocity points along the circle: [0, −6]. The acceleration is 6 × 6 ÷ 9 = 4 m/s² and points
    to the center: [4, 0].'
  difficulty: 2
  case_of: two-arrows
- key: who-does-the-job
  concept: centripetal-force
  kind: check
  dimension: application
  format: sort
  groups:
    Friction:
    - A car on a flat roundabout
    - A coin riding on a turntable
    A pull along a line:
    - A ball on a string
    - A child on a chain carousel
  replies:
  - piece: A coin riding on a turntable
    note: Nothing but the plate touches it. Without friction it would slide.
  - piece: A child on a chain carousel
    note: The slanted chain pulls up and inward.
  prompt: Something goes around in a circle. Which force pulls it inward?
  reference_answer: There’s always something that pulls or pushes inward. Look for what touches the thing.
  difficulty: 2
- key: who-does-the-job-2
  concept: centripetal-force
  kind: check
  dimension: application
  format: sort
  groups:
    Gravity:
    - The Moon around the Earth
    - The Earth around the Sun
    The push of a wall:
    - Wet clothes in a spinning drum
    - A bike on the steep wall of a round track
  replies:
  - piece: The Moon around the Earth
    note: Nothing touches it. Gravity reaches that far.
  - piece: Wet clothes in a spinning drum
    note: The drum wall pushes them inward all the time.
  prompt: Which force keeps each one on its circle?
  reference_answer: Gravity needs no touch. Everything else has to be in contact.
  difficulty: 2
  case_of: who-does-the-job
- key: who-does-the-job-3
  concept: centripetal-force
  kind: check
  dimension: application
  format: sort
  groups:
    A real force on the car:
    - Friction from the road
    - Its weight
    Not a force of its own:
    - “Circle force”
    - “Outward force”
  replies:
  - piece: “Circle force”
    note: That’s a name for a job. Here friction does it.
  - piece: “Outward force”
    note: Nobody out there pulls. The car would just like to go straight on.
  prompt: A list of forces for a car on a flat roundabout. What belongs on it?
  reference_answer: 'Each force needs somebody who gives it: the road, the Earth. “Circle” isn’t anybody.'
  difficulty: 2
  case_of: who-does-the-job
- key: grip-or-slide
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 50 kg runner at 4 m/s on a curve with a radius of 8 m.'
  - 4 × 4 ÷ 8 = 2 m/s², and 50 × 2 = 100 N.
  - 'If the shoes give up to 80 N, that’s too little: the runner slides.'
  parts:
  - kind: number
    ask: How much force toward the center does it need, in N?
    right: 5000
    reply: 1000 × 5 = 5000.
    slips:
    - t: 5
      note: That’s the acceleration. How much force gives that to its mass?
    - t: 500
      note: 'The speed counts twice: speed × speed.'
    - t: 10000
      note: That’s its weight, and it points down.
    - t: 6000
      note: That’s what friction can give. How much does the bend need?
  - kind: choice
    ask: What happens?
    right:
    - It stays in the bend
    wrong:
    - t: It slides out of the bend
      note: It needs 5000 N. Compare that with 6000 N.
    reply: Friction gives just as much as needed, up to its limit.
  prompt: A car has a mass of 1000 kg and goes around a flat bend at 10 m/s. The radius is 20 m. Friction can give
    at most 6000 N sideways.
  reference_answer: '10 × 10 ÷ 20 = 5 m/s², times 1000 kg: 5000 N are needed, and friction can give 6000 N.'
  difficulty: 2
- key: grip-or-slide-2
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 50 kg runner at 4 m/s on a curve with a radius of 8 m.'
  - 4 × 4 ÷ 8 = 2 m/s², and 50 × 2 = 100 N.
  - 'If the shoes give up to 80 N, that’s too little: the runner slides.'
  parts:
  - kind: number
    ask: How much force toward the center does it need, in N?
    right: 12000
    reply: 2000 × 6 = 12000.
    slips:
    - t: 6
      note: That’s the acceleration. How much force gives that to its mass?
    - t: 1000
      note: 'The speed counts twice: speed × speed.'
    - t: 20000
      note: That’s its weight, and it points down.
    - t: 9000
      note: That’s what friction can give. How much does the bend need?
  - kind: choice
    ask: What happens?
    right:
    - It slides out of the bend
    wrong:
    - t: It stays in the bend
      note: It needs 12000 N. Compare that with 9000 N.
    reply: With less pull inward, its path bends less than the road does.
  prompt: A van has a mass of 2000 kg and goes around a flat bend at 12 m/s. The radius is 24 m. Friction can give
    at most 9000 N sideways.
  reference_answer: '12 × 12 ÷ 24 = 6 m/s², times 2000 kg: 12000 N are needed, and friction can give 9000 N.'
  difficulty: 2
  case_of: grip-or-slide
- key: grip-or-slide-3
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 50 kg runner at 4 m/s on a curve with a radius of 8 m.'
  - 4 × 4 ÷ 8 = 2 m/s², and 50 × 2 = 100 N.
  - 'If the shoes give up to 80 N, that’s too little: the runner slides.'
  parts:
  - kind: number
    ask: How much force toward the center does it need, in N?
    right: 600
    reply: 150 × 4 = 600.
    slips:
    - t: 4
      note: That’s the acceleration. How much force gives that to its mass?
    - t: 75
      note: 'The speed counts twice: speed × speed.'
    - t: 1500
      note: That’s its weight, and it points down.
    - t: 700
      note: That’s what friction can give. How much does the bend need?
  - kind: choice
    ask: What happens?
    right:
    - It stays in the bend
    wrong:
    - t: It slides out of the bend
      note: It needs 600 N. Compare that with 700 N.
    reply: Friction gives just as much as needed, up to its limit.
  prompt: A kart has a mass of 150 kg and goes around a flat bend at 8 m/s. The radius is 16 m. Friction can give
    at most 700 N sideways.
  reference_answer: '8 × 8 ÷ 16 = 4 m/s², times 150 kg: 600 N are needed, and friction can give 700 N.'
  difficulty: 2
  case_of: grip-or-slide
- key: round-and-true
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a wider bend always needs less force.”'
  - 'Twice as wide, but at twice the speed: 4 times ÷ 2, so it needs more.'
  - Put numbers on both sides before you decide.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: And it points toward the center.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Its velocity changes direction, and only a force can do that
    wrong:
    - t: Moving things always have a force on them
      note: Going straight on at a steady speed needs none.
    - t: Its speed is high enough
      note: A slow one on a circle needs a net force as well.
    reply: A new direction is a new velocity, so there’s an acceleration.
  prompt: '**Claim:** a thing that goes around a circle at a steady speed has a net force on it.'
  reference_answer: A steady speed isn’t a steady velocity. Changing direction takes a net force.
  difficulty: 2
- key: round-and-true-2
  case_of: round-and-true
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a wider bend always needs less force.”'
  - 'Twice as wide, but at twice the speed: 4 times ÷ 2, so it needs more.'
  - Put numbers on both sides before you decide.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It’s always 4 times as much.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - 10 m/s needs 5000 N, 20 m/s needs 20000 N
    wrong:
    - t: A car of 1000 kg, a truck of 2000 kg, both at 10 m/s
      note: Twice the mass does need twice the force. But the claim is about speed.
    - t: 10 m/s in a tight bend, 20 m/s in a wide one
      note: Those are two bends. The claim is about the same one.
    reply: Twice the speed, four times the force.
  prompt: '**Claim:** for twice the speed in the same bend, you need twice the force inward.'
  reference_answer: The speed counts twice in speed × speed ÷ radius. That’s why a bend gets dangerous so suddenly.
  difficulty: 2
- key: round-and-true-3
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a wider bend always needs less force.”'
  - 'Twice as wide, but at twice the speed: 4 times ÷ 2, so it needs more.'
  - Put numbers on both sides before you decide.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The pull also has to be strong enough.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which case breaks it?
    right:
    - A bend needs 5000 N, ice gives 500 N
    wrong:
    - t: The Moon, pulled all the time by the Earth
      note: There the pull is just enough, so the claim fits.
    - t: A ball on a strong string
      note: The string pulls as hard as needed, so the claim fits.
    reply: It pulls inward, only far too little, and the car slides wide.
  prompt: '**Claim:** a pull toward the center always keeps a thing on its circle.'
  reference_answer: The circle needs exactly mass × speed × speed ÷ radius. With less, the path bends less.
  difficulty: 2
  case_of: round-and-true
- key: bend-trouble
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 10      # m/s'
  - 'r = 5       # m'
  - a = v / r
  - 'print(a)    # 2.0'
  solved:
  - 'A smaller one: 3 m/s and a radius of 1 m should give 3 × 3 ÷ 1 = 9.'
  - A line with v / r gives 3. So one speed is missing.
  - 'Or the radius is off: measure from the center, not across.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: What unit does each line give? a should be in m/s².
    reply: Line 3 gives m/s ÷ m = 1/s. That’s no acceleration.
  - kind: choice
    ask: Why does the speed count twice?
    right:
    - More to turn, and less time for it
    wrong:
    - t: It goes around the small loop twice
      note: The rule holds at every moment, not for whole laps.
    - t: The cart is heavier at high speed
      note: Mass isn’t in this formula at all.
    reply: 'Twice as much to turn, in half the time: 4 times.'
  prompt: A cart goes around a small loop at 10 m/s. In the game it hardly turns at all.
  reference_answer: 'Speed × speed ÷ radius: m²/s² ÷ m leaves m/s².'
  difficulty: 2
- key: bend-trouble-2
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  code:
  - 'across = 40   # m, edge to edge'
  - 'v = 10        # m/s'
  - a = v * v / across
  - 'print(a)      # 2.5'
  solved:
  - 'A smaller one: 3 m/s and a radius of 1 m should give 3 × 3 ÷ 1 = 9.'
  - A line with v / r gives 3. So one speed is missing.
  - 'Or the radius is off: measure from the center, not across.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How far is it from the edge to the center? Which line uses another length?
    reply: Line 3 divides by the whole width.
  - kind: choice
    ask: Why didn’t a unit check find it?
    right:
    - Radius and width are both in meters
    wrong:
    - t: Units don’t work for circles
      note: They work for everything you measure.
    - t: The unit of the speed is wrong
      note: m/s is right.
    reply: The same unit, the wrong length. Half the width is the radius.
  prompt: A roundabout is 40 m from edge to edge. Karts at 10 m/s turn too weakly and drive off it.
  reference_answer: The rule wants the distance to the center, 20 m.
  difficulty: 2
  case_of: bend-trouble
- key: bend-trouble-3
  concept: centripetal-acceleration
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 30      # m/s, steady'
  - 'r = 900     # m'
  - a = v * v / r
  - 'print(a)    # 1.0'
  solved:
  - 'A smaller one: 3 m/s and a radius of 1 m should give 3 × 3 ÷ 1 = 9.'
  - A line with v / r gives 3. So one speed is missing.
  - 'Or the radius is off: measure from the center, not across.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Its direction keeps changing
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The train must be braking a little
      note: Its speed is steady. The 1 m/s² points sideways.
    reply: a = 0 would be right on a straight track.
  prompt: 'A train drives through a wide bend at a steady 30 m/s. A tester says: “Steady speed, so a must be 0.”'
  reference_answer: 900 ÷ 900 = 1 m/s² toward the center of the bend. It only turns the train.
  difficulty: 2
  case_of: bend-trouble
- key: pull-trouble
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'friction = 5000   # N, inward'
  - 'circle = 5000     # N, inward'
  - net = friction + circle
  - print(net)
  solved:
  - 'A smaller one: a 1 kg stone needs 4 N for its circle, and the string gives these 4 N.'
  - So 4 N act on it, not 8. “Needs” is a question, “gives” is the answer.
  - Check whether the code adds the two, or leaves out the mass.
  parts:
  - kind: number
    ask: What does it print?
    right: 10000
    slips:
    - t: 5000
      note: That’s the real net force. What does line 3 add to it?
    - t: 0
      note: Line 3 adds, it doesn’t subtract.
    reply: 5000 + 5000 = 10000. The real net force is 5000 N.
  - kind: choice
    ask: What will players see?
    right:
    - The car turns too sharply
    wrong:
    - t: The car slides out of the bend
      note: It gets too much force inward, not too little.
    - t: The car takes the bend just right
      note: For that, the net force would have to be 5000 N.
    reply: “circle” is what the bend needs, and friction gives it. A need isn’t a force, so don’t add it.
  prompt: The road gives a car 5000 N of friction, just enough for the bend. Read the code before you run it.
  reference_answer: mass × speed × speed ÷ radius says how much is needed. A real force has to give it.
  difficulty: 2
- key: pull-trouble-2
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  code:
  - mass, v, r = 2, 6, 1.5
  - 'pull = v * v / r   # N'
  - print(pull)
  solved:
  - 'A smaller one: a 1 kg stone needs 4 N for its circle, and the string gives these 4 N.'
  - So 4 N act on it, not 8. “Needs” is a question, “gives” is the answer.
  - Check whether the code adds the two, or leaves out the mass.
  parts:
  - kind: number
    ask: What does it print?
    right: 24
    slips:
    - t: 48
      note: That’s the real pull. Which name isn’t used in line 2?
    - t: 4
      note: The speed counts twice in line 2.
    reply: 36 ÷ 1.5 = 24. That’s the acceleration. The pull is 2 × 24 = 48 N.
  - kind: choice
    ask: For which hammer would this code be right?
    right:
    - One of 1 kg
    wrong:
    - t: One that flies at twice the speed
      note: The mass would still be missing.
    - t: One on a longer wire
      note: The radius is in the code already.
    reply: Force = mass × acceleration, and with 1 kg the two numbers are equal.
  prompt: An athlete swings a 2 kg hammer around at 6 m/s, 1.5 m from the center. Read the code before you run it.
  reference_answer: Force = mass × acceleration, in a circle as everywhere.
  difficulty: 2
  case_of: pull-trouble
- key: pull-trouble-3
  concept: centripetal-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'needs = 1000 * 10 * 10 / 25   # N'
  - 'friction = 800   # N, at most'
  - makes_it = friction >= needs
  - print(makes_it)
  solved:
  - 'A smaller one: a 1 kg stone needs 4 N for its circle, and the string gives these 4 N.'
  - So 4 N act on it, not 8. “Needs” is a question, “gives” is the answer.
  - Check whether the code adds the two, or leaves out the mass.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'False'
    wrong:
    - t: 'True'
      note: It needs 4000 N, and the ice gives at most 800.
    reply: 1000 × 10 × 10 ÷ 25 = 4000 N, and 800 is less.
  - kind: choice
    ask: 'A tester says: “The game forgot the force toward the center.” What do you answer?'
    right:
    - Nobody is there to give it
    wrong:
    - t: You’re right, the game should add 4000 N inward
      note: Then the car would turn by magic.
    - t: You’re wrong, cars can never turn on ice at all
      note: At 4 m/s it needs only 640 N, and the ice gives that.
    reply: The bend needs a force, and something real has to give it. Ice can’t, so the car slides.
  prompt: A 1000 kg car takes a bend on ice. Read the code before you run it.
  reference_answer: The bend needs 4000 N, and friction gives at most 800. So the car slides wide, as a real one
    does.
  difficulty: 2
  case_of: pull-trouble
- key: turn-recall-a
  concept: centripetal-acceleration
  kind: end_check
  stage: recall
  dimension: application
  prompt: A bike rides a flat circle at a steady speed, seen from above. Right now it’s at the top of the circle.
    What may its log say?
  reference_answer: The velocity runs along the circle. The acceleration points to the center, which is below the
    bike right now.
  difficulty: 1
  format: sort
  groups:
    Can be:
    - v to the right, a down
    - v to the left, a down
    Can’t be:
    - v to the right, a to the right
    - v to the right, a up
- key: turn-recall-b
  concept: centripetal-acceleration
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 8
  tolerance: 0
  unit: m/s²
  prompt: A toy train runs at 2 m/s on a circle with a radius of 0.5 m. What is its acceleration, in m/s²?
  reference_answer: 4 ÷ 0.5 = 8 m/s².
  difficulty: 1
- key: turn-apply-a
  concept: centripetal-acceleration
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 10
  tolerance: 0
  unit: m/s
  prompt: Passengers feel fine up to 2 m/s² sideways. A tram takes a bend with a radius of 50 m. What is the highest
    speed that still feels fine, in m/s?
  reference_answer: speed × speed = 2 × 50 = 100, so 10 m/s.
  difficulty: 2
- key: turn-distinguish-a
  concept: centripetal-acceleration
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Along the path:
    - A bus pulling away on a straight road
    - A bike braking on a straight road
    Across the path:
    - A bus in a bend at a steady speed
    None:
    - A bus on a straight road at a steady speed
  replies:
  - piece: A bus in a bend at a steady speed
    note: The speed stays, the direction doesn’t. So there is one, and it points to the center.
  prompt: Is there an acceleration, and which way does it point?
  reference_answer: Along the path if the speed changes, across it if the direction does.
  difficulty: 3
- key: turn-transfer-a
  concept: centripetal-acceleration
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Double the radius of the bend
    correct: true
  - text: Halve the radius of the bend
    note: 'A tighter bend needs more: that doubles it.'
  - text: Make the road wider but keep the bend
    note: A wider road alone doesn’t change how sharply it bends.
  prompt: A road planner may keep the speed at 20 m/s but wants to halve the sideways acceleration in a bend. What
    can they do?
  reference_answer: 'speed × speed ÷ radius: twice the radius gives half the acceleration.'
  difficulty: 3
- key: pull-recall-a
  concept: centripetal-force
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'A teammate draws a car in a flat bend: friction inward, 3000 N, and “circle force” inward, 3000 N. What
    do you change?'
  reference_answer: Something real has to do the job, and here it’s friction. “Circle force” is only the name of
    the job.
  difficulty: 1
  format: choice
  options:
  - text: Cross out the “circle force”
    correct: true
  - text: Cross out the friction
    note: 'Friction is real: the road gives it.'
  - text: Turn the “circle force” around
    note: Nobody gives an outward force either.
- key: pull-recall-b
  concept: centripetal-force
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 24
  tolerance: 0
  unit: N
  prompt: A 3 kg bucket swings on a smooth, level circle with an acceleration of 8 m/s². How hard is it pulled toward
    the center, in N?
  reference_answer: 3 × 8 = 24 N.
  difficulty: 1
- key: pull-apply-a
  concept: centripetal-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 450
  tolerance: 0
  unit: N
  prompt: A 50 kg skater holds on to a rope and circles a pole at 6 m/s, 4 m away from it. How hard does the rope
    pull, in N?
  reference_answer: 50 × 36 ÷ 4 = 450 N.
  difficulty: 2
- key: pull-distinguish-a
  concept: centripetal-force
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Gives a force:
    - The road, through friction
    - The Earth, through gravity
    Only a name or a feeling:
    - Being thrown outward
    - The centripetal force, on top of friction
  replies:
  - piece: The centripetal force, on top of friction
    note: Centripetal means “toward the center”. Friction is that force already.
  prompt: A cyclist rides a flat bend. What gives a force, and what is only a feeling or a name?
  reference_answer: The road and the Earth give forces. The rest are words for what happens.
  difficulty: 3
- key: pull-transfer-a
  concept: centripetal-force
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The road’s push now points partly toward the center
    correct: true
  - text: The tilt makes the car lighter, so it needs less force
    note: The Earth pulls it as hard as before, and its mass is the same.
  - text: The tilt takes away the outward force
    note: There was no outward force to take away. Nobody gives one.
  prompt: 'Fast bends are often built at a tilt: the road leans toward the inside of the bend. Why can a car take
    such a bend faster, even in the rain?'
  reference_answer: A road pushes straight out of its surface. Tilted, that push also points a little toward the
    center, so friction has less to do.
  difficulty: 3
- key: pull-connect-a
  concept: centripetal-force
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - mass, v, r = 30, 4, 2
  - a = v * v / r
  - pull = a
  - print(pull)
  wrong: 2
  fix: pull = mass * a
  decoys:
  - pull = mass * v
  - pull = a / mass
  replies:
  - piece: pull = mass * v
    note: Mass times speed isn’t a force. Mass times acceleration is.
  prompt: A 30 kg child rides a small carousel at 4 m/s, 2 m from the center. The pull should be 240 N. Fix the
    wrong line.
  reference_answer: 'Force = mass × acceleration: 30 × 8 = 240 N.'
  difficulty: 3
---

## Steady, and still accelerating? {#turn}
<!-- locator: Idea 1 -->
<!-- concept: centripetal-acceleration -->
<!-- short -->

Your game gets a race track, and a race track has bends.

<!-- figure: 1 -->

### Turn the velocity
The arrow isn’t the road. It shows how fast the car goes, and which way.

<!-- figure: 2 -->

### Toward the center
Back to the roundabout. The arrow **a** is the acceleration.

<!-- figure: 3 -->

<!-- task: how-hard-a-bend -->

<!-- task: two-arrows -->

## Who pulls it inward? {#pull}
<!-- locator: Idea 2 -->
<!-- concept: centripetal-force -->
<!-- short -->

### The car that turned too sharply
A teammate lists the forces on a car in a bend.

<!-- figure: 1 -->

<!-- task: who-does-the-job -->

<!-- task: grip-or-slide -->

<!-- task: round-and-true -->

### Pressed against the door
You know this one from the back seat.

<!-- figure: 2 -->

### When the speed changes too

<!-- figure: 3 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: centripetal-force -->
<!-- short -->

<!-- task: bend-trouble -->

<!-- task: pull-trouble -->

### Tell a friend
Turning is accelerating, even at a steady speed. The acceleration points to the center, and a real force has to give it: a string, friction, a wall or gravity.

Next puzzle: a space station circles the Earth, and the people inside float. Which force keeps it turning up there?

## Turning is accelerating {#full-turn}
<!-- locator: Full text -->

Velocity has a size and a direction. On a circle at a steady speed the size stays and the direction changes all the time. So the velocity changes, and that’s an acceleration.

Which way? Take a car that goes around a left-hand bend at 5 m/s, first to the right, a quarter of a circle later straight up the map. Its velocity went from [5, 0] to [0, 5], so [−5, 5] was added: up and to the left, into the bend. At every moment the acceleration points **to the center**.

How big? **speed × speed ÷ radius.** Twice the speed means twice as much velocity to turn, in half the time, so 4 times the acceleration. A tighter bend, with a smaller radius, needs more as well. And the units fit: m²/s² ÷ m = m/s².

## The force that does it {#full-pull}
<!-- locator: Full text -->

Every acceleration needs a net force. Here it points to the center and has the size **mass × speed × speed ÷ radius**. Books call it the centripetal force, which means “toward the center”.

That’s the name of a job, not one more force. Somebody has to do the job:

- a string, for a ball swung in a circle
- friction, for a car in a flat bend
- a wall, for clothes in a spinning drum
- gravity, for the Moon

So never add a “circle force” to your list. List the real forces, add them up, and check whether they give as much as the circle needs. If they give less, the thing leaves the circle and its path bends less.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

In a turning car it feels as if something throws you outward. Seen from the street, nothing does. Your body would go straight on, the car turns, and the door pushes you inward.

speed × speed ÷ radius gives only the part of the acceleration toward the center. If the thing also gets faster or slower, there’s a second part along the path. A swing is like that: fast at the bottom, slow at the sides.

Friction has a limit. Up to there it gives what the bend needs. Beyond it, the tires slide.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Centripetal Acceleration](https://openstax.org/books/college-physics-2e/pages/6-2-centripetal-acceleration) and [Centripetal Force](https://openstax.org/books/college-physics-2e/pages/6-3-centripetal-force) in College Physics 2e by OpenStax, a free textbook.
- [Ladybug Motion 2D](https://phet.colorado.edu/en/simulations/ladybug-motion-2d) by PhET, where you see both arrows on a ladybug that runs in circles.
