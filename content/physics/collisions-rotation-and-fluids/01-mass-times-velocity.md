---
slug: mass-times-velocity
title: Momentum
objectives:
- Work out how much momentum a thing has, and which way it points
- Say how long a push needs to stop it
- Use the total momentum to find out what happens after a hit
concepts:
- impulse-and-momentum
- momentum-conservation
exercises:
- key: until-it-stands
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Momentum = mass × velocity.
  - Each second, the push takes away as much momentum as it has newtons.
  - Count how many seconds until nothing is left.
  parts:
  - kind: number
    ask: How big is its momentum at the start, in kg·m/s?
    right: 200
    reply: 50 × 4 = 200.
    slips:
    - t: 400
      note: That’s its kinetic energy. Momentum is only mass × velocity.
    - t: 12.5
      note: 'Multiply the two: more speed means more momentum.'
    - t: 40
      note: That’s the push. Momentum is what the thing has by itself.
  - kind: number
    ask: After how many seconds does it stand still?
    right: 5
    reply: 200 ÷ 40 = 5.
    slips:
    - t: 0.1
      note: Its mass counts as well. Start from the momentum.
    - t: 8000
      note: 'Divide: how often does the push fit into the momentum?'
    - t: 1.25
      note: Its speed counts as well. Start from the momentum.
  prompt: A sled with a mass of 50 kg moves at 4 m/s. Something pushes against it with a steady 40 N until it stands
    still.
  reference_answer: 'Momentum: 50 × 4 = 200 kg·m/s. 40 N take away 40 of it each second: 200 ÷ 40 = 5 s.'
  difficulty: 2
- key: until-it-stands-2
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Momentum = mass × velocity.
  - Each second, the push takes away as much momentum as it has newtons.
  - Count how many seconds until nothing is left.
  parts:
  - kind: number
    ask: How big is its momentum at the start, in kg·m/s?
    right: 600
    reply: 300 × 2 = 600.
    slips:
    - t: 150
      note: 'Multiply the two: more speed means more momentum.'
    - t: 100
      note: That’s the push. Momentum is what the thing has by itself.
  - kind: number
    ask: After how many seconds does it stand still?
    right: 6
    reply: 600 ÷ 100 = 6.
    slips:
    - t: 0.02
      note: Its mass counts as well. Start from the momentum.
    - t: 60000
      note: 'Divide: how often does the push fit into the momentum?'
    - t: 3
      note: Its speed counts as well. Start from the momentum.
  prompt: A raft with a mass of 300 kg moves at 2 m/s. Something pushes against it with a steady 100 N until it
    stands still.
  reference_answer: 'Momentum: 300 × 2 = 600 kg·m/s. 100 N take away 100 of it each second: 600 ÷ 100 = 6 s.'
  difficulty: 2
  case_of: until-it-stands
- key: until-it-stands-3
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Momentum = mass × velocity.
  - Each second, the push takes away as much momentum as it has newtons.
  - Count how many seconds until nothing is left.
  parts:
  - kind: number
    ask: How big is its momentum at the start, in kg·m/s?
    right: 60
    reply: 20 × 3 = 60.
    slips:
    - t: 90
      note: That’s its kinetic energy. Momentum is only mass × velocity.
    - t: 6.6667
      note: 'Multiply the two: more speed means more momentum.'
    - t: 15
      note: That’s the push. Momentum is what the thing has by itself.
  - kind: number
    ask: After how many seconds does it stand still?
    right: 4
    reply: 60 ÷ 15 = 4.
    slips:
    - t: 0.2
      note: Its mass counts as well. Start from the momentum.
    - t: 900
      note: 'Divide: how often does the push fit into the momentum?'
    - t: 1.3333
      note: Its speed counts as well. Start from the momentum.
  prompt: A cart with a mass of 20 kg moves at 3 m/s. Something pushes against it with a steady 15 N until it stands
    still.
  reference_answer: 'Momentum: 20 × 3 = 60 kg·m/s. 15 N take away 15 of it each second: 60 ÷ 15 = 4 s.'
  difficulty: 2
  case_of: until-it-stands
