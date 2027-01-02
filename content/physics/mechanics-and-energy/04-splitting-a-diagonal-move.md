---
slug: splitting-a-diagonal-move
title: Splitting a diagonal move
objectives:
- Split a slanted move into a sideways part and an up part
- Put two parts back together into one speed
- Choose between sine and cosine, and check the choice
concepts:
- rebuilding-a-move
- motion-components
exercises:
- key: split-the-throw
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 m/s at 20° from the ground, with cos 20° ≈ 0.94 and sin 20° ≈ 0.34.'
  - 'Sideways touches the angle, so it gets the cosine: 100 × 0.94 = 94.'
  - 'Up lies across from the angle, so it gets the sine: 100 × 0.34 = 34.'
  - If the angle sits at straight up instead, the two swap.
  parts:
  - kind: number
    ask: How fast does it go sideways, in m/s?
    right: 8
    reply: 'The sideways part is next to the angle: 10 × 0.8 = 8.'
    slips:
    - t: 6
      note: Cosine belongs to the side next to the angle, sine to the side across from it. The angle sits at the
        ground.
    - t: 10
      note: That’s the speed along the slanted path.
  - kind: number
    ask: How fast does it go up, in m/s?
    right: 6
    reply: 10 × 0.6 = 6.
    slips:
    - t: 8
      note: That’s the sideways part. Take the other one of the two.
    - t: 2
      note: The parts don’t simply add up to the whole. Use the other number.
  prompt: A ball leaves at 10 m/s, 37° away from the ground. cos 37° ≈ 0.8, sin 37° ≈ 0.6.
  reference_answer: 'The sideways part lies next to the angle: 10 × 0.8 = 8 m/s. The up part lies across from it:
    10 × 0.6 = 6 m/s.'
  difficulty: 2
- key: split-the-throw-2
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 m/s at 20° from the ground, with cos 20° ≈ 0.94 and sin 20° ≈ 0.34.'
  - 'Sideways touches the angle, so it gets the cosine: 100 × 0.94 = 94.'
  - 'Up lies across from the angle, so it gets the sine: 100 × 0.34 = 34.'
  - If the angle sits at straight up instead, the two swap.
  parts:
  - kind: number
    ask: How fast does it go sideways, in m/s?
    right: 12
    reply: 'The sideways part is next to the angle: 20 × 0.6 = 12.'
    slips:
    - t: 16
      note: Cosine belongs to the side next to the angle, sine to the side across from it. The angle sits at the
        ground.
    - t: 20
      note: That’s the speed along the slanted path.
  - kind: number
    ask: How fast does it go up, in m/s?
    right: 16
    reply: 20 × 0.8 = 16.
    slips:
    - t: 12
      note: That’s the sideways part. Take the other one of the two.
    - t: 8
      note: The parts don’t simply add up to the whole. Use the other number.
  prompt: A flare leaves at 20 m/s, 53° away from the ground. cos 53° ≈ 0.6, sin 53° ≈ 0.8.
  reference_answer: 'The sideways part lies next to the angle: 20 × 0.6 = 12 m/s. The up part lies across from it:
    20 × 0.8 = 16 m/s.'
  difficulty: 2
  case_of: split-the-throw
- key: split-the-throw-3
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 m/s at 20° from the ground, with cos 20° ≈ 0.94 and sin 20° ≈ 0.34.'
  - 'Sideways touches the angle, so it gets the cosine: 100 × 0.94 = 94.'
  - 'Up lies across from the angle, so it gets the sine: 100 × 0.34 = 34.'
  - If the angle sits at straight up instead, the two swap.
  parts:
  - kind: number
    ask: How fast does it go sideways, in m/s?
    right: 4.2
    reply: 'The sideways part is across from the angle: 10 × 0.42 = 4.2.'
    slips:
    - t: 9.1
      note: Cosine belongs to the side next to the angle, sine to the side across from it. The angle sits at straight
        up.
    - t: 10
      note: That’s the speed along the slanted path.
  - kind: number
    ask: How fast does it go up, in m/s?
    right: 9.1
    reply: 10 × 0.91 = 9.1.
    slips:
    - t: 4.2
      note: That’s the sideways part. Take the other one of the two.
    - t: 5.8
      note: The parts don’t simply add up to the whole. Use the other number.
  prompt: A frog leaves at 10 m/s, 25° away from straight up. cos 25° ≈ 0.91, sin 25° ≈ 0.42.
  reference_answer: 'The up part lies next to the angle: 10 × 0.91 = 9.1 m/s. The sideways part lies across from
    it: 10 × 0.42 = 4.2 m/s.'
  difficulty: 2
  case_of: split-the-throw
