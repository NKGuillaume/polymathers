---
slug: acceleration
title: Acceleration
objectives:
- Work out how fast a velocity changes
- Tell “fast” from “getting faster”
- Read from two signs whether something speeds up or slows down
concepts:
- acceleration
- speeding-up-or-slowing-down
exercises:
- key: steady-gain
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How much did the velocity change? New minus old.
  - Share that change over the seconds it took.
  - Every further second adds the same amount again.
  parts:
  - kind: number
    ask: Acceleration, in m/s²?
    right: 3
    reply: 'The velocity changed by 12 m/s in 4 s: 3 each second.'
    slips:
    - t: 12
      note: That’s the whole change. It took 4 s, so share it out.
    - t: 3.5
      note: That only works from a standstill. Take the first velocity off.
    - t: -3
      note: Right size. New velocity minus old one.
  - kind: number
    ask: It keeps that up for 2 more seconds. Velocity then, in m/s?
    right: 20
    reply: 14 + 2 × 3 = 20.
    slips:
    - t: 6
      note: That’s only what it gains. Add it to what it already had.
    - t: 17
      note: That’s after one more second. There are 2.
    - t: 8
      note: Count on from the later velocity, not from the first one.
  prompt: A scooter goes from 2 m/s to 14 m/s in 4 s, changing evenly.
  reference_answer: (14 − 2) ÷ 4 = 3 m/s². 2 more seconds of that end at 20 m/s.
  difficulty: 2
- key: steady-gain-2
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How much did the velocity change? New minus old.
  - Share that change over the seconds it took.
  - Every further second adds the same amount again.
  parts:
  - kind: number
    ask: Acceleration, in m/s²?
    right: -3
    reply: 'The velocity changed by −9 m/s in 3 s: −3 each second.'
    slips:
    - t: -9
      note: That’s the whole change. It took 3 s, so share it out.
    - t: 3.6667
      note: That only works from a standstill. Take the first velocity off.
    - t: 3
      note: Right size. New velocity minus old one.
  - kind: number
    ask: It keeps that up for 2 more seconds. Velocity then, in m/s?
    right: 5
    reply: 11 − 2 × 3 = 5.
    slips:
    - t: -6
      note: That’s only what it gains. Add it to what it already had.
    - t: 8
      note: That’s after one more second. There are 2.
    - t: 14
      note: Count on from the later velocity, not from the first one.
  prompt: A train goes from 20 m/s to 11 m/s in 3 s, changing evenly.
  reference_answer: (11 − 20) ÷ 3 = −3 m/s². 2 more seconds of that end at 5 m/s.
  difficulty: 2
  case_of: steady-gain
- key: steady-gain-3
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How much did the velocity change? New minus old.
  - Share that change over the seconds it took.
  - Every further second adds the same amount again.
  parts:
  - kind: number
    ask: Acceleration, in m/s²?
    right: -2
    reply: 'The velocity changed by −8 m/s in 4 s: −2 each second.'
    slips:
    - t: -8
      note: That’s the whole change. It took 4 s, so share it out.
    - t: -2.25
      note: That only works from a standstill. Take the first velocity off.
    - t: 2
      note: Right size. New velocity minus old one.
  - kind: number
    ask: It keeps that up for 3 more seconds. Velocity then, in m/s?
    right: -15
    reply: −9 − 3 × 2 = −15.
    slips:
    - t: -6
      note: That’s only what it gains. Add it to what it already had.
    - t: -11
      note: That’s after one more second. There are 3.
    - t: -7
      note: Count on from the later velocity, not from the first one.
  prompt: A crab goes from −1 m/s to −9 m/s in 4 s, changing evenly.
  reference_answer: (−9 − (−1)) ÷ 4 = −2 m/s². 3 more seconds of that end at −15 m/s.
  difficulty: 2
  case_of: steady-gain
