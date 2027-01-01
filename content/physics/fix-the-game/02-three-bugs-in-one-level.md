---
slug: three-bugs-in-one-level
title: Three bugs in one level
objectives:
- Tell a false alarm from a real bug
- Say what each check can’t see
- Fix three bugs that hide one another
concepts:
- claim-and-evidence
- what-units-miss
exercises:
- key: energy-went-up
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start   stands 2 m up, 40 J
  - jet     pushes 25 N up, for 2 m
  - top     4.5 m up, 90 J
  - pads    none in this level
  solved: &id001
  - Which total changed, and by how much?
  - Did somebody from outside change it?
  - Do the numbers fit that?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'No bug: the jet adds it'
    wrong:
    - t: 'Bug: energy can never grow'
      note: It can, if somebody brings some. Did anybody?
    - t: 'Bug: the height is counted twice'
      note: 2 × 10 × 4.5 = 90 J. The height counts once.
    reply: Burning fuel gives energy. The check only warns you to look for a giver.
  - kind: line
    ask: Which line decides it?
    right: 2
    miss: Lines 1 and 3 show that it grew. Which one says who did it?
    reply: A push of 25 N, for 2 m.
    isLog: true
  - kind: number
    ask: How much energy does the jet bring, in J?
    right: 50
    reply: 25 N × 2 m = 50 J, and 40 + 50 = 90. Nothing is left over.
    slips:
    - t: 10
      note: That’s what is left after gravity takes its part. How much does the jet bring?
    - t: 90
      note: That’s the total at the end.
  prompt: 'A tester writes: “Bug! Blob’s energy more than doubles, and there isn’t a single pad in this level.”
    Blob has 2 kg. Take g = 10 m/s².'
  reference_answer: The energy grew by 50 J, and the jet did 50 J of work. The alarm was false.
  difficulty: 4
- key: energy-went-up-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - save    3 m up, 4 m/s, 76 J
  - load    4 m up, 4 m/s, 96 J
  - jet     tank empty, 0 N
  - keys    none pressed
  solved: *id001
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'Bug: loading puts Blob too high'
    wrong:
    - t: 'No bug: the jet adds it'
      note: Look at line 3. This time the jet does nothing.
    - t: 'Bug: loading makes Blob faster'
      note: 4 m/s before, 4 m/s after.
    reply: Nobody lifts Blob, and still it’s 1 m higher.
  - kind: line
    ask: Which line decides it?
    right: 2
    miss: Lines 3 and 4 only say who didn’t do it. Where does the new height show up?
    reply: 4 m, not 3.
    isLog: true
  - kind: number
    ask: How many joules come from nothing, each time you load?
    right: 20
    reply: 2 × 10 × 1 = 20 J, and 76 + 20 = 96.
    slips:
    - t: 96
      note: That’s the whole total. By how much did it grow?
    - t: 1
      note: That’s how many meters.
  prompt: 'A tester writes: “When I load a saved game, Blob has more energy than before!” Blob has 2 kg. Take g
    = 10 m/s².'
  reference_answer: No jet, no keys, no push. The 20 J come from nothing, so loading has a bug.
  difficulty: 4
  case_of: energy-went-up
- key: energy-went-up-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - ice     6 m/s, 36 J
  - mud     holds back 10 N, for 2 m
  - after   4 m/s, 16 J
  - keys    none pressed
  solved: *id001
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'No bug: the mud turns it into heat'
    wrong:
    - t: 'Bug: energy can never get less'
      note: Motion can, if something rubs. Then it’s heat.
    - t: 'No bug: 16 J and 36 J are close enough'
      note: 20 J are missing. Somebody has to have taken them.
    reply: Rubbing always does that. You have to count the heat.
  - kind: line
    ask: Which line decides it?
    right: 2
    miss: Lines 1 and 3 show that it shrank. Which one says who did it?
    reply: 10 N against the sliding, for 2 m.
    isLog: true
  - kind: number
    ask: How much energy does the mud take, in J?
    right: 20
    reply: 10 N × 2 m = 20 J, and 36 − 20 = 16. It fits.
    slips:
    - t: 16
      note: That’s what Blob has left.
    - t: 52
      note: 36 + 16? You want the difference.
  prompt: 'A tester writes: “Bug! Blob loses more than half of its energy in the mud, and nobody gets it.” Blob
    has 2 kg and slides on level ground.'
  reference_answer: 36 − 20 = 16 J. With the heat of the mud, nothing is missing.
  difficulty: 4
  case_of: energy-went-up
- key: momentum-went-missing
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  Blob 4 m/s, crate 0 m/s
  - after   Blob −4 m/s, crate 0 m/s
  - crate   bolted to the floor
  - ice     smooth, nothing rubs
  solved: *id001
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'No bug: the floor pushes, too'
    wrong:
    - t: 'Bug: the total must always stay'
      note: Only if nothing pushes from outside.
    - t: 'Bug: Blob gains energy'
      note: 4 m/s before, 4 m/s after. The energy is the same.
    reply: The crate can’t give way, so the floor and the whole Earth take part in the crash.
  - kind: line
    ask: Which line decides it?
    right: 3
    miss: Lines 1 and 2 show what changed. Which one says why it may?
    reply: 'Bolted: the floor holds the crate from outside.'
    isLog: true
  - kind: number
    ask: How much momentum does Blob get from that side, in kg·m/s?
    right: -24
    reply: 'From 12 to −12: that’s −24.'
    slips:
    - t: 24
      note: Right size. Which way does the push go?
    - t: -12
      note: That’s what Blob has afterward. What did it have before?
    - t: 0
      note: The speed is the same, but the velocity isn’t.
  prompt: 'A tester writes: “Bug! Blob (3 kg) hits a crate, and afterward the momentum has the wrong sign.” Right
    is plus.'
  reference_answer: A bolted crate is part of the floor. The total of Blob and crate may change, so the check says
    nothing here.
  difficulty: 4
