---
slug: a-boat-with-passengers
title: 'Checkpoint: a boat trip'
objectives:
- Solve new problems with every idea of the unit
- Pick the right idea when nobody tells you which one it is
- Work the answer out by hand and check it
concepts:
- impulse-and-momentum
- momentum-conservation
- bouncy-collisions
- sticky-collisions
- torque
- balanced-torques
- pressure
- pressure-and-depth
- buoyancy
- floating-or-sinking
- claim-and-evidence
exercises:
- key: rope-at-the-jetty
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  solved:
  - Everything that moves has to be stopped.
  - Mass × velocity.
  - Push × time takes momentum away.
  parts:
  - kind: number
    ask: How much momentum does the rope have to take away, in kg·m/s?
    right: 1000
    reply: 500 kg × 2 m/s = 1000.
    slips:
    - t: 400
      note: The passengers move as well, and they have to be stopped, too.
  - kind: number
    ask: How many seconds does the rope need?
    right: 4
    reply: 1000 ÷ 250 = 4.
    slips:
    - t: 1.6
      note: That’s for the empty boat.
    - t: 2
      note: The speed counts as well. Start from the momentum.
  prompt: The boat (200 kg) glides toward the jetty at 2 m/s, motor off. On board are 5 passengers of 60 kg each.
    A rope holds it back with a steady 250 N.
  reference_answer: 200 + 5 × 60 = 500 kg. 500 × 2 = 1000 kg·m/s, and 1000 ÷ 250 = 4 s.
  difficulty: 2
- key: rope-at-the-jetty-2
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  solved:
  - Everything that moves has to be stopped.
  - Mass × velocity.
  - Push × time takes momentum away.
  parts:
  - kind: number
    ask: How much momentum does the rope have to take away, in kg·m/s?
    right: 1500
    reply: 500 kg × 3 m/s = 1500.
    slips:
    - t: 900
      note: The passengers move as well, and they have to be stopped, too.
    - t: 2250
      note: That’s the kinetic energy. The rope’s time goes with momentum.
  - kind: number
    ask: How many seconds does the rope need?
    right: 3
    reply: 1500 ÷ 500 = 3.
    slips:
    - t: 1.8
      note: That’s for the empty boat.
    - t: 1
      note: The speed counts as well. Start from the momentum.
  prompt: The boat (300 kg) glides toward the jetty at 3 m/s, motor off. On board are 4 passengers of 50 kg each.
    A rope holds it back with a steady 500 N.
  reference_answer: 300 + 4 × 50 = 500 kg. 500 × 3 = 1500 kg·m/s, and 1500 ÷ 500 = 3 s.
  difficulty: 2
  case_of: rope-at-the-jetty
- key: rope-at-the-jetty-3
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  solved:
  - Everything that moves has to be stopped.
  - Mass × velocity.
  - Push × time takes momentum away.
  parts:
  - kind: number
    ask: How much momentum does the rope have to take away, in kg·m/s?
    right: 600
    reply: 400 kg × 1.5 m/s = 600.
    slips:
    - t: 240
      note: The passengers move as well, and they have to be stopped, too.
    - t: 450
      note: That’s the kinetic energy. The rope’s time goes with momentum.
  - kind: number
    ask: How many seconds does the rope need?
    right: 5
    reply: 600 ÷ 120 = 5.
    slips:
    - t: 2
      note: That’s for the empty boat.
    - t: 3.3333
      note: The speed counts as well. Start from the momentum.
  prompt: The boat (160 kg) glides toward the jetty at 1.5 m/s, motor off. On board are 3 passengers of 80 kg each.
    A rope holds it back with a steady 120 N.
  reference_answer: 160 + 3 × 80 = 400 kg. 400 × 1.5 = 600 kg·m/s, and 600 ÷ 120 = 5 s.
  difficulty: 2
  case_of: rope-at-the-jetty
- key: leap-to-the-jetty
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - Before the leap, nothing moved.
  - What one gets to the left, the other gets to the right.
  - Then speed × time.
  parts:
  - kind: number
    ask: How fast does the boat drift off, in m/s?
    right: 0.6
    reply: 180 ÷ 300 = 0.6.
    slips:
    - t: 3
      note: Both get the same amount of momentum, not the same speed.
    - t: 0.5
      note: The jumper has left. Only the rest drifts.
    - t: 180
      note: That’s the momentum. Share it out over the boat.
  - kind: number
    ask: How far from its place is it 5 s later, in m?
    right: 3
    reply: 0.6 × 5 = 3.
    slips:
    - t: 0.6
      note: That’s after one second.
    - t: 15
      note: That’s with the speed of the jumper.
  prompt: The boat lies still, not tied up. A passenger of 60 kg leaps onto the jetty at 3 m/s. The boat with everybody
    else has 300 kg. Leave out the drag of the water.
  reference_answer: 'The total was 0. 60 × 3 = 180 one way, so the boat gets as much the other way: 0.6 m/s. In
    5 s that’s 3 m.'
  difficulty: 2
- key: leap-to-the-jetty-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - Before the leap, nothing moved.
  - What one gets to the left, the other gets to the right.
  - Then speed × time.
  parts:
  - kind: number
    ask: How fast does the boat drift off, in m/s?
    right: 0.5
    reply: 100 ÷ 200 = 0.5.
    slips:
    - t: 2
      note: Both get the same amount of momentum, not the same speed.
    - t: 0.4
      note: The jumper has left. Only the rest drifts.
    - t: 100
      note: That’s the momentum. Share it out over the boat.
  - kind: number
    ask: How far from its place is it 6 s later, in m?
    right: 3
    reply: 0.5 × 6 = 3.
    slips:
    - t: 0.5
      note: That’s after one second.
    - t: 12
      note: That’s with the speed of the jumper.
  prompt: The boat lies still, not tied up. A passenger of 50 kg leaps onto the jetty at 2 m/s. The boat with everybody
    else has 200 kg. Leave out the drag of the water.
  reference_answer: 'The total was 0. 50 × 2 = 100 one way, so the boat gets as much the other way: 0.5 m/s. In
    6 s that’s 3 m.'
  difficulty: 2
  case_of: leap-to-the-jetty
