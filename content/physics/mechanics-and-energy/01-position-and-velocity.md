---
slug: position-and-velocity
title: Position and velocity
objectives:
- Say where something is, and from which zero
- Tell displacement from distance, and velocity from speed
- Work out an average velocity and read its sign
concepts:
- velocity-and-speed
- position-and-displacement
exercises:
- key: there-and-back
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - For velocity, take steps to the left away.
  - For speed, count every meter, whichever way it went.
  - Divide each one by the whole time.
  parts:
  - kind: number
    ask: Average velocity, in m/s?
    right: 2
    reply: 9 − 3 = 6 m, and 6 ÷ 3 = 2.
    slips:
    - t: 4
      note: That’s the speed. Velocity takes the way back off.
    - t: -2
      note: Right size. Which side of the start is the end on?
    - t: 6
      note: That’s how far the position changed. Divide it by the 3 s.
  - kind: number
    ask: Average speed, in m/s?
    right: 4
    reply: 9 + 3 = 12 m, and 12 ÷ 3 = 4.
    slips:
    - t: 2
      note: That still takes the way back off. Speed counts every meter.
    - t: -4
      note: A speed has no direction, so it’s never below zero.
    - t: 12
      note: That’s the whole distance. Divide it by the 3 s.
  prompt: Ada runs 9 m right, then 3 m left. It takes 3 s in all. Right counts as plus.
  reference_answer: 'Velocity: 9 − 3 = 6 m in 3 s, so 2 m/s. Speed: 12 m in 3 s, so 4 m/s.'
  difficulty: 2
- key: there-and-back-2
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - For velocity, take steps to the left away.
  - For speed, count every meter, whichever way it went.
  - Divide each one by the whole time.
  parts:
  - kind: number
    ask: Average velocity, in m/s?
    right: 2
    reply: 10 − 2 = 8 m, and 8 ÷ 4 = 2.
    slips:
    - t: 3
      note: That’s the speed. Velocity takes the way back off.
    - t: -2
      note: Right size. Which side of the start is the end on?
    - t: 8
      note: That’s how far the position changed. Divide it by the 4 s.
  - kind: number
    ask: Average speed, in m/s?
    right: 3
    reply: 10 + 2 = 12 m, and 12 ÷ 4 = 3.
    slips:
    - t: 2
      note: That still takes the way back off. Speed counts every meter.
    - t: -3
      note: A speed has no direction, so it’s never below zero.
    - t: 12
      note: That’s the whole distance. Divide it by the 4 s.
  prompt: Bo runs 10 m right, then 2 m left. It takes 4 s in all. Right counts as plus.
  reference_answer: 'Velocity: 10 − 2 = 8 m in 4 s, so 2 m/s. Speed: 12 m in 4 s, so 3 m/s.'
  difficulty: 2
  case_of: there-and-back
- key: there-and-back-3
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - For velocity, take steps to the left away.
  - For speed, count every meter, whichever way it went.
  - Divide each one by the whole time.
  parts:
  - kind: number
    ask: Average velocity, in m/s?
    right: -2
    reply: 3 − 9 = −6 m, and −6 ÷ 3 = −2.
    slips:
    - t: 4
      note: That’s the speed. Velocity takes the way back off.
    - t: 2
      note: Right size. Which side of the start is the end on?
    - t: -6
      note: That’s how far the position changed. Divide it by the 3 s.
  - kind: number
    ask: Average speed, in m/s?
    right: 4
    reply: 3 + 9 = 12 m, and 12 ÷ 3 = 4.
    slips:
    - t: 2
      note: That still takes the way back off. Speed counts every meter.
    - t: -4
      note: A speed has no direction, so it’s never below zero.
    - t: 12
      note: That’s the whole distance. Divide it by the 3 s.
  prompt: Cy runs 3 m right, then 9 m left. It takes 3 s in all. Right counts as plus.
  reference_answer: 'Velocity: 3 − 9 = −6 m in 3 s, so −2 m/s. Speed: 12 m in 3 s, so 4 m/s.'
  difficulty: 2
  case_of: there-and-back
