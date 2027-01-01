---
slug: drawing-every-force
title: Drawing every force
objectives:
- Draw every force on one thing, and no others
- Find a force nobody told you about
- Work out how hard the floor pushes
concepts:
- force-diagrams
- support-force
exercises:
- key: belongs-in-the-drawing
  concept: force-diagrams
  kind: check
  dimension: application
  format: sort
  groups:
    Draw it:
    - The floor pushes up
    - The floor rubs back
    - The Earth pulls down
    Leave it out:
    - The crate pushes on the floor
    - The force of its motion
  replies:
  - piece: The crate pushes on the floor
    note: That one acts on the floor, so it belongs in the floor’s drawing.
  - piece: The force of its motion
    note: Who gives it? Nobody, so it doesn’t exist.
  prompt: You push a crate across a rough floor. You draw the forces **on the crate**. What belongs in the drawing?
  reference_answer: 'Every arrow needs two names: somebody who pushes, and the crate that feels it.'
  difficulty: 2
- key: belongs-in-the-drawing-2
  concept: force-diagrams
  kind: check
  dimension: application
  format: sort
  groups:
    Draw it:
    - The Earth pulls down
    Leave it out:
    - The push of the throw
    - The force of its motion
    - The ball pulls the Earth up
  replies:
  - piece: The push of the throw
    note: The hand let go. It did its job, and it’s over.
  - piece: The ball pulls the Earth up
    note: True, but it acts on the Earth.
  prompt: A ball flies through the air after a throw. This level has no air drag. You draw the forces **on the ball**.
    What belongs in the drawing?
  reference_answer: Nothing touches the ball, so only the pull of the Earth is left. One single arrow.
  difficulty: 2
  case_of: belongs-in-the-drawing
- key: belongs-in-the-drawing-3
  concept: force-diagrams
  kind: check
  dimension: application
  format: sort
  groups:
    Draw it:
    - The cord pulls up
    - The Earth pulls down
    Leave it out:
    - The lamp pulls the cord down
    - The ceiling holds the cord
  replies:
  - piece: The ceiling holds the cord
    note: The ceiling touches the cord, not the lamp.
  - piece: The lamp pulls the cord down
    note: That one acts on the cord.
  prompt: A lamp hangs from the ceiling on a cord. You draw the forces **on the lamp**. What belongs in the drawing?
  reference_answer: Only the cord touches the lamp. Together with the Earth that makes two arrows.
  difficulty: 2
  case_of: belongs-in-the-drawing
- key: the-one-you-forgot
  concept: force-diagrams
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
    - right
    - up
    arrows:
    - at:
      - 0
      - -5
      t: Earth
    - at:
      - -3
      - 2
      t: left cord
  solved:
  - Its velocity stays the same, so nothing may be left over.
  - Add up left and right first, then up and down.
  - The missing force cancels what’s left.
  parts:
  - kind: place
    ask: Drag the missing force where it belongs.
    start:
    - 1
    - 1
    right:
    - 3
    - 3
    t: missing
    reply: Now all of them add up to zero.
    slips:
    - t:
      - -3
      - -3
      note: That’s what the others add up to. The missing one has to cancel it.
    - t:
      - 3
      - 0
      note: Left and right are fine now. Up and down aren’t yet.
    - t:
      - 0
      - 3
      note: Up and down are fine now. Left and right aren’t yet.
  - kind: choice
    ask: Who gives this force?
    right:
    - The right cord
    wrong:
    - t: The Earth, pulling sideways
      note: The Earth only pulls straight down.
    - t: The sign itself
      note: Nothing can push itself. Somebody else has to.
    reply: It pulls up and to the right.
  prompt: A shop sign hangs still from two cords. One force is missing in the drawing. One square is 10 N.
  reference_answer: The others add up to [−3, −3]. Nothing may be left over, so the missing one is [3, 3]. It pulls
    up and to the right.
  difficulty: 2