- key: steady-gain-4
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How much did the velocity change? New minus old.
  - Share that change over the seconds it took.
  - Every further second adds the same amount again.
  parts:
  - kind: number
    ask: Acceleration, in m/s²?
    right: 3
    reply: 'The velocity changed by 15 m/s in 5 s: 3 each second.'
    slips:
    - t: 15
      note: That’s the whole change. It took 5 s, so share it out.
    - t: 3.8
      note: That only works from a standstill. Take the first velocity off.
    - t: -3
      note: Right size. New velocity minus old one.
  - kind: number
    ask: It keeps that up for 3 more seconds. Velocity then, in m/s?
    right: 28
    reply: 19 + 3 × 3 = 28.
    slips:
    - t: 9
      note: That’s only what it gains. Add it to what it already had.
    - t: 22
      note: That’s after one more second. There are 3.
    - t: 13
      note: Count on from the later velocity, not from the first one.
  prompt: A kart goes from 4 m/s to 19 m/s in 5 s, changing evenly.
  reference_answer: (19 − 4) ÷ 5 = 3 m/s². 3 more seconds of that end at 28 m/s.
  difficulty: 2
  case_of: steady-gain
- key: draw-the-speed-up
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - -3
    - 7
    names:
    - seconds
    - m/s
  solved:
  - Up means velocity here, not position.
  - Each second changes the velocity by 2 m/s.
  - Go 3 seconds across, then count.
  parts:
  - kind: place
    ask: Drag the end of the velocity line there.
    start:
    - 1
    - 1
    right:
    - 3
    - 6
    t: The kart
    reply: 3 × 2 = 6 m/s.
    slips:
    - t:
      - 3
      - 2
      note: That’s the velocity after one second. Go on for 3.
  prompt: The kart stands still, then gets an acceleration of 2 m/s². Draw the velocity up to 3 s.
  reference_answer: Each second adds 2 m/s, so after 3 s it’s 6 m/s.
  difficulty: 2
- key: draw-the-speed-up-2
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - -7
    - 3
    names:
    - seconds
    - m/s
  solved:
  - Up means velocity here, not position.
  - Each second changes the velocity by −2 m/s.
  - Go 3 seconds across, then count.
  parts:
  - kind: place
    ask: Drag the end of the velocity line there.
    start:
    - 1
    - 1
    right:
    - 3
    - -6
    t: The ghost
    reply: 3 × −2 = −6 m/s.
    slips:
    - t:
      - 3
      - -2
      note: That’s the velocity after one second. Go on for 3.
  prompt: The ghost stands still, then gets an acceleration of −2 m/s². Draw the velocity up to 3 s.
  reference_answer: Each second adds −2 m/s, so after 3 s it’s −6 m/s.
  difficulty: 2
  case_of: draw-the-speed-up
- key: draw-the-speed-up-3
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - -3
    - 7
    names:
    - seconds
    - m/s
  solved:
  - Up means velocity here, not position.
  - Each second changes the velocity by 3 m/s.
  - Go 2 seconds across, then count.
  parts:
  - kind: place
    ask: Drag the end of the velocity line there.
    start:
    - 1
    - 1
    right:
    - 2
    - 6
    t: The rocket
    reply: 2 × 3 = 6 m/s.
    slips:
    - t:
      - 2
      - 3
      note: That’s the velocity after one second. Go on for 2.
  prompt: The rocket stands still, then gets an acceleration of 3 m/s². Draw the velocity up to 2 s.
  reference_answer: Each second adds 3 m/s, so after 2 s it’s 6 m/s.
  difficulty: 2
  case_of: draw-the-speed-up
- key: velocity-or-change
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  solved: &id001
  - Say what each number counts.
  - Try a turn, a rest and a minus sign.
  - One run that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: 0 at one moment, something else a moment later.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which moment breaks it?
    right:
    - A ball thrown up, at its highest point
    wrong:
    - t: A parked car
      note: Here both are 0, so the claim fits.
    - t: A train at a steady 30 m/s
      note: Its velocity isn’t 0, so the claim says nothing about it.
    reply: It stands still for an instant, and its velocity is already changing to downward.
  prompt: '**Claim:** if the velocity is 0 right now, the acceleration is 0 too.'
  reference_answer: Velocity is the number now. Acceleration is how that number changes. One can be 0 without the
    other.
  difficulty: 2
