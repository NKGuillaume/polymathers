---
slug: sticky-collisions
title: Sticky collisions
objectives:
- Work out how fast two things are after they stick
- Say what is kept in a sticky crash, and what gets less
- Find out how fast something was before the crash
concepts:
- sticky-collisions
exercises:
- key: moving-on-together
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 kg at 4 m/s sticks to 1 kg at rest.'
  - '4 kg·m/s shared by 2 kg: 2 m/s.'
  - 'Before: 8 J. After: 2 × 2 × 2 ÷ 2 = 4 J. So 4 J went into heat and bending.'
  parts:
  - kind: number
    ask: What is their velocity together, in m/s?
    right: 2
    reply: 10 kg·m/s shared by 5 kg.
    slips:
    - t: 5
      note: Share the momentum out over both masses.
    - t: 3.3333
      note: Share the momentum out over both masses.
    - t: 10
      note: That’s the momentum. Share it out over both masses.
    - t: 2.5
      note: The middle is right only for equal masses.
  - kind: number
    ask: How much kinetic energy went into heat and bending, in J?
    right: 15
    reply: 25 J before, 10 J after.
    slips:
    - t: 0
      note: They stuck, so some of it is gone. Compare before and after.
    - t: 10
      note: That’s what is left. How much is missing?
    - t: 25
      note: Something still moves afterward, so not all of it is gone.
  prompt: Two lumps of clay meet on ice. The first one has 2 kg and 5 m/s. The second one has 3 kg and stands still.
    They stick together. Right is plus.
  reference_answer: 'Momentum: 2 × 5 + 3 × 0 = 10 kg·m/s, shared by 5 kg: 2 m/s. Kinetic energy: 25 J before, 10
    J after, so 15 J went into heat and bending.'
  difficulty: 2
- key: moving-on-together-2
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 kg at 4 m/s sticks to 1 kg at rest.'
  - '4 kg·m/s shared by 2 kg: 2 m/s.'
  - 'Before: 8 J. After: 2 × 2 × 2 ÷ 2 = 4 J. So 4 J went into heat and bending.'
  parts:
  - kind: number
    ask: What is their velocity together, in m/s?
    right: 2
    reply: 8 kg·m/s shared by 4 kg.
    slips:
    - t: 4
      note: That’s the first one alone. Now it drags the other one along.
    - t: 2.6667
      note: Share the momentum out over both masses.
    - t: 8
      note: That’s the momentum. Share it out over both masses.
    - t: 0
      note: The middle is right only for equal masses.
  - kind: number
    ask: How much kinetic energy went into heat and bending, in J?
    right: 24
    reply: 32 J before, 8 J after.
    slips:
    - t: 0
      note: They stuck, so some of it is gone. Compare before and after.
    - t: 8
      note: That’s what is left. How much is missing?
    - t: 32
      note: Something still moves afterward, so not all of it is gone.
  prompt: Two train cars lock together. The first one has 3 kg and 4 m/s. The second one has 1 kg and −4 m/s. They
    stick together. Right is plus.
  reference_answer: 'Momentum: 3 × 4 + 1 × (−4) = 8 kg·m/s, shared by 4 kg: 2 m/s. Kinetic energy: 32 J before,
    8 J after, so 24 J went into heat and bending.'
  difficulty: 2
  case_of: moving-on-together
- key: moving-on-together-3
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 kg at 4 m/s sticks to 1 kg at rest.'
  - '4 kg·m/s shared by 2 kg: 2 m/s.'
  - 'Before: 8 J. After: 2 × 2 × 2 ÷ 2 = 4 J. So 4 J went into heat and bending.'
  parts:
  - kind: number
    ask: What is their velocity together, in m/s?
    right: 3
    reply: 30 kg·m/s shared by 10 kg.
    slips:
    - t: 5
      note: Share the momentum out over both masses.
    - t: 7.5
      note: Share the momentum out over both masses.
    - t: 30
      note: That’s the momentum. Share it out over both masses.
    - t: 2.5
      note: The middle is right only for equal masses.
  - kind: number
    ask: How much kinetic energy went into heat and bending, in J?
    right: 30
    reply: 75 J before, 45 J after.
    slips:
    - t: 0
      note: They stuck, so some of it is gone. Compare before and after.
    - t: 45
      note: That’s what is left. How much is missing?
    - t: 75
      note: Something still moves afterward, so not all of it is gone.
  prompt: Two shopping carts hook up. The first one has 6 kg and 5 m/s. The second one has 4 kg and stands still.
    They stick together. Right is plus.
  reference_answer: 'Momentum: 6 × 5 + 4 × 0 = 30 kg·m/s, shared by 10 kg: 3 m/s. Kinetic energy: 75 J before, 45
    J after, so 30 J went into heat and bending.'
  difficulty: 2
  case_of: moving-on-together
