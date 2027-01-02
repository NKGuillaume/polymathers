---
slug: drag-and-top-speed
title: Drag and top speed
objectives:
- Say how drag grows with speed, for a car and for dust
- Explain why something with a steady push stops getting faster
- Work out a top speed
concepts:
- drag
- top-speed
exercises:
- key: how-much-more-drag
  concept: drag
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 5 N of drag at 1 m/s. What is it at 4 m/s?'
  - 4 times as fast, so 4 × 4 = 16 times the drag.
  - 16 × 5 = 80 N.
  parts:
  - kind: number
    ask: And the drag, in N?
    right: 1080
    reply: 120 × 3 × 3 = 1080.
    slips:
    - t: 360
      note: That’s the rule for dust. Here drag grows with speed × speed.
    - t: 720
      note: Multiply by itself, don’t double it.
    - t: 120
      note: The speed changed, so the drag does too.
  prompt: At 10 m/s, a car feels a drag of 120 N. What is it at 30 m/s?
  reference_answer: '30 ÷ 10 = 3 times as fast. 3 × 3 = 9 times the drag: 1080 N.'
  difficulty: 2
- key: how-much-more-drag-2
  concept: drag
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 5 N of drag at 1 m/s. What is it at 4 m/s?'
  - 4 times as fast, so 4 × 4 = 16 times the drag.
  - 16 × 5 = 80 N.
  parts:
  - kind: number
    ask: And the drag, in N?
    right: 32
    reply: 8 × 2 × 2 = 32.
    slips:
    - t: 16
      note: That’s the rule for dust. Here drag grows with speed × speed.
    - t: 8
      note: The speed changed, so the drag does too.
  prompt: At 5 m/s, a cyclist feels a drag of 8 N. What is it at 10 m/s?
  reference_answer: '10 ÷ 5 = 2 times as fast. 2 × 2 = 4 times the drag: 32 N.'
  difficulty: 2
  case_of: how-much-more-drag
- key: how-much-more-drag-3
  concept: drag
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 5 N of drag at 1 m/s. What is it at 4 m/s?'
  - 4 times as fast, so 4 × 4 = 16 times the drag.
  - 16 × 5 = 80 N.
  parts:
  - kind: number
    ask: And the drag, in N?
    right: 100
    reply: 400 × 0.5 × 0.5 = 100.
    slips:
    - t: 200
      note: That’s the rule for dust. Here drag grows with speed × speed.
    - t: 400
      note: The speed changed, so the drag does too.
  prompt: At 12 m/s, a boat feels a drag of 400 N. What is it at 6 m/s?
  reference_answer: '6 ÷ 12 = 0.5 times as fast. 0.5 × 0.5 = 0.25 times the drag: 100 N.'
  difficulty: 2
  case_of: how-much-more-drag
- key: square-or-plain
  concept: drag
  kind: check
  dimension: application
  format: sort
  groups:
    4 times as big:
    - A truck on the highway
    - A thrown ball
    Twice as big:
    - Dust floating in a room
    - A tiny drop of fog
  replies:
  - piece: Dust floating in a room
    note: 'Tiny and slow: the air flows smoothly around it.'
  - piece: A thrown ball
    note: Small for you, but huge next to a grain of dust. It has to shove air aside.
  prompt: Something moves twice as fast. What happens to its drag?
  reference_answer: 'Big and fast: speed × speed. Tiny and slow: the speed alone.'
  difficulty: 2
- key: square-or-plain-2
  concept: drag
  kind: check
  dimension: application
  format: sort
  groups:
    Speed × speed:
    - A swimmer in a pool
    - A plane in the sky
    Just the speed:
    - Flour dust in still air
    - A germ swimming in water
  replies:
  - piece: A germ swimming in water
    note: For something so tiny, water feels as thick as honey.
  - piece: A swimmer in a pool
    note: A body pushes a lot of water aside and leaves swirls behind.
  prompt: Which rule fits?
  reference_answer: 'Shoving air or water aside: speed × speed. Only rubbing along it: speed.'
  difficulty: 2
  case_of: square-or-plain