- key: has-it-or-not
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: sort
  groups:
    The same:
    - 6 kg at 2 m/s
    - 12 kg at 1 m/s
    Another one:
    - 3 kg at −4 m/s
    - 4 kg at 4 m/s
  replies:
  - piece: 3 kg at −4 m/s
    note: 'The size fits, but it points to the left: −12, not 12.'
  - piece: 12 kg at 1 m/s
    note: 'Slow, but with a lot of mass: 12 × 1 = 12.'
  prompt: A 3 kg cart rolls at 4 m/s to the right. Right is plus. Which ones have the same momentum?
  reference_answer: 3 × 4 = 12 kg·m/s to the right. Compare mass × velocity, sign included.
  difficulty: 2
- key: has-it-or-not-2
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: sort
  groups:
    Has momentum:
    - A snail on its way
    - A balloon drifting in the wind
    Has none:
    - A parked truck
    - A bridge full of parked cars
  replies:
  - piece: A bridge full of parked cars
    note: Huge forces act in it, but nothing moves.
  - piece: A snail on its way
    note: Very little, but it moves.
  prompt: Which of these have momentum right now?
  reference_answer: No velocity, no momentum, however heavy it is and however big the forces are.
  difficulty: 2
  case_of: has-it-or-not
- key: has-it-or-not-3
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: sort
  groups:
    Momentum:
    - 50 kg × 3 m/s
    - What a flying ball carries along
    Force:
    - 50 kg × 3 m/s²
    - What a foot gives a ball while they touch
  replies:
  - piece: 50 kg × 3 m/s²
    note: Mass × acceleration is a force, in newtons.
  - piece: What a flying ball carries along
    note: The kick is over. The ball has kept mass × velocity.
  prompt: Momentum or force?
  reference_answer: A force acts while things touch or pull. Momentum is what a moving thing has.
  difficulty: 2
  case_of: has-it-or-not
- key: momentum-trouble
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 2              # kg'
  - 'before, after = 5, -5 # m/s'
  - change = mass * (before + after)
  - 'print(change)         # 0'
  solved: &id001
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'What does “change” mean: old plus new, or something else?'
    reply: Line 3 adds the two, so they cancel.
  - kind: fix
    ask: Fix it.
    text: change = mass * ({{after - before}})
    tiles:
    - t: before - after
      note: Right size, wrong way. New minus old.
    - t: after
      note: That only counts the way back. It also had to be stopped.
    reply: 2 × (−5 − 5) = −20 kg·m/s, to the left.
    typed:
    - change = 2 * (-5 - 5)
    - change = mass * after - mass * before
    slips:
    - t: change = mass * before
      note: That would only stop it.
  - kind: choice
    ask: Why is it 20 and not 10?
    right:
    - The wall stops it, then sends it back
    wrong:
    - t: The wall is so much heavier than the ball
      note: The mass of the wall isn’t in the sum at all.
    - t: The ball hits the wall two times
      note: One hit, but the velocity goes from 5 through 0 to −5.
    reply: 10 to stop it, and 10 more for the way back.
  prompt: A 2 kg ball hits a wall at 5 m/s and comes back at 5 m/s. The game says that the wall did nothing.
  reference_answer: The same speed isn’t the same velocity. From 5 to −5 m/s is a change of −10 m/s.
  difficulty: 2
