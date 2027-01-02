---
slug: newtons-first-law
title: Newton’s first law
objectives:
- Say what a thing does when nothing pushes or pulls it
- Find the push behind every change of velocity
- Fix a game that stops things by itself
concepts:
- inertia
exercises:
- key: engine-off
  concept: inertia
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - First find the velocity at the moment the engine stops.
  - 'Then ask: does anything push or pull now?'
  - 'Steady velocity: meters per second times seconds.'
  parts:
  - kind: number
    ask: What is its velocity 10 s after the engine stops, in m/s?
    right: 12
    reply: 12 m/s when the engine stops, and 12 m/s ever after.
    slips:
    - t: 0
      note: To stop, it needs a push against its motion. Nothing is out there.
    - t: 6
      note: The engine did change it, and that change stays.
    - t: 32
      note: With the engine off, there’s nothing that adds more.
  - kind: number
    ask: How many meters does it cover in those 10 s?
    right: 120
    reply: 12 m each second, for 10 s.
    slips:
    - t: 12
      note: That’s one second’s worth.
    - t: 60
      note: That’s the way with its first velocity. The engine changed it.
    - t: 0
      note: It keeps moving, with no engine at all.
  prompt: A probe moves at 6 m/s, far from everything. Its engine changes that by 2 m/s every second for 3 s, then
    shuts off.
  reference_answer: 6 + 3 × 2 = 12 m/s when the engine stops. It stays at that, so 10 s cover 120 m.
  difficulty: 2
- key: engine-off-2
  concept: inertia
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - First find the velocity at the moment the engine stops.
  - 'Then ask: does anything push or pull now?'
  - 'Steady velocity: meters per second times seconds.'
  parts:
  - kind: number
    ask: What is its velocity 8 s after the engine stops, in m/s?
    right: 10
    reply: 10 m/s when the engine stops, and 10 m/s ever after.
    slips:
    - t: 0
      note: To stop, it needs a push against its motion. Nothing is out there.
    - t: 4
      note: The engine did change it, and that change stays.
    - t: 34
      note: With the engine off, there’s nothing that adds more.
  - kind: number
    ask: How many meters does it cover in those 8 s?
    right: 80
    reply: 10 m each second, for 8 s.
    slips:
    - t: 10
      note: That’s one second’s worth.
    - t: 32
      note: That’s the way with its first velocity. The engine changed it.
    - t: 0
      note: It keeps moving, with no engine at all.
  prompt: A mining ship moves at 4 m/s, far from everything. Its engine changes that by 3 m/s every second for 2
    s, then shuts off.
  reference_answer: 4 + 2 × 3 = 10 m/s when the engine stops. It stays at that, so 8 s cover 80 m.
  difficulty: 2
  case_of: engine-off
- key: engine-off-3
  concept: inertia
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - First find the velocity at the moment the engine stops.
  - 'Then ask: does anything push or pull now?'
  - 'Steady velocity: meters per second times seconds.'
  parts:
  - kind: number
    ask: What is its velocity 6 s after the engine stops, in m/s?
    right: -8
    reply: −8 m/s when the engine stops, and −8 m/s ever after.
    slips:
    - t: 0
      note: To stop, it needs a push against its motion. Nothing is out there.
    - t: -5
      note: The engine did change it, and that change stays.
    - t: -14
      note: With the engine off, there’s nothing that adds more.
  - kind: number
    ask: How many meters does it cover in those 6 s?
    right: 48
    reply: 8 m each second, for 6 s.
    slips:
    - t: 8
      note: That’s one second’s worth.
    - t: 30
      note: That’s the way with its first velocity. The engine changed it.
    - t: 0
      note: It keeps moving, with no engine at all.
  prompt: A shuttle moves at −5 m/s, far from everything. Its engine changes that by −1 m/s every second for 3 s,
    then shuts off.
  reference_answer: −5 − 3 × 1 = −8 m/s when the engine stops. It stays at that, so 6 s cover 48 m.
  difficulty: 2
  case_of: engine-off