- key: momentum-went-missing-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  Blob 6 m/s, crate 0 m/s
  - after   Blob −2 m/s, crate 2 m/s
  - crate   free, top speed 2 m/s
  - ice     smooth, nothing rubs
  solved: *id001
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'Bug: a speed limit cuts the crate’s motion'
    wrong:
    - t: 'No bug: the floor pushes, too'
      note: The crate is free and the ice is smooth. Nothing pushes from outside.
    - t: 'No bug: heavy crates always creep'
      note: 12 before, −4 + 8 = 4 after. Heavy or not, the total has to stay.
    reply: 12 kg·m/s before, only 4 after.
  - kind: line
    ask: Which line decides it?
    right: 3
    miss: Lines 1 and 2 show that some is missing. Which one says who takes it?
    reply: Whatever it should get, it never goes above 2 m/s.
    isLog: true
  - kind: number
    ask: How fast should the crate be, in m/s?
    right: 4
    reply: '12 = −4 + 4 × v, so v = 4. The energy fits as well: 4 + 32 = 36 J.'
    slips:
    - t: 2
      note: 'That’s the limit. Use the total: 12 = −4 + 4 × v.'
    - t: 3
      note: Then the total would be 8. Blob goes backward, so it has −4.
  prompt: 'A tester writes: “Blob (2 kg) hits a heavy crate (4 kg) on smooth ice. It’s a fully bouncy crash, but
    the crate creeps away.” Right is plus.'
  reference_answer: 'Smooth ice and a free crate: the total must stay at 12. So the crate needs 4 m/s, and the limit
    has to go.'
  difficulty: 4
  case_of: momentum-went-missing
- key: momentum-went-missing-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - crash   total 10 before, 10 after
  - later   total 16, after 2 s
  - belt    runs, pushes with 3 N
  - crates  2 kg and 3 kg, stuck
  solved: *id001
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - 'No bug: the belt pushes them along'
    wrong:
    - t: 'Bug: the crash makes momentum'
      note: 10 before and 10 after. The crash is fine.
    - t: 'Bug: stuck crates can’t speed up'
      note: They can, if something pushes both of them.
    reply: They ride on a belt, and that’s a push from outside.
  - kind: line
    ask: Which line decides it?
    right: 3
    miss: Line 2 is what looks odd. Which one says who did it?
    reply: 3 N, all the time.
    isLog: true
  - kind: number
    ask: How much momentum does the belt bring in 2 s, in kg·m/s?
    right: 6
    reply: 3 N × 2 s = 6, and 10 + 6 = 16.
    slips:
    - t: 16
      note: That’s the whole total. By how much did it grow?
    - t: 1.5
      note: Push × time, not divided.
  prompt: 'A tester writes: “Bug! Two crates crash and stick, and then their momentum keeps growing.”'
  reference_answer: Push × time = 3 × 2 = 6 kg·m/s. Just what was added, so nothing is wrong.
  difficulty: 4
  case_of: momentum-went-missing
- key: one-check-keeps-quiet
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  code:
  - before  a 5 m/s, b 2 m/s
  - totals  14 kg·m/s, 29 J
  - after   a 0 m/s, b 7 m/s
  solved: &id002
  - Add up mass × velocity, with the signs.
  - Add up the energy, without signs.
  - Compare each total with before.
  parts:
  - kind: number
    ask: Total momentum after the crash, in kg·m/s?
    right: 14
    reply: 2 × 0 + 2 × 7 = 14, as before.
    slips:
    - t: 7
      note: That’s the velocity. Times 2 kg.
  - kind: number
    ask: Total energy after the crash, in J?
    right: 49
    reply: ½ × 2 × 7 × 7 = 49.
    slips:
    - t: 98
      note: The ½ is missing.
    - t: 29
      note: That’s before. Use the velocities in line 3.
  - kind: choice
    ask: The units fit in every line. Which check catches the bug?
    right:
    - Only the energy
    wrong:
    - t: Only the momentum
      note: 14 before, 14 after. That check is happy.
    - t: None of the three
      note: 29 J before, 49 J after, and nobody pushed.
    reply: 20 J from nothing. The momentum says nothing about it.
    inOrder: &id003
    - Only the energy
    - Only the momentum
    - None of the three
  prompt: Crate a runs into crate b from behind, on smooth ice. Each one has 2 kg. Work out both totals after the
    crash.
  reference_answer: '14 and 14 kg·m/s, but 29 and 49 J. One total that fits isn’t enough. They should swap velocities:
    2 and 5 m/s.'
  difficulty: 3
- key: one-check-keeps-quiet-2
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  code:
  - before  Blob 6 m/s, crate 0 m/s
  - totals  12 kg·m/s, 36 J
  - after   Blob −6 m/s, crate 0 m/s
  solved: *id002
  parts:
  - kind: number
    ask: Total momentum after the crash, in kg·m/s?
    right: -12
    reply: 2 × (−6) + 1 × 0 = −12.
    slips:
    - t: 12
      note: Blob goes to the left now.
  - kind: number
    ask: Total energy after the crash, in J?
    right: 36
    reply: ½ × 2 × 6 × 6 = 36, as before.
    slips:
    - t: -36
      note: A speed times itself is never minus.
    - t: 72
      note: The ½ is missing.
  - kind: choice
    ask: The units fit in every line. Which check catches the bug?
    right:
    - Only the momentum
    wrong:
    - t: Only the energy
      note: 36 J before, 36 J after. That check is happy.
    - t: None of the three
      note: 12 before, −12 after, and nothing pushed from outside.
    reply: The game treats a light, free crate like a wall.
    inOrder: *id003
  prompt: Blob (2 kg) hits a crate (1 kg) that stands free on smooth ice. Right is plus. Work out both totals after
    the crash.
  reference_answer: 36 and 36 J, but 12 and −12 kg·m/s. The crate is free, so it has to fly off and take momentum
    along.
  difficulty: 3
  case_of: one-check-keeps-quiet
