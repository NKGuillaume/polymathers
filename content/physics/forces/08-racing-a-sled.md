---
slug: racing-a-sled
title: 'Checkpoint: a sled race'
objectives:
- Solve new problems with every idea of the unit
- Pick the right idea when nobody tells you which one it is
- Work the answer out by hand and check it
concepts:
- inertia
- net-force
- newtons-second-law
- action-reaction
- force-diagrams
- support-force
- friction
- drag
- top-speed
- claim-and-evidence
exercises:
- key: one-sled-brakes
  concept: inertia
  kind: check
  dimension: application
  format: steps
  solved:
  - What changes the red sled’s velocity?
  - The blue one falls evenly to 0. Take its average.
  - Compare the two ways.
  parts:
  - kind: number
    ask: How far does the red one get in those 3 s, in m?
    right: 24
    reply: 'Nothing changes its velocity: 8 × 3 = 24.'
    slips:
    - t: 12
      note: That would be a sled that slows to a stop.
    - t: 8
      note: That’s one second’s worth.
  - kind: number
    ask: How far ahead is it when the blue one stops, in m?
    right: 12
    reply: 'Blue: 4 m/s on average, so 12 m.'
    slips:
    - t: 24
      note: The blue one doesn’t stop on the line. It covers ground while it brakes.
    - t: 8
      note: That’s how much faster it is by then, in m/s.
  prompt: Two sleds cross the line side by side at 8 m/s. The blue one brakes evenly and stops in 3 s. The red one
    is on slick ice, where nothing holds it.
  reference_answer: 'Red keeps 8 m/s: 24 m. Blue averages 4 m/s: 12 m. That’s 12 m apart.'
  difficulty: 2
- key: one-sled-brakes-2
  concept: inertia
  kind: check
  dimension: application
  format: steps
  solved:
  - What changes the red sled’s velocity?
  - The blue one falls evenly to 0. Take its average.
  - Compare the two ways.
  parts:
  - kind: number
    ask: How far does the red one get in those 4 s, in m?
    right: 24
    reply: 'Nothing changes its velocity: 6 × 4 = 24.'
    slips:
    - t: 12
      note: That would be a sled that slows to a stop.
    - t: 6
      note: That’s one second’s worth.
  - kind: number
    ask: How far ahead is it when the blue one stops, in m?
    right: 12
    reply: 'Blue: 3 m/s on average, so 12 m.'
    slips:
    - t: 24
      note: The blue one doesn’t stop on the line. It covers ground while it brakes.
    - t: 6
      note: That’s how much faster it is by then, in m/s.
  prompt: Two sleds cross the line side by side at 6 m/s. The blue one brakes evenly and stops in 4 s. The red one
    is on slick ice, where nothing holds it.
  reference_answer: 'Red keeps 6 m/s: 24 m. Blue averages 3 m/s: 12 m. That’s 12 m apart.'
  difficulty: 2
  case_of: one-sled-brakes
- key: one-sled-brakes-3
  concept: inertia
  kind: check
  dimension: application
  format: steps
  solved:
  - What changes the red sled’s velocity?
  - The blue one falls evenly to 0. Take its average.
  - Compare the two ways.
  parts:
  - kind: number
    ask: How far does the red one get in those 5 s, in m?
    right: 50
    reply: 'Nothing changes its velocity: 10 × 5 = 50.'
    slips:
    - t: 25
      note: That would be a sled that slows to a stop.
    - t: 10
      note: That’s one second’s worth.
  - kind: number
    ask: How far ahead is it when the blue one stops, in m?
    right: 25
    reply: 'Blue: 5 m/s on average, so 25 m.'
    slips:
    - t: 50
      note: The blue one doesn’t stop on the line. It covers ground while it brakes.
    - t: 10
      note: That’s how much faster it is by then, in m/s.
  prompt: Two sleds cross the line side by side at 10 m/s. The blue one brakes evenly and stops in 5 s. The red
    one is on slick ice, where nothing holds it.
  reference_answer: 'Red keeps 10 m/s: 50 m. Blue averages 5 m/s: 25 m. That’s 25 m apart.'
  difficulty: 2
  case_of: one-sled-brakes
- key: two-dogs-one-sled
  concept: net-force
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -6
    - 6
    y:
    - -1
    - 6
    names:
    - to the side
    - ahead
    arrows:
    - at:
      - -3
      - 4
      t: dog 1
    - at:
      - 3
      - 4
      t: dog 2
  solved:
  - Split each arrow into a part ahead and a part to the side.
  - The parts to the sides cancel.
  - Then take the snow off.
  parts:
  - kind: number
    ask: How hard do the dogs pull together, straight ahead, in N?
    right: 80
    reply: 40 + 40. To the sides, 30 N left and 30 N right cancel.
    slips:
    - t: 100
      note: That’s the length of both arrows. Parts of them pull to the sides and cancel.
    - t: 40
      note: That’s one dog.
    - t: 60
      note: Those are the parts to the sides.
  - kind: number
    ask: What’s the net force on the sled, in N?
    right: 50
    reply: 80 − 30 = 50 N, straight ahead.
    slips:
    - t: 110
      note: The snow doesn’t help the dogs.
    - t: 80
      note: The snow acts as well.
  prompt: Two dogs pull one sled, seen from above. One square is 10 N. The snow holds the sled back with 30 N.
  reference_answer: 'The sideways parts cancel. Ahead, each dog pulls 40 N: 80 N together. 80 − 30 = 50 N.'
  difficulty: 2