- key: leap-to-the-jetty-3
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - Before the leap, nothing moved.
  - What one gets to the left, the other gets to the right.
  - Then speed × time.
  parts:
  - kind: number
    ask: How fast does the boat drift off, in m/s?
    right: 0.5
    reply: 200 ÷ 400 = 0.5.
    slips:
    - t: 2.5
      note: Both get the same amount of momentum, not the same speed.
    - t: 0.4167
      note: The jumper has left. Only the rest drifts.
    - t: 200
      note: That’s the momentum. Share it out over the boat.
  - kind: number
    ask: How far from its place is it 4 s later, in m?
    right: 2
    reply: 0.5 × 4 = 2.
    slips:
    - t: 0.5
      note: That’s after one second.
    - t: 10
      note: That’s with the speed of the jumper.
  prompt: The boat lies still, not tied up. A passenger of 80 kg leaps onto the jetty at 2.5 m/s. The boat with
    everybody else has 400 kg. Leave out the drag of the water.
  reference_answer: 'The total was 0. 80 × 2.5 = 200 one way, so the boat gets as much the other way: 0.5 m/s. In
    4 s that’s 2 m.'
  difficulty: 2
  case_of: leap-to-the-jetty
- key: rubber-rings
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - If nothing turns into heat, the joules only change places.
  - Kinetic energy is half of mass × speed × speed.
  - Double the joules, divide by the mass, take the root.
  parts:
  - kind: number
    ask: How much kinetic energy did the empty boat get, in J?
    right: 800
    reply: 900 − 100 = 800.
    slips:
    - t: 900
      note: Our boat kept a part.
    - t: 1000
      note: One gives, the other gets. What’s missing at ours?
    - t: 100
      note: That’s what our boat still has.
  - kind: number
    ask: How fast does it move off, in m/s?
    right: 4
    reply: 4 × 4 × 100 ÷ 2 = 800.
    slips:
    - t: 16
      note: That’s speed × speed. Take the root.
    - t: 8
      note: Energy is half of mass × speed × speed. Undo each step.
  prompt: Our boat has fat rubber rings on its sides. With 900 J of kinetic energy it bumps into an empty boat of
    100 kg at rest. Nothing is lost to heat, and our boat is left with 100 J.
  reference_answer: Fully bouncy, so the other boat got 900 − 100 = 800 J. Half of 100 × v × v = 800, so v × v =
    16 and v = 4 m/s.
  difficulty: 2
- key: rubber-rings-2
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - If nothing turns into heat, the joules only change places.
  - Kinetic energy is half of mass × speed × speed.
  - Double the joules, divide by the mass, take the root.
  parts:
  - kind: number
    ask: How much kinetic energy did the empty boat get, in J?
    right: 450
    reply: 600 − 150 = 450.
    slips:
    - t: 600
      note: Our boat kept a part.
    - t: 750
      note: One gives, the other gets. What’s missing at ours?
    - t: 150
      note: That’s what our boat still has.
  - kind: number
    ask: How fast does it move off, in m/s?
    right: 3
    reply: 3 × 3 × 100 ÷ 2 = 450.
    slips:
    - t: 9
      note: That’s speed × speed. Take the root.
    - t: 4.5
      note: Energy is half of mass × speed × speed. Undo each step.
  prompt: Our boat has fat rubber rings on its sides. With 600 J of kinetic energy it bumps into an empty boat of
    100 kg at rest. Nothing is lost to heat, and our boat is left with 150 J.
  reference_answer: Fully bouncy, so the other boat got 600 − 150 = 450 J. Half of 100 × v × v = 450, so v × v =
    9 and v = 3 m/s.
  difficulty: 2
  case_of: rubber-rings
- key: rubber-rings-3
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - If nothing turns into heat, the joules only change places.
  - Kinetic energy is half of mass × speed × speed.
  - Double the joules, divide by the mass, take the root.
  parts:
  - kind: number
    ask: How much kinetic energy did the empty boat get, in J?
    right: 900
    reply: 1200 − 300 = 900.
    slips:
    - t: 1200
      note: Our boat kept a part.
    - t: 1500
      note: One gives, the other gets. What’s missing at ours?
    - t: 300
      note: That’s what our boat still has.
  - kind: number
    ask: How fast does it move off, in m/s?
    right: 6
    reply: 6 × 6 × 50 ÷ 2 = 900.
    slips:
    - t: 36
      note: That’s speed × speed. Take the root.
    - t: 18
      note: Energy is half of mass × speed × speed. Undo each step.
  prompt: Our boat has fat rubber rings on its sides. With 1200 J of kinetic energy it bumps into an empty boat
    of 50 kg at rest. Nothing is lost to heat, and our boat is left with 300 J.
  reference_answer: Fully bouncy, so the other boat got 1200 − 300 = 900 J. Half of 50 × v × v = 900, so v × v =
    36 and v = 6 m/s.
  difficulty: 2
  case_of: rubber-rings
- key: hook-the-raft
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - One total is the same before and after.
  - How many kilograms have that momentum at the new speed?
  - For the joules, compare before with after.
  parts:
  - kind: number
    ask: What is the mass of the raft, in kg?
    right: 200
    reply: 1200 ÷ 2 = 600 kg in all.
    slips:
    - t: 600
      note: That’s boat and raft together.
    - t: 400
      note: Then the speed would have been cut in half.
    - t: 500
      note: That would keep the kinetic energy. But hooking on is a crash that sticks.
  - kind: number
    ask: How many joules of motion were lost in the jerk?
    right: 600
    reply: 1800 J before, 1200 J after.
    slips:
    - t: 0
      note: They move on as one, so some of it is gone.
    - t: 1200
      note: That’s what is still there.
    - t: 1800
      note: That’s what there was before.
  prompt: Our boat (400 kg, all on board) coasts at 3 m/s and hooks a raft that lay still. Right after that, boat
    and raft move on as one, at 2 m/s.
  reference_answer: 400 × 3 = 1200 kg·m/s before and after. At 2 m/s that takes 600 kg, so the raft has 200 kg.
    600 J went into heat and shaking.
  difficulty: 2
- key: hook-the-raft-2
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - One total is the same before and after.
  - How many kilograms have that momentum at the new speed?
  - For the joules, compare before with after.
  parts:
  - kind: number
    ask: What is the mass of the raft, in kg?
    right: 100
    reply: 1200 ÷ 3 = 400 kg in all.
    slips:
    - t: 400
      note: That’s boat and raft together.
    - t: 300
      note: Then the speed would have been cut in half.
    - t: 233.3333
      note: That would keep the kinetic energy. But hooking on is a crash that sticks.
  - kind: number
    ask: How many joules of motion were lost in the jerk?
    right: 600
    reply: 2400 J before, 1800 J after.
    slips:
    - t: 0
      note: They move on as one, so some of it is gone.
    - t: 1800
      note: That’s what is still there.
    - t: 2400
      note: That’s what there was before.
  prompt: Our boat (300 kg, all on board) coasts at 4 m/s and hooks a raft that lay still. Right after that, boat
    and raft move on as one, at 3 m/s.
  reference_answer: 300 × 4 = 1200 kg·m/s before and after. At 3 m/s that takes 400 kg, so the raft has 100 kg.
    600 J went into heat and shaking.
  difficulty: 2
  case_of: hook-the-raft