- key: one-check-keeps-quiet-3
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  code:
  - pad     gives 40 J
  - g       10 m/s²
  - top     2 m up
  solved:
  - Height energy is mass × g × height.
  - Which g does the log use, and which one the plan?
  - Compare the totals, then compare with the plan.
  parts:
  - kind: number
    ask: Energy at the top with the g of the log, in J?
    right: 40
    reply: 2 × 10 × 2 = 40, just what the pad gave.
    slips:
    - t: 20
      note: That’s with the g of the plan. The log has another one.
  - kind: number
    ask: How high should Blob get with the g of the plan, in m?
    right: 4
    reply: 40 = 2 × 5 × height, so 4 m.
    slips:
    - t: 1
      note: Weaker gravity lets it get higher.
    - t: 2
      note: That’s with g = 10.
  - kind: choice
    ask: The units fit in every line. Which check catches the bug?
    right:
    - None of the three
    wrong:
    - t: Only the energy
      note: 40 J at the pad, 40 J at the top. That check is happy.
    - t: Only the momentum
      note: The Earth or the moon pulls from outside, so it changes in a good game as well.
    reply: Everything fits together, in the wrong world. Only the plan shows it.
    inOrder: *id003
  prompt: This level is on a small moon, and the plan says g = 5 m/s². A pad shoots Blob (2 kg) straight up. Work
    with the numbers in the log first.
  reference_answer: A wrong g that’s used everywhere fools all three checks. Compare one number with the plan.
  difficulty: 3
  case_of: one-check-keeps-quiet
- key: who-sees-it
  concept: what-units-miss
  kind: check
  dimension: application
  format: sort
  groups:
    The units see it:
    - '`up = up + push`, with `push` in newtons'
    Only a total sees it:
    - A fuel can gives its joules to two blobs, all of them to each
    - A crash on ice leaves both crates faster to the right
    None of the three:
    - The ledge is drawn 1 m too far to the left
    - g is typed as 12, in the whole game
  replies:
  - piece: g is typed as 12, in the whole game
    note: Every total fits, for a world with stronger gravity.
  - piece: The ledge is drawn 1 m too far to the left
    note: No energy and no momentum is wrong. Look at the plan.
  prompt: 'Your toolbox has three checks: units, energy, momentum. Who sees which mistake?'
  reference_answer: Units see the wrong kind of thing. Totals see what comes from nothing. For the rest, you need
    a number that you know.
  difficulty: 2
- key: who-sees-it-2
  concept: what-units-miss
  kind: check
  dimension: application
  format: sort
  groups:
    Units see it:
    - Joules stored where newtons belong
    - m/s times a number of frames, called meters
    Units miss it:
    - The crate’s mass used where Blob’s belongs
    - A mass of 5 kg typed as 50 kg
  replies:
  - piece: The crate’s mass used where Blob’s belongs
    note: Both are in kg. The units can’t tell them apart.
  prompt: You write the unit next to each name. Which mistakes does that find?
  reference_answer: Units see what kind of thing it is. They don’t see whose it is, or how much.
  difficulty: 2
  case_of: who-sees-it
- key: who-sees-it-3
  concept: what-units-miss
  kind: check
  dimension: application
  format: sort
  groups:
    Both totals are fine:
    - −2 and 4 m/s
    - 2 and 2 m/s
    Only the momentum is wrong:
    - −6 and 0 m/s
    Only the energy is wrong:
    - −4 and 5 m/s
  replies:
  - piece: −4 and 5 m/s
    note: −4 + 10 = 6, but 8 + 25 = 33 J.
  - piece: 2 and 2 m/s
    note: 2 + 4 = 6, and 2 + 4 = 6 J. They stick, and 12 J turn into heat.
  prompt: 'On smooth ice, Blob (1 kg) hits a crate (2 kg) at 6 m/s. Before: 6 kg·m/s and 18 J. A crash may lose
    energy, never gain it. Check each ending, Blob first.'
  reference_answer: Do both sums each time. An ending can pass one check and fail the other.
  difficulty: 2
  case_of: who-sees-it
- key: night-one
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'store, fall = 0, 25     # J'
  - 'for frame in range(3):  # they touch'
  - '    store = store + fall'
  - 'print(store)            # 75'
  solved: &id004
  - Ask what should stay the same here.
  - Work out by hand what should come out.
  - Follow the lines until one parts from your number.
  parts:
  - kind: choice
    ask: Which check settles it?
    right:
    - Add up the energy
    wrong:
    - t: Check the units of each line
      note: Joules plus joules. The units fit in every line.
    - t: Add up the momentum
      note: The ground holds the pad. That’s a push from outside, so the momentum may change.
    reply: 25 J go in, and far more comes out.
    inOrder: &id005
    - Check the units of each line
    - Add up the energy
    - Add up the momentum
  - kind: number
    ask: 'By hand: how much should the pad hold, in J?'
    right: 25
    reply: Blob brings 25 J, once.
    slips:
    - t: 75
      note: That’s what the game says. Did Blob land three times?
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Three frames of touching are normal. Which line does something wrong in each of them?
    reply: It pays the same landing in again in each frame.
  - kind: fix
    ask: Fix it.
    text: '    store = {{fall}}'
    tiles:
    - t: store * fall
      note: 0 × 25 is 0, and it stays 0.
    - t: store + fall / 2
      note: 'Still a bit more in each frame: 37.5 J in the end.'
    reply: 25 J, however long they touch. Blob gets 1.25 m high now, and the roof is safe.
    typed:
    - '    store = max(store, fall)'
    - '    store = 25'
    slips: []
  prompt: '**First run.** A tester writes: “Blob drops onto the pad and flies out through the roof!” Blob lands
    with 25 J of motion. The roof is 3 m up, and Blob gets to 3.75 m.'
  reference_answer: One landing counts once. 25 J lift 2 kg by 1.25 m.
  difficulty: 3