- key: velocity-or-change-2
  concept: acceleration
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
      note: Look for one run that breaks it.
    reply: Changing quickly isn’t the same as being fast.
    inOrder: *id002
  - kind: choice
    ask: Which pair breaks it?
    right:
    - A scooter pulling away, a jet cruising
    wrong:
    - t: A jet taking off, a parked scooter
      note: Here the bigger acceleration is also faster. The claim fits.
    - t: Two scooters side by side at the same speed
      note: Nothing differs here, so nothing breaks.
    reply: The jet is far faster, and its velocity barely changes.
  prompt: '**Claim:** the thing with the bigger acceleration is moving faster.'
  reference_answer: A steady jet has an acceleration of 0 at 250 m/s. The scooter has one of 2 m/s² at walking pace.
  difficulty: 2
  case_of: velocity-or-change
- key: velocity-or-change-3
  concept: acceleration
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
    reply: However fast it goes.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - Acceleration measures the change, and there is none
    wrong:
    - t: Steady things move slowly
      note: A steady jet doesn’t.
    - t: The speed is 0 as well
      note: It can be anything, as long as it stays.
    reply: New minus old is 0, and 0 divided by any time is 0.
  prompt: '**Claim:** if the velocity stays the same, the acceleration is 0.'
  reference_answer: No change in velocity, no acceleration. That holds at 0 m/s and at 250 m/s.
  difficulty: 2
  case_of: velocity-or-change
- key: faster-or-slower
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: sort
  groups:
    Speeding up:
    - v = 3, a = 2
    - v = −3, a = −2
    Slowing down:
    - v = 3, a = −2
    - v = −3, a = 2
  replies:
  - piece: v = −3, a = −2
    note: 'Both point left. After a second it’s at −5 m/s: faster.'
  - piece: v = −3, a = 2
    note: 'After a second it’s at −1 m/s: slower, although a is plus.'
  prompt: What happens to the speed right now? v is the velocity, a the acceleration.
  reference_answer: Same signs speed up. Different signs slow down.
  difficulty: 2
- key: faster-or-slower-2
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: sort
  groups:
    Speeding up:
    - −1, −4, −7
    - 2, 3, 4
    Slowing down:
    - −9, −6, −3
    - 8, 5, 2
  replies:
  - piece: −1, −4, −7
    note: The numbers fall, but 7 m each second is faster than 1.
  - piece: −9, −6, −3
    note: The numbers rise, but 3 m each second is slower than 9.
  prompt: The numbers are velocities, one second apart. Sort the runs.
  reference_answer: 'Drop the signs and compare the sizes: growing means faster, shrinking means slower.'
  difficulty: 2
  case_of: faster-or-slower
- key: faster-or-slower-3
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: sort
  groups:
    To the right, plus:
    - Starting off to the right
    - Braking while going left
    To the left, minus:
    - Starting off to the left
    - Braking while going right
  replies:
  - piece: Braking while going left
    note: To lose speed to the left, the change has to point right.
  prompt: Right is plus. Which way does each acceleration point?
  reference_answer: 'Starting off: the same way as the motion. Braking: against it.'
  difficulty: 2
  case_of: faster-or-slower
- key: when-does-it-stop
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Same signs: faster. Different signs: slower.'
  - It loses 2 m/s every second.
  - Count until nothing is left.
  parts:
  - kind: choice
    ask: What happens to its speed right now?
    right:
    - It slows down
    wrong:
    - t: It speeds up
      note: Compare the two signs. They pull opposite ways.
    - t: It stays the same
      note: An acceleration always changes the velocity.
    reply: One points left, the other right.
  - kind: number
    ask: After how many seconds does it stand still?
    right: 4
    reply: 8 ÷ 2 = 4.
    slips:
    - t: -4
      note: Time runs forward. How many seconds until nothing is left?
    - t: 16
      note: 'Divide: how often does the change fit into the speed?'
    - t: 6
      note: That’s the speed left after one second. Keep going until it’s 0.
  prompt: A sled moves at −8 m/s with a steady acceleration of 2 m/s².
  reference_answer: The signs differ, so it slows down. It loses 2 m/s each second and stands still after 4 s.
  difficulty: 2