- key: split-the-throw-4
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 m/s at 20° from the ground, with cos 20° ≈ 0.94 and sin 20° ≈ 0.34.'
  - 'Sideways touches the angle, so it gets the cosine: 100 × 0.94 = 94.'
  - 'Up lies across from the angle, so it gets the sine: 100 × 0.34 = 34.'
  - If the angle sits at straight up instead, the two swap.
  parts:
  - kind: number
    ask: How fast does it go sideways, in m/s?
    right: 4
    reply: 'The sideways part is next to the angle: 5 × 0.8 = 4.'
    slips:
    - t: 3
      note: Cosine belongs to the side next to the angle, sine to the side across from it. The angle sits at the
        ground.
    - t: 5
      note: That’s the speed along the slanted path.
  - kind: number
    ask: How fast does it go up, in m/s?
    right: 3
    reply: 5 × 0.6 = 3.
    slips:
    - t: 4
      note: That’s the sideways part. Take the other one of the two.
    - t: 1
      note: The parts don’t simply add up to the whole. Use the other number.
  prompt: A dart leaves at 5 m/s, 37° away from the ground. cos 37° ≈ 0.8, sin 37° ≈ 0.6.
  reference_answer: 'The sideways part lies next to the angle: 5 × 0.8 = 4 m/s. The up part lies across from it:
    5 × 0.6 = 3 m/s.'
  difficulty: 2
  case_of: split-the-throw
- key: the-other-part
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -5
    - 5
    y:
    - -5
    - 5
    names:
    - sideways
    - up
  solved:
  - 'A smaller one: speed 13, sideways part −5, moving down.'
  - The missing part squared is 13² − 5² = 144, so its size is 12.
  - Down is minus, so the arrow ends at [−5, −12].
  parts:
  - kind: place
    ask: Drag the tip there.
    start:
    - 1
    - 1
    right:
    - -3
    - 4
    t: A drone
    reply: 3² + 4² = 5².
    slips:
    - t:
      - -3
      - -4
      note: Right length, wrong way. It moves up.
    - t:
      - 4
      - -3
      note: The two parts are swapped. Sideways goes first.
  prompt: A drone moves at 5 m/s. Its sideways part is −3 m/s, and it’s moving up. Where does the arrow end?
  reference_answer: 5² − 3² = 16, and that’s 4². So the arrow ends at [−3, 4].
  difficulty: 2
- key: the-other-part-2
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -5
    - 5
    y:
    - -5
    - 5
    names:
    - sideways
    - up
  solved:
  - 'A smaller one: speed 13, sideways part −5, moving down.'
  - The missing part squared is 13² − 5² = 144, so its size is 12.
  - Down is minus, so the arrow ends at [−5, −12].
  parts:
  - kind: place
    ask: Drag the tip there.
    start:
    - 1
    - 1
    right:
    - 3
    - -4
    t: A diver
    reply: 4² + 3² = 5².
    slips:
    - t:
      - -3
      - -4
      note: Right length, wrong way. It moves to the right.
    - t:
      - -4
      - 3
      note: The two parts are swapped. Sideways goes first.
  prompt: A diver moves at 5 m/s. Its up part is −4 m/s, and it’s moving to the right. Where does the arrow end?
  reference_answer: 5² − 4² = 9, and that’s 3². So the arrow ends at [3, −4].
  difficulty: 2
  case_of: the-other-part