- key: the-one-you-forgot-2
  concept: force-diagrams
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
    - right
    - up
    arrows:
    - at:
      - 0
      - -5
      t: Earth
    - at:
      - 0
      - 5
      t: floor, up
    - at:
      - 4
      - 0
      t: rope
  solved:
  - Its velocity stays the same, so nothing may be left over.
  - Add up left and right first, then up and down.
  - The missing force cancels what’s left.
  parts:
  - kind: place
    ask: Drag the missing force where it belongs.
    start:
    - 1
    - 1
    right:
    - -4
    - 0
    t: missing
    reply: Now all of them add up to zero.
    slips:
    - t:
      - 4
      - 0
      note: That’s what the others add up to. The missing one has to cancel it.
  - kind: choice
    ask: Who gives this force?
    right:
    - The floor, which rubs back
    wrong:
    - t: The crate’s motion, which goes on
      note: Motion isn’t a force, and it points the other way.
    - t: The Earth
      note: It’s in the drawing already, straight down.
    reply: 'The same floor does two things: it pushes up and it rubs back.'
  prompt: You drag a crate over the floor at a steady speed. One force is missing in the drawing. One square is
    10 N.
  reference_answer: 'The others add up to [4, 0]. Nothing may be left over, so the missing one is [−4, 0]. The same
    floor does two things: it pushes up and it rubs back.'
  difficulty: 2
  case_of: the-one-you-forgot
- key: the-one-you-forgot-3
  concept: force-diagrams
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
    - right
    - up
    arrows:
    - at:
      - 0
      - 5
      t: air, up
    - at:
      - 0
      - -2
      t: Earth
    - at:
      - 4
      - 0
      t: wind
  solved:
  - Its velocity stays the same, so nothing may be left over.
  - Add up left and right first, then up and down.
  - The missing force cancels what’s left.
  parts:
  - kind: place
    ask: Drag the missing force where it belongs.
    start:
    - 1
    - 1
    right:
    - -4
    - -3
    t: missing
    reply: Now all of them add up to zero.
    slips:
    - t:
      - 4
      - 3
      note: That’s what the others add up to. The missing one has to cancel it.
    - t:
      - -4
      - 0
      note: Left and right are fine now. Up and down aren’t yet.
    - t:
      - 0
      - -3
      note: Up and down are fine now. Left and right aren’t yet.
  - kind: choice
    ask: Who gives this force?
    right:
    - The string
    wrong:
    - t: The balloon’s weight
      note: That’s the pull of the Earth, which is there already.
    - t: The ground
      note: The ground doesn’t touch the balloon.
    reply: The string holds it down and against the wind.
  prompt: A balloon stands still in a side wind, tied to a string. One force is missing in the drawing. One square
    is 10 N.
  reference_answer: The others add up to [4, 3]. Nothing may be left over, so the missing one is [−4, −3]. The string
    holds it down and against the wind.
  difficulty: 2
  case_of: the-one-you-forgot
- key: how-hard-does-it-push
  concept: support-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Weight: 10 N for each kilogram.'
  - It stays where it is, so up and down cancel.
  - Everything that pushes up, together, equals everything that pushes down.
  parts:
  - kind: number
    ask: How hard does the Earth pull the 20 kg, in N?
    right: 200
    reply: 20 × 10 = 200.
    slips:
    - t: 20
      note: That’s the mass in kilograms. Each of them is pulled with 10 N.
    - t: 140
      note: That’s with the other force in it. Take the Earth alone first.
  - kind: number
    ask: How hard does the floor push up, in N?
    right: 140
    reply: You carry part of it. 200 − 60 = 140.
    slips:
    - t: 200
      note: Something else pushes up or down as well.
    - t: 260
      note: Which way does the other force go? With the floor, or against it?
    - t: 60
      note: That’s the other force.
  prompt: A 20 kg crate lies on a level floor. You pull straight up on it with 60 N, and it stays down. Take g =
    10 m/s².
  reference_answer: The Earth pulls with 20 × 10 = 200 N. You carry part of it. 200 − 60 = 140 N.
  difficulty: 2