- key: when-does-it-stop-2
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Same signs: faster. Different signs: slower.'
  - It loses 4 m/s every second.
  - Count until nothing is left.
  parts:
  - kind: choice
    ask: What happens to its speed right now?
    right:
    - It slows down
    wrong:
    - t: It speeds up
      note: Compare the two signs. They pull opposite ways.
    - t: It stays the same
      note: An acceleration always changes the velocity.
    reply: One points left, the other right.
  - kind: number
    ask: After how many seconds does it stand still?
    right: 3
    reply: 12 ÷ 4 = 3.
    slips:
    - t: -3
      note: Time runs forward. How many seconds until nothing is left?
    - t: 48
      note: 'Divide: how often does the change fit into the speed?'
    - t: 8
      note: That’s the speed left after one second. Keep going until it’s 0.
  prompt: A bus moves at 12 m/s with a steady acceleration of −4 m/s².
  reference_answer: The signs differ, so it slows down. It loses 4 m/s each second and stands still after 3 s.
  difficulty: 2
  case_of: when-does-it-stop
- key: when-does-it-stop-3
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Same signs: faster. Different signs: slower.'
  - It loses 5 m/s every second.
  - Count until nothing is left.
  parts:
  - kind: choice
    ask: What happens to its speed right now?
    right:
    - It slows down
    wrong:
    - t: It speeds up
      note: Compare the two signs. They pull opposite ways.
    - t: It stays the same
      note: An acceleration always changes the velocity.
    reply: One points left, the other right.
  - kind: number
    ask: After how many seconds does it stand still?
    right: 2
    reply: 10 ÷ 5 = 2.
    slips:
    - t: -2
      note: Time runs forward. How many seconds until nothing is left?
    - t: 50
      note: 'Divide: how often does the change fit into the speed?'
    - t: 5
      note: That’s the speed left after one second. Keep going until it’s 0.
  prompt: A puck moves at −10 m/s with a steady acceleration of 5 m/s².
  reference_answer: The signs differ, so it slows down. It loses 5 m/s each second and stands still after 2 s.
  difficulty: 2
  case_of: when-does-it-stop
- key: brake-lights
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  code:
  - 'v, a = -3, -2    # m/s, m/s²'
  - is_faster = a * v > 0
  - 'print(is_faster)   # True'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Both point left, so its speed grows
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Negative numbers always mean faster
      note: −2 m/s² slows down something that goes right.
    reply: 'From −3 to −5 m/s: 5 m each second instead of 3.'
  prompt: 'A ghost flies left and gets faster. A tester says: “a is negative, so it must be braking.”'
  reference_answer: 'Minus says “to the left”. Two minuses multiplied give a plus: same direction, so faster.'
  difficulty: 2
- key: brake-lights-2
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  code:
  - 'v, a = -3, -2    # m/s, m/s²'
  - is_braking = a < 0
  - 'print(is_braking)   # True'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 matches the story. What does line 2 ask, and what should it ask?
    reply: Line 2 only asks which way the change points.
  - kind: fix
    ask: Fix it.
    text: is_braking = {{a * v}} < 0
    tiles:
    - t: v
      note: Going backward isn’t braking.
    - t: a + v
      note: −5 is below 0 as well, so the lights stay on.
    reply: Different signs multiply to something below 0.
    typed:
    - is_braking = v * a < 0
    - is_braking = (a > 0) != (v > 0)
    slips:
    - t: is_braking = v < 0
      note: Backing up isn’t braking.
  - kind: choice
    ask: What did line 2 forget?
    right:
    - Which way the car is going
    wrong:
    - t: How long it brakes
      note: Time doesn’t matter for “right now”.
    - t: How hard it brakes
      note: Any amount should turn the lights on.
    reply: Braking means that the change points against the motion.
  prompt: The brake lights come on while a car backs up faster and faster.
  reference_answer: Slowing down needs both signs. −3 and −2 point the same way, so this car speeds up.
  difficulty: 2
  case_of: brake-lights
