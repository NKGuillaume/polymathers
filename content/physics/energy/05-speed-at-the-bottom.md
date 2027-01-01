---
slug: speed-at-the-bottom
title: Conservation of energy
objectives:
- Work out the speed at the bottom from the height alone
- Follow energy from height to motion to heat
- Say why neither the shape nor the mass matters
concepts:
- energy-conservation
exercises:
- key: down-the-hill
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a marble starts from rest, 1.25 m up.'
  - 2 × 10 × 1.25 = 25, and 5 × 5 = 25. So 5 m/s at the bottom.
  - 'When it’s still 0.8 m up, it has come down 0.45 m: 2 × 10 × 0.45 = 9, so 3 m/s.'
  parts:
  - kind: number
    ask: How fast is it at the bottom, in m/s?
    right: 10
    reply: 10 × 10 = 100 = 2 × 10 × 5.
    slips:
    - t: 100
      note: That’s speed × speed. Which number times itself gives that?
    - t: 50
      note: ½ × speed × speed = g × height. Don’t lose the half and the square.
  - kind: number
    ask: How fast is it on the way, when it’s still 3.2 m up, in m/s?
    right: 6
    reply: 'It has come down 1.8 m: 2 × 10 × 1.8 = 36.'
    slips:
    - t: 36
      note: That’s speed × speed.
    - t: 8
      note: 3.2 m is how much is left. How many meters has it come down?
    - t: 10
      note: It’s not at the bottom yet, so a part is still stored.
  prompt: A skater starts from rest, 5 m above the bottom of a hill. Nobody tells you the shape of the hill. Take
    g = 10 m/s², no friction.
  reference_answer: '2 × 10 × 5 = 100, so 10 m/s at the bottom. 3.2 m up, it has come down 1.8 m: 2 × 10 × 1.8 =
    36, so 6 m/s.'
  difficulty: 2
- key: down-the-hill-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a marble starts from rest, 1.25 m up.'
  - 2 × 10 × 1.25 = 25, and 5 × 5 = 25. So 5 m/s at the bottom.
  - 'When it’s still 0.8 m up, it has come down 0.45 m: 2 × 10 × 0.45 = 9, so 3 m/s.'
  parts:
  - kind: number
    ask: How fast is it at the bottom, in m/s?
    right: 20
    reply: 20 × 20 = 400 = 2 × 10 × 20.
    slips:
    - t: 400
      note: That’s speed × speed. Which number times itself gives that?
    - t: 200
      note: ½ × speed × speed = g × height. Don’t lose the half and the square.
  - kind: number
    ask: How fast is it on the way, when it’s still 15 m up, in m/s?
    right: 10
    reply: 'It has come down 5 m: 2 × 10 × 5 = 100.'
    slips:
    - t: 100
      note: That’s speed × speed.
    - t: 17.3205
      note: 15 m is how much is left. How many meters has it come down?
    - t: 20
      note: It’s not at the bottom yet, so a part is still stored.
  prompt: A soapbox car starts from rest, 20 m above the bottom of a hill. Nobody tells you the shape of the hill.
    Take g = 10 m/s², no friction.
  reference_answer: '2 × 10 × 20 = 400, so 20 m/s at the bottom. 15 m up, it has come down 5 m: 2 × 10 × 5 = 100,
    so 10 m/s.'
  difficulty: 2
  case_of: down-the-hill
