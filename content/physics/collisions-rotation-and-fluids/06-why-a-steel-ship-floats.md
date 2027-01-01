---
slug: why-a-steel-ship-floats
title: Floating
objectives:
- Work out how hard water pushes a thing up
- Say whether something floats, and how much of it sticks out
- Explain why a steel ship doesn’t sink
concepts:
- buoyancy
- floating-or-sinking
exercises:
- key: on-the-rope
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a 3 kg stone of 1 liter.'
  - It pushes 1 liter of water aside. That water weighs 10 N, so 10 N up.
  - The stone weighs 30 N. The rope holds the other 20 N.
  parts:
  - kind: number
    ask: How hard does the water push it up, in N?
    right: 20
    reply: 2 liters of water weigh 20 N.
    slips:
    - t: 50
      note: That’s its own weight. What does the water weigh that it pushes aside?
    - t: 2
      note: That’s the mass of the water in kilograms. Each one weighs 10 N.
    - t: 5
      note: Look at its size in liters, not at its mass.
  - kind: number
    ask: How hard does the rope have to pull, in N?
    right: 30
    reply: 50 − 20 = 30.
    slips:
    - t: 50
      note: The water helps the rope.
    - t: 70
      note: The water pushes up, just like the rope.
    - t: 20
      note: That’s the water’s part. The rope holds the rest.
  prompt: A stone has a mass of 5 kg and takes up 2 liters. It hangs on a rope, completely under water, and doesn’t
    touch the ground. One liter of water has 1 kg. Take g = 10 m/s².
  reference_answer: 'It pushes 2 liters of water aside, and they weigh 20 N. So the water pushes up with 20 N, and
    the rope holds the rest: 50 − 20 = 30 N.'
  difficulty: 2
- key: on-the-rope-2
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a 3 kg stone of 1 liter.'
  - It pushes 1 liter of water aside. That water weighs 10 N, so 10 N up.
  - The stone weighs 30 N. The rope holds the other 20 N.
  parts:
  - kind: number
    ask: How hard does the water push it up, in N?
    right: 20
    reply: 2 liters of water weigh 20 N.
    slips:
    - t: 160
      note: That’s its own weight. What does the water weigh that it pushes aside?
    - t: 2
      note: That’s the mass of the water in kilograms. Each one weighs 10 N.
    - t: 16
      note: Look at its size in liters, not at its mass.
  - kind: number
    ask: How hard does the rope have to pull, in N?
    right: 140
    reply: 160 − 20 = 140.
    slips:
    - t: 160
      note: The water helps the rope.
    - t: 180
      note: The water pushes up, just like the rope.
    - t: 20
      note: That’s the water’s part. The rope holds the rest.
  prompt: An iron anchor has a mass of 16 kg and takes up 2 liters. It hangs on a rope, completely under water,
    and doesn’t touch the ground. One liter of water has 1 kg. Take g = 10 m/s².
  reference_answer: 'It pushes 2 liters of water aside, and they weigh 20 N. So the water pushes up with 20 N, and
    the rope holds the rest: 160 − 20 = 140 N.'
  difficulty: 2
  case_of: on-the-rope
- key: on-the-rope-3
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a 3 kg stone of 1 liter.'
  - It pushes 1 liter of water aside. That water weighs 10 N, so 10 N up.
  - The stone weighs 30 N. The rope holds the other 20 N.
  parts:
  - kind: number
    ask: How hard does the water push it up, in N?
    right: 120
    reply: 12 liters of water weigh 120 N.
    slips:
    - t: 300
      note: That’s its own weight. What does the water weigh that it pushes aside?
    - t: 12
      note: That’s the mass of the water in kilograms. Each one weighs 10 N.
    - t: 30
      note: Look at its size in liters, not at its mass.
  - kind: number
    ask: How hard does the rope have to pull, in N?
    right: 180
    reply: 300 − 120 = 180.
    slips:
    - t: 300
      note: The water helps the rope.
    - t: 420
      note: The water pushes up, just like the rope.
    - t: 120
      note: That’s the water’s part. The rope holds the rest.
  prompt: A statue has a mass of 30 kg and takes up 12 liters. It hangs on a rope, completely under water, and doesn’t
    touch the ground. One liter of water has 1 kg. Take g = 10 m/s².
  reference_answer: 'It pushes 12 liters of water aside, and they weigh 120 N. So the water pushes up with 120 N,
    and the rope holds the rest: 300 − 120 = 180 N.'
  difficulty: 2
  case_of: on-the-rope