- key: momentum-trouble-2
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  code:
  - 'p = 60       # kg·m/s'
  - 'push = 15    # N'
  - seconds = push / p
  - 'print(seconds)   # 0.25'
  solved: *id001
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How much momentum do 15 N take away in one second?
    reply: Line 3 has the two the wrong way around.
  - kind: fix
    ask: Fix it.
    text: seconds = {{p / push}}
    tiles:
    - t: p * push
      note: More push should need less time, not more.
    - t: p - push
      note: These two have different units, so you can’t subtract them.
    reply: 15 each second, so 60 are gone after 4 s.
    typed:
    - seconds = 60 / 15
    - seconds = 60 / push
    slips:
    - t: seconds = p
      note: That’s how much momentum there is, not how long it takes.
  - kind: choice
    ask: With twice the push, how long would it take?
    right:
    - Half as long, 2 s
    wrong:
    - t: Twice as long, 8 s
      note: A harder push gets the job done sooner.
    - t: Just as long, because the momentum is the same
      note: The same amount has to go, but it goes faster.
    reply: 30 × 2 = 15 × 4 = 60.
  prompt: A cart with a momentum of 60 kg·m/s is braked with 15 N. The game stops it after a quarter of a second.
  reference_answer: Push × time = change in momentum. So time = momentum ÷ push.
  difficulty: 2
  case_of: momentum-trouble
- key: momentum-trouble-3
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 3    # kg'
  - 'v = -4      # m/s'
  - p = mass * v
  - 'print(p)    # -12'
  solved: *id001
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The minus says that it goes to the left
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The ghost is losing its momentum all the time
      note: Losing it would change the number over time. The sign only says which way.
    reply: Momentum has a direction, just like velocity.
  prompt: 'A ghost flies to the left. Right is plus. A tester says: “Momentum is an amount, so it can’t be below
    0.”'
  reference_answer: '3 × (−4) = −12 kg·m/s: an amount of 12, to the left.'
  difficulty: 2
  case_of: momentum-trouble
- key: one-hits-another
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - Add up the momentum before the hit.
  - After the hit, the total is the same.
  - Take away what the first one has. The rest belongs to the second.
  parts:
  - kind: number
    ask: How much momentum do the two have together after the hit, in kg·m/s?
    right: 12
    reply: 'The same as before: 2 × 6 = 12.'
    slips:
    - t: 0
      note: Before the hit there was some, and nothing outside took it away.
    - t: 30
      note: The second one stood still, so it brought nothing.
  - kind: number
    ask: How fast is the second one now, in m/s?
    right: 4
    reply: 12 − 0 = 12, and 12 ÷ 3 = 4.
    slips:
    - t: 12
      note: That’s its momentum. Share it out over its 3 kg.
    - t: 6
      note: It has another mass, so it gets another speed.
  prompt: On smooth ice, a puck of 2 kg moves at 6 m/s and hits a 3 kg one at rest. Afterward the first one stands
    still. Right is plus.
  reference_answer: 'Before: 2 × 6 = 12 kg·m/s. The first one keeps 0, so the second has 12: 12 ÷ 3 = 4 m/s.'
  difficulty: 2
- key: one-hits-another-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - Add up the momentum before the hit.
  - After the hit, the total is the same.
  - Take away what the first one has. The rest belongs to the second.
  parts:
  - kind: number
    ask: How much momentum do the two have together after the hit, in kg·m/s?
    right: 20
    reply: 'The same as before: 4 × 5 = 20.'
    slips:
    - t: 12
      note: That’s the first one alone. Count both.
    - t: 0
      note: Before the hit there was some, and nothing outside took it away.
    - t: 30
      note: The second one stood still, so it brought nothing.
  - kind: number
    ask: How fast is the second one now, in m/s?
    right: 4
    reply: 20 − 12 = 8, and 8 ÷ 2 = 4.
    slips:
    - t: 10
      note: That would be right if the first one had nothing left.
    - t: 8
      note: That’s its momentum. Share it out over its 2 kg.
    - t: 5
      note: It has another mass, so it gets another speed.
  prompt: On smooth ice, a crate of 4 kg moves at 5 m/s and hits a 2 kg one at rest. Afterward the first one has
    3 m/s. Right is plus.
  reference_answer: 'Before: 4 × 5 = 20 kg·m/s. The first one keeps 12, so the second has 8: 8 ÷ 2 = 4 m/s.'
  difficulty: 2
  case_of: one-hits-another