- key: down-the-hill-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a marble starts from rest, 1.25 m up.'
  - 2 × 10 × 1.25 = 25, and 5 × 5 = 25. So 5 m/s at the bottom.
  - 'When it’s still 0.8 m up, it has come down 0.45 m: 2 × 10 × 0.45 = 9, so 3 m/s.'
  parts:
  - kind: number
    ask: How fast is it at the bottom, in m/s?
    right: 30
    reply: 30 × 30 = 900 = 2 × 10 × 45.
    slips:
    - t: 900
      note: That’s speed × speed. Which number times itself gives that?
    - t: 450
      note: ½ × speed × speed = g × height. Don’t lose the half and the square.
  - kind: number
    ask: How fast is it on the way, when it’s still 25 m up, in m/s?
    right: 20
    reply: 'It has come down 20 m: 2 × 10 × 20 = 400.'
    slips:
    - t: 400
      note: That’s speed × speed.
    - t: 22.3607
      note: 25 m is how much is left. How many meters has it come down?
    - t: 30
      note: It’s not at the bottom yet, so a part is still stored.
  prompt: A skier starts from rest, 45 m above the bottom of a hill. Nobody tells you the shape of the hill. Take
    g = 10 m/s², no friction.
  reference_answer: '2 × 10 × 45 = 900, so 30 m/s at the bottom. 25 m up, it has come down 20 m: 2 × 10 × 20 = 400,
    so 20 m/s.'
  difficulty: 2
  case_of: down-the-hill
- key: where-does-it-go
  concept: energy-conservation
  kind: check
  dimension: application
  format: sort
  groups:
    Height into motion:
    - An apple falls from a tree
    - A sled picks up speed downhill
    Motion into height:
    - A ball flies up after the throw
    Motion into heat:
    - A bike brakes on a level road
    - A puck slows down on rough ice
  replies:
  - piece: A bike brakes on a level road
    note: The brakes get warm. The height stays the same.
  - piece: A ball flies up after the throw
    note: It gets slower and higher.
  prompt: Which energy turns into which?
  reference_answer: Look at what shrinks and at what grows.
  difficulty: 2
- key: where-does-it-go-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: sort
  groups:
    Mostly height:
    - At the far left, for an instant
    - At the far right, for an instant
    Mostly motion:
    - At the lowest point
    Heat:
    - What the air and the ropes took, after a while
  replies:
  - piece: At the lowest point
    note: There it’s fastest and lowest.
  prompt: A child swings back and forth. Where is the energy?
  reference_answer: Height and motion take turns. A little turns into heat on each swing.
  difficulty: 2
  case_of: where-does-it-go
- key: where-does-it-go-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: sort
  groups:
    It grows:
    - The speed
    - The energy of motion
    It shrinks:
    - The energy of height
    It stays:
    - Both energies together
    - The mass
  replies:
  - piece: Both energies together
    note: What one loses, the other one gains.
  prompt: A skater rolls down a smooth ramp. What happens on the way?
  reference_answer: Without friction, height and motion together keep their sum.
  difficulty: 2
  case_of: where-does-it-go
- key: already-moving
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 m/s at the start, 0.8 m up.'
  - 3 × 3 + 2 × 10 × 0.8 = 9 + 16 = 25, so 5 m/s at the bottom.
  - 'On the other side: 25 ÷ 20 = 1.25 m.'
  parts:
  - kind: number
    ask: How fast is it at the bottom, in m/s?
    right: 10
    reply: 6 × 6 + 2 × 10 × 3.2 = 100, and that’s 10 × 10.
    slips:
    - t: 14
      note: Speeds don’t add up here. Energies do, so add speed × speed.
    - t: 8
      note: That’s for a start from rest. It was moving already.
  - kind: number
    ask: How high could it roll up on the other side, in m?
    right: 5
    reply: 100 ÷ (2 × 10) = 5. Higher than 3.2 m, because it didn’t start from rest.
    slips:
    - t: 3.2
      note: That’s where it was. But there it still had speed.
    - t: 10
      note: 'Half of that: ½ × speed × speed = g × height.'
  prompt: A skater is already moving at 6 m/s, 3.2 m above the bottom. Take g = 10 m/s², no friction.
  reference_answer: 'speed × speed is 36 at the start and grows by 2 × 10 × 3.2 = 64: 100, so 10 m/s. That’s enough
    for 100 ÷ 20 = 5 m on the other side.'
  difficulty: 2
