---
slug: bouncy-collisions
title: Bouncy collisions
objectives:
- Check whether a crash was fully bouncy
- Find the ending of a bouncy crash from the gap between two things
- Say why momentum alone doesn’t settle it
concepts:
- bouncy-collisions
exercises:
- key: was-it-bouncy
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 kg at 2 m/s hits 2 kg at rest. Then they have 0 and 2 m/s.'
  - 'Before: 2 × 2 × 2 ÷ 2 = 4 J. After: 0 + 4 = 4 J.'
  - Nothing is missing, so it was fully bouncy.
  parts:
  - kind: number
    ask: How much kinetic energy is there before the hit, in J?
    right: 36
    reply: 2 × 6 × 6 ÷ 2 = 36.
    slips:
    - t: 72
      note: Don’t forget the half.
    - t: 12
      note: That’s the momentum. The energy takes the speed twice, and half of it all.
  - kind: number
    ask: And after the hit, both together, in J?
    right: 36
    reply: 4 + 32 = 36.
    slips:
    - t: 32
      note: That’s the second one only.
    - t: 28
      note: Kinetic energy has no direction, so it’s never minus.
    - t: 72
      note: Don’t forget the half.
  - kind: choice
    ask: Was the crash fully bouncy?
    right:
    - Yes, fully
    wrong:
    - t: No, only partly
      note: Compare the two energies.
    reply: Before and after are equal.
    inOrder:
    - Yes, fully
    - No, only partly
  prompt: Two steel balls meet. The first one has 2 kg and 6 m/s. It hits the second one, 4 kg, at rest. Afterward
    they have −2 and 4 m/s.
  reference_answer: 'Kinetic energy is half of mass × speed × speed. Before: 36 J. After: 4 + 32 = 36 J. Nothing
    is missing, so it was fully bouncy.'
  difficulty: 2
- key: was-it-bouncy-2
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 kg at 2 m/s hits 2 kg at rest. Then they have 0 and 2 m/s.'
  - 'Before: 2 × 2 × 2 ÷ 2 = 4 J. After: 0 + 4 = 4 J.'
  - Nothing is missing, so it was fully bouncy.
  parts:
  - kind: number
    ask: How much kinetic energy is there before the hit, in J?
    right: 16
    reply: 2 × 4 × 4 ÷ 2 = 16.
    slips:
    - t: 32
      note: Don’t forget the half.
    - t: 8
      note: That’s the momentum. The energy takes the speed twice, and half of it all.
  - kind: number
    ask: And after the hit, both together, in J?
    right: 10
    reply: 1 + 9 = 10.
    slips:
    - t: 9
      note: That’s the second one only.
    - t: 8
      note: Kinetic energy has no direction, so it’s never minus.
    - t: 20
      note: Don’t forget the half.
  - kind: choice
    ask: Was the crash fully bouncy?
    right:
    - No, only partly
    wrong:
    - t: Yes, fully
      note: Compare the two energies.
    reply: 6 J are missing.
    inOrder:
    - Yes, fully
    - No, only partly
  prompt: Two wooden blocks meet on ice. The first one has 2 kg and 4 m/s. It hits the second one, 2 kg, at rest.
    Afterward they have 1 and 3 m/s.
  reference_answer: 'Kinetic energy is half of mass × speed × speed. Before: 16 J. After: 1 + 9 = 10 J. 6 J are
    missing, so it was only partly bouncy.'
  difficulty: 2
  case_of: was-it-bouncy
- key: was-it-bouncy-3
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 kg at 2 m/s hits 2 kg at rest. Then they have 0 and 2 m/s.'
  - 'Before: 2 × 2 × 2 ÷ 2 = 4 J. After: 0 + 4 = 4 J.'
  - Nothing is missing, so it was fully bouncy.
  parts:
  - kind: number
    ask: How much kinetic energy is there before the hit, in J?
    right: 24
    reply: 3 × 4 × 4 ÷ 2 = 24.
    slips:
    - t: 48
      note: Don’t forget the half.
    - t: 12
      note: That’s the momentum. The energy takes the speed twice, and half of it all.
  - kind: number
    ask: And after the hit, both together, in J?
    right: 24
    reply: 6 + 18 = 24.
    slips:
    - t: 18
      note: That’s the second one only.
    - t: 12
      note: Kinetic energy has no direction, so it’s never minus.
    - t: 48
      note: Don’t forget the half.
  - kind: choice
    ask: Was the crash fully bouncy?
    right:
    - Yes, fully
    wrong:
    - t: No, only partly
      note: Compare the two energies.
    reply: Before and after are equal.
    inOrder:
    - Yes, fully
    - No, only partly
  prompt: Two carts with springs meet. The first one has 3 kg and 4 m/s. It hits the second one, 1 kg, at rest.
    Afterward they have 2 and 6 m/s.
  reference_answer: 'Kinetic energy is half of mass × speed × speed. Before: 24 J. After: 6 + 18 = 24 J. Nothing
    is missing, so it was fully bouncy.'
  difficulty: 2
  case_of: was-it-bouncy
