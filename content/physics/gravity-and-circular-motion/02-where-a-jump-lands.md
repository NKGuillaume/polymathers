---
slug: where-a-jump-lands
title: Where a jump lands
objectives:
- Treat a throw as two motions that share only the time
- Work out how long a jump or throw is in the air
- Work out where it lands, and say when air spoils the answer
concepts:
- independent-motions
- landing-spot
exercises:
- key: where-is-it-now
  concept: independent-motions
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 10
    y:
    - 0
    - 10
    names:
    - sideways
    - up
  solved:
  - 'Sideways nothing pushes: 3 m in every second.'
  - 'Falling: from 0 to 6 m/s, on average 3 m/s.'
  - Take the way it fell off the 10 m.
  parts:
  - kind: place
    ask: Drag the spot there.
    start:
    - 0
    - 10
    right:
    - 9
    - 1
    t: A stone
    reply: 9 m sideways, and 9 m lower than the cliff.
    slips:
    - t:
      - 9
      - 10
      note: That’s without gravity. It falls on the way.
    - t:
      - 3
      - 1
      note: Sideways, that’s only one second’s worth. There are 3.
    - t:
      - 9
      - 7
      note: It doesn’t fall 1 m in each second. It gets faster.
    - t:
      - 9
      - 4
      note: It had its last speed only at the end.
    - t:
      - 0
      - 1
      note: The height is right. But sideways it keeps moving.
  prompt: On your game’s moon, g is 2 m/s². A stone leaves a cliff 10 m high, exactly sideways at 3 m/s. Where is
    it after 3 s?
  reference_answer: 'Sideways 3 × 3 = 9 m. It gains 2 m/s each second, so its average falling speed is 3 m/s and
    it falls 9 m: height 1 m.'
  difficulty: 2
- key: where-is-it-now-2
  concept: independent-motions
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 10
    y:
    - 0
    - 10
    names:
    - sideways
    - up
  solved:
  - 'Sideways nothing pushes: 2 m in every second.'
  - 'Falling: from 0 to 4 m/s, on average 2 m/s.'
  - Take the way it fell off the 9 m.
  parts:
  - kind: place
    ask: Drag the spot there.
    start:
    - 0
    - 9
    right:
    - 4
    - 5
    t: A box
    reply: 4 m sideways, and 4 m lower than the cliff.
    slips:
    - t:
      - 4
      - 9
      note: That’s without gravity. It falls on the way.
    - t:
      - 2
      - 5
      note: Sideways, that’s only one second’s worth. There are 2.
    - t:
      - 4
      - 7
      note: It doesn’t fall 1 m in each second. It gets faster.
    - t:
      - 0
      - 5
      note: The height is right. But sideways it keeps moving.
  prompt: On your game’s moon, g is 2 m/s². A box leaves a cliff 9 m high, exactly sideways at 2 m/s. Where is it
    after 2 s?
  reference_answer: 'Sideways 2 × 2 = 4 m. It gains 2 m/s each second, so its average falling speed is 2 m/s and
    it falls 4 m: height 5 m.'
  difficulty: 2
  case_of: where-is-it-now
- key: where-is-it-now-3
  concept: independent-motions
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 10
    y:
    - 0
    - 10
    names:
    - sideways
    - up
  solved:
  - 'Sideways nothing pushes: 3 m in every second.'
  - 'Falling: from 0 to 4 m/s, on average 2 m/s.'
  - Take the way it fell off the 9 m.
  parts:
  - kind: place
    ask: Drag the spot there.
    start:
    - 0
    - 9
    right:
    - 6
    - 5
    t: A barrel
    reply: 6 m sideways, and 4 m lower than the cliff.
    slips:
    - t:
      - 6
      - 9
      note: That’s without gravity. It falls on the way.
    - t:
      - 3
      - 5
      note: Sideways, that’s only one second’s worth. There are 2.
    - t:
      - 6
      - 7
      note: It doesn’t fall 1 m in each second. It gets faster.
    - t:
      - 0
      - 5
      note: The height is right. But sideways it keeps moving.
  prompt: On your game’s moon, g is 2 m/s². A barrel leaves a cliff 9 m high, exactly sideways at 3 m/s. Where is
    it after 2 s?
  reference_answer: 'Sideways 3 × 2 = 6 m. It gains 2 m/s each second, so its average falling speed is 2 m/s and
    it falls 4 m: height 5 m.'
  difficulty: 2
  case_of: where-is-it-now
