---
slug: friction-sticks-and-slides
title: Friction
objectives:
- Say how big friction is while a thing sticks, and once it slides
- Work out how a sliding thing speeds up or stops
- Say which way friction pushes
concepts:
- friction
exercises:
- key: stuck-or-sliding
  concept: friction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The floor pushes up with 20 × 10 N.
  - Sticking number × that push = the limit.
  - Below the limit, friction only matches your push.
  parts:
  - kind: number
    ask: How much can friction hold at most, in N?
    right: 100
    reply: 0.5 × 200 = 100 N.
    slips:
    - t: 60
      note: That’s the number for sliding. It isn’t sliding yet.
    - t: 10
      note: Use the floor’s push in newtons, not the mass.
    - t: 200
      note: That’s the floor’s push up. Friction can hold only a share of it.
  - kind: choice
    ask: What does it do?
    right:
    - It stays where it is
    wrong:
    - t: It starts to slide
      note: Compare your push with what friction can hold.
    reply: 70 N against at most 100 N.
    inOrder:
    - It stays where it is
    - It starts to slide
  - kind: number
    ask: How big is the friction now, in N?
    right: 70
    reply: It stays, so friction cancels your 70 N exactly.
    slips:
    - t: 100
      note: That’s the most it can do. It doesn’t have to.
    - t: 60
      note: That would be for sliding. It still sticks.
    - t: 0
      note: You push, and something has to hold against it.
  prompt: A crate of 20 kg stands on a level floor. Its friction number is 0.5 for sticking and 0.3 for sliding.
    You push sideways with 70 N. Take g = 10 m/s².
  reference_answer: The floor pushes up with 200 N, so friction can hold up to 0.5 × 200 = 100 N. 70 N are less,
    so it stays, and friction is 70 N.
  difficulty: 2
- key: stuck-or-sliding-2
  concept: friction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The floor pushes up with 40 × 10 N.
  - Sticking number × that push = the limit.
  - Below the limit, friction only matches your push.
  parts:
  - kind: number
    ask: How much can friction hold at most, in N?
    right: 160
    reply: 0.4 × 400 = 160 N.
    slips:
    - t: 120
      note: That’s the number for sliding. It isn’t sliding yet.
    - t: 16
      note: Use the floor’s push in newtons, not the mass.
    - t: 400
      note: That’s the floor’s push up. Friction can hold only a share of it.
  - kind: choice
    ask: What does it do?
    right:
    - It starts to slide
    wrong:
    - t: It stays where it is
      note: Compare your push with what friction can hold.
    reply: 200 N against at most 160 N.
    inOrder:
    - It stays where it is
    - It starts to slide
  - kind: number
    ask: How big is the friction now, in N?
    right: 120
    reply: 0.3 × 400 = 120 N, however fast it slides.
    slips:
    - t: 160
      note: That was the limit for sticking. Now it slides.
    - t: 200
      note: It can’t hold that much any more.
    - t: 0
      note: The floor still rubs while it slides.
  prompt: A fridge of 40 kg stands on a level floor. Its friction number is 0.4 for sticking and 0.3 for sliding.
    You push sideways with 200 N. Take g = 10 m/s².
  reference_answer: The floor pushes up with 400 N, so friction can hold up to 0.4 × 400 = 160 N. 200 N are more,
    so it slides, and friction is 0.3 × 400 = 120 N.
  difficulty: 2
  case_of: stuck-or-sliding