- key: there-and-back-4
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - For velocity, take steps to the left away.
  - For speed, count every meter, whichever way it went.
  - Divide each one by the whole time.
  parts:
  - kind: number
    ask: Average velocity, in m/s?
    right: -3
    reply: −8 + 2 = −6 m, and −6 ÷ 2 = −3.
    slips:
    - t: 5
      note: That’s the speed. Velocity takes the way back off.
    - t: 3
      note: Right size. Which side of the start is the end on?
    - t: -6
      note: That’s how far the position changed. Divide it by the 2 s.
  - kind: number
    ask: Average speed, in m/s?
    right: 5
    reply: 8 + 2 = 10 m, and 10 ÷ 2 = 5.
    slips:
    - t: 3
      note: That still takes the way back off. Speed counts every meter.
    - t: -5
      note: A speed has no direction, so it’s never below zero.
    - t: 10
      note: That’s the whole distance. Divide it by the 2 s.
  prompt: Dee runs 8 m left, then 2 m right. It takes 2 s in all. Right counts as plus.
  reference_answer: 'Velocity: −8 + 2 = −6 m in 2 s, so −3 m/s. Speed: 10 m in 2 s, so 5 m/s.'
  difficulty: 2
  case_of: there-and-back
- key: place-the-end
  concept: velocity-and-speed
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
    - meters
  solved:
  - Go 3 seconds across.
  - Every second adds 2 m, to the right, so up.
  - Seconds across, meters up.
  parts:
  - kind: place
    ask: Drag the end of the line there.
    start:
    - 1
    - 1
    right:
    - 3
    - 6
    t: Ada
    reply: 3 × 2 = 6 m.
    slips:
    - t:
      - 3
      - 2
      note: That’s one second’s worth. There are 3 seconds.
    - t:
      - 6
      - 3
      note: Seconds go across, meters go up. These are swapped.
  prompt: Ada starts at 0 m and keeps a velocity of 2 m/s. Where does the line end after 3 s?
  reference_answer: 3 seconds of 2 m each is 6 m, so the line ends at 3 s and 6 m.
  difficulty: 2
- key: place-the-end-2
  concept: velocity-and-speed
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
    - meters
  solved:
  - Go 3 seconds across.
  - Every second adds 2 m, to the left, so down.
  - Seconds across, meters up.
  parts:
  - kind: place
    ask: Drag the end of the line there.
    start:
    - 1
    - 1
    right:
    - 3
    - -6
    t: Bo
    reply: 3 × −2 = −6 m.
    slips:
    - t:
      - 3
      - -2
      note: That’s one second’s worth. There are 3 seconds.
  prompt: Bo starts at 0 m and keeps a velocity of −2 m/s. Where does the line end after 3 s?
  reference_answer: 3 seconds of −2 m each is −6 m, so the line ends at 3 s and −6 m.
  difficulty: 2
  case_of: place-the-end
- key: place-the-end-3
  concept: velocity-and-speed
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
    - meters
  solved:
  - Go 2 seconds across.
  - Every second adds 3 m, to the right, so up.
  - Seconds across, meters up.
  parts:
  - kind: place
    ask: Drag the end of the line there.
    start:
    - 1
    - 1
    right:
    - 2
    - 6
    t: Cy
    reply: 2 × 3 = 6 m.
    slips:
    - t:
      - 2
      - 3
      note: That’s one second’s worth. There are 2 seconds.
    - t:
      - 6
      - 2
      note: Seconds go across, meters go up. These are swapped.
  prompt: Cy starts at 0 m and keeps a velocity of 3 m/s. Where does the line end after 2 s?
  reference_answer: 2 seconds of 3 m each is 6 m, so the line ends at 2 s and 6 m.
  difficulty: 2
  case_of: place-the-end
- key: place-the-end-4
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - -6
    - 4
    names:
    - seconds
    - meters
  solved:
  - Go 5 seconds across.
  - Every second adds 1 m, to the left, so down.
  - Seconds across, meters up.
  parts:
  - kind: place
    ask: Drag the end of the line there.
    start:
    - 1
    - 1
    right:
    - 5
    - -5
    t: Dee
    reply: 5 × −1 = −5 m.
    slips:
    - t:
      - 5
      - -1
      note: That’s one second’s worth. There are 5 seconds.
  prompt: Dee starts at 0 m and keeps a velocity of −1 m/s. Where does the line end after 5 s?
  reference_answer: 5 seconds of −1 m each is −5 m, so the line ends at 5 s and −5 m.
  difficulty: 2
  case_of: place-the-end
