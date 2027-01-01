---
slug: free-fall
title: Free fall
objectives:
- Say why heavy and light things fall equally fast without air
- Work out speed and height of something thrown or dropped
- Say what happens at the top of a jump
concepts:
- weight-and-mass
- free-fall
exercises:
- key: pull-and-pace
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Weight: kilograms times the pull on each one.'
  - 'Acceleration: force divided by mass.'
  - Double the mass in both steps. What changes?
  parts:
  - kind: number
    ask: How much does it weigh there, in N?
    right: 8
    reply: 5 × 1.6 = 8.
    slips:
    - t: 5
      note: That’s its mass, in kg. How hard is it pulled?
    - t: 3.125
      note: Each kilogram is pulled, so multiply.
  - kind: number
    ask: Its acceleration, in m/s²?
    right: 1.6
    reply: 8 N ÷ 5 kg = 1.6 m/s².
    slips:
    - t: 8
      note: That’s the pull. Share it over the mass.
    - t: 40
      note: 'Divide by the mass: more mass is harder to move.'
  - kind: choice
    ask: A second one with twice the mass falls beside it. Which one lands first?
    right:
    - Neither, they land together
    wrong:
    - t: The one with twice the mass
      note: It’s pulled twice as hard, and it’s twice as hard to speed up.
    - t: The first one, because it’s lighter
      note: It has less mass to move, and also less pull.
    reply: The mass goes in twice and cancels.
  prompt: On the Moon, gravity pulls with 1.6 N on each kilogram. A toolbox of 5 kg is dropped there, without air.
  reference_answer: 'Weight: 5 × 1.6 = 8 N. Acceleration: 8 ÷ 5 = 1.6 m/s². Twice the mass means twice the pull,
    so the acceleration stays.'
  difficulty: 2
- key: pull-and-pace-2
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Weight: kilograms times the pull on each one.'
  - 'Acceleration: force divided by mass.'
  - Double the mass in both steps. What changes?
  parts:
  - kind: number
    ask: How much does it weigh there, in N?
    right: 37
    reply: 10 × 3.7 = 37.
    slips:
    - t: 10
      note: That’s its mass, in kg. How hard is it pulled?
    - t: 2.7027
      note: Each kilogram is pulled, so multiply.
  - kind: number
    ask: Its acceleration, in m/s²?
    right: 3.7
    reply: 37 N ÷ 10 kg = 3.7 m/s².
    slips:
    - t: 37
      note: That’s the pull. Share it over the mass.
    - t: 370
      note: 'Divide by the mass: more mass is harder to move.'
  - kind: choice
    ask: A second one with twice the mass falls beside it. Which one lands first?
    right:
    - Neither, they land together
    wrong:
    - t: The one with twice the mass
      note: It’s pulled twice as hard, and it’s twice as hard to speed up.
    - t: The first one, because it’s lighter
      note: It has less mass to move, and also less pull.
    reply: The mass goes in twice and cancels.
  prompt: On Mars, gravity pulls with 3.7 N on each kilogram. A rover wheel of 10 kg is dropped there, without air.
  reference_answer: 'Weight: 10 × 3.7 = 37 N. Acceleration: 37 ÷ 10 = 3.7 m/s². Twice the mass means twice the pull,
    so the acceleration stays.'
  difficulty: 2
  case_of: pull-and-pace