- key: back-to-the-start
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1 kg sticks to 3 kg at rest, and both go on at 2 m/s.'
  - 'Together that’s 4 × 2 = 8 kg·m/s. The first one brought it all: 8 m/s.'
  - 'Energy after: 4 × 2 × 2 ÷ 2 = 8 J.'
  parts:
  - kind: number
    ask: How fast was the first one before the crash, in m/s?
    right: 5
    reply: 10 ÷ 2 = 5.
    slips:
    - t: 1
      note: That’s the speed of both together. Before, one had all the momentum.
    - t: 10
      note: That’s the momentum. Divide by the mass of the first one.
    - t: 4
      note: That’s only the share of the second one. The first one kept some.
  - kind: number
    ask: How much kinetic energy was left right after it, in J?
    right: 5
    reply: 10 × 1 × 1 ÷ 2 = 5, out of 25 J.
    slips:
    - t: 25
      note: That’s what there was before.
    - t: 20
      note: That’s what went into heat and bending.
    - t: 10
      note: Don’t forget the half.
  prompt: A lump of clay hits a wooden block on ice. The clay has 2 kg, the block had 8 kg and stood still. Right
    after the crash, both move on together at 1 m/s.
  reference_answer: 'Together they have 10 × 1 = 10 kg·m/s. All of it came from the first one: 10 ÷ 2 = 5 m/s. Kinetic
    energy: 25 J before, 5 J after.'
  difficulty: 2
- key: back-to-the-start-2
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1 kg sticks to 3 kg at rest, and both go on at 2 m/s.'
  - 'Together that’s 4 × 2 = 8 kg·m/s. The first one brought it all: 8 m/s.'
  - 'Energy after: 4 × 2 × 2 ÷ 2 = 8 J.'
  parts:
  - kind: number
    ask: How fast was the first one before the crash, in m/s?
    right: 8
    reply: 8000 ÷ 1000 = 8.
    slips:
    - t: 2
      note: That’s the speed of both together. Before, one had all the momentum.
    - t: 8000
      note: That’s the momentum. Divide by the mass of the first one.
    - t: 6
      note: That’s only the share of the second one. The first one kept some.
  - kind: number
    ask: How much kinetic energy was left right after it, in J?
    right: 8000
    reply: 4000 × 2 × 2 ÷ 2 = 8000, out of 32000 J.
    slips:
    - t: 32000
      note: That’s what there was before.
    - t: 24000
      note: That’s what went into heat and bending.
    - t: 16000
      note: Don’t forget the half.
  prompt: A car runs into a parked truck on an icy road. The car has 1000 kg, the truck had 3000 kg and stood still.
    Right after the crash, both move on together at 2 m/s.
  reference_answer: 'Together they have 4000 × 2 = 8000 kg·m/s. All of it came from the first one: 8000 ÷ 1000 =
    8 m/s. Kinetic energy: 32000 J before, 8000 J after.'
  difficulty: 2
  case_of: back-to-the-start
- key: back-to-the-start-3
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1 kg sticks to 3 kg at rest, and both go on at 2 m/s.'
  - 'Together that’s 4 × 2 = 8 kg·m/s. The first one brought it all: 8 m/s.'
  - 'Energy after: 4 × 2 × 2 ÷ 2 = 8 J.'
  parts:
  - kind: number
    ask: How fast was the first one before the crash, in m/s?
    right: 20
    reply: 10 ÷ 0.5 = 20.
    slips:
    - t: 2
      note: That’s the speed of both together. Before, one had all the momentum.
    - t: 10
      note: That’s the momentum. Divide by the mass of the first one.
    - t: 18
      note: That’s only the share of the second one. The first one kept some.
  - kind: number
    ask: How much kinetic energy was left right after it, in J?
    right: 10
    reply: 5 × 2 × 2 ÷ 2 = 10, out of 100 J.
    slips:
    - t: 100
      note: That’s what there was before.
    - t: 90
      note: That’s what went into heat and bending.
    - t: 20
      note: Don’t forget the half.
  prompt: An arrow gets stuck in a target on wheels. The arrow has 0.5 kg, the target had 4.5 kg and stood still.
    Right after the crash, both move on together at 2 m/s.
  reference_answer: 'Together they have 5 × 2 = 10 kg·m/s. All of it came from the first one: 10 ÷ 0.5 = 20 m/s.
    Kinetic energy: 100 J before, 10 J after.'
  difficulty: 2
  case_of: back-to-the-start