- key: the-other-part-3
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -2
    - 9
    y:
    - -2
    - 9
    names:
    - sideways
    - up
  solved:
  - 'A smaller one: speed 13, sideways part −5, moving down.'
  - The missing part squared is 13² − 5² = 144, so its size is 12.
  - Down is minus, so the arrow ends at [−5, −12].
  parts:
  - kind: place
    ask: Drag the tip there.
    start:
    - 1
    - 1
    right:
    - 6
    - 8
    t: A kite
    reply: 6² + 8² = 10².
    slips:
    - t:
      - 8
      - 6
      note: The two parts are swapped. Sideways goes first.
  prompt: A kite moves at 10 m/s. Its sideways part is 6 m/s, and it’s moving up. Where does the arrow end?
  reference_answer: 10² − 6² = 64, and that’s 8². So the arrow ends at [6, 8].
  difficulty: 2
  case_of: the-other-part
- key: cosine-or-sine
  concept: motion-components
  kind: check
  dimension: application
  format: sort
  groups:
    The cosine:
    - Sideways part, angle from the ground
    - Up part, angle from straight up
    The sine:
    - Up part, angle from the ground
    - Sideways part, angle from straight up
  replies:
  - piece: Up part, angle from straight up
    note: Now the up part is the side next to the angle.
  - piece: Sideways part, angle from straight up
    note: Now the sideways part is across from the angle.
  prompt: You know the speed and the angle. What do you multiply the speed by?
  reference_answer: Cosine for the part next to the angle, sine for the part across from it. Ask where the angle
    sits.
  difficulty: 2
- key: cosine-or-sine-2
  concept: motion-components
  kind: check
  dimension: application
  format: sort
  groups:
    More sideways:
    - A throw at 20°
    - A throw at 35°
    More up:
    - A throw at 60°
    - A throw at 80°
  replies:
  - piece: A throw at 35°
    note: Below 45° the sideways part wins.
  - piece: A throw at 60°
    note: Above 45° the up part wins.
  prompt: The angle is measured from the ground. Sort the throws by their bigger part.
  reference_answer: At 45° both parts are equal. Flatter means more sideways, steeper means more up.
  difficulty: 2
  case_of: cosine-or-sine
- key: cosine-or-sine-3
  concept: motion-components
  kind: check
  dimension: application
  format: sort
  groups:
    At 0°:
    - Everything goes sideways
    - The cosine is 1
    At 90°:
    - Everything goes up
    - The sine is 1
  replies:
  - piece: The cosine is 1
    note: All of the speed lies along the ground.
  - piece: The sine is 1
    note: All of the speed points up.
  prompt: The angle is measured from the ground. What happens at the two ends?
  reference_answer: 'Good to know for a quick check: at 0° nothing may go up, and at 90° nothing may go sideways.'
  difficulty: 2
  case_of: cosine-or-sine
- key: speed-along-the-path
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 9 m/s sideways and 12 m/s up.'
  - 'Path: 81 + 144 = 225, and the root of that is 15 m/s.'
  - After 10 s it is 12 × 10 = 120 m higher. The sideways part adds no height.
  parts:
  - kind: number
    ask: How fast is it along its path, in m/s?
    right: 10
    reply: 6² + 8² = 100, and the root of that is 10.
    slips:
    - t: 14
      note: The parts stand at a right angle, so they don’t just add up.
    - t: 100
      note: 'One step is missing: the square root.'
    - t: 2
      note: Square both, add, then take the root.
  - kind: number
    ask: How many meters higher is it after 2 s?
    right: 16
    reply: 'Only the up part counts: 8 × 2 = 16.'
    slips:
    - t: 20
      note: That’s the way along the slanted path. Only the up part climbs.
    - t: 12
      note: That’s how far it gets sideways.
    - t: 8
      note: That’s after one second.
  prompt: A glider goes 6 m/s sideways and 8 m/s up at the same time.
  reference_answer: √(6² + 8²) = √100 = 10 m/s. In 2 s it climbs 8 × 2 = 16 m.
  difficulty: 2