- key: pull-and-pace-3
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Weight: kilograms times the pull on each one.'
  - 'Acceleration: force divided by mass.'
  - Double the mass in both steps. What changes?
  parts:
  - kind: number
    ask: How much does it weigh there, in N?
    right: 100
    reply: 4 × 25 = 100.
    slips:
    - t: 4
      note: That’s its mass, in kg. How hard is it pulled?
    - t: 0.16
      note: Each kilogram is pulled, so multiply.
  - kind: number
    ask: Its acceleration, in m/s²?
    right: 25
    reply: 100 N ÷ 4 kg = 25 m/s².
    slips:
    - t: 100
      note: That’s the pull. Share it over the mass.
    - t: 400
      note: 'Divide by the mass: more mass is harder to move.'
  - kind: choice
    ask: A second one with twice the mass falls beside it. Which one lands first?
    right:
    - Neither, they land together
    wrong:
    - t: The one with twice the mass
      note: It’s pulled twice as hard, and it’s twice as hard to speed up.
    - t: The first one, because it’s lighter
      note: It has less mass to move, and also less pull.
    reply: The mass goes in twice and cancels.
  prompt: On Jupiter, gravity pulls with 25 N on each kilogram. A probe of 4 kg is dropped there, without air.
  reference_answer: 'Weight: 4 × 25 = 100 N. Acceleration: 100 ÷ 4 = 25 m/s². Twice the mass means twice the pull,
    so the acceleration stays.'
  difficulty: 2
  case_of: pull-and-pace
- key: heavier-means
  concept: weight-and-mass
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
    reply: It never does.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: What does the claim forget?
    right:
    - Twice the mass is also twice as hard to speed up
    wrong:
    - t: Gravity pulls equally hard on both
      note: 'It doesn’t: the heavy one is pulled twice as hard.'
    - t: Heavy things fall through thicker air
      note: There’s no air here at all.
    reply: '20 N for 2 kg, 10 N for 1 kg: both 10 m/s².'
  prompt: '**Claim:** without air, a thing with twice the mass falls with twice the acceleration.'
  reference_answer: Pull and mass double together, so the acceleration stays at g.
  difficulty: 2
- key: heavier-means-2
  concept: weight-and-mass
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
    reply: It holds only if gravity is equally strong for both.
    inOrder: *id002
  - kind: choice
    ask: Which pair breaks it?
    right:
    - 100 kg on the Moon, 16 kg on Earth
    wrong:
    - t: 10 kg on Earth, 10 kg on Earth
      note: The same weight and the same mass. The claim fits.
    - t: 10 kg on the Moon, 10 kg on Earth
      note: These weigh 16 N and 100 N. The claim is about equal weights.
    reply: Both weigh 160 N.
  prompt: '**Claim:** if two things have the same weight, they have the same mass.'
  reference_answer: Weight is mass times g. With another g, another mass can give the same weight.
  difficulty: 2
  case_of: heavier-means
- key: heavier-means-3
  concept: weight-and-mass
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
    reply: The kilograms travel with the stone.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - Mass is how much stuff there is, and none got lost
    wrong:
    - t: The Moon pulls as hard as Earth
      note: It pulls about six times less.
    - t: It weighs the same there
      note: It weighs less. Mass and weight aren’t the same thing.
    reply: Only the pull on each kilogram changes.
  prompt: '**Claim:** carry a stone from Earth to the Moon, and its mass stays the same.'
  reference_answer: Mass belongs to the stone. Weight is what a planet does to it.
  difficulty: 2
  case_of: heavier-means
- key: up-and-back
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each second takes 10 m/s away, on the way up and on the way down.
  - 'Average velocity: first plus last, divided by 2.'
  - Average velocity times seconds gives the height.
  parts:
  - kind: number
    ask: Velocity after 3 s, in m/s?
    right: -10
    reply: 20 − 30 = −10.
    slips:
    - t: 10
      note: That’s after one second. Go on to 3.
    - t: 50
      note: Gravity points down, so it takes away.
    - t: 30
      note: That’s what gravity takes. Start from what it had.
    - t: 0
      note: It’s 0 only at the top, after 2 s.
  - kind: number
    ask: How high is it then, in m?
    right: 15
    reply: On average (20 − 10) ÷ 2 = 5 m/s, for 3 s.
    slips:
    - t: 60
      note: That’s without gravity.
    - t: -30
      note: It had that velocity only at the end. Use the average.
    - t: 5
      note: That’s the average velocity. Keep it up for 3 s.
    - t: 45
      note: That’s how much gravity takes off the height.
  prompt: A ball goes straight up at 20 m/s. Up is plus, take g = 10 m/s², no air.
  reference_answer: 'After 3 s: 20 − 10 × 3 = −10 m/s, so it’s on its way down. Average velocity 5 m/s for 3 s:
    15 m.'
  difficulty: 2