- key: true-in-flight
  concept: independent-motions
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
    reply: It never holds.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which test breaks it?
    right:
    - Both start 5 m up, and both take 1 s
    wrong:
    - t: Flat from 20 m, dropped from 5 m
      note: These heights differ, and the claim is about the same height.
    - t: Thrown upward from 5 m, dropped from 5 m
      note: That one does take longer, but it wasn’t thrown flat.
    reply: 'The same height and no speed up or down at the start: the same fall.'
  prompt: '**Claim:** without air, a ball thrown flat stays up longer than one dropped from the same height.'
  reference_answer: A flat throw adds sideways speed only. The fall is that of a dropped ball.
  difficulty: 2
- key: true-in-flight-2
  concept: independent-motions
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
    reply: From the hand to the ground.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - Gravity pulls straight down, and nothing else pulls
    wrong:
    - t: The throw keeps pushing the ball along
      note: The push ended when the ball left the hand.
    - t: The ball is too fast to slow down
      note: A slow ball keeps its sideways velocity as well.
    reply: No force sideways, no change sideways.
  prompt: '**Claim:** without air, the sideways velocity stays the same during the whole flight.'
  reference_answer: 'It’s the rule you know: without a net force in a direction, the velocity in that direction
    stays.'
  difficulty: 2
  case_of: true-in-flight
- key: true-in-flight-3
  concept: independent-motions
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
    reply: It holds only for a throw straight up.
    inOrder: *id002
  - kind: choice
    ask: Which throw breaks it?
    right:
    - One that goes up at a slant
    wrong:
    - t: One that goes straight up
      note: That one does stop for an instant. The claim fits.
    - t: One that is only dropped
      note: Its highest point is the start, and there it has 0. The claim fits.
    reply: At the top its up part is 0. The sideways part is still there.
  prompt: '**Claim:** at the highest point of its flight, a thrown ball has a velocity of 0.'
  reference_answer: The top is where the up part passes through 0. The ball goes on sideways all the time.
  difficulty: 2
  case_of: true-in-flight
- key: off-the-edge
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Forget the sideways speed first. How long would it just drop?
  - From rest it falls 5 m after 1 s, 20 after 2, 45 after 3, 80 after 4.
  - Sideways speed times that time.
  parts:
  - kind: number
    ask: How long does it fall, in s?
    right: 2
    reply: 5 × 2 × 2 = 20 m.
    slips:
    - t: 3.3333
      note: The sideways speed doesn’t carry it down. Only gravity does.
    - t: 4
      note: That’s t × t. Which number times itself gives that?
  - kind: number
    ask: How far from the edge does it land, in m?
    right: 12
    reply: 6 m/s × 2 s.
    slips:
    - t: 20
      note: That’s its falling speed at the end.
    - t: 6
      note: That’s after one second. It flies for 2 s.
  prompt: A runner leaves an edge 20 m high, exactly sideways at 6 m/s. Take g = 10 m/s², no air.
  reference_answer: From rest, something falls 5 × 2 × 2 = 20 m in 2 s. In that time it gets 6 × 2 = 12 m sideways.
  difficulty: 2