- key: speed-along-the-path-2
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 9 m/s sideways and 12 m/s up.'
  - 'Path: 81 + 144 = 225, and the root of that is 15 m/s.'
  - After 10 s it is 12 × 10 = 120 m higher. The sideways part adds no height.
  parts:
  - kind: number
    ask: How fast is it along its path, in m/s?
    right: 5
    reply: 3² + 4² = 25, and the root of that is 5.
    slips:
    - t: 7
      note: The parts stand at a right angle, so they don’t just add up.
    - t: 25
      note: 'One step is missing: the square root.'
    - t: 1
      note: Square both, add, then take the root.
  - kind: number
    ask: How many meters higher is it after 5 s?
    right: 20
    reply: 'Only the up part counts: 4 × 5 = 20.'
    slips:
    - t: 25
      note: That’s the way along the slanted path. Only the up part climbs.
    - t: 15
      note: That’s how far it gets sideways.
    - t: 4
      note: That’s after one second.
  prompt: A bee goes 3 m/s sideways and 4 m/s up at the same time.
  reference_answer: √(3² + 4²) = √25 = 5 m/s. In 5 s it climbs 4 × 5 = 20 m.
  difficulty: 2
  case_of: speed-along-the-path
- key: speed-along-the-path-3
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 9 m/s sideways and 12 m/s up.'
  - 'Path: 81 + 144 = 225, and the root of that is 15 m/s.'
  - After 10 s it is 12 × 10 = 120 m higher. The sideways part adds no height.
  parts:
  - kind: number
    ask: How fast is it along its path, in m/s?
    right: 13
    reply: 5² + 12² = 169, and the root of that is 13.
    slips:
    - t: 17
      note: The parts stand at a right angle, so they don’t just add up.
    - t: 169
      note: 'One step is missing: the square root.'
    - t: 7
      note: Square both, add, then take the root.
  - kind: number
    ask: How many meters higher is it after 3 s?
    right: 36
    reply: 'Only the up part counts: 12 × 3 = 36.'
    slips:
    - t: 39
      note: That’s the way along the slanted path. Only the up part climbs.
    - t: 15
      note: That’s how far it gets sideways.
    - t: 12
      note: That’s after one second.
  prompt: A rocket goes 5 m/s sideways and 12 m/s up at the same time.
  reference_answer: √(5² + 12²) = √169 = 13 m/s. In 3 s it climbs 12 × 3 = 36 m.
  difficulty: 2
  case_of: speed-along-the-path
- key: true-for-every-split
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the up part is always the smaller one.”'
  - 'Try a flat throw: it fits. Try a steep one: the up part is bigger.'
  - One case breaks the claim, so it’s “not always”. If nothing you try breaks it, ask why not.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Equal at most, if the other part is 0.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The slanted side is the longest one
    wrong:
    - t: Both parts are always above zero
      note: A part can point left or down.
    - t: The angle is always below 45°
      note: Steep moves follow the same rule.
    reply: In a right triangle, nothing is longer than the side across from the right angle.
  prompt: '**Claim:** neither part is ever bigger than the speed along the path.'
  reference_answer: A part is the share of the speed in one direction. A share is never more than the whole.
  difficulty: 2
- key: true-for-every-split-2
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the up part is always the smaller one.”'
  - 'Try a flat throw: it fits. Try a steep one: the up part is bigger.'
  - One case breaks the claim, so it’s “not always”. If nothing you try breaks it, ask why not.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever the two parts are.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The whole triangle grows by the same factor
    wrong:
    - t: Doubling any part always adds 2 m/s
      note: From 6 to 12 m/s it adds 6.
    - t: The angle doubles as well
      note: The direction stays the same. Only the size grows.
    reply: 3 and 4 give 5. 6 and 8 give 10.
  prompt: '**Claim:** if both parts double, the speed along the path doubles too.'
  reference_answer: 'The same shape, twice as big: every side doubles, the slanted one too.'
  difficulty: 2
  case_of: true-for-every-split
- key: true-for-every-split-3
  case_of: true-for-every-split
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the up part is always the smaller one.”'
  - 'Try a flat throw: it fits. Try a steep one: the up part is bigger.'
  - One case breaks the claim, so it’s “not always”. If nothing you try breaks it, ask why not.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: It holds only if one part is 0.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which move breaks it?
    right:
    - 3 m/s sideways and 4 m/s up
    wrong:
    - t: 5 m/s sideways and 0 up
      note: 5 + 0 = 5, and the path has 5 m/s. The claim fits.
    - t: 0 sideways and 2 m/s up
      note: 0 + 2 = 2 fits as well.
    reply: The path has 5 m/s, and 3 + 4 would be 7.
  prompt: '**Claim:** the speed along the path is the two parts added together.'
  reference_answer: The parts stand at a right angle. The straight way is shorter than going around the corner.
  difficulty: 2