- key: how-fast-apart
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: they come together at 5 m/s, and the first one goes on at 1 m/s.'
  - Fully bouncy, so the gap grows by 5 m in each second.
  - 'The second one has to be 5 faster: 1 + 5 = 6 m/s.'
  parts:
  - kind: number
    ask: How fast does the gap between them grow afterward, in m/s?
    right: 6
    reply: 'As fast as it shrank before: 6 m/s.'
    slips:
    - t: 0
      note: Then they would stick together.
    - t: 3
      note: That’s only the first one. The second one moves as well.
  - kind: number
    ask: So what velocity does the second one have, in m/s?
    right: 9
    reply: 3 + 6 = 9.
    slips:
    - t: 6
      note: The gap grows at that speed. But the first one moves, too.
    - t: 3
      note: Count on from the velocity of the first one, with its sign.
  prompt: A cart of 3 kg rolls at 6 m/s into one of 1 kg at rest. It’s a fully bouncy crash. Afterward the first
    one has 3 m/s. Right is plus.
  reference_answer: 'They came together at 6 m/s, so they part at 6 m/s: 3 + 6 = 9 m/s. Check: 3 × 3 + 1 × 9 = 18,
    the momentum from before.'
  difficulty: 2
- key: how-fast-apart-2
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: they come together at 5 m/s, and the first one goes on at 1 m/s.'
  - Fully bouncy, so the gap grows by 5 m in each second.
  - 'The second one has to be 5 faster: 1 + 5 = 6 m/s.'
  parts:
  - kind: number
    ask: How fast does the gap between them grow afterward, in m/s?
    right: 8
    reply: 'As fast as it shrank before: 8 m/s.'
    slips:
    - t: 0
      note: Then they would stick together.
    - t: 4
      note: That’s only the first one. The second one moves as well.
  - kind: number
    ask: So what velocity does the second one have, in m/s?
    right: 4
    reply: −4 + 8 = 4.
    slips:
    - t: 8
      note: The gap grows at that speed. But the first one moves, too.
    - t: 12
      note: Count on from the velocity of the first one, with its sign.
  prompt: A puck of 1 kg rolls at 8 m/s into one of 3 kg at rest. It’s a fully bouncy crash. Afterward the first
    one has −4 m/s. Right is plus.
  reference_answer: 'They came together at 8 m/s, so they part at 8 m/s: (−4) + 8 = 4 m/s. Check: 1 × (−4) + 3 ×
    4 = 8, the momentum from before.'
  difficulty: 2
  case_of: how-fast-apart
- key: how-fast-apart-3
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: they come together at 5 m/s, and the first one goes on at 1 m/s.'
  - Fully bouncy, so the gap grows by 5 m in each second.
  - 'The second one has to be 5 faster: 1 + 5 = 6 m/s.'
  parts:
  - kind: number
    ask: How fast does the gap between them grow afterward, in m/s?
    right: 3
    reply: 'As fast as it shrank before: 3 m/s.'
    slips:
    - t: 0
      note: Then they would stick together.
    - t: 1
      note: That’s only the first one. The second one moves as well.
  - kind: number
    ask: So what velocity does the second one have, in m/s?
    right: 2
    reply: −1 + 3 = 2.
    slips:
    - t: 3
      note: The gap grows at that speed. But the first one moves, too.
    - t: 4
      note: Count on from the velocity of the first one, with its sign.
  prompt: A ball of 2 kg rolls at 3 m/s into one of 4 kg at rest. It’s a fully bouncy crash. Afterward the first
    one has −1 m/s. Right is plus.
  reference_answer: 'They came together at 3 m/s, so they part at 3 m/s: (−1) + 3 = 2 m/s. Check: 2 × (−1) + 4 ×
    2 = 6, the momentum from before.'
  difficulty: 2
  case_of: how-fast-apart