- key: square-or-plain-3
  concept: drag
  kind: check
  dimension: application
  format: sort
  groups:
    Changes the drag:
    - It drives faster
    - You tie a big box to its roof
    Doesn’t change it:
    - You put a heavy bag on the back seat
    - You turn on the lights
  replies:
  - piece: You put a heavy bag on the back seat
    note: The air feels the outside of the car, not its mass.
  - piece: You tie a big box to its roof
    note: More to push through the air.
  prompt: A car drives along a flat road. What changes its drag, and what doesn’t?
  reference_answer: Speed, size and shape count. Mass doesn’t.
  difficulty: 2
  case_of: square-or-plain
- key: true-for-drag
  concept: drag
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a parked car has some drag too.”'
  - 'No wind, no motion: no air hits it. Drag is 0.'
  - Try the two ends, standing still and very fast. That breaks most claims about drag.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For cars, balls, planes and ships.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Twice as much air, and hit twice as hard
    wrong:
    - t: Twice the speed means half the time
      note: True for the trip, but it says nothing about a force.
    - t: The engine pushes four times as hard as before
      note: It has to, because of the drag. That’s the result, not the reason.
    reply: '2 × 2 = 4: more air each second, and a bigger kick for each bit of it.'
  prompt: '**Claim:** if a car drives twice as fast, its drag is four times as big.'
  reference_answer: Drag grows with speed × speed for anything that has to shove air aside.
  difficulty: 2
- key: true-for-drag-2
  case_of: true-for-drag
  concept: drag
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a parked car has some drag too.”'
  - 'No wind, no motion: no air hits it. Drag is 0.'
  - Try the two ends, standing still and very fast. That breaks most claims about drag.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: You can feel it grow.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - Your hand out of the window, in town and on the highway
    wrong:
    - t: A crate sliding over the floor
      note: That’s friction, and it does keep about the same size.
    - t: A parked car, with its windows open, on a calm day without wind
      note: It stands still, so one speed is all there is.
    reply: Faster means far more air against your hand.
  prompt: '**Claim:** drag is like sliding friction: it has one size, however fast you go.'
  reference_answer: Friction between surfaces hardly cares about speed. Drag does.
  difficulty: 2
- key: true-for-drag-3
  concept: drag
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a parked car has some drag too.”'
  - 'No wind, no motion: no air hits it. Drag is 0.'
  - Try the two ends, standing still and very fast. That breaks most claims about drag.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: The smooth flow around it makes the difference.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What shows that it’s wrong?
    right:
    - Twice as fast, dust gets only twice the drag
    wrong:
    - t: Dust has much less drag than a car at any speed
      note: Less, yes. The rule could still be the same.
    - t: Dust is hard to see
      note: That’s about your eyes, not about drag.
    reply: With the car’s rule it would be four times.
  prompt: '**Claim:** a grain of dust follows the same rule as a car.'
  reference_answer: For something tiny and slow, the air only rubs along it. Then drag grows with the speed itself.
  difficulty: 2
  case_of: true-for-drag
- key: when-does-it-level-off
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Drag at 10 m/s: 2 × 10 × 10.'
  - Net force ÷ mass.
  - At top speed, the drag equals the push.
  parts:
  - kind: number
    ask: What is its acceleration at 10 m/s, in m/s²?
    right: 6
    reply: (800 − 200) ÷ 100 = 6.
    slips:
    - t: 8
      note: That’s only at the very start, without drag.
    - t: 600
      note: That’s the net force. Share it out over the mass.
    - t: 7.8
      note: 'v goes in twice: v × v.'
  - kind: number
    ask: What is its top speed, in m/s?
    right: 20
    reply: '20 × 20 × 2 = 800: drag and push cancel.'
    slips:
    - t: 400
      note: That’s v × v. Which number times itself gives 400?
    - t: 10
      note: There it still speeds up, as you just worked out.
  prompt: A kart of 100 kg gets a steady push of 800 N. Its drag in newtons is 2 × v × v, with v in m/s. Nothing
    else holds it back.
  reference_answer: At 10 m/s the drag is 200 N, so 600 ÷ 100 = 6 m/s². At 20 m/s it’s 2 × 20 × 20 = 800 N, and
    nothing is left over.
  difficulty: 2