- key: angle-trouble
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  code:
  - from math import cos, radians
  - 'angle = 60    # degrees'
  - sideways = 10 * cos(angle)
  - 'print(round(sideways, 1))   # -9.5'
  solved:
  - 'A smaller one: a throw at 90° should give sideways = 0.'
  - The code says 10 * cos(90) and prints −4.5, so that line is where the two part.
  - 'Ask what each name holds there: 90 is in degrees, and cos counts in radians.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: At 60° about half of the speed goes sideways. Which line can’t give that?
    reply: Line 3 hands degrees to a function that wants radians.
  - kind: fix
    ask: Fix it.
    text: sideways = 10 * cos({{radians(angle)}})
    tiles:
    - t: 90 - angle
      note: cos(30) still reads 30 as radians.
    - t: -angle
      note: The cosine of −60 is the same as of 60.
    reply: cos 60° = 0.5, so 5 m/s go sideways.
    typed:
    - sideways = 10 * cos(radians(60))
    - sideways = cos(radians(angle)) * 10
    slips:
    - t: sideways = -10 * cos(angle)
      note: Now it’s 9.5 and goes forward, but 60° should give half of 10.
  - kind: choice
    ask: Why did the ball fly backward?
    right:
    - 60 was read as radians
    wrong:
    - t: A cosine of an angle is negative
      note: It’s plus for every angle below 90°.
    - t: 10 m/s is too fast for the game
      note: Any speed would be turned the same way.
    reply: Python’s cos and sin count angles in radians. Turn degrees into radians first.
  prompt: A ball leaves at 10 m/s, 60° above the ground. The game throws it backward.
  reference_answer: cos wants radians. With radians(60) it gives 0.5, and the ball gets 5 m/s sideways.
  difficulty: 2
- key: angle-trouble-2
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  code:
  - from math import cos, radians, sin
  - angle = radians(30)
  - up = 10 * cos(angle)
  - 'print(round(up, 1))   # 8.7'
  solved:
  - 'A smaller one: a throw at 90° should give sideways = 0.'
  - The code says 10 * cos(90) and prints −4.5, so that line is where the two part.
  - 'Ask what each name holds there: 90 is in degrees, and cos counts in radians.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 30° is a flat leap. Should most of it go up? Which line says so?
    reply: Line 3 takes the share next to the angle. That’s the sideways one.
  - kind: fix
    ask: Fix it.
    text: up = 10 * {{sin}}(angle)
    tiles:
    - t: 1 / cos
      note: 'Dividing makes it bigger than the whole leap: 11.5.'
    - t: 2 * cos
      note: Now it’s 17.3, more than the leap itself.
    reply: 'sin 30° = 0.5: half of 10 m/s goes up.'
    typed:
    - up = sin(angle) * 10
    - up = 10 * sin(radians(30))
    slips: []
  - kind: choice
    ask: How can you catch this without a formula?
    right:
    - Flat means more sideways than up
    wrong:
    - t: The up part must always be 5
      note: Only for this leap.
    - t: A right result is always a whole number
      note: Most results aren’t.
    reply: 'Try 0°: nothing may go up. cos 0° is 1, so it can’t be the up part.'
  prompt: A frog leaps at 10 m/s, only 30° above the ground. In the game it shoots up almost to the roof.
  reference_answer: 'The angle sits at the ground, so the up part is across from it: 10 × sin 30° = 5 m/s.'
  difficulty: 2
  case_of: angle-trouble