- key: straight-on
  concept: inertia
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -7
    - 7
    y:
    - -7
    - 7
    names:
    - right
    - up
    arrows:
    - at:
      - 3
      - 2
      t: 1 s
      tone: quiet
  solved:
  - Each second it goes [3, 2].
  - 'No push: no turn, and no change of speed.'
  - Put 2 of those steps in a row.
  parts:
  - kind: place
    ask: Drag the tip there.
    start:
    - 1
    - 1
    right:
    - 6
    - 4
    t: ship
    reply: 2 equal steps in a straight line.
    slips:
    - t:
      - 3
      - 2
      note: That’s after one second.
    - t:
      - -6
      - -4
      note: That’s the way back. Nothing turns it around.
    - t:
      - 6
      - 2
      note: It keeps both parts of its velocity, the sideways one and the up one.
    - t:
      - 6
      - 0
      note: It would have to lose its up part, and nothing takes it away.
  prompt: A ship’s velocity is [3, 2] m/s when its engine stops. Nothing pushes or pulls it from now on. Where is
    it after 2 s?
  reference_answer: 'The same step every second: 2 × [3, 2] = [6, 4]. A straight line, at a steady speed.'
  difficulty: 2
- key: straight-on-2
  concept: inertia
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -7
    - 7
    y:
    - -7
    - 7
    names:
    - right
    - up
    arrows:
    - at:
      - -2
      - 1
      t: 1 s
      tone: quiet
  solved:
  - Each second it goes [−2, 1].
  - 'No push: no turn, and no change of speed.'
  - Put 3 of those steps in a row.
  parts:
  - kind: place
    ask: Drag the tip there.
    start:
    - 1
    - 1
    right:
    - -6
    - 3
    t: puck
    reply: 3 equal steps in a straight line.
    slips:
    - t:
      - -2
      - 1
      note: That’s after one second.
    - t:
      - 6
      - -3
      note: That’s the way back. Nothing turns it around.
    - t:
      - -6
      - 1
      note: It keeps both parts of its velocity, the sideways one and the up one.
    - t:
      - -6
      - 0
      note: It would have to lose its up part, and nothing takes it away.
  prompt: A puck leaves the stick with a velocity of [−2, 1] m/s. The ice is perfectly smooth. Nothing pushes or
    pulls it from now on. Where is it after 3 s?
  reference_answer: 'The same step every second: 3 × [−2, 1] = [−6, 3]. A straight line, at a steady speed.'
  difficulty: 2
  case_of: straight-on
- key: straight-on-3
  concept: inertia
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -7
    - 7
    y:
    - -7
    - 7
    names:
    - right
    - up
    arrows:
    - at:
      - 1
      - -2
      t: 1 s
      tone: quiet
  solved:
  - Each second it goes [1, −2].
  - 'No push: no turn, and no change of speed.'
  - Put 3 of those steps in a row.
  parts:
  - kind: place
    ask: Drag the tip there.
    start:
    - 1
    - 1
    right:
    - 3
    - -6
    t: ball
    reply: 3 equal steps in a straight line.
    slips:
    - t:
      - 1
      - -2
      note: That’s after one second.
    - t:
      - -3
      - 6
      note: That’s the way back. Nothing turns it around.
    - t:
      - 3
      - -2
      note: It keeps both parts of its velocity, the sideways one and the up one.
    - t:
      - 3
      - 0
      note: It would have to lose its up part, and nothing takes it away.
  prompt: On smooth ice, a ball circles on a string. The string snaps when the ball is at [0, 0], with a velocity
    of [1, −2] m/s. Nothing pushes or pulls it from now on. Where is it after 3 s?
  reference_answer: 'The same step every second: 3 × [1, −2] = [3, −6]. A straight line, at a steady speed.'
  difficulty: 2
  case_of: straight-on
- key: is-a-push-needed
  concept: inertia
  kind: check
  dimension: application
  format: sort
  groups:
    Yes, the velocity changes:
    - A puck gets faster
    - A car turns at a steady 10 m/s
    No, it stays the same:
    - A ship glides straight at 90 m/s
    - A rock rests in empty space
  replies:
  - piece: A car turns at a steady 10 m/s
    note: A new direction is a new velocity. The road pushes the tires sideways.
  - piece: A ship glides straight at 90 m/s
    note: Fast, but steady and straight. Nothing changes.
  prompt: Does it take a push or a pull to make this happen?
  reference_answer: 'Ask only whether the velocity changes: faster, slower or turning. Being fast needs no push.'
  difficulty: 2
- key: is-a-push-needed-2
  concept: inertia
  kind: check
  dimension: application
  format: sort
  groups:
    Something pushed:
    - 5, 5, 3, 1
    - −2, −2, 2, 2
    Nothing had to:
    - 7, 7, 7, 7
    - 0, 0, 0, 0
  replies:
  - piece: −2, −2, 2, 2
    note: It turned around. That’s a change, although the speed stayed.
  - piece: 7, 7, 7, 7
    note: Steady motion goes on by itself.
  prompt: A game’s log shows velocities, one second apart. Where must something have pushed?
  reference_answer: A row of equal numbers needs no push, at 7 as well as at 0.
  difficulty: 2
  case_of: is-a-push-needed