- key: hook-the-raft-3
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - One total is the same before and after.
  - How many kilograms have that momentum at the new speed?
  - For the joules, compare before with after.
  parts:
  - kind: number
    ask: What is the mass of the raft, in kg?
    right: 200
    reply: 1200 ÷ 1.5 = 800 kg in all.
    slips:
    - t: 800
      note: That’s boat and raft together.
    - t: 600
      note: Then the speed would have been cut in half.
    - t: 466.6667
      note: That would keep the kinetic energy. But hooking on is a crash that sticks.
  - kind: number
    ask: How many joules of motion were lost in the jerk?
    right: 300
    reply: 1200 J before, 900 J after.
    slips:
    - t: 0
      note: They move on as one, so some of it is gone.
    - t: 900
      note: That’s what is still there.
    - t: 1200
      note: That’s what there was before.
  prompt: Our boat (600 kg, all on board) coasts at 2 m/s and hooks a raft that lay still. Right after that, boat
    and raft move on as one, at 1.5 m/s.
  reference_answer: 600 × 2 = 1200 kg·m/s before and after. At 1.5 m/s that takes 800 kg, so the raft has 200 kg.
    300 J went into heat and shaking.
  difficulty: 2
  case_of: hook-the-raft
- key: up-with-the-anchor
  concept: torque
  kind: check
  dimension: application
  format: steps
  solved:
  - Force × distance from the center.
  - Both turn the same drum.
  - At the crank the distance is longer, so the push is smaller.
  parts:
  - kind: number
    ask: How hard does the chain try to turn the drum, in N·m?
    right: 60
    reply: 600 × 0.1 = 60.
    slips:
    - t: 300
      note: The chain doesn’t pull at the crank. How far from the center does it pull?
    - t: 600
      note: That’s the pull. Where it pulls counts as well.
  - kind: number
    ask: What push at the crank holds the anchor, in N?
    right: 120
    reply: 120 × 0.5 = 60.
    slips:
    - t: 600
      note: The crank is longer than the drum is thick, so you need less.
    - t: 3000
      note: That’s the wrong way around. Further out you need less.
    - t: 30
      note: 'Divide: which push at this length gives the same torque?'
  prompt: An anchor pulls on its chain with 600 N. The chain runs around a drum and pulls 0.1 m from its center.
    You turn the drum with a crank that is 0.5 m long.
  reference_answer: The chain turns the drum with 600 × 0.1 = 60 N·m. At the crank that takes 60 ÷ 0.5 = 120 N.
  difficulty: 2
- key: up-with-the-anchor-2
  concept: torque
  kind: check
  dimension: application
  format: steps
  solved:
  - Force × distance from the center.
  - Both turn the same drum.
  - At the crank the distance is longer, so the push is smaller.
  parts:
  - kind: number
    ask: How hard does the chain try to turn the drum, in N·m?
    right: 120
    reply: 800 × 0.15 = 120.
    slips:
    - t: 320
      note: The chain doesn’t pull at the crank. How far from the center does it pull?
    - t: 800
      note: That’s the pull. Where it pulls counts as well.
  - kind: number
    ask: What push at the crank holds the anchor, in N?
    right: 300
    reply: 300 × 0.4 = 120.
    slips:
    - t: 800
      note: The crank is longer than the drum is thick, so you need less.
    - t: 2133.3333
      note: That’s the wrong way around. Further out you need less.
    - t: 48
      note: 'Divide: which push at this length gives the same torque?'
  prompt: An anchor pulls on its chain with 800 N. The chain runs around a drum and pulls 0.15 m from its center.
    You turn the drum with a crank that is 0.4 m long.
  reference_answer: The chain turns the drum with 800 × 0.15 = 120 N·m. At the crank that takes 120 ÷ 0.4 = 300
    N.
  difficulty: 2
  case_of: up-with-the-anchor
- key: up-with-the-anchor-3
  concept: torque
  kind: check
  dimension: application
  format: steps
  solved:
  - Force × distance from the center.
  - Both turn the same drum.
  - At the crank the distance is longer, so the push is smaller.
  parts:
  - kind: number
    ask: How hard does the chain try to turn the drum, in N·m?
    right: 90
    reply: 450 × 0.2 = 90.
    slips:
    - t: 270
      note: The chain doesn’t pull at the crank. How far from the center does it pull?
    - t: 450
      note: That’s the pull. Where it pulls counts as well.
  - kind: number
    ask: What push at the crank holds the anchor, in N?
    right: 150
    reply: 150 × 0.6 = 90.
    slips:
    - t: 450
      note: The crank is longer than the drum is thick, so you need less.
    - t: 1350
      note: That’s the wrong way around. Further out you need less.
    - t: 54
      note: 'Divide: which push at this length gives the same torque?'
  prompt: An anchor pulls on its chain with 450 N. The chain runs around a drum and pulls 0.2 m from its center.
    You turn the drum with a crank that is 0.6 m long.
  reference_answer: The chain turns the drum with 450 × 0.2 = 90 N·m. At the crank that takes 90 ÷ 0.6 = 150 N.
  difficulty: 2
  case_of: up-with-the-anchor
- key: where-do-you-sit
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Each passenger: weight × distance from the middle line.'
  - Two on the same side add up.
  - You need the same number on the other side.
  parts:
  - kind: number
    ask: How strongly do the two lean it to the left, in N·m?
    right: 800
    reply: 600 + 200 = 800.
    slips:
    - t: 1500
      note: Each one has their own distance. Work them out one by one.
    - t: 80
      note: That’s with kilograms. Use the weights.
    - t: 600
      note: That’s the first one alone.
  - kind: number
    ask: How far to the right of the line must you, 50 kg, sit to keep the boat straight, in m?
    right: 1.6
    reply: 500 × 1.6 = 800.
    slips:
    - t: 1.5
      note: Distances alone don’t decide it. The weights count, too.
    - t: 16
      note: Use your weight in newtons.
  prompt: Seen from behind, the boat leans to neither side when empty. Now a passenger of 60 kg sits 1 m left of
    its middle line, and one of 40 kg sits 0.5 m left of it. Take g = 10 m/s².
  reference_answer: 600 × 1 + 400 × 0.5 = 800 N·m to the left. 500 N on the right need 800 ÷ 500 = 1.6 m.
  difficulty: 2