- key: night-one-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - k, now, deepest = 800, 0.3, 0.5
  - 'deepest = max(deepest, now)  # m'
  - 'store = k * deepest**2 / 2   # J'
  - 'print(store)                 # 100.0'
  solved: *id004
  parts:
  - kind: choice
    ask: Which check settles it?
    right:
    - Add up the energy
    wrong:
    - t: Check the units of each line
      note: Both squeezes are in meters. The units can’t tell them apart.
    - t: Add up the momentum
      note: The ground holds the pad. That’s a push from outside, so the momentum may change.
    reply: A small hop goes in, a giant leap comes out.
    inOrder: *id005
  - kind: number
    ask: 'By hand: how much does the spring store this time, in J?'
    right: 36
    reply: ½ × 800 × 0.3 × 0.3 = 36 J.
    slips:
    - t: 100
      note: That’s with 0.5 m. How far is it squeezed now?
    - t: 72
      note: The ½ is missing.
    - t: 120
      note: 'The squeeze counts twice: 0.3 × 0.3.'
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Line 2 may keep a record. Which line should use the squeeze of right now?
    reply: It pays out the record, not this hop.
  - kind: fix
    ask: Fix it.
    text: store = k * {{now**2}} / 2
    tiles:
    - t: now
      note: N/m × m is a force, not an energy.
    - t: (deepest - now)**2
      note: What does this hop have to do with the record?
    reply: 36 J. Blob gets 1.8 m high now, and the roof is at 3 m.
    typed:
    - store = k * now * now / 2
    - store = k / 2 * now**2
    slips: []
  prompt: '**Another level, first run.** A tester writes: “I only hop, and the pad shoots me out through the roof!”
    Blob squeezes the spring by 0.3 m now, and k is 800 N/m. The roof is 3 m up, and Blob gets to 5 m.'
  reference_answer: 'The spring can only give back what this hop put in: 36 J.'
  difficulty: 3
  case_of: night-one
- key: night-one-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'motion = 16            # J'
  - 'height = 2 * 10 * 1    # J'
  - store = motion + height
  - 'print(store + height)  # 56'
  solved: *id004
  parts:
  - kind: choice
    ask: Which check settles it?
    right:
    - Add up the energy
    wrong:
    - t: Check the units of each line
      note: Joules plus joules. The units fit in every line.
    - t: Add up the momentum
      note: The ground holds the pad. That’s a push from outside, so the momentum may change.
    reply: The total just before the landing and just after the pad has to be the same.
    inOrder: *id005
  - kind: number
    ask: 'By hand: all of Blob’s energy as it reaches the pad, in J?'
    right: 36
    reply: '16 J of motion + 2 × 10 × 1 = 20 J of height: 36.'
    slips:
    - t: 16
      note: It’s also 1 m up. That counts as well.
    - t: 56
      note: That’s what the game has afterward.
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Blob is still 1 m up when the pad lets go. Which line gives the height away, although Blob still has it?
    reply: The height goes into the spring, and Blob keeps it as well.
  - kind: fix
    ask: Fix it.
    text: store = {{motion}}
    tiles:
    - t: height
      note: The height isn’t what squeezes the pad.
    - t: motion - height
      note: That’s −4 J. A spring can’t hold less than nothing.
    reply: '16 J in the spring, 20 J of height: 36, as before. The roof is safe.'
    typed:
    - store = 16
    slips: []
  prompt: '**Another level, first run.** A tester writes: “This pad stands on a platform, and it shoots me out through
    the roof!” Blob (2 kg) reaches the pad, 1 m above the ground, with 16 J of motion. Heights count from the ground.
    Take g = 10 m/s².'
  reference_answer: Blob stays 1 m up, so the 20 J of height never leave it. Only the 16 J of motion go into the
    spring.
  difficulty: 3
  case_of: night-one
- key: night-two
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'up = 5           # m/s'
  - 'g = 500          # px/s²'
  - t = 2 * up / g
  - 'print(t)         # 0.02'
  solved: *id004
  parts:
  - kind: choice
    ask: Which check finds it without any numbers?
    right:
    - Check the units of each line
    wrong:
    - t: Add up the energy
      note: The pad gives the right energy now. Nothing is added on the way.
    - t: Add up the momentum
      note: Gravity pulls from outside all the time, so the momentum changes anyway.
    reply: 'm/s ÷ px/s²: meters and pixels don’t cancel, so that’s no time.'
    inOrder: *id005
  - kind: number
    ask: 'By hand: how long should Blob be in the air, in s? Take g = 10 m/s².'
    right: 1
    reply: '5 ÷ 10 = 0.5 s up, and as long down: 1 s.'
    slips:
    - t: 0.5
      note: That’s only the way up.
    - t: 0.02
      note: That’s what the game says.
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Each number is right in its own unit. Where do the two units meet?
    reply: up counts in meters, g in pixels.
  - kind: fix
    ask: Fix it.
    text: t = 2 * up / {{(g / 50)}}
    tiles:
    - t: (g * 50)
      note: Now gravity is 2500 times too strong.
    - t: '50'
      note: 0.2 s. 50 is how many px one meter has, and g is missing.
    reply: g / 50 is 10 m/s² again, and t is 1 s. Blob clears the pit and lands on the ledge.
    typed:
    - t = 2 * up / g * 50
    - t = 2 * up * 50 / g
    - t = 2 * 50 * up / g
    - t = 100 * up / g
    slips: []
  prompt: '**Second run.** The pad is fixed, and now another report comes in: “Blob hops once and falls into the
    pit!” It leaves the pad at 5 m/s up. This part of the game measures g in pixels, and 1 m is 50 px.'
  reference_answer: 'The pad’s bug came first, so nobody saw this one. Put both in meters: 2 × 5 ÷ 10 = 1 s.'
  difficulty: 3