- key: how-hard-does-it-push-2
  concept: support-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Weight: 10 N for each kilogram.'
  - It stays where it is, so up and down cancel.
  - Everything that pushes up, together, equals everything that pushes down.
  parts:
  - kind: number
    ask: How hard does the Earth pull the 15 kg, in N?
    right: 150
    reply: 15 × 10 = 150.
    slips:
    - t: 15
      note: That’s the mass in kilograms. Each of them is pulled with 10 N.
    - t: 200
      note: That’s with the other force in it. Take the Earth alone first.
  - kind: number
    ask: How hard does the floor push up, in N?
    right: 200
    reply: The floor has to hold you as well. 150 + 50 = 200.
    slips:
    - t: 150
      note: Something else pushes up or down as well.
    - t: 100
      note: Which way does the other force go? With the floor, or against it?
    - t: 50
      note: That’s the other force.
  prompt: A 15 kg chest stands on a level floor. You press down on its lid with 50 N. Take g = 10 m/s².
  reference_answer: The Earth pulls with 15 × 10 = 150 N. The floor has to hold you as well. 150 + 50 = 200 N.
  difficulty: 2
  case_of: how-hard-does-it-push
- key: how-hard-does-it-push-3
  concept: support-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Weight: 10 N for each kilogram.'
  - It stays where it is, so up and down cancel.
  - Everything that pushes up, together, equals everything that pushes down.
  parts:
  - kind: number
    ask: How hard does the Earth pull the 12 kg, in N?
    right: 120
    reply: 12 × 10 = 120.
    slips:
    - t: 12
      note: That’s the mass in kilograms. Each of them is pulled with 10 N.
    - t: 150
      note: That’s with the other force in it. Take the Earth alone first.
  - kind: number
    ask: How hard does the floor push up, in N?
    right: 150
    reply: The floor carries both boxes. 120 + 30 = 150.
    slips:
    - t: 120
      note: Something else pushes up or down as well.
    - t: 90
      note: Which way does the other force go? With the floor, or against it?
    - t: 30
      note: That’s the other force.
  prompt: A 12 kg box stands on a level floor. On top of it lies a second box that presses down with 30 N. Take
    g = 10 m/s².
  reference_answer: The Earth pulls with 12 × 10 = 120 N. The floor carries both boxes. 120 + 30 = 150 N.
  difficulty: 2
  case_of: how-hard-does-it-push
- key: going-up
  concept: support-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Two forces act: the floor up, the Earth down.'
  - What’s left over is mass × acceleration.
  - Floor − Earth = net force.
  parts:
  - kind: number
    ask: How big must the net force on this person be, in N?
    right: 100
    reply: 'Mass × acceleration: 50 × 2 = 100.'
    slips:
    - t: 0
      note: The velocity is changing, so something has to be left over.
    - t: -100
      note: Right size. Which way does the velocity change?
    - t: 500
      note: That’s the pull of the Earth.
  - kind: number
    ask: How hard does the floor push up, in N?
    right: 600
    reply: 600 up and 500 down leave 100.
    slips:
    - t: 500
      note: Then up and down would cancel, and nothing would change.
    - t: 400
      note: Should the floor push harder than the Earth pulls, or less hard?
    - t: 100
      note: That’s only what’s left over.
  prompt: A person of 50 kg stands in a lift. It starts upward and gains 2 m/s every second. Up is plus, and take
    g = 10 m/s².
  reference_answer: 'Net force: 50 × 2 = 100 N. The Earth pulls with 500 N, so the floor pushes up with 500 + 100
    = 600 N.'
  difficulty: 2