- key: up-and-back-2
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each second takes 10 m/s away, on the way up and on the way down.
  - 'Average velocity: first plus last, divided by 2.'
  - Average velocity times seconds gives the height.
  parts:
  - kind: number
    ask: Velocity after 2 s, in m/s?
    right: 10
    reply: 30 − 20 = 10.
    slips:
    - t: -10
      note: Right size. Is it above or below 0 by now?
    - t: 50
      note: Gravity points down, so it takes away.
    - t: 20
      note: That’s after one second. Go on to 2.
    - t: 0
      note: It’s 0 only at the top, after 3 s.
  - kind: number
    ask: How high is it then, in m?
    right: 40
    reply: On average (30 + 10) ÷ 2 = 20 m/s, for 2 s.
    slips:
    - t: 60
      note: That’s without gravity.
    - t: 20
      note: That’s how much gravity takes off the height.
  prompt: An arrow goes straight up at 30 m/s. Up is plus, take g = 10 m/s², no air.
  reference_answer: 'After 2 s: 30 − 10 × 2 = 10 m/s, so it’s still climbing. Average velocity 20 m/s for 2 s: 40
    m.'
  difficulty: 2
  case_of: up-and-back
- key: up-and-back-3
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each second takes 10 m/s away, on the way up and on the way down.
  - 'Average velocity: first plus last, divided by 2.'
  - Average velocity times seconds gives the height.
  parts:
  - kind: number
    ask: Velocity after 5 s, in m/s?
    right: -10
    reply: 40 − 50 = −10.
    slips:
    - t: 10
      note: Right size. Is it above or below 0 by now?
    - t: 90
      note: Gravity points down, so it takes away.
    - t: 50
      note: That’s what gravity takes. Start from what it had.
    - t: 30
      note: That’s after one second. Go on to 5.
    - t: 0
      note: It’s 0 only at the top, after 4 s.
  - kind: number
    ask: How high is it then, in m?
    right: 75
    reply: On average (40 − 10) ÷ 2 = 15 m/s, for 5 s.
    slips:
    - t: 200
      note: That’s without gravity.
    - t: -50
      note: It had that velocity only at the end. Use the average.
    - t: 15
      note: That’s the average velocity. Keep it up for 5 s.
    - t: 125
      note: That’s how much gravity takes off the height.
  prompt: A flare goes straight up at 40 m/s. Up is plus, take g = 10 m/s², no air.
  reference_answer: 'After 5 s: 40 − 10 × 5 = −10 m/s, so it’s on its way down. Average velocity 15 m/s for 5 s:
    75 m.'
  difficulty: 2
  case_of: up-and-back
- key: at-the-top
  concept: free-fall
  kind: check
  dimension: application
  format: sort
  groups:
    0 for an instant:
    - Its velocity
    - Its speed
    Not 0:
    - Its acceleration
    - The pull of gravity on it
  replies:
  - piece: Its acceleration
    note: If it were 0, the velocity would stay 0, and the ball would hang there forever.
  - piece: Its velocity
    note: It has stopped climbing and hasn’t started to fall.
  prompt: A ball flies straight up, without air. Sort what you find at the highest point.
  reference_answer: 'The velocity passes through 0. Gravity never takes a break: the acceleration is 10 m/s² downward
    all the time.'
  difficulty: 2
- key: at-the-top-2
  concept: free-fall
  kind: check
  dimension: application
  format: sort
  groups:
    Changes:
    - Its velocity
    - Its height
    Stays the same:
    - Its acceleration
    - Its weight
  replies:
  - piece: Its acceleration
    note: 10 m/s² downward, on the way up, at the top and on the way down.
  - piece: Its velocity
    note: It’s plus on the way up and minus on the way down.
  prompt: A ball goes straight up and comes back, without air. What changes on the way?
  reference_answer: A steady pull gives a steady acceleration, and that changes the velocity by the same amount
    each second.
  difficulty: 2
  case_of: at-the-top