- key: night-two-2
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'side = 8              # m/s'
  - 'frames = 72           # 60 a second'
  - 'way = side * frames   # m'
  - 'print(way)            # 576'
  solved: *id004
  parts:
  - kind: choice
    ask: Which check finds it without any numbers?
    right:
    - Check the units of each line
    wrong:
    - t: Add up the energy
      note: The pad gives the right energy now. Nothing is added on the way.
    - t: Add up the momentum
      note: Gravity pulls from outside all the time, so the momentum changes anyway.
    reply: m/s × frames doesn’t leave meters. The seconds don’t cancel.
    inOrder: *id005
  - kind: number
    ask: 'By hand: how far does Blob get in 72 frames, in m?'
    right: 9.6
    reply: 72 ÷ 60 = 1.2 s, and 8 × 1.2 = 9.6 m.
    slips:
    - t: 1.2
      note: That’s how many seconds it takes.
    - t: 576
      note: That’s what the game says.
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are right. Which line treats frames as if they were seconds?
    reply: 8 m/s are meters per second, not per frame.
  - kind: fix
    ask: Fix it.
    text: way = side * {{frames / 60}}
    tiles:
    - t: frames * 60
      note: Each frame is a small part of a second, not 60 of them.
    - t: 60 / frames
      note: Then a longer flight would be a shorter way.
    reply: '9.6 m: Blob clears the pit and lands on the ledge.'
    typed:
    - way = side / 60 * frames
    - way = frames / 60 * side
    slips: []
  prompt: '**Another level, second run.** The pad is fixed, and now Blob flies far past the end of the map. It moves
    sideways at 8 m/s. The game counts time in frames, 60 in each second.'
  reference_answer: The pad’s bug came first, so nobody saw this one. 72 frames are 1.2 s.
  difficulty: 3
  case_of: night-two
- key: night-two-3
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - up, side, g = 4, 5, 10
  - t = 2 * up / side
  - 'print(t)     # 1.6'
  solved: *id004
  parts:
  - kind: choice
    ask: Which check finds it without any numbers?
    right:
    - Check the units of each line
    wrong:
    - t: Add up the energy
      note: The pad gives the right energy now. Nothing is added on the way.
    - t: Add up the momentum
      note: Gravity pulls from outside all the time, so the momentum changes anyway.
    reply: m/s ÷ m/s leaves a plain number. A time needs seconds.
    inOrder: *id005
  - kind: number
    ask: 'By hand: how long should Blob be in the air, in s?'
    right: 0.8
    reply: '4 ÷ 10 = 0.4 s up, and as long down: 0.8 s.'
    slips:
    - t: 0.4
      note: That’s only the way up.
    - t: 1.6
      note: That’s what the game says.
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 holds three right numbers. Which line picks the wrong one of them?
    reply: Running faster doesn’t keep you in the air for a shorter time.
  - kind: fix
    ask: Fix it.
    text: t = 2 * up / {{g}}
    tiles:
    - t: (side * g)
      note: The units still don’t give seconds, and it’s far too short.
    - t: up
      note: That’s always 2, for every jump.
    reply: 0.8 s, and 5 × 0.8 = 4 m. Blob lands on the ledge.
    typed:
    - t = up * 2 / g
    - t = 2 * up / 10
    - t = up / g * 2
    slips: []
  prompt: '**Another level, second run.** The pad is fixed, and now Blob flies right over the ledge. It leaves the
    pad at 4 m/s up and 5 m/s sideways, and the ledge is as high as the pad. Take g = 10 m/s².'
  reference_answer: The pad’s bug came first, so nobody saw this one. Only the up part and g set the time.
  difficulty: 3
  case_of: night-two
- key: night-three
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'blob = 0         # m/s, it stops'
  - 'crate = 10       # m/s, a big kick'
  - 'print(2 * blob + 2 * crate)  # 20'
  solved: *id004
  parts:
  - kind: choice
    ask: In a crash like this, one total has to stay the same. Which check uses it?
    right:
    - Add up the momentum
    wrong:
    - t: Check the units of each line
      note: Both lines hold velocities in m/s, so the units fit.
    - t: Add up the energy
      note: It grew as well, and that’s odd. But a crash may turn some into heat, so this total doesn’t have to
        stay.
    reply: 'Smooth ice, a free crate: nothing pushes from outside.'
    inOrder: *id005
  - kind: number
    ask: 'By hand: the total momentum before the crash, in kg·m/s?'
    right: 8
    reply: 2 × 4 + 2 × 0 = 8.
    slips:
    - t: 16
      note: That’s the energy. Momentum is mass × velocity.
    - t: 20
      note: That’s what the game has afterward.
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Blob stops dead, so line 1 is right. Which number did somebody just make up?
    reply: 10 m/s, whoever hits it and however fast.
  - kind: fix
    ask: Fix it.
    text: crate = {{2 * 4 / 2}}
    tiles:
    - t: 2 * 4
      note: That’s its momentum. Divide by its 2 kg.
    - t: 4 / 2
      note: Then half of the momentum gets lost.
    reply: '4 m/s: the crate gets what Blob had.'
    typed:
    - crate = 4
    slips: []
  prompt: '**Third run.** Blob clears the pit, lands and slides over smooth ice. Then a player writes: “I tap a
    crate, and it’s gone like a cannonball!” Both have 2 kg. Blob comes at 4 m/s and stops dead in the crash.'
  reference_answer: A kick that looks good isn’t physics. The crate can only get the 8 kg·m/s that Blob brings.
  difficulty: 3
- key: night-three-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'side, down = 8, 6     # m/s'
  - crate = (side**2 + down**2)**0.5
  - 'print(2 * crate)      # 20.0'
  solved: *id004
  parts:
  - kind: choice
    ask: In a crash like this, one total has to stay the same. Which check uses it?
    right:
    - Add up the momentum
    wrong:
    - t: Check the units of each line
      note: The line gives a speed in m/s, so the units fit.
    - t: Add up the energy
      note: 100 J before, 100 J after. But landing turns some into heat, so this total shouldn’t stay.
    reply: The ice pushes straight up, so nothing pushes sideways from outside. Compare the sideways totals.
    inOrder: *id005
  - kind: number
    ask: 'By hand: Blob’s sideways momentum before the crash, in kg·m/s?'
    right: 16
    reply: 2 × 8 = 16.
    slips:
    - t: 20
      note: That’s along the slanted path. Only the sideways part counts.
    - t: 12
      note: That’s the down part.
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 is right. Which line mixes two directions?
    reply: It turns the fall into sideways speed.
  - kind: fix
    ask: Fix it.
    text: crate = {{side}}
    tiles:
    - t: down
      note: The ice stops that part. It never gets to the crate.
    - t: side + down
      note: Even more, and the two don’t point the same way.
    reply: '8 m/s: the crate gets the sideways part and nothing else.'
    typed:
    - crate = 8
    slips: []
  prompt: '**Another level, third run.** Blob comes down at a slant, 8 m/s sideways and 6 m/s down, right against
    a crate. Both have 2 kg. The ice stops the down part, and the crate takes over all of the sideways motion. “The
    crate is too fast!”'
  reference_answer: Count momentum for each direction on its own. Sideways there were 16 kg·m/s, so there must be
    16 afterward.
  difficulty: 3
  case_of: night-three