- key: off-the-edge-2
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Forget the sideways speed first. How long would it just drop?
  - From rest it falls 5 m after 1 s, 20 after 2, 45 after 3, 80 after 4.
  - Sideways speed times that time.
  parts:
  - kind: number
    ask: How long does it fall, in s?
    right: 3
    reply: 5 × 3 × 3 = 45 m.
    slips:
    - t: 11.25
      note: The sideways speed doesn’t carry it down. Only gravity does.
    - t: 4.5
      note: It isn’t at 10 m/s all the time. It starts to fall from 0.
    - t: 9
      note: That’s t × t. Which number times itself gives that?
  - kind: number
    ask: How far from the edge does it land, in m?
    right: 12
    reply: 4 m/s × 3 s.
    slips:
    - t: 45
      note: That’s how far it falls.
    - t: 4
      note: That’s after one second. It flies for 3 s.
    - t: 30
      note: That’s its falling speed at the end.
  prompt: A mine cart leaves an edge 45 m high, exactly sideways at 4 m/s. Take g = 10 m/s², no air.
  reference_answer: From rest, something falls 5 × 3 × 3 = 45 m in 3 s. In that time it gets 4 × 3 = 12 m sideways.
  difficulty: 2
  case_of: off-the-edge
- key: off-the-edge-3
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Forget the sideways speed first. How long would it just drop?
  - From rest it falls 5 m after 1 s, 20 after 2, 45 after 3, 80 after 4.
  - Sideways speed times that time.
  parts:
  - kind: number
    ask: How long does it fall, in s?
    right: 1
    reply: 5 × 1 × 1 = 5 m.
    slips:
    - t: 0.7143
      note: The sideways speed doesn’t carry it down. Only gravity does.
    - t: 0.5
      note: It isn’t at 10 m/s all the time. It starts to fall from 0.
  - kind: number
    ask: How far from the edge does it land, in m?
    right: 7
    reply: 7 m/s × 1 s.
    slips:
    - t: 5
      note: That’s how far it falls.
    - t: 10
      note: That’s its falling speed at the end.
  prompt: A wheel leaves an edge 5 m high, exactly sideways at 7 m/s. Take g = 10 m/s², no air.
  reference_answer: From rest, something falls 5 × 1 × 1 = 5 m in 1 s. In that time it gets 7 × 1 = 7 m sideways.
  difficulty: 2
  case_of: off-the-edge
- key: over-the-gap
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  solved:
  - The up part alone decides the time.
  - Gravity takes 10 m/s each second. When is the up part 0?
  - Double that time, then multiply by the sideways part.
  parts:
  - kind: number
    ask: How long is the jump in the air, in s?
    right: 1
    reply: 0.5 s up, 0.5 s down.
    slips:
    - t: 0.5
      note: That’s only the way up. It has to come down again.
    - t: 0.8333
      note: That’s how long it would need to cross. How long does it have?
  - kind: number
    ask: How far does it get sideways, in m?
    right: 6
    reply: 6 × 1 = 6.
    slips:
    - t: 3
      note: That’s where it is at the top.
    - t: 5
      note: Use the sideways speed for the way across.
  - kind: choice
    ask: Does it reach the other side?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Compare 6 m with 5 m.
    reply: 6 m against a gap of 5 m.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: A fox jumps with 5 m/s up and 6 m/s sideways. The gap is 5 m wide, both sides equally high. Take g = 10
    m/s², no air.
  reference_answer: '5 ÷ 10 = 0.5 s up and as long down: 1 s. 6 × 1 = 6 m, and the gap is 5 m.'
  difficulty: 2
