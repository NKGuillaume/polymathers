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
  - How many meters has it come down?
  - speed × speed = 2 × 10 × those meters.
  - Which number times itself gives that?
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
  - How many meters has it come down?
  - speed × speed = 2 × 10 × those meters.
  - Which number times itself gives that?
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
  - How many meters has it come down?
  - speed × speed = 2 × 10 × those meters.
  - Which number times itself gives that?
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
  - 'Count both: the motion it has, and the height.'
  - Add speed × speed and 2 × 10 × height.
  - On the other side, all the motion turns into height.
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
  - 'Count both: the motion it has, and the height.'
  - Add speed × speed and 2 × 10 × height.
  - On the other side, all the motion turns into height.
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
  - 'Count both: the motion it has, and the height.'
  - Add speed × speed and 2 × 10 × height.
  - On the other side, all the motion turns into height.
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
    reply: The slope only changes how long it takes.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - Steep and gentle, both 5 m high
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
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Half of the energy, not half of the speed.
    inOrder: *id002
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
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: If they start from rest at the same height.
    inOrder: *id002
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
  - 'Energy at the top: mass × 10 × height.'
  - 'Motion at the bottom: ½ × mass × speed × speed.'
  - What’s missing is heat, and friction made it along the way.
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
  - 'Energy at the top: mass × 10 × height.'
  - 'Motion at the bottom: ½ × mass × speed × speed.'
  - What’s missing is heat, and friction made it along the way.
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
  - 'Energy at the top: mass × 10 × height.'
  - 'Motion at the bottom: ½ × mass × speed × speed.'
  - What’s missing is heat, and friction made it along the way.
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
  - g, h = 10, 20
  - v = 2 * g * h
  - 'print(v)   # 400'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: ½ × v × v = g × h. Which line stops too early?
    reply: Line 2 gives speed × speed, not the speed.
  - kind: fix
    ask: Fix it.
    text: v = {{(2 * g * h) ** 0.5}}
    tiles:
    - t: (g * h) ** 0.5
      note: 'The half got lost: 14.1.'
    - t: 2 * (g * h) ** 0.5
      note: 'The 2 belongs inside the brackets: 28.3.'
    reply: 20 × 20 = 400, so 20 m/s.
    typed:
    - v = (2 * 10 * 20) ** 0.5
    - v = (2 * h * g) ** 0.5
    slips: []
  - kind: choice
    ask: Which check finds this at once?
    right:
    - 'The unit: m²/s² isn’t a speed'
    wrong:
    - t: 'The sign: a speed down should be minus'
      note: How fast it is has no sign.
    - t: 'The mass: it has to be in every formula'
      note: Here the mass cancels.
    reply: g × h is m/s² × m = m²/s². The root of that is m/s.
  prompt: A cart rolls down from 20 m, with no friction. It should reach 20 m/s. In the game it’s as fast as a jet.
  reference_answer: speed × speed = 2 × g × height. Then take the root.
  difficulty: 2
- key: hill-code-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - g, h, start = 10, 3.2, 6
  - v = start + (2 * g * h)**0.5
  - 'print(round(v, 1))   # 14.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: What may you add up here, speeds or energies? Which line adds the wrong ones?
    reply: Line 2 adds two speeds.
  - kind: fix
    ask: Fix it.
    text: v = ({{start**2}} + 2 * g * h)**0.5
    tiles:
    - t: start
      note: Square it first. Energies add up, and they go with speed × speed.
    - t: 2 * start
      note: Twice the speed isn’t the speed times itself.
    reply: 36 + 64 = 100, and the root of 100 is 10.
    typed:
    - v = (6**2 + 2 * g * h)**0.5
    - v = (2 * g * h + start**2)**0.5
    slips:
    - t: v = (2 * g * h)**0.5
      note: That forgets that it was moving already.
  - kind: choice
    ask: Why does the cart gain only 4 m/s?
    right:
    - It’s fast already, so it’s down sooner
    wrong:
    - t: Gravity pulls less on fast things
      note: Gravity doesn’t ask how fast a thing is.
    - t: Some of its energy turned into heat
      note: There’s no friction here.
    reply: The same energy gives less extra speed to a thing that’s already fast.
  prompt: A cart passes at 6 m/s, 3.2 m above the bottom. It should reach 10 m/s down there.
  reference_answer: 'Add speed × speed, not the speeds: 6 × 6 + 2 × 10 × 3.2 = 100.'
  difficulty: 2
  case_of: hill-code
- key: hill-code-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - start = 50 * 10 * 5
  - motion = 0.5 * 50 * 8 * 8
  - 'heat = 900   # wheels, ramp, air'
  - print(motion + heat - start)
  - '# 0.0'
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
    - With the heat, nothing is missing
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 900 J are too little to care about
      note: It’s more than a third of the 2500 J. But it isn’t lost.
    reply: 1600 + 900 = 2500.
  prompt: 'A 50 kg skater starts 5 m up and is only 8 m/s fast at the bottom. A tester says: “900 J are gone. Energy
    isn’t conserved!”'
  reference_answer: Energy isn’t used up. Friction and drag turned 900 J into heat.
  difficulty: 2
  case_of: hill-code
- key: keep-energy-recall-1
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Energy is never made or {{used up}}. It only changes its {{form}}. Friction, for example, turns motion into
    {{heat}}.
  decoys:
  - mass
  - stored
  - height
  prompt: What does conservation of energy say?
  reference_answer: The total stays the same. Only the form changes.
  difficulty: 1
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
  dimension: recall
  format: blanks
  text: Only g and the {{height}} count. The {{shape}} of the slide makes no difference, and the {{mass}} cancels.
  decoys:
  - color
  - energy
  prompt: You slide down from rest, without friction. What decides your speed at the bottom?
  reference_answer: speed × speed = 2 × g × height.
  difficulty: 1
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

## Find it, fix it, say why {#together}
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
