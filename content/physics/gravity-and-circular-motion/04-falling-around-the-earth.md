---
slug: falling-around-the-earth
title: Falling around the Earth
objectives:
- Say why a satellite falls all the time and never lands
- Work out the speed for a circle around a small planet
- Explain why astronauts float although gravity pulls on them
concepts:
- orbits
- weightlessness
exercises:
- key: speed-for-a-circle
  concept: orbits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a planet with a radius of 4 m and g = 1 m/s².'
  - On the circle, speed × speed ÷ 4 has to be 1. So speed × speed = 4, and the speed is 2 m/s.
  - The mass isn’t in there. And slower than 2 m/s means it falls to the ground.
  parts:
  - kind: number
    ask: Which speed does it need, in m/s?
    right: 10
    reply: 10 × 10 ÷ 50 = 2.
    slips:
    - t: 100
      note: That’s speed × speed. Take the root.
    - t: 2
      note: That’s the acceleration. What speed gives it on this circle?
    - t: 25
      note: speed × speed = g × radius. Multiply, don’t divide.
  - kind: number
    ask: And a ship with 3 times the mass, in m/s?
    right: 10
    reply: The mass cancels, as it does for falling crates.
    slips:
    - t: 30
      note: It’s pulled harder, and it’s harder to turn. What’s left of the mass?
    - t: 3.3333
      note: More mass, but also more pull. They cancel.
  - kind: choice
    ask: A ship leaves level at only 5 m/s. What happens?
    right:
    - It falls to the ground
    wrong:
    - t: It circles, only more slowly
      note: At 5 m/s the circle needs 4 times less than gravity gives. Gravity bends its path down to the ground.
    - t: It flies off into space
      note: For that it would have to be faster, not slower.
    reply: 'Too slow: it falls faster than the ground bends away.'
  prompt: A tiny moon in your game has a radius of 50 m and no air. g is 2 m/s² there. A ship should circle just
    above the ground, with its engine off.
  reference_answer: 'Gravity has to be just right for the circle: speed × speed ÷ 50 = 2. So speed × speed = 100,
    and the speed is 10 m/s. The mass cancels.'
  difficulty: 2
- key: speed-for-a-circle-2
  concept: orbits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a planet with a radius of 4 m and g = 1 m/s².'
  - On the circle, speed × speed ÷ 4 has to be 1. So speed × speed = 4, and the speed is 2 m/s.
  - The mass isn’t in there. And slower than 2 m/s means it falls to the ground.
  parts:
  - kind: number
    ask: Which speed does it need, in m/s?
    right: 20
    reply: 20 × 20 ÷ 80 = 5.
    slips:
    - t: 400
      note: That’s speed × speed. Take the root.
    - t: 5
      note: That’s the acceleration. What speed gives it on this circle?
    - t: 16
      note: speed × speed = g × radius. Multiply, don’t divide.
  - kind: number
    ask: And a ship with 2 times the mass, in m/s?
    right: 20
    reply: The mass cancels, as it does for falling crates.
    slips:
    - t: 40
      note: It’s pulled harder, and it’s harder to turn. What’s left of the mass?
    - t: 10
      note: More mass, but also more pull. They cancel.
  - kind: choice
    ask: A ship leaves level at only 10 m/s. What happens?
    right:
    - It falls to the ground
    wrong:
    - t: It circles, only more slowly
      note: At 10 m/s the circle needs 4 times less than gravity gives. Gravity bends its path down to the ground.
    - t: It flies off into space
      note: For that it would have to be faster, not slower.
    reply: 'Too slow: it falls faster than the ground bends away.'
  prompt: A small planet in your game has a radius of 80 m and no air. g is 5 m/s² there. A ship should circle just
    above the ground, with its engine off.
  reference_answer: 'Gravity has to be just right for the circle: speed × speed ÷ 80 = 5. So speed × speed = 400,
    and the speed is 20 m/s. The mass cancels.'
  difficulty: 2
  case_of: speed-for-a-circle