- key: does-it-hold
  concept: velocity-and-speed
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
    reply: Ending where you began is enough for 0.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which run breaks it?
    right:
    - 5 m right, then 5 m left
    wrong:
    - t: 5 m right, then a rest
      note: This one ends 5 m away, so its average velocity isn’t 0.
    - t: Standing still all along
      note: This one fits the claim. You need one that breaks it.
    reply: 'Up by 5, down by 5: the position changed by 0, and the runner ran 10 m.'
  prompt: '**Claim:** if the average velocity is 0, the runner never moved.'
  reference_answer: Average velocity only compares the end with the start. A runner who comes back gets 0.
  difficulty: 2
- key: does-it-hold-2
  concept: velocity-and-speed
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
    reply: The minus sign says which way, not how slow.
    inOrder: *id002
  - kind: choice
    ask: Which pair breaks it?
    right:
    - −6 m/s and 2 m/s
    wrong:
    - t: 1 m/s and 2 m/s
      note: Here the smaller number is the slower runner, so the claim fits.
    - t: −1 m/s and 2 m/s
      note: −1 is smaller, and that runner is slower too. The claim fits.
    reply: −6 is less than 2, but that runner covers 6 m each second.
  prompt: '**Claim:** the smaller velocity belongs to the slower runner.'
  reference_answer: To compare how fast they are, drop the sign. −6 m/s is faster than 2 m/s, and goes left.
  difficulty: 2
  case_of: does-it-hold
- key: does-it-hold-3
  concept: velocity-and-speed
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
    reply: Whatever the run looks like.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - Turning back adds distance and takes displacement away
    wrong:
    - t: Speed uses a shorter time
      note: Both divide by the same time.
    - t: Runners speed up as they go
      note: It holds for a steady runner as well.
    reply: One way only, they’re equal in size. Each turn pulls them apart.
  prompt: '**Claim:** the average speed is at least as big as the average velocity.'
  reference_answer: Distance counts every meter. Displacement loses the meters you ran back.
  difficulty: 2
  case_of: does-it-hold
- key: home-again
  concept: position-and-displacement
  kind: check
  dimension: application
  format: sort
  groups:
    Ends where it began:
    - 6 m right, then 6 m left
    - One full lap of a round track
    Ends somewhere else:
    - 4 m left, then 4 m left again
    - 9 m right, then 2 m left
  replies:
  - piece: One full lap of a round track
    note: A long way round, and back on the same spot.
  - piece: 4 m left, then 4 m left again
    note: Both steps go left, so they add up to 8 m left.
  prompt: Which of these runs change the position overall?
  reference_answer: Add the steps with their signs. Only a total of 0 brings you back.
  difficulty: 2
- key: home-again-2
  concept: position-and-displacement
  kind: check
  dimension: application
  format: sort
  groups:
    To the right, plus:
    - From −8 m to −2 m
    - From 1 m to 5 m
    To the left, minus:
    - From −2 m to −8 m
    - From 6 m to 3 m
  replies:
  - piece: From −8 m to −2 m
    note: 'New minus old: −2 − (−8) = 6. That’s to the right.'
  - piece: From 6 m to 3 m
    note: Both positions are plus, but 3 − 6 is −3.
  prompt: Each runner moves from one position to another. Which way is the displacement?
  reference_answer: New position minus old one. The positions may be below zero while the displacement is above
    it.
  difficulty: 2
  case_of: home-again
- key: home-again-3
  concept: position-and-displacement
  kind: check
  dimension: application
  format: sort
  groups:
    5 m to the right:
    - From 2 m to 7 m
    - 7 m right, then 2 m left
    5 m to the left:
    - From 4 m to −1 m
    - 8 m left, then 3 m right
  replies:
  - piece: From 4 m to −1 m
    note: 'New minus old: −1 − 4 = −5.'
  - piece: 8 m left, then 3 m right
    note: −8 + 3 = −5, so it ends to the left.
  prompt: Sort these runs by where they end, seen from the start.
  reference_answer: Each run has a displacement of 5 m or −5 m, however far the runner really ran.
  difficulty: 2
  case_of: home-again