- key: what-stays-what-goes
  concept: sticky-collisions
  kind: check
  dimension: application
  format: sort
  groups:
    The same:
    - The momentum, added up
    - The mass, added up
    Less than before:
    - The kinetic energy, added up
  replies:
  - piece: The momentum, added up
    note: Each pushed the other equally hard, so nothing of it is gone.
  - piece: The kinetic energy, added up
    note: The clay was squeezed and got warmer. That took energy.
  prompt: Two lumps of clay crash and stick together on smooth ice. Compare just before with just after.
  reference_answer: Momentum stays in every crash. Kinetic energy doesn’t, if they stick.
  difficulty: 2
- key: what-stays-what-goes-2
  concept: sticky-collisions
  kind: check
  dimension: application
  format: sort
  groups:
    It goes there:
    - Into heat
    - Into bent metal
    - Into the bang you hear
    It doesn’t:
    - Into extra momentum
    - Nowhere, it’s destroyed
  replies:
  - piece: Nowhere, it’s destroyed
    note: Energy only changes its form. Here most of it ends up as heat.
  - piece: Into extra momentum
    note: The momentum stays exactly as it was.
  prompt: In a sticky crash, kinetic energy gets less. Where does it go?
  reference_answer: Energy is never lost. It just isn’t motion of the whole thing any more.
  difficulty: 2
  case_of: what-stays-what-goes
- key: what-stays-what-goes-3
  concept: sticky-collisions
  kind: check
  dimension: application
  format: sort
  groups:
    Sticky:
    - An arrow stays in the target
    - Two train cars lock together
    Close to bouncy:
    - Two steel balls click and part
    - A puck comes back from a steel edge
  replies:
  - piece: Two train cars lock together
    note: They move on with one speed, so that’s sticky. Hard metal doesn’t matter.
  prompt: Sticky or bouncy?
  reference_answer: Ask whether they move on together. What they’re made of isn’t the question.
  difficulty: 2
  case_of: what-stays-what-goes
- key: sticking-and-always
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “after a sticky crash, they move at half the speed.”'
  - 1 kg at 4 m/s into 3 kg at rest gives 1 m/s. That’s a quarter, so the claim breaks.
  - Work it out with other masses before you say “always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Closer to the speed of the heavier one.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Both share the momentum, like mixing warm and cold water
    wrong:
    - t: The heavier one decides alone, and the light one just follows
      note: It counts more, but the light one counts, too.
    - t: The speeds are always cut in half
      note: Only if the other one stood still and is just as heavy.
    reply: The fast one gives some, the slow one gets some, until both are equally fast.
  prompt: '**Claim:** if a fast one hits a slow one and they stick, their speed lies in between.'
  reference_answer: 'All momentum divided by all mass: that’s an average, and the heavier one counts more.'
  difficulty: 2
- key: sticking-and-always-2
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “after a sticky crash, they move at half the speed.”'
  - 1 kg at 4 m/s into 3 kg at rest gives 1 m/s. That’s a quarter, so the claim breaks.
  - Work it out with other masses before you say “always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: If the total momentum was 0, they stand still.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which crash breaks it?
    right:
    - Two equal cars, at 9 m/s and −9 m/s
    wrong:
    - t: A car that hits a parked one on ice
      note: There they slide on together, so it fits the claim.
    - t: Two equal cars, at 9 m/s and −3 m/s
      note: The total isn’t 0, so they still move. It fits the claim.
    reply: Plus and minus cancel, so the wreck stays where it is.
  prompt: '**Claim:** after a sticky crash, the two still move.'
  reference_answer: Then all of the kinetic energy goes into heat and bending.
  difficulty: 2
  case_of: sticking-and-always