- key: at-the-top-3
  concept: free-fall
  kind: check
  dimension: application
  format: sort
  groups:
    Both point down:
    - A stone you just let go
    - A ball coming back down
    One up, one down:
    - A ball just after it left your hand upward
    - A rocket still climbing, engine off
  replies:
  - piece: A rocket still climbing, engine off
    note: It climbs, so the velocity points up. Gravity already slows it down.
  - piece: A stone you just let go
    note: It starts to fall at once.
  prompt: Which way do velocity and acceleration point, without air?
  reference_answer: The acceleration always points down. Only the velocity turns around.
  difficulty: 2
  case_of: at-the-top
- key: down-the-well
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  solved:
  - It starts at 0 and gains 10 m/s each second.
  - 'Average speed: half of the last one.'
  - For the first second, do the same with 1 s.
  parts:
  - kind: number
    ask: How fast is it when it lands, in m/s?
    right: 30
    reply: 3 × 10 m/s.
    slips:
    - t: 10
      note: That’s after one second.
    - t: 15
      note: That’s its average on the way.
  - kind: number
    ask: How deep does it fall, in m?
    right: 45
    reply: 15 m/s on average × 3 s.
    slips:
    - t: 90
      note: It wasn’t that fast from the start. It began at 0.
    - t: 30
      note: That’s its last speed. How fast was it on average?
    - t: 15
      note: That’s the average speed. It falls for 3 s.
  - kind: number
    ask: How far did it fall in the first second alone, in m?
    right: 5
    reply: From 0 to 10 m/s, on average 5 m/s, for 1 s.
    slips:
    - t: 10
      note: 10 m/s is its speed at the end of that second.
    - t: 15
      note: It falls less in the first second than later on.
  prompt: You drop a stone into a deep well. It lands after 3 s. Take g = 10 m/s², no air.
  reference_answer: 'Last speed 30 m/s, average 15 m/s, for 3 s: 45 m. That’s the same as 5 × 3 × 3.'
  difficulty: 2
- key: down-the-well-2
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  solved:
  - It starts at 0 and gains 10 m/s each second.
  - 'Average speed: half of the last one.'
  - For the first second, do the same with 1 s.
  parts:
  - kind: number
    ask: How fast is it when it lands, in m/s?
    right: 40
    reply: 4 × 10 m/s.
    slips:
    - t: 10
      note: That’s after one second.
    - t: 20
      note: That’s its average on the way.
  - kind: number
    ask: How deep does it fall, in m?
    right: 80
    reply: 20 m/s on average × 4 s.
    slips:
    - t: 160
      note: It wasn’t that fast from the start. It began at 0.
    - t: 40
      note: That’s its last speed. How fast was it on average?
    - t: 20
      note: That’s the average speed. It falls for 4 s.
  - kind: number
    ask: How far did it fall in the first second alone, in m?
    right: 5
    reply: From 0 to 10 m/s, on average 5 m/s, for 1 s.
    slips:
    - t: 10
      note: 10 m/s is its speed at the end of that second.
    - t: 20
      note: It falls less in the first second than later on.
  prompt: You drop a stone into a canyon. It lands after 4 s. Take g = 10 m/s², no air.
  reference_answer: 'Last speed 40 m/s, average 20 m/s, for 4 s: 80 m. That’s the same as 5 × 4 × 4.'
  difficulty: 2
  case_of: down-the-well