- key: night-three-3
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'blob, a, b = 5, 0, 0   # m/s'
  - 'blob, a = 0, blob      # first hit'
  - 'b = a                  # second hit'
  - 'print(2 * (blob + a + b))  # 20'
  solved: *id004
  parts:
  - kind: choice
    ask: In a crash like this, one total has to stay the same. Which check uses it?
    right:
    - Add up the momentum
    wrong:
    - t: Check the units of each line
      note: Every line only passes velocities on, so the units fit.
    - t: Add up the energy
      note: It grew as well, and that’s odd. But a crash may turn some into heat, so this total doesn’t have to
        stay.
    reply: Nothing pushes from outside, so one push can’t become two.
    inOrder: *id005
  - kind: number
    ask: 'By hand: the total momentum before the crashes, in kg·m/s?'
    right: 10
    reply: 2 × 5 = 10. The crates stand still.
    slips:
    - t: 25
      note: That’s the energy. Momentum is mass × velocity.
    - t: 20
      note: That’s what the game has afterward.
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Line 2 is right: Blob stops, and crate a goes on at 5 m/s. What should a do in the second hit?'
    reply: b gets the motion, and a keeps it as well.
  - kind: fix
    ask: Fix it.
    text: a, b = {{0, a}}
    tiles:
    - t: a, a
      note: 'That’s what the game does now: both fly.'
    - t: 0, 0
      note: Now all of the motion is gone.
    reply: 'a stops, b goes on at 5 m/s: 10, as before.'
    typed:
    - a, b = b, a
    slips: []
  prompt: '**Another level, third run.** On the ledge, smooth as ice, two crates stand in a row. Blob hits crate
    a, and crate a hits crate b. All three have 2 kg, and whatever hits something at rest stops dead. “One push,
    and everything flies!” Blob comes at 5 m/s.'
  reference_answer: Crate a can’t give its motion away and keep it. It has to stop when b sets off.
  difficulty: 3
  case_of: night-three
- key: sign-it-off
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Energy: height, the up part and the sideways part.'
  - On the ledge only the sideways part moves on.
  - Less is allowed if something takes it. More needs a giver.
  parts:
  - kind: number
    ask: All of Blob’s energy just after the pad, in J?
    right: 41
    reply: ½ × 2 × 5 × 5 + ½ × 2 × 4 × 4 = 41 J.
    slips:
    - t: 25
      note: That’s the up part alone. Blob moves sideways as well.
    - t: 16
      note: That’s the sideways part alone.
    - t: 9
      note: Square each speed before you add.
  - kind: number
    ask: How much momentum must the crash pass on, in kg·m/s?
    right: 8
    reply: 2 × 4 = 8, and that’s what the crates have afterward.
    slips:
    - t: 10
      note: The up part is gone after landing. Which way does Blob slide?
    - t: 16
      note: That’s the energy. Momentum is mass × velocity.
  - kind: choice
    ask: After landing, only 16 J are left. Is that another bug?
    right:
    - No, the landing turned 25 J into heat
    wrong:
    - t: Yes, it has to stay at 41 J
      note: Not if a soft landing takes some. Count the heat.
    - t: No, the crate took 25 J
      note: Blob hasn’t met the crate yet.
    reply: '5 m/s down are gone: ½ × 2 × 5 × 5 = 25 J. Motion on the ledge: 16 J.'
  - kind: choice
    ask: What would prove that a bug is left?
    right:
    - 41 J on the way up, 45 J in the air
    wrong:
    - t: 16 J on the ledge, 16 J after the crash
      note: That’s right for a fully bouncy crash.
    - t: 16 J on the ledge, 10 J after some mud
      note: Mud takes energy. That’s no bug.
    reply: Nobody pushes in the air, so the total may not grow there.
  prompt: All three bugs in the level are fixed, and you check the whole run. Blob (2 kg) leaves the pad at 5 m/s
    up and 4 m/s sideways. It lands softly on the ledge, without a bounce. Then it slides into the crate (2 kg).
    Take g = 10 m/s².
  reference_answer: '41 J on the way up, 16 J on the ledge: 25 J went into the landing. The momentum is 8 kg·m/s
    before and after the crash.'
  difficulty: 4
- key: sign-it-off-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Energy: height, the up part and the sideways part.'
  - On the ledge only the sideways part moves on.
  - Less is allowed if something takes it. More needs a giver.
  parts:
  - kind: number
    ask: All of Blob’s energy just after the pad, in J?
    right: 100
    reply: ½ × 2 × 6 × 6 + ½ × 2 × 8 × 8 = 100 J.
    slips:
    - t: 36
      note: That’s the up part alone. Blob moves sideways as well.
    - t: 64
      note: That’s the sideways part alone.
    - t: 14
      note: Square each speed before you add.
  - kind: number
    ask: How much momentum must the crash pass on, in kg·m/s?
    right: 16
    reply: 2 × 8 = 16, and that’s what the crates have afterward.
    slips:
    - t: 12
      note: The up part is gone after landing. Which way does Blob slide?
    - t: 64
      note: That’s the energy. Momentum is mass × velocity.
  - kind: choice
    ask: After landing, only 64 J are left. Is that another bug?
    right:
    - No, the landing turned 36 J into heat
    wrong:
    - t: Yes, 36 J can’t just disappear
      note: They don’t. Blob is soft, and squashing makes heat.
    - t: No, Blob was lighter at the end
      note: It has 2 kg all the time.
    reply: '6 m/s down are gone: ½ × 2 × 6 × 6 = 36 J. The crate has the other 64.'
  - kind: choice
    ask: What would prove that a bug is left?
    right:
    - The crate slides off with 20 kg·m/s
    wrong:
    - t: Blob stands still after the crash
      note: It should. The crate has all of the motion.
    - t: With a harder landing, more heat
      note: It should be like that. More motion down, more heat.
    reply: Sideways, Blob brought only 16.
  prompt: All three bugs in another level are fixed, and you check the whole run. Blob (2 kg) leaves the pad at
    6 m/s up and 8 m/s sideways. At the end it hits the ice and the crate (2 kg) together. The ice stops the down
    part, and the crate takes the rest. Take g = 10 m/s².
  reference_answer: '100 J on the way up, 64 J on the ledge: 36 J went into the landing. The momentum is 16 kg·m/s
    before and after the crash.'
  difficulty: 4
  case_of: sign-it-off