- key: where-do-you-sit-2
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Each passenger: weight × distance from the middle line.'
  - Two on the same side add up.
  - You need the same number on the other side.
  parts:
  - kind: number
    ask: How strongly do the two lean it to the left, in N·m?
    right: 900
    reply: 400 + 500 = 900.
    slips:
    - t: 1950
      note: Each one has their own distance. Work them out one by one.
    - t: 90
      note: That’s with kilograms. Use the weights.
    - t: 400
      note: That’s the first one alone.
  - kind: number
    ask: How far to the right of the line must you, 60 kg, sit to keep the boat straight, in m?
    right: 1.5
    reply: 600 × 1.5 = 900.
    slips:
    - t: 15
      note: Use your weight in newtons.
  prompt: Seen from behind, the boat leans to neither side when empty. Now a passenger of 80 kg sits 0.5 m left
    of its middle line, and one of 50 kg sits 1 m left of it. Take g = 10 m/s².
  reference_answer: 800 × 0.5 + 500 × 1 = 900 N·m to the left. 600 N on the right need 900 ÷ 600 = 1.5 m.
  difficulty: 2
  case_of: where-do-you-sit
- key: where-do-you-sit-3
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Each passenger: weight × distance from the middle line.'
  - Two on the same side add up.
  - You need the same number on the other side.
  parts:
  - kind: number
    ask: How strongly do the two lean it to the left, in N·m?
    right: 1000
    reply: 700 + 300 = 1000.
    slips:
    - t: 2250
      note: Each one has their own distance. Work them out one by one.
    - t: 100
      note: That’s with kilograms. Use the weights.
    - t: 700
      note: That’s the first one alone.
  - kind: number
    ask: How far to the right of the line must you, 80 kg, sit to keep the boat straight, in m?
    right: 1.25
    reply: 800 × 1.25 = 1000.
    slips:
    - t: 2.5
      note: Distances alone don’t decide it. The weights count, too.
    - t: 12.5
      note: Use your weight in newtons.
  prompt: Seen from behind, the boat leans to neither side when empty. Now a passenger of 70 kg sits 1 m left of
    its middle line, and one of 20 kg sits 1.5 m left of it. Take g = 10 m/s².
  reference_answer: 700 × 1 + 200 × 1.5 = 1000 N·m to the left. 800 N on the right need 1000 ÷ 800 = 1.25 m.
  difficulty: 2
  case_of: where-do-you-sit
- key: board-over-the-mud
  concept: pressure
  kind: check
  dimension: application
  format: steps
  solved:
  - How many newtons press down?
  - Each square meter takes only so many.
  - Area = length × width.
  parts:
  - kind: number
    ask: How many square meters must the board have at least?
    right: 0.2
    reply: 800 ÷ 4000 = 0.2.
    slips:
    - t: 5
      note: 'Upside down: weight divided by what each square meter holds.'
    - t: 0.02
      note: 'The mud feels newtons: 10 for each kilogram.'
  - kind: number
    ask: So how long must it be at least, in m?
    right: 0.8
    reply: 0.8 × 0.25 = 0.2 m².
    slips:
    - t: 0.05
      note: Area is length × width. You know the area and the width.
    - t: 0.2
      note: That’s the area, in square meters.
  prompt: At low tide the boat lies behind a strip of mud. The mud holds 4000 Pa. A passenger of 80 kg wants to
    cross on a board 0.25 m wide. Take g = 10 m/s², and leave out the weight of the board.
  reference_answer: 800 N ÷ 4000 Pa = 0.2 m². With a width of 0.25 m, that’s 0.8 m long.
  difficulty: 2
- key: board-over-the-mud-2
  concept: pressure
  kind: check
  dimension: application
  format: steps
  solved:
  - How many newtons press down?
  - Each square meter takes only so many.
  - Area = length × width.
  parts:
  - kind: number
    ask: How many square meters must the board have at least?
    right: 0.2
    reply: 600 ÷ 3000 = 0.2.
    slips:
    - t: 5
      note: 'Upside down: weight divided by what each square meter holds.'
    - t: 0.02
      note: 'The mud feels newtons: 10 for each kilogram.'
  - kind: number
    ask: So how long must it be at least, in m?
    right: 1
    reply: 1 × 0.2 = 0.2 m².
    slips:
    - t: 0.04
      note: Area is length × width. You know the area and the width.
    - t: 0.2
      note: That’s the area, in square meters.
  prompt: At low tide the boat lies behind a strip of mud. The mud holds 3000 Pa. A passenger of 60 kg wants to
    cross on a board 0.2 m wide. Take g = 10 m/s², and leave out the weight of the board.
  reference_answer: 600 N ÷ 3000 Pa = 0.2 m². With a width of 0.2 m, that’s 1 m long.
  difficulty: 2
  case_of: board-over-the-mud
- key: board-over-the-mud-3
  concept: pressure
  kind: check
  dimension: application
  format: steps
  solved:
  - How many newtons press down?
  - Each square meter takes only so many.
  - Area = length × width.
  parts:
  - kind: number
    ask: How many square meters must the board have at least?
    right: 0.45
    reply: 900 ÷ 2000 = 0.45.
    slips:
    - t: 2.2222
      note: 'Upside down: weight divided by what each square meter holds.'
    - t: 0.045
      note: 'The mud feels newtons: 10 for each kilogram.'
  - kind: number
    ask: So how long must it be at least, in m?
    right: 1.5
    reply: 1.5 × 0.3 = 0.45 m².
    slips:
    - t: 0.135
      note: Area is length × width. You know the area and the width.
    - t: 0.45
      note: That’s the area, in square meters.
  prompt: At low tide the boat lies behind a strip of mud. The mud holds 2000 Pa. A passenger of 90 kg wants to
    cross on a board 0.3 m wide. Take g = 10 m/s², and leave out the weight of the board.
  reference_answer: 900 N ÷ 2000 Pa = 0.45 m². With a width of 0.3 m, that’s 1.5 m long.
  difficulty: 2
  case_of: board-over-the-mud
- key: plug-the-leak
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved:
  - How deep is the hole?
  - Each meter of water gives 10,000 Pa.
  - Pressure × area is a force.
  parts:
  - kind: number
    ask: How big is the water pressure at the hole, in Pa?
    right: 5000
    reply: 0.5 × 1000 × 10 = 5000.
    slips:
    - t: 500
      note: Those are kilograms on each square meter. Each one weighs 10 N.
    - t: 10000
      note: That’s at a depth of 1 m.
  - kind: number
    ask: How hard do you have to press to hold the plug, in N?
    right: 10
    reply: 5000 × 0.002 = 10.
    slips:
    - t: 5000
      note: That’s for a whole square meter. The hole is small.
    - t: 2500000
      note: A small hole needs little force, so multiply.
  prompt: The hull has a hole of 0.002 m², 0.5 m below the water line. You press a wooden plug against it from inside.
    Air presses equally on both sides, so count the water only. Take g = 10 m/s².
  reference_answer: 0.5 × 10,000 = 5000 Pa. On 0.002 m² that’s 10 N.
  difficulty: 2