- key: stuck-or-sliding-3
  concept: friction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The floor pushes up with 10 × 10 N.
  - Sticking number × that push = the limit.
  - Below the limit, friction only matches your push.
  parts:
  - kind: number
    ask: How much can friction hold at most, in N?
    right: 60
    reply: 0.6 × 100 = 60 N.
    slips:
    - t: 40
      note: That’s the number for sliding. It isn’t sliding yet.
    - t: 6
      note: Use the floor’s push in newtons, not the mass.
    - t: 100
      note: That’s the floor’s push up. Friction can hold only a share of it.
  - kind: choice
    ask: What does it do?
    right:
    - It stays where it is
    wrong:
    - t: It starts to slide
      note: Compare your push with what friction can hold.
    reply: 50 N against at most 60 N.
    inOrder:
    - It stays where it is
    - It starts to slide
  - kind: number
    ask: How big is the friction now, in N?
    right: 50
    reply: It stays, so friction cancels your 50 N exactly.
    slips:
    - t: 60
      note: That’s the most it can do. It doesn’t have to.
    - t: 40
      note: That would be for sliding. It still sticks.
    - t: 0
      note: You push, and something has to hold against it.
  prompt: A chest of 10 kg stands on a level floor. Its friction number is 0.6 for sticking and 0.4 for sliding.
    You push sideways with 50 N. Take g = 10 m/s².
  reference_answer: The floor pushes up with 100 N, so friction can hold up to 0.6 × 100 = 60 N. 50 N are less,
    so it stays, and friction is 50 N.
  difficulty: 2
  case_of: stuck-or-sliding
- key: push-it-along
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - How hard does the floor push up?
  - Friction = number × that push.
  - Net force ÷ mass.
  parts:
  - kind: number
    ask: How big is the friction, in N?
    right: 60
    reply: 0.3 × 200 = 60 N.
    slips:
    - t: 6
      note: Use the floor’s push in newtons, not the mass.
    - t: 100
      note: Friction matches your push only while the thing sticks.
    - t: 30
      note: Your push goes sideways. Friction depends on how hard the floor pushes up.
  - kind: number
    ask: What is its acceleration, in m/s²?
    right: 2
    reply: (100 − 60) ÷ 20 = 2.
    slips:
    - t: 5
      note: The floor holds it back. Take the friction off first.
    - t: 40
      note: That’s the net force. Share it out over the mass.
  prompt: You push a crate of 20 kg over a level floor with 100 N. It’s sliding already, with a friction number
    of 0.3. Take g = 10 m/s².
  reference_answer: 'Friction: 0.3 × 200 = 60 N. Left over: 100 − 60 = 40 N. 40 ÷ 20 = 2 m/s².'
  difficulty: 2
- key: push-it-along-2
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - How hard does the floor push up?
  - Friction = number × that push.
  - Net force ÷ mass.
  parts:
  - kind: number
    ask: How big is the friction, in N?
    right: 100
    reply: 0.2 × 500 = 100 N.
    slips:
    - t: 10
      note: Use the floor’s push in newtons, not the mass.
    - t: 250
      note: Friction matches your push only while the thing sticks.
    - t: 50
      note: Your push goes sideways. Friction depends on how hard the floor pushes up.
  - kind: number
    ask: What is its acceleration, in m/s²?
    right: 3
    reply: (250 − 100) ÷ 50 = 3.
    slips:
    - t: 5
      note: The floor holds it back. Take the friction off first.
    - t: 150
      note: That’s the net force. Share it out over the mass.
  prompt: You push a cupboard of 50 kg over a level floor with 250 N. It’s sliding already, with a friction number
    of 0.2. Take g = 10 m/s².
  reference_answer: 'Friction: 0.2 × 500 = 100 N. Left over: 250 − 100 = 150 N. 150 ÷ 50 = 3 m/s².'
  difficulty: 2
  case_of: push-it-along
- key: push-it-along-3
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - How hard does the floor push up?
  - Friction = number × that push.
  - Net force ÷ mass.
  parts:
  - kind: number
    ask: How big is the friction, in N?
    right: 25
    reply: 0.25 × 100 = 25 N.
    slips:
    - t: 2.5
      note: Use the floor’s push in newtons, not the mass.
    - t: 30
      note: Friction matches your push only while the thing sticks.
    - t: 7.5
      note: Your push goes sideways. Friction depends on how hard the floor pushes up.
  - kind: number
    ask: What is its acceleration, in m/s²?
    right: 0.5
    reply: (30 − 25) ÷ 10 = 0.5.
    slips:
    - t: 3
      note: The floor holds it back. Take the friction off first.
    - t: 5
      note: That’s the net force. Share it out over the mass.
  prompt: You push a box of 10 kg over a level floor with 30 N. It’s sliding already, with a friction number of
    0.25. Take g = 10 m/s².
  reference_answer: 'Friction: 0.25 × 100 = 25 N. Left over: 30 − 25 = 5 N. 5 ÷ 10 = 0.5 m/s².'
  difficulty: 2
  case_of: push-it-along