- key: angle-trouble-3
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  code:
  - from math import cos, radians
  - angle = radians(90)
  - sideways = 10 * cos(angle)
  - 'print(round(sideways, 1))   # 0.0'
  solved:
  - 'A smaller one: a throw at 90° should give sideways = 0.'
  - The code says 10 * cos(90) and prints −4.5, so that line is where the two part.
  - 'Ask what each name holds there: 90 is in degrees, and cos counts in radians.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Straight up, nothing is left for sideways
    wrong:
    - t: The code ran to its end without an error
      note: Broken code often runs without one too.
    - t: Cosines are always small
      note: At 0° it’s 1, and the whole speed goes sideways.
    reply: At 90° from the ground all of the speed goes up.
  prompt: 'A rocket flies straight up at 10 m/s. A tester says: “sideways is 0, so the cosine must be broken.”'
  reference_answer: cos 90° is 0. A move straight up has no sideways part.
  difficulty: 2
  case_of: angle-trouble
- key: speed-from-parts
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  code:
  - 'sideways, up = 3, 4   # m/s'
  - speed = sideways + up
  - print(speed)
  solved:
  - 'A smaller one: sideways is 1, up is 1. Walk through the code.'
  - sideways + up gives 2. The real slanted way is √2, about 1.4.
  - First follow the code. Then compare with your drawing.
  parts:
  - kind: number
    ask: What does it print?
    right: 7
    slips:
    - t: 5
      note: That’s the right speed. This code works it out another way.
    - t: 25
      note: Nothing is squared in this code.
    reply: 3 + 4 = 7. The real speed is 5.
  - kind: choice
    ask: What will players notice?
    right:
    - They run faster on the diagonal
    wrong:
    - t: They run slower on the diagonal
      note: 7 is more than 5.
    - t: They run too fast in every direction
      note: With one key held, the other part is 0, and the sum is right.
    reply: With one key, 3 + 0 is right. Many games had this bug.
  prompt: The joystick points 3 to the side and 4 up. Read the code before you run it.
  reference_answer: The code adds 3 + 4 = 7. The slanted way is only √(3² + 4²) = 5, so characters run too fast,
    but only on the diagonal.
  difficulty: 2
- key: speed-from-parts-2
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  code:
  - 'sideways, up = 5, -12   # m/s'
  - squares = sideways**2 + up**2
  - speed = squares ** 0.5
  - print(speed)
  solved:
  - 'A smaller one: sideways is 1, up is 1. Walk through the code.'
  - sideways + up gives 2. The real slanted way is √2, about 1.4.
  - First follow the code. Then compare with your drawing.
  parts:
  - kind: number
    ask: What does it print?
    right: 13
    slips:
    - t: -7
      note: That’s the sum. The code squares both parts first.
    - t: 17
      note: That’s the way around the corner. Look at line 2.
    - t: 169
      note: Line 3 still takes the root.
    reply: 25 + 144 = 169, and the root is 13.
  - kind: choice
    ask: “Down is minus, so it should be slower.” What do you answer?
    right:
    - A sign says which way, not how fast
    wrong:
    - t: You’re right, take away the 12
      note: Then a dive would be slower than a walk.
    - t: The minus sign got lost by mistake
      note: 'It’s on purpose: the way down is as long as the way up.'
    reply: Squaring removes the sign, as it should.
  prompt: A diver goes 5 m/s to the right and 12 m/s down. Read the code before you run it.
  reference_answer: 25 + 144 = 169, and the root of 169 is 13. Down or up, the arrow is equally long.
  difficulty: 2
  case_of: speed-from-parts
- key: speed-from-parts-3
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  code:
  - 'sideways, up = 8, 6   # m/s'
  - speed = 10
  - height = speed * 2
  - print(height)
  solved:
  - 'A smaller one: sideways is 1, up is 1. Walk through the code.'
  - sideways + up gives 2. The real slanted way is √2, about 1.4.
  - First follow the code. Then compare with your drawing.
  parts:
  - kind: number
    ask: What does it print?
    right: 20
    slips:
    - t: 12
      note: That’s the real height. The code multiplies another number.
    - t: 16
      note: That’s how far it gets to the side.
    reply: 10 × 2 = 20. The real height is 6 × 2 = 12 m.
  - kind: choice
    ask: What is that number really?
    right:
    - The length of the slanted path
    wrong:
    - t: The way it got to the side so far
      note: That’s 8 × 2 = 16 m.
    - t: Its height after 4 s, not after 2 s
      note: That would be 24 m.
    reply: Only the up part changes the height.
  prompt: A drone flies along a slanted path for 2 s. Read the code before you run it.
  reference_answer: 'Only the up part climbs: 6 × 2 = 12 m.'
  difficulty: 2
  case_of: speed-from-parts