- key: on-stop-or-back
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: sort
  groups:
    It rolls on:
    - 9 kg into 1 kg
    - 3 kg into 2 kg
    It stops:
    - 2 kg into 2 kg
    It comes back:
    - 1 kg into 9 kg
    - 2 kg into 3 kg
  replies:
  - piece: 3 kg into 2 kg
    note: It’s the heavier one, so it still has some speed left.
  - piece: 2 kg into 2 kg
    note: 'Equal masses swap: the first one stops, the second one goes.'
  prompt: One ball rolls straight into a second one at rest. The crash is fully bouncy. What does the first ball
    do?
  reference_answer: 'Heavier than the other: it goes on. Lighter: it comes back. Just as heavy: it stops.'
  difficulty: 2
- key: on-stop-or-back-2
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: sort
  groups:
    Fully bouncy:
    - 0 and 6 m/s
    Partly bouncy:
    - 1 and 5 m/s
    - 2 and 4 m/s
    Can’t happen:
    - −1 and 7 m/s
    - 0 and 5 m/s
  replies:
  - piece: −1 and 7 m/s
    note: The momentum is right, 6. But 25 J can’t come out of 18 J.
  - piece: 0 and 5 m/s
    note: Only 5 kg·m/s are left of 6. Where should the rest be?
  - piece: 1 and 5 m/s
    note: The momentum is 6. The energy is 13 J of 18 J.
  prompt: A 1 kg puck moves at 6 m/s into another 1 kg puck at rest. Check each ending, first puck and second puck.
  reference_answer: 'First check the momentum: it must be 6. Then the energy: 18 J if it was fully bouncy, less
    if it wasn’t, never more.'
  difficulty: 2
  case_of: on-stop-or-back
- key: on-stop-or-back-3
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: sort
  groups:
    The same:
    - The momentum, added up
    - The kinetic energy, added up
    Not the same:
    - The velocity of each puck
    - The momentum of each puck
  replies:
  - piece: The momentum of each puck
    note: One gives, the other one takes. Only the sum stays.
  - piece: The kinetic energy, added up
    note: That’s what “fully bouncy” means.
  prompt: A fully bouncy crash on smooth ice. What is the same before and after?
  reference_answer: Only totals are kept. Each single puck changes.
  difficulty: 2
  case_of: on-stop-or-back
- key: bouncing-and-always
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if the energy is kept, both go on as before.”'
  - '1 kg at 3 m/s into 1 kg at rest, then 0 and 3 m/s: the energy is the same, but not each puck’s own.'
  - 'Work out both sums, before and after: momentum, and then energy.'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever the masses are.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - With less speed apart, some kinetic energy would be missing
    wrong:
    - t: Each one keeps the speed that it had before the crash began
      note: Each one changes its speed. Only the gap behaves like this.
    - t: Bouncy things are always light
      note: It works for heavy steel balls, too.
    reply: Momentum and kinetic energy together leave just this one ending.
  prompt: '**Claim:** in a fully bouncy crash, they part as fast as they came together.'
  reference_answer: The gap shrinks at 4 m/s before, and grows at 4 m/s after.
  difficulty: 2
- key: bouncing-and-always-2
  case_of: bouncing-and-always
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if the energy is kept, both go on as before.”'
  - '1 kg at 3 m/s into 1 kg at rest, then 0 and 3 m/s: the energy is the same, but not each puck’s own.'
  - 'Work out both sums, before and after: momentum, and then energy.'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Momentum is kept in every crash. Kinetic energy isn’t.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which crash breaks it?
    right:
    - 1 kg at 4 m/s into 1 kg, then both at 2 m/s
    wrong:
    - t: 1 kg at 4 m/s into 1 kg, then 0 and 4 m/s
      note: There both are kept, so it fits the claim.
    - t: 1 kg at 4 m/s into 1 kg, then 0 and 3 m/s
      note: There the momentum isn’t kept, so it can’t happen.
    reply: 4 before, 4 after. But 8 J have become 4 J.
  prompt: '**Claim:** if the momentum is kept in a crash, the kinetic energy is kept as well.'
  reference_answer: Two different sums, two different rules.
  difficulty: 2