- key: speed-for-a-circle-3
  concept: orbits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a planet with a radius of 4 m and g = 1 m/s².'
  - On the circle, speed × speed ÷ 4 has to be 1. So speed × speed = 4, and the speed is 2 m/s.
  - The mass isn’t in there. And slower than 2 m/s means it falls to the ground.
  parts:
  - kind: number
    ask: Which speed does it need, in m/s?
    right: 30
    reply: 30 × 30 ÷ 225 = 4.
    slips:
    - t: 900
      note: That’s speed × speed. Take the root.
    - t: 4
      note: That’s the acceleration. What speed gives it on this circle?
    - t: 56.25
      note: speed × speed = g × radius. Multiply, don’t divide.
  - kind: number
    ask: And a ship with 5 times the mass, in m/s?
    right: 30
    reply: The mass cancels, as it does for falling crates.
    slips:
    - t: 150
      note: It’s pulled harder, and it’s harder to turn. What’s left of the mass?
    - t: 6
      note: More mass, but also more pull. They cancel.
  - kind: choice
    ask: A ship leaves level at only 15 m/s. What happens?
    right:
    - It falls to the ground
    wrong:
    - t: It circles, only more slowly
      note: At 15 m/s the circle needs 4 times less than gravity gives. Gravity bends its path down to the ground.
    - t: It flies off into space
      note: For that it would have to be faster, not slower.
    reply: 'Too slow: it falls faster than the ground bends away.'
  prompt: An ice planet in your game has a radius of 225 m and no air. g is 4 m/s² there. A ship should circle just
    above the ground, with its engine off.
  reference_answer: 'Gravity has to be just right for the circle: speed × speed ÷ 225 = 4. So speed × speed = 900,
    and the speed is 30 m/s. The mass cancels.'
  difficulty: 2
  case_of: speed-for-a-circle
- key: land-circle-or-climb
  concept: orbits
  kind: check
  dimension: application
  format: sort
  groups:
    Lands:
    - 8 m/s
    - 15 m/s
    Never lands:
    - 20 m/s
    - 24 m/s
  replies:
  - piece: 15 m/s
    note: It gets further around than 8 m/s does, but it still falls faster than the ground bends away.
  - piece: 24 m/s
    note: Too fast for the circle, so it climbs away from the ground at first.
  prompt: On an airless planet, a circle just above the hills needs 20 m/s. Each ball is shot out level from a hill.
    Sort them.
  reference_answer: Below 20 m/s the ball comes down. At 20 it circles. Faster, its path is wider than the circle.
  difficulty: 2
- key: land-circle-or-climb-2
  concept: orbits
  kind: check
  dimension: application
  format: sort
  groups:
    Needs it:
    - Gravity
    - Enough sideways speed
    Doesn’t need it:
    - An engine that runs all the time
    - Air under it
  replies:
  - piece: Gravity
    note: Without it, nothing would turn the station. It would leave in a straight line.
  - piece: An engine that runs all the time
    note: Nothing slows it down up there, so its speed stays.
  prompt: A station circles the Earth, far above the air. What does it need to stay on its circle?
  reference_answer: Speed to keep missing the ground, and gravity to bend the path. That’s all.
  difficulty: 2
  case_of: land-circle-or-climb
- key: land-circle-or-climb-3
  concept: orbits
  kind: check
  dimension: application
  format: sort
  groups:
    'True':
    - Gravity pulls it all the time
    - It’s falling around the Earth
    'False':
    - It’s too far away to be pulled
    - An outward force holds it up
  replies:
  - piece: It’s falling around the Earth
    note: A fall with enough sideways speed never reaches the ground.
  - piece: An outward force holds it up
    note: If one balanced gravity, the net force would be 0, and the Moon would fly straight on.
  prompt: Which of these are true for the Moon on its way around the Earth?
  reference_answer: The Moon does on a big circle what a station does on a small one.
  difficulty: 2
  case_of: land-circle-or-climb
- key: what-the-scale-shows
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  solved:
  - Mass and g haven’t changed.
  - A scale shows how hard you press on it.
  - Can you press on something that falls as fast as you?
  parts:
  - kind: number
    ask: How hard does gravity pull on the person now, in N?
    right: 600
    reply: 60 × 10 = 600, falling or not.
    slips:
    - t: 0
      note: Falling doesn’t switch gravity off. It’s why they fall.
    - t: 60
      note: That’s the mass, in kg.
  - kind: number
    ask: What does the scale show, in N?
    right: 0
    reply: Person and scale fall together, so neither presses on the other.
    slips:
    - t: 600
      note: That’s what it shows when a floor holds it up. What holds it up now?
    - t: 60
      note: A scale shows how hard you press on it. Do you press at all?
  prompt: Ada has a mass of 60 kg and stands on a scale in a drop tower. Gravity pulls with 10 N on each kilogram.
    The cabin is let go and falls freely, without air.
  reference_answer: 'Gravity pulls with 60 × 10 = 600 N. But the scale falls just as fast as the person, so nothing
    presses on it: it shows 0.'
  difficulty: 2