- key: sticking-and-always-3
  case_of: sticking-and-always
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “after a sticky crash, they move at half the speed.”'
  - 1 kg at 4 m/s into 3 kg at rest gives 1 m/s. That’s a quarter, so the claim breaks.
  - Work it out with other masses before you say “always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: What gets less is the kinetic energy.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers show that it’s wrong?
    right:
    - 1 kg at 6 m/s becomes 3 kg at 2 m/s
    wrong:
    - t: 1 kg at 6 m/s becomes 3 kg at 1 m/s
      note: That would be a loss. But it doesn’t happen on smooth ice.
    - t: 18 J become 6 J
      note: True, but that’s energy. The claim is about momentum.
    reply: 6 before, 6 after.
  prompt: '**Claim:** in a sticky crash, some of the momentum is lost.'
  reference_answer: They’re slower, but there’s more mass. Mass × velocity is the same.
  difficulty: 2
- key: shared-trouble
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'clay, block = 2, 4   # kg'
  - 'p = clay * 6         # kg·m/s'
  - v = p / block
  - 'print(v)             # 3.0'
  solved:
  - 'A smaller one: 1 kg at 6 m/s sticks to 2 kg. By hand: 6 ÷ 3 = 2 m/s.'
  - If the code says 3, it has divided by the 2 kg alone.
  - And if one comes from the other side, its momentum has a minus.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Which mass is moving after the crash? Which line uses less?
    reply: Line 3 leaves the clay out.
  - kind: choice
    ask: When would line 3 be right?
    right:
    - If the clay dropped dead and the block went on
    wrong:
    - t: If the block were a lot lighter than the clay
      note: Both still move on together.
    - t: If the clay were faster
      note: Then p would be bigger, but 6 kg would still share it.
    reply: Then the block alone would have all 12.
  prompt: A 2 kg lump of clay at 6 m/s sticks to a 4 kg block at rest. In the game, they slide on too fast.
  reference_answer: 'Stuck together means that both masses move: 2 + 4 = 6 kg.'
  difficulty: 2
- key: shared-trouble-2
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'p = 3 * 4 + 1 * 4   # kg·m/s'
  - mass = 3 + 1
  - v = p / mass
  - 'print(v)            # 4.0'
  solved:
  - 'A smaller one: 1 kg at 6 m/s sticks to 2 kg. By hand: 6 ÷ 3 = 2 m/s.'
  - If the code says 3, it has divided by the 2 kg alone.
  - And if one comes from the other side, its momentum has a minus.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 1
    miss: Did the crash slow anybody down? Which line doesn’t know that they come from two sides?
    reply: Line 1 lets both run the same way.
  - kind: choice
    ask: What would line 1 be right for?
    right:
    - Two robots side by side, both at 4 m/s
    wrong:
    - t: Two robots that bounce off each other
      note: The total momentum would still need the minus.
    - t: Two robots of equal mass
      note: They’d still come from two sides.
    reply: They’d never crash, and go on at 4 m/s.
  prompt: Two robots run into each other and lock together. 3 kg come at 4 m/s, 1 kg comes from the other side at
    4 m/s.
  reference_answer: 'To the left is minus: 3 × 4 + 1 × (−4) = 8.'
  difficulty: 2
  case_of: shared-trouble
- key: shared-trouble-3
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 1000       # kg, each'
  - p = mass * 9 + mass * -9
  - v = p / (2 * mass)
  - 'print(v)          # 0.0'
  solved:
  - 'A smaller one: 1 kg at 6 m/s sticks to 2 kg. By hand: 6 ÷ 3 = 2 m/s.'
  - If the code says 3, it has divided by the 2 kg alone.
  - And if one comes from the other side, its momentum has a minus.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - There was none before the crash either
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: All of the momentum turned into heat
      note: Kinetic energy did. Momentum never turns into heat.
    reply: 9000 − 9000 = 0, before and after.
  prompt: 'Two equal cars crash head-on and stand still. A tester says: “All the momentum has disappeared. Bug!”'
  reference_answer: Each car had momentum, but together they had 0. The kinetic energy, 81000 J, went into heat
    and bending.
  difficulty: 2
  case_of: shared-trouble