- key: going-up-2
  concept: support-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Two forces act: the floor up, the Earth down.'
  - What’s left over is mass × acceleration.
  - Floor − Earth = net force.
  parts:
  - kind: number
    ask: How big must the net force on this person be, in N?
    right: -120
    reply: 'Mass × acceleration: 40 × (−3) = −120.'
    slips:
    - t: 0
      note: The velocity is changing, so something has to be left over.
    - t: 120
      note: Right size. Which way does the velocity change?
    - t: 400
      note: That’s the pull of the Earth.
  - kind: number
    ask: How hard does the floor push up, in N?
    right: 280
    reply: 280 up and 400 down leave −120.
    slips:
    - t: 400
      note: Then up and down would cancel, and nothing would change.
    - t: 520
      note: Should the floor push harder than the Earth pulls, or less hard?
    - t: 120
      note: That’s only what’s left over.
  prompt: A child of 40 kg stands in a lift. It’s still going up, but it loses 3 m/s every second. Up is plus, and
    take g = 10 m/s².
  reference_answer: 'Net force: 40 × (−3) = −120 N. The Earth pulls with 400 N, so the floor pushes up with 400
    − 120 = 280 N.'
  difficulty: 2
  case_of: going-up
- key: going-up-3
  concept: support-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Two forces act: the floor up, the Earth down.'
  - What’s left over is mass × acceleration.
  - Floor − Earth = net force.
  parts:
  - kind: number
    ask: How big must the net force on this person be, in N?
    right: -70
    reply: 'Mass × acceleration: 70 × (−1) = −70.'
    slips:
    - t: 0
      note: The velocity is changing, so something has to be left over.
    - t: 70
      note: Right size. Which way does the velocity change?
    - t: 700
      note: That’s the pull of the Earth.
  - kind: number
    ask: How hard does the floor push up, in N?
    right: 630
    reply: 630 up and 700 down leave −70.
    slips:
    - t: 700
      note: Then up and down would cancel, and nothing would change.
    - t: 770
      note: Should the floor push harder than the Earth pulls, or less hard?
    - t: 70
      note: That’s only what’s left over.
  prompt: A person of 70 kg stands in a lift. It starts downward with an acceleration of −1 m/s². Up is plus, and
    take g = 10 m/s².
  reference_answer: 'Net force: 70 × (−1) = −70 N. The Earth pulls with 700 N, so the floor pushes up with 700 −
    70 = 630 N.'
  difficulty: 2
  case_of: going-up
- key: always-the-weight
  concept: support-force
  kind: check
  dimension: application
  format: steps
  solved: &id001
  - Say what each number counts.
  - Try a turn, a rest and a minus sign.
  - One run that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: It’s a common case, not a law.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A crate while you pull up on its rope
    wrong:
    - t: A crate lying alone on a level floor
      note: There the two are equal. That fits the claim.
    - t: A crate that floats in space, far from any floor
      note: No floor, so the claim says nothing about it.
    reply: You carry a part, so the floor carries less.
  prompt: '**Claim:** the floor always pushes a crate up as hard as the Earth pulls it down.'
  reference_answer: The floor pushes as hard as it has to, and no harder.
  difficulty: 2
- key: always-the-weight-2
  concept: support-force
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
    reply: A very common case.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - It stays at rest, so the two must cancel
    wrong:
    - t: Floors are built to push with the weight
      note: A floor knows no weight. It only gives way a little until it holds.
    - t: They’re a pair of the third law
      note: Both act on the crate, so they aren’t a pair.
    reply: If one were bigger, the crate would begin to rise or sink.
  prompt: '**Claim:** if a crate rests on a level floor and nothing else pushes it up or down, the floor pushes
    as hard as the Earth pulls.'
  reference_answer: No change of velocity means a net force of 0, and here only two forces act.
  difficulty: 2
  case_of: always-the-weight
- key: always-the-weight-3
  concept: support-force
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
      note: Look for one run that breaks it.
    reply: A real pair is equal at every moment.
    inOrder: *id002
  - kind: choice
    ask: What shows that it’s wrong?
    right:
    - In a lift that speeds up, they differ
    wrong:
    - t: In a lift at rest, they’re equal
      note: Equal size is what made us think so. Look for a case where they aren’t.
    - t: The Earth is far bigger than the floor
      note: Size has nothing to do with it.
    reply: The floor’s push grows, the Earth’s pull doesn’t.
  prompt: '**Claim:** the floor’s push up and the Earth’s pull down are a pair of the third law.'
  reference_answer: Both act on the same thing, so they can’t be a pair. The partner of “floor on crate” is “crate
    on floor”.
  difficulty: 2
  case_of: always-the-weight