- key: bouncing-and-always-3
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if the energy is kept, both go on as before.”'
  - '1 kg at 3 m/s into 1 kg at rest, then 0 and 3 m/s: the energy is the same, but not each puck’s own.'
  - 'Work out both sums, before and after: momentum, and then energy.'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Only the sum is kept.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which crash breaks it?
    right:
    - A ball stops, and an equal one rolls off
    wrong:
    - t: A ball comes back from a wall just as fast
      note: There the ball does keep it, so this fits the claim.
    - t: Two balls that pass each other and never touch
      note: That’s no crash at all.
    reply: The first ball had all of it. Now the second one has it.
  prompt: '**Claim:** in a fully bouncy crash, each one keeps its own kinetic energy.'
  reference_answer: Kinetic energy is passed on from one to the other.
  difficulty: 2
  case_of: bouncing-and-always
- key: bounce-trouble
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'a, b = 5, -3   # m/s'
  - a, b = -a, -b
  - 'print(a, b)    # -5 3'
  solved:
  - 'A smaller one: equal balls at 2 and −1 m/s. Momentum per kilogram: 2 − 1 = 1.'
  - An ending of −2 and 1 has the same energy, but its sum is −1. So it can’t be.
  - An ending of −1 and 2 fits both sums. Check any code with both.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Add up the two velocities before and after. They have equal masses.
    reply: Line 2 turns both around. The total goes from 2 to −2.
  - kind: choice
    ask: Why wasn’t it enough to check the energy?
    right:
    - A square hides the minus sign
    wrong:
    - t: The energy was worked out wrongly
      note: 25 + 9 is right before and after.
    - t: The balls have no energy left
      note: They have just as much as before.
    reply: 'Check both: the energy and the momentum.'
  prompt: Two equal balls roll toward each other, at 5 and −3 m/s. The game keeps the energy, and still the ending
    looks wrong.
  reference_answer: With equal masses, a fully bouncy crash swaps the two velocities.
  difficulty: 2
- key: bounce-trouble-2
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'm, v = 2, -3   # kg, m/s'
  - speed_squared = v * abs(v)
  - energy = m * speed_squared / 2
  - 'print(energy)  # -9.0'
  solved:
  - 'A smaller one: equal balls at 2 and −1 m/s. Momentum per kilogram: 2 − 1 = 1.'
  - An ending of −2 and 1 has the same energy, but its sum is −1. So it can’t be.
  - An ending of −1 and 2 fits both sums. Check any code with both.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Can a moving ball have less energy than a resting one? Where does the minus come in?
    reply: Line 2 carries the minus along.
  - kind: choice
    ask: What about the momentum of this ball?
    right:
    - It’s −6 kg·m/s, and there the minus belongs
    wrong:
    - t: It’s 6 kg·m/s, never below 0
      note: Momentum has a direction. To the left is minus.
    - t: It’s 0, because the ball has turned around
      note: It moves, so it has momentum.
    reply: Momentum has a direction, kinetic energy doesn’t.
  prompt: A 2 kg ball comes back from a wall at −3 m/s. The game shows a kinetic energy below 0.
  reference_answer: Speed × speed is never minus, whichever way the ball goes.
  difficulty: 2
  case_of: bounce-trouble
- key: bounce-trouble-3
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'before = 1 * 4       # kg·m/s'
  - 'light = 1 * -2       # afterward'
  - 'heavy = 3 * 2        # afterward'
  - 'print(light + heavy)   # 4'
  solved:
  - 'A smaller one: equal balls at 2 and −1 m/s. Momentum per kilogram: 2 − 1 = 1.'
  - An ending of −2 and 1 has the same energy, but its sum is −1. So it can’t be.
  - An ending of −1 and 2 fits both sums. Check any code with both.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The light cart has −2, so the sum is still 4
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Bouncy crashes make a bit of new momentum
      note: No crash does. The total stays 4.
    reply: To turn the light cart around, the heavy one had to take more than 4.
  prompt: 'A 1 kg cart hits a 3 kg cart at 4 m/s and comes back. A tester says: “The heavy one has 6 now, and there
    were only 4. Bug!”'
  reference_answer: '6 − 2 = 4. And the energy fits: 2 + 6 = 8 J, as before.'
  difficulty: 2
  case_of: bounce-trouble