- key: two-dogs-one-sled-2
  concept: net-force
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -6
    - 6
    y:
    - -1
    - 6
    names:
    - to the side
    - ahead
    arrows:
    - at:
      - -4
      - 3
      t: dog 1
    - at:
      - 4
      - 3
      t: dog 2
  solved:
  - Split each arrow into a part ahead and a part to the side.
  - The parts to the sides cancel.
  - Then take the snow off.
  parts:
  - kind: number
    ask: How hard do the dogs pull together, straight ahead, in N?
    right: 60
    reply: 30 + 30. To the sides, 40 N left and 40 N right cancel.
    slips:
    - t: 100
      note: That’s the length of both arrows. Parts of them pull to the sides and cancel.
    - t: 30
      note: That’s one dog.
    - t: 80
      note: Those are the parts to the sides.
  - kind: number
    ask: What’s the net force on the sled, in N?
    right: 40
    reply: 60 − 20 = 40 N, straight ahead.
    slips:
    - t: 80
      note: The snow doesn’t help the dogs.
    - t: 60
      note: The snow acts as well.
  prompt: Two dogs pull one sled, seen from above. One square is 10 N. The snow holds the sled back with 20 N.
  reference_answer: 'The sideways parts cancel. Ahead, each dog pulls 30 N: 60 N together. 60 − 20 = 40 N.'
  difficulty: 2
  case_of: two-dogs-one-sled
- key: two-dogs-one-sled-3
  concept: net-force
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -6
    - 6
    y:
    - -1
    - 6
    names:
    - to the side
    - ahead
    arrows:
    - at:
      - -5
      - 5
      t: dog 1
    - at:
      - 5
      - 5
      t: dog 2
  solved:
  - Split each arrow into a part ahead and a part to the side.
  - The parts to the sides cancel.
  - Then take the snow off.
  parts:
  - kind: number
    ask: How hard do the dogs pull together, straight ahead, in N?
    right: 100
    reply: 50 + 50. To the sides, 50 N left and 50 N right cancel.
    slips:
    - t: 141.4214
      note: That’s the length of both arrows. Parts of them pull to the sides and cancel.
    - t: 50
      note: That’s one dog.
  - kind: number
    ask: What’s the net force on the sled, in N?
    right: 40
    reply: 100 − 60 = 40 N, straight ahead.
    slips:
    - t: 160
      note: The snow doesn’t help the dogs.
    - t: 100
      note: The snow acts as well.
  prompt: Two dogs pull one sled, seen from above. One square is 10 N. The snow holds the sled back with 60 N.
  reference_answer: 'The sideways parts cancel. Ahead, each dog pulls 50 N: 100 N together. 100 − 60 = 40 N.'
  difficulty: 2
  case_of: two-dogs-one-sled
- key: a-rider-jumps-on
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  solved:
  - You know the force and the acceleration. What’s left?
  - Add the rider.
  - Share the same force over more kilograms.
  parts:
  - kind: number
    ask: How much mass did the dogs move before, in kg?
    right: 60
    reply: 180 ÷ 3 = 60.
    slips:
    - t: 540
      note: Force = mass × acceleration. Turn it around.
    - t: 180
      note: That’s the net force.
  - kind: number
    ask: What’s the acceleration with the rider, in m/s²?
    right: 2
    reply: 180 ÷ 90 = 2.
    slips:
    - t: 6
      note: The sled still has to be moved as well.
    - t: 3
      note: 'More mass, same force: it can’t stay the same.'
  prompt: At the start, the dogs give the sled 3 m/s². They pull with 180 N more than the snow holds back. Then
    a 30 kg rider jumps on. Say that the 180 N stay the same.
  reference_answer: 180 ÷ 3 = 60 kg. With the rider 90 kg, so 180 ÷ 90 = 2 m/s².
  difficulty: 2
- key: a-rider-jumps-on-2
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  solved:
  - You know the force and the acceleration. What’s left?
  - Add the rider.
  - Share the same force over more kilograms.
  parts:
  - kind: number
    ask: How much mass did the dogs move before, in kg?
    right: 100
    reply: 200 ÷ 2 = 100.
    slips:
    - t: 400
      note: Force = mass × acceleration. Turn it around.
    - t: 200
      note: That’s the net force.
  - kind: number
    ask: What’s the acceleration with the rider, in m/s²?
    right: 1.6
    reply: 200 ÷ 125 = 1.6.
    slips:
    - t: 8
      note: The sled still has to be moved as well.
    - t: 2
      note: 'More mass, same force: it can’t stay the same.'
  prompt: At the start, the dogs give the sled 2 m/s². They pull with 200 N more than the snow holds back. Then
    a 25 kg rider jumps on. Say that the 200 N stay the same.
  reference_answer: 200 ÷ 2 = 100 kg. With the rider 125 kg, so 200 ÷ 125 = 1.6 m/s².
  difficulty: 2
  case_of: a-rider-jumps-on
- key: a-rider-jumps-on-3
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  solved:
  - You know the force and the acceleration. What’s left?
  - Add the rider.
  - Share the same force over more kilograms.
  parts:
  - kind: number
    ask: How much mass did the dogs move before, in kg?
    right: 60
    reply: 240 ÷ 4 = 60.
    slips:
    - t: 960
      note: Force = mass × acceleration. Turn it around.
    - t: 240
      note: That’s the net force.
  - kind: number
    ask: What’s the acceleration with the rider, in m/s²?
    right: 2
    reply: 240 ÷ 120 = 2.
    slips:
    - t: 4
      note: 'More mass, same force: it can’t stay the same.'
  prompt: At the start, the dogs give the sled 4 m/s². They pull with 240 N more than the snow holds back. Then
    a 60 kg rider jumps on. Say that the 240 N stay the same.
  reference_answer: 240 ÷ 4 = 60 kg. With the rider 120 kg, so 240 ÷ 120 = 2 m/s².
  difficulty: 2
  case_of: a-rider-jumps-on