- key: one-hits-another-3
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - Add up the momentum before the hit.
  - After the hit, the total is the same.
  - Take away what the first one has. The rest belongs to the second.
  parts:
  - kind: number
    ask: How much momentum do the two have together after the hit, in kg·m/s?
    right: 6
    reply: 'The same as before: 1 × 6 = 6.'
    slips:
    - t: -4
      note: That’s the first one alone. Count both.
    - t: 0
      note: Before the hit there was some, and nothing outside took it away.
    - t: 36
      note: The second one stood still, so it brought nothing.
  - kind: number
    ask: How fast is the second one now, in m/s?
    right: 2
    reply: 6 − (−4) = 10, and 10 ÷ 5 = 2.
    slips:
    - t: 1.2
      note: That would be right if the first one had nothing left.
    - t: 10
      note: That’s its momentum. Share it out over its 5 kg.
    - t: 6
      note: It has another mass, so it gets another speed.
  prompt: On smooth ice, a stone of 1 kg moves at 6 m/s and hits a 5 kg one at rest. Afterward the first one has
    −4 m/s. Right is plus.
  reference_answer: 'Before: 1 × 6 = 6 kg·m/s. The first one keeps −4, so the second has 10: 10 ÷ 5 = 2 m/s.'
  difficulty: 2
  case_of: one-hits-another
- key: from-a-standstill
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - What was the total before the push?
  - One has a minus, so the other has a plus of the same size.
  - Momentum divided by mass is velocity.
  parts:
  - kind: number
    ask: What is the total momentum of the two now, in kg·m/s?
    right: 0
    reply: Nothing moved at the start, so the total was 0. It still is.
    slips:
    - t: -12
      note: That’s the red cart alone. The blue cart moves the other way.
    - t: 12
      note: That’s the blue cart alone.
  - kind: number
    ask: And the velocity of the blue cart, 6 kg, in m/s?
    right: 2
    reply: 12 ÷ 6 = 2.
    slips:
    - t: -2
      note: Right size. Which way must it go, so that the total is 0?
    - t: 4
      note: The momentum is the same size, but the mass isn’t.
    - t: 12
      note: That’s its momentum. Divide by its mass.
  prompt: A spring is squeezed between two resting carts and lets go. Then the red cart, 3 kg, moves at −4 m/s.
    Right is plus.
  reference_answer: 'The total was 0 and stays 0. The red cart has 3 × (−4) = −12 kg·m/s, so the blue cart has 12:
    12 ÷ 6 = 2 m/s.'
  difficulty: 2
- key: from-a-standstill-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - What was the total before the push?
  - One has a minus, so the other has a plus of the same size.
  - Momentum divided by mass is velocity.
  parts:
  - kind: number
    ask: What is the total momentum of the two now, in kg·m/s?
    right: 0
    reply: Nothing moved at the start, so the total was 0. It still is.
    slips:
    - t: 200
      note: That’s the dog alone. The raft moves the other way.
    - t: -200
      note: That’s the raft alone.
  - kind: number
    ask: And the velocity of the raft, 200 kg, in m/s?
    right: -1
    reply: −200 ÷ 200 = −1.
    slips:
    - t: 1
      note: Right size. Which way must it go, so that the total is 0?
    - t: -4
      note: The momentum is the same size, but the mass isn’t.
    - t: -200
      note: That’s its momentum. Divide by its mass.
  prompt: A dog stands on a raft at rest. It jumps off. Then the dog, 50 kg, moves at 4 m/s. Right is plus.
  reference_answer: 'The total was 0 and stays 0. The dog has 50 × 4 = 200 kg·m/s, so the raft has −200: −200 ÷
    200 = −1 m/s.'
  difficulty: 2
  case_of: from-a-standstill