- key: what-the-scale-shows-2
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  solved:
  - Mass and g haven’t changed.
  - A scale shows how hard you press on it.
  - Can you press on something that falls as fast as you?
  parts:
  - kind: number
    ask: How hard does gravity pull on the person now, in N?
    right: 800
    reply: 80 × 10 = 800, falling or not.
    slips:
    - t: 0
      note: Falling doesn’t switch gravity off. It’s why they fall.
    - t: 80
      note: That’s the mass, in kg.
  - kind: number
    ask: What does the scale show, in N?
    right: 0
    reply: Person and scale fall together, so neither presses on the other.
    slips:
    - t: 800
      note: That’s what it shows when a floor holds it up. What holds it up now?
    - t: 80
      note: A scale shows how hard you press on it. Do you press at all?
  prompt: Bo has a mass of 80 kg and stands on a scale in a plane. Gravity pulls with 10 N on each kilogram. For
    20 seconds the plane flies the path of a thrown ball, just as if only gravity acted.
  reference_answer: 'Gravity pulls with 80 × 10 = 800 N. But the scale falls just as fast as the person, so nothing
    presses on it: it shows 0.'
  difficulty: 2
  case_of: what-the-scale-shows
- key: what-the-scale-shows-3
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  solved:
  - Mass and g haven’t changed.
  - A scale shows how hard you press on it.
  - Can you press on something that falls as fast as you?
  parts:
  - kind: number
    ask: How hard does gravity pull on the person now, in N?
    right: 435
    reply: 50 × 8.7 = 435, falling or not.
    slips:
    - t: 0
      note: Falling doesn’t switch gravity off. It’s why they fall.
    - t: 50
      note: That’s the mass, in kg.
  - kind: number
    ask: What does the scale show, in N?
    right: 0
    reply: Person and scale fall together, so neither presses on the other.
    slips:
    - t: 435
      note: That’s what it shows when a floor holds it up. What holds it up now?
    - t: 50
      note: A scale shows how hard you press on it. Do you press at all?
  prompt: Cleo has a mass of 50 kg and stands on a scale in the space station. Gravity pulls with 8.7 N on each
    kilogram. The station circles the Earth with its engines off.
  reference_answer: 'Gravity pulls with 50 × 8.7 = 435 N. But the scale falls just as fast as the person, so nothing
    presses on it: it shows 0.'
  difficulty: 2
  case_of: what-the-scale-shows
- key: gravity-and-floating
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “under water there’s no gravity, because you float.”'
  - 'Drop a stone in: it sinks. So gravity is there, and something else holds you up.'
  - 'Ask two questions: is there a pull? And does anything push back?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Air and gravity are two different things.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which place breaks it?
    right:
    - The Moon
    wrong:
    - t: A spot far away from every star and planet
      note: No air and hardly any gravity. The claim fits.
    - t: Your room
      note: There is air, so the claim says nothing about it.
    reply: No air, and a dropped hammer falls all the same.
  prompt: '**Claim:** where there’s no air, there’s no gravity.'
  reference_answer: Gravity comes from mass. It pulls through empty space as well.
  difficulty: 2
- key: gravity-and-floating-2
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “under water there’s no gravity, because you float.”'
  - 'Drop a stone in: it sinks. So gravity is there, and something else holds you up.'
  - 'Ask two questions: is there a pull? And does anything push back?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: All the time, and almost as hard as on the ground.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Without that pull, nothing would bend their path into a circle
    wrong:
    - t: The air in the station presses them down
      note: Air presses from all sides. It has nothing to do with the orbit.
    - t: The station pulls them along with it
      note: They float free. Nothing ties them to the station.
    reply: The pull keeps the astronaut on the same circle as the station.
  prompt: '**Claim:** gravity pulls on an astronaut who floats in the space station.'
  reference_answer: Both circle the Earth, and only gravity can turn them.
  difficulty: 2
  case_of: gravity-and-floating