- key: pulled-by-your-own-rope
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - A rope pulls at both ends.
  - 'Each acceleration: pull ÷ own mass.'
  - Same time for both, so the ways compare like the accelerations.
  parts:
  - kind: number
    ask: What acceleration does Ada’s own sled get, in m/s²?
    right: 3
    reply: 180 ÷ 60 = 3. And Bo’s gets 180 ÷ 90 = 2.
    slips:
    - t: 0
      note: Whoever pulls gets pulled just as hard.
    - t: 2
      note: That’s Bo’s sled. Use Ada’s mass.
  - kind: number
    ask: How many meters does Ada’s sled move until they meet?
    right: 12
    reply: '3 to 2: in the same time, Ada covers 12 of the 20 m.'
    slips:
    - t: 20
      note: Bo’s sled comes toward Ada at the same time.
    - t: 10
      note: Only if both had the same mass.
    - t: 8
      note: That’s Bo’s sled, the slower one.
  prompt: Two sleds rest on smooth ice, 20 m apart. With their riders, Ada’s has 60 kg and Bo’s 90 kg. Ada pulls
    in a rope to Bo’s sled with 180 N.
  reference_answer: 'The rope pulls both with 180 N: 3 m/s² for Ada, 2 m/s² for Bo. Ada covers 12 m, and Bo 8 m.'
  difficulty: 2
- key: pulled-by-your-own-rope-2
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - A rope pulls at both ends.
  - 'Each acceleration: pull ÷ own mass.'
  - Same time for both, so the ways compare like the accelerations.
  parts:
  - kind: number
    ask: What acceleration does Ada’s own sled get, in m/s²?
    right: 6
    reply: 300 ÷ 50 = 6. And Bo’s gets 300 ÷ 150 = 2.
    slips:
    - t: 0
      note: Whoever pulls gets pulled just as hard.
    - t: 2
      note: That’s Bo’s sled. Use Ada’s mass.
  - kind: number
    ask: How many meters does Ada’s sled move until they meet?
    right: 9
    reply: '6 to 2: in the same time, Ada covers 9 of the 12 m.'
    slips:
    - t: 12
      note: Bo’s sled comes toward Ada at the same time.
    - t: 6
      note: Only if both had the same mass.
    - t: 3
      note: That’s Bo’s sled, the slower one.
  prompt: Two sleds rest on smooth ice, 12 m apart. With their riders, Ada’s has 50 kg and Bo’s 150 kg. Ada pulls
    in a rope to Bo’s sled with 300 N.
  reference_answer: 'The rope pulls both with 300 N: 6 m/s² for Ada, 2 m/s² for Bo. Ada covers 9 m, and Bo 3 m.'
  difficulty: 2
  case_of: pulled-by-your-own-rope
- key: pulled-by-your-own-rope-3
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - A rope pulls at both ends.
  - 'Each acceleration: pull ÷ own mass.'
  - Same time for both, so the ways compare like the accelerations.
  parts:
  - kind: number
    ask: What acceleration does Ada’s own sled get, in m/s²?
    right: 3
    reply: 120 ÷ 40 = 3. And Bo’s gets 120 ÷ 60 = 2.
    slips:
    - t: 0
      note: Whoever pulls gets pulled just as hard.
    - t: 2
      note: That’s Bo’s sled. Use Ada’s mass.
  - kind: number
    ask: How many meters does Ada’s sled move until they meet?
    right: 9
    reply: '3 to 2: in the same time, Ada covers 9 of the 15 m.'
    slips:
    - t: 15
      note: Bo’s sled comes toward Ada at the same time.
    - t: 7.5
      note: Only if both had the same mass.
    - t: 6
      note: That’s Bo’s sled, the slower one.
  prompt: Two sleds rest on smooth ice, 15 m apart. With their riders, Ada’s has 40 kg and Bo’s 60 kg. Ada pulls
    in a rope to Bo’s sled with 120 N.
  reference_answer: 'The rope pulls both with 120 N: 3 m/s² for Ada, 2 m/s² for Bo. Ada covers 9 m, and Bo 6 m.'
  difficulty: 2
  case_of: pulled-by-your-own-rope
- key: the-judges-drawing
  concept: force-diagrams
  kind: check
  dimension: application
  format: steps
  code:
  - the Earth pulls down, 400 N
  - the snow pushes up, 400 N
  - the snow rubs back, 80 N
  - its motion drives it, 50 N
  solved:
  - Only what acts on the sled belongs here.
  - Motion isn’t a force.
  - Steady means that nothing is left over.
  parts:
  - kind: line
    ask: Which line doesn’t belong?
    right: 4
    miss: 'For each line ask: who gives this force, and does the sled feel it?'
    reply: Nobody gives that one. Cross it out.
    isLog: true
  - kind: number
    ask: How big is the net force on the sled, in N? Ahead is plus.
    right: -80
    reply: 'Only the snow’s rubbing is left over: 80 N against the motion.'
    slips:
    - t: -30
      note: That still counts the made-up force.
    - t: 80
      note: Right size. Which way does it point?
    - t: 0
      note: The sled isn’t at a steady speed. The snow slows it.
  prompt: A judge lists the forces on a sled that glides after the dogs let go. It still moves ahead.
  reference_answer: Motion isn’t a force. 400 N up and down cancel, and 80 N backward are left over, so it slows
    down.
  difficulty: 2