- key: move-the-zero
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  solved:
  - The spot of the new zero has to read 0.
  - Take the same number away from every position.
  - 'Displacement: where you want to go, minus where you are.'
  parts:
  - kind: number
    ask: The runner’s new position, in m?
    right: 2
    reply: 6 − 4 = 2.
    slips:
    - t: 6
      note: The runner stood still, but the zero moved, so the number changes.
    - t: 10
      note: 'Check with the new zero itself: its old number has to turn into 0.'
    - t: -2
      note: Right size. Which side of the new zero is it on?
  - kind: number
    ask: Displacement from the runner to the coin now, in m?
    right: 3
    reply: 5 − 2 = 3. It was 3 before, too.
    slips:
    - t: -3
      note: Right size. Take the runner’s position from the target’s.
    - t: 5
      note: That’s where the coin is, counted from the new zero.
    - t: -1
      note: Both ends moved by the same amount, so it cancels.
  prompt: The runner is at 6 m and the coin is at 9 m. Then you move the zero to where 4 m used to be.
  reference_answer: 'Take 4 away from every position: 2 m and 5 m. The displacement is 3 m, before and after.'
  difficulty: 2
- key: move-the-zero-2
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  solved:
  - The spot of the new zero has to read 0.
  - Take the same number away from every position.
  - 'Displacement: where you want to go, minus where you are.'
  parts:
  - kind: number
    ask: The runner’s new position, in m?
    right: -2
    reply: 8 − 10 = −2.
    slips:
    - t: 8
      note: The runner stood still, but the zero moved, so the number changes.
    - t: 18
      note: 'Check with the new zero itself: its old number has to turn into 0.'
    - t: 2
      note: Right size. Which side of the new zero is it on?
  - kind: number
    ask: Displacement from the runner to the key now, in m?
    right: 5
    reply: 3 − (−2) = 5. It was 5 before, too.
    slips:
    - t: -5
      note: Both ends moved by the same amount, so it cancels.
    - t: 3
      note: That’s where the key is, counted from the new zero.
  prompt: The runner is at 8 m and the key is at 13 m. Then you move the zero to where 10 m used to be.
  reference_answer: 'Take 10 away from every position: −2 m and 3 m. The displacement is 5 m, before and after.'
  difficulty: 2
  case_of: move-the-zero
- key: move-the-zero-3
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  solved:
  - The spot of the new zero has to read 0.
  - Take the same number away from every position.
  - 'Displacement: where you want to go, minus where you are.'
  parts:
  - kind: number
    ask: The runner’s new position, in m?
    right: 5
    reply: 3 − (−2) = 5.
    slips:
    - t: 3
      note: The runner stood still, but the zero moved, so the number changes.
    - t: 1
      note: 'Check with the new zero itself: its old number has to turn into 0.'
    - t: -5
      note: Right size. Which side of the new zero is it on?
  - kind: number
    ask: Displacement from the runner to the ladder now, in m?
    right: -4
    reply: 1 − 5 = −4. It was −4 before, too.
    slips:
    - t: 4
      note: Right size. Take the runner’s position from the target’s.
    - t: 1
      note: That’s where the ladder is, counted from the new zero.
    - t: -2
      note: Both ends moved by the same amount, so it cancels.
  prompt: The runner is at 3 m and the ladder is at −1 m. Then you move the zero to where −2 m used to be.
  reference_answer: 'Take −2 away from every position: 5 m and 1 m. The displacement is −4 m, before and after.'
  difficulty: 2
  case_of: move-the-zero
- key: kicked-for-running
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  code:
  - 'distance = 400    # one lap, in m'
  - 'moved = 0         # end minus start'
  - speed = moved / 80
  - 'print(speed)      # 0.0'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are true for a lap. Which line picks the wrong one?
    reply: Line 3 asks how far the runner got, not how much they ran.
  - kind: fix
    ask: Fix it.
    text: speed = {{distance}} / 80
    tiles:
    - t: (2 * moved)
      note: Twice 0 is still 0.
    - t: (moved - distance)
      note: That gives −5. A speed has no direction.
    reply: 400 m in 80 s is 5 m/s. Nobody is standing still.
    typed:
    - speed = 400 / 80
    - speed = distance/80
    slips:
    - t: speed = 80 / distance
      note: That’s seconds for each meter. Meters go on top.
    - t: speed = distance
      note: That’s the distance. Divide it by the time.
  - kind: choice
    ask: Why did it come out as 0?
    right:
    - A lap ends where it began
    wrong:
    - t: The runner was too slow
      note: They ran 5 m each second.
    - t: The time was too short
      note: Any time would give 0 here.
    - t: Speed can’t be measured on a curve
      note: 'It can: count the meters along it.'
    reply: Average velocity only sees the start and the end.
  prompt: A game removes anyone who stands still. It just removed a runner who did a full lap in 80 s.
  reference_answer: 'The check used displacement, which is 0 after a lap. Speed needs the distance: 400 ÷ 80 = 5
    m/s.'
  difficulty: 2
