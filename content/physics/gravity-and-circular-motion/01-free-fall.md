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
- key: mass-or-weight
  concept: weight-and-mass
  kind: check
  dimension: application
  format: sort
  groups:
    Mass:
    - Measured in kilograms
    - The same on Earth and on the Moon
    Weight:
    - Measured in newtons
    - Smaller on the Moon than on Earth
  replies:
  - piece: The same on Earth and on the Moon
    note: Nothing was taken away from the crate. So how much stuff is in it?
  - piece: Smaller on the Moon than on Earth
    note: The Moon pulls less. Is the pull the mass, or the weight?
  prompt: Mass or weight? Sort what is said about a crate.
  reference_answer: Mass is how much stuff there is. Weight is how hard gravity pulls on it.
  difficulty: 2
- key: mass-or-weight-2
  concept: weight-and-mass
  kind: check
  dimension: application
  format: sort
  groups:
    Stays the same:
    - How much stuff is in the ball
    - How hard it is to start the ball rolling
    Gets smaller:
    - How hard gravity pulls on the ball
    - How hard the ball presses on your hand
  replies:
  - piece: How hard it is to start the ball rolling
    note: That depends on the mass, and not on gravity.
  - piece: How hard the ball presses on your hand
    note: It presses because gravity pulls it down.
  prompt: A 6 kg bowling ball travels from Earth to the Moon. What changes?
  reference_answer: The mass is still 6 kg. The weight falls from about 60 N to about 10 N.
  difficulty: 2
  case_of: mass-or-weight
- key: pull-and-pace
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: on a comet, gravity pulls with 0.5 N on each kilogram. A 2 kg bag falls.'
  - Its weight is 2 × 0.5 = 1 N, and 1 N on 2 kg gives 0.5 m/s².
  - 'Take 4 kg: 2 N on 4 kg gives 0.5 m/s² again. The mass goes in twice and cancels.'
  parts:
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
  - 'A smaller one: on a comet, gravity pulls with 0.5 N on each kilogram. A 2 kg bag falls.'
  - Its weight is 2 × 0.5 = 1 N, and 1 N on 2 kg gives 0.5 m/s².
  - 'Take 4 kg: 2 N on 4 kg gives 0.5 m/s² again. The mass goes in twice and cancels.'
  parts:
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
  - 'A smaller one: on a comet, gravity pulls with 0.5 N on each kilogram. A 2 kg bag falls.'
  - Its weight is 2 × 0.5 = 1 N, and 1 N on 2 kg gives 0.5 m/s².
  - 'Take 4 kg: 2 N on 4 kg gives 0.5 m/s² again. The mass goes in twice and cancels.'
  parts:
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
  solved:
  - 'Take another claim: “a heavy door and a light door open equally fast if you push them equally hard.”'
  - 'Same push, more mass: the heavy one gains less. The claim breaks.'
  - 'For falling things, ask the same two questions: how big is the pull, and how much has to move?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It never does.
    inOrder:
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
  solved:
  - 'Take another claim: “a heavy door and a light door open equally fast if you push them equally hard.”'
  - 'Same push, more mass: the heavy one gains less. The claim breaks.'
  - 'For falling things, ask the same two questions: how big is the pull, and how much has to move?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It holds only if gravity is equally strong for both.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - 100 kg on the Moon, 16 kg on Earth
    wrong:
    - t: 10 kg on Earth, 10 kg on Earth
      note: The same weight and the same mass. The claim fits.
    - t: 10 kg up on the Moon, 10 kg on Earth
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
  solved:
  - 'Take another claim: “a heavy door and a light door open equally fast if you push them equally hard.”'
  - 'Same push, more mass: the heavy one gains less. The claim breaks.'
  - 'For falling things, ask the same two questions: how big is the pull, and how much has to move?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The kilograms travel with the stone.
    inOrder:
    - Yes, always
    - Not always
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
  - 'A smaller one: a stone falls for 1 s. It lands at 10 m/s.'
  - It started at 0, so on average it had 5 m/s.
  - '5 m/s for 1 s: 5 m.'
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
  prompt: You drop a stone into a deep well. It lands after 3 s. Take g = 10 m/s², no air.
  reference_answer: 'Last speed 30 m/s, average 15 m/s, for 3 s: 45 m. That’s the same as 5 × 3 × 3.'
  difficulty: 2