- key: parts-recall-1
  concept: motion-components
  kind: end_check
  stage: recall
  dimension: application
  prompt: A ramp rises at 30° from the floor. A box slides up it at 4 m/s.
  reference_answer: 'The floor touches the angle, so it gets the cosine. Climbing is across from it: 4 × 0.5 = 2
    m/s.'
  difficulty: 1
  format: blanks
  text: Its speed along the floor is 4 × {{cos 30°}}. It climbs at 4 × {{sin 30°}}, which is {{2}} m/s.
  decoys:
  - tan 30°
  - '3.5'
- key: parts-recall-2
  concept: motion-components
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 5
  tolerance: 0
  unit: m/s
  prompt: A ball flies at 10 m/s, 60° above the ground. cos 60° = 0.5. What is its sideways part, in m/s?
  reference_answer: 10 × 0.5 = 5.
  difficulty: 1
- key: parts-apply-1
  concept: motion-components
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 120
  tolerance: 0
  unit: m
  prompt: A cannon fires at 50 m/s, 37° above the ground. cos 37° ≈ 0.8, sin 37° ≈ 0.6. How many meters sideways
    does the ball get in 3 s, without drag?
  reference_answer: '50 × 0.8 = 40 m/s sideways, for 3 s: 120 m.'
  difficulty: 2
- key: parts-distinguish-1
  concept: motion-components
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Only the sideways part:
    - A push from straight behind
    - A steady wind from the front
    Only the up part:
    - Warm air rising under it
    - A lift platform pushing from below
  replies:
  - piece: Warm air rising under it
    note: It pushes straight up, so the way forward stays as it was.
  prompt: A glider moves forward and sinks. Which part does each event change?
  reference_answer: A change in one direction leaves the other part alone.
  difficulty: 3
- key: parts-transfer-1
  concept: motion-components
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 80
  tolerance: 0
  unit: m
  prompt: A road climbs at 6° above level ground. sin 6° ≈ 0.1. You ride 800 m along the road. How many meters higher
    are you?
  reference_answer: 'The height is across from the angle: 800 × 0.1 = 80 m.'
  difficulty: 3
- key: whole-recall-1
  concept: rebuilding-a-move
  kind: end_check
  stage: recall
  dimension: application
  prompt: A hiker ends 5 km east and 12 km north of camp. Put the steps to the straight way back in order.
  reference_answer: Square each part, add the squares, and take the root last.
  difficulty: 1
  format: order
  items:
  - 5² = 25 and 12² = 144
  - 25 + 144 = 169
  - √169 = 13 km
- key: whole-recall-2
  concept: rebuilding-a-move
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 15
  tolerance: 0
  unit: m/s
  prompt: A bird flies 9 m/s sideways and 12 m/s up. What is its speed along the path, in m/s?
  reference_answer: 81 + 144 = 225, and the root of 225 is 15.
  difficulty: 1
- key: whole-apply-1
  concept: rebuilding-a-move
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 100
  tolerance: 0
  unit: m
  prompt: A boat heads straight across a river at 4 m/s. The river carries it along at 3 m/s. It takes 20 s to cross.
    How long is its path over the ground, in m?
  reference_answer: 'Its speed over the ground is √(4² + 3²) = 5 m/s, for 20 s: 100 m.'
  difficulty: 2
- key: whole-distinguish-1
  concept: rebuilding-a-move
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Add them:
    - 3 m east, then 4 m east
    - 5 m up a ladder, then 1 m more
    Use the triangle:
    - 3 m east, then 4 m north
    - 8 m along a wall, then 6 m away from it
  replies:
  - piece: 3 m east, then 4 m east
    note: No turn, so 7 m it is.
  prompt: You walk in two stretches, one after the other. When may you simply add their lengths to get how far you
    end from the start?
  reference_answer: Only if both point the same way. With a turn, you need the triangle.
  difficulty: 3