- key: sign-it-off-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Energy: height, the up part and the sideways part.'
  - On the ledge only the sideways part moves on.
  - Less is allowed if something takes it. More needs a giver.
  parts:
  - kind: number
    ask: All of Blob’s energy just after the pad, in J?
    right: 61
    reply: ½ × 2 × 4 × 4 + ½ × 2 × 5 × 5 + 2 × 10 × 1 = 61 J.
    slips:
    - t: 16
      note: That’s the up part alone. Blob moves sideways as well.
    - t: 25
      note: That’s the sideways part alone.
    - t: 41
      note: 'Count the height, too: 2 × 10 × 1.'
    - t: 9
      note: Square each speed before you add.
  - kind: number
    ask: How much momentum must the crash pass on, in kg·m/s?
    right: 10
    reply: 2 × 5 = 10, and that’s what the crates have afterward.
    slips:
    - t: 8
      note: The up part is gone after landing. Which way does Blob slide?
    - t: 25
      note: That’s the energy. Momentum is mass × velocity.
  - kind: choice
    ask: After landing, only 45 J are left. Is that another bug?
    right:
    - No, the landing turned 16 J into heat
    wrong:
    - t: Yes, 61 J have to be 61 J on the ledge
      note: Not if a soft landing takes some. Count the heat.
    - t: No, the height doesn’t count any more
      note: The ledge is 1 m up. Its 20 J are in the 45.
    reply: '4 m/s down are gone: ½ × 2 × 4 × 4 = 16 J. Left: 25 J of motion and 20 J of height.'
  - kind: choice
    ask: What would prove that a bug is left?
    right:
    - Both crates move on at 5 m/s
    wrong:
    - t: Crate a stops and crate b moves on
      note: It should, with equal masses.
    - t: Crate b falls off the ledge and gets faster
      note: It gives up height for that. That’s no bug.
    reply: That would be 20 kg·m/s, and Blob brought 10.
  prompt: All three bugs in another level are fixed, and you check the whole run. Blob (2 kg) leaves the pad at
    4 m/s up and 5 m/s sideways, 1 m above the ground. It lands softly on the ledge, 1 m above the ground as well.
    Then it slides into the two crates (2 kg each). Take g = 10 m/s².
  reference_answer: '61 J on the way up, 45 J on the ledge: 16 J went into the landing. The momentum is 10 kg·m/s
    before and after the crash.'
  difficulty: 4
  case_of: sign-it-off
- key: hunt-recall-a
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Choose a total that should stay
  - Find the moment when it changes
  - Ask if something from outside did it
  - If nothing did, fix the line at that moment
  prompt: A total in a game looks wrong. Put your steps in order.
  reference_answer: First the total, then the moment, then who did it. Only then touch the code.
  difficulty: 1
- key: hunt-recall-b
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The new bug was there {{before}}. The first one {{hid}} it, because the game never got {{that far}}.
  decoys:
  - caused
  - never
  prompt: You fix a bug, and at once a new one shows up. What often happened?
  reference_answer: One bug can hide the next one. So run everything again after each fix.
  difficulty: 1
- key: hunt-apply-a
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 48
  tolerance: 0
  unit: J
  prompt: 'You claim: “The pad counts a landing again in each frame of touching.” A landing brings 12 J, and the
    two touch for 4 frames. If you’re right, how many joules does the log show in the pad?'
  reference_answer: '12 J, 4 times: 48 J. It should be 12. That’s a number you can look for.'
  difficulty: 2
- key: hunt-distinguish-a
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    They fit:
    - A slow blob kicks it as fast as a quick one
    - A heavy crate flies off as fast as a light one
    They speak against you:
    - At half the speed, Blob kicks it half as fast
    - After a soft tap, the crate hardly moves
  replies:
  - piece: A heavy crate flies off as fast as a light one
    note: With a fixed speed, the mass makes no difference.
  prompt: 'You claim: “Every crate that gets hit flies off at a fixed 10 m/s.” Which findings fit, and which ones
    speak against you?'
  reference_answer: If the speed is fixed, nothing that you change may change it.
  difficulty: 3
- key: hunt-transfer-a
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: Screwed in tightly, it still flickers
    correct: true
  - text: Screwed in tightly, it stops flickering
    note: That’s what you’d expect if you’re right.
  - text: It flickers more when a door slams
    note: A loose bulb could do that. It doesn’t speak against you.
  prompt: “The light in the hall flickers because the bulb is loose.” Which result would prove that wrong?
  reference_answer: If a tight bulb flickers as well, look for something else.
  difficulty: 3
- key: hunt-connect-a
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'start = 150       # px'
  - 'way = 3 * 2       # m'
  - land = (start + way) * 50
  - print(land)
  wrong: 2
  fix: land = start + way * 50
  decoys:
  - land = start + way
  - land = start / 50 + way
  replies:
  - piece: land = start / 50 + way
    note: That’s a place in meters. The screen needs px.
  prompt: A blob starts at 150 px and jumps at 3 m/s for 2 s. One meter is 50 px, so it should land at 450. Fix
    the wrong line.
  reference_answer: '6 m are 300 px: 150 + 300 = 450.'
  difficulty: 3