- key: when-does-it-level-off-2
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Drag at 10 m/s: 1 × 10 × 10.'
  - Net force ÷ mass.
  - At top speed, the drag equals the push.
  parts:
  - kind: number
    ask: What is its acceleration at 10 m/s, in m/s²?
    right: 4
    reply: (900 − 100) ÷ 200 = 4.
    slips:
    - t: 4.5
      note: That’s only at the very start, without drag.
    - t: 800
      note: That’s the net force. Share it out over the mass.
    - t: 4.45
      note: 'v goes in twice: v × v.'
  - kind: number
    ask: What is its top speed, in m/s?
    right: 30
    reply: '30 × 30 × 1 = 900: drag and push cancel.'
    slips:
    - t: 900
      note: That’s v × v. Which number times itself gives 900?
    - t: 10
      note: There it still speeds up, as you just worked out.
  prompt: A motorbike of 200 kg gets a steady push of 900 N. Its drag in newtons is 1 × v × v, with v in m/s. Nothing
    else holds it back.
  reference_answer: At 10 m/s the drag is 100 N, so 800 ÷ 200 = 4 m/s². At 30 m/s it’s 1 × 30 × 30 = 900 N, and
    nothing is left over.
  difficulty: 2
  case_of: when-does-it-level-off
- key: when-does-it-level-off-3
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Drag at 5 m/s: 4 × 5 × 5.'
  - Net force ÷ mass.
  - At top speed, the drag equals the push.
  parts:
  - kind: number
    ask: What is its acceleration at 5 m/s, in m/s²?
    right: 5
    reply: (400 − 100) ÷ 60 = 5.
    slips:
    - t: 6.6667
      note: That’s only at the very start, without drag.
    - t: 300
      note: That’s the net force. Share it out over the mass.
    - t: 6.3333
      note: 'v goes in twice: v × v.'
  - kind: number
    ask: What is its top speed, in m/s?
    right: 10
    reply: '10 × 10 × 4 = 400: drag and push cancel.'
    slips:
    - t: 100
      note: That’s v × v. Which number times itself gives 100?
    - t: 5
      note: There it still speeds up, as you just worked out.
  prompt: A scooter of 60 kg gets a steady push of 400 N. Its drag in newtons is 4 × v × v, with v in m/s. Nothing
    else holds it back.
  reference_answer: At 5 m/s the drag is 100 N, so 300 ÷ 60 = 5 m/s². At 10 m/s it’s 4 × 10 × 10 = 400 N, and nothing
    is left over.
  difficulty: 2
  case_of: when-does-it-level-off
- key: a-new-top-speed
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a push of 10 N gives a top speed of 2 m/s. You want 6 m/s.'
  - 3 times as fast, so 3 × 3 = 9 times the drag.
  - 'At top speed, push = drag: 9 × 10 = 90 N.'
  parts:
  - kind: number
    ask: How big does the push have to be, in N?
    right: 1600
    reply: 4 × 400 = 1600.
    slips:
    - t: 800
      note: That’s enough only if drag grew like the speed itself.
    - t: 400
      note: That only gives the old top speed.
  prompt: With a push of 400 N, a car reaches a top speed of 20 m/s. You want a top speed of 40 m/s. Only drag holds
    it back.
  reference_answer: 2 times the speed has 4 times the drag. At top speed the push equals the drag, so it has to
    be 1600 N.
  difficulty: 2
- key: a-new-top-speed-2
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a push of 10 N gives a top speed of 2 m/s. You want 6 m/s.'
  - 3 times as fast, so 3 × 3 = 9 times the drag.
  - 'At top speed, push = drag: 9 × 10 = 90 N.'
  parts:
  - kind: number
    ask: How big does the push have to be, in N?
    right: 2700
    reply: 9 × 300 = 2700.
    slips:
    - t: 900
      note: That’s enough only if drag grew like the speed itself.
    - t: 300
      note: That only gives the old top speed.
  prompt: With a push of 300 N, a speedboat reaches a top speed of 10 m/s. You want a top speed of 30 m/s. Only
    drag holds it back.
  reference_answer: 3 times the speed has 9 times the drag. At top speed the push equals the drag, so it has to
    be 2700 N.
  difficulty: 2
  case_of: a-new-top-speed