- key: slide-to-a-stop
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - Friction = number × the floor’s push.
  - Divide it by the mass.
  - How long until nothing is left? Then use the average velocity.
  parts:
  - kind: number
    ask: How much velocity does it lose each second, in m/s?
    right: 3
    reply: '45 N ÷ 15 kg = 3. The mass cancels: 0.3 × 10.'
    slips:
    - t: 45
      note: That’s the friction in newtons. Share it out over the 15 kg.
    - t: 0.3
      note: The floor pushes with 10 N for each kilogram.
  - kind: number
    ask: How far does it get, in m?
    right: 6
    reply: 2 s at 3 m/s on average.
    slips:
    - t: 12
      note: It doesn’t keep its first velocity. Take the average.
    - t: 2
      note: That’s the time until it stops.
    - t: 3
      note: That’s its average velocity. For how long?
  prompt: A suitcase of 15 kg slides over a level floor at 6 m/s. Nobody pushes it. Its friction number for sliding
    is 0.3. Take g = 10 m/s².
  reference_answer: 'Friction: 0.3 × 150 = 45 N. That takes 3 m/s away every second, so it stops after 2 s. At 3
    m/s on average, that’s 6 m.'
  difficulty: 2
- key: slide-to-a-stop-2
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - Friction = number × the floor’s push.
  - Divide it by the mass.
  - How long until nothing is left? Then use the average velocity.
  parts:
  - kind: number
    ask: How much velocity does it lose each second, in m/s?
    right: 2
    reply: '60 N ÷ 30 kg = 2. The mass cancels: 0.2 × 10.'
    slips:
    - t: 60
      note: That’s the friction in newtons. Share it out over the 30 kg.
    - t: 0.2
      note: The floor pushes with 10 N for each kilogram.
  - kind: number
    ask: How far does it get, in m?
    right: 16
    reply: 4 s at 4 m/s on average.
    slips:
    - t: 32
      note: It doesn’t keep its first velocity. Take the average.
    - t: 4
      note: That’s its average velocity. For how long?
  prompt: A box of 30 kg slides over a level floor at 8 m/s. Nobody pushes it. Its friction number for sliding is
    0.2. Take g = 10 m/s².
  reference_answer: 'Friction: 0.2 × 300 = 60 N. That takes 2 m/s away every second, so it stops after 4 s. At 4
    m/s on average, that’s 16 m.'
  difficulty: 2
  case_of: slide-to-a-stop
- key: slide-to-a-stop-3
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - Friction = number × the floor’s push.
  - Divide it by the mass.
  - How long until nothing is left? Then use the average velocity.
  parts:
  - kind: number
    ask: How much velocity does it lose each second, in m/s?
    right: 5
    reply: '25 N ÷ 5 kg = 5. The mass cancels: 0.5 × 10.'
    slips:
    - t: 25
      note: That’s the friction in newtons. Share it out over the 5 kg.
    - t: 0.5
      note: The floor pushes with 10 N for each kilogram.
  - kind: number
    ask: How far does it get, in m?
    right: 10
    reply: 2 s at 5 m/s on average.
    slips:
    - t: 20
      note: It doesn’t keep its first velocity. Take the average.
    - t: 2
      note: That’s the time until it stops.
    - t: 5
      note: That’s its average velocity. For how long?
  prompt: A bag of 5 kg slides over a level floor at 10 m/s. Nobody pushes it. Its friction number for sliding is
    0.5. Take g = 10 m/s².
  reference_answer: 'Friction: 0.5 × 50 = 25 N. That takes 5 m/s away every second, so it stops after 2 s. At 5
    m/s on average, that’s 10 m.'
  difficulty: 2
  case_of: slide-to-a-stop