- key: gap-trouble
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'gap = 4 - 0   # m/s, before'
  - 'v_a = -2      # afterward'
  - v_b = gap
  - print(v_b)
  solved:
  - 'A smaller one: together at 3 m/s, and then the first one has −1 m/s.'
  - 'The second one is 3 faster than that: −1 + 3 = 2 m/s.'
  - 'For the energy, the speed has to stand there twice: 2 × 2, not 2.'
  parts:
  - kind: number
    ask: What does it print?
    right: 4
    slips:
    - t: 2
      note: That’s the real velocity. Is v_a used in line 3?
    - t: 6
      note: Line 3 just takes the gap.
    reply: It prints the gap, 4. But the first cart moves at −2, so the second one has −2 + 4 = 2 m/s.
  - kind: choice
    ask: How heavy is the second cart, if the first one has 1 kg?
    right:
    - 3 kg, because 4 = −2 + 3 × 2
    wrong:
    - t: 1 kg, just like the first one
      note: Then the first one would have stopped.
    - t: 2 kg, because 4 is twice as much as 2
      note: Count the −2 of the first cart, too.
    reply: The gap gives the speed, and the momentum gives the mass.
  prompt: A cart rolls at 4 m/s into a heavier one at rest, fully bouncy. It comes back at −2 m/s. Read the code
    before you run it.
  reference_answer: “Part as fast as they met” is about the gap, not about one cart.
  difficulty: 2
- key: gap-trouble-2
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'light = 2 * 1 * 1 / 2   # at -1'
  - 'heavy = 4 * 2 / 2       # at 2'
  - after = light + heavy
  - print(after)
  solved:
  - 'A smaller one: together at 3 m/s, and then the first one has −1 m/s.'
  - 'The second one is 3 faster than that: −1 + 3 = 2 m/s.'
  - 'For the energy, the speed has to stand there twice: 2 × 2, not 2.'
  parts:
  - kind: number
    ask: What does it print?
    right: 5
    slips:
    - t: 9
      note: That’s the real energy. How often does the 2 m/s count in line 2?
    - t: 4
      note: That’s the heavy one alone.
    reply: 1 + 4 = 5. The real energy is 1 + 4 × 2 × 2 ÷ 2 = 9 J.
  - kind: choice
    ask: Was this crash fully bouncy?
    right:
    - Yes, 9 J before and 9 J after
    wrong:
    - t: No, the light ball got slower
      note: It gave energy to the heavy one.
    - t: No, the heavy ball is slower than 3 m/s
      note: It’s the sum that counts, not each speed.
    reply: 2 × 3 × 3 ÷ 2 = 9 J before, and 1 + 8 = 9 J after.
  prompt: A 2 kg ball at 3 m/s hits a 4 kg ball. Afterward they have −1 and 2 m/s. Read the code before you run
    it.
  reference_answer: Half of mass × speed × speed, for each ball, then add.
  difficulty: 2
  case_of: gap-trouble
- key: gap-trouble-3
  concept: bouncy-collisions
  kind: check
  dimension: application
  format: steps
  code:
  - 'before = 1 * 5 * 5 / 2   # J'
  - after = 0 + 1 * 5 * 5 / 2
  - print(after == before)
  solved:
  - 'A smaller one: together at 3 m/s, and then the first one has −1 m/s.'
  - 'The second one is 3 faster than that: −1 + 3 = 2 m/s.'
  - 'For the energy, the speed has to stand there twice: 2 × 2, not 2.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'True'
    wrong:
    - t: 'False'
      note: 'Work out both lines: 12.5 and 12.5.'
    reply: 12.5 J before, and 0 + 12.5 J after.
  - kind: choice
    ask: 'A tester says: “Fully bouncy? This one didn’t bounce at all!” What do you answer?'
    right:
    - The second ball has it all now
    wrong:
    - t: You’re right, its energy is heat now
      note: Line 2 finds it in the second ball.
    - t: You’re right, it has to come back
      note: Only a lighter ball comes back.
    reply: Bouncy doesn’t mean “it comes back”. It means that no kinetic energy is missing.
  prompt: A ball at 5 m/s hits an equal one at rest and stops dead. Read the code before you run it.
  reference_answer: Equal masses swap velocities. Nothing is lost, so it was fully bouncy.
  difficulty: 2
  case_of: gap-trouble