- key: pushed-up-and-always
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a heavier stone is pushed up harder.”'
  - '1 liter of stone and 1 liter of gold push the same 1 liter of water aside: 10 N for both.'
  - So ask only how much water has to make room.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For a leaf and for a ship.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The push up equals its weight, or it would rise or sink
    wrong:
    - t: It has the same size as that water
      note: It’s bigger than that. A part of it sticks out.
    - t: All things that float have the same weight, big or small
      note: A leaf and a ship both float.
    reply: Nothing is left over, so up and down cancel.
  prompt: '**Claim:** a thing that floats and stands still pushes aside water as heavy as itself.'
  reference_answer: The push up is the weight of the water pushed aside, and here it equals the thing’s own weight.
  difficulty: 2
- key: pushed-up-and-always-2
  case_of: pushed-up-and-always
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a heavier stone is pushed up harder.”'
  - '1 liter of stone and 1 liter of gold push the same 1 liter of water aside: 10 N for both.'
  - So ask only how much water has to make room.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Once it’s all under, the push stays the same.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers show that it’s wrong?
    right:
    - 'A 3 liter stone: 30 N at 2 m, and 30 N at 20 m'
    wrong:
    - t: 'A 3 liter stone: 30 N. A 6 liter stone: 60 N'
      note: Those are two sizes. The claim is about the depth.
    - t: The pressure is higher at 20 m
      note: True, but it’s higher on top of the stone as well.
    reply: It pushes 3 liters aside, at any depth.
  prompt: '**Claim:** the deeper a stone sinks, the harder the water pushes it up.'
  reference_answer: Both the top and the bottom get more pressure. The difference between them stays.
  difficulty: 2
- key: pushed-up-and-always-3
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a heavier stone is pushed up harder.”'
  - '1 liter of stone and 1 liter of gold push the same 1 liter of water aside: 10 N for both.'
  - So ask only how much water has to make room.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Two forces share the work.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What shows that it’s wrong?
    right:
    - The water pushes up, and the pull stays the same
    wrong:
    - t: The stone gets smaller when it’s completely wet
      note: It keeps its size, and its mass.
    - t: Stones have no weight in water
      note: They still sink, so something pulls them down.
    reply: You hold less, because the water holds a part.
  prompt: '**Claim:** a stone feels lighter under water, because the Earth pulls it less there.'
  reference_answer: Lift a 2 liter stone out of the water, and at the surface you suddenly need 20 N more.
  difficulty: 2
  case_of: pushed-up-and-always
- key: push-trouble
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  code:
  - mass, liters = 9, 4
  - 'push = mass * 10   # N, water'
  - rope = mass * 10 - push
  - 'print(rope)        # 0'
  solved:
  - 'A smaller one: a 5 kg stone of 2 liters. By hand: 20 N up, and the rope pulls 50 − 20 = 30 N.'
  - If the code says 50 N up, it has taken the stone’s mass instead of the water’s.
  - And only the part under water counts.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: What decides how hard the water pushes? Which line uses something else?
    reply: Line 2 takes the weight of the stone.
  - kind: choice
    ask: When would the rope really pull with 0 N?
    right:
    - If the stone took up 9 liters
    wrong:
    - t: If the stone had no mass at all
      note: Then the water would push it up, and out.
    - t: If the rope were longer
      note: Once it’s all under, the depth changes nothing.
    reply: 9 liters of water weigh as much as 9 kg of stone.
  prompt: A 9 kg stone of 4 liters hangs on a rope under water. In the game the rope doesn’t pull at all.
  reference_answer: The water doesn’t know how heavy the stone is. It only feels how much room the stone takes.
  difficulty: 2