- key: down-the-well-3
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  solved:
  - It starts at 0 and gains 10 m/s each second.
  - 'Average speed: half of the last one.'
  - For the first second, do the same with 1 s.
  parts:
  - kind: number
    ask: How fast is it when it lands, in m/s?
    right: 20
    reply: 2 × 10 m/s.
    slips:
    - t: 10
      note: That’s its average on the way.
  - kind: number
    ask: How deep does it fall, in m?
    right: 20
    reply: 10 m/s on average × 2 s.
    slips:
    - t: 40
      note: It wasn’t that fast from the start. It began at 0.
    - t: 10
      note: That’s the average speed. It falls for 2 s.
  - kind: number
    ask: How far did it fall in the first second alone, in m?
    right: 5
    reply: From 0 to 10 m/s, on average 5 m/s, for 1 s.
    slips:
    - t: 10
      note: It falls less in the first second than later on.
  prompt: You drop a stone into an old mine. It lands after 2 s. Take g = 10 m/s², no air.
  reference_answer: 'Last speed 20 m/s, average 10 m/s, for 2 s: 20 m. That’s the same as 5 × 2 × 2.'
  difficulty: 2
  case_of: down-the-well
- key: crate-trouble
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 5            # kg'
  - 'weight = mass * 10  # N'
  - 'a = weight          # m/s²'
  - 'print(a)            # 50'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Check the units: a force in N, or an acceleration in m/s²? Which line mixes them up?'
    reply: Line 3 takes the pull itself for the acceleration.
  - kind: fix
    ask: Fix it.
    text: a = {{weight / mass}}
    tiles:
    - t: weight * mass
      note: 'Now a heavy crate falls even faster: 250.'
    - t: mass / weight
      note: 'Upside down: force goes on top.'
    reply: 50 N ÷ 5 kg = 10 m/s², like any other crate.
    typed:
    - a = mass * 10 / mass
    - a = 50 / 5
    slips:
    - t: a = mass
      note: Kilograms aren’t an acceleration.
  - kind: choice
    ask: Why did heavy crates fall faster?
    right:
    - The pull grew with the mass, and nothing divided it out
    wrong:
    - t: 10 N per kilogram is too much
      note: It’s about right for Earth.
    - t: Heavy crates really do fall faster
      note: Not without air. Their mass holds them back just as much.
    reply: More pull, and just as much more to move.
  prompt: A light crate and a heavy one fall off a roof, without air. In the game the heavy one shoots down.
  reference_answer: 'Acceleration is force divided by mass: 50 ÷ 5 = 10 m/s².'
  difficulty: 2
- key: crate-trouble-2
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 30             # kg'
  - 'weight = mass * 1.6   # N'
  - a = 60 / weight
  - 'print(a)              # 1.25'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: What makes a crate hard to speed up, its mass or its weight? Which line uses the other one?
    reply: Line 3 divides by newtons and not by kilograms.
  - kind: fix
    ask: Fix it.
    text: a = 60 / {{mass}}
    tiles:
    - t: (weight * 10)
      note: 'That makes it even slower: 0.125.'
    - t: (mass / 10)
      note: The Moon takes no mass away from the crate.
    reply: 60 N ÷ 30 kg = 2 m/s², on the Moon as on Earth.
    typed:
    - a = 60 / 30
    - a = 1 / mass * 60
    slips:
    - t: a = 60
      note: That’s the push, in N.
  - kind: choice
    ask: What stays the same on the Moon?
    right:
    - How hard it is to speed the crate up
    wrong:
    - t: How hard it is to lift the crate
      note: Lifting is easier there, because the weight is smaller.
    - t: How hard the crate presses on the ground
      note: It presses less there.
    reply: Lifting works against the weight. Speeding up sideways works against the mass.
  prompt: On the Moon, a robot pushes a 30 kg crate sideways over smooth ice with 60 N. In the game it’s too slow.
  reference_answer: Force divided by mass gives the acceleration. The weight isn’t needed for a push along smooth
    ice.
  difficulty: 2
  case_of: crate-trouble
- key: crate-trouble-3
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  code:
  - 'g = 1.6    # N per kg, no air'
  - hammer = round(1.5 * g / 1.5, 1)
  - feather = round(0.03 * g / 0.03, 1)
  - 'print(hammer, feather)   # 1.6 1.6'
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
    - More pull on the hammer, and more mass to move
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: On the Moon, nothing has any weight
      note: 'Both have weight: g is 1.6 there, not 0.'
    reply: An astronaut tried it on the Moon in 1971. They landed together.
  prompt: 'On the Moon a hammer and a feather land together. A tester says: “The hammer must win, so this is a bug.”'
  reference_answer: 'Without air, the mass cancels: both fall with 1.6 m/s².'
  difficulty: 2
  case_of: crate-trouble