- key: stick-or-slide
  concept: friction
  kind: check
  dimension: application
  format: sort
  groups:
    They stick:
    - Your shoe on the path as you walk
    - A crate that won’t move
    They slide:
    - A sled going over snow
    - A wheel that is locked and skids
  replies:
  - piece: Your shoe on the path as you walk
    note: You move, but the shoe stays put on the path until you lift it.
  - piece: A wheel that is locked and skids
    note: The rubber scrapes along the road.
  prompt: Do the two surfaces stick to each other, or does one slide over the other?
  reference_answer: Look at the spot where they touch. Does it slip?
  difficulty: 2
- key: stick-or-slide-2
  concept: friction
  kind: check
  dimension: application
  format: sort
  groups:
    As big as your push:
    - You push with 80 N, it stays
    - You push with 190 N, it stays
    150 N:
    - You push with 250 N, it slides
    - It slides on after you let go
  replies:
  - piece: You push with 190 N, it stays
    note: 'It doesn’t move, so friction matches you: 190 N.'
  - piece: It slides on after you let go
    note: It still slides, so the floor still rubs.
  prompt: You push a heavy sofa. The most that sticking can hold is 200 N, sliding gives 150 N. How big is the friction?
  reference_answer: Sticking matches the push. Sliding has its own size, whatever you do.
  difficulty: 2
  case_of: stick-or-slide
- key: stick-or-slide-3
  concept: friction
  kind: check
  dimension: application
  format: sort
  groups:
    It gets more:
    - You put a second box on top
    - You lay a rubber mat under it
    It gets less:
    - You pull up on it a little
    - You spill oil under it
  replies:
  - piece: You pull up on it a little
    note: Then the floor pushes up less, and friction can hold less.
  - piece: You put a second box on top
    note: Then the floor has to push harder, and friction can hold more.
  prompt: A box stands on a level floor. What changes the most that friction can hold?
  reference_answer: 'Two things count: the pair of surfaces, and how hard they’re pressed together.'
  difficulty: 2
  case_of: stick-or-slide
- key: true-for-all-friction
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “friction always slows you down.”'
  - Your shoe pushes the path back, and friction pushes you forward. Without it you couldn’t start.
  - One walk breaks the claim.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: The greatest value is a limit, not a fixed size.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A sofa that stays put under a gentle push
    wrong:
    - t: A sofa at the moment just before it gives way
      note: There it really is at its greatest. That fits the claim.
    - t: A sofa floating in space
      note: Nothing touches it, so there’s no friction to talk about.
    reply: A gentle push of 10 N is held by 10 N.
  prompt: '**Claim:** friction always has its greatest value.'
  reference_answer: If friction were bigger than a gentle push, the sofa would start to move toward you.
  difficulty: 2
- key: true-for-all-friction-2
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “friction always slows you down.”'
  - Your shoe pushes the path back, and friction pushes you forward. Without it you couldn’t start.
  - One walk breaks the claim.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: It works against slipping. That’s not the same.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A box on a truck that pulls away
    wrong:
    - t: A crate that slides over the floor to a stop
      note: There it does work against the motion. That fits the claim.
    - t: A puck on perfectly smooth ice
      note: No friction there, so the claim says nothing.
    reply: The box would slip backward on the truck, so friction pushes it forward, along with the truck.
  prompt: '**Claim:** friction always works against the way a thing is moving.'
  reference_answer: 'Friction keeps surfaces from slipping. That can push a thing forward: a box on a truck, or
    you when you walk.'
  difficulty: 2
  case_of: true-for-all-friction
- key: true-for-all-friction-3
  concept: friction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “friction always slows you down.”'
  - Your shoe pushes the path back, and friction pushes you forward. Without it you couldn’t start.
  - One walk breaks the claim.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: If the surfaces are the same.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The floor has to push up twice as hard
    wrong:
    - t: Twice as much surface touches the floor
      note: The rule doesn’t ask for the size of the surface.
    - t: Heavy crates are rougher below
      note: The same wood is just as rough.
    reply: The limit is the sticking number times the floor’s push.
  prompt: '**Claim:** on a level floor, a crate of twice the mass takes twice the push to get going.'
  reference_answer: Twice the mass, twice the weight, twice the floor’s push, so twice the limit.
  difficulty: 2
  case_of: true-for-all-friction