- key: push-trouble-2
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  code:
  - 'liters = 20     # the beam'
  - 'under = 0.5     # half of it'
  - 'push = liters * 10   # N'
  - 'print(push)     # 200'
  solved:
  - 'A smaller one: a 5 kg stone of 2 liters. By hand: 20 N up, and the rope pulls 50 − 20 = 30 N.'
  - If the code says 50 N up, it has taken the stone’s mass instead of the water’s.
  - And only the part under water counts.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How much water makes room for this beam?
    reply: Line 3 counts the dry half as well.
  - kind: choice
    ask: How heavy is the beam?
    right:
    - 100 N, as much as the push
    wrong:
    - t: 200 N, as much as 20 liters of water
      note: Then it would be all under.
    - t: You can’t know that from the picture
      note: It floats and stands still. That tells you.
    reply: It stands still, so nothing is left over.
  prompt: A beam of 20 liters floats with half of it under water. The game pushes it up so hard that it jumps out.
  reference_answer: Only the part under water pushes water aside.
  difficulty: 2
  case_of: push-trouble
- key: push-trouble-3
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  code:
  - 'steel = 2 * 10   # N, push up'
  - 'wood = 2 * 10    # N, push up'
  - 'print(steel == wood)   # True'
  solved:
  - 'A smaller one: a 5 kg stone of 2 liters. By hand: 20 N up, and the rope pulls 50 − 20 = 30 N.'
  - If the code says 50 N up, it has taken the stone’s mass instead of the water’s.
  - And only the part under water counts.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Both push the same 2 liters aside
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Steel and wood weigh the same under water
      note: The steel ball is far heavier, in water as in air.
    reply: The push is equal. The weights aren’t.
  prompt: 'A steel ball and a wooden ball, 2 liters each, are both held under water. A tester says: “Wood floats,
    so it must be pushed up harder.”'
  reference_answer: 20 N up for both. The wooden ball weighs less than that, so it rises. The steel ball weighs
    more, so it sinks.
  difficulty: 2
  case_of: push-trouble
- key: how-much-sticks-out
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 1 kg toy boat of 4 liters.'
  - 'It floats, so it pushes 1 kg of water aside: 1 liter is under water.'
  - 3 liters still stick out, so 3 kg more fit on top.
  parts:
  - kind: number
    ask: How many liters of it are under water?
    right: 60
    reply: 60 liters of water have 60 kg, as much as it has.
    slips:
    - t: 100
      note: That’s all of it. Then the push up would be bigger than its weight.
    - t: 40
      note: That’s the part that sticks out.
    - t: 600
      note: That’s its weight in newtons. How many liters of water weigh that?
  - kind: number
    ask: How many kilograms could you put on top before it’s completely under?
    right: 40
    reply: 40 liters are still above the water, and each can carry 1 kg.
    slips:
    - t: 100
      note: It already carries itself.
    - t: 60
      note: That’s its own mass. How many liters are still free?
  prompt: A log has a mass of 60 kg and a size of 100 liters. It floats in a lake and stands still. One liter of
    water has 1 kg.
  reference_answer: 'To float, it has to push aside as much water as it weighs: 60 kg, so 60 liters. The other 100
    − 60 = 40 liters stick out.'
  difficulty: 2
- key: how-much-sticks-out-2
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 1 kg toy boat of 4 liters.'
  - 'It floats, so it pushes 1 kg of water aside: 1 liter is under water.'
  - 3 liters still stick out, so 3 kg more fit on top.
  parts:
  - kind: number
    ask: How many liters of it are under water?
    right: 3
    reply: 3 liters of water have 3 kg, as much as it has.
    slips:
    - t: 5
      note: That’s all of it. Then the push up would be bigger than its weight.
    - t: 2
      note: That’s the part that sticks out.
    - t: 30
      note: That’s its weight in newtons. How many liters of water weigh that?
  - kind: number
    ask: How many kilograms could you put on top before it’s completely under?
    right: 2
    reply: 2 liters are still above the water, and each can carry 1 kg.
    slips:
    - t: 5
      note: It already carries itself.
    - t: 3
      note: That’s its own mass. How many liters are still free?
  prompt: A cool box has a mass of 3 kg and a size of 5 liters. It floats in a lake and stands still. One liter
    of water has 1 kg.
  reference_answer: 'To float, it has to push aside as much water as it weighs: 3 kg, so 3 liters. The other 5 −
    3 = 2 liters stick out.'
  difficulty: 2
  case_of: how-much-sticks-out