- key: jump-trouble
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 20    # m/s, up is plus'
  - 'for second in range(3):'
  - '    v = max(v - 10, 0)'
  - 'print(v)  # 0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 20, then 10, then 0. What comes next? Which line doesn’t allow it?
    reply: Line 3 stops at 0.
  - kind: fix
    ask: Fix it.
    text: '    v = {{v - 10}}'
    tiles:
    - t: abs(v - 10)
      note: Then it turns upward again after the top.
    - t: min(v - 10, 0)
      note: That throws away the climb in the first second.
    reply: '20 − 3 × 10 = −10 m/s: on its way down.'
    typed:
    - '    v -= 10'
    - '    v = -10 + v'
    slips:
    - t: '    v = v + 10'
      note: Gravity would push it up.
  - kind: choice
    ask: What did line 3 get wrong about the top?
    right:
    - Gravity goes on, even when the velocity is 0
    wrong:
    - t: The top comes too early
      note: After 2 s the velocity is 0. That’s right.
    - t: The character is too heavy
      note: Mass doesn’t matter here.
    reply: 0 is just one number on the way from plus to minus.
  prompt: A character jumps up at 20 m/s. In the game it stays in the air and never comes down.
  reference_answer: Gravity takes 10 m/s in every second, also in the one after the top.
  difficulty: 2
- key: jump-trouble-2
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 15    # m/s, up is plus'
  - 'g = 10    # m/s²'
  - 'v = v + g * 2   # 2 s later'
  - 'print(v)  # 35'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Up is plus. Which way does gravity point, and which line ignores that?
    reply: Line 3 lets gravity push upward.
  - kind: fix
    ask: Fix it.
    text: 'v = {{v - g * 2}}   # 2 s later'
    tiles:
    - t: g * 2 - v
      note: Right size, but now a falling ball counts as plus.
    - t: v - g
      note: That’s only one second of gravity.
    reply: 15 − 20 = −5 m/s.
    typed:
    - v = v - 2 * g
    - v -= g * 2
    - v = 15 - 20
    slips:
    - t: v = -g * 2
      note: That forgets the 15 m/s it had.
  - kind: choice
    ask: How could you notice it at once?
    right:
    - A thrown ball must get slower on its way up
    wrong:
    - t: 35 is an odd number
      note: Odd numbers are fine.
    - t: The units don’t fit
      note: They do. A sign has no unit.
    reply: Units don’t see a wrong sign. Common sense does.
  prompt: A ball goes up at 15 m/s. In the game it flies off faster and faster.
  reference_answer: 'With up as plus, gravity counts as minus: 15 − 10 × 2 = −5 m/s.'
  difficulty: 2
  case_of: jump-trouble
- key: jump-trouble-3
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 10    # m/s, up is plus'
  - 't = 2     # s'
  - height = v * t - 5 * t * t
  - 'print(height)   # 0'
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
    - 1 s up, 1 s down, and it’s back
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Its acceleration is 0 at the top
      note: It’s 10 m/s² downward there too.
    reply: After 1 s it was 5 m high.
  prompt: 'A ball goes up at 10 m/s. After 2 s the game says its height is 0. A tester says: “So it never flew.”'
  reference_answer: '20 m without gravity, minus 20 m that gravity takes: it’s back in the hand.'
  difficulty: 2
  case_of: jump-trouble
- key: weight-recall-a
  concept: weight-and-mass
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Twice the mass means twice the {{pull}}, but it’s also twice as hard to {{speed up}}. So the {{acceleration}}
    stays the same.
  decoys:
  - slow down
  - weight
  prompt: Why do a heavy and a light thing fall equally fast without air?
  reference_answer: More mass means more pull, and it’s harder to speed up by just as much.
  difficulty: 1