- key: gravity-and-floating-3
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “under water there’s no gravity, because you float.”'
  - 'Drop a stone in: it sinks. So gravity is there, and something else holds you up.'
  - 'Ask two questions: is there a pull? And does anything push back?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: A scale doesn’t measure gravity. It measures how hard you press.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which case breaks it?
    right:
    - You jump off a wall with the scale tied to your feet
    wrong:
    - t: You float far away from every planet
      note: There it’s 0, and there’s hardly any pull. The claim fits.
    - t: You stand still on the scale in your bathroom
      note: There it doesn’t show 0.
    reply: In the air gravity pulls you down, and you don’t press on the scale.
  prompt: '**Claim:** if a scale under you shows 0, no gravity is pulling on you.'
  reference_answer: Falling together with the scale gives 0, with full gravity.
  difficulty: 2
  case_of: gravity-and-floating
- key: orbit-trouble
  concept: orbits
  kind: check
  dimension: application
  format: steps
  code:
  - 'g, r = 10, 40   # m/s², m'
  - v = g * r
  - 'print(v)        # 400'
  solved:
  - 'A smaller one: g = 1 and r = 9. By hand: √9 = 3 m/s.'
  - What does the code say for these numbers? 9 would mean that the root is missing.
  - 'For directions, try a ship below the planet: the pull has to point up.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: What unit should v have? Which line gives another one?
    reply: Line 2 gives m²/s². That’s a speed times itself.
  - kind: fix
    ask: Fix it.
    text: v = ({{g * r}}) ** 0.5
    tiles:
    - t: g / r
      note: The units don’t fit. That’s only 0.5.
    - t: g + r
      note: m/s² and m can’t be added.
    reply: 20 × 20 ÷ 40 = 10, just what gravity gives.
    typed:
    - v = (10 * 40) ** 0.5
    - v = (r * g) ** 0.5
    slips:
    - t: v = g * r / 2
      note: Half of it isn’t the root of it.
  - kind: choice
    ask: Why did the ship fly off at 400 m/s?
    right:
    - Gravity is far too weak to bend such a fast path into the circle
    wrong:
    - t: Gravity ends just above the ground
      note: It gets weaker only slowly, and it never just stops.
    - t: The ship is too light
      note: The mass cancels.
    reply: At 400 m/s this circle would need 4000 m/s².
  prompt: On a planet with a radius of 40 m, a ship should circle just above the ground. In the game it shoots off
    into space.
  reference_answer: 'speed × speed ÷ radius = g, so the speed is the root of g × radius: 20 m/s.'
  difficulty: 2
- key: orbit-trouble-2
  concept: orbits
  kind: check
  dimension: application
  format: steps
  code:
  - 'y = -5      # planet is at 0'
  - 'pull = -10  # up is plus'
  - 'print(pull) # -10'
  solved:
  - 'A smaller one: g = 1 and r = 9. By hand: √9 = 3 m/s.'
  - What does the code say for these numbers? 9 would mean that the root is missing.
  - 'For directions, try a ship below the planet: the pull has to point up.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Where’s the planet, seen from the satellite? Which line pulls another way?
    reply: Line 2 always pulls down the screen.
  - kind: fix
    ask: Fix it.
    text: 'pull = {{-10 * y / abs(y)}}  # up is plus'
    tiles:
    - t: -10 * abs(y)
      note: That still points down, and far too hard.
    - t: 10 * y / abs(y)
      note: That pushes it away from the planet on both sides.
    reply: Below the planet the pull is up, above it down.
    typed:
    - pull = 10 * -y / abs(y)
    - pull = -10 * (y / abs(y))
    slips:
    - t: pull = 10
      note: Right below the planet, and wrong above it. Let y decide.
  - kind: choice
    ask: Which way does gravity pull in an orbit?
    right:
    - Toward the center of the planet, from every side
    wrong:
    - t: Always down the screen
      note: People in Australia don’t fall off the Earth either.
    - t: Along the path, so the satellite keeps its speed
      note: It pulls across the path. The speed stays by itself.
    reply: “Down” means toward the center.
  prompt: A satellite passes below the planet and then falls off the bottom of the screen.
  reference_answer: At y = −5 the planet is above the satellite, so the pull is +10.
  difficulty: 2
  case_of: orbit-trouble