- key: brake-lights-3
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 8      # m/s'
  - 'a = -2     # m/s²'
  - seconds = v / a
  - 'print(seconds)   # -4.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 match the story. Which line looks for the stop?
    reply: Line 3 asks when the cart gains 8 m/s, not when it loses them.
  - kind: fix
    ask: Fix it.
    text: seconds = {{-v}} / a
    tiles:
    - t: a
      note: a ÷ a is always 1.
    - t: 2 * v
      note: That gives −8, still in the past.
    reply: To get to 0, the velocity has to change by −8. −8 ÷ −2 = 4.
    typed:
    - seconds = v / -a
    - seconds = -(v / a)
    - seconds = 8 / 2
    - seconds = abs(v / a)
    slips:
    - t: seconds = v + a
      note: That’s the velocity after one second.
  - kind: choice
    ask: Why did a minus sign turn up?
    right:
    - The change needed is 0 − 8, not 8
    wrong:
    - t: Braking runs time backward
      note: Time runs forward, whatever the cart does.
    - t: The acceleration should be plus
      note: Then the cart would get faster.
    reply: 'New minus old once more: 0 − 8 = −8.'
  prompt: A cart rolls at 8 m/s and loses 2 m/s every second. The game says it stops in −4 s.
  reference_answer: 'It has to lose 8 m/s at 2 m/s each second: 4 seconds.'
  difficulty: 2
  case_of: brake-lights
- key: gaining-speed
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 4      # m/s'
  - 'for second in range(3):'
  - '    v = 2'
  - 'print(v)   # 2'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Work it out first: 4, then 6, then 8, then 10. Which line doesn’t count on?'
    reply: Line 3 throws the old velocity away.
  - kind: fix
    ask: Fix it.
    text: '    v = {{v + 2}}'
    tiles:
    - t: v * 2
      note: 'That doubles it every second: 32.'
    - t: 4 + 2
      note: That starts over each second and stays at 6.
    reply: 4 + 2 + 2 + 2 = 10.
    typed:
    - '    v = 2 + v'
    - '    v += 2'
    slips:
    - t: '    v = 2 * 3'
      note: That’s what it gains. It had 4 m/s already.
  - kind: choice
    ask: What did line 3 mix up?
    right:
    - The change, and the velocity itself
    wrong:
    - t: Meters and seconds
      note: There are no meters here.
    - t: Left and right
      note: Everything goes to the right.
    reply: Acceleration is what you add, not what you have.
  prompt: A kart moves at 4 m/s and gains 2 m/s every second, for 3 s. The game slows it down instead.
  reference_answer: 'Each second adds 2 m/s to what’s already there: 4 + 3 × 2 = 10 m/s.'
  difficulty: 2
- key: gaining-speed-2
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 3      # m/s'
  - 'a = 2      # m/s²'
  - 'for frame in range(4):'
  - '    v = v + a'
  - 'print(v)   # 11'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: How often does line 4 run in one second? How often should 2 m/s be added?
    reply: Line 4 adds a whole second’s worth in every frame.
  - kind: fix
    ask: Fix it.
    text: '    v = v + {{a / 4}}'
    tiles:
    - t: a * 4
      note: 'Now it gains even more: 35 m/s.'
    - t: '4'
      note: That adds 4 m/s in every frame.
    reply: Four frames of 0.5 make 2 m/s.
    typed:
    - '    v = v + 2 / 4'
    - '    v += a / 4'
    - '    v = v + 0.5'
    - '    v = v + a * 0.25'
    slips:
    - t: '    v = a / 4'
      note: That throws the old velocity away.
  - kind: choice
    ask: Why did it gain 8 m/s instead of 2?
    right:
    - 2 m/s is for a second, not for a frame
    wrong:
    - t: The kart started too fast
      note: 3 m/s is what the story says.
    - t: The loop runs one time too many
      note: Four frames in a second is right.
    reply: “Per second” has to be shared among the frames of that second.
  prompt: A slow-motion game draws 4 frames a second. The kart should gain 2 m/s in that second, and end at 5 m/s.
  reference_answer: Each frame is a quarter of a second, so it adds a quarter of 2 m/s.
  difficulty: 2
  case_of: gaining-speed
- key: gaining-speed-3
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  code:
  - 'before, after = 4, 10   # m/s'
  - seconds = 2
  - a = after / seconds
  - 'print(a)   # 5.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How much did the velocity really change? Which line uses something else?
    reply: Line 3 pretends that the train started from a standstill.
  - kind: fix
    ask: Fix it.
    text: a = ({{after - before}}) / seconds
    tiles:
    - t: after + before
      note: A sum isn’t a change.
    - t: before
      note: That’s only where it started.
    reply: 6 m/s in 2 s is 3 m/s².
    typed:
    - a = (10 - 4) / 2
    slips:
    - t: a = after - before
      note: That’s the whole change. It took 2 s.
  - kind: choice
    ask: When would line 3 be right?
    right:
    - If the train started at 0 m/s
    wrong:
    - t: If it took 1 s
      note: Then it would give 10 instead of 6.
    - t: If it were braking
      note: Braking needs new minus old as well.
    reply: From 0, the new velocity is the whole change.
  prompt: A train goes from 4 m/s to 10 m/s in 2 s. The game pushes the passengers back too hard.
  reference_answer: 'Acceleration is the change shared over the time: (10 − 4) ÷ 2 = 3 m/s².'
  difficulty: 2
  case_of: gaining-speed