- key: weight-recall-b
  concept: weight-and-mass
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 7
  tolerance: 0
  unit: kg
  prompt: On Earth, take g = 10 N per kilogram. What is the mass of a bag that weighs 70 N, in kg?
  reference_answer: 70 ÷ 10 = 7 kg.
  difficulty: 1
- key: weight-apply-a
  concept: weight-and-mass
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: m/s²
  prompt: A 2 kg drone is lifted by 30 N and pulled down by its weight. Take g = 10 N per kilogram. What is its
    acceleration, in m/s²? Up is plus.
  reference_answer: 'Its weight is 20 N, so 10 N are left: 10 ÷ 2 = 5 m/s².'
  difficulty: 2
- key: weight-distinguish-a
  concept: weight-and-mass
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Mass:
    - How hard is it to get a floating crate moving?
    - How much flour is in the bag?
    Weight:
    - Will the rope break when the crate hangs on it?
    - How deep does the crate press into the snow?
  replies:
  - piece: How hard is it to get a floating crate moving?
    note: Nothing has to be lifted, and it’s still hard. That’s mass.
  prompt: Which question is about mass, and which one about weight?
  reference_answer: Mass is how much there is to move. Weight is how hard it’s pulled down.
  difficulty: 3
- key: weight-transfer-a
  concept: weight-and-mass
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The motor doesn’t push harder just because there’s more mass
    correct: true
  - text: The heavier truck has more gravity pulling it back
    note: Gravity pulls down, not back.
  - text: Falling things have no mass
    note: They do. Their pull grows along with it.
  prompt: Two trucks share the same motor. Truck B carries twice the load of truck A, and weighs twice as much in
    total. Why don’t they speed up equally, as falling things do?
  reference_answer: For falling things the pull grows with the mass. A motor pushes the same, whatever the mass.
  difficulty: 3
- key: fall-recall-a
  concept: free-fall
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: At the top its velocity is {{0}}, and its acceleration is {{10 m/s² downward}}.
  decoys:
  - 10 m/s² upward
  - 5 m/s
  prompt: A ball is thrown straight up. What is true at the very top, without air?
  reference_answer: Velocity 0 for an instant, acceleration 10 m/s² downward as always.
  difficulty: 1
- key: fall-recall-b
  concept: free-fall
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 30
  tolerance: 0
  unit: m/s
  prompt: You drop a key from rest. Take g = 10 m/s², no air. How fast is it after 3 s, in m/s?
  reference_answer: 3 × 10 = 30 m/s, downward.
  difficulty: 1
- key: fall-apply-a
  concept: free-fall
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 125
  tolerance: 0
  unit: m
  prompt: A nut comes loose from a high crane and falls for 5 s. Take g = 10 m/s², no air. How far does it fall,
    in m?
  reference_answer: 'From 0 to 50 m/s, on average 25 m/s, for 5 s: 125 m.'
  difficulty: 2
- key: fall-distinguish-a
  concept: free-fall
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Free fall:
    - A steel ball just dropped
    - A steel ball on its way up after a throw
    Not free fall:
    - A parachute sinking at a steady 5 m/s
    - A lift going down at a steady 2 m/s
  replies:
  - piece: A steel ball on its way up after a throw
    note: The hand is gone. Only gravity acts, so this is free fall already.
  prompt: Which of these are in free fall, with gravity as the only force that counts?
  reference_answer: Free fall can go up, too. What matters is that nothing else pushes.
  difficulty: 3
- key: fall-transfer-a
  concept: free-fall
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: m/s²
  prompt: On a planet, a dropped stone falls 2 m in the first second. What is g there, in m/s²?
  reference_answer: 'On average 2 m/s in that second, so 4 m/s at its end: 4 m/s².'
  difficulty: 3