- key: already-moving-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 m/s at the start, 0.8 m up.'
  - 3 × 3 + 2 × 10 × 0.8 = 9 + 16 = 25, so 5 m/s at the bottom.
  - 'On the other side: 25 ÷ 20 = 1.25 m.'
  parts:
  - kind: number
    ask: How fast is it at the bottom, in m/s?
    right: 20
    reply: 10 × 10 + 2 × 10 × 15 = 400, and that’s 20 × 20.
    slips:
    - t: 27.3205
      note: Speeds don’t add up here. Energies do, so add speed × speed.
    - t: 17.3205
      note: That’s for a start from rest. It was moving already.
  - kind: number
    ask: How high could it roll up on the other side, in m?
    right: 20
    reply: 400 ÷ (2 × 10) = 20. Higher than 15 m, because it didn’t start from rest.
    slips:
    - t: 15
      note: That’s where it was. But there it still had speed.
    - t: 40
      note: 'Half of that: ½ × speed × speed = g × height.'
  prompt: A cyclist who doesn’t pedal is already moving at 10 m/s, 15 m above the bottom. Take g = 10 m/s², no friction.
  reference_answer: 'speed × speed is 100 at the start and grows by 2 × 10 × 15 = 300: 400, so 20 m/s. That’s enough
    for 400 ÷ 20 = 20 m on the other side.'
  difficulty: 2
  case_of: already-moving
- key: already-moving-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 m/s at the start, 0.8 m up.'
  - 3 × 3 + 2 × 10 × 0.8 = 9 + 16 = 25, so 5 m/s at the bottom.
  - 'On the other side: 25 ÷ 20 = 1.25 m.'
  parts:
  - kind: number
    ask: How fast is it at the bottom, in m/s?
    right: 15
    reply: 9 × 9 + 2 × 10 × 7.2 = 225, and that’s 15 × 15.
    slips:
    - t: 21
      note: Speeds don’t add up here. Energies do, so add speed × speed.
    - t: 12
      note: That’s for a start from rest. It was moving already.
  - kind: number
    ask: How high could it roll up on the other side, in m?
    right: 11.25
    reply: 225 ÷ (2 × 10) = 11.25. Higher than 7.2 m, because it didn’t start from rest.
    slips:
    - t: 7.2
      note: That’s where it was. But there it still had speed.
    - t: 22.5
      note: 'Half of that: ½ × speed × speed = g × height.'
  prompt: A sled is already moving at 9 m/s, 7.2 m above the bottom. Take g = 10 m/s², no friction.
  reference_answer: 'speed × speed is 81 at the start and grows by 2 × 10 × 7.2 = 144: 225, so 15 m/s. That’s enough
    for 225 ÷ 20 = 11.25 m on the other side.'
  difficulty: 2
  case_of: already-moving
- key: true-for-slides
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a longer slide makes you faster at the bottom.”'
  - 'Two slides, 3 m and 9 m long, both 2 m high. Nothing rubs: 2 × 10 × 2 is the same for both.'
  - So look at what stands in speed × speed = 2 × g × height, and what doesn’t.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The slope only changes how long it takes.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - A steep one and a gentle one, both 5 m high
    wrong:
    - t: A steep one, 5 m high, and a gentle one, 2 m high
      note: These differ in height as well, so they don’t test the slope.
    - t: Two steep ones, both 5 m high
      note: These have the same slope, so they don’t test it.
    reply: 10 m/s on both.
  prompt: '**Claim:** a steeper slide makes you faster at the bottom, even without friction.'
  reference_answer: The same height turns into the same motion. Steeper gets you there sooner, not faster.
  difficulty: 2
- key: true-for-slides-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a longer slide makes you faster at the bottom.”'
  - 'Two slides, 3 m and 9 m long, both 2 m high. Nothing rubs: 2 × 10 × 2 is the same for both.'
  - So look at what stands in speed × speed = 2 × g × height, and what doesn’t.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Half of the energy, not half of the speed.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers break it?
    right:
    - '20 m high: 14.1 m/s halfway, 20 at the bottom'
    wrong:
    - t: '20 m high: 0 m/s at the top, 20 at the bottom, with no friction'
      note: That says nothing about halfway.
    - t: '20 m high: 2000 J halfway and 4000 J at the bottom, for 20 kg'
      note: That’s half of the energy. The claim is about speed.
    reply: Half of 20 would be 10 m/s. It’s already 14.1.
  prompt: '**Claim:** halfway down in height, a skater has half of the final speed.'
  reference_answer: Halfway down, half the energy is motion. Speed counts twice in it, so the speed is already about
    71% of the last one.
  difficulty: 2
  case_of: true-for-slides