- key: how-much-sticks-out-3
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 1 kg toy boat of 4 liters.'
  - 'It floats, so it pushes 1 kg of water aside: 1 liter is under water.'
  - 3 liters still stick out, so 3 kg more fit on top.
  parts:
  - kind: number
    ask: How many liters of it are under water?
    right: 20
    reply: 20 liters of water have 20 kg, as much as it has.
    slips:
    - t: 50
      note: That’s all of it. Then the push up would be bigger than its weight.
    - t: 30
      note: That’s the part that sticks out.
    - t: 200
      note: That’s its weight in newtons. How many liters of water weigh that?
  - kind: number
    ask: How many kilograms could you put on top before it’s completely under?
    right: 30
    reply: 30 liters are still above the water, and each can carry 1 kg.
    slips:
    - t: 50
      note: It already carries itself.
    - t: 20
      note: That’s its own mass. How many liters are still free?
  prompt: A buoy has a mass of 20 kg and a size of 50 liters. It floats in a lake and stands still. One liter of
    water has 1 kg.
  reference_answer: 'To float, it has to push aside as much water as it weighs: 20 kg, so 20 liters. The other 50
    − 20 = 30 liters stick out.'
  difficulty: 2
  case_of: how-much-sticks-out
- key: up-or-down
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: sort
  groups:
    It floats:
    - 'A beam: 900 kg, 1500 liters'
    - 'A full bottle: 2 kg, 3 liters'
    It sinks:
    - 'A key: 50 g, 6 milliliters'
    - 'A glass ball: 1 kg, 0.4 liters'
  replies:
  - piece: 'A beam: 900 kg, 1500 liters'
    note: It’s heavy, but 1500 liters of water are heavier.
  - piece: 'A key: 50 g, 6 milliliters'
    note: It’s light, but 6 milliliters of water have only 6 g.
  prompt: Does it float in water? One liter of water has 1 kg.
  reference_answer: 'Compare it with the same amount of water. Heavier than that: it sinks.'
  difficulty: 2
- key: up-or-down-2
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: sort
  groups:
    It sits deeper:
    - Cargo comes on board
    - Water leaks in
    It rises a little:
    - People leave the ship
    - It sails from a lake into the salty sea
  replies:
  - piece: It sails from a lake into the salty sea
    note: Salt water is denser, so less of it weighs as much as the ship.
  - piece: Water leaks in
    note: The ship gets heavier, so it has to push more water aside.
  prompt: A ship floats on a lake. What makes it sit deeper, and what makes it rise a little?
  reference_answer: It always pushes aside as much water as it weighs, by weight, not by size.
  difficulty: 2
  case_of: up-or-down
- key: up-or-down-3
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: sort
  groups:
    It floats:
    - Ice (917) on water (1000)
    - Oil (800) on water (1000)
    - Steel (7800) on mercury (13,600)
    It sinks:
    - Ice (917) in oil (800)
  replies:
  - piece: Steel (7800) on mercury (13,600)
    note: Mercury is a metal that’s liquid, and even denser than steel.
  - piece: Ice (917) in oil (800)
    note: Less dense than water, but denser than oil.
  prompt: The numbers are densities, in kg for each cubic meter. What floats on what?
  reference_answer: 'Less dense than the liquid: it floats. It always depends on both.'
  difficulty: 2
  case_of: up-or-down