- key: bounce-recall-a
  concept: bouncy-collisions
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'A puck at 5 m/s hits an equal one at rest. Log A says: then 0 and 5 m/s. Log B says: then 2.5 and 2.5
    m/s.'
  reference_answer: 5 × 5 = 25, but 2.5 × 2.5 twice is only 12.5.
  difficulty: 1
  format: blanks
  text: Both logs keep the total {{momentum}}. Only log {{A}} keeps the total {{kinetic energy}} as well, so only
    that crash was fully bouncy.
  decoys:
  - B
  - velocity of each puck
- key: bounce-recall-b
  concept: bouncy-collisions
  kind: end_check
  stage: recall
  dimension: application
  prompt: A ball at 7 m/s catches up with one at 3 m/s and hits it, fully bouncy.
  reference_answer: 7 − 3 = 4. Fully bouncy means they part as fast as they came together.
  difficulty: 1
  format: blanks
  text: Before the hit, the gap shrinks by {{4 m}} in each second. Afterward it {{grows}} by {{just as much}}.
  decoys:
  - 10 m
  - half as much
  - stays
- key: bounce-recall-c
  concept: bouncy-collisions
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 7
  tolerance: 0
  unit: m/s
  prompt: A puck at 7 m/s hits an equal puck at rest, head-on and fully bouncy. How fast is the second puck afterward,
    in m/s?
  reference_answer: 'Equal masses swap their velocities: 7 m/s. The first one stops.'
  difficulty: 1
- key: bounce-apply-a
  concept: bouncy-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: m/s
  prompt: A 2 kg ball at 3 m/s rolls into a 1 kg ball at rest, fully bouncy. It rolls on at 1 m/s. How fast is the
    light ball, in m/s?
  reference_answer: 'They part at 3 m/s: 1 + 3 = 4 m/s. Check: 2 × 1 + 1 × 4 = 6, as before.'
  difficulty: 2
- key: bounce-apply-b
  concept: bouncy-collisions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 32
  tolerance: 0
  unit: J
  prompt: A 4 kg cart at 5 m/s hits a resting one, fully bouncy. Afterward the 4 kg cart still has 18 J. How much
    kinetic energy has the other one, in J?
  reference_answer: 'Before: 4 × 25 ÷ 2 = 50 J. 50 − 18 = 32 J.'
  difficulty: 3
- key: bounce-distinguish-a
  concept: bouncy-collisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Fully bouncy:
    - −2 and 2 m/s
    Not fully bouncy:
    - 1 and 1 m/s
    - −0.5 and 1.5 m/s
    Can’t happen:
    - −5 and 3 m/s
  replies:
  - piece: −5 and 3 m/s
    note: The momentum fits, but 26 J can’t come out of 8 J.
  - piece: −0.5 and 1.5 m/s
    note: They part at 2 m/s, and they met at 4.
  prompt: 'A 1 kg cart at 4 m/s hits a 3 kg cart at rest. Sort the endings: light cart and heavy cart.'
  reference_answer: The momentum must be 4. Then compare the kinetic energy with 8 J.
  difficulty: 3
- key: bounce-distinguish-b
  concept: bouncy-collisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    In every crash:
    - The total momentum
    Only in a fully bouncy one:
    - The total kinetic energy
    In none:
    - The velocity of each thing
  replies:
  - piece: The velocity of each thing
    note: If nothing changed its velocity, nothing was hit.
  prompt: Two things crash on smooth ice. When is each of these kept?
  reference_answer: Total momentum always, total kinetic energy only if it’s fully bouncy.
  difficulty: 3
- key: bounce-transfer-a
  concept: bouncy-collisions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It would have too much kinetic energy
    correct: true
  - text: It would have too much momentum
    note: One ball at twice the speed has just as much as two balls.
  - text: The string of a single ball would be too weak for it
    note: Steel balls hang from strong enough strings. It’s about what is kept.
  prompt: Five steel balls hang in a row and touch. You let two swing in, and two swing out on the other side. Why
    not one ball, twice as fast?
  reference_answer: Twice the speed for one ball gives the right momentum, but twice the kinetic energy.
  difficulty: 3