- key: the-judges-drawing-2
  concept: force-diagrams
  kind: check
  dimension: application
  format: steps
  code:
  - the dogs pull ahead, 90 N
  - the sled pulls the dogs, 90 N back
  - the Earth pulls down, 500 N
  - the snow pushes up, 500 N
  solved:
  - Only what acts on the sled belongs here.
  - Motion isn’t a force.
  - Steady means that nothing is left over.
  parts:
  - kind: line
    ask: Which line doesn’t belong?
    right: 2
    miss: 'For each line ask: who gives this force, and does the sled feel it?'
    reply: The dogs feel that one. It belongs in their drawing.
    isLog: true
  - kind: number
    ask: One force on the sled is missing. How big is it, in N?
    right: 90
    reply: The snow rubs back with 90 N. Only then is nothing left over.
    slips:
    - t: 0
      note: Then the dogs’ 90 N would be left over, and it would speed up.
    - t: 180
      note: Count the pull of the dogs once.
    - t: 500
      note: Up and down cancel already.
  prompt: A judge lists the forces on a sled that the dogs pull over level snow at a steady speed.
  reference_answer: 'Take out what the dogs feel. Steady speed then tells you the friction: 90 N.'
  difficulty: 2
  case_of: the-judges-drawing
- key: the-judges-drawing-3
  concept: force-diagrams
  kind: check
  dimension: application
  format: steps
  code:
  - the Earth pulls down, 300 N
  - the child presses down, 60 N
  - the sled presses on the snow, 360 N
  solved:
  - Only what acts on the sled belongs here.
  - Motion isn’t a force.
  - Steady means that nothing is left over.
  parts:
  - kind: line
    ask: Which line doesn’t belong?
    right: 3
    miss: 'For each line ask: who gives this force, and does the sled feel it?'
    reply: That one acts on the snow, not on the sled.
    isLog: true
  - kind: number
    ask: One force on the sled is missing. How big is it, in N?
    right: 360
    reply: The snow pushes up with 300 + 60 N.
    slips:
    - t: 300
      note: The snow has to hold the child’s push as well.
    - t: 240
      note: The child presses down, and that makes it more.
    - t: 60
      note: The Earth pulls, too.
  prompt: A judge lists the forces on a sled that rests on the start line while a child leans down on it.
  reference_answer: 'The sled rests, so the snow’s push has to cancel both: 360 N.'
  difficulty: 2
  case_of: the-judges-drawing
- key: a-slanted-rope
  concept: support-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Split the pull: sine for up, cosine for ahead.'
  - All the pushes up together hold the weight.
  - Weight − lift of the rope.
  parts:
  - kind: number
    ask: How many newtons does the rope lift with?
    right: 60
    reply: 'Up is the sine part: 100 × 0.6.'
    slips:
    - t: 80
      note: That’s the part straight ahead.
    - t: 100
      note: Only a part of your pull goes up.
  - kind: number
    ask: How hard does the snow push up, in N?
    right: 340
    reply: 400 − 60 = 340.
    slips:
    - t: 400
      note: The rope carries a part.
    - t: 460
      note: The rope lifts. It doesn’t press the sled down.
    - t: 300
      note: Only the up part of the pull helps.
  prompt: 'Sled and child have 40 kg. You pull the rope with 100 N, slanted up from level snow: sine 0.6, cosine
    0.8. Take g = 10 m/s².'
  reference_answer: 'The rope lifts with 100 × 0.6 = 60 N. The snow carries the rest: 400 − 60 = 340 N.'
  difficulty: 2
- key: a-slanted-rope-2
  concept: support-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Split the pull: sine for up, cosine for ahead.'
  - All the pushes up together hold the weight.
  - Weight − lift of the rope.
  parts:
  - kind: number
    ask: How many newtons does the rope lift with?
    right: 40
    reply: 'Up is the sine part: 50 × 0.8.'
    slips:
    - t: 30
      note: That’s the part straight ahead.
    - t: 50
      note: Only a part of your pull goes up.
  - kind: number
    ask: How hard does the snow push up, in N?
    right: 260
    reply: 300 − 40 = 260.
    slips:
    - t: 300
      note: The rope carries a part.
    - t: 340
      note: The rope lifts. It doesn’t press the sled down.
    - t: 250
      note: Only the up part of the pull helps.
  prompt: 'Sled and child have 30 kg. You pull the rope with 50 N, slanted up from level snow: sine 0.8, cosine
    0.6. Take g = 10 m/s².'
  reference_answer: 'The rope lifts with 50 × 0.8 = 40 N. The snow carries the rest: 300 − 40 = 260 N.'
  difficulty: 2
  case_of: a-slanted-rope
- key: a-slanted-rope-3
  concept: support-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Split the pull: sine for up, cosine for ahead.'
  - All the pushes up together hold the weight.
  - Weight − lift of the rope.
  parts:
  - kind: number
    ask: How many newtons does the rope lift with?
    right: 120
    reply: 'Up is the sine part: 200 × 0.6.'
    slips:
    - t: 160
      note: That’s the part straight ahead.
    - t: 200
      note: Only a part of your pull goes up.
  - kind: number
    ask: How hard does the snow push up, in N?
    right: 480
    reply: 600 − 120 = 480.
    slips:
    - t: 600
      note: The rope carries a part.
    - t: 720
      note: The rope lifts. It doesn’t press the sled down.
    - t: 400
      note: Only the up part of the pull helps.
  prompt: 'Sled and child have 60 kg. You pull the rope with 200 N, slanted up from level snow: sine 0.6, cosine
    0.8. Take g = 10 m/s².'
  reference_answer: 'The rope lifts with 200 × 0.6 = 120 N. The snow carries the rest: 600 − 120 = 480 N.'
  difficulty: 2
  case_of: a-slanted-rope
- key: how-much-can-they-start
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - Friction’s limit = number × the snow’s push.
  - At most, this limit is as big as the dogs’ pull.
  - 10 N for each kilogram, and the sled counts too.
  parts:
  - kind: number
    ask: How hard may the snow push up at most, so the dogs still get it going? In N.
    right: 1200
    reply: 0.25 × 1200 = 300.
    slips:
    - t: 75
      note: Friction is a share of the floor’s push. Here you know the friction.
    - t: 300
      note: That’s the friction they can beat.
  - kind: number
    ask: How much load may the sled carry, in kg?
    right: 90
    reply: 1200 ÷ 10 = 120 kg, minus 30 kg of sled.
    slips:
    - t: 120
      note: That’s the sled and its load.
    - t: 1170
      note: First turn newtons into kilograms.
  prompt: The dogs can pull with 300 N at most. On this snow, the sled of 30 kg has a friction number of 0.25 for
    sticking. Take g = 10 m/s².
  reference_answer: '300 ÷ 0.25 = 1200 N is the most the snow may have to carry. That’s 120 kg, and 30 of them are
    the sled: 90 kg.'
  difficulty: 2