- key: is-a-push-needed-3
  concept: inertia
  kind: check
  dimension: application
  format: sort
  groups:
    Over with the push:
    - The velocity changing
    - The contact with the stick
    Stays:
    - The velocity it has now
    - The direction it goes
  replies:
  - piece: The velocity it has now
    note: It lasts until the next push or pull.
  - piece: The velocity changing
    note: Only a push that acts right now changes it.
  prompt: A push came and is over now. What is over too, and what stays?
  reference_answer: A push changes the velocity while it lasts. Afterward the thing keeps what it has.
  difficulty: 2
  case_of: is-a-push-needed
- key: true-without-a-push
  concept: inertia
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a ball that rolls uphill is being pushed uphill.”'
  - Who would push it, after the kick? Nobody touches it there.
  - It still goes up for a while. One ball breaks the claim.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: One thing that moves alone is enough.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A puck gliding on smooth ice
    wrong:
    - t: A cart you push along the whole way
      note: 'This one fits the claim: it moves, and you push it that way.'
    - t: A parked truck
      note: It isn’t moving, so the claim says nothing about it.
    reply: The stick is far behind, and the puck still goes.
  prompt: '**Claim:** whatever is moving is being pushed that way.'
  reference_answer: A push is needed to change a velocity, not to keep it.
  difficulty: 2
- key: true-without-a-push-2
  concept: inertia
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a ball that rolls uphill is being pushed uphill.”'
  - Who would push it, after the kick? Nobody touches it there.
  - It still goes up for a while. One ball breaks the claim.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: This is Newton’s first law.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Only a push or a pull can change a velocity
    wrong:
    - t: Things without a push always end up standing still
      note: Some do. A gliding ship doesn’t.
    - t: Every push lasts for ever
      note: A push ends. What it did to the velocity stays.
    reply: Nothing there to change it means no change, at 0 m/s and at 90 m/s.
  prompt: '**Claim:** if nothing pushes or pulls a thing, its velocity stays the same.'
  reference_answer: It took people 2000 years to see it, because on Earth nearly everything is rubbed or held by
    something.
  difficulty: 2
  case_of: true-without-a-push
- key: true-without-a-push-3
  concept: inertia
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a ball that rolls uphill is being pushed uphill.”'
  - Who would push it, after the kick? Nobody touches it there.
  - It still goes up for a while. One ball breaks the claim.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: On a rough floor it looks true, and that’s the trap.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A ball after it has left your hand
    wrong:
    - t: A heavy box you push over a rough floor
      note: It does stop, because the floor rubs. That fits the claim.
    - t: A box you never pushed
      note: You can’t stop pushing if you never began.
    reply: Your hand lets go, and the ball flies on.
  prompt: '**Claim:** when you stop pushing, the thing stops.'
  reference_answer: Things stop when something pushes against them, such as a rough floor.
  difficulty: 2
  case_of: true-without-a-push
- key: after-the-key
  concept: inertia
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 5        # m/s'
  - 'push = 0     # key released'
  - v = push
  - 'print(v)     # 0'
  solved:
  - 'A smaller one: v = 2 and push = 0. After a second it should still be 2.'
  - Put the numbers into each line. Which one turns the 2 into something else?
  - A push may add to v. It may never replace it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 match the story. Which line takes the speed away?
    reply: Line 3 makes the push the velocity.
  - kind: choice
    ask: What did line 3 believe?
    right:
    - That motion needs a push to go on
    wrong:
    - t: That the ship is too heavy
      note: No line says anything about weight.
    - t: That the player is still holding the key
      note: Line 2 says it’s released.
    reply: A push changes the velocity. It isn’t the velocity.
  prompt: A spaceship flies at 5 m/s. The player lets go of the key, and the ship stops dead.
  reference_answer: 'Keep what the ship has and add only the change: 5 + 0 = 5 m/s.'
  difficulty: 2