- key: over-the-gap-2
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  solved:
  - The up part alone decides the time.
  - Gravity takes 10 m/s each second. When is the up part 0?
  - Double that time, then multiply by the sideways part.
  parts:
  - kind: number
    ask: How long is the jump in the air, in s?
    right: 2
    reply: 1 s up, 1 s down.
    slips:
    - t: 1
      note: That’s only the way up. It has to come down again.
    - t: 2.3333
      note: That’s how long it would need to cross. How long does it have?
  - kind: number
    ask: How far does it get sideways, in m?
    right: 6
    reply: 3 × 2 = 6.
    slips:
    - t: 3
      note: That’s one second’s worth.
    - t: 20
      note: Use the sideways speed for the way across.
  - kind: choice
    ask: Does it reach the other side?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Compare 6 m with 7 m.
    reply: 6 m against a gap of 7 m.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: A frog jumps with 10 m/s up and 3 m/s sideways. The gap is 7 m wide, both sides equally high. Take g =
    10 m/s², no air.
  reference_answer: '10 ÷ 10 = 1 s up and as long down: 2 s. 3 × 2 = 6 m, and the gap is 7 m.'
  difficulty: 2
  case_of: over-the-gap
- key: over-the-gap-3
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  solved:
  - The up part alone decides the time.
  - Gravity takes 10 m/s each second. When is the up part 0?
  - Double that time, then multiply by the sideways part.
  parts:
  - kind: number
    ask: How long is the jump in the air, in s?
    right: 3
    reply: 1.5 s up, 1.5 s down.
    slips:
    - t: 1.5
      note: That’s only the way up. It has to come down again.
    - t: 2.75
      note: That’s how long it would need to cross. How long does it have?
  - kind: number
    ask: How far does it get sideways, in m?
    right: 12
    reply: 4 × 3 = 12.
    slips:
    - t: 6
      note: That’s where it is at the top.
    - t: 45
      note: Use the sideways speed for the way across.
    - t: 4
      note: That’s one second’s worth.
  - kind: choice
    ask: Does it reach the other side?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Compare 12 m with 11 m.
    reply: 12 m against a gap of 11 m.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: A robot jumps with 15 m/s up and 4 m/s sideways. The gap is 11 m wide, both sides equally high. Take g
    = 10 m/s², no air.
  reference_answer: '15 ÷ 10 = 1.5 s up and as long down: 3 s. 4 × 3 = 12 m, and the gap is 11 m.'
  difficulty: 2
  case_of: over-the-gap
- key: what-decides-it
  concept: landing-spot
  kind: check
  dimension: application
  format: sort
  groups:
    Changes the time:
    - More speed upward
    - Stronger gravity
    Leaves the time alone:
    - More speed sideways
    - A heavier character
  replies:
  - piece: More speed sideways
    note: It lands further away, after the same time.
  - piece: A heavier character
    note: The mass cancels, as it does for falling crates.
  prompt: A jump on level ground, without air. What changes the time in the air?
  reference_answer: Only the up and down motion decides how long it lasts.
  difficulty: 2
- key: what-decides-it-2
  concept: landing-spot
  kind: check
  dimension: application
  format: sort
  groups:
    Lands further out:
    - A higher table
    - A faster ball
    Lands at the same spot:
    - A heavier ball, equally fast
    - A smaller ball, equally fast
  replies:
  - piece: A higher table
    note: It falls for longer, so it has more time to move sideways.
  - piece: A heavier ball, equally fast
    note: It falls just as long and moves just as fast.
  prompt: A ball rolls off a table, without air. Sort the changes by where it lands.
  reference_answer: The landing spot is sideways speed times time. Height gives more time, speed gives more meters
    each second.
  difficulty: 2
  case_of: what-decides-it
- key: what-decides-it-3
  concept: landing-spot
  kind: check
  dimension: application
  format: sort
  groups:
    2 s:
    - 3 m/s sideways, 10 m/s up
    - 12 m/s sideways, 10 m/s up
    4 s:
    - 3 m/s sideways, 20 m/s up
    - 1 m/s sideways, 20 m/s up
  replies:
  - piece: 12 m/s sideways, 10 m/s up
    note: It flies four times as far as the other one, in the same time.
  - piece: 1 m/s sideways, 20 m/s up
    note: Almost straight up, but the up part alone sets the time.
  prompt: Each throw starts and ends on level ground. Take g = 10 m/s², no air. Sort them by time in the air.
  reference_answer: Up part ÷ 10, and then twice that. The sideways part doesn’t matter for the time.
  difficulty: 2
  case_of: what-decides-it