- key: float-trouble
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  code:
  - mass, liters = 300, 500
  - 'water = liters * 1   # kg'
  - floats = mass < 100
  - print(floats)
  solved:
  - 'A smaller one: a 1 kg ball of 2 liters. 2 liters of water have 2 kg.'
  - 1 is less than 2, so it floats. The same mass in half a liter would sink.
  - So a right rule needs both the mass and the size.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'False'
    wrong:
    - t: 'True'
      note: That’s what a real trunk does. But line 3 never asks for the liters.
    reply: 300 isn’t less than 100. But 500 liters of water have 500 kg, so a real trunk floats.
  - kind: choice
    ask: Which one really sinks, although it’s lighter than the trunk?
    right:
    - A 2 kg stone of 1 liter
    wrong:
    - t: A 200 kg raft of 900 liters
      note: 900 liters of water have 900 kg. It floats.
    - t: A 1 kg duck of 3 liters
      note: 3 liters of water have 3 kg. It floats.
    reply: Compare the thing with its own size in water, never with a fixed number.
  prompt: A tree trunk has 300 kg and 500 liters. Read the code before you run it.
  reference_answer: Not the mass decides, but the mass compared with the same amount of water.
  difficulty: 2
- key: float-trouble-2
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass, liters = 6, 2   # a stone'
  - density = liters / mass
  - 'sinks = density > 1   # water'
  - print(sinks)
  solved:
  - 'A smaller one: a 1 kg ball of 2 liters. 2 liters of water have 2 kg.'
  - 1 is less than 2, so it floats. The same mass in half a liter would sink.
  - So a right rule needs both the mass and the size.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'False'
    wrong:
    - t: 'True'
      note: That’s what a real stone does. Which one is divided by which in line 2?
    reply: 2 ÷ 6 is about 0.33, and that isn’t more than 1. The real density is 6 ÷ 2 = 3, so the stone sinks.
  - kind: choice
    ask: What does a real density of 3 tell you here?
    right:
    - 1 liter of it has 3 kg
    wrong:
    - t: 3 liters of it have 1 kg
      note: That’s the fraction upside down.
    - t: It sinks 3 times as fast
      note: The density doesn’t tell you the speed.
    reply: Density is mass for each liter. Water has 1.
  prompt: A stone has 6 kg and 2 liters. Read the code before you run it.
  reference_answer: Density = mass ÷ room. Above 1 kg per liter it sinks in water.
  difficulty: 2
  case_of: float-trouble
- key: float-trouble-3
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  code:
  - 'ship = 50000      # kg, steel'
  - 'hull = 200000     # liters, with air'
  - density = ship / hull
  - print(density)
  solved:
  - 'A smaller one: a 1 kg ball of 2 liters. 2 liters of water have 2 kg.'
  - 1 is less than 2, so it floats. The same mass in half a liter would sink.
  - So a right rule needs both the mass and the size.
  parts:
  - kind: number
    ask: What does it print?
    right: 0.25
    slips:
    - t: 4
      note: Kilograms divided by liters.
    - t: 8
      note: That’s steel alone. Here the air in the hull counts, too.
    reply: 50,000 ÷ 200,000 = 0.25 kg in each liter.
  - kind: choice
    ask: 'A tester says: “Steel is 8 times as dense as water. It must sink!” What do you answer?'
    right:
    - Most of the hull is air
    wrong:
    - t: You’re right, it should sink
      note: Then no steel ship could float.
    - t: You’re wrong, salt water can carry steel
      note: A solid block of steel sinks in the sea as well.
    reply: What counts is the whole ship, steel and air together. With a hole in it, the water takes the place of
      the air.
  prompt: A ship is built from 50,000 kg of steel. Read the code before you run it.
  reference_answer: '50,000 kg in 200,000 liters: each liter of ship has 0.25 kg. It floats with a quarter of the
    hull under water.'
  difficulty: 2
  case_of: float-trouble
- key: push-recall-a
  concept: buoyancy
  kind: end_check
  stage: recall
  dimension: application
  prompt: A 4 kg stone of 1 liter lies on the floor of a pool. Take g = 10 m/s².
  reference_answer: 1 liter of water weighs 10 N. The stone weighs 40 N, and 40 − 10 = 30.
  difficulty: 1
  format: blanks
  text: It pushes {{1 liter}} of water aside, so the water pushes it up with {{10 N}}. The floor has to carry the
    other {{30 N}}.
  decoys:
  - 4 liters
  - 40 N