- key: after-the-key-2
  concept: inertia
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 8            # m/s'
  - 'for second in range(3):'
  - '    v = v / 2'
  - 'print(v)         # 1.0'
  solved:
  - 'A smaller one: v = 2 and push = 0. After a second it should still be 2.'
  - Put the numbers into each line. Which one turns the 2 into something else?
  - A push may add to v. It may never replace it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Nothing touches the rock. Which line changes its velocity all the same?
    reply: Line 3 halves the speed every second.
  - kind: choice
    ask: Why does a rock on Earth slow down, and this one not?
    right:
    - On Earth, ground or air pushes back
    wrong:
    - t: Things on Earth get tired
      note: Nothing inside a rock runs out.
    - t: Rocks in space are much lighter than here
      note: Even a light thing needs a push to slow down.
    reply: Slowing down always has a cause outside the rock.
  prompt: In the space level, every rock slows down by itself. Nothing touches them.
  reference_answer: No push, no change. If a level has no ground and no air, a rock keeps its 8 m/s.
  difficulty: 2
  case_of: after-the-key
- key: after-the-key-3
  concept: inertia
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 0          # m/s'
  - 'push = 0       # nobody is there'
  - 'for second in range(3):'
  - '    v = v + 1'
  - 'print(v)       # 3'
  solved:
  - 'A smaller one: v = 2 and push = 0. After a second it should still be 2.'
  - Put the numbers into each line. Which one turns the 2 into something else?
  - A push may add to v. It may never replace it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Nobody is there. Which line still adds something?
    reply: Line 4 adds 1 m/s out of nowhere.
  - kind: choice
    ask: What does a crate at rest have in common with a gliding ship?
    right:
    - Both keep the velocity they have
    wrong:
    - t: Both are being pushed by something
      note: Neither is. That’s the point.
    - t: Both are slowing down
      note: Neither changes at all.
    reply: Rest is only the case where that velocity is 0.
  prompt: All the parked crates in your level start to creep. Nobody touches them.
  reference_answer: A crate at 0 m/s stays at 0 m/s until something pushes it.
  difficulty: 2
  case_of: after-the-key
- key: let-go
  concept: inertia
  kind: check
  dimension: application
  format: steps
  code:
  - 'drone = 6         # m/s'
  - 'parcel = 0        # just let go'
  - x = parcel * 2
  - print(x)
  solved:
  - 'A smaller one: you walk at 1 m/s and drop a coin. What is its sideways velocity?'
  - It had 1 m/s in your hand, and letting go changes nothing. So still 1 m/s.
  - Now follow the code and see whether it says the same.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 12
      note: That’s where it should land. What does line 2 give the parcel?
    - t: 6
      note: The code multiplies by the 2 s as well.
    reply: 0 × 2 = 0. The right place is 6 × 2 = 12 m further on.
  - kind: choice
    ask: What will players see?
    right:
    - It drops straight down
    wrong:
    - t: It flies on beside the drone
      note: It should, but line 2 takes its velocity away.
    - t: It hangs in the air for ever
      note: Only its way to the side is 0. It still falls.
    reply: 'Letting go doesn’t take the 6 m/s away: parcel = drone.'
  prompt: A drone flies at 6 m/s and lets go of a parcel. This level has no air, and the fall takes 2 s. Read the
    code before you run it.
  reference_answer: 'The parcel had 6 m/s before and has 6 m/s after: 12 m in 2 s.'
  difficulty: 2
- key: let-go-2
  concept: inertia
  kind: check
  dimension: application
  format: steps
  code:
  - 'bus, ball = 10, 10   # m/s'
  - 'bus = bus - 6        # brakes'
  - 'ball = ball + 6      # thrown'
  - print(ball - bus)
  solved:
  - 'A smaller one: you walk at 1 m/s and drop a coin. What is its sideways velocity?'
  - It had 1 m/s in your hand, and letting go changes nothing. So still 1 m/s.
  - Now follow the code and see whether it says the same.
  parts:
  - kind: number
    ask: What does it print?
    right: 12
    slips:
    - t: 6
      note: That’s what it should be. What does line 3 do to the ball?
    - t: 0
      note: Bus and ball end at 4 and 16.
    reply: 16 − 4 = 12. It should be 10 − 4 = 6.
  - kind: choice
    ask: Why does a real ball roll to the front?
    right:
    - The bus slows down, and it doesn’t
    wrong:
    - t: The brakes push the ball to the front
      note: Nothing touches the ball from behind.
    - t: The ball wants to get out of the bus
      note: Balls want nothing. It just keeps its velocity.
    reply: 'So line 3 has to go: the ball keeps its 10 m/s.'
  prompt: A bus brakes from 10 m/s to 4 m/s. A ball lies on its smooth floor. Read the code before you run it.
  reference_answer: Nothing touches the ball sideways, so it stays at 10 m/s while the bus drops to 4.
  difficulty: 2
  case_of: let-go