- key: flight-trouble
  concept: independent-motions
  kind: check
  dimension: application
  format: steps
  code:
  - 't = 2                  # s'
  - 'up = 0 - 10 * t        # m/s'
  - 'sideways = 6 - 10 * t  # m/s'
  - 'print(sideways)        # -14'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Which direction does gravity pull? Which line lets it pull in another one?
    reply: Line 3 takes gravity off the sideways part.
  - kind: fix
    ask: Fix it.
    text: 'sideways = {{6}}  # m/s'
    tiles:
    - t: '0'
      note: Then it stops in the air and drops straight down, as in a cartoon.
    - t: 6 * t
      note: That’s how far it gets, in meters.
    reply: Still 6 m/s after 2 s, or after any time.
    typed:
    - sideways = 6 - 0 * t
    - sideways = 6 + 0 * t
    slips:
    - t: sideways = 10 * t
      note: That’s how fast it falls.
  - kind: choice
    ask: Why does gravity belong in line 2 only?
    right:
    - It pulls straight down
    wrong:
    - t: Line 2 comes first
      note: The order makes no difference here.
    - t: The ledge holds the character back
      note: It left the ledge behind.
    reply: Each part gets only the forces in its own direction.
  prompt: A character runs off a ledge at 6 m/s. In the air, the game pulls it back toward the cliff.
  reference_answer: Gravity changes the up part. The sideways part keeps its 6 m/s.
  difficulty: 2
- key: flight-trouble-2
  concept: independent-motions
  kind: check
  dimension: application
  format: steps
  code:
  - 'sideways = 8   # m/s'
  - 't = 2          # s'
  - fallen = 5 * t * t - sideways
  - 'print(fallen)  # 12'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How far does the dropped one fall in 2 s? Which line gives the pushed one less?
    reply: Line 3 lets the push to the side hold the crate up.
  - kind: fix
    ask: Fix it.
    text: fallen = {{5 * t * t}}
    tiles:
    - t: 5 * t
      note: That would be a steady 5 m/s. Falling things get faster.
    - t: sideways * t
      note: That’s how far it gets to the side.
    reply: 5 × 2 × 2 = 20 m, for both crates.
    typed:
    - fallen = 5 * t**2
    - fallen = 10 * t * t / 2
    - fallen = 5 * 2 * 2
    slips:
    - t: fallen = 10 * t * t
      note: From rest, the average speed is only half of the last one.
  - kind: choice
    ask: How could you spot this without numbers?
    right:
    - A sideways speed has no place in a sum for falling
    wrong:
    - t: The roof is missing
      note: How far it falls in 2 s doesn’t depend on the roof.
    - t: The crates need the same mass
      note: Without air, mass makes no difference.
    reply: 'And the units agree: meters minus m/s makes no sense.'
  prompt: Two crates leave a roof together, one dropped, one pushed off sideways. In the game the pushed one falls
    too slowly.
  reference_answer: 'Falling is the same for both: 20 m after 2 s.'
  difficulty: 2
  case_of: flight-trouble
- key: flight-trouble-3
  concept: independent-motions
  kind: check
  dimension: application
  format: steps
  code:
  - 'sideways, up = 4, 10   # m/s'
  - 't = 1                  # s'
  - up = up - 10 * t
  - 'print(sideways, up)    # 4 0'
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
    - Only the up part is 0 at the top
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 1 s is too early for the top
      note: 10 m/s up are gone after exactly 1 s.
    reply: The character flies on sideways.
  prompt: 'At the top of a jump, the game shows 4 m/s. A tester says: “At the top, everything must be 0.”'
  reference_answer: Gravity takes the up part to 0 after 1 s. Nothing touches the 4 m/s sideways.
  difficulty: 2
  case_of: flight-trouble