- key: true-for-slides-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a longer slide makes you faster at the bottom.”'
  - 'Two slides, 3 m and 9 m long, both 2 m high. Nothing rubs: 2 × 10 × 2 is the same for both.'
  - So look at what stands in speed × speed = 2 × g × height, and what doesn’t.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: If they start from rest at the same height.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The mass is on both sides and cancels
    wrong:
    - t: The child starts to move earlier
      note: Both start from rest. And it’s about speed, not time.
    - t: Both of them carry the same energy
      note: The adult has more, and more mass to move.
    reply: mass × g × height = ½ × mass × speed × speed.
  prompt: '**Claim:** without friction, a child and an adult reach the bottom at the same speed.'
  reference_answer: More mass stores more energy, and needs more for the same speed.
  difficulty: 2
  case_of: true-for-slides
- key: the-missing-joules
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 2 kg ball starts 5 m up and has 9 m/s at the bottom.'
  - 'Top: 2 × 10 × 5 = 100 J. Bottom: ½ × 2 × 9 × 9 = 81 J. So 19 J are heat.'
  - Over a way of 19 m, that’s a friction of 1 N.
  parts:
  - kind: number
    ask: How much energy turned into heat, in J?
    right: 900
    reply: 2500 − 1600 = 900.
    slips:
    - t: 2500
      note: That’s all it had at the top. A part of it is motion now.
    - t: 1600
      note: That’s the motion at the bottom. What’s missing?
    - t: 0
      note: Compare the height at the top with the motion at the bottom.
  - kind: number
    ask: How big was the friction on average, in N?
    right: 30
    reply: 900 J ÷ 30 m = 30.
    slips:
    - t: 27000
      note: Work = force × distance, so divide the joules by the meters.
    - t: 180
      note: Friction rubs along the whole way, not only along the height.
  prompt: A skater (50 kg) starts from rest, 5 m up, and reaches the bottom at 8 m/s. The way is 30 m long. Take
    g = 10 m/s².
  reference_answer: 2500 J of height, 1600 J of motion at the bottom. The other 900 J turned into heat. Over 30
    m that’s a friction of 30 N.
  difficulty: 2
- key: the-missing-joules-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 2 kg ball starts 5 m up and has 9 m/s at the bottom.'
  - 'Top: 2 × 10 × 5 = 100 J. Bottom: ½ × 2 × 9 × 9 = 81 J. So 19 J are heat.'
  - Over a way of 19 m, that’s a friction of 1 N.
  parts:
  - kind: number
    ask: How much energy turned into heat, in J?
    right: 280
    reply: 640 − 360 = 280.
    slips:
    - t: 640
      note: That’s all it had at the top. A part of it is motion now.
    - t: 360
      note: That’s the motion at the bottom. What’s missing?
    - t: 0
      note: Compare the height at the top with the motion at the bottom.
  - kind: number
    ask: How big was the friction on average, in N?
    right: 20
    reply: 280 J ÷ 14 m = 20.
    slips:
    - t: 3920
      note: Work = force × distance, so divide the joules by the meters.
    - t: 87.5
      note: Friction rubs along the whole way, not only along the height.
  prompt: A child on a sled (20 kg) starts from rest, 3.2 m up, and reaches the bottom at 6 m/s. The way is 14 m
    long. Take g = 10 m/s².
  reference_answer: 640 J of height, 360 J of motion at the bottom. The other 280 J turned into heat. Over 14 m
    that’s a friction of 20 N.
  difficulty: 2
  case_of: the-missing-joules