- key: a-new-top-speed-3
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a push of 10 N gives a top speed of 2 m/s. You want 6 m/s.'
  - 3 times as fast, so 3 × 3 = 9 times the drag.
  - 'At top speed, push = drag: 9 × 10 = 90 N.'
  parts:
  - kind: number
    ask: How big does the push have to be, in N?
    right: 9
    reply: 0.25 × 36 = 9.
    slips:
    - t: 18
      note: That’s enough only if drag grew like the speed itself.
    - t: 36
      note: That only gives the old top speed.
  prompt: With a push of 36 N, a racing bike reaches a top speed of 12 m/s. You want a top speed of 6 m/s. Only
    drag holds it back.
  reference_answer: 0.5 times the speed has 0.25 times the drag. At top speed the push equals the drag, so it has
    to be 9 N.
  difficulty: 2
  case_of: a-new-top-speed
- key: air-in-the-game
  concept: drag
  kind: check
  dimension: application
  format: steps
  code:
  - 'k = 0.5     # for this car'
  - 'v = 20      # m/s'
  - drag = k * v
  - 'print(drag)   # 10.0'
  solved:
  - 'A smaller one: k = 1 and v = 3 should give 1 × 3 × 3 = 9.'
  - A line with k * v gives 3. For a dust grain that would be fine, for a car it isn’t.
  - 'For motion to the left, check the sign as well: drag has to point right.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: '0.5 × 20 × 20: what does that give? Which line uses the speed only once?'
    reply: Line 3 uses the rule for dust.
  - kind: fix
    ask: Fix it.
    text: drag = k * {{v * v}}
    tiles:
    - t: v * 2
      note: 'Twice v isn’t v times v: 20 N.'
    - t: v / 2
      note: Now the drag is even smaller.
    reply: 0.5 × 400 = 200 N.
    typed:
    - drag = k * v**2
    - drag = k * v ** 2
    - drag = 0.5 * 20 * 20
    slips: []
  - kind: choice
    ask: Who would be right with line 3?
    right:
    - A grain of dust
    wrong:
    - t: A slow car
      note: Even a slow car shoves air aside.
    - t: A car without an engine
      note: The air doesn’t ask about the engine.
    reply: 'Tiny and slow: then drag grows with the speed itself.'
  prompt: Your car’s drag should be 200 N at 20 m/s, and grow with speed × speed. In the game the car hardly feels
    the air.
  reference_answer: 'For a car, drag is k × v × v: 200 N at 20 m/s.'
  difficulty: 2
- key: air-in-the-game-2
  concept: drag
  kind: check
  dimension: application
  format: steps
  code:
  - 'k = 0.5     # for this boat'
  - 'v = -10     # m/s, to the left'
  - drag = -k * v * v
  - 'print(drag)   # -50.0'
  solved:
  - 'A smaller one: k = 1 and v = 3 should give 1 × 3 × 3 = 9.'
  - A line with k * v gives 3. For a dust grain that would be fine, for a car it isn’t.
  - 'For motion to the left, check the sign as well: drag has to point right.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The boat goes left. Which way should the water push? Which line gets that wrong?
    reply: Line 3 always pushes to the left.
  - kind: fix
    ask: Fix it.
    text: drag = -k * v * {{abs(v)}}
    tiles:
    - t: v * v
      note: 'That’s v three times: 500 N.'
    - t: '1'
      note: 'Right way now, but that’s the rule for dust: 5 N.'
    reply: −0.5 × −10 × 10 = 50 N, to the right.
    typed:
    - drag = -k * abs(v) * v
    slips: []
  - kind: choice
    ask: What does v × v lose?
    right:
    - The sign, so which way the boat goes
    wrong:
    - t: The size of the speed, so how fast it is
      note: 100 is right for the size.
    - t: The mass of the boat
      note: Drag doesn’t need the mass.
    reply: Keep one v with its sign, and take only the size of the other.
  prompt: Right is plus. A boat going left is pushed to the left by the water, faster and faster.
  reference_answer: 'Drag points against the motion. For a boat going left, that’s to the right: +50 N.'
  difficulty: 2
  case_of: air-in-the-game