- key: plug-the-leak-2
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved:
  - How deep is the hole?
  - Each meter of water gives 10,000 Pa.
  - Pressure × area is a force.
  parts:
  - kind: number
    ask: How big is the water pressure at the hole, in Pa?
    right: 8000
    reply: 0.8 × 1000 × 10 = 8000.
    slips:
    - t: 800
      note: Those are kilograms on each square meter. Each one weighs 10 N.
    - t: 10000
      note: That’s at a depth of 1 m.
  - kind: number
    ask: How hard do you have to press to hold the plug, in N?
    right: 40
    reply: 8000 × 0.005 = 40.
    slips:
    - t: 8000
      note: That’s for a whole square meter. The hole is small.
    - t: 1600000
      note: A small hole needs little force, so multiply.
  prompt: The hull has a hole of 0.005 m², 0.8 m below the water line. You press a wooden plug against it from inside.
    Air presses equally on both sides, so count the water only. Take g = 10 m/s².
  reference_answer: 0.8 × 10,000 = 8000 Pa. On 0.005 m² that’s 40 N.
  difficulty: 2
  case_of: plug-the-leak
- key: plug-the-leak-3
  concept: pressure-and-depth
  kind: check
  dimension: application
  format: steps
  solved:
  - How deep is the hole?
  - Each meter of water gives 10,000 Pa.
  - Pressure × area is a force.
  parts:
  - kind: number
    ask: How big is the water pressure at the hole, in Pa?
    right: 15000
    reply: 1.5 × 1000 × 10 = 15000.
    slips:
    - t: 1500
      note: Those are kilograms on each square meter. Each one weighs 10 N.
    - t: 10000
      note: That’s at a depth of 1 m.
  - kind: number
    ask: How hard do you have to press to hold the plug, in N?
    right: 60
    reply: 15000 × 0.004 = 60.
    slips:
    - t: 15000
      note: That’s for a whole square meter. The hole is small.
    - t: 3750000
      note: A small hole needs little force, so multiply.
  prompt: The hull has a hole of 0.004 m², 1.5 m below the water line. You press a wooden plug against it from inside.
    Air presses equally on both sides, so count the water only. Take g = 10 m/s².
  reference_answer: 1.5 × 10,000 = 15000 Pa. On 0.004 m² that’s 60 N.
  difficulty: 2
  case_of: plug-the-leak
- key: chest-in-the-deep
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  solved:
  - What does the water carry already?
  - The bag has to do the rest.
  - Each liter of air pushes 1 kg of water aside.
  parts:
  - kind: number
    ask: Without the bag, how hard would a rope have to pull, in N?
    right: 400
    reply: 600 − 200 = 400.
    slips:
    - t: 600
      note: The water carries a part of it.
    - t: 200
      note: That’s the part the water carries.
    - t: 800
      note: The water pushes up, not down.
  - kind: number
    ask: How many liters of air does the bag need?
    right: 40
    reply: 40 liters of water weigh 400 N.
    slips:
    - t: 60
      note: The chest pushes some water aside by itself.
    - t: 400
      note: Each liter of water weighs 10 N.
    - t: 20
      note: That’s the chest. How much is still missing?
  prompt: 'The passengers find a chest in deep water: 60 kg, 20 liters. They tie a bag to it and blow in air, until
    the chest just hangs in the water. Leave out the weight of bag and air. Take g = 10 m/s².'
  reference_answer: The chest weighs 600 N, and the water carries 200 N. 400 N are missing, and that’s the push
    on 40 liters of air.
  difficulty: 2
- key: chest-in-the-deep-2
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  solved:
  - What does the water carry already?
  - The bag has to do the rest.
  - Each liter of air pushes 1 kg of water aside.
  parts:
  - kind: number
    ask: Without the bag, how hard would a rope have to pull, in N?
    right: 600
    reply: 900 − 300 = 600.
    slips:
    - t: 900
      note: The water carries a part of it.
    - t: 300
      note: That’s the part the water carries.
    - t: 1200
      note: The water pushes up, not down.
  - kind: number
    ask: How many liters of air does the bag need?
    right: 60
    reply: 60 liters of water weigh 600 N.
    slips:
    - t: 90
      note: The chest pushes some water aside by itself.
    - t: 600
      note: Each liter of water weighs 10 N.
    - t: 30
      note: That’s the chest. How much is still missing?
  prompt: 'The passengers find a chest in deep water: 90 kg, 30 liters. They tie a bag to it and blow in air, until
    the chest just hangs in the water. Leave out the weight of bag and air. Take g = 10 m/s².'
  reference_answer: The chest weighs 900 N, and the water carries 300 N. 600 N are missing, and that’s the push
    on 60 liters of air.
  difficulty: 2
  case_of: chest-in-the-deep
- key: chest-in-the-deep-3
  concept: buoyancy
  kind: check
  dimension: application
  format: steps
  solved:
  - What does the water carry already?
  - The bag has to do the rest.
  - Each liter of air pushes 1 kg of water aside.
  parts:
  - kind: number
    ask: Without the bag, how hard would a rope have to pull, in N?
    right: 350
    reply: 500 − 150 = 350.
    slips:
    - t: 500
      note: The water carries a part of it.
    - t: 150
      note: That’s the part the water carries.
    - t: 650
      note: The water pushes up, not down.
  - kind: number
    ask: How many liters of air does the bag need?
    right: 35
    reply: 35 liters of water weigh 350 N.
    slips:
    - t: 50
      note: The chest pushes some water aside by itself.
    - t: 350
      note: Each liter of water weighs 10 N.
    - t: 15
      note: That’s the chest. How much is still missing?
  prompt: 'The passengers find a chest in deep water: 50 kg, 15 liters. They tie a bag to it and blow in air, until
    the chest just hangs in the water. Leave out the weight of bag and air. Take g = 10 m/s².'
  reference_answer: The chest weighs 500 N, and the water carries 150 N. 350 N are missing, and that’s the push
    on 35 liters of air.
  difficulty: 2
  case_of: chest-in-the-deep