- key: from-a-standstill-3
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved:
  - What was the total before the push?
  - One has a minus, so the other has a plus of the same size.
  - Momentum divided by mass is velocity.
  parts:
  - kind: number
    ask: What is the total momentum of the two now, in kg·m/s?
    right: 0
    reply: Nothing moved at the start, so the total was 0. It still is.
    slips:
    - t: 18
      note: That’s the net alone. The robot moves the other way.
    - t: -18
      note: That’s the robot alone.
  - kind: number
    ask: And the velocity of the robot, 12 kg, in m/s?
    right: -1.5
    reply: −18 ÷ 12 = −1.5.
    slips:
    - t: 1.5
      note: Right size. Which way must it go, so that the total is 0?
    - t: -9
      note: The momentum is the same size, but the mass isn’t.
    - t: -18
      note: That’s its momentum. Divide by its mass.
  prompt: A space robot rests and then shoots out a net. Then the net, 2 kg, moves at 9 m/s. Right is plus.
  reference_answer: 'The total was 0 and stays 0. The net has 2 × 9 = 18 kg·m/s, so the robot has −18: −18 ÷ 12
    = −1.5 m/s.'
  difficulty: 2
  case_of: from-a-standstill
- key: is-it-always-kept
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved: &id002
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
    reply: Plus and minus can cancel.
    inOrder: &id003
    - Yes, always
    - Not always
  - kind: choice
    ask: Which case breaks it?
    right:
    - Two equal carts, at 3 m/s and −3 m/s
    wrong:
    - t: Two parked carts that stand side by side
      note: There the total is 0 and nothing moves. That fits the claim.
    - t: Two equal carts, both at 3 m/s
      note: Their total isn’t 0, so the claim says nothing about them.
    reply: Both move, and together they have 0.
  prompt: '**Claim:** if the total momentum is 0, nothing moves.'
  reference_answer: A total of 0 only says that left and right are equal.
  difficulty: 2
- key: is-it-always-kept-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved: *id002
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever their masses are.
    inOrder: *id003
  - kind: choice
    ask: What makes it true?
    right:
    - Equal pushes in opposite directions, for the same time
    wrong:
    - t: The two pucks have the same mass
      note: It holds for a light and a heavy one, too.
    - t: The two pucks always have the same speed after they hit
      note: They rarely do, and nothing in the rule asks for it.
    reply: Push × time is the same for both, only the sign differs.
  prompt: '**Claim:** when two pucks hit each other on smooth ice, one gains as much momentum as the other loses.'
  reference_answer: 'That’s Newton’s third law at work: what goes out of one goes into the other.'
  difficulty: 2
  case_of: is-it-always-kept
- key: is-it-always-kept-3
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  solved: *id002
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Gravity doesn’t need to touch.
    inOrder: *id003
  - kind: choice
    ask: Which case breaks it?
    right:
    - An apple on its way down from the tree
    wrong:
    - t: A spaceship far away from everything
      note: There nothing pulls, so its momentum does stay.
    - t: An apple that hangs on the tree
      note: It doesn’t move, and its momentum stays 0.
    reply: The Earth pulls it from outside, and it gets faster and faster.
  prompt: '**Claim:** as long as nobody touches a thing, its momentum stays the same.'
  reference_answer: Ask for every push or pull from outside, not only for touches.
  difficulty: 2
  case_of: is-it-always-kept