- key: count-the-forces
  concept: force-diagrams
  kind: check
  dimension: application
  format: steps
  code:
  - 'earth = -3 * 10    # N, down'
  - 'cord = 0           # N'
  - net = earth + cord
  - 'print(net)         # -30'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The lamp hangs still. What does that say about the total? Which line doesn’t fit?
    reply: Line 2 forgets that the cord holds the lamp.
  - kind: fix
    ask: Fix it.
    text: cord = {{-earth}}
    tiles:
    - t: earth
      note: Then the cord pulls it down as well.
    - t: '3'
      note: That’s the mass in kilograms, not a force.
    reply: 30 N up, 30 N down, nothing left over.
    typed:
    - cord = 30
    - cord = 3 * 10
    slips:
    - t: cord = -30
      note: Right size. Which way does a cord pull a lamp?
  - kind: choice
    ask: How do you find a force nobody gave you?
    right:
    - It hangs still, so the total must be 0
    wrong:
    - t: Every cord pulls with 30 N
      note: A cord pulls as hard as it has to.
    - t: Look up how strong this kind of cord is
      note: That tells you when it breaks, not how hard it pulls now.
    reply: You know the motion. That tells you the missing force.
  prompt: A 3 kg lamp hangs still from a cord. In your game it drops to the floor. Here g is 10.
  reference_answer: 'The lamp’s velocity stays 0, so the cord has to cancel the Earth: 30 N up.'
  difficulty: 2
- key: count-the-forces-2
  concept: force-diagrams
  kind: check
  dimension: application
  format: steps
  code:
  - 'speed = 5      # m/s'
  - 'stick = 0      # N, let go'
  - net = stick + speed
  - 'print(net)     # 5'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Go through the forces sideways. Who gives each of them?
    reply: Line 3 makes a force out of the speed.
  - kind: fix
    ask: Fix it.
    text: net = {{stick}}
    tiles:
    - t: speed
      note: Motion isn’t a force.
    - t: stick - speed
      note: Now the made-up force brakes the puck.
    reply: Nobody pushes, so the total is 0.
    typed:
    - net = 0
    slips: []
  - kind: choice
    ask: How could you have seen it?
    right:
    - Nobody gives this force
    wrong:
    - t: 5 is too big for a puck
      note: Any number would be wrong here.
    - t: The ice is missing in the sum
      note: The ice pushes up, not forward.
    reply: 'And the units: newtons plus m/s makes no sense.'
  prompt: A puck glides over smooth ice at 5 m/s. Nobody touches it, but in your game it gets faster and faster.
  reference_answer: Every force needs a giver. “It’s moving” isn’t one.
  difficulty: 2
  case_of: count-the-forces
- key: count-the-forces-3
  concept: force-diagrams
  kind: check
  dimension: application
  format: steps
  code:
  - push, rub = 30, -30
  - earth, floor = -100, 100
  - across = push + rub
  - upward = earth + floor
  - 'print(across, upward)   # 0 0'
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
    - A steady speed means a total of zero, both ways
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Four forces always cancel
      note: They cancel because of these numbers, not because there are four.
    reply: Who pushes? You, the floor twice, and the Earth. Nobody is missing.
  prompt: 'You push a crate over the floor at a steady speed. A tester says: “It moves, so there has to be a force
    left over.”'
  reference_answer: All four forces are there, and they cancel. That’s what a steady speed looks like.
  difficulty: 2
  case_of: count-the-forces