- key: air-in-the-game-3
  concept: drag
  kind: check
  dimension: application
  format: steps
  code:
  - 'k = 3       # for this grain'
  - speeds = [1, 2, 4]
  - print([k * v for v in speeds])
  - '# [3, 6, 12]'
  solved:
  - 'A smaller one: k = 1 and v = 3 should give 1 × 3 × 3 = 9.'
  - A line with k * v gives 3. For a dust grain that would be fine, for a car it isn’t.
  - 'For motion to the left, check the sign as well: drag has to point right.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - For dust, drag grows with the speed itself
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Dust is too light to matter
      note: 'It matters a lot to the dust: drag is why it floats.'
    reply: Twice the speed, twice the drag. That’s right for something so small.
  prompt: 'A grain of dust floats through your level. A tester says: “You forgot to square the speed.”'
  reference_answer: The square belongs to cars and balls. Air flows smoothly around dust, so no square.
  difficulty: 2
  case_of: air-in-the-game
- key: top-speed-code
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  code:
  - push, k, v = 800, 2, 20
  - net = push + k * v * v
  - print(net)
  solved:
  - 'A smaller one: push 18, drag 2 × v × v. At v = 3 the drag is 18, so nothing is left over.'
  - Put 3 into the code. Does it say 0?
  - If not, look at how push and drag are put together.
  parts:
  - kind: number
    ask: What does it print?
    right: 1600
    slips:
    - t: 0
      note: That’s what it should be. Look at the sign in line 2.
    - t: 840
      note: The code multiplies v by itself.
    reply: 800 + 2 × 20 × 20 = 1600. It should be 800 − 800 = 0.
  - kind: choice
    ask: What will players see?
    right:
    - The kart never stops getting faster
    wrong:
    - t: The kart stops dead at 20 m/s
      note: 'Even the right code wouldn’t do that: 0 left over means a steady speed.'
    - t: The kart settles at a top speed of 40 m/s
      note: More speed gives even more push here, so it never settles.
    reply: 'Drag works against the push: net = push - k * v * v.'
  prompt: A kart gets a push of 800 N, and its drag is 2 × v × v. Read the code before you run it at 20 m/s.
  reference_answer: Drag works against the motion. At 20 m/s it’s 800 N too, so the speed stays.
  difficulty: 2
- key: top-speed-code-2
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  code:
  - push, k = 800, 2
  - top = push / k
  - print(top)
  solved:
  - 'A smaller one: push 18, drag 2 × v × v. At v = 3 the drag is 18, so nothing is left over.'
  - Put 3 into the code. Does it say 0?
  - If not, look at how push and drag are put together.
  parts:
  - kind: number
    ask: What does it print?
    right: 400
    slips:
    - t: 20
      note: That’s the right top speed. Is there a root in line 2?
    reply: 800 ÷ 2 = 400. That’s v × v, not v.
  - kind: choice
    ask: How can you test a top speed without a formula?
    right:
    - Drag there has to equal the push
    wrong:
    - t: It has to be a nice round number
      note: 20 is, and so is 400.
    - t: It has to be below the speed limit
      note: The air doesn’t know the speed limit.
    reply: At 400 m/s the drag would be 320,000 N. At 20 m/s it’s 800 N, as big as the push.
  prompt: A kart gets a push of 800 N and has a drag of 2 × v × v. Read the code before you run it.
  reference_answer: Push = k × v × v, so v × v = 400 and v = 20 m/s.
  difficulty: 2
  case_of: top-speed-code
- key: top-speed-code-3
  concept: top-speed
  kind: check
  dimension: application
  format: steps
  code:
  - k = 2
  - tops = []
  - 'for push in (800, 3200):'
  - '    tops.append((push / k) ** 0.5)'
  - print(tops)
  solved:
  - 'A smaller one: push 18, drag 2 × v × v. At v = 3 the drag is 18, so nothing is left over.'
  - Put 3 into the code. Does it say 0?
  - If not, look at how push and drag are put together.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 20 and 40
    wrong:
    - t: 20 and 80
      note: Four times the push doesn’t give four times the speed. There’s a root in line 4.
    - t: 400 and 1600
      note: Line 4 also takes the root.
    reply: √400 = 20 and √1600 = 40.
  - kind: choice
    ask: A tester says that something is broken. What do you answer?
    right:
    - Twice the speed takes four times the push
    wrong:
    - t: You’re right, it should be four times as fast
      note: Then the drag would be 16 times as big.
    - t: You’re right, the root should be taken away
      note: 'Then the units wouldn’t fit: that’s v × v.'
    reply: At twice the speed the drag is four times as big. So it fits.
  prompt: A kart has a drag of 2 × v × v. You give it a push of 800 N, then four times as much. Read the code before
    you run it.
  reference_answer: To go twice as fast, the push has to beat four times the drag.
  difficulty: 2
  case_of: top-speed-code