- key: total-trouble
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'm = 2           # kg, each'
  - 'a, b = 3, -3    # m/s'
  - total = m * (a - b)
  - 'print(total)    # 12'
  solved: *id001
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: One goes right, one goes left. What should the two add up to?
    reply: Line 3 takes the minus away again.
  - kind: fix
    ask: Fix it.
    text: total = m * ({{a + b}})
    tiles:
    - t: b - a
      note: That’s −12. The two still don’t cancel.
    - t: a
      note: That’s one cart only.
    reply: 6 − 6 = 0.
    typed:
    - total = m * a + m * b
    - total = 2 * (3 - 3)
    slips:
    - t: total = m * b
      note: That’s one cart only.
  - kind: choice
    ask: What does a total of 0 tell you here?
    right:
    - As much goes left as goes right
    wrong:
    - t: Both carts stand still
      note: They both roll, at 3 m/s.
    - t: The carts have no momentum at all
      note: 'Each of them has some: 6 and −6.'
    reply: So if they stick together, they’ll stand still.
  prompt: Two carts of 2 kg roll toward each other, both with 3 m/s. The game says that their total momentum is
    12.
  reference_answer: 'Add the two with their signs: 2 × 3 + 2 × (−3) = 0.'
  difficulty: 2
- key: total-trouble-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'heavy, light = 6, 2   # kg'
  - 'v_heavy = -1          # m/s'
  - v_light = -v_heavy
  - 'print(v_light)        # 1'
  solved: *id001
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Work out mass × velocity for both carts. Which line doesn’t ask for the masses?
    reply: Line 3 makes the speeds equal, not the momentum.
  - kind: fix
    ask: Fix it.
    text: v_light = -v_heavy * {{heavy / light}}
    tiles:
    - t: light / heavy
      note: Then the light cart gets even less speed.
    - t: heavy
      note: That’s its momentum. Share it out over its mass.
    reply: 6 × 1 = 2 × 3.
    typed:
    - v_light = 6 * 1 / 2
    - v_light = -heavy * v_heavy / light
    slips:
    - t: v_light = heavy / light * v_heavy
      note: Right size. Which way should it go?
  - kind: choice
    ask: What is equal for the two carts?
    right:
    - The size of their momentum
    wrong:
    - t: The size of their speed
      note: The light one has to be 3 times as fast.
    - t: The size of their kinetic energy
      note: '3 J and 9 J: the light one gets more.'
    reply: −6 and 6 add up to 0.
  prompt: Two carts at rest push each other away. The 6 kg cart gets −1 m/s. The game makes the 2 kg cart too slow.
  reference_answer: The total was 0 and stays 0. Less mass needs more speed.
  difficulty: 2
  case_of: total-trouble
- key: total-trouble-3
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass, g = 2, 10   # kg, m/s²'
  - seconds = 1
  - p = mass * g * seconds
  - 'print(p)          # 20'
  solved: *id001
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The Earth pulls on it from outside
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The stone gets heavier on its way down
      note: Its mass is 2 kg all the time.
    reply: The rule needs “nothing from outside”. Gravity is outside.
  prompt: 'A 2 kg stone falls. A tester says: “At first p was 0, now it’s 20. But momentum is always kept!”'
  reference_answer: 20 N for 1 s bring 20 kg·m/s. If you count the Earth as well, the total stays 0.
  difficulty: 2
  case_of: total-trouble
- key: has-recall-a
  concept: impulse-and-momentum
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Momentum is {{mass}} × {{velocity}}. So it has a {{direction}}, such as left or right.
  decoys:
  - weight
  - acceleration
  - temperature
  prompt: What is momentum?
  reference_answer: Mass times velocity. The direction of the velocity is its direction.
  difficulty: 1
- key: has-recall-b
  concept: impulse-and-momentum
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 240
  tolerance: 0
  unit: kg·m/s
  prompt: A runner of 80 kg runs at 3 m/s. How big is the momentum, in kg·m/s?
  reference_answer: 80 × 3 = 240 kg·m/s.
  difficulty: 1
- key: has-apply-a
  concept: impulse-and-momentum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: -5
  tolerance: 0
  unit: kg·m/s
  prompt: A 0.5 kg ball rolls to the right at 4 m/s. A kick sends it back to the left at 6 m/s. Right is plus. By
    how much does its momentum change, in kg·m/s?
  reference_answer: 0.5 × (−6 − 4) = −5 kg·m/s.
  difficulty: 2