- key: through-the-floor
  concept: support-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 30          # kg'
  - 'earth = mass * 10  # N, down'
  - 'floor = mass       # N, up'
  - 'print(floor - earth)   # -270'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Look at the units behind the numbers. Which line puts kilograms where newtons belong?
    reply: Line 3 uses the mass as a force.
  - kind: fix
    ask: Fix it.
    text: floor = {{mass * 10}}
    tiles:
    - t: mass + 10
      note: 40 isn’t enough, and kg + m/s² makes no sense.
    - t: mass / 10
      note: Now it’s only 3 N.
    reply: 300 N up, 300 N down.
    typed:
    - floor = earth
    - floor = 300
    - floor = 10 * mass
    slips:
    - t: floor = -earth
      note: The minus is in line 4 already. Now both push down.
  - kind: choice
    ask: Why isn’t the mass enough?
    right:
    - Each kilogram is pulled with 10 N
    wrong:
    - t: The floor is softer than the crate
      note: Then the crate would sink in a bit and stop.
    - t: The crate has more mass than that
      note: 30 kg is right.
    reply: Mass is in kilograms, weight is in newtons.
  prompt: A 30 kg crate stands on a level floor. In your game it sinks into the ground. Here g is 10.
  reference_answer: The Earth pulls with 30 × 10 = 300 N, so the floor has to push with 300 N.
  difficulty: 2
- key: through-the-floor-2
  concept: support-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'earth, pull = 200, 80   # N'
  - floor = earth
  - net = pull + floor - earth
  - 'print(net)              # 80'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The crate should stay down, so the total is 0. Which line gives too much?
    reply: Line 2 pushes as if you weren’t helping.
  - kind: fix
    ask: Fix it.
    text: floor = {{earth - pull}}
    tiles:
    - t: earth + pull
      note: Then the floor pushes even harder than before.
    - t: pull
      note: 80 + 80 doesn’t hold 200.
    reply: You carry 80 N, the floor carries 120 N.
    typed:
    - floor = 200 - 80
    - floor = 120
    - floor = -pull + earth
    slips:
    - t: floor = 0
      note: Then you’d have to hold all of it, and it would fall.
  - kind: choice
    ask: What does a floor do?
    right:
    - It pushes only as hard as it has to
    wrong:
    - t: It always pushes with the weight of the thing
      note: Only if nothing else pushes up or down.
    - t: It pushes as hard as it can
      note: Then everything would fly off the floor.
    reply: Carry more yourself, and it pushes less.
  prompt: The Earth pulls a crate down with 200 N. You pull up with 80 N, which isn’t enough. In your game it flies
    up all the same.
  reference_answer: 80 + 120 = 200. The crate stays where it is.
  difficulty: 2
  case_of: through-the-floor
- key: through-the-floor-3
  concept: support-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'earth, pull = 200, 300   # N'
  - floor = earth - pull
  - net = pull + floor - earth
  - 'print(net)               # 0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Work out line 2. What would that number mean for a floor?
    reply: 'Line 2 gives −100 N: a floor that pulls.'
  - kind: fix
    ask: Fix it.
    text: floor = {{max(earth - pull, 0)}}
    tiles:
    - t: earth
      note: Then it flies up with 300 N left over.
    - t: abs(earth - pull)
      note: Now the floor throws it up with 100 N on top.
    reply: The crate has left the floor. 300 − 200 = 100 N upward.
    typed:
    - floor = 0
    - floor = max(0, earth - pull)
    slips: []
  - kind: choice
    ask: What can a floor never do?
    right:
    - Pull the crate down
    wrong:
    - t: Push with more than the weight
      note: It can, if something presses down as well.
    - t: Push with less than the weight
      note: It does that whenever you help.
    reply: A floor pushes or does nothing. At 0 N the crate lifts off.
  prompt: You pull up with 300 N on a crate that the Earth pulls down with 200 N. In your game it sticks to the
    floor as if it were glued.
  reference_answer: The floor’s push stops at 0. What’s left over is 300 − 200 = 100 N.
  difficulty: 2
  case_of: through-the-floor
- key: drawing-recall-1
  concept: force-diagrams
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Pick one thing
  - Draw the pull of the Earth on it
  - 'Go around it: what touches it?'
  - Draw one push or pull for each touch
  prompt: How do you draw the forces on a thing?
  reference_answer: One thing, the pull of the Earth, then everything that touches it.
  difficulty: 1