- key: the-missing-joules-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 2 kg ball starts 5 m up and has 9 m/s at the bottom.'
  - 'Top: 2 × 10 × 5 = 100 J. Bottom: ½ × 2 × 9 × 9 = 81 J. So 19 J are heat.'
  - Over a way of 19 m, that’s a friction of 1 N.
  parts:
  - kind: number
    ask: How much energy turned into heat, in J?
    right: 1320
    reply: 4320 − 3000 = 1320.
    slips:
    - t: 4320
      note: That’s all it had at the top. A part of it is motion now.
    - t: 3000
      note: That’s the motion at the bottom. What’s missing?
    - t: 0
      note: Compare the height at the top with the motion at the bottom.
  - kind: number
    ask: How big was the friction on average, in N?
    right: 40
    reply: 1320 J ÷ 33 m = 40.
    slips:
    - t: 43560
      note: Work = force × distance, so divide the joules by the meters.
    - t: 183.3333
      note: Friction rubs along the whole way, not only along the height.
  prompt: A cyclist who doesn’t pedal (60 kg) starts from rest, 7.2 m up, and reaches the bottom at 10 m/s. The
    way is 33 m long. Take g = 10 m/s².
  reference_answer: 4320 J of height, 3000 J of motion at the bottom. The other 1320 J turned into heat. Over 33
    m that’s a friction of 40 N.
  difficulty: 2
  case_of: the-missing-joules
- key: hill-code
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - start = 50 * 10 * 5
  - motion = 0.5 * 50 * 8 * 8
  - 'heat = 900   # wheels, ramp, air'
  - print(motion + heat - start)
  solved:
  - 'A smaller one: from 5 m, by hand: 2 × 10 × 5 = 100, and that’s speed × speed. So 10 m/s.'
  - If the code says 100, the root is missing.
  - If there’s speed or heat already, add up energies first. Speeds don’t add up.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: -900
      note: That’s without the heat.
    - t: 900
      note: Motion and heat, minus the start.
    reply: 1600 + 900 − 2500 = 0.
  - kind: choice
    ask: 'A tester says: “Without friction it would be 10 m/s. So 900 J are gone!” What do you answer?'
    right:
    - They’re still here, as heat
    wrong:
    - t: You’re right, they were destroyed
      note: Energy is never used up. Count the warm wheels, too.
    - t: You’re wrong, 900 J are too few to count
      note: Every joule has to turn up somewhere.
    reply: If you count the heat, the sum is 0. Nothing is missing.
  prompt: A 50 kg skater starts 5 m up and is only 8 m/s fast at the bottom. Read the code before you run it.
  reference_answer: Energy isn’t used up. Friction and drag turned 900 J into heat.
  difficulty: 2
- key: hill-code-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - g, h, start = 10, 3.2, 6
  - v = start + (2 * g * h)**0.5
  - print(round(v, 1))
  solved:
  - 'A smaller one: from 5 m, by hand: 2 × 10 × 5 = 100, and that’s speed × speed. So 10 m/s.'
  - If the code says 100, the root is missing.
  - If there’s speed or heat already, add up energies first. Speeds don’t add up.
  parts:
  - kind: number
    ask: What does it print?
    right: 14
    slips:
    - t: 10
      note: That’s the real speed. What does line 2 add up?
    - t: 8
      note: That’s only the root. Line 2 adds the start.
    reply: 6 + √64 = 14. By energy it’s √(36 + 64) = 10 m/s.
  - kind: choice
    ask: From rest, a cart gains 8 m/s here. Why does this one gain only 4 m/s?
    right:
    - It’s on the slope for less time
    wrong:
    - t: Gravity pulls less on fast things
      note: It pulls just as hard on both.
    - t: Some of its energy turned to heat
      note: There’s no friction here.
    reply: The same height gives the same joules, not the same m/s. Add energies, never speeds.
  prompt: A cart passes at 6 m/s, 3.2 m above the bottom. Read the code before you run it.
  reference_answer: 'Add speed × speed, not the speeds: 6 × 6 + 2 × 10 × 3.2 = 100.'
  difficulty: 2
  case_of: hill-code