- key: kicked-for-running-2
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  code:
  - start, end = 9, 3
  - seconds = 2
  - velocity = (start - end) / seconds
  - 'print(velocity)   # 3.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 match the story. Which line turns the crab around?
    reply: Line 3 takes the end from the start.
  - kind: fix
    ask: Fix it.
    text: velocity = ({{end - start}}) / seconds
    tiles:
    - t: end + start
      note: A sum can’t say which way it went.
    - t: start
      note: That’s only where it began.
    reply: '3 − 9 = −6 m in 2 s is −3 m/s: to the left.'
    typed:
    - velocity = -(start - end) / seconds
    - velocity = (3 - 9) / 2
    - velocity = (end - start) / 2
    slips:
    - t: velocity = seconds / (end - start)
      note: 'That’s upside down: meters go on top.'
  - kind: choice
    ask: Why did the crab turn around?
    right:
    - Old minus new flips the sign
    wrong:
    - t: The crab moved too fast
      note: The size, 3 m/s, was right all along.
    - t: The time should be negative
      note: Time only runs forward.
    - t: Both positions are above zero
      note: They can be. The crab still went left.
    reply: Displacement is new minus old. The other way around, every direction flips.
  prompt: A crab walks from 9 m to 3 m in 2 s. The game draws it walking to the right.
  reference_answer: 'Displacement is new minus old: 3 − 9 = −6. Divided by 2 s, that’s −3 m/s.'
  difficulty: 2
  case_of: kicked-for-running
- key: kicked-for-running-3
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  code:
  - meters = 100
  - seconds = 10
  - velocity = seconds / meters
  - 'print(velocity)   # 0.1'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Lines 1 and 2 match the story. Say line 3 aloud: seconds for each meter?'
    reply: Line 3 is upside down.
  - kind: fix
    ask: Fix it.
    text: velocity = {{meters / seconds}}
    tiles:
    - t: meters * seconds
      note: That gives 1000. More time should make it slower, not faster.
    - t: meters - seconds
      note: Meters and seconds can’t be taken from each other.
    reply: 100 m in 10 s is 10 m for each second.
    typed:
    - velocity = 100 / 10
    slips:
    - t: velocity = meters
      note: That’s how far, not how far each second.
  - kind: choice
    ask: What did 0.1 really tell you?
    right:
    - The seconds each meter takes
    wrong:
    - t: The meters in each second
      note: That’s 10, not 0.1.
    - t: The distance left to go
      note: There’s no distance to go in this code.
    - t: 'Nothing: it’s a rounding mistake'
      note: It’s exact. It answers another question.
    reply: Meters per second puts meters on top.
  prompt: A cart covers 100 m in 10 s, always to the right. The game moves it far too slowly.
  reference_answer: Velocity is meters for each second, so 100 ÷ 10 = 10 m/s.
  difficulty: 2
  case_of: kicked-for-running
- key: counting-steps
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  code:
  - 'x = 6              # meters'
  - 'for step in [3, -8, 1]:'
  - '    x = x + abs(step)'
  - 'print(x)           # 18'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Add the steps by hand: 6 + 3 − 8 + 1. Which line loses the minus?'
    reply: Line 3 makes every step count to the right.
  - kind: fix
    ask: Fix it.
    text: '    x = x + {{step}}'
    tiles:
    - t: -step
      note: 'That sends every step the wrong way: 6 − 3 + 8 − 1 = 10.'
    - t: max(step, 0)
      note: That skips the step to the left and ends at 10.
    reply: 6 + 3 − 8 + 1 = 2.
    typed:
    - '    x = step + x'
    - '    x += step'
    slips:
    - t: '    x = step'
      note: That forgets where the runner was.
    - t: '    x = x - step'
      note: That sends every step the wrong way.
  - kind: choice
    ask: What was line 3 really adding up?
    right:
    - The distance, on top of the start
    wrong:
    - t: The displacement
      note: That would be 3 − 8 + 1 = −4.
    - t: The velocity
      note: There’s no time in this code.
    - t: The number of steps
      note: There are only 3 steps.
    reply: '`abs` drops the minus sign, and the sign is what says left.'
  prompt: The runner starts at 6 m. Steps to the right are plus, steps to the left are minus. It should end at 2
    m.
  reference_answer: 'A position needs steps with their signs: 6 + 3 − 8 + 1 = 2.'
  difficulty: 2