- key: let-go-3
  concept: inertia
  kind: check
  dimension: application
  format: steps
  code:
  - 'train, coin = 30, 30   # m/s'
  - 'seconds = 1            # in the air'
  - behind = (train - coin) * seconds
  - print(behind)
  solved:
  - 'A smaller one: you walk at 1 m/s and drop a coin. What is its sideways velocity?'
  - It had 1 m/s in your hand, and letting go changes nothing. So still 1 m/s.
  - Now follow the code and see whether it says the same.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 30
      note: That would be right if the coin lost its velocity. Look at line 1.
    reply: (30 − 30) × 1 = 0.
  - kind: choice
    ask: 'A tester says: “It has to land far behind you.” What do you answer?'
    right:
    - It keeps the train’s 30 m/s
    wrong:
    - t: You’re right, the coin should start at 0 m/s
      note: It was moving with you before the throw.
    - t: You’re right, but 1 s is too short to see it
      note: At 30 m/s, one second would be 30 m.
    reply: No push to the side, no change to the side.
  prompt: In a train at a steady 30 m/s, you throw a coin straight up. It’s in the air for 1 s. Read the code before
    you run it.
  reference_answer: Nobody pushes the coin backward. It goes 30 m forward in that second, just like you and the
    train.
  difficulty: 2
  case_of: let-go
- key: keep-recall-1
  concept: inertia
  kind: end_check
  stage: recall
  dimension: application
  prompt: A probe’s engine stops at 4 m/s. Nothing is near it. Which logs could come from it?
  reference_answer: With no push and no pull, the velocity stays 4 m/s, so it covers 4 m in every second.
  difficulty: 1
  format: sort
  groups:
    Could be:
    - v = 4, 4, 4 m/s
    - x = 0, 4, 8, 12 m
    Can’t be:
    - v = 4, 2, 1 m/s
    - x = 0, 4, 6, 7 m
- key: keep-recall-2
  concept: inertia
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 9
  tolerance: 0
  unit: m/s
  prompt: A probe glides at 9 m/s with its engine off, far from everything. What is its velocity 20 s later, in
    m/s?
  reference_answer: Nothing pushes or pulls, so it’s still 9 m/s.
  difficulty: 1
- key: keep-recall-3
  concept: inertia
  kind: end_check
  stage: recall
  dimension: application
  prompt: Each one moves at 3 m/s when its motor or its push stops. What happens next?
  reference_answer: Nobody has to keep a motion going. A motor on a cart only cancels what the floor and the air
    do.
  difficulty: 1
  format: sort
  groups:
    It goes on at 3 m/s:
    - A probe far from everything
    - A puck on perfectly smooth ice
    It gets slower:
    - A cart on a rough floor
    - A boat in still water
- key: keep-apply-1
  concept: inertia
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40
  tolerance: 0
  unit: m
  prompt: On smooth ice, a stick speeds a puck up from rest by 4 m/s every second, for 2 s. Then it lets go. How
    far does the puck get in the next 5 s, in m?
  reference_answer: 'It leaves the stick at 8 m/s and keeps that: 8 × 5 = 40 m.'
  difficulty: 2
- key: keep-apply-2
  concept: inertia
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 150
  tolerance: 0
  unit: m
  prompt: A plane flies level at 50 m/s and drops a bag of sand that lands 3 s later. Leave the air out of it. How
    many meters before the target must it let go?
  reference_answer: 'The bag keeps the plane’s 50 m/s: 50 × 3 = 150 m.'
  difficulty: 3
- key: keep-distinguish-1
  concept: inertia
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    It has this:
    - Moving left at 3 m/s
    - Standing still at 0 m/s
    Something does this to it:
    - A wind blowing from the side
    - A rope pulling it up
  replies:
  - piece: Moving left at 3 m/s
    note: Nobody has to do anything for that to go on.
  prompt: 'Your character has a velocity. What is each thing: something it has, or something done to it?'
  reference_answer: A velocity stays with the character. A push comes from something else, and only while it touches.
  difficulty: 3
- key: keep-distinguish-2
  concept: inertia
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The bus slows down:
    - You tip forward
    The bus speeds up:
    - You tip backward
    The bus turns left:
    - You tip to the right
  replies:
  - piece: You tip to the right
    note: You keep going straight while the bus moves left under you.
  prompt: You stand in a bus. Put each feeling with what really happens.
  reference_answer: You keep your velocity. The bus is the one that changes.
  difficulty: 3