- key: air-recall-1
  concept: drag
  kind: end_check
  stage: recall
  dimension: application
  prompt: A delivery van goes from 20 to 60 m/s on a test track. How many times as big does its drag get?
  reference_answer: 3 times as fast, so 3 × 3 = 9 times the drag. For a grain of dust it would be only 3 times.
  difficulty: 1
  format: numeric
  answer: 9
  tolerance: 0
  unit: times
- key: air-recall-2
  concept: drag
  kind: end_check
  stage: recall
  dimension: application
  prompt: Right is plus. A bird flies to the left in still air. Which drag can be right?
  reference_answer: Drag comes from the air and pushes against the motion. Left is minus, so the drag is plus.
  difficulty: 1
  format: choice
  options:
  - text: +2 N
    correct: true
  - text: −2 N
    note: That would push the bird on, and it would get faster for free.
  - text: 0 N
    note: It moves through the air, so the air pushes back.
- key: air-apply-1
  concept: drag
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 18000
  tolerance: 0
  unit: N
  prompt: A train has a drag of 2000 N at 20 m/s. What is it at 60 m/s, in N?
  reference_answer: '3 times as fast, 9 times the drag: 18000 N.'
  difficulty: 2
- key: air-distinguish-1
  concept: drag
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Friction on a dry floor:
    - Hardly changes with the speed
    - Grows when you load the crate
    Drag in the air:
    - Four times as big at twice the speed
    - Is zero when nothing moves
  replies:
  - piece: Is zero when nothing moves
    note: Friction can hold a crate at rest. Still air can’t hold anything.
  prompt: Friction or drag? Put each fact where it belongs.
  reference_answer: Friction looks at how hard the surfaces are pressed together. Drag looks at the speed.
  difficulty: 3
- key: air-transfer-1
  concept: drag
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 1350
  tolerance: 0
  unit: N
  prompt: Wind pushes on a tent by the same rule as air on a car. At a wind of 10 m/s the tent has to hold 150 N.
    What does it have to hold in a storm of 30 m/s, in N?
  reference_answer: '3 times the wind, 9 times the force: 1350 N.'
  difficulty: 3
- key: top-recall-1
  concept: top-speed
  kind: end_check
  stage: recall
  dimension: application
  prompt: A skydiver of 80 kg falls at a steady 50 m/s. Take g = 10 m/s².
  reference_answer: 'Steady means that nothing is left over: the drag is as big as the pull.'
  difficulty: 1
  format: blanks
  text: The Earth pulls with {{800 N}}, so the drag is {{800 N up}}. A moment later the speed is {{still 50 m/s}}.
  decoys:
  - 80 N
  - less than 800 N
  - 60 m/s
- key: top-recall-2
  concept: top-speed
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 40
  tolerance: 0
  unit: N
  prompt: A cyclist rides at top speed and pushes with 40 N. Nothing but the air holds the bike back. How big is
    the drag, in N?
  reference_answer: The same 40 N, or the speed would change.
  difficulty: 1
- key: top-apply-1
  concept: top-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m/s
  prompt: A toy car gets a push of 12 N. Its drag in newtons is 3 × v × v. What is its top speed, in m/s?
  reference_answer: v × v = 12 ÷ 3 = 4, so 2 m/s.
  difficulty: 2
- key: top-distinguish-1
  concept: top-speed
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  items:
  - Full push, no drag yet
  - Fast gain, a little drag
  - Slow gain, a lot of drag
  - Drag equals push, no gain
  prompt: A car pulls away with full power. Put the moments in order.
  reference_answer: The push stays the same. The drag grows until nothing is left over.
  difficulty: 3
- key: top-transfer-1
  concept: top-speed
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The level rises, then stays where in and out are equal
    correct: true
  - text: The level rises and rises until the tank runs over, always
    note: Only if the hole is too small. More height pushes more out.
  - text: The level drops to zero
    note: At zero nothing flows out, so it has to rise.
  prompt: A tank fills with water from a tap. A hole at the bottom lets out more, the higher the water stands. What
    happens if the tap stays on?
  reference_answer: It levels off where as much flows out as in, just like a speed where the drag equals the push.
  difficulty: 3