- key: change-recall-1
  concept: acceleration
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Every {{second}}, the {{velocity}} grows by 3 {{m/s}}.
  decoys:
  - meter
  - position
  prompt: What does an acceleration of 3 m/s² tell you?
  reference_answer: Every second, the velocity grows by 3 m/s.
  difficulty: 1
- key: change-recall-2
  concept: acceleration
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: m/s²
  prompt: A bike goes from 3 m/s to 9 m/s in 2 s. What is its acceleration, in m/s²?
  reference_answer: (9 − 3) ÷ 2 = 3 m/s².
  difficulty: 1
- key: change-apply-1
  concept: acceleration
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: -3
  tolerance: 0
  unit: m/s
  prompt: A lift moves up at 5 m/s and has an acceleration of −2 m/s² for 4 s. Up is plus. What is its velocity
    then, in m/s?
  reference_answer: '5 − 2 × 4 = −3: by then it’s on its way down.'
  difficulty: 2
- key: change-distinguish-1
  concept: acceleration
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    'Yes':
    - A bus pulling away from the stop
    - A swing at its highest point
    'No':
    - A plane cruising at 250 m/s
    - A book lying on a table
  replies:
  - piece: A swing at its highest point
    note: It stands still only for an instant, and then comes back. Its velocity is changing.
  - piece: A plane cruising at 250 m/s
    note: Fast, but steady. Nothing changes.
  prompt: Which of these have an acceleration right now?
  reference_answer: Ask whether the velocity is changing, not whether there is a lot of it.
  difficulty: 3
- key: change-transfer-1
  concept: acceleration
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 10
  tolerance: 0
  unit: views per day each day
  prompt: A video got 100 new views per day last week, and gets 170 new views per day now, 7 days later. How fast
    is its daily count growing, in views per day, each day?
  reference_answer: (170 − 100) ÷ 7 = 10. The views are the position, views per day the velocity, and this is the
    acceleration.
  difficulty: 3
- key: sign-recall-1
  concept: speeding-up-or-slowing-down
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: If velocity and acceleration have {{different}} signs, the thing gets {{slower}}. With {{the same}} sign,
    it gets faster.
  decoys:
  - steadier
  - 'no'
  prompt: How do you see from the signs whether something slows down?
  reference_answer: 'Different signs for velocity and acceleration: slower. The same sign: faster.'
  difficulty: 1
- key: sign-recall-2
  concept: speeding-up-or-slowing-down
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: s
  prompt: A boat moves at −6 m/s with an acceleration of 2 m/s². After how many seconds does it stand still?
  reference_answer: 'It loses 2 m/s each second: 6 ÷ 2 = 3.'
  difficulty: 1
- key: sign-apply-1
  concept: speeding-up-or-slowing-down
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - v = −9 m/s, a = 5 m/s²
  - v = 9 m/s, a = −1 m/s²
  - v = 9 m/s, a = 2 m/s²
  - v = −9 m/s, a = −4 m/s²
  prompt: Put these in order, from the one losing speed fastest to the one gaining speed fastest.
  reference_answer: 'Each second: 5 lost, 1 lost, 2 gained, 4 gained.'
  difficulty: 2
- key: sign-distinguish-1
  concept: speeding-up-or-slowing-down
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Where it is:
    - x = −4 m
    Which way it moves:
    - v = −4 m/s
    Which way its velocity changes:
    - a = −4 m/s²
  replies:
  - piece: a = −4 m/s²
    note: It may be braking or getting faster. You need the velocity to tell.
  prompt: What does each minus sign say?
  reference_answer: On a position it’s a place, on a velocity a direction, on an acceleration the direction of the
    change.
  difficulty: 3