- key: quiet-recall-a
  concept: what-units-miss
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Both masses are in {{kg}}, so the units {{fit}}. Units show what {{kind}} of thing it is, not whose it is.
  decoys:
  - differ
  - m/s
  prompt: A line uses the mass of the crate where Blob’s mass belongs. Why don’t the units show it?
  reference_answer: The units are the same for both, so nothing looks odd.
  difficulty: 1
- key: quiet-recall-b
  concept: what-units-miss
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 10
  tolerance: 0
  unit: J
  prompt: Blob (3 kg) moves at 2 m/s. The game takes the crate’s 5 kg by mistake. The units still fit. How much
    kinetic energy does it show, in J?
  reference_answer: ½ × 5 × 2 × 2 = 10 J. It should be 6 J, and both are in joules.
  difficulty: 1
- key: quiet-apply-a
  concept: what-units-miss
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: m
  prompt: The plan says g = 2 m/s², but somebody typed 10 everywhere, and every check is happy. Blob jumps up at
    10 m/s. How many meters too low does it get?
  reference_answer: 'The height is up × up ÷ (2 × g): 100 ÷ 4 = 25 m in the plan, 100 ÷ 20 = 5 m in the game. 20
    m too low.'
  difficulty: 3
- key: quiet-distinguish-a
  concept: what-units-miss
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The units are enough:
    - Watts added to joules
    - A force put where a push × time belongs
    You need a known number:
    - Last frame’s speed used in this frame
    - A spring with k = 80 typed as 800
  replies:
  - piece: Last frame’s speed used in this frame
    note: Both speeds are in m/s.
  prompt: Is a look at the units enough, or do you need a number that you already know?
  reference_answer: If the wrong thing has the right unit, only a number that you know can show it.
  difficulty: 3
- key: quiet-transfer-a
  concept: what-units-miss
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: Since May you should get 14 an hour
    correct: true
  - text: Nothing, because the units are right
    note: Units don’t know what you were promised.
  - text: Hours can’t be multiplied by dollars per hour
    note: They can. The hours cancel, and dollars are left.
  prompt: 'Your pay slip says: 20 hours × 12 dollars per hour = 240 dollars. The units are fine and the sum is right.
    What can still be wrong?'
  reference_answer: Units and sums can fit around a wrong number. Compare it with what you know.
  difficulty: 3
---

## When a check cries wolf {#alarms}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Your three checks found three bugs. Now the testers use them as well, and every hour a new alarm comes in.

<!-- figure: 1 -->

### Who added it?

<!-- figure: 2 -->

<!-- task: energy-went-up -->

<!-- task: momentum-went-missing -->

## When a check keeps quiet {#quiet}
<!-- locator: Idea 2 -->
<!-- concept: what-units-miss -->
<!-- short -->

A check can also say “all fine” when it isn’t. So never stop after one.

<!-- task: one-check-keeps-quiet -->

<!-- task: who-sees-it -->

## Three bugs in one level {#finale}
<!-- locator: Idea 3 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Here’s the last level of the game. Blob drops onto a pad, jumps over a pit, lands on a ledge and bumps into a crate.

<!-- figure: 3 -->

<!-- task: night-one -->

<!-- task: night-two -->

<!-- task: night-three -->

<!-- task: sign-it-off -->

### Your engine works
You began with a dot that moves, and with one question: where is it, and how fast? Now your engine knows forces, gravity, friction, springs and crashes. And when it does something odd, you know what to ask.

You can work out on paper what a game should do. You can find the line that breaks it, fix it, and say what would prove you wrong.

Blob is over the pit, the crate is where it belongs, and the game can go out to its players.

## When an alarm is false {#full-alarms}
<!-- locator: Full text -->

A check compares a total with what it should be. That only works if you know who can change it.

**Energy** grows when a jet burns fuel, when a player jumps, or when a fan or an engine pushes. It gets less when something rubs or squashes, because that turns motion into heat. So first ask who gave it or took it, then see if the numbers fit. A jet that pushes with 25 N for 2 m brings 50 J. If the total grew by 50 J, nothing is wrong. If it grew by 60, look for the other 10.

**Momentum** stays only if nothing pushes from outside. A crate that is bolted down is held by the floor, a belt pushes what lies on it, and gravity changes the up and down part all the time. In a short crash on level ground, you can still compare the sideways total.

## What each check can’t see {#full-quiet}
<!-- locator: Full text -->

- **Units** see the wrong kind of thing. They don’t see a missing 1/2, a wrong sign, the mass of the wrong crate or a 5 that should be a 50.
- **Energy** sees what comes from nothing. It doesn’t see a wrong direction: a blob that bounces off a light, free crate as if it were a wall has just as much energy as before.
- **Momentum** sees a crash that gives too much or too little. It doesn’t see a crash that makes energy: two equal crates at 5 and 2 m/s can’t end at 0 and 7, although the momentum fits.
- **None of them** sees a game that fits together but isn’t the one you planned, such as a wrong g that is used everywhere. For that, compare one number with your plan.

So use all three, and know one right number.

## One bug hides the next {#full-hidden}
<!-- locator: Full text -->

In the last level, three things were wrong from the start, but only one could be seen.

1. The pad counted one landing three times, once in each frame of touching. Blob got 75 J, not 25, and flew out through the roof. It never came down, so nobody saw the jump or the crash.
2. With the pad fixed, Blob hopped for 0.02 s and fell into the pit. The speed was in meters and g in pixels. Put both in meters, and the jump takes 1 s and covers 4 m.
3. Now Blob got to the crate, and the crate shot off at 10 m/s. Somebody had typed that number in. Blob brought only 8 kg·m/s, so a crate of 2 kg gets 4 m/s.

After each fix, run everything again from the start. And do the sums for the whole run at the end. Blob leaves the pad with 41 J: 25 from the up part and 16 from the sideways part. The soft landing turns 25 J into heat. The other 16 J go to the crate.

Take g = 10 m/s² in these sums. 9.8 is closer.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Conservation of Momentum](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) in College Physics 2e by OpenStax, a free textbook. It says when the total stays and when it doesn’t.
- [Integration Basics](https://gafferongames.com/post/integration_basics/) by Glenn Fiedler, on how real games move things frame by frame.