- key: counting-steps-2
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  code:
  - 'door = 12      # from the left edge'
  - 'runner = 3     # from the flag'
  - 'flag = 5       # from the left edge'
  - to_go = door - runner
  - 'print(to_go)   # 9'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Read the comments. Do both numbers in line 4 count from the same spot?
    reply: Line 4 mixes two zeros.
  - kind: fix
    ask: Fix it.
    text: to_go = door - ({{runner + flag}})
    tiles:
    - t: runner - flag
      note: That puts the runner left of the edge, and gives 14.
    - t: flag
      note: That’s the way from the flag. The runner is 3 m further.
    reply: The runner is 5 + 3 = 8 m from the edge, and 12 − 8 = 4.
    typed:
    - to_go = door - runner - flag
    - to_go = door - flag - runner
    - to_go = door - (flag + runner)
    - to_go = 12 - 8
    slips:
    - t: to_go = runner - door
      note: Same two zeros, and now the sign is flipped as well.
  - kind: choice
    ask: Why was 9 wrong?
    right:
    - The two positions had different zeros
    wrong:
    - t: The door was measured backward
      note: The door’s 12 m is fine.
    - t: The runner should be negative
      note: The runner is past the flag, so 3 is right.
    - t: Distances can’t be subtracted
      note: They can, once both count from one zero.
    reply: Subtract two positions only when they share a zero.
  prompt: The door is 12 m from the left edge. The runner is 3 m past the flag, and the flag is 5 m from the left
    edge. How far to the door?
  reference_answer: 'Bring both to one zero first: the runner is at 8 m, so the door is 4 m away.'
  difficulty: 2
  case_of: counting-steps
- key: counting-steps-3
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  code:
  - 'x = 4          # meters'
  - x = x - 7
  - 'print(x)       # -3'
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
    - '4 − 7 is −3: left of the flag'
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Negative positions get fixed later
      note: Nothing changes it. −3 is the answer.
    reply: A position below zero is simply on the other side of the zero.
  prompt: Zero is the start flag. The runner is at 4 m and goes 7 m left. A tester says a position can’t be negative.
  reference_answer: The runner ends 3 m to the left of the flag. The minus sign says exactly that.
  difficulty: 2
  case_of: counting-steps
- key: sign-of-trouble
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  code:
  - start, end = 2, -4
  - seconds = 3
  - velocity = (end - start) / seconds
  - 'print(velocity)   # -2.0'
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
    - It moved 6 m left in 3 s
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The bat ended below zero
      note: From 9 m to 3 m the velocity is negative too.
    reply: −4 − 2 = −6 m, and −6 ÷ 3 = −2 m/s. The minus means left.
  prompt: A bat flies from 2 m to −4 m in 3 s. A tester reports the minus sign as a bug.
  reference_answer: New minus old is −6 m. In 3 s that’s −2 m/s, so 2 m to the left each second.
  difficulty: 2
- key: sign-of-trouble-2
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  code:
  - 'crab = -5          # m/s'
  - 'snail = 1          # m/s'
  - is_faster = crab > snail
  - 'print(is_faster)   # False'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Both velocities are right. Which line forgets what the minus means?
    reply: Line 3 compares velocities, and the question was about speed.
  - kind: fix
    ask: Fix it.
    text: is_faster = {{abs(crab)}} > snail
    tiles:
    - t: crab + snail
      note: That gives −4, still below 1.
    - t: crab * 2
      note: That gives −10, even further below.
    reply: 5 m each second beats 1 m.
    typed:
    - is_faster = -crab > snail
    - is_faster = abs(crab) > abs(snail)
    - is_faster = snail < abs(crab)
    slips: []
  - kind: choice
    ask: Why did the crab lose?
    right:
    - Its direction counted as slowness
    wrong:
    - t: It ran a shorter way
      note: No distances are compared here.
    - t: Crabs are measured in other units
      note: Both are in m/s.
    - t: The numbers are too close
      note: 5 and 1 aren’t close.
    reply: The sign says left. The size says how fast.
  prompt: The crab runs 5 m to the left each second. The snail does 1 m to the right. The game says the crab isn’t
    faster.
  reference_answer: 'To compare speeds, drop the signs first: 5 is more than 1.'
  difficulty: 2
  case_of: sign-of-trouble