- key: how-much-can-they-start-2
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - Friction’s limit = number × the snow’s push.
  - At most, this limit is as big as the dogs’ pull.
  - 10 N for each kilogram, and the sled counts too.
  parts:
  - kind: number
    ask: How hard may the snow push up at most, so the dogs still get it going? In N.
    right: 1200
    reply: 0.2 × 1200 = 240.
    slips:
    - t: 48
      note: Friction is a share of the floor’s push. Here you know the friction.
    - t: 240
      note: That’s the friction they can beat.
  - kind: number
    ask: How much load may the sled carry, in kg?
    right: 80
    reply: 1200 ÷ 10 = 120 kg, minus 40 kg of sled.
    slips:
    - t: 120
      note: That’s the sled and its load.
    - t: 1160
      note: First turn newtons into kilograms.
  prompt: The dogs can pull with 240 N at most. On this snow, the sled of 40 kg has a friction number of 0.2 for
    sticking. Take g = 10 m/s².
  reference_answer: '240 ÷ 0.2 = 1200 N is the most the snow may have to carry. That’s 120 kg, and 40 of them are
    the sled: 80 kg.'
  difficulty: 2
  case_of: how-much-can-they-start
- key: how-much-can-they-start-3
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - Friction’s limit = number × the snow’s push.
  - At most, this limit is as big as the dogs’ pull.
  - 10 N for each kilogram, and the sled counts too.
  parts:
  - kind: number
    ask: How hard may the snow push up at most, so the dogs still get it going? In N.
    right: 1600
    reply: 0.25 × 1600 = 400.
    slips:
    - t: 100
      note: Friction is a share of the floor’s push. Here you know the friction.
    - t: 400
      note: That’s the friction they can beat.
  - kind: number
    ask: How much load may the sled carry, in kg?
    right: 110
    reply: 1600 ÷ 10 = 160 kg, minus 50 kg of sled.
    slips:
    - t: 160
      note: That’s the sled and its load.
    - t: 1550
      note: First turn newtons into kilograms.
  prompt: The dogs can pull with 400 N at most. On this snow, the sled of 50 kg has a friction number of 0.25 for
    sticking. Take g = 10 m/s².
  reference_answer: '400 ÷ 0.25 = 1600 N is the most the snow may have to carry. That’s 160 kg, and 50 of them are
    the sled: 110 kg.'
  difficulty: 2
  case_of: how-much-can-they-start
- key: into-the-wind
  concept: drag
  kind: check
  dimension: application
  format: steps
  solved:
  - Add the wind from the front.
  - How many times as fast as on a calm day?
  - Speed × speed.
  parts:
  - kind: number
    ask: How fast does it move through the air, in m/s?
    right: 15
    reply: 10 + 5 = 15.
    slips:
    - t: 10
      note: The air comes toward it as well.
    - t: 5
      note: That’s with the wind from behind.
  - kind: number
    ask: How big is the drag today, in N?
    right: 90
    reply: 2.25 times 40 N.
    slips:
    - t: 60
      note: That’s the rule for dust. A sled shoves the air aside.
    - t: 40
      note: That’s on a calm day.
  prompt: On a calm day, a sled at 10 m/s has a drag of 40 N. Today it drives at the same 10 m/s into a wind of
    5 m/s from the front. Drag goes by the speed through the air.
  reference_answer: Through the air it’s 10 + 5 = 15 m/s, 1.5 times as much. 1.5 × 1.5 × 40 = 90 N.
  difficulty: 2
- key: into-the-wind-2
  concept: drag
  kind: check
  dimension: application
  format: steps
  solved:
  - Add the wind from the front.
  - How many times as fast as on a calm day?
  - Speed × speed.
  parts:
  - kind: number
    ask: How fast does it move through the air, in m/s?
    right: 16
    reply: 8 + 8 = 16.
    slips:
    - t: 8
      note: The air comes toward it as well.
    - t: 0
      note: That’s with the wind from behind.
  - kind: number
    ask: How big is the drag today, in N?
    right: 100
    reply: 4 times 25 N.
    slips:
    - t: 50
      note: That’s the rule for dust. A sled shoves the air aside.
    - t: 25
      note: That’s on a calm day.
  prompt: On a calm day, a sled at 8 m/s has a drag of 25 N. Today it drives at the same 8 m/s into a wind of 8
    m/s from the front. Drag goes by the speed through the air.
  reference_answer: Through the air it’s 8 + 8 = 16 m/s, 2 times as much. 2 × 2 × 25 = 100 N.
  difficulty: 2
  case_of: into-the-wind
- key: into-the-wind-3
  concept: drag
  kind: check
  dimension: application
  format: steps
  solved:
  - Add the wind from the front.
  - How many times as fast as on a calm day?
  - Speed × speed.
  parts:
  - kind: number
    ask: How fast does it move through the air, in m/s?
    right: 15
    reply: 5 + 10 = 15.
    slips:
    - t: 5
      note: The air comes toward it as well.
    - t: -5
      note: That’s with the wind from behind.
  - kind: number
    ask: How big is the drag today, in N?
    right: 54
    reply: 9 times 6 N.
    slips:
    - t: 18
      note: That’s the rule for dust. A sled shoves the air aside.
    - t: 6
      note: That’s on a calm day.
  prompt: On a calm day, a sled at 5 m/s has a drag of 6 N. Today it drives at the same 5 m/s into a wind of 10
    m/s from the front. Drag goes by the speed through the air.
  reference_answer: Through the air it’s 5 + 10 = 15 m/s, 3 times as much. 3 × 3 × 6 = 54 N.
  difficulty: 2
  case_of: into-the-wind