- key: landing-trouble
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  code:
  - height, sideways = 45, 6
  - t = height / sideways
  - x = sideways * t
  - 'print(x)   # 45.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: What should decide how long the kart falls? Which line asks the wrong number?
    reply: Line 2 lets the sideways speed carry the kart down.
  - kind: fix
    ask: Fix it.
    text: t = ({{height / 5}}) ** 0.5
    tiles:
    - t: height / 10
      note: It falls 5 × t × t meters from rest, not 10 × t × t.
    - t: height
      note: The root of 45 is about 6.7 s. How far does it fall in 1 s?
    reply: 45 ÷ 5 = 9, and the root of 9 is 3 s. 6 × 3 = 18 m.
    typed:
    - t = (45 / 5) ** 0.5
    - t = (2 * height / 10) ** 0.5
    - t = (height * 2 / 10) ** 0.5
    slips:
    - t: t = height / 10
      note: It isn’t at 10 m/s all the way down. It starts to fall from 0.
  - kind: choice
    ask: Why did x always equal the height?
    right:
    - It divided by the speed, then multiplied by it again
    wrong:
    - t: 45 is a special height
      note: Any height would come back out.
    - t: The kart drives at a slant of 45°
      note: It leaves the ramp flat.
    reply: The speed canceled, so it made no difference at all.
  prompt: A kart leaves a ramp 45 m high, flat, at 6 m/s. The game always puts the landing spot as far out as the
    ramp is high.
  reference_answer: 'Height gives the time: 5 × t × t = 45, so t = 3 s. Then 6 × 3 = 18 m.'
  difficulty: 2
- key: landing-trouble-2
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  code:
  - 'up, sideways = 10, 5   # m/s'
  - t = 2 * up / 10
  - x = (up + sideways) * t
  - 'print(x)   # 30.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Line 2 gives 2 s. Is that right? Then which line turns it into too many meters?
    reply: Line 3 also counts the up part as a way along the ground.
  - kind: fix
    ask: Fix it.
    text: x = {{sideways}} * t
    tiles:
    - t: up
      note: The up part carries it up and down again, not along.
    - t: (up - sideways) * 2
      note: That gives 20 here, and has no meaning.
    reply: 5 m/s × 2 s = 10 m.
    typed:
    - x = t * sideways
    - x = 5 * t
    slips:
    - t: x = sideways
      note: That’s after one second. It flies for 2.
  - kind: choice
    ask: What is the up part good for?
    right:
    - It sets how long the jump lasts
    wrong:
    - t: It sets how far the jump goes each second
      note: That’s the job of the sideways part.
    - t: It does nothing for the landing spot
      note: More up means more time, and so more meters.
    reply: It’s used already, in line 2.
  prompt: A jump with 10 m/s up and 5 m/s sideways lands much too far away.
  reference_answer: 'Up part: time. Sideways part times time: landing spot.'
  difficulty: 2
  case_of: landing-trouble
- key: landing-trouble-3
  concept: landing-spot
  kind: check
  dimension: application
  format: steps
  code:
  - 'up, sideways = 10, 3   # m/s'
  - 'g_moon = 2             # m/s²'
  - t = 2 * up / g_moon
  - 'print(sideways * t)    # 30.0'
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
    - Weaker gravity needs 5 times as long to bring it down
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The character weighs less, so it runs faster
      note: Its speed is the same 3 m/s. Only the time differs.
    reply: 10 s in the air instead of 2.
  prompt: 'The same jump goes 5 times as far on the game’s moon. A tester says: “The character isn’t faster, so
    that’s a bug.”'
  reference_answer: 'On Earth: 2 s and 6 m. With g = 2: 10 s and 30 m, at the same sideways speed.'
  difficulty: 2
  case_of: landing-trouble