- key: orbit-trouble-3
  concept: orbits
  kind: check
  dimension: application
  format: steps
  code:
  - 'def circle_speed(mass, g, r):'
  - '    return (g * r) ** 0.5'
  - v = circle_speed(900, 5, 20)
  - 'print(v)   # 10.0'
  solved:
  - 'A smaller one: g = 1 and r = 9. By hand: √9 = 3 m/s.'
  - What does the code say for these numbers? 9 would mean that the root is missing.
  - 'For directions, try a ship below the planet: the pull has to point up.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The mass cancels in an orbit
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The heavy one has the stronger engine
      note: Both have their engines off.
    reply: The mass isn’t used, and that’s right.
  prompt: 'In the game, a heavy station and a small satellite circle at the same speed. A tester says: “The heavy
    one must go faster, or it falls.”'
  reference_answer: 'Mass cancels: speed × speed ÷ radius = g holds for both.'
  difficulty: 2
  case_of: orbit-trouble
- key: floating-trouble
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  code:
  - 'r, h = 6400, 400   # km'
  - share = (r / (r + h)) ** 2
  - g = round(10 * share, 1)
  - 'print(g)           # 8.9'
  solved:
  - 'A smaller one: a planet with r = 3 and a ship at h = 3. From the center it’s 6, twice as far.'
  - 'Twice as far means a quarter: (3 ÷ 6)² = 0.25.'
  - If a code gives more than 1, it says that gravity grows as you leave.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Everything there falls together
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The station is far too low for anything to float
      note: It flies high enough. Floating doesn’t depend on the height.
    reply: With the exact 9.8 on the ground, it’s 8.7.
  prompt: 'At the space station, the game uses g = 8.9. A tester says: “But people float there, so it must be 0.”'
  reference_answer: Gravity is still strong up there. It keeps the station on its circle, with everybody in it.
  difficulty: 2
- key: floating-trouble-2
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  code:
  - mass, g = 60, 10
  - 'a = -10   # the lift, up is plus'
  - scale = mass * g
  - 'print(scale)   # 600'
  solved:
  - 'A smaller one: a planet with r = 3 and a ship at h = 3. From the center it’s 6, twice as far.'
  - 'Twice as far means a quarter: (3 ÷ 6)² = 0.25.'
  - If a code gives more than 1, it says that gravity grows as you leave.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Who uses the acceleration of the lift? Which line should, and doesn’t?
    reply: Line 3 acts as if the lift stood still.
  - kind: choice
    ask: What does the scale show in a lift at a steady speed?
    right:
    - 600 N, as at rest
    wrong:
    - t: 0, because it moves
      note: Moving isn’t enough. Without acceleration, a is 0.
    - t: More than 600 N
      note: That’s while it speeds up on its way up.
    reply: Only the acceleration counts, not the speed.
  prompt: The cable of a lift is let go, and the lift falls freely. The scale inside still shows 600 N.
  reference_answer: The scale shows mass × (g + a). In free fall a is −10, and nothing is left.
  difficulty: 2
  case_of: floating-trouble
- key: floating-trouble-3
  case_of: floating-trouble
  concept: weightlessness
  kind: check
  dimension: application
  format: steps
  code:
  - 'r, h = 6400, 400   # km'
  - share = (r / h) ** 2
  - 'print(share)       # 256.0'
  solved:
  - 'A smaller one: a planet with r = 3 and a ship at h = 3. From the center it’s 6, twice as far.'
  - 'Twice as far means a quarter: (3 ÷ 6)² = 0.25.'
  - If a code gives more than 1, it says that gravity grows as you leave.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: From where does gravity count the distance? Which line counts from somewhere else?
    reply: Line 2 uses the height above the ground.
  - kind: choice
    ask: Why does 400 km change so little?
    right:
    - The center is 6400 km away already
    wrong:
    - t: Gravity is the same everywhere in space
      note: It does get weaker, only slowly at first.
    - t: Gravity needs air, and there’s a little left
      note: Gravity doesn’t need air.
    reply: 6800 instead of 6400 km isn’t much further.
  prompt: In the game, gravity at the space station is 256 times as strong as on the ground.
  reference_answer: Gravity counts from the center of the Earth. That makes it almost 90% as strong up there.
  difficulty: 2