- key: rubbing-code
  concept: friction
  kind: check
  dimension: application
  format: steps
  code:
  - slows = []
  - 'for mass in (5, 50):'
  - '    rub = 0.4 * mass * 10'
  - '    slows.append(rub / mass)'
  - 'print(slows)   # [4.0, 4.0]'
  solved:
  - 'A smaller one: you push a chair with 5 N, and friction can hold up to 20 N.'
  - It stays, so friction is 5 N. If a line gives 20, the chair would jump toward you.
  - For a sliding thing, use number × the floor’s push, and count everything it carries.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - More friction, and just as much more mass to slow down
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The floor rubs both boxes exactly equally hard
      note: It rubs with 20 N and with 200 N.
    reply: Ten times the friction on ten times the mass.
  prompt: 'A 5 kg box and a 50 kg box slide over the same floor. A tester says: “The heavy one is rubbed harder,
    so it has to slow down faster.”'
  reference_answer: 'The mass cancels: both lose 0.4 × 10 = 4 m/s every second.'
  difficulty: 2
- key: rubbing-code-2
  concept: friction
  kind: check
  dimension: application
  format: steps
  code:
  - 'sled, wood = 20, 30   # kg'
  - 'floor = sled * 10     # N'
  - rub = 0.3 * floor
  - 'print(rub)            # 60.0'
  solved:
  - 'A smaller one: you push a chair with 5 N, and friction can hold up to 20 N.'
  - It stays, so friction is 5 N. If a line gives 20, the chair would jump toward you.
  - For a sliding thing, use number × the floor’s push, and count everything it carries.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: What does the ground have to carry? Which line leaves some of it out?
    reply: Line 2 forgets the wood.
  - kind: fix
    ask: Fix it.
    text: floor = {{(sled + wood)}} * 10
    tiles:
    - t: wood
      note: The sled presses on the ground as well.
    - t: sled * wood
      note: Masses are added, not multiplied.
    reply: '50 kg: the ground pushes up with 500 N, and 0.3 × 500 = 150 N.'
    typed:
    - floor = 50 * 10
    - floor = (wood + sled) * 10
    - floor = 500
    slips: []
  - kind: choice
    ask: Why does more wood mean more friction?
    right:
    - The ground pushes up harder
    wrong:
    - t: Wood is rough
      note: The wood lies on the sled. It never touches the ground.
    - t: A loaded sled is faster downhill
      note: Friction while sliding hardly cares about speed.
    reply: Friction = number × how hard the surfaces are pressed together.
  prompt: A 20 kg sled carries 30 kg of wood. Its friction number for sliding is 0.3. In your game the load makes
    no difference.
  reference_answer: Everything on the sled presses on the ground, so all 50 kg count.
  difficulty: 2
  case_of: rubbing-code
- key: rubbing-code-3
  case_of: rubbing-code
  concept: friction
  kind: check
  dimension: application
  format: steps
  code:
  - 'push = 30      # N'
  - 'most = 50      # N'
  - rub = most
  - 'print(push - rub)   # -20'
  solved:
  - 'A smaller one: you push a chair with 5 N, and friction can hold up to 20 N.'
  - It stays, so friction is 5 N. If a line gives 20, the chair would jump toward you.
  - For a sliding thing, use number × the floor’s push, and count everything it carries.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The crate should stay. What does the total have to be? Which line gives something else?
    reply: Line 3 always uses the greatest value.
  - kind: fix
    ask: Fix it.
    text: rub = {{min(push, most)}}
    tiles:
    - t: max(push, most)
      note: That’s 50 again.
    - t: push + most
      note: Now it moves toward you even faster.
    reply: 'The smaller one of the two: 30 N.'
    typed:
    - rub = min(most, push)
    slips: []
  - kind: choice
    ask: What does 50 N really mean?
    right:
    - The most that friction can hold
    wrong:
    - t: The friction at every moment
      note: Then a crate you don’t push would run off.
    - t: The push that you need to stop it
      note: It isn’t moving, so there’s nothing to stop.
    reply: Push harder, and friction goes up too, until 50 N.
  prompt: You push a crate to the right with 30 N. Friction can hold up to 50 N. In your game the crate moves toward
    you.
  reference_answer: 'Sticking friction matches the push up to its limit: 30 N against 30 N, and nothing moves.'
  difficulty: 2