- key: sign-of-trouble-3
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  code:
  - start, end = 3, 3
  - seconds = 4
  - velocity = (end - start) / seconds
  - 'print(velocity)   # 0.0'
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
    - The end and the start are the same spot
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The guard must have stood still
      note: The guard walked. Only the total change is 0.
    reply: The average velocity really is 0. To see the walk, use the distance.
  prompt: A guard walks to the wall and back to 3 m, in 4 s. A tester says 0 must be a bug, because the guard moved.
  reference_answer: Average velocity compares the end with the start. Here they agree, so it’s 0, however far the
    guard walked.
  difficulty: 2
  case_of: sign-of-trouble
- key: position-recall-1
  concept: position-and-displacement
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Take the {{old}} position from the {{new}} one. That gives {{−4}} m.
  decoys:
  - '4'
  - '10'
  replies:
  - piece: '4'
    gap: 3
    note: Right size. The runner went left.
  prompt: A runner goes from 7 m to 3 m. What is the displacement?
  reference_answer: 'New minus old: 3 − 7 = −4 m.'
  difficulty: 1
- key: position-recall-2
  concept: position-and-displacement
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Distance counts {{every meter}} of the way. Displacement only compares the {{end}} with the {{start}}.
  decoys:
  - the fastest part
  - middle
  prompt: What do distance and displacement look at?
  reference_answer: Distance adds up every meter of the way. Displacement only compares the two ends.
  difficulty: 1
- key: position-apply-1
  concept: position-and-displacement
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: -2
  tolerance: 0
  unit: m
  prompt: A lift stops 3 m above the street, goes up 9 m, then down 14 m. The street is zero and up is plus. Where
    is it now, in m?
  reference_answer: '3 + 9 − 14 = −2: 2 m below the street.'
  difficulty: 2
- key: position-distinguish-1
  concept: position-and-displacement
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The distance:
    - How worn are the van’s tires?
    - How much fuel did the trip burn?
    The displacement:
    - Is the van back at the depot?
    - How far off is the start, as the crow flies?
  replies:
  - piece: Is the van back at the depot?
    note: It may have driven all day. Only the end and the start matter.
  prompt: What does each question need?
  reference_answer: Wear and fuel follow every meter. The way home only depends on where you are now.
  difficulty: 3
- key: position-transfer-1
  concept: position-and-displacement
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: From 7 to 3, still 4 floors down
    correct: true
  - text: From 7 to 3, now 5 floors down
    note: Both ends shift by 1, so the difference stays.
  - text: From 6 to 2, still 4 floors down
    note: Their zero is somewhere else, so their numbers differ.
  prompt: One building calls its ground floor 0. The building next door calls the same floor 1. You go from floor
    6 to floor 2 in the first one. How would the neighbors write that trip?
  reference_answer: 'Every number goes up by 1, and the trip stays the same: −4 floors.'
  difficulty: 3
- key: velocity-recall-1
  concept: velocity-and-speed
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: '{{Velocity}} can be below zero, because its sign says {{which way}}. {{Speed}} never is.'
  decoys:
  - Time
  - how long
  prompt: Which one knows the direction?
  reference_answer: Velocity says how fast and which way. Speed only says how fast.
  difficulty: 1
- key: velocity-recall-2
  concept: velocity-and-speed
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: m/s
  prompt: A cart goes from 2 m to 14 m in 4 s. What is its average velocity, in m/s?
  reference_answer: 14 − 2 = 12 m in 4 s is 3 m/s.
  difficulty: 1
- key: velocity-apply-1
  concept: velocity-and-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m/s
  prompt: A robot drives 15 m right in 2 s, then 5 m left in 3 s. What is its average velocity over the whole trip,
    in m/s?
  reference_answer: 'It ends 10 m to the right after 5 s: 10 ÷ 5 = 2 m/s. The average speed is 20 ÷ 5 = 4 m/s.'
  difficulty: 2
- key: velocity-distinguish-1
  concept: velocity-and-speed
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Speed is enough:
    - Did the car break the 50 km/h limit?
    - How long will 100 km of road take?
    You need the velocity:
    - Will two robots on one rail meet?
    - Which end of the platform will the train reach?
  replies:
  - piece: Will two robots on one rail meet?
    note: Two robots at 1 m/s may drive toward each other or apart.
  prompt: Is the speed enough, or do you need the velocity?
  reference_answer: Ask whether the answer changes when somebody turns around.
  difficulty: 3