- key: orbit-recall-a
  concept: orbits
  kind: end_check
  stage: recall
  dimension: application
  prompt: A planet without air needs 30 m/s for a circle just above the ground. You shoot three balls level.
  reference_answer: Both balls fall. The faster one moves sideways so fast that the ground bends away just as quickly.
  difficulty: 1
  format: blanks
  text: At 20 m/s the ball {{lands}}. At 30 m/s it {{falls all the way around}}. What pulls on the second ball is
    {{gravity alone}}.
  decoys:
  - flies straight on
  - its own speed
- key: orbit-recall-b
  concept: orbits
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 30
  tolerance: 0
  unit: m/s
  prompt: On a planet without air, g is 9 m/s² and the radius is 100 m. How fast must a ball be to circle just above
    the ground, in m/s?
  reference_answer: speed × speed = 9 × 100 = 900, so 30 m/s.
  difficulty: 1
- key: orbit-apply-a
  concept: orbits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 6
  tolerance: 0
  unit: m/s²
  prompt: A moon circles at 30 m/s, 150 m from the center of its planet. What is g at that distance, in m/s²?
  reference_answer: 'Gravity gives all of the inward acceleration: 900 ÷ 150 = 6 m/s².'
  difficulty: 2
- key: orbit-distinguish-a
  concept: orbits
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Gravity alone:
    - A satellite around Mars
    - The Earth around the Sun
    Something that touches:
    - A train in a flat bend
    - A gondola of a chain carousel
  replies:
  - piece: A train in a flat bend
    note: Gravity pulls it down. Sideways, the rails push.
  prompt: What gives the force toward the center?
  reference_answer: In an orbit it’s gravity alone. On the ground something has to touch.
  difficulty: 3
- key: orbit-transfer-a
  concept: orbits
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It falls closer to the Earth
    correct: true
  - text: It stays on its circle and only takes longer
    note: On the same circle, gravity is now more than it needs. Its path bends inward.
  - text: It climbs away from the Earth
    note: That takes more speed, not less.
  prompt: A satellite fires its engine for a moment, straight against its motion. What happens to it next?
  reference_answer: Less sideways speed means that it falls closer to the Earth. That’s how capsules come home.
  difficulty: 3
- key: float-recall-a
  concept: weightlessness
  kind: end_check
  stage: recall
  dimension: application
  prompt: A teammate sets g = 0 for the space station, “because people float there”.
  reference_answer: Gravity up there is almost 90% as strong as on the ground. It bends the path of the station
    and of everyone in it.
  difficulty: 1
  format: blanks
  text: Now the station {{leaves its circle}}. The real g up there is about {{9 m/s²}}. People float because they
    {{fall together}} with the station.
  decoys:
  - stays on its circle
  - 0.9 m/s²
  - weigh less
- key: float-recall-b
  concept: weightlessness
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 0
  tolerance: 0
  unit: N
  prompt: A lift of 300 kg falls freely with a 40 kg child standing on a scale inside. What does the scale show,
    in N?
  reference_answer: 'Nothing presses on it, because child and scale fall together: 0.'
  difficulty: 1
- key: float-apply-a
  concept: weightlessness
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 609
  tolerance: 0
  unit: N
  prompt: At the space station, gravity pulls with 8.7 N on each kilogram. How hard does it pull on an astronaut
    with a mass of 70 kg, in N?
  reference_answer: 70 × 8.7 = 609 N, although they float.
  difficulty: 2
- key: float-distinguish-a
  concept: weightlessness
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Float:
    - In a cabin that falls freely in a drop tower
    - In a capsule around the Moon, engine off
    Feel a weight:
    - In a base on the Moon
    - In a rocket just lifting off
  replies:
  - piece: In a base on the Moon
    note: The ground holds you up, so you feel a weight. It’s about a sixth of the one on Earth.
  prompt: Would you float there, or feel your weight?
  reference_answer: You float whenever you and everything around you fall freely.
  difficulty: 3
- key: float-transfer-a
  concept: weightlessness
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It stops squirting out
    correct: true
  - text: It squirts out harder than before
    note: Falling together means less pressing, not more.
  - text: It rises and leaves through the top
    note: It falls exactly as fast as the bottle does.
  prompt: You make a small hole near the bottom of a bottle of water. Water squirts out. Then you let the bottle
    fall. What does the water do while it falls?
  reference_answer: Water and bottle fall together, so the water no longer presses on the hole.
  difficulty: 3