- key: hill-code-3
  case_of: hill-code
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - g, h = 10, 20
  - v = 2 * g * h
  - print(v)
  solved:
  - 'A smaller one: from 5 m, by hand: 2 × 10 × 5 = 100, and that’s speed × speed. So 10 m/s.'
  - If the code says 100, the root is missing.
  - If there’s speed or heat already, add up energies first. Speeds don’t add up.
  parts:
  - kind: number
    ask: What does it print?
    right: 400
    slips:
    - t: 20
      note: That’s the real speed. Is there a root in line 2?
    - t: 200
      note: Don’t forget the 2.
    reply: 2 × 10 × 20 = 400. That’s speed × speed, so the real speed is 20 m/s.
  - kind: choice
    ask: Which check finds this at once?
    right:
    - 'The unit: m²/s² isn’t a speed'
    wrong:
    - t: 'The sign: down should be minus'
      note: You only ask how fast, not which way.
    - t: 'The mass: it has to be in every formula'
      note: It cancels, so it may be missing.
    reply: g × h is m/s² × m = m²/s². The root of that is m/s.
  prompt: A cart rolls down from 20 m, with no friction. Read the code before you run it.
  reference_answer: speed × speed = 2 × g × height. Then take the root.
  difficulty: 2
- key: keep-energy-recall-1
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'A ball bounces lower each time, and then it lies still. A teammate writes: “Its energy is used up.”'
  reference_answer: Energy only changes its form.
  difficulty: 1
  format: blanks
  text: Energy can’t be {{used up}}. Here it’s now {{heat}} in the ball, the floor and the air. All in all, there
    are {{just as many}} joules as before.
  decoys:
  - height
  - fewer
- key: keep-energy-recall-2
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 40
  tolerance: 0
  unit: m/s
  prompt: A stone falls from rest, 80 m deep, without air. How fast is it at the bottom, in m/s? Take g = 10 m/s².
  reference_answer: '2 × 10 × 80 = 1600, and 40 × 40 = 1600: 40 m/s.'
  difficulty: 1
- key: keep-energy-recall-3
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'Two slides start 5 m up: one is steep, one has waves. Nothing rubs. A 20 kg child takes the steep one,
    an 80 kg adult takes the other. Take g = 10 m/s².'
  reference_answer: speed × speed = 2 × 10 × 5 = 100, whatever the mass and the shape. The energy has the mass in
    it.
  difficulty: 1
  format: blanks
  text: At the bottom, the child has {{10 m/s}}, and the adult has {{the same speed}}. But the adult carries {{4
    times}} the energy.
  decoys:
  - twice the speed
  - 100 m/s
- key: keep-energy-apply-1
  concept: energy-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 45
  tolerance: 0
  unit: m
  prompt: A firework rocket has burned out and moves straight up at 30 m/s. How many meters higher does it get,
    without air? Take g = 10 m/s².
  reference_answer: 30 × 30 ÷ 20 = 45 m. The motion turns into height.
  difficulty: 2
- key: keep-energy-apply-2
  concept: energy-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: m/s
  prompt: A child lets go on a swing, 0.8 m above its lowest point. How fast is the child at the lowest point, in
    m/s? Take g = 10 m/s², no losses.
  reference_answer: '2 × 10 × 0.8 = 16, and 4 × 4 = 16: 4 m/s. The path is an arc, and that doesn’t matter.'
  difficulty: 2
- key: keep-energy-distinguish-1
  concept: energy-conservation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Energy tells you:
    - How fast you are at the bottom
    - How high you can roll up again
    Energy can’t tell you:
    - How long the ride takes
    - Whether you roll to the left or to the right
  replies:
  - piece: How long the ride takes
    note: A steep hill and a gentle one end at the same speed, but after different times.
  prompt: You know the height and the mass, and there’s no friction. What can energy alone tell you about a ride?
  reference_answer: Energy compares a before with an after. Time and direction aren’t in it.
  difficulty: 3