- key: drawing-recall-2
  concept: force-diagrams
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Every arrow needs somebody who {{gives}} it. “The force of its {{motion}}” has nobody, so it {{doesn’t exist}}.
  decoys:
  - measures
  - weight
  - is small
  prompt: How do you check an arrow in your drawing?
  reference_answer: Say who gives it. If nobody does, take it out.
  difficulty: 1
- key: drawing-apply-1
  concept: force-diagrams
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: N
  prompt: A picture hangs still from two cords. The Earth pulls it down with 90 N. The left cord pulls up with 40
    N, straight up. How hard does the right cord pull, in N? It goes straight up, too.
  reference_answer: 40 + ? = 90, so 50 N.
  difficulty: 2
- key: drawing-distinguish-1
  concept: force-diagrams
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The dog’s:
    - Cart pushes dog up
    - Earth pulls dog down
    The cart’s:
    - Dog pushes cart down
    - Ground pushes cart up
  replies:
  - piece: Dog pushes cart down
    note: The cart feels this one.
  prompt: A dog sits on a cart. Whose drawing does each force belong to?
  reference_answer: 'The second name decides: who feels it?'
  difficulty: 3
- key: drawing-transfer-1
  concept: force-diagrams
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Rent that your friend pays to the landlord
    correct: true
  - text: Your salary coming in
    note: That changes this account.
  - text: The small fee that the bank takes every month
    note: Small, but it changes this account. Don’t forget it.
  prompt: You list everything that changes the money in one bank account, just like the forces on one thing. Which
    entry doesn’t belong?
  reference_answer: It changes another account. Keep to one thing, in money as in forces.
  difficulty: 3
- key: support-recall-1
  concept: support-force
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: A floor pushes as hard as it {{has to}}. It can push, but never {{pull}}.
  decoys:
  - can
  - give way
  prompt: How hard does a floor push?
  reference_answer: As hard as it has to, so that nothing sinks in.
  difficulty: 1
- key: support-recall-2
  concept: support-force
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 70
  tolerance: 0
  unit: N
  prompt: A 7 kg box rests alone on a level floor. How hard does the floor push it up, in N? Take g = 10 m/s².
  reference_answer: 7 × 10 = 70 N, as hard as the Earth pulls.
  difficulty: 1
- key: support-apply-1
  concept: support-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 510
  tolerance: 0
  unit: N
  prompt: A 60 kg person stands on a scale and presses down on a table with 90 N. What does the scale push with,
    in N? Take g = 10 m/s².
  reference_answer: 'The table pushes back up with 90 N: 600 − 90 = 510 N.'
  difficulty: 2
- key: support-distinguish-1
  concept: support-force
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The floor pushes more:
    - You wear a heavy backpack
    - You start to jump up
    As much:
    - You stand still
    The floor pushes less:
    - You hang on to a bar with one hand
  replies:
  - piece: You start to jump up
    note: You gain speed upward, so something has to be left over that way.
  prompt: You stand on a level floor. How does its push compare with the pull of the Earth on you?
  reference_answer: Ask what else pushes, and whether your velocity changes upward or downward.
  difficulty: 3
- key: support-transfer-1
  concept: support-force
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 3000
  tolerance: 0
  unit: kg
  prompt: A bridge can take 90,000 N. A truck of 6000 kg wants to cross. How many kilograms of load may it carry?
    Take g = 10 m/s².
  reference_answer: '90,000 ÷ 10 = 9000 kg in all, minus the 6000 kg truck: 3000 kg.'
  difficulty: 3
- key: support-connect-1
  concept: support-force
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'earth = 4 * 10   # N, down'
  - 'hand = 15        # N, up'
  - floor = earth + hand
  - print(floor)
  wrong: 2
  fix: floor = earth - hand
  decoys:
  - floor = earth
  - floor = hand - earth
  replies:
  - piece: floor = hand - earth
    note: That’s below zero. A floor can’t pull.
  prompt: A 4 kg box lies on the floor, and your hand lifts it a little with 15 N. The floor should push with 25
    N. Fix the wrong line.
  reference_answer: 'Hand and floor share the work: 40 − 15 = 25 N.'
  difficulty: 3