- key: velocity-transfer-1
  concept: velocity-and-speed
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: -5
  tolerance: 0
  unit: dollars per day
  prompt: A bank balance goes from 80 to 50 dollars in 6 days. It has an average rate of change, just like a velocity.
    What is it, in dollars per day?
  reference_answer: 50 − 80 = −30 dollars in 6 days is −5 dollars per day. The minus says the balance falls.
  difficulty: 3
- key: velocity-connect-1
  concept: velocity-and-speed
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - start, end = 10, 4
  - seconds = 3
  - v = abs(end - start) / seconds
  wrong: 2
  fix: v = (end - start) / seconds
  decoys:
  - v = (end + start) / seconds
  - v = abs(start - end) / seconds
  replies:
  - piece: v = abs(start - end) / seconds
    note: '`abs` still drops the sign, whichever comes first.'
  prompt: A ball rolls from 10 m to 4 m in 3 s. On screen it rolls the wrong way. Fix the wrong line.
  reference_answer: '`abs` throws the minus sign away. Without it, −6 ÷ 3 = −2 m/s, to the left.'
  difficulty: 3
---

## Same distance, same velocity? {#velocity}
<!-- locator: Idea 1 -->
<!-- concept: velocity-and-speed -->
<!-- short -->

You’re building a 2D game, and its physics comes first. Two test runners just did 8 m each.

<!-- figure: 1 -->

### Bend the line
The runner moves the way your line goes. Height is where the runner is.

<!-- figure: 2 -->

### What the turn cost
Here are Ada and Bo. Right is up, left is down.

<!-- figure: 3 -->

<!-- task: there-and-back -->

<!-- task: place-the-end -->

<!-- task: does-it-hold -->

## Where is it, and from where? {#position}
<!-- locator: Idea 2 -->
<!-- concept: position-and-displacement -->
<!-- short -->

### The marker that overshot
Bo runs away from the flag and part of the way back. A marker shows how far off the flag Bo is.

<!-- figure: 1 -->

<!-- task: home-again -->

### One level, two zeros
A teammate counts from the left edge. You count from the flag.

<!-- figure: 2 -->

<!-- task: move-the-zero -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: velocity-and-speed -->
<!-- short -->

<!-- task: kicked-for-running -->

<!-- task: counting-steps -->

<!-- task: sign-of-trouble -->

### Tell a friend
Position says where, counted from a zero you choose. Velocity says how fast that changes, and which way.

It’s an average, so it hides what happened in between.

Next puzzle: your runner doesn’t reach full speed at once. How do you describe a velocity that changes?

## Where something is {#full-position}
<!-- locator: Full text -->

In your game, a runner stands somewhere on a line. To say where, you need two agreements: which spot is **zero**, and which way is **plus**. Here zero is the start flag and plus is to the right. A runner at −3 m stands 3 m to the left of the flag.

**Displacement** is how much the position changed: the new position minus the old one. From 7 m to 3 m it’s 3 − 7 = −4 m. The minus sign says that the runner went left.

**Distance** adds up every meter of the way, whichever way it went. Run 5 m right and 3 m left, and the distance is 8 m, while the displacement is 2 m.

Move the zero, and every position changes. The displacement doesn’t, because both ends shift by the same amount. So before you subtract two positions, check that they count from the same zero.

## How fast, and which way {#full-velocity}
<!-- locator: Full text -->

**Average velocity** is the displacement divided by the time it took. Run 6 m right and 2 m left in 4 s, and it’s 4 m ÷ 4 s = 1 m/s.

**Average speed** is the distance divided by the time: 8 m ÷ 4 s = 2 m/s. It has no direction, so it’s never below zero.

On a graph with seconds across and meters up, a steady runner draws a straight line. A steeper line is a faster runner. A line that goes down is a runner going left. A flat line is a runner standing still.

A minus sign on a velocity means “to the left”. It doesn’t mean slow: −6 m/s is faster than 2 m/s.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

An average only compares the end with the start. A runner who does a full lap has an average velocity of 0, although nobody would call that standing still. If you want to know what happened on the way, look at shorter pieces of time. The next lesson does that.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Displacement](https://openstax.org/books/college-physics-2e/pages/2-1-displacement) and [Time, Velocity, and Speed](https://openstax.org/books/college-physics-2e/pages/2-3-time-velocity-and-speed) in College Physics 2e by OpenStax, a free textbook.
- [The Moving Man](https://phet.colorado.edu/en/simulations/moving-man) by PhET, a simulation where you walk a man along a line and watch his graphs.