- key: push-recall-b
  concept: buoyancy
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 70
  tolerance: 0
  unit: N
  prompt: A 7 liter stone lies completely under water. How hard does the water push it up, in N? One liter of water
    has 1 kg, and g = 10 m/s².
  reference_answer: 7 kg of water weigh 70 N.
  difficulty: 1
- key: push-apply-a
  concept: buoyancy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.2
  tolerance: 0
  unit: liters
  prompt: A crown hangs on a scale that shows 24 N. Lowered completely into water, the scale shows 22 N. How many
    liters does the crown take up? Take g = 10 m/s².
  reference_answer: The water pushes with 2 N, and that’s the weight of 0.2 liters of water.
  difficulty: 3
- key: push-distinguish-a
  concept: buoyancy
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Another push:
    - A ball twice as big
    - Only half of it under water
    The same push:
    - A heavier ball of the same size
    - The same ball, 3 m deeper
  replies:
  - piece: A heavier ball of the same size
    note: It makes the same amount of water move. Its weight changes, the push doesn’t.
  - piece: The same ball, 3 m deeper
    note: The pressure grows above and below it. The difference stays.
  prompt: You hold a ball under water. Which change makes the push up different?
  reference_answer: Only the amount of water pushed aside counts, and how much that water weighs.
  difficulty: 3
- key: push-transfer-a
  concept: buoyancy
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It weighs less than the air it pushes aside
    correct: true
  - text: It weighs nothing, because helium isn’t pulled by the Earth
    note: Helium has mass, so the Earth pulls it. Just not much.
  - text: The air under it is always warmer
    note: It rises in cold, still air as well.
  prompt: A balloon filled with helium rises in the air. Why?
  reference_answer: The same rule works in air. The air it pushes aside weighs more than balloon and helium together.
  difficulty: 3
- key: float-recall-a
  concept: floating-or-sinking
  kind: end_check
  stage: recall
  dimension: application
  prompt: A log (500 kg, 800 liters) and a stone (2 kg, 1 liter) fall into a lake.
  reference_answer: 500 ÷ 800 is less than 1. 2 ÷ 1 is more than 1.
  difficulty: 1
  format: blanks
  text: The log {{floats}}, because it has {{less}} than 1 kg in each liter. The stone {{sinks}}, although it’s
    far lighter.
  decoys:
  - more
  - stays in the middle
- key: float-recall-b
  concept: floating-or-sinking
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 95
  tolerance: 0
  unit: liters
  prompt: A canoe with its paddler has a mass of 95 kg and floats. How many liters of water does it push aside?
  reference_answer: 'As much as it weighs: 95 kg of water are 95 liters.'
  difficulty: 1
- key: float-apply-a
  concept: floating-or-sinking
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 210
  tolerance: 0
  unit: kg
  prompt: A raft is made of 300 liters of foam and has a mass of 90 kg. How many kilograms can it carry until it’s
    just under water?
  reference_answer: 300 liters of water have 300 kg. 300 − 90 = 210 kg.
  difficulty: 2
- key: float-distinguish-a
  concept: floating-or-sinking
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    It can float:
    - The same clay, shaped into a wide bowl
    - The same clay around a big ball of air
    It still sinks:
    - Half of the lump
    - The same clay, rolled into a solid stick
  replies:
  - piece: Half of the lump
    note: Half the mass, but also half the room. The density is the same.
  - piece: The same clay, rolled into a solid stick
    note: Another shape, but it takes up just as much room.
  prompt: A lump of clay sinks. Which of these could float?
  reference_answer: More room with the same mass helps. The same density in another size doesn’t.
  difficulty: 3
- key: float-transfer-a
  concept: floating-or-sinking
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It lets sea water into its tanks
    correct: true
  - text: It pumps the water out of its tanks
    note: That makes it lighter, so it rises. It’s how it comes back up.
  - text: It spreads its weight over a wider area
    note: That matters for pressure on snow. Here only mass and room count.
  prompt: A submarine floats at the surface and now wants to dive. Its hull can’t shrink. What does it do?
  reference_answer: With the same room and more mass, its density grows until it’s above that of the water.
  difficulty: 3