- key: room-for-more
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  solved:
  - It pushes aside as much water as everything weighs.
  - 1 m³ is 1000 liters. Volume = bottom × depth.
  - How much could it push aside if it were down to the edge?
  parts:
  - kind: number
    ask: How many centimeters deep does it sit in the water?
    right: 10
    reply: 400 liters spread over 4 m².
    slips:
    - t: 5
      note: The boat itself weighs something as well.
    - t: 0.1
      note: That’s in meters.
  - kind: number
    ask: How many more passengers can get on until the water reaches the edge?
    right: 16
    reply: 800 more kilograms, 50 for each passenger.
    slips:
    - t: 20
      note: Some of them are on board already.
    - t: 24
      note: The boat and the people on it take up part of that.
  prompt: 'The boat is a flat box: 200 kg, with a bottom of 4 m² and sides 30 cm high. 4 passengers of 50 kg each
    are on board. A cubic meter of water has 1000 kg.'
  reference_answer: 200 + 4 × 50 = 400 kg, so 400 liters, which is 0.4 m³. On 4 m² that’s 10 cm. The full box could
    push 1200 liters aside, so there’s room for 16 more.
  difficulty: 2
- key: room-for-more-2
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  solved:
  - It pushes aside as much water as everything weighs.
  - 1 m³ is 1000 liters. Volume = bottom × depth.
  - How much could it push aside if it were down to the edge?
  parts:
  - kind: number
    ask: How many centimeters deep does it sit in the water?
    right: 12
    reply: 600 liters spread over 5 m².
    slips:
    - t: 6
      note: The boat itself weighs something as well.
    - t: 0.12
      note: That’s in meters.
  - kind: number
    ask: How many more passengers can get on until the water reaches the edge?
    right: 8
    reply: 600 more kilograms, 75 for each passenger.
    slips:
    - t: 12
      note: Some of them are on board already.
    - t: 16
      note: The boat and the people on it take up part of that.
  prompt: 'The boat is a flat box: 300 kg, with a bottom of 5 m² and sides 24 cm high. 4 passengers of 75 kg each
    are on board. A cubic meter of water has 1000 kg.'
  reference_answer: 300 + 4 × 75 = 600 kg, so 600 liters, which is 0.6 m³. On 5 m² that’s 12 cm. The full box could
    push 1200 liters aside, so there’s room for 8 more.
  difficulty: 2
  case_of: room-for-more
- key: room-for-more-3
  concept: floating-or-sinking
  kind: check
  dimension: application
  format: steps
  solved:
  - It pushes aside as much water as everything weighs.
  - 1 m³ is 1000 liters. Volume = bottom × depth.
  - How much could it push aside if it were down to the edge?
  parts:
  - kind: number
    ask: How many centimeters deep does it sit in the water?
    right: 15
    reply: 600 liters spread over 4 m².
    slips:
    - t: 6
      note: That’s the empty boat.
    - t: 9
      note: The boat itself weighs something as well.
    - t: 0.15
      note: That’s in meters.
  - kind: number
    ask: How many more passengers can get on until the water reaches the edge?
    right: 10
    reply: 600 more kilograms, 60 for each passenger.
    slips:
    - t: 16
      note: Some of them are on board already.
    - t: 20
      note: The boat and the people on it take up part of that.
  prompt: 'The boat is a flat box: 240 kg, with a bottom of 4 m² and sides 30 cm high. 6 passengers of 60 kg each
    are on board. A cubic meter of water has 1000 kg.'
  reference_answer: 240 + 6 × 60 = 600 kg, so 600 liters, which is 0.6 m³. On 4 m² that’s 15 cm. The full box could
    push 1200 liters aside, so there’s room for 10 more.
  difficulty: 2
  case_of: room-for-more
- key: trouble-on-board
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - boat    200 kg, bottom 4 m²
  - crew    200 kg, all aboard
  - total   boat + crew + crew
  - deep    total / 1000 / bottom
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The program counts the crew twice
    wrong:
    - t: The bottom of the boat is bigger than 4 m²
      note: With the right total, 4 m² gives just what the captain measures.
    - t: Salt water carries the boat higher
      note: That would change it by a few millimeters, not by 5 cm.
    reply: 200 + 200 + 200 = 600 kg, and only 400 kg are there.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: 'Lines 1 and 2 are right. Line 4 is right as well: kilograms of water, as cubic meters, over the bottom.'
    reply: The same crew, added two times.
    isLog: true
  - kind: number
    ask: How deep does the boat lie if 80 kg of cargo come aboard, in cm?
    right: 12
    reply: 480 kg are 0.48 m³, and 0.48 ÷ 4 = 0.12 m.
    slips:
    - t: 17
      note: That still counts the crew twice.
    - t: 2
      note: That’s how much deeper it gets.
  prompt: 'The captain writes: “The program says we lie 15 cm deep. I measure 10 cm.”'
  reference_answer: 'The real total is 400 kg: 0.4 m³ over 4 m² is 0.1 m. With 80 kg more, it’s 0.12 m.'
  difficulty: 4
- key: trouble-on-board-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - old     200,000 Pa at 10 m
  - new     100,000 Pa at 10 m
  - new     set to 0 in open air
  - lake    fresh water, still
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The new gauge leaves out the air
    wrong:
    - t: The new gauge measures only half
      note: At 20 m it would then show 150,000 Pa, and it shows 200,000.
    - t: The friend dived deeper
      note: Both lines say 10 m.
    reply: Both are right. They just count from different zeros.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: Lines 1 and 2 are the two readings. They show that the gauges differ, not why.
    reply: Air presses with 100,000 Pa, and this gauge calls that 0.
    isLog: true
  - kind: number
    ask: What does the old gauge show at 5 m, in Pa?
    right: 150000
    reply: 50,000 from the water and 100,000 from the air.
    slips:
    - t: 50000
      note: That’s the new one. The old one counts the air as well.
    - t: 100000
      note: The air part isn’t cut in half. It’s always there.
  prompt: 'A diver writes: “At the surface my new gauge shows 0. At 10 m it shows 100,000 Pa. My friend’s old one
    shows twice that!”'
  reference_answer: The water gives 10,000 Pa for each meter. The old gauge adds the 100,000 Pa of the air, the
    new one doesn’t.
  difficulty: 4
  case_of: trouble-on-board