- key: has-distinguish-a
  concept: impulse-and-momentum
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    A momentum:
    - 6 kg × 2 m/s
    - 6 N × 2 s
    A force:
    - 6 kg × 2 m/s²
    An energy:
    - 6 N × 2 m
  replies:
  - piece: 6 N × 2 s
    note: A push for some time changes momentum. N·s is the same unit as kg·m/s.
  - piece: 6 N × 2 m
    note: A push along a way gives energy.
  prompt: Three things that are easy to mix up. What does each sum give?
  reference_answer: 'Look at the units: kg·m/s, newtons, and newtons times meters.'
  difficulty: 3
- key: has-transfer-a
  concept: impulse-and-momentum
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It takes longer to stop, so the push is smaller
    correct: true
  - text: It has less momentum to lose when your hands move back
    note: It arrives with the same mass and velocity, and it ends at rest.
  - text: It weighs less while your hands move back
    note: The Earth pulls it as hard as ever.
  prompt: Somebody throws you a raw egg. Why does it survive if your hands move back with it while you catch it?
  reference_answer: The same momentum has to go. Over a longer time, a smaller push is enough.
  difficulty: 3
- key: kept-recall-a
  concept: momentum-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: If nothing from {{outside}} pushes or pulls, the {{total}} momentum stays {{the same}}.
  decoys:
  - inside
  - smallest
  - at 0
  prompt: When does momentum stay the same?
  reference_answer: When nothing from outside pushes or pulls. Then the total of all things together stays.
  difficulty: 1
- key: kept-recall-b
  concept: momentum-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 1
  tolerance: 0
  unit: kg·m/s
  prompt: A 3 kg cart rolls right at 2 m/s. A 1 kg cart rolls left at 5 m/s. Right is plus. What is their total
    momentum, in kg·m/s?
  reference_answer: 3 × 2 + 1 × (−5) = 1 kg·m/s.
  difficulty: 1
- key: kept-apply-a
  concept: momentum-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3
  tolerance: 0
  unit: m/s
  prompt: A 2 kg puck moves at 5 m/s and hits a 4 kg puck at rest. It comes back at −1 m/s. How fast is the heavy
    puck now, in m/s?
  reference_answer: 10 before. −2 + 4 × v = 10, so v = 3 m/s.
  difficulty: 2
- key: kept-distinguish-a
  concept: momentum-conservation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    It stays:
    - Two pucks that hit on smooth ice
    - A rocket and its gas, far from any planet
    It changes:
    - An apple while it falls
    - A sled while you pull it
  replies:
  - piece: A rocket and its gas, far from any planet
    note: The rocket alone gains momentum. Together with its gas, nothing is gained.
  - piece: An apple while it falls
    note: The Earth pulls, and it isn’t named.
  prompt: Does the momentum of the things named here stay the same, added up?
  reference_answer: Look for a push or pull from something that isn’t named.
  difficulty: 3
- key: kept-transfer-a
  concept: momentum-conservation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Yes, but far too little to notice
    correct: true
  - text: No, it’s too heavy to be pushed
    note: Nothing is too heavy. A big mass just gets very little speed.
  - text: No, people can only push on each other
    note: They push the ground down, or they wouldn’t go up.
  prompt: A thousand people stand close together and jump up at the same moment. Does the Earth move?
  reference_answer: It gets as much momentum downward as they get upward. With its huge mass, that’s no speed you
    could measure.
  difficulty: 3
- key: kept-connect-a
  concept: momentum-conservation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'a, b = 3, 2      # kg'
  - 'before = a * 4   # b is at rest'
  - 'v_a = 2          # afterward'
  - v_b = before / b
  - print(v_b)
  wrong: 3
  fix: v_b = (before - a * v_a) / b
  decoys:
  - v_b = (before + a * v_a) / b
  - v_b = before - a * v_a
  replies:
  - piece: v_b = before - a * v_a
    note: That’s its momentum. Divide by its mass.
  prompt: A 3 kg cart at 4 m/s hits a 2 kg cart at rest and rolls on at 2 m/s. The second cart should get 3 m/s.
    Fix the wrong line.
  reference_answer: '12 in all, and the first cart keeps 6. The other 6 belong to the 2 kg cart: 3 m/s.'
  difficulty: 3