- key: the-long-straight
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - At top speed, everything cancels.
  - Pull = snow + drag.
  - Divide, then take the square root.
  parts:
  - kind: number
    ask: How big is the drag at top speed, in N?
    right: 90
    reply: '120 − 30 = 90: then nothing is left over.'
    slips:
    - t: 120
      note: The snow already takes its part.
    - t: 150
      note: The snow holds back. It doesn’t push.
  - kind: number
    ask: What is the top speed, in m/s?
    right: 15
    reply: 0.4 × 15 × 15 = 90.
    slips:
    - t: 225
      note: That’s v × v. Take the square root.
    - t: 17.32
      note: That leaves the snow out.
  prompt: On a long straight, the dogs pull with a steady 120 N. The snow rubs back with 30 N at any speed. Drag
    in newtons is 0.4 × v × v.
  reference_answer: 'At top speed, the drag makes up the rest: 120 − 30 = 90 N. v × v = 90 ÷ 0.4 = 225, so 15 m/s.'
  difficulty: 2
- key: the-long-straight-2
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - At top speed, everything cancels.
  - Pull = snow + drag.
  - Divide, then take the square root.
  parts:
  - kind: number
    ask: How big is the drag at top speed, in N?
    right: 160
    reply: '200 − 40 = 160: then nothing is left over.'
    slips:
    - t: 200
      note: The snow already takes its part.
    - t: 240
      note: The snow holds back. It doesn’t push.
  - kind: number
    ask: What is the top speed, in m/s?
    right: 10
    reply: 1.6 × 10 × 10 = 160.
    slips:
    - t: 100
      note: That’s v × v. Take the square root.
    - t: 11.18
      note: That leaves the snow out.
  prompt: On a long straight, the dogs pull with a steady 200 N. The snow rubs back with 40 N at any speed. Drag
    in newtons is 1.6 × v × v.
  reference_answer: 'At top speed, the drag makes up the rest: 200 − 40 = 160 N. v × v = 160 ÷ 1.6 = 100, so 10
    m/s.'
  difficulty: 2
  case_of: the-long-straight
- key: the-long-straight-3
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - At top speed, everything cancels.
  - Pull = snow + drag.
  - Divide, then take the square root.
  parts:
  - kind: number
    ask: How big is the drag at top speed, in N?
    right: 100
    reply: '150 − 50 = 100: then nothing is left over.'
    slips:
    - t: 150
      note: The snow already takes its part.
    - t: 200
      note: The snow holds back. It doesn’t push.
  - kind: number
    ask: What is the top speed, in m/s?
    right: 20
    reply: 0.25 × 20 × 20 = 100.
    slips:
    - t: 400
      note: That’s v × v. Take the square root.
    - t: 24.49
      note: That leaves the snow out.
  prompt: On a long straight, the dogs pull with a steady 150 N. The snow rubs back with 50 N at any speed. Drag
    in newtons is 0.25 × v × v.
  reference_answer: 'At top speed, the drag makes up the rest: 150 − 50 = 100 N. v × v = 100 ÷ 0.25 = 400, so 20
    m/s.'
  difficulty: 2
  case_of: the-long-straight
- key: protest-at-the-finish
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - pull    300 N, as last year
  - snow    rubs back 100 N, both years
  - mass    50 kg last year, 100 kg now
  - dogs    well rested
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - Their sled has twice the mass now
    wrong:
    - t: The dogs are tired
      note: Line 1 says they pulled just as hard.
    - t: The snow is rougher than it was last year
      note: Line 2 says it’s the same.
    reply: The same net force, shared over twice the kilograms.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: Lines 1 and 2 are the same for both years. Line 4 tells you nothing about the sled.
    reply: '50 kg, then 100 kg: this is the one that changed.'
    isLog: true
  - kind: number
    ask: What acceleration does your claim predict for this year, in m/s²?
    right: 2
    reply: (300 − 100) ÷ 100 = 2, half of last year’s 4.
    slips:
    - t: 4
      note: 'That’s last year’s: 200 ÷ 50.'
    - t: 3
      note: The snow holds back 100 N.
    - t: 1
      note: 300 − 100 = 200 N, shared over 100 kg.
  prompt: 'A team protests: “Our sled got the same pull as last year, and it started half as fast.”'
  reference_answer: 200 N on 50 kg gave 4 m/s². On 100 kg they give 2.
  difficulty: 4
- key: protest-at-the-finish-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - sled    60 kg, 10 m/s
  - snow    sliding number 0.1
  - rule    rub = 0.1*60*10 + push
  - push    60 N, dogs let go long ago
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - An old push is counted as friction
    wrong:
    - t: The sliding number is too big for snow
      note: 0.1 is fine for snow. Look at what’s added to it.
    - t: The sled is too light
      note: The mass cancels when it slides to a stop.
    reply: Nobody pushes any more, and a push isn’t friction anyway.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: Lines 1 and 2 are facts about the sled and the snow. Line 4 gives a number, but not what is done with
      it.
    reply: The friction is 0.1 × 600 = 60 N. This line makes it 120.
    isLog: true
  - kind: number
    ask: How many seconds should the stop take, in s?
    right: 10
    reply: 60 N on 60 kg take 1 m/s away each second.
    slips:
    - t: 5
      note: That’s with the extra 60 N.
    - t: 1
      note: It loses 1 m/s each second. It has 10.
  prompt: The race program draws a sled that slides to a stop on level snow. Viewers say it stops far too early.
  reference_answer: 'Friction alone: 60 N on 60 kg, so 1 m/s² and 10 s from 10 m/s.'
  difficulty: 4
  case_of: protest-at-the-finish