- key: keep-transfer-1
  concept: inertia
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: At a hole, nothing bends the water’s path
    correct: true
  - text: The spinner throws the water outward
    note: The wall pushes inward. At a hole it can’t push at all.
  - text: Water is lighter than salad, so it flies off
    note: Heavy drops fly out as well.
  prompt: You whirl wet salad around in a spinner with holes, and the water flies out. Why?
  reference_answer: The water keeps going straight. Only the basket pushes the salad around the bend.
  difficulty: 3
- key: keep-transfer-2
  concept: inertia
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The head slides down, tighter onto the handle
    correct: true
  - text: The head flies up, off the handle
    note: It was moving down, and it goes on that way.
  - text: Nothing, because you hit the handle only
    note: The handle stops. Nothing has stopped the head yet.
  prompt: The head of a hammer is loose. You bang the end of the handle on a table, head up. What happens?
  reference_answer: The handle stops at the table. The head keeps moving down and sits tight again.
  difficulty: 3
- key: keep-connect-1
  concept: inertia
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: You fixed a ship that stopped when the key was released. Now it glides on at 7 m/s. Which test shows that
    the key still works?
  reference_answer: A push changes the velocity. So press the key and look for a change.
  difficulty: 3
  format: choice
  options:
  - text: 'Press it: 7 m/s must change'
    correct: true
  - text: 'Release it again: 7 m/s must stay'
    note: That shows the glide, not the key.
  - text: 'Wait a minute: 7 m/s must stay'
    note: Without a push it stays either way.
---

## Who keeps it going? {#keep}
<!-- locator: Idea 1 -->
<!-- concept: inertia -->
<!-- short -->

You can now describe any motion. This unit is about what changes one. A push or a pull is called a **force**.

<!-- figure: 1 -->

### A puck on smooth ice
This is a graph of **velocity**. Your game lets the puck slow down by itself. Is that right?

<!-- figure: 2 -->

### No push, no change
Back to the spaceship, and a box on a rough floor.

<!-- figure: 3 -->

<!-- task: engine-off -->

<!-- task: straight-on -->

<!-- task: is-a-push-needed -->

## Nothing is used up {#outside}
<!-- locator: Idea 2 -->
<!-- concept: inertia -->
<!-- short -->

### The push that “ran out”
Two notes about one puck on a rough floor.

<!-- figure: 4 -->

<!-- task: true-without-a-push -->

### A ball that starts alone
A ball lies on the smooth floor of a train. The train brakes.

<!-- figure: 5 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: inertia -->
<!-- short -->

<!-- task: after-the-key -->

<!-- task: let-go -->

### Tell a friend
Moving needs no push. Changing does: faster, slower or around a bend. If something slows down, look for what pushes against it.

Next puzzle: a push changes the velocity. By how much? And what if three people push at once?

## Newton’s first law {#full-keep}
<!-- locator: Full text -->

**If nothing pushes or pulls a thing, its velocity stays the same.** That covers two cases:

- It stands still and goes on standing still.
- It moves, and goes on in a straight line at the same speed.

Both are one and the same rule, because standing still is a velocity of 0.

A force is a push or a pull. It always comes from something else: a hand, a rope, the ground, the air, the Earth. It lasts only as long as that thing acts. When a stick lets go of a puck, no push travels along with it. What the puck keeps is its velocity.

The word for this is **inertia**: things don’t change their velocity by themselves. The more mass a thing has, the harder it is to change it.

## Why it looks wrong {#full-why}
<!-- locator: Full text -->

Push a box across the floor, let go, and it stops. So it seems that moving needs a push. But the floor was rubbing against the box all the time. Your push only made up for that. On ice the same box gets much further. With nothing to rub against it, it would never stop.

Space probes show it best. Voyager 1 left the Earth in 1977. Its big push was over long ago, and it still covers about 17 km every second.

Turning is a change as well. A car at a steady 10 m/s in a bend gets a new velocity at every moment, so something has to push it sideways: the road, at the tires.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The law holds if you measure from something that doesn’t speed up, slow down or turn itself. Sit in a braking train, and a ball on the floor starts to roll with nobody pushing it. Measured from the platform, all is well: the ball keeps its velocity, and the train loses its own.

For a game, measure from the ground.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Newton’s First Law of Motion: Inertia](https://openstax.org/books/college-physics-2e/pages/4-2-newtons-first-law-of-motion-inertia) in College Physics 2e by OpenStax, a free textbook.
- [Voyager](https://science.nasa.gov/mission/voyager/) by NASA: two probes that have been gliding since 1977.