- key: trouble-on-board-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - ours    200 kg at 6 m/s
  - other   400 kg at rest
  - stuck   yes, moved on as one
  - rule    v = (6 + 0) / 2
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The program takes the middle of the two speeds
    wrong:
    - t: Some of the momentum was lost in the jerk
      note: 600 kg at 2 m/s have 1200, as much as our boat had before.
    - t: The boats were not really stuck to each other
      note: Line 3 says that they moved on as one.
    reply: The middle is right only for equal masses.
  - kind: line
    ask: Which line gives it away?
    right: 4
    miss: Lines 1 and 2 are the facts, and line 3 says which kind of crash it was.
    reply: No mass in it anywhere.
    isLog: true
  - kind: number
    ask: What would be right if the other boat had 1000 kg, in m/s?
    right: 1
    reply: 1200 ÷ 1200 = 1.
    slips:
    - t: 3
      note: The program would say that again.
    - t: 1.2
      note: Our own 200 kg move on as well.
  prompt: 'The mate writes: “Two boats got hooked together. The program said 3 m/s, but they moved on at 2.”'
  reference_answer: 'All the momentum, shared by all the mass: 200 × 6 ÷ 600 = 2 m/s.'
  difficulty: 4
  case_of: trouble-on-board
- key: push-off-with-a-pole
  concept: impulse-and-momentum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1.6
  tolerance: 0
  unit: m/s
  prompt: You push the resting boat off with a pole, 80 N for 5 s. The boat has 250 kg with you in it. How fast
    does it glide then, in m/s? Leave out the drag.
  reference_answer: 80 × 5 = 400 kg·m/s, and 400 ÷ 250 = 1.6 m/s.
  difficulty: 3
- key: ferry-or-speedboat
  concept: impulse-and-momentum
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: 4000 kg at 1 m/s
    correct: true
  - text: 300 kg at 10 m/s
    note: 3000 kg·m/s. It has the most energy, but the time goes with momentum.
  - text: 1200 kg at 3 m/s
    note: 3600 kg·m/s, a little less than the big one.
  prompt: Three boats come in with their motors off. Which one needs the longest pull from the same rope?
  reference_answer: 'Compare mass × speed: 4000, 3000 and 3600 kg·m/s.'
  difficulty: 3
- key: catch-the-bag
  concept: momentum-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.5
  tolerance: 0
  unit: m/s
  prompt: You sit in a resting canoe, 90 kg in all. From the shore a friend throws a 10 kg bag at 5 m/s, and you
    catch it. How fast do you drift then, in m/s?
  reference_answer: '50 kg·m/s, shared by 100 kg: 0.5 m/s.'
  difficulty: 3
- key: walk-in-the-boat
  concept: momentum-conservation
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: It slides back, and stops when you stop
    correct: true
  - text: It slides back and goes on sliding after you stop
    note: Then the total wouldn’t be 0 any more, with nobody pushing from outside.
  - text: It doesn’t move, you push only on its floor
    note: Your feet push the floor backward, and the floor belongs to the boat.
  prompt: A boat lies still, without drag. You walk from the back to the front and stop there. What does the boat
    do?
  reference_answer: The total is 0 all the time. While you go forward, the boat goes backward. When you stop, it
    stops.
  difficulty: 3
- key: two-beach-balls
  concept: bouncy-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2.5
  tolerance: 0
  unit: m/s
  prompt: Our boat drifts at 2 m/s toward a resting one. Springy bumpers make it a fully bouncy crash. Afterward
    ours still does 0.5 m/s the same way. How fast is the other one, in m/s?
  reference_answer: 'They part at 2 m/s, as they met: 0.5 + 2 = 2.5 m/s.'
  difficulty: 3
- key: equal-canoes
  concept: bouncy-collisions
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: Both turn around and have swapped speeds
    correct: true
  - text: Both turn around, each with its old speed
    note: That keeps the energy, but the total momentum would point the other way.
  - text: The slow one turns around, the fast one stops
    note: Then they’d part at less than the 4 m/s at which they met.
  prompt: Two equally heavy canoes with springy bumpers glide straight toward each other, one at 3 m/s and one at
    1 m/s. It’s fully bouncy. What happens?
  reference_answer: Equal masses swap their velocities.
  difficulty: 3
- key: joules-in-the-jerk
  concept: sticky-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 600
  tolerance: 0
  unit: J
  prompt: A 100 kg boat at 4 m/s slides onto a floating dock of 300 kg, which can move freely. They stick. How much
    kinetic energy turns into heat and shaking, in J?
  reference_answer: '400 ÷ 400 = 1 m/s. 800 J before, 200 J after: 600 J.'
  difficulty: 3
- key: which-is-hooked
  concept: sticky-collisions
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: 2 m/s and 2 m/s
    correct: true
  - text: 3 m/s and 3 m/s
    note: One speed for both, but that’s 900 kg·m/s. There were only 600.
  - text: 1 m/s and 4 m/s
    note: The momentum fits, but they part. That’s a bouncy crash.
  prompt: A 200 kg boat at 3 m/s meets a resting 100 kg boat. Which ending shows that they got hooked together?
  reference_answer: One velocity for both, and 600 kg·m/s as before.
  difficulty: 3
- key: steering-wheel
  concept: torque
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 30
  tolerance: 0
  unit: N
  prompt: To turn the ship’s wheel takes 24 N·m. The handles are 0.4 m from its center. You pull with both hands,
    equally hard, on opposite handles, both turning it the same way. How hard must each hand pull, in N?
  reference_answer: 24 ÷ 0.4 = 60 N in all, so 30 N for each hand.
  difficulty: 3
- key: oar-in-the-lock
  concept: torque
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: Pulling at a right angle to the oar
    correct: true
  - text: Pulling at a slant, toward the lock
    note: Then the line of your pull passes closer to the lock.
  - text: Pulling along the oar, away from the lock
    note: That line runs through the lock. It turns nothing.
  prompt: An oar turns in its lock. You hold it 0.5 m from the lock. Where do your 100 N turn it best?
  reference_answer: At a right angle, the whole 0.5 m counts.
  difficulty: 3
- key: lamp-on-the-mast
  concept: balanced-torques
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: N
  prompt: A beam lies across the mast, held right at its middle. A 15 N lamp hangs 2 m to the left, and a 10 N flag
    hangs 1 m to the left. How many newtons must hang 2 m to the right, so that the beam stays level?
  reference_answer: 30 + 10 = 40 N·m, and 40 ÷ 2 = 20 N.
  difficulty: 3
- key: captain-moves
  concept: balanced-torques
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: It leans a little to the left
    correct: true
  - text: It leans a little to the right
    note: 'Work out both sides again: 50 × 1 and 60 × 0.8.'
  - text: It stays straight, both moved equally
    note: The same step costs the heavier one more torque.
  prompt: 'The boat is straight: 50 kg sit 1.2 m to the left, 60 kg sit 1 m to the right. Now both move 0.2 m toward
    the middle line. What does the boat do?'
  reference_answer: 50 × 1 = 50 on the left, 60 × 0.8 = 48 on the right.
  difficulty: 3