- key: down-the-well-2
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a stone falls for 1 s. It lands at 10 m/s.'
  - It started at 0, so on average it had 5 m/s.
  - '5 m/s for 1 s: 5 m.'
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
  - 'A smaller one: a stone falls for 1 s. It lands at 10 m/s.'
  - It started at 0, so on average it had 5 m/s.
  - '5 m/s for 1 s: 5 m.'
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
  - 'g = 1.6    # N per kg, no air'
  - hammer = round(1.5 * g / 1.5, 1)
  - feather = round(0.03 * g / 0.03, 1)
  - 'print(hammer, feather)   # 1.6 1.6'
  solved:
  - 'A smaller one: a 2 kg and a 3 kg bag. By hand, both fall with 10 m/s².'
  - The pulls are 20 N and 30 N. What must the code do with them to get 10 both times?
  - If the answer grows with the mass, a division is missing.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The mass cancels for both of them
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: On the Moon, nothing has any weight
      note: 'Both have weight: g is 1.6 there, not 0.'
    reply: An astronaut tried it on the Moon in 1971. They landed together.
  prompt: 'On the Moon a hammer and a feather land together. A tester says: “The hammer must win, so this is a bug.”'
  reference_answer: 'Without air, the mass cancels: both fall with 1.6 m/s².'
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
  solved:
  - 'A smaller one: a 2 kg and a 3 kg bag. By hand, both fall with 10 m/s².'
  - The pulls are 20 N and 30 N. What must the code do with them to get 10 both times?
  - If the answer grows with the mass, a division is missing.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: What makes a crate hard to speed up, its mass or its weight? Which line uses the other one?
    reply: Line 3 divides by newtons and not by kilograms.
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
  case_of: crate-trouble
  concept: weight-and-mass
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 5            # kg'
  - 'weight = mass * 10  # N'
  - 'a = weight          # m/s²'
  - 'print(a)            # 50'
  solved:
  - 'A smaller one: a 2 kg and a 3 kg bag. By hand, both fall with 10 m/s².'
  - The pulls are 20 N and 30 N. What must the code do with them to get 10 both times?
  - If the answer grows with the mass, a division is missing.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Check the units: a force in N, or an acceleration in m/s²? Which line mixes them up?'
    reply: Line 3 takes the pull itself for the acceleration.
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
- key: jump-trouble
  concept: free-fall
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 20    # m/s, up is plus'
  - 'for second in range(3):'
  - '    v = max(v - 10, 0)'
  - print(v)
  solved:
  - 'A smaller one: up at 10 m/s. After 1 s it has 0, after 2 s it has −10.'
  - Write these three numbers beside what the code stores after each turn.
  - The moment where they part shows you what the code believes about gravity.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: -10
      note: That’s the real velocity after 3 s. What does max do in line 3?
    - t: 20
      note: Gravity takes 10 away in each turn.
    reply: 20, 10, 0, and then max keeps it at 0. It should be −10.
  - kind: choice
    ask: What will players see?
    right:
    - It hangs in the air at the top
    wrong:
    - t: It falls back to the ground, as it should do
      note: For that, the velocity would have to go below 0.
    - t: It climbs faster and faster, for ever
      note: Each second takes 10 m/s away, at first.
    reply: '0 is just one number on the way from plus to minus. Gravity goes on: v = v - 10.'
  prompt: A character jumps up at 20 m/s. Read the code before you run it. Each turn of the loop is one second.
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
  - print(v)
  solved:
  - 'A smaller one: up at 10 m/s. After 1 s it has 0, after 2 s it has −10.'
  - Write these three numbers beside what the code stores after each turn.
  - The moment where they part shows you what the code believes about gravity.
  parts:
  - kind: number
    ask: What does it print?
    right: 35
    slips:
    - t: -5
      note: That’s the real velocity after 2 s. Look at the sign in line 3.
    - t: 25
      note: It’s 2 s, so 10 × 2.
    reply: 15 + 10 × 2 = 35. It should be 15 − 20 = −5.
  - kind: choice
    ask: How could you notice it without numbers?
    right:
    - It has to get slower going up
    wrong:
    - t: The units in line 3 don’t fit
      note: 'm/s + m/s² × s: they do fit.'
    - t: 35 is a strange number for a ball
      note: Nothing is wrong with the number itself.
    reply: Up is plus, so gravity is minus.
  prompt: A ball goes up at 15 m/s. Read the code before you run it.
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
  - print(height)
  solved:
  - 'A smaller one: up at 10 m/s. After 1 s it has 0, after 2 s it has −10.'
  - Write these three numbers beside what the code stores after each turn.
  - The moment where they part shows you what the code believes about gravity.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 20
      note: That’s only v × t. Gravity takes some of it away.
    - t: 10
      note: 5 × 2 × 2 is 20.
    reply: 10 × 2 − 5 × 2 × 2 = 0.
  - kind: choice
    ask: 'A tester says: “So it never flew.” What do you answer?'
    right:
    - It was up for 1 s, and now it’s back
    wrong:
    - t: You’re right, the height can’t be 0 after a throw
      note: After 2 s it’s in the hand again.
    - t: You’re right, its acceleration is 0 at the top
      note: Gravity never stops pulling.
    reply: At 1 s it was 5 m high. At 2 s it’s back where it began.
  prompt: A ball goes up at 10 m/s. Read the code before you run it.
  reference_answer: '20 m without gravity, minus 20 m that gravity takes: it’s back in the hand.'
  difficulty: 2
  case_of: jump-trouble
- key: weight-recall-a
  concept: weight-and-mass
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'A full and an empty bottle fall side by side, without air. Your friend says: “The Earth pulls the full
    one harder, so it has to win.” What’s missing?'
  reference_answer: Your friend is right about the pull. But more mass also takes more force for the same gain,
    and the two cancel.
  difficulty: 1
  format: choice
  options:
  - text: It’s also harder to speed up
    correct: true
  - text: The Earth pulls both equally hard
    note: It doesn’t. The full one weighs more.
  - text: The full one is slowed down by more air
    note: There’s no air here.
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
  - text: The motor’s push stays the same with more mass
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
  dimension: application
  prompt: A ball goes up and comes back, without air. Up is plus. Which of these can its log show?
  reference_answer: The velocity changes all the time, through 0 at the top. The acceleration is 10 m/s² downward
    the whole way.
  difficulty: 1
  format: sort
  groups:
    Can be:
    - v = 0, a = −10
    - v = −5, a = −10
    Can’t be:
    - v = 0, a = 0
    - v = 5, a = 10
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

<!-- task: mass-or-weight -->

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