- key: two-recall-a
  concept: independent-motions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The sideways part {{stays the same}}. The up part changes by {{10 m/s}} every second. They share only the
    {{time}}.
  decoys:
  - gets smaller
  - mass
  prompt: A ball flies through the air, without drag. What happens to its two parts?
  reference_answer: Sideways nothing pushes. Up and down, gravity does.
  difficulty: 1
- key: two-recall-b
  concept: independent-motions
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 8
  tolerance: 0
  unit: m/s
  prompt: A ball leaves the hand with 8 m/s sideways and 15 m/s up. Take g = 10 m/s², no air. What is its sideways
    part after 2 s, in m/s?
  reference_answer: 'Nothing pushes sideways: still 8 m/s.'
  difficulty: 1
- key: two-apply-a
  concept: independent-motions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: m/s
  prompt: A plane flies level at 30 m/s and lets go of a parcel. Take g = 10 m/s², no air. How fast is the parcel
    along its path after 4 s, in m/s?
  reference_answer: '30 m/s sideways and 40 m/s down: √(900 + 1600) = 50 m/s.'
  difficulty: 2
- key: two-distinguish-a
  concept: independent-motions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The up part:
    - Gravity
    - A fan blowing straight up from below
    The sideways part:
    - A bump against a wall in front
    - A tap from straight behind
  replies:
  - piece: Gravity
    note: It points straight down, however slanted the path is.
  prompt: 'Without air: which part does each thing change, once the ball is flying?'
  reference_answer: Gravity changes only the up part. To change the sideways part, something must push sideways.
  difficulty: 3
- key: two-transfer-a
  concept: independent-motions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: On the floor right below your hand
    correct: true
  - text: Far behind you, toward the end of the train
    note: The coin keeps the 50 m/s it had in your hand.
  - text: A little in front of you
    note: It has the same sideways velocity as you, not more.
  prompt: You sit in a train at a steady 50 m/s and drop a coin from your hand. Where does it land?
  reference_answer: Coin, hand and floor all move at 50 m/s sideways, and that doesn’t stop when you let go.
  difficulty: 3
- key: land-recall-a
  concept: landing-spot
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Split the throw into an up part and a sideways part
  - Find the time in the air from the up part
  - Multiply the sideways part by that time
  prompt: How do you find out where a throw lands? Put the steps in order.
  reference_answer: First the time from the up and down motion, then the way sideways.
  difficulty: 1
- key: land-recall-b
  concept: landing-spot
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 4
  tolerance: 0
  unit: s
  prompt: A jump starts with 20 m/s up, from level ground. Take g = 10 m/s², no air. How long is it in the air,
    in s?
  reference_answer: '2 s up and 2 s down: 4 s.'
  difficulty: 1
- key: land-apply-a
  concept: landing-spot
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 12
  tolerance: 0
  unit: m
  prompt: Water shoots flat out of a pipe at 3 m/s, 80 m above a lake. Take g = 10 m/s², no air. How far from the
    pipe does it hit the lake, in m?
  reference_answer: 5 × 4 × 4 = 80, so 4 s. 3 × 4 = 12 m.
  difficulty: 2
- key: land-distinguish-a
  concept: landing-spot
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The same for both:
    - Time in the air
    - Falling speed at the ground
    Twice as much for B:
    - Distance from the wall
    - Sideways speed
  replies:
  - piece: Falling speed at the ground
    note: Both fall for the same time, so gravity gives both the same.
  prompt: Two flat throws from the same roof, without air. B is twice as fast as A. What is the same, and what doubles?
  reference_answer: Same height, same time. Twice the sideways speed, twice the way.
  difficulty: 3
- key: land-transfer-a
  concept: landing-spot
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m
  prompt: A tap drips onto a moving belt 5 m below. The belt runs at 2 m/s. A mark on it is right under the tap
    at the moment when a drop lets go. Take g = 10 m/s². How far from the mark does the drop land, in m?
  reference_answer: The drop falls 5 m in 1 s. In that time the belt moves 2 m.
  difficulty: 3