- key: protest-at-the-finish-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - pull    100 N, as planned
  - 'air     at 10 m/s: 100 N of drag'
  - 'plan    at 20 m/s: 100 N of drag'
  - snow    so slick it hardly rubs
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The plan took the drag at 10 m/s for 20 m/s
    wrong:
    - t: The dogs pulled too weakly
      note: Line 1 says they pulled as planned.
    - t: The snow held it back more than they had planned
      note: Line 4 says it hardly rubs.
    reply: Drag grows with the speed, and with its square.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: Line 2 is what was measured, and it explains why it stuck at 10 m/s. Lines 1 and 4 are in order.
    reply: At twice the speed, the drag can’t be the same.
    isLog: true
  - kind: number
    ask: How hard would the dogs have to pull for 20 m/s, in N?
    right: 400
    reply: 4 × 100 N.
    slips:
    - t: 200
      note: Twice as fast is four times the drag.
    - t: 100
      note: That holds it at 10 m/s.
  prompt: A new sled should reach 20 m/s. At the test it never got over 10 m/s.
  reference_answer: 'Twice the speed, four times the drag. At top speed the pull has to match it: 400 N.'
  difficulty: 4
  case_of: protest-at-the-finish
- key: mitten-on-the-roof
  concept: inertia
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 7
  tolerance: 0
  unit: m/s
  prompt: A mitten lies loose on a sled’s slick floor. The sled drives at 7 m/s and is stopped dead by a tree. How
    fast does the mitten slide forward, in m/s?
  reference_answer: Nothing stopped the mitten. It keeps 7 m/s.
  difficulty: 3
- key: which-sled-needs-a-pull
  concept: inertia
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: One that goes around a bend at a steady 4 m/s
    correct: true
  - text: One that goes straight ahead at a steady 12 m/s
    note: Fast, but nothing changes.
  - text: One that rests at the start
    note: 0 m/s, and it stays that way.
  prompt: Three sleds on perfectly smooth ice. Which one has something pushing or pulling it sideways?
  reference_answer: A bend is a change of direction, so of velocity.
  difficulty: 3
- key: tug-of-sleds
  concept: net-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 70
  tolerance: 0
  unit: N
  prompt: Three dogs pull a sled ahead with 70 N each. Two children pull back with 45 N each, and the snow with
    50 N. What is the net force ahead, in N?
  reference_answer: 210 − 90 − 50 = 70 N.
  difficulty: 3
- key: across-and-along
  concept: net-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 130
  tolerance: 0
  unit: N
  prompt: A side wind presses on a sled with 50 N. The dogs’ pull leaves 120 N ahead, at a right angle to the wind.
    How big is the net force, in N?
  reference_answer: √(2500 + 14400) = √16900 = 130 N.
  difficulty: 3
- key: out-of-the-gate
  concept: newtons-second-law
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 240
  tolerance: 0
  unit: N
  prompt: From a standing start, a sled has to cover the first 24 m in 4 s, speeding up evenly. With its racer it
    has 80 kg. How big a net force does that take, in N?
  reference_answer: '6 m/s on average, so 12 m/s at the end: 3 m/s², times 80 kg is 240 N.'
  difficulty: 3
- key: lost-a-bag
  concept: newtons-second-law
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 30
  tolerance: 0
  unit: kg
  prompt: A net force of 90 N gives a loaded sled 1 m/s². It loses a bag, and the same force gives 1.5 m/s². How
    heavy was the bag, in kg?
  reference_answer: '90 kg before, 60 kg after: 30 kg.'
  difficulty: 3
- key: shove-off
  concept: action-reaction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m/s²
  prompt: A 50 kg racer pushes off from a resting 25 kg sled on smooth ice. The sled gets 4 m/s². What does the
    racer get, in m/s²? Give the size only.
  reference_answer: 25 × 4 = 100 N on both, and 100 ÷ 50 = 2.
  difficulty: 3
- key: partner-of-the-rope
  concept: action-reaction
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: The sled pulls the rope back
    correct: true
  - text: The snow rubs the sled back
    note: That acts on the sled as well. A partner acts on the other one.
  - text: The dogs pull the rope ahead
    note: 'Two other names: dogs and rope.'
  prompt: The rope pulls the sled ahead. What is the partner of this force?
  reference_answer: 'Swap the two names: rope on sled, sled on rope.'
  difficulty: 3
- key: arrows-on-a-sled
  concept: force-diagrams
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: forces
  prompt: A sled is pulled over rough, level snow by one rope, and the air is calm and the sled slow. How many forces
    do you draw on it? Count the snow’s push up and its rubbing as two.
  reference_answer: 'Earth, rope, snow up, snow back: 4.'
  difficulty: 3
- key: finish-banner
  concept: force-diagrams
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 35
  tolerance: 0
  unit: N
  prompt: The finish banner is tied to a post on each side. The wind presses it toward the right post with 25 N,
    and the left rope pulls it back with 60 N. It doesn’t move. How hard does the right rope pull, in N?
  reference_answer: 'Wind and right rope together have to match the left rope: 25 + 35 = 60.'
  difficulty: 3
- key: dog-and-balloon
  concept: support-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 320
  tolerance: 0
  unit: N
  prompt: A 26 kg dog sits on a parked 14 kg sled. A bunch of balloons tied to the sled lifts with 80 N. How many
    newtons does the snow carry? Take g = 10 m/s².
  reference_answer: '40 kg are 400 N, and the balloons carry 80 of them: 320 N.'
  difficulty: 3