- key: energy-trouble
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'before = 1 * 6 * 6 / 2    # J'
  - v = (2 * before / 3) ** 0.5
  - print(round(v, 2))
  solved:
  - 'A smaller one: 1 kg at 2 m/s sticks to 1 kg. Momentum: 2 ÷ 2 = 1 m/s.'
  - With the energy, 2 J for 2 kg would be 1.41 m/s. Too fast, because some of it is heat.
  - So the speed comes from the momentum. The energy only tells you what was lost.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '3.46'
    wrong:
    - t: '2.0'
      note: 'That’s the real speed: 6 ÷ 3. Line 2 takes the energy instead.'
    - t: '12.0'
      note: There’s still the root in line 2.
    reply: √(2 × 18 ÷ 3) = √12. The real speed is 6 ÷ 3 = 2 m/s.
  - kind: choice
    ask: How many of the 18 J are left as motion?
    right:
    - 6 J, the rest is heat and bending
    wrong:
    - t: 18 J, because energy is never lost
      note: It isn’t lost, but it isn’t all motion any more.
    - t: 0 J, because the carts stuck
      note: They still roll on, together.
    reply: 3 × 2 × 2 ÷ 2 = 6. Line 2 acts as if all 18 J were still motion.
  prompt: A 1 kg cart at 6 m/s sticks to a 2 kg cart at rest. Read the code before you run it. “** 0.5” is the root.
  reference_answer: In a sticky crash, start from the momentum. The kinetic energy is less afterward.
  difficulty: 2
- key: energy-trouble-2
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'sled, bag = 9, 3   # kg'
  - 'fast, slow = 4, 0  # m/s'
  - v = (fast + slow) / 2
  - print(v)
  solved:
  - 'A smaller one: 1 kg at 2 m/s sticks to 1 kg. Momentum: 2 ÷ 2 = 1 m/s.'
  - With the energy, 2 J for 2 kg would be 1.41 m/s. Too fast, because some of it is heat.
  - So the speed comes from the momentum. The energy only tells you what was lost.
  parts:
  - kind: number
    ask: What does it print?
    right: 2
    slips:
    - t: 3
      note: 'That’s the real speed: 36 ÷ 12. Are the masses used in line 3?'
    - t: 4
      note: Line 3 divides by 2.
    reply: (4 + 0) ÷ 2 = 2. The real speed is 9 × 4 ÷ 12 = 3 m/s.
  - kind: choice
    ask: When is the middle right?
    right:
    - If both have the same mass
    wrong:
    - t: If the second one stands still
      note: It does here, and the middle is wrong.
    - t: If they don’t stick
      note: Then they don’t even share one speed.
    reply: The heavier one counts for more.
  prompt: A 9 kg sled at 4 m/s picks up a 3 kg bag that stood still. Read the code before you run it.
  reference_answer: 'The heavy sled counts 3 times as much: (9 × 4 + 3 × 0) ÷ 12 = 3 m/s.'
  difficulty: 2
  case_of: energy-trouble
- key: energy-trouble-3
  concept: sticky-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 1 * 8 / (1 + 3)   # m/s'
  - before = 1 * 8 * 8 / 2
  - after = 4 * v * v / 2
  - print(before, after)
  solved:
  - 'A smaller one: 1 kg at 2 m/s sticks to 1 kg. Momentum: 2 ÷ 2 = 1 m/s.'
  - With the energy, 2 J for 2 kg would be 1.41 m/s. Too fast, because some of it is heat.
  - So the speed comes from the momentum. The energy only tells you what was lost.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 32.0 8.0
    wrong:
    - t: 32.0 32.0
      note: After the hit, v is only 2 m/s.
    - t: 32.0 128.0
      note: v is 1 × 8 ÷ 4, not 8.
    reply: 'Before: 1 × 8 × 8 ÷ 2 = 32. After: 4 × 2 × 2 ÷ 2 = 8.'
  - kind: choice
    ask: 'A tester says: “Energy can’t just vanish!” What do you answer?'
    right:
    - 24 J are heat and torn fibers now
    wrong:
    - t: You’re right, it should say 32.0 twice
      note: Then the arrow couldn’t have got stuck.
    - t: The target had 24 J before
      note: It stood still, so it had none.
    reply: 'Kinetic energy may get less in a sticky crash. The momentum may not: 8 before, 8 after.'
  prompt: A 1 kg arrow at 8 m/s gets stuck in a 3 kg target on wheels. Read the code before you run it.
  reference_answer: 8 kg·m/s before and after. The energy is still there as well, in another form.
  difficulty: 2
  case_of: energy-trouble