- key: hatch
  concept: pressure
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 7500
  tolerance: 0
  unit: Pa
  prompt: A crate on deck weighs 900 N and stands on four blocks. Each block has 0.03 m². How big is the pressure
    under the blocks, in Pa?
  reference_answer: 4 × 0.03 = 0.12 m², and 900 ÷ 0.12 = 7500 Pa.
  difficulty: 3
- key: deck-shoes
  concept: pressure
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: 500 N on two thin heels, 0.0005 m² in all
    correct: true
  - text: 900 N in a pair of flat shoes, 0.04 m² in all
    note: More weight, but on 80 times the area.
  - text: 2000 N, a barrel on its 0.2 m² bottom
    note: The most weight and by far the most area.
  prompt: The deck is made of soft wood. Who leaves the deepest marks?
  reference_answer: 500 ÷ 0.0005 = 1,000,000 Pa. The others stay below 50,000 Pa.
  difficulty: 3
- key: how-deep-is-the-keel
  concept: pressure-and-depth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40
  tolerance: 0
  unit: cm
  prompt: The loaded ship sinks in a little further, and a sensor under its keel reads 4000 Pa more than before.
    By how many cm did the ship go down?
  reference_answer: With g = 10, each meter adds 10,000 Pa. 4000 ÷ 10,000 = 0.4 m, which is 40 cm.
  difficulty: 3
- key: porthole
  concept: pressure-and-depth
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: On both equally
    correct: true
  - text: On the one in the lake
    note: The far water rests on the far ground.
  - text: On the one in the canal
    note: The walls of the canal don’t squeeze still water.
  prompt: Two ships have a small round window 2 m below the water line. One is in a narrow canal, the other one
    out on a huge lake. Both have fresh water. On which window does the water press harder?
  reference_answer: Same depth, same water, same pressure.
  difficulty: 3
- key: life-ring
  concept: buoyancy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 100
  tolerance: 0
  unit: N
  prompt: You hold a swim ring of 12 liters completely under water. It has a mass of 2 kg. With how many newtons
    must you push it down? Take g = 10 m/s².
  reference_answer: '120 N up from the water, 20 N down from its weight: 100 N are missing.'
  difficulty: 3
- key: anchor-on-board
  concept: buoyancy
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: When it lies on the ground
    correct: true
  - text: When it hangs deep under water
    note: The water carries a small part. The rope still holds most of it.
  - text: When it hangs above the water
    note: There the rope holds all of it.
  prompt: You lower an iron anchor over the side on a rope. When does the rope pull least?
  reference_answer: All under water, the push up is biggest. Lying on the ground, the ground carries the rest.
  difficulty: 3
- key: barrels-under-the-dock
  concept: floating-or-sinking
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3
  tolerance: 0
  unit: barrels
  prompt: A dock of 500 kg rests on sealed barrels. Each barrel takes up 200 liters and has a mass of 20 kg. How
    many barrels does it need at least, so that it doesn’t go under?
  reference_answer: Each barrel can carry 200 − 20 = 180 kg. Two carry 360 kg, three carry 540 kg.
  difficulty: 3
- key: stone-from-the-boat
  concept: floating-or-sinking
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: It goes down
    correct: true
  - text: It goes up
    note: The stone pushes water aside now. But the boat pushed even more aside to carry it.
  - text: It stays the same
    note: That would be so for something that floats. A stone is denser than water.
  prompt: A small boat floats in a pool, with a heavy stone in it. You drop the stone into the pool. What does the
    water level in the pool do?
  reference_answer: On board, the stone makes the boat push its whole weight in water aside. On the ground, it pushes
    only its own size aside, and that’s less.
  difficulty: 3
- key: predicted-depth
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: cm
  prompt: 'You claim: “The program forgets that the boat itself weighs something.” The boat has 300 kg, the passengers
    200 kg, the flat bottom is 5 m². If you’re right, how many cm does the program show?'
  reference_answer: 'Only the passengers: 0.2 m³ over 5 m² is 0.04 m. The true depth is 10 cm. A number you can
    look for.'
  difficulty: 3
- key: slow-boat
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: synthesis
  format: choice
  options:
  - text: Cleaned, it’s just as slow
    correct: true
  - text: Cleaned, it’s faster
    note: That’s what you’d expect if you’re right.
  - text: The weeds are long and green
    note: That has nothing to do with speed.
  prompt: 'You claim: “The boat is slow because of the weeds on its bottom.” Which result speaks against you?'
  reference_answer: If a clean bottom changes nothing, the weeds aren’t the cause.
  difficulty: 3
---

## A day on the lake {#boat}
<!-- locator: Idea 1 -->
<!-- concept: momentum-conservation -->
<!-- short -->

Your engine runs a small passenger boat now. People get on, jump off, lean over and bump into things.

Eleven new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back with new numbers.

<!-- task: rope-at-the-jetty -->

<!-- task: leap-to-the-jetty -->

<!-- task: rubber-rings -->

<!-- task: hook-the-raft -->

<!-- task: where-do-you-sit -->

<!-- task: up-with-the-anchor -->

<!-- task: board-over-the-mud -->

<!-- task: plug-the-leak -->

<!-- task: chest-in-the-deep -->

<!-- task: room-for-more -->

<!-- task: trouble-on-board -->

### Unit done
You stopped a boat, hooked a raft, plugged a leak and lifted a chest from the deep.

Next puzzle: so far a push was as hard as you made it. A spring is different. The further you stretch it, the harder it pulls back. What does a thing do that hangs on one?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **Momentum** = mass × velocity, with a direction. Push × time changes it.
- **The total momentum** stays, as long as nothing from outside pushes or pulls in a way that counts.
- **Fully bouncy.** Momentum and kinetic energy are both kept, and the two part as fast as they met.
- **Sticky.** One velocity for both: all the momentum ÷ all the mass. Some kinetic energy goes into heat and bending.
- **Torque** = force × distance from the turning point, at a right angle to the force.
- **Balance.** Equal torques on both sides: nothing starts to turn.
- **Pressure** = force ÷ area. 1 Pa is 1 N on 1 m².
- **Depth.** Water adds density × g × depth, 10,000 Pa for each meter. The air’s 100,000 Pa come on top. Width doesn’t count.
- **The push up** equals the weight of the water that had to make room.
- **Floating.** A thing floats if it’s less dense than the water, and then it pushes aside as much water as it weighs.
- **Claim, evidence, fix, test.** Is the rule wrong, or a number that goes into it?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fluid Statics](https://openstax.org/books/college-physics-2e/pages/11-introduction-to-fluid-statics) in College Physics 2e by OpenStax, a free textbook with many more problems.