---

## Which forces are there? {#drawing}
<!-- locator: Idea 1 -->
<!-- concept: force-diagrams -->
<!-- short -->

The Earth pulls every kilogram down with about 10 N. This pull is called **weight**. We take g = 10 m/s², and 9.8 is closer.

<!-- figure: 1 -->

### Find the missing pull
A lamp hangs still from two cords. Only one of them is drawn right. One square is 10 N.

<!-- figure: 2 -->

### Two arrows on a quiet book
Back to the book that just lies there.

<!-- figure: 3 -->

<!-- task: belongs-in-the-drawing -->

<!-- task: the-one-you-forgot -->

### An arrow nobody gives
A puck glides over smooth ice after the stick let go.

<!-- figure: 4 -->

## How hard does the floor push? {#support}
<!-- locator: Idea 2 -->
<!-- concept: support-force -->
<!-- short -->

### The floor that adapts
A floor pushes straight out of its surface. Call it the **support force**. One square is 10 N.

<!-- figure: 1 -->

<!-- task: how-hard-does-it-push -->

<!-- task: always-the-weight -->

### Heavy for a moment
You stand in a lift with 50 kg. It starts to go up.

<!-- figure: 2 -->

<!-- task: going-up -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: support-force -->
<!-- short -->

<!-- task: count-the-forces -->

<!-- task: through-the-floor -->

### Tell a friend
Pick one thing. Draw the pull of the Earth, then one force for each touch. No giver, no arrow. The floor pushes just as hard as it has to.

Next puzzle: you push a heavy crate and it doesn’t move. How hard does the floor hold on to it?

## Drawing the forces on one thing {#full-drawing}
<!-- locator: Full text -->

A drawing of forces shows **one thing** and every force that acts **on it**. Make it in this order:

1. Pick the thing. Draw it as a dot or a box.
2. Draw the pull of the Earth, straight down. This is its **weight**: mass × g. With g = 10 m/s², a 20 kg crate has a weight of 200 N. On Earth 9.8 is closer, but 10 is easier on paper.
3. Go around the thing. Everything that touches it may push or pull: the floor, a rope, a hand, the air.
4. Check every arrow: who gives it? If you can’t name anybody, take it out.

Then use what you know about the motion. If the velocity stays the same, all arrows add up to zero. That’s how you find the one you forgot.

Two arrows are often drawn by mistake. One is the “force of motion”: a gliding puck has a velocity, and nothing pushes it forward. The other is a force that the thing gives to something else. It belongs in the other drawing.

## The support force {#full-support}
<!-- locator: Full text -->

A floor pushes back on whatever presses on it, straight out of its surface. Physics books call this the **normal force**. “Normal” is an old word for “at a right angle”.

It has no fixed size. The floor gives way a tiny bit, like a very stiff mattress, until it pushes hard enough. So you find it from the other forces:

- A 20 kg crate alone on a level floor: 200 N.
- You pull up on it with 60 N: 140 N.
- You press down on it with 50 N: 250 N.
- You pull up with more than 200 N: the crate lifts off, and the push is 0. A floor never pulls.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

“The floor pushes as hard as the Earth pulls” holds only if the velocity upward doesn’t change, the floor is level and nothing else pushes up or down. In a lift that gains 2 m/s every second on the way up, a 50 kg person needs 100 N left over. So the floor pushes with 600 N instead of 500. You feel heavier, and your weight hasn’t changed.

On a slope, the floor pushes at a slant and carries only a part of the weight.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Normal, Tension, and Other Examples of Forces](https://openstax.org/books/college-physics-2e/pages/4-5-normal-tension-and-other-examples-of-forces) in College Physics 2e by OpenStax, a free textbook.
- [Drawing Free-Body Diagrams](https://www.physicsclassroom.com/class/newtlaws/Lesson-2/Drawing-Free-Body-Diagrams) by The Physics Classroom, with many small examples.