- key: stick-recall-a
  concept: sticky-collisions
  kind: end_check
  stage: recall
  dimension: application
  prompt: A 1 kg cart at 4 m/s hits a 1 kg cart at rest, and they stick.
  reference_answer: 4 ÷ 2 kg = 2 m/s, and 2 × 2 × 2 ÷ 2 = 4 J.
  difficulty: 1
  format: blanks
  text: They roll on at {{2 m/s}}. The total momentum is {{still 4}} kg·m/s. Of the 8 J, only {{4 J}} are left as
    motion.
  decoys:
  - 4 m/s
  - now 2
  - 8 J
- key: stick-recall-b
  concept: sticky-collisions
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: m/s
  prompt: A 3 kg lump of clay at 8 m/s sticks to a 5 kg lump at rest. How fast are they together, in m/s?
  reference_answer: '24 kg·m/s shared by 8 kg: 3 m/s.'
  difficulty: 1
- key: stick-recall-c
  concept: sticky-collisions
  kind: end_check
  stage: recall
  dimension: application
  prompt: Two equal lumps of clay hit head-on, both at 5 m/s, and then lie still. Together they had 50 J.
  reference_answer: Left and right cancel in the momentum, but not in the energy.
  difficulty: 1
  format: blanks
  text: Now they have {{0 J}} of kinetic energy. The 50 J went into {{heat and bending}}. Their total momentum was
    {{0}} before the crash, too.
  decoys:
  - 50 J
  - extra momentum
  - twice as big
- key: stick-apply-a
  concept: sticky-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1
  tolerance: 0
  unit: m/s
  prompt: A 4 kg cart at 3 m/s and a 2 kg cart at −3 m/s run into each other and lock. What is their velocity, in
    m/s?
  reference_answer: '12 − 6 = 6 kg·m/s, shared by 6 kg: 1 m/s.'
  difficulty: 2
- key: stick-apply-b
  concept: sticky-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40
  tolerance: 0
  unit: J
  prompt: A 1 kg ball at 10 m/s gets stuck in a 4 kg box of sand at rest. How much kinetic energy turns into other
    forms, in J?
  reference_answer: 'Together 10 ÷ 5 = 2 m/s. 50 J before, 5 × 2 × 2 ÷ 2 = 10 J after: 40 J.'
  difficulty: 3
- key: stick-distinguish-a
  concept: sticky-collisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Sticky:
    - 2 and 2 m/s
    In between:
    - 1.5 and 3 m/s
    Fully bouncy:
    - 1 and 4 m/s
  replies:
  - piece: 1.5 and 3 m/s
    note: They part, so it isn’t sticky. But they part at 1.5 m/s, and they met at 3.
  prompt: 'A 2 kg cart at 3 m/s hits a 1 kg cart at rest. Sort the endings: first cart and second cart.'
  reference_answer: All of them have 6 kg·m/s. The energy was 9 J.
  difficulty: 3
- key: stick-distinguish-b
  concept: sticky-collisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Momentum is enough:
    - Two lumps stick. How fast are they?
    - A bag lands on a cart. How fast is it now?
    You need energy, too:
    - Two steel balls bounce. How fast is each?
    - Two lumps stick. How much heat is made?
  replies:
  - piece: Two steel balls bounce. How fast is each?
    note: Two unknown speeds need two rules.
  prompt: You want to work something out. Is the momentum enough, or do you need kinetic energy as well?
  reference_answer: If they stick, there’s only one unknown speed. If they part, there are two.
  difficulty: 3
- key: stick-transfer-a
  concept: sticky-collisions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, folding metal takes up energy
    correct: true
  - text: Yes, a hard front keeps the energy outside the car
    note: The car’s own energy is what has to go. With a hard front, the stop is shorter and harsher.
  - text: No, a folded car has less momentum to lose
    note: The momentum that has to go is the same with both fronts.
  prompt: The front of a car is built to fold up in a crash. Isn’t a hard front safer?
  reference_answer: Folding takes up kinetic energy and makes the stop last longer. Both are good for the people
    inside.
  difficulty: 3