- key: float-connect-a
  concept: buoyancy
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'mass, liters = 5, 8   # a ball'
  - 'weight = mass * 10    # N'
  - 'push = mass * 10      # N'
  - print(push - weight)
  wrong: 2
  fix: push = liters * 10
  decoys:
  - push = liters
  - push = (mass + liters) * 10
  replies:
  - piece: push = liters
    note: That’s the mass of the water in kg. Its weight is 10 N for each.
  prompt: A 5 kg ball of 8 liters is held under water. Let go, it should be pushed up with 30 N left over. The game
    says 0. Fix the wrong line.
  reference_answer: 8 liters of water weigh 80 N, the ball weighs 50 N. 30 N are left over, upward.
  difficulty: 3
---

## What pushes it up? {#buoyancy}
<!-- locator: Idea 1 -->
<!-- concept: buoyancy -->
<!-- short -->

The deeper, the more pressure. So the water presses harder on the bottom of a thing than on its top. What’s left over is a push up.

<!-- figure: 1 -->

### Lower the block
The block is 10 cm high and has exactly 1 liter. It weighs 6 N.

<!-- figure: 2 -->

### Same size, same push
Back to the two balls.

<!-- figure: 3 -->

<!-- task: on-the-rope -->

<!-- task: pushed-up-and-always -->

## Can steel float? {#floating}
<!-- locator: Idea 2 -->
<!-- concept: floating-or-sinking -->
<!-- short -->

### Heavy and big
Across: the room a thing takes up, in liters. Up: its mass, in kilograms.

<!-- figure: 1 -->

### The ship that always sank

<!-- figure: 2 -->

<!-- task: how-much-sticks-out -->

<!-- task: up-or-down -->

### A balloon in deep water

<!-- figure: 3 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: floating-or-sinking -->
<!-- short -->

<!-- task: push-trouble -->

<!-- task: float-trouble -->

### Tell a friend
Water pushes a thing up as hard as the water weighs that had to make room. If that’s more than the thing weighs, it rises. So a steel ship floats: it’s mostly air, and it pushes a lot of water aside.

Next puzzle: players complain about the seesaw on the playground. Two kids sit on it, and it does something odd.

## The push of the water {#full-push}
<!-- locator: Full text -->

Put a block of 10 cm by 10 cm by 10 cm under water. Its bottom lies 0.1 m deeper than its top, so the pressure there is 1000 Pa higher. On an area of 0.01 m², that leaves 10 N upward.

Now look at the block’s room: exactly 1 liter. And 1 liter of water weighs 10 N. That’s no accident. Before the block came, there was water in that place, and the water around it held it up. It does the same for the block:

**The push up is the weight of the water that had to make room.**

Archimedes found this more than 2000 years ago. What the thing is made of isn’t in the rule, and neither is the depth, once it’s all under.

## Float or sink {#full-float}
<!-- locator: Full text -->

Compare the push with the thing’s own weight:

- It weighs **more** than the same amount of water: it sinks.
- It weighs **less**: it rises to the surface. There, a part of it comes out of the water, until it pushes aside only as much water as it weighs. Then it floats.

**Density** is mass divided by room. Water has about 1000 kg in each cubic meter, which is 1 kg in each liter. Things with less float on it.

A lump of steel has almost 8 kg in each liter, so it sinks. Shape the same steel into a hull, and most of the room inside is air. 6 kg of steel float as soon as the hull can push 6 liters of water aside. If water runs in through a hole, the air is gone, and the ship goes down.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The push stays the same at any depth only if the thing keeps its size. Steel and stone do. An air balloon doesn’t: 10 m down, the pressure is about twice as high, and the balloon is squeezed to about half its size. So it’s pushed up only half as hard.

The push also needs water underneath. If something flat is stuck in the mud with no water under it, nothing presses from below.

The rule works in air, too. The air pushes you up a little right now. You take up about 70 liters, and that much air weighs not quite 1 N.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Archimedes’ Principle](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) in College Physics 2e by OpenStax, a free textbook.
- [Buoyancy](https://phet.colorado.edu/en/simulations/buoyancy) by PhET, where you lower blocks into water and watch the forces.