- key: orbit-connect-a
  concept: orbits
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: Your game now uses v = (g * r) ** 0.5 for a circle near the ground. You have one test left. Which one
    checks the formula best?
  reference_answer: g = 10 and r = 90 should give 30 m/s, because 30 × 30 ÷ 90 = 10.
  difficulty: 3
  format: choice
  options:
  - text: A planet you worked out by hand
    correct: true
  - text: A planet with a prettier picture
    note: The formula only uses g and the radius.
  - text: A second ship with another mass
    note: The mass isn’t in the formula, so nothing can change.
---

## Shoot it faster {#orbit}
<!-- locator: Idea 1 -->
<!-- concept: orbits -->
<!-- short -->

The last level of your game is in space. Before you build it, try an old thought of Isaac Newton’s.

<!-- figure: 1 -->

### How far around?
Start slowly, then make the shot faster.

<!-- figure: 2 -->

### Falling, and missing
What one second looks like close to the ground, without air.

<!-- figure: 3 -->

<!-- task: speed-for-a-circle -->

<!-- task: land-circle-or-climb -->

## Why do they float? {#float}
<!-- locator: Idea 2 -->
<!-- concept: weightlessness -->
<!-- short -->

### Up at the space station
Everybody has seen the videos: cups, hair and people float around.

<!-- figure: 1 -->

### Falling together
A scale shows how hard you press on it.

<!-- figure: 2 -->

<!-- task: what-the-scale-shows -->

<!-- task: gravity-and-floating -->

### Not quite empty

<!-- figure: 3 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: orbits -->
<!-- short -->

<!-- task: orbit-trouble -->

<!-- task: floating-trouble -->

### Tell a friend
An orbit is a fall that keeps missing the ground. Astronauts float because they and their station fall together, and gravity up there is almost as strong as here.

Next: a player swings a ball on a string and lets it go. In your game it flies somewhere it never should.

## A fall that never lands {#full-orbit}
<!-- locator: Full text -->

Shoot a ball sideways from a very high tower, far above the air. It lands. Shoot faster, and it lands further away. But the Earth is round, so the ground bends away under the ball. Close to the ground, the surface drops by about 5 m over a distance of 8 km. And a ball falls about 5 m in its first second. So at about **8 km per second**, it falls exactly as fast as the ground bends away. It never lands.

That’s an **orbit**: free fall with enough sideways speed. No engine is needed, and nothing holds the satellite up.

It’s also the circle of the last lesson. The force toward the center is gravity, so speed × speed ÷ radius = g. In a game with a small planet, say g = 10 m/s² and a radius of 40 m, the speed is the root of 400, which is 20 m/s. The mass cancels once more: a heavy station and a light screw circle at the same speed.

Count the radius from the center of the planet, not from the ground.

## Why astronauts float {#full-float}
<!-- locator: Full text -->

The space station flies about 400 km up. Gravity gets weaker with the distance from the **center** of the Earth, and that is 6371 km below the ground. So the station is only a little further away: (6371 ÷ 6771) × (6371 ÷ 6771) ≈ 0.885. Gravity there is almost 90% as strong as here, about 8.7 instead of 9.8 N on each kilogram.

So why do people float? You feel your weight because a floor pushes back. In the station, the floor falls around the Earth just as fast as the people do. Nothing presses on anything. A scale would show 0, although gravity pulls with hundreds of newtons.

You can have the same on Earth for a moment: in a drop tower, in a plane that flies the path of a thrown ball, or each time you jump.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Even at 400 km a little air is left. It slows the station, so it sinks slowly, and from time to time an engine has to push it back up.

Most orbits aren’t perfect circles. If a ship is a bit faster than the circle needs, its path becomes longer on one side, an ellipse. Much faster, about 1.4 times the speed of the circle, and it never comes back.

“g stays the same” is fine for jumps and for circles close to the ground. Far out it isn’t: twice as far from the center, gravity is only a quarter as strong.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Satellites and Kepler’s Laws](https://openstax.org/books/college-physics-2e/pages/6-6-satellites-and-keplers-laws-an-argument-for-simplicity) in College Physics 2e by OpenStax, a free textbook.
- [Gravity and Orbits](https://phet.colorado.edu/en/simulations/gravity-and-orbits) by PhET, where you can switch gravity off and see what happens.
- [What is microgravity?](https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/) by NASA, on floating in space and in drop towers.