---

## What makes it hard to stop? {#momentum}
<!-- locator: Idea 1 -->
<!-- concept: impulse-and-momentum -->
<!-- short -->

Your game gets crashes. Before two things can crash, you need to know what each of them brings along.

<!-- figure: 1 -->

### Stop both carts
The graph shows the velocity. Every second, a push of 4 N takes 4 kg·m/s away.

<!-- figure: 2 -->

### What they have in common
Back to the two carts.

<!-- figure: 3 -->

<!-- task: until-it-stands -->

<!-- task: has-it-or-not -->

<!-- task: momentum-trouble -->

## The total stays {#kept}
<!-- locator: Idea 2 -->
<!-- concept: momentum-conservation -->
<!-- short -->

### Two pucks on ice
Seen from above. Each arrow is the momentum of one puck, in kg·m/s.

<!-- figure: 1 -->

### Who gives, who takes

<!-- figure: 2 -->

<!-- task: one-hits-another -->

<!-- task: from-a-standstill -->

<!-- task: is-it-always-kept -->

### The stone that gains momentum

<!-- figure: 3 -->

<!-- task: total-trouble -->

### Tell a friend
Momentum is mass × velocity, and it has a direction. In a crash, one thing gives it and the other one takes it. The total stays, as long as nothing from outside counts.

Next puzzle: one cart hits another. Momentum alone allows many endings. What else decides which one you get?

## Mass times velocity {#full-momentum}
<!-- locator: Full text -->

**Momentum** is mass × velocity, in kg·m/s. It points the way the velocity points, so to the left it’s minus.

A 2 kg cart at 4 m/s and a 4 kg cart at 2 m/s both have 8 kg·m/s. Push against each with 4 N, and both stand still after 2 s. That’s what momentum tells you: **push × time = change in momentum**.

It isn’t a force. A force acts while two things touch or pull each other. Momentum is what a moving thing has, also when nobody touches it.

It isn’t energy either. The light cart has 16 J of kinetic energy, the heavy one only 8 J. The light one also rolls twice as far before it stands: 4 m against 2 m. Time goes with momentum, and the way goes with energy.

Watch the sign. A 2 kg ball that hits a wall at 5 m/s and comes back at 5 m/s goes from 10 to −10 kg·m/s. That’s a change of −20, not 0.

## The total stays the same {#full-kept}
<!-- locator: Full text -->

In a crash, each thing pushes the other one equally hard, the other way, for the same time. So one loses exactly as much momentum as the other gains. Added up, **nothing changes**.

A 2 kg puck at 6 m/s hits a 3 kg puck and stops. It had 12 kg·m/s. Now the other one has them: 12 ÷ 3 = 4 m/s.

It also works from a standstill. Two carts push each other away: the total was 0 and stays 0. If one gets −12, the other one gets 12. The lighter one is faster.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The rule needs one thing: nothing from **outside** may push or pull in a way that counts. A falling stone gains momentum, because the Earth pulls it. If you count the Earth as well, the total stays. The Earth moves toward the stone, far too little to measure.

On a rough floor, rubbing takes momentum away from two carts. But a crash takes only a moment, and in that moment the rubbing hardly matters. So compare just before with just after.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Linear Momentum and Force](https://openstax.org/books/college-physics-2e/pages/8-1-linear-momentum-and-force) and [Conservation of Momentum](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) in College Physics 2e by OpenStax, a free textbook.
- [Collision Lab](https://phet.colorado.edu/en/simulations/collision-lab) by PhET, where you can switch on an arrow for the momentum of each ball.