- key: air-connect-1
  concept: drag
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - push, k, v = 500, 5, 6
  - net = push - k * v
  - print(net)
  wrong: 1
  fix: net = push - k * v * v
  decoys:
  - net = push + k * v * v
  - net = push - k * v * 2
  replies:
  - piece: net = push - k * v * 2
    note: Twice v isn’t v times v.
  prompt: A go-kart gets a push of 500 N and has a drag of 5 × v × v. At 6 m/s, 320 N should be left over. Fix the
    wrong line.
  reference_answer: 5 × 6 × 6 = 180 N of drag, and 500 − 180 = 320.
  difficulty: 3
---

## Twice as fast, how much more air? {#air}
<!-- locator: Idea 1 -->
<!-- concept: drag -->
<!-- short -->

Whatever moves through air or water gets pushed back by it. That force is called **drag**.

<!-- figure: 1 -->

### A car and a grain of dust
Each starts with its own drag, counted as 1. The car’s is far bigger, so only compare how they grow.

<!-- figure: 2 -->

### Why four times?
Back to the car at 20 m/s.

<!-- figure: 3 -->

<!-- task: how-much-more-drag -->

### Where the square stops
Something tiny drifts through the air.

<!-- figure: 4 -->

<!-- task: square-or-plain -->

<!-- task: true-for-drag -->

## Why a car stops getting faster {#top}
<!-- locator: Idea 2 -->
<!-- concept: top-speed -->
<!-- short -->

### Full power all the time
This graph shows the **velocity** of a small kart. Without drag it would climb in a straight line, like this.

<!-- figure: 1 -->

### Twice the engine
You want to go twice as fast.

<!-- figure: 2 -->

<!-- task: when-does-it-level-off -->

<!-- task: a-new-top-speed -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: top-speed -->
<!-- short -->

<!-- task: air-in-the-game -->

<!-- task: top-speed-code -->

### Tell a friend
Twice as fast, four times the drag, for everything that shoves air aside. Dust only gets twice as much. Where the drag has grown as big as the push, the speed stays: top speed.

Next: a player writes in. On the flat floor, a crate slides on and on. Time to use this whole unit at once.

## Drag {#full-drag}
<!-- locator: Full text -->

Drag is the push of air or water against something that moves through it. It always points against the motion, and it’s 0 when nothing moves. It depends on the speed, on the size and shape, and on how dense the air or water is. It doesn’t depend on the mass.

For cars, balls, planes and swimmers, **drag grows with speed × speed**:

- twice as fast: 2 × 2 = 4 times the drag
- three times as fast: 9 times the drag
- half as fast: a quarter of the drag

The reason: at twice the speed you run into twice as much air each second, and you give every bit of it twice the speed.

In a game you can write drag = k × v × v. The number k holds the size, the shape and the air. Be careful with the sign: v × v is never negative, so write `-k * v * abs(v)`.

## Dust is different {#full-dust}
<!-- locator: Full text -->

For something tiny and slow, such as dust or a drop of fog, air flows smoothly around it and only rubs along its sides. Then **drag grows with the speed itself**: twice as fast, twice the drag. Between the two there’s a range where neither rule fits well.

## Top speed {#full-top}
<!-- locator: Full text -->

A kart gets a steady push of 800 N, and its drag is 2 × v × v.

- At 0 m/s: no drag, 800 N are left over.
- At 10 m/s: 200 N of drag, 600 N are left over.
- At 20 m/s: 800 N of drag, nothing is left over.

From there on the velocity stays. This is its **top speed**. The engine still pushes with everything it has. The push only makes up for the drag.

To find a top speed, set the drag equal to the push: 2 × v × v = 800, so v × v = 400 and v = 20 m/s. A heavier kart has the same top speed, if only the air holds it back. It just takes longer to get there.

Twice the top speed needs four times the push. That’s why fast cars have such strong engines, and why driving a bit slower saves so much fuel.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Drag Forces](https://openstax.org/books/college-physics-2e/pages/5-2-drag-forces) in College Physics 2e by OpenStax, a free textbook.
- [The Drag Equation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/) by NASA, with size, shape and air density written out.