- key: stick-transfer-b
  concept: sticky-collisions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It gets slower
    correct: true
  - text: It stays the same
    note: The water has to be brought up to speed, and the wagon does that.
  - text: It gets faster, because it’s heavier
    note: More mass with the same momentum means less speed.
  prompt: An open wagon rolls along smooth rails without a motor. Rain falls straight down and collects in it. What
    happens to its speed?
  reference_answer: The rain brings no sideways momentum. The same momentum is shared by more and more mass.
  difficulty: 3
- key: stick-connect-a
  concept: sticky-collisions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'before = 1 * 6 * 6 / 2   # J'
  - 'v = 1 * 6 / 3   # both, 3 kg'
  - after = 1 * v * v / 2
  - print(before - after)
  wrong: 2
  fix: after = 3 * v * v / 2
  decoys:
  - after = 2 * v * v / 2
  - after = 3 * v / 2
  replies:
  - piece: after = 2 * v * v / 2
    note: Both carts move, not only the second one.
  prompt: A 1 kg cart at 6 m/s sticks to a 2 kg cart at rest. How much heat and bending? It should be 12 J. Fix
    the wrong line.
  reference_answer: 'After the crash, 3 kg move: 3 × 2 × 2 ÷ 2 = 6 J. 18 − 6 = 12 J.'
  difficulty: 3
---

## Crash and stick {#stick}
<!-- locator: Idea 1 -->
<!-- concept: sticky-collisions -->
<!-- short -->

This time the carts have wet clay on their front. They hit, and they stay together.

<!-- figure: 1 -->

### One speed for both
Back to the two carts.

<!-- figure: 2 -->

### Make the other cart heavier
The first cart always has 1 kg and 6 m/s.

<!-- figure: 3 -->

<!-- task: moving-on-together -->

<!-- task: what-stays-what-goes -->

<!-- task: back-to-the-start -->

## Where did the energy go? {#energy}
<!-- locator: Idea 2 -->
<!-- concept: sticky-collisions -->
<!-- short -->

### Too fast after the crash
A teammate works out the speed of the same two carts.

<!-- figure: 4 -->

<!-- task: sticking-and-always -->

### Two seconds later

<!-- figure: 5 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: sticky-collisions -->
<!-- short -->

<!-- task: shared-trouble -->

<!-- task: energy-trouble -->

### Tell a friend
When things stick, all the momentum is still there, shared by more mass. Some of the kinetic energy isn’t motion any more. It went into heat, bending and noise.

Next puzzle: a bolt won’t move. You don’t push harder, you take a longer wrench. Why does that help?

## Momentum stays, kinetic energy doesn’t {#full-stick}
<!-- locator: Full text -->

When two things crash and stick, they have one velocity afterward. To find it, you need only one rule: the total momentum is kept.

**velocity = all the momentum ÷ all the mass**

A 1 kg cart at 6 m/s sticks to a 2 kg cart at rest. The momentum is 6 kg·m/s, and now 3 kg share it: 2 m/s.

They’re slower, but nothing of the momentum is lost. 1 × 6 and 3 × 2 are the same. What did get less is the **kinetic energy**: 18 J before, 6 J after. The other 12 J squeezed the clay, made a noise and warmed things up. Energy is never destroyed, but this part isn’t motion of the carts any more.

Books call this a perfectly inelastic collision. Of all endings with the right momentum, it’s the one with the least kinetic energy left.

## Backward in time {#full-back}
<!-- locator: Full text -->

The rule also works backward. If you know how fast a wreck moved right after a crash, you can find out how fast the car was before. A 1000 kg car slides on with a 3000 kg truck at 2 m/s. Together that’s 8000 kg·m/s, and the truck stood still. So the car had 8 m/s.

Don’t try that with energy. Too much of it went into bent metal, and you can’t see how much.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Compare **just before** with **just after**. Once the wreck slides over the road, the road rubs against it, from outside. After a few seconds it stands still, and its momentum has gone into the Earth.

Most real crashes lie between fully bouncy and sticky. The things part, but more slowly than they met. Then you need to know one of the two speeds before you can work out the other.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Inelastic Collisions in One Dimension](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension) in College Physics 2e by OpenStax, a free textbook.
- [Collision Lab](https://phet.colorado.edu/en/simulations/collision-lab) by PhET. Set the slider to “inelastic” and watch the kinetic energy.