- key: fall-connect-a
  concept: free-fall
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - v = 0
  - 'for second in range(4):'
  - '    v = 10'
  - print(v)
  wrong: 2
  fix: '    v = v - 10'
  decoys:
  - '    v = v + 10'
  - '    v = v * 10'
  replies:
  - piece: '    v = v + 10'
    note: With up as plus, that would be falling upward.
  prompt: A bolt falls from rest for 4 s. Up is plus, so it should end at −40 m/s. Fix the wrong line.
  reference_answer: Keep the old velocity, and let gravity take 10 m/s each second.
  difficulty: 3
---

## Two crates off a roof {#weight}
<!-- locator: Idea 1 -->
<!-- concept: weight-and-mass -->
<!-- short -->

Your characters can jump and drop things now. A tester pushes two crates off a roof at the same moment.

<!-- figure: 1 -->

### More mass, more pull
In your head, the roof stands on Earth, and there’s no air.

<!-- figure: 2 -->

### Together
Back to the two crates.

<!-- figure: 3 -->

<!-- task: pull-and-pace -->

<!-- task: heavier-means -->

## Up, over the top, and down {#fall}
<!-- locator: Idea 2 -->
<!-- concept: free-fall -->
<!-- short -->

### A ball that hangs in the air
On your game’s moon, gravity takes 2 m/s away in every second. Here a ball goes up at 4 m/s. Up is plus, and the runner on the track shows the height: right is up.

<!-- figure: 1 -->

### The first second
On Earth it’s about 10 m/s in every second. To be exact it’s 9.8, but 10 is easier on paper.

<!-- figure: 2 -->

<!-- task: up-and-back -->

<!-- task: at-the-top -->

<!-- task: down-the-well -->

### When there is air
Same height, same moment: a steel ball and a feather.

<!-- figure: 3 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: free-fall -->
<!-- short -->

<!-- task: crate-trouble -->

<!-- task: jump-trouble -->

### Tell a friend
Without air, everything falls with the same acceleration, heavy or light. It acts on the way up, at the top and on the way down.

Next puzzle: a character runs off a ledge. It moves sideways and falls at the same time. Where does it land?

## Why heavy and light fall alike {#full-weight}
<!-- locator: Full text -->

**Mass** is how much stuff there is, in kilograms. **Weight** is the force of gravity on it, in newtons. Near the ground, Earth pulls with about 10 N on each kilogram, so weight = mass × g. To be exact, g is about 9.8 on Earth. On the Moon it’s 1.6.

Drop a 1 kg crate and a 6 kg crate. The heavy one is pulled 6 times as hard: 60 N against 10 N. But it’s also 6 times as hard to speed up. Force divided by mass gives 60 ÷ 6 = 10 and 10 ÷ 1 = 10 m/s². The mass goes in twice and cancels.

So without air, everything near the ground gains about 10 m/s downward in every second. “10 N per kilogram” and “10 m/s²” are the same number with two meanings.

## Free fall {#full-fall}
<!-- locator: Full text -->

**Free fall** means that gravity is the only force. It starts when the hand lets go, even if the thing is still going up.

With up as plus, the velocity changes by −10 m/s every second. A ball thrown up at 20 m/s has 10 m/s after one second, 0 after two, and −10 m/s after three. At the top the velocity is 0 for an instant. The acceleration isn’t: if it were, the ball would stay up there.

How far does something fall from rest? After 1 s it has 10 m/s. On average it had 5 m/s, so it fell 5 m and not 10. After t seconds its average is 5 × t, so it has fallen **5 × t × t** meters: 5, 20, 45, 80.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

All of this leaves out the air. Air pushes back, and harder the faster something falls. A steel ball hardly notices in the first seconds. A feather has little weight, so the air soon balances it, and it floats down at a steady speed.

That’s why “heavier falls faster” looks true in daily life. It’s the air, not the mass alone. On the Moon, without air, an astronaut dropped a hammer and a feather, and they landed together.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Falling Objects](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects) in College Physics 2e by OpenStax, a free textbook.
- [The hammer and the feather on the Moon](https://science.nasa.gov/resource/the-apollo-15-hammer-feather-drop/) by NASA, a video from Apollo 15.