- key: thin-ice
  concept: support-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 13
  tolerance: 0
  unit: kg
  prompt: The ice holds 700 N. A racer of 62 kg walks over it, and a friend pulls up on the racer’s belt with 50
    N. How much can the racer still carry, in kg? Take g = 10 m/s².
  reference_answer: Ice and friend hold 750 N. The racer needs 620, and 130 N are 13 kg.
  difficulty: 3
- key: finish-zone
  concept: friction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 24
  tolerance: 0
  unit: m
  prompt: A sled crosses the finish at 12 m/s and slides to a stop. Its sliding number is 0.3. How many meters does
    it need? Take g = 10 m/s².
  reference_answer: 'It loses 3 m/s each second: 4 s at 6 m/s on average, 24 m.'
  difficulty: 3
- key: keep-it-gliding
  concept: friction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 70
  tolerance: 0
  unit: N
  prompt: How hard do you have to pull a 70 kg sled over level snow to keep it at a steady 3 m/s? Its sliding number
    is 0.1, and the air hardly counts. In N, with g = 10 m/s².
  reference_answer: 'Steady means: as hard as the friction. 0.1 × 700 = 70 N.'
  difficulty: 3
- key: crouch-down
  concept: drag
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 160
  tolerance: 0
  unit: N
  prompt: A racer who crouches has half the drag of one who stands, at the same speed. Standing at 10 m/s, it’s
    80 N. What is it for crouching at 20 m/s, in N?
  reference_answer: 'Crouching: 40 N at 10 m/s. Twice as fast: 4 × 40 = 160 N.'
  difficulty: 3
- key: snow-dust
  concept: drag
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: 'Dust: twice as much. Ball: four times'
    correct: true
  - text: 'Dust: four times. Ball: twice as much'
    note: The square belongs to the one that shoves the air aside.
  - text: 'Both: four times'
    note: The air flows smoothly around a grain of dust.
  prompt: Behind the sled, fine snow dust sinks through the air. A snowball flies past. Both get twice as fast.
    What happens to their drag?
  reference_answer: The dust is tiny and slow, the ball shoves the air aside.
  difficulty: 3
- key: rocket-sled
  concept: top-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: ''
  prompt: With its engine at 1800 N, a rocket sled on slick rails stays at 30 m/s. In your game, its drag in newtons
    is k × v × v. Which k do you type in?
  reference_answer: 'At a steady speed the drag is 1800 N, and 30 × 30 = 900: k = 2.'
  difficulty: 3
- key: half-the-dogs
  concept: top-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: dogs
  prompt: Eight dogs bring a light sled to 12 m/s, where only the air holds it back. How many dogs would be enough
    for 6 m/s?
  reference_answer: 'Half the speed, a quarter of the drag: 2 dogs.'
  difficulty: 3
- key: predict-the-stop
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: s
  prompt: 'You claim: “The brake works with a friction number of 0.5.” If you’re right, how many seconds does a
    sled need to stop from 20 m/s on level ground? Take g = 10 m/s².'
  reference_answer: '5 m/s less each second: 4 s. If it takes much longer, the claim is wrong.'
  difficulty: 3
- key: heavy-sled-claim
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: synthesis
  format: choice
  options:
  - text: With the same pull and shape, both reach 14 m/s in the end
    correct: true
  - text: The heavy sled was already behind the light one after 3 s
    note: It gains speed more slowly. That doesn’t test the top speed.
  - text: The light sled won the race
    note: That’s what the claim wants to explain.
  prompt: 'Someone claims: “The heavy sled lost because more mass means a lower top speed.” Only air and a steady
    pull count here. Which result speaks against it?'
  reference_answer: Mass changes how soon it gets there, not where the drag equals the pull.
  difficulty: 3
---

## A sled race {#race}
<!-- locator: Idea 1 -->
<!-- concept: inertia -->
<!-- short -->

Your physics engine has a new level: a sled race over snow and ice.

Ten new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back with a new race.

<!-- task: one-sled-brakes -->

<!-- task: two-dogs-one-sled -->

<!-- task: a-rider-jumps-on -->

<!-- task: pulled-by-your-own-rope -->

<!-- task: the-judges-drawing -->

<!-- task: a-slanted-rope -->

<!-- task: how-much-can-they-start -->

<!-- task: into-the-wind -->

<!-- task: the-long-straight -->

<!-- task: protest-at-the-finish -->

### Unit done
You split the pull of two dogs, crossed a made-up force out of a drawing, loaded a sled to its limit and drove into the wind.

Next puzzle: the Earth pulls a heavy stone harder than a light one. Which one lands first?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **First law.** Without a push or pull, the velocity stays: at rest, or straight on at the same speed.
- **Net force.** Add all the forces on one thing, with their directions. Nothing left over means no change. It doesn’t mean no motion.
- **Second law.** Acceleration = net force ÷ mass. A force changes a velocity, it doesn’t set one.
- **Third law.** A pushes B as hard as B pushes A. The two act on different things, so they never cancel.
- **Drawing.** One thing, the pull of the Earth, then one force for each touch. No giver, no arrow.
- **Support force.** A floor pushes as hard as it has to. That’s the weight only on level ground, with no other push up or down and no speed gained that way.
- **Friction.** While it sticks: as big as the push, up to sticking number × support. While it slides: sliding number × support, against the slipping.
- **Drag.** Speed × speed for cars, balls and sleds. The speed itself for dust.
- **Top speed.** Where the drag, and whatever else holds back, equals the push.
- **Claim, evidence, fix, test.** Point to the line that would be there only if you’re right.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Problem-Solving Strategies](https://openstax.org/books/college-physics-2e/pages/4-6-problem-solving-strategies) in College Physics 2e by OpenStax, a free textbook.
- [Ramp: Forces and Motion](https://phet.colorado.edu/en/simulations/ramp-forces-and-motion) by PhET, where you push things up a ramp and watch every force.