- key: sign-transfer-1
  concept: speeding-up-or-slowing-down
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: You still lose money, but less each month
    correct: true
  - text: You’re saving money again
    note: The balance still goes down by 50 a month.
  - text: You lose more every month
    note: 50 is less than 80 and 110.
  prompt: Your bank balance changes by −50 dollars a month. Last month it was −80, the month before −110. What is
    going on?
  reference_answer: The balance still falls, but each month by less. The change of the change points up.
  difficulty: 3
- key: change-connect-1
  concept: acceleration
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'v, a = 9, -2     # m/s, m/s²'
  - 'for second in range(3):'
  - '    v = a'
  - print(v)
  wrong: 2
  fix: '    v = v + a'
  decoys:
  - '    v = v - a'
  - '    v = v * a'
  replies:
  - piece: '    v = v - a'
    note: a is −2 already, so taking it away makes the cart faster.
  prompt: A cart at 9 m/s brakes by 2 m/s every second, for 3 s. It should end at 3 m/s. Fix the wrong line.
  reference_answer: 'Keep the old velocity and add the change: 9 − 2 − 2 − 2 = 3.'
  difficulty: 3
---

## Fast, or getting faster? {#change}
<!-- locator: Idea 1 -->
<!-- concept: acceleration -->
<!-- short -->

Your runner now has a velocity. In a real race nobody starts at full speed, so the velocity has to change.

<!-- figure: 1 -->

### Bend the velocity
This graph shows the **velocity** now. High means fast, not far.

<!-- figure: 2 -->

### What counts as accelerating
Back to the two cars.

<!-- figure: 3 -->

<!-- task: steady-gain -->

<!-- task: draw-the-speed-up -->

<!-- task: velocity-or-change -->

## Does minus mean braking? {#sign}
<!-- locator: Idea 2 -->
<!-- concept: speeding-up-or-slowing-down -->
<!-- short -->

### The ghost that “braked”
A ghost flies to the left. Right is plus.

<!-- figure: 1 -->

<!-- task: faster-or-slower -->

<!-- task: when-does-it-stop -->

### What an average hides
Both karts go from 0 to 6 m/s in 3 s.

<!-- figure: 2 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: acceleration -->
<!-- short -->

<!-- task: brake-lights -->

<!-- task: gaining-speed -->

### Tell a friend
Velocity says how the position changes. Acceleration says how the velocity changes. To know whether something speeds up, look at both signs.

Next puzzle: you’ve now dragged two kinds of graph. They look alike. How do you keep them apart?

## How the velocity changes {#full-change}
<!-- locator: Full text -->

**Acceleration** is the change in velocity divided by the time it took: new velocity minus old one, shared over the seconds. From 2 m/s to 14 m/s in 4 s, that’s 12 ÷ 4 = 3 m/s each second.

The unit looks odd at first. “3 meters per second, per second” means that every second adds 3 m/s. It’s written m/s².

A jet at a steady 250 m/s has an acceleration of 0. A ball at the top of its flight has a velocity of 0 for an instant, and its velocity is changing all the same. Fast and accelerating are two different things.

In code you keep the old velocity and add the change. With several frames in a second, each frame gets its share: acceleration times the length of the frame.

## What the sign says {#full-sign}
<!-- locator: Full text -->

The sign of an acceleration tells you which way the velocity is being pushed. It doesn’t tell you whether the thing slows down. For that, compare it with the velocity:

- The **same** sign: speeding up. −3 m/s with −2 m/s² becomes −5 m/s.
- **Different** signs: slowing down. −3 m/s with 2 m/s² becomes −1 m/s.

If the signs differ for long enough, the thing stops, turns around, and then speeds up the other way.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

An average acceleration compares only the last velocity with the first. One kart can jump to full speed in the first second and another can build it up slowly, with the same average.

“Changing evenly” is a simplification too. A real car pulls hardest when it’s slow. For a game, a steady number is often good enough, and you can use a new one for every frame.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Acceleration](https://openstax.org/books/college-physics-2e/pages/2-4-acceleration) in College Physics 2e by OpenStax, a free textbook.
- [The Moving Man](https://phet.colorado.edu/en/simulations/moving-man) by PhET, where you can set an acceleration and watch three graphs at once.