- key: land-connect-a
  concept: landing-spot
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'up, sideways = 20, 7   # m/s'
  - t = up / 10
  - x = sideways * t
  - print(x)
  wrong: 2
  fix: t = 2 * up / 10
  decoys:
  - t = 2 * sideways / 10
  - t = up / 20
  replies:
  - piece: t = 2 * sideways / 10
    note: The sideways part doesn’t bring the jump back down.
  prompt: A jump on level ground with 20 m/s up and 7 m/s sideways should cover 28 m. The game says 14. Fix the
    wrong line.
  reference_answer: It needs 2 s up and 2 s down.
  difficulty: 3
---

## Thrown and dropped {#two}
<!-- locator: Idea 1 -->
<!-- concept: independent-motions -->
<!-- short -->

Your character wants to throw things, and the throw has to look right. Start with a strange race.

<!-- figure: 1 -->

### One second at a time
Gravity takes 2 m/s here in every second. What does it do to the sideways number?

<!-- figure: 2 -->

### Side by side
Back to the two balls. The stars show each second.

<!-- figure: 3 -->

<!-- task: where-is-it-now -->

<!-- task: true-in-flight -->

## Where does it land? {#land}
<!-- locator: Idea 2 -->
<!-- concept: landing-spot -->
<!-- short -->

### A jump that’s too short
The players know it: this jump should reach the platform.

<!-- figure: 1 -->

<!-- task: off-the-edge -->

<!-- task: over-the-gap -->

<!-- task: what-decides-it -->

### When air joins in
On your computer screen both land at 8 m. On the sports field they don’t.

<!-- figure: 2 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: landing-spot -->
<!-- short -->

<!-- task: flight-trouble -->

<!-- task: landing-trouble -->

### Tell a friend
A throw is two motions with one clock. Up and down it falls freely, and that gives the time. Sideways it just keeps going, and that gives the place.

Next puzzle: here gravity always pulled the same way. What if the pull turns along with the thing, all the time?

## Two motions, one clock {#full-two}
<!-- locator: Full text -->

A ball flies through the air, and there’s no drag. Gravity is the only force on it, and it points straight down. So:

- **Sideways**, nothing pushes. That velocity stays as it was when the ball left the hand.
- **Up and down**, it’s free fall. That velocity changes by 10 m/s downward every second.

The two don’t disturb each other. A ball thrown flat and a ball dropped at the same moment are at the same height at every moment, and they land together.

At the highest point only the up part is 0. The ball is still moving sideways there.

## The landing spot {#full-land}
<!-- locator: Full text -->

Two questions, in this order:

1. **How long is it in the air?** Ask the up and down motion only. A jump with 10 m/s up, from level ground, takes 1 s to the top and 1 s back: 2 s. Something that leaves an edge flat falls 5 × t × t meters: 5 m take 1 s, 20 m take 2 s, 45 m take 3 s.
2. **How far does it get in that time?** Sideways velocity times time.

If you know a speed and an angle, split it first: sine for the up part, cosine for the sideways part, with the angle measured from the ground.

More speed upward gives more time. More speed sideways gives more meters in each second. Stronger gravity gives less time.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Air slows both parts, and the faster something flies, the more it does. For a heavy ball over a few meters you can forget it. For a shuttlecock, a paper plane or a very fast ball you can’t. Then games and engineers go step by step: a tiny piece of time, new forces, new velocity, new place.

“1 s up and 1 s down” also needs a landing at the same height as the start. If it lands lower, the way down takes longer than the way up.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Projectile Motion](https://openstax.org/books/college-physics-2e/pages/3-4-projectile-motion) in College Physics 2e by OpenStax, a free textbook.
- [Projectile Motion](https://phet.colorado.edu/en/simulations/projectile-motion) by PhET, where you fire a cannon, with air or without.