- key: rub-recall-1
  concept: friction
  kind: end_check
  stage: recall
  dimension: application
  prompt: A box stays put until you push with more than 80 N.
  reference_answer: While it sticks, friction is as big as your push, up to its limit. Once it slides, friction
    is usually smaller than that limit.
  difficulty: 1
  format: blanks
  text: 'You push with 30 N: friction is {{30 N}}. You push with 60 N: friction is {{60 N}}. You push with 90 N
    and it slides: friction is {{a bit under 80 N}}.'
  decoys:
  - 80 N
  - 90 N
- key: rub-recall-2
  concept: friction
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 80
  tolerance: 0
  unit: N
  prompt: A floor pushes a crate up with 200 N. The friction number for sliding is 0.4. How big is the friction
    while it slides, in N?
  reference_answer: 0.4 × 200 = 80 N.
  difficulty: 1
- key: rub-recall-3
  concept: friction
  kind: end_check
  stage: recall
  dimension: application
  prompt: A 10 kg box needs 40 N to start sliding. You put 10 kg of books into it.
  reference_answer: 'The limit is number × the floor’s push: 0.4 × 200 = 80 N. The load changes the push, not the
    number.'
  difficulty: 1
  format: blanks
  text: Now the floor pushes up {{twice}} as hard, so it takes {{80 N}} to get it going. The friction number is
    {{still 0.4}}.
  decoys:
  - half
  - 40 N
  - now 0.8
- key: rub-apply-1
  concept: friction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 400
  tolerance: 0
  unit: N
  prompt: An 80 kg cupboard stands on a level floor. The friction number for sticking is 0.5. How hard must you
    push at least to get it going, in N? Take g = 10 m/s².
  reference_answer: 0.5 × 800 = 400 N.
  difficulty: 2
- key: rub-apply-2
  concept: friction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: s
  prompt: A car at 20 m/s brakes with locked wheels on a wet road. The friction number for sliding is 0.4. How many
    seconds until it stops? Take g = 10 m/s².
  reference_answer: 'It loses 0.4 × 10 = 4 m/s each second: 20 ÷ 4 = 5 s. You don’t need the mass.'
  difficulty: 3
- key: rub-distinguish-1
  concept: friction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  items:
  - No push, no friction
  - A small push, and friction matches it
  - Friction reaches its limit
  - The box slides, and friction drops
  prompt: You push a box with more and more force. What does friction do?
  reference_answer: First it grows with you. At the limit it gives way, and sliding friction takes over.
  difficulty: 3
- key: rub-distinguish-2
  concept: friction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Forward, the way it moves:
    - A runner’s shoe at the start
    - A box on a truck that pulls away
    Backward, against its motion:
    - A sled that comes to rest
    - A book you shove across a table
  replies:
  - piece: A runner’s shoe at the start
    note: Without friction the shoe would slip backward, so friction pushes it forward.
  prompt: Which way does friction push the thing?
  reference_answer: Against slipping. Ask which way it would slip without friction.
  difficulty: 3
- key: rub-transfer-1
  concept: friction
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Press harder
    correct: true
  - text: Press more gently
    note: Then friction can hold less.
  - text: Use a wider book of the same weight
    note: The size of the surface isn’t in the rule.
  prompt: You hold a book against a wall by pressing it with your hand. It starts to slip. What helps?
  reference_answer: Pressing harder makes the wall push back harder, and then friction can hold more.
  difficulty: 3
- key: rub-transfer-2
  concept: friction
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Sticking holds more than sliding
    correct: true
  - text: Turning wheels push the car backward
    note: They only roll. The road does the pushing.
  - text: The car gets lighter that way
    note: Its mass and weight stay the same.
  prompt: Modern cars let the wheels turn a little during hard braking, so they never lock. Why does the car stop
    sooner?
  reference_answer: A rolling tire sticks to the road, and sticking can hold more than sliding.
  difficulty: 3