- key: keep-energy-transfer-1
  concept: energy-conservation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It gets a little warmer
    correct: true
  - text: It gets cooler, since cold air comes out
    note: The heat taken from that air comes out again at the back of the fridge.
  - text: It stays exactly as warm as it was
    note: Electricity flows in all the time. Where does that energy go?
  prompt: On a hot day you close the kitchen door and leave the fridge open. The fridge keeps running. What happens
    to the kitchen after some hours?
  reference_answer: The fridge moves heat from its inside to its back, in the same room. The electricity it takes
    turns into heat as well.
  difficulty: 3
- key: keep-energy-connect-1
  concept: energy-conservation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - v, g = 12, 10
  - h = v * v / g
  - print(h)
  wrong: 1
  fix: h = v * v / (2 * g)
  decoys:
  - h = v / (2 * g)
  - h = 2 * v / g
  replies:
  - piece: h = v / (2 * g)
    note: 'The speed counts twice: v × v.'
  prompt: A skater is 12 m/s fast at the bottom. Without friction, they get 7.2 m high. Fix the wrong line.
  reference_answer: ½ × v × v = g × h, so h = 144 ÷ 20 = 7.2 m.
  difficulty: 3
---

## The shape doesn’t matter {#same}
<!-- locator: Idea 1 -->
<!-- concept: energy-conservation -->
<!-- short -->

Now you can solve the puzzle of the skater on the ramp. Start with three slides.

<!-- figure: 1 -->

### Down and up again
Height and motion take turns. Watch the third bar.

<!-- figure: 2 -->

### Steep or long
Two of the slides, seen from the side.

<!-- figure: 3 -->

<!-- task: down-the-hill -->

<!-- task: where-does-it-go -->

<!-- task: already-moving -->

## Who is faster? {#mass}
<!-- locator: Idea 2 -->
<!-- concept: energy-conservation -->
<!-- short -->

### Ada and Bo on the ramp

<!-- figure: 4 -->

<!-- task: true-for-slides -->

### Real wheels

<!-- figure: 5 -->

<!-- task: the-missing-joules -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: energy-conservation -->
<!-- short -->

<!-- task: hill-code -->

### Tell a friend
Energy is never used up. Height turns into motion and back, and friction turns motion into heat. So the height alone tells you the speed at the bottom, whatever the shape of the hill.

Next puzzle: a player sends you a video of a roller coaster from your game. Something in it can’t be true. Will you see what?

## Energy never disappears {#full-same}
<!-- locator: Full text -->

Energy isn’t made from nothing, and it’s never used up. It only changes its form. Count all of it, and the total is the same before and after. That’s the **conservation of energy**.

On a ramp without friction there are two forms, height and motion. What one loses, the other one gains. A 50 kg skater who starts from rest 5 m up has 2500 J of height. 1.8 m up it’s 900 J of height and 1600 J of motion. At the bottom it’s 2500 J of motion.

## The speed at the bottom {#full-speed}
<!-- locator: Full text -->

From the top to the bottom, all the height turns into motion:

mass × g × height = ½ × mass × speed × speed

The mass is on both sides, so it cancels. What’s left is **speed × speed = 2 × g × height**. With g = 10 m/s², 5 m give 10 m/s, 20 m give 20 m/s and 45 m give 30 m/s.

Look at what is missing: the shape of the way, its length and the mass. Steep or gentle, straight or with bumps, a start from rest at the same height ends at the same speed. A steep slide only gets you there sooner.

If you’re moving already, count that as well. Energies add up, speeds don’t. 6 m/s and a drop of 3.2 m give 36 + 64 = 100, so 10 m/s.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Height and motion keep their sum only if no other force gives or takes energy. Friction and drag take some and turn it into heat. Legs and motors add some. Then count those joules, too, and the sum is right again.

Energy doesn’t tell you everything. It can’t say how long a ride takes or which way it goes. For that you need forces.

People say that they “use up” energy. What they mean is that it ends as heat, spread out in the air and the ground, where it’s hard to collect again.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Conservation of Energy](https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy) in College Physics 2e by OpenStax, a free textbook.
- [Energy Skate Park](https://phet.colorado.edu/en/simulations/energy-skate-park) by PhET, where you build a ramp and watch height, motion and heat trade places.