- key: whole-transfer-1
  concept: rebuilding-a-move
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 17
  tolerance: 0
  unit: cm
  prompt: A phone screen is 15 cm tall and 8 cm wide. How long is its diagonal, in cm?
  reference_answer: 225 + 64 = 289, and the root of 289 is 17.
  difficulty: 3
- key: whole-connect-1
  concept: rebuilding-a-move
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - sideways, up = 6, 8
  - speed = sideways + up
  - print(speed)
  wrong: 1
  fix: speed = (sideways**2 + up**2) ** 0.5
  decoys:
  - speed = (sideways + up) ** 0.5
  - speed = (sideways + up) / 2
  replies:
  - piece: speed = (sideways + up) / 2
    note: That’s 7, less than the up part alone. The path can’t be slower than one of its parts.
  prompt: A character moves 6 m/s sideways and 8 m/s up. The game shows a speed of 14. Fix the wrong line.
  reference_answer: 'The parts stand at a right angle: √(36 + 64) = 10 m/s.'
  difficulty: 3
---

## Right and up at once {#whole}
<!-- locator: Idea 1 -->
<!-- concept: rebuilding-a-move -->
<!-- short -->

Your character can run right at 5 m/s and climb at 5 m/s. Now the player holds both keys.

<!-- figure: 1 -->

### One arrow, two numbers
Sideways comes first, then up. This arrow is 5 long.

<!-- figure: 2 -->

### The diagonal shortcut
Back to the player who holds both keys.

<!-- figure: 3 -->

<!-- task: the-other-part -->

<!-- task: speed-along-the-path -->

<!-- task: true-for-every-split -->

## From an angle to two parts {#parts}
<!-- locator: Idea 2 -->
<!-- concept: motion-components -->
<!-- short -->

### The jump that went too high
A jump at 10 m/s, 30° above the ground.

<!-- figure: 1 -->

<!-- task: split-the-throw -->

<!-- task: cosine-or-sine -->

### Turn the map
The same arrow, measured along the ground and along a ramp.

<!-- figure: 2 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: motion-components -->
<!-- short -->

<!-- task: angle-trouble -->

<!-- task: speed-from-parts -->

### Tell a friend
Every slanted move is a sideways part and an up part, and each does its own job. Cosine gives the part next to the angle, sine the one across from it. To go back, square, add and take the root.

Next puzzle: you now know a lot of formulas. A teammate sends you a new one. Can you tell that it’s wrong without running it?

## Two parts of one move {#full-parts}
<!-- locator: Full text -->

A move that goes right and up at once can be split into two: one part **sideways**, one part **up**. The two don’t disturb each other. Only the up part changes the height, and only the sideways part changes how far along you are. So you can treat each like the one-way moves you know.

If you know the speed and the angle from the ground:

- sideways part = speed × **cosine** of the angle
- up part = speed × **sine** of the angle

Cosine belongs to the side next to the angle, sine to the side across from it. If the angle is measured from straight up, the two trade places. A quick check helps: at 0° nothing may go up.

Python’s `cos` and `sin` want radians, so write `cos(radians(60))`.

## Back to one speed {#full-whole}
<!-- locator: Full text -->

The two parts stand at a right angle, so they make a right triangle with the path as its longest side. **Square both parts, add them, take the root.** 3 m/s sideways and 4 m/s up make 5 m/s, not 7.

Games that forget this let players run faster on the diagonal: 5 and 5 make about 7.1 instead of 5. The repair is to shrink both parts until the whole is right again.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The parts depend on the directions you choose. Measured along a ramp, the same arrow has other parts. Its length stays the same.

“The parts don’t disturb each other” is true for how things move. Some pushes tie them together, though: in fast air, drag depends on the whole speed, so more speed sideways also changes what happens up and down. That comes in the next unit.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Vector Addition and Subtraction: Analytical Methods](https://openstax.org/books/college-physics-2e/pages/3-3-vector-addition-and-subtraction-analytical-methods) in College Physics 2e by OpenStax, a free textbook.
- [Vector Addition](https://phet.colorado.edu/en/simulations/vector-addition) by PhET, where you drag arrows and watch their parts.