- key: bounce-transfer-b
  concept: bouncy-collisions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Atoms about as heavy as a neutron
    correct: true
  - text: Atoms that are far heavier than a neutron
    note: It bounces back from those almost as fast as it came, like a ball from a wall.
  - text: All atoms, equally much
    note: How much is passed on depends on the two masses.
  prompt: In some power plants, tiny fast neutrons have to be slowed down by bouncing off atoms at rest. Which atoms
    take away the most speed in one hit?
  reference_answer: Equal masses swap velocities, so the neutron can lose everything in one head-on hit.
  difficulty: 3
- key: bounce-connect-a
  concept: bouncy-collisions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'm = 1          # kg, each'
  - u_a, u_b = 6, 0
  - 'v_a = 0        # it stops'
  - v_b = u_a / 2
  - print(v_b)
  wrong: 3
  fix: v_b = u_a
  decoys:
  - v_b = -u_a
  - v_b = u_a * 2
  replies:
  - piece: v_b = -u_a
    note: The energy would fit, but the momentum would point the wrong way.
  prompt: A puck at 6 m/s hits an equal one at rest, fully bouncy. The game loses half of the momentum. Fix the
    wrong line.
  reference_answer: 'The first one stops, so the second one has all of it: 6 m/s.'
  difficulty: 3
---

## Which ending is right? {#bounce}
<!-- locator: Idea 1 -->
<!-- concept: bouncy-collisions -->
<!-- short -->

Two carts with steel springs on their front meet on smooth rails. Nothing is bent, and nothing gets warm.

<!-- figure: 1 -->

### Find the ending
Across: the velocity of the first cart afterward. Up: the velocity of the second one. Each cart has 1 kg.

<!-- figure: 2 -->

### Two things are kept
Back to the two equal carts.

<!-- figure: 3 -->

<!-- task: was-it-bouncy -->

<!-- task: how-fast-apart -->

<!-- task: on-stop-or-back -->

## Is the momentum enough? {#both}
<!-- locator: Idea 2 -->
<!-- concept: bouncy-collisions -->
<!-- short -->

### The missing half
A 2 kg cart at 6 m/s hits a 4 kg cart at rest. It should be fully bouncy.

<!-- figure: 4 -->

<!-- task: bouncing-and-always -->

### A ball that bounces lower

<!-- figure: 5 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: bouncy-collisions -->
<!-- short -->

<!-- task: bounce-trouble -->

<!-- task: gap-trouble -->

### Tell a friend
In a fully bouncy crash, two totals are kept: momentum and kinetic energy. So the two things part as fast as they came together.

Next puzzle: what if they don’t bounce, but stick together like wet clay?

## Two totals are kept {#full-bounce}
<!-- locator: Full text -->

Momentum is kept in every crash. But it doesn’t settle the ending. A 1 kg cart at 4 m/s hits an equal one at rest: 0 and 4 m/s, 1 and 3 m/s, or 2 and 2 m/s all have a total of 4 kg·m/s.

In a **fully bouncy** crash, the total **kinetic energy** is kept as well. Before, it was 8 J. Only 0 and 4 m/s have 8 J afterward. So the first cart stops, and the second one rolls off. Books call such a crash elastic.

## The short way {#full-gap}
<!-- locator: Full text -->

You don’t have to work with squares every time. If momentum and kinetic energy are both kept, then the two things **part as fast as they came together**.

A 2 kg cart at 6 m/s hits a 4 kg cart at rest. They come together at 6 m/s, so afterward the second one is 6 m/s faster than the first. With −2 and 4 m/s that’s true, and the momentum is right too: 2 × (−2) + 4 × 4 = 12. The energy: 4 + 32 = 36 J, as before.

Three cases to remember, with the second one at rest:

- Equal masses: the first one stops, the second one leaves with its velocity.
- The first one is heavier: both go on, the second one faster.
- The first one is lighter: it comes back.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Things you can see are never quite fully bouncy. Drop a ball, and each time it comes up a little less high. Some of its energy turns into heat and sound. Hard steel balls come close. Tiny particles of a gas do it all the time.

This lesson only looks at hits along one line. If two pucks hit off center, they fly off at an angle. Then you keep the momentum in both directions, sideways and up, and the kinetic energy.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Elastic Collisions in One Dimension](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension) in College Physics 2e by OpenStax, a free textbook.
- [Collision Lab](https://phet.colorado.edu/en/simulations/collision-lab) by PhET, with a slider from sticky to bouncy.