- key: rub-connect-1
  concept: friction
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: A game sets rub = most for every box, so a resting box jumps back at you. Your teammate tests only boxes
    that slide, and finds nothing. Which test shows the bug?
  reference_answer: While it sticks, friction has to match the push. So test a push below the limit.
  difficulty: 3
  format: choice
  options:
  - text: A light push on a heavy box
    correct: true
  - text: A hard push on a light box
    note: It slides, and while sliding, one fixed size is fine.
  - text: No box at all, only the floor
    note: Without a box there’s no friction to test.
---

## The crate that won’t move {#stick}
<!-- locator: Idea 1 -->
<!-- concept: friction -->
<!-- short -->

Surfaces that touch hold on to each other. That force is called **friction**.

<!-- figure: 1 -->

### Push harder and harder
One square is 10 N. This floor can hold the crate with up to 50 N.

<!-- figure: 2 -->

### Sticking and sliding
This graph shows your push across and the friction up.

<!-- figure: 3 -->

<!-- task: stuck-or-sliding -->

<!-- task: stick-or-slide -->

## Once it slides {#slide}
<!-- locator: Idea 2 -->
<!-- concept: friction -->
<!-- short -->

### The crate that pushed back
You push gently, and in the game the crate creeps toward you.

<!-- figure: 4 -->

<!-- task: push-it-along -->

<!-- task: slide-to-a-stop -->

<!-- task: true-for-all-friction -->

### The same tires in the rain
Where do these friction numbers come from?

<!-- figure: 5 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: friction -->
<!-- short -->

<!-- task: rubbing-code -->

### Tell a friend
While a thing sticks, friction is as big as your push, up to a limit. Once it slides, friction has a size of its own. Both depend on how hard the surfaces are pressed together.

Next puzzle: friction hardly cares how fast you go. The air does. What happens to its push if you drive twice as fast?

## Sticking and sliding {#full-friction}
<!-- locator: Full text -->

Friction is the force between two surfaces that touch. It works against slipping. There are two kinds.

**Sticking** (static friction): the surfaces don’t slip. Friction is then as big as it needs to be, up to a limit. Push a crate with 30 N and it stays: friction is 30 N. Push with 45 N and it still stays: friction is 45 N. Don’t push, and friction is 0.

**Sliding** (kinetic friction): the surfaces slip. Friction now has a size of its own, and it’s usually smaller than the limit for sticking. That’s why a crate is harder to start than to keep going.

Both sizes come from the same kind of rule:

- limit for sticking = sticking number × support force
- friction while sliding = sliding number × support force

The numbers belong to a pair of surfaces, such as wood on stone. In books they’re written μ, the Greek letter mu. The support force is how hard the floor pushes up: on a level floor, with nothing else pushing up or down, that’s the weight.

## An example {#full-example}
<!-- locator: Full text -->

A 20 kg crate stands on a level floor, with the numbers 0.5 and 0.3. With g = 10 m/s², the floor pushes up with 200 N.

- You push with 70 N. The limit is 0.5 × 200 = 100 N, so the crate stays. Friction: 70 N.
- You push with 120 N. That’s over the limit, so the crate slides. Friction: 0.3 × 200 = 60 N. 60 N are left over, and it gains 3 m/s every second.
- You let go. Friction is still 60 N, so the crate loses 3 m/s every second until it stops. Then friction is 0.

A crate of 200 kg would lose the same 3 m/s every second. Ten times the friction works on ten times the mass.

## Friction can push you forward {#full-forward}
<!-- locator: Full text -->

Friction works against slipping, not against motion. When you walk, your shoe would slip backward. Friction holds it, and so it pushes you forward. A box on a truck moves along for the same reason.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

“Number × support force” isn’t a law of nature. It’s a rule of thumb that somebody measured, and it’s good enough for crates and sleds. It fits badly for sticky, wet or very soft things. Racing tires are wide for that reason: soft rubber doesn’t keep to the simple rule.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Friction](https://openstax.org/books/college-physics-2e/pages/5-1-friction) in College Physics 2e by OpenStax, a free textbook.
- [Friction](https://phet.colorado.edu/en/simulations/friction) by PhET: rub two books together and watch their surfaces up close.
