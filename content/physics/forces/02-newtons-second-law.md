---
slug: newtons-second-law
title: Newton’s second law
objectives:
- Add up forces with their directions
- Work out an acceleration from net force and mass
- Say how hard to push to get the motion you want
concepts:
- net-force
- newtons-second-law
exercises:
- key: add-them-up
  concept: net-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Right is plus, left is minus. Add all three.
  - What’s left over is the net force.
  - Compare its direction with the motion.
  parts:
  - kind: number
    ask: What do they add up to, in newtons?
    right: 60
    reply: 30 + 50 − 20 = 60 N.
    slips:
    - t: 100
      note: That counts all of them as if they pulled the same way.
    - t: 50
      note: That’s the biggest one alone. The others count too.
    - t: -60
      note: Right size. Right is plus, left is minus.
  - kind: choice
    ask: What does it do right now?
    right:
    - It slows down
    wrong:
    - t: It speeds up
      note: For that, what’s left over has to point the way it moves.
    - t: It keeps its speed
      note: Something is left over, so its velocity has to change.
    reply: What’s left over points against its motion.
    inOrder:
    - It speeds up
    - It slows down
    - It keeps its speed
  prompt: 'A cart rolls to the left at 2 m/s. Three forces act on it: 30 N to the right, 50 N to the right and 20
    N to the left. Right is plus.'
  reference_answer: 30 + 50 − 20 = 60 N. What’s left over points against its motion.
  difficulty: 2
- key: add-them-up-2
  concept: net-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Right is plus, left is minus. Add all three.
  - What’s left over is the net force.
  - Compare its direction with the motion.
  parts:
  - kind: number
    ask: What do they add up to, in newtons?
    right: 0
    reply: 40 − 70 + 30 = 0 N.
    slips:
    - t: 140
      note: That counts all of them as if they pulled the same way.
    - t: -70
      note: That’s the biggest one alone. The others count too.
  - kind: choice
    ask: What does it do right now?
    right:
    - It keeps its speed
    wrong:
    - t: It speeds up
      note: For that, what’s left over has to point the way it moves.
    - t: It slows down
      note: For that, what’s left over has to point against its motion.
    reply: Nothing is left over, so nothing changes.
    inOrder:
    - It speeds up
    - It slows down
    - It keeps its speed
  prompt: 'A wagon rolls to the right at 3 m/s. Three forces act on it: 40 N to the right, 70 N to the left and
    30 N to the right. Right is plus.'
  reference_answer: 40 − 70 + 30 = 0 N. Nothing is left over, so nothing changes.
  difficulty: 2
  case_of: add-them-up
- key: add-them-up-3
  concept: net-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Right is plus, left is minus. Add all three.
  - What’s left over is the net force.
  - Compare its direction with the motion.
  parts:
  - kind: number
    ask: What do they add up to, in newtons?
    right: -50
    reply: −25 − 60 + 35 = −50 N.
    slips:
    - t: 120
      note: That counts all of them as if they pulled the same way.
    - t: -60
      note: That’s the biggest one alone. The others count too.
    - t: 50
      note: Right size. Right is plus, left is minus.
  - kind: choice
    ask: What does it do right now?
    right:
    - It speeds up
    wrong:
    - t: It slows down
      note: For that, what’s left over has to point against its motion.
    - t: It keeps its speed
      note: Something is left over, so its velocity has to change.
    reply: What’s left over points with its motion.
    inOrder:
    - It speeds up
    - It slows down
    - It keeps its speed
  prompt: 'A trolley rolls to the left at 1 m/s. Three forces act on it: 25 N to the left, 60 N to the left and
    35 N to the right. Right is plus.'
  reference_answer: −25 − 60 + 35 = −50 N. What’s left over points with its motion.
  difficulty: 2
  case_of: add-them-up
- key: when-nothing-is-left
  concept: net-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if the net force is 0, nobody is pulling.”'
  - Two kids pull one scarf with 20 N each, in opposite directions.
  - The net force is 0, and two are pulling. That breaks it.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: 0 left over means no change. It doesn’t mean no motion.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A train at a steady 30 m/s on a straight track
    wrong:
    - t: A heavy book that has been lying on a table all day
      note: Net force 0, and it does stand still. That fits.
    - t: A car that brakes
      note: Its net force isn’t 0, so the claim says nothing about it.
    reply: Its velocity doesn’t change, so the pull and everything against it cancel.
  prompt: '**Claim:** if the net force is 0, the thing stands still.'
  reference_answer: 'Net force 0 says that the velocity stays: at 0 m/s, or at 30 m/s.'
  difficulty: 2
- key: when-nothing-is-left-2
  concept: net-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if the net force is 0, nobody is pulling.”'
  - Two kids pull one scarf with 20 N each, in opposite directions.
  - The net force is 0, and two are pulling. That breaks it.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: The forces may be big. They only have to cancel.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A rope in a tug of war that nobody wins
    wrong:
    - t: A rock in empty space
      note: There, no forces act. That fits the claim.
    - t: A ball that rolls down a hill, faster and faster
      note: It isn’t standing still, so the claim says nothing about it.
    reply: Both teams pull with all they have, and the total is 0.
  prompt: '**Claim:** if something stands still for a while, no forces act on it.'
  reference_answer: Standing still tells you the total, not the single forces.
  difficulty: 2
  case_of: when-nothing-is-left
- key: when-nothing-is-left-3
  concept: net-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if the net force is 0, nobody is pulling.”'
  - Two kids pull one scarf with 20 N each, in opposite directions.
  - The net force is 0, and two are pulling. That breaks it.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: The direction has to fit as well.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - 3 N to the right and 3 N up
    wrong:
    - t: 3 N to the right and 3 N to the left
      note: These do cancel. That fits the claim.
    - t: 3 N to the right and 5 N to the left
      note: These aren’t the same size.
    reply: Together they pull up and to the right.
  prompt: '**Claim:** two forces of the same size cancel.'
  reference_answer: To cancel, two forces need the same size and opposite directions.
  difficulty: 2
  case_of: when-nothing-is-left
- key: net-first-then-share
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First the net force: with you, minus against you.'
  - Divide it by the mass.
  - That much velocity comes on top every second.
  parts:
  - kind: number
    ask: What is its acceleration, in m/s²?
    right: 5
    reply: (30 − 10) ÷ 4 = 5.
    slips:
    - t: 7.5
      note: That leaves out the floor. Take its 10 N off first.
    - t: 20
      note: That’s the net force. Share it out over the 4 kg.
    - t: 10
      note: The floor works against you, so take it off.
  - kind: number
    ask: How fast is it after 3 s, in m/s?
    right: 15
    reply: 3 × 5 = 15.
    slips:
    - t: 5
      note: That’s after one second. It goes on gaining for 3 s.
    - t: 22.5
      note: That’s how far it gets, in meters.
  prompt: A box of 4 kg stands still. You push it with 30 N, and the floor rubs back with 10 N.
  reference_answer: 30 − 10 = 20 N are left over. 20 ÷ 4 = 5 m/s², so after 3 s it moves at 15 m/s.
  difficulty: 2
- key: net-first-then-share-2
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First the net force: with you, minus against you.'
  - Divide it by the mass.
  - That much velocity comes on top every second.
  parts:
  - kind: number
    ask: What is its acceleration, in m/s²?
    right: 2
    reply: (90 − 50) ÷ 20 = 2.
    slips:
    - t: 4.5
      note: That leaves out the floor. Take its 50 N off first.
    - t: 40
      note: That’s the net force. Share it out over the 20 kg.
    - t: 7
      note: The floor works against you, so take it off.
  - kind: number
    ask: How fast is it after 4 s, in m/s?
    right: 8
    reply: 4 × 2 = 8.
    slips:
    - t: 2
      note: That’s after one second. It goes on gaining for 4 s.
    - t: 16
      note: That’s how far it gets, in meters.
  prompt: A crate of 20 kg stands still. You push it with 90 N, and the floor rubs back with 50 N.
  reference_answer: 90 − 50 = 40 N are left over. 40 ÷ 20 = 2 m/s², so after 4 s it moves at 8 m/s.
  difficulty: 2
  case_of: net-first-then-share
- key: net-first-then-share-3
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First the net force: with you, minus against you.'
  - Divide it by the mass.
  - That much velocity comes on top every second.
  parts:
  - kind: number
    ask: What is its acceleration, in m/s²?
    right: 3
    reply: (26 − 8) ÷ 6 = 3.
    slips:
    - t: 4.3333
      note: That leaves out the floor. Take its 8 N off first.
    - t: 18
      note: That’s the net force. Share it out over the 6 kg.
    - t: 5.6667
      note: The floor works against you, so take it off.
  - kind: number
    ask: How fast is it after 5 s, in m/s?
    right: 15
    reply: 5 × 3 = 15.
    slips:
    - t: 3
      note: That’s after one second. It goes on gaining for 5 s.
    - t: 37.5
      note: That’s how far it gets, in meters.
  prompt: A chest of 6 kg stands still. You push it with 26 N, and the floor rubs back with 8 N.
  reference_answer: 26 − 8 = 18 N are left over. 18 ÷ 6 = 3 m/s², so after 5 s it moves at 15 m/s.
  difficulty: 2
  case_of: net-first-then-share
- key: how-hard-to-push
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  solved:
  - Net force = mass × acceleration.
  - The push loses some of itself to the rubbing.
  - Push − rubbing = net force.
  parts:
  - kind: number
    ask: How big must the net force be, in N?
    right: 600
    reply: 200 kg × 3 m/s² = 600 N.
    slips:
    - t: 66.6667
      note: 'Multiply: more mass needs more force.'
    - t: 150
      note: That’s what holds it back.
  - kind: number
    ask: How hard must the engine push, in N?
    right: 750
    reply: '600 + 150: one part speeds it up, the other makes up for the rubbing.'
    slips:
    - t: 600
      note: Then only 450 N would be left over.
    - t: 450
      note: The engine has to make up for the rubbing, so it needs more.
  prompt: A snowmobile of 200 kg should gain 3 m/s every second. The snow holds it back with 150 N.
  reference_answer: 200 × 3 = 600 N have to be left over. So the push is 600 + 150 = 750 N.
  difficulty: 2
- key: how-hard-to-push-2
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  solved:
  - Net force = mass × acceleration.
  - The push loses some of itself to the rubbing.
  - Push − rubbing = net force.
  parts:
  - kind: number
    ask: How big must the net force be, in N?
    right: 200
    reply: 400 kg × 0.5 m/s² = 200 N.
    slips:
    - t: 800
      note: 'Multiply: more mass needs more force.'
    - t: 80
      note: That’s what holds it back.
  - kind: number
    ask: How hard must the engine push, in N?
    right: 280
    reply: '200 + 80: one part speeds it up, the other makes up for the rubbing.'
    slips:
    - t: 200
      note: Then only 120 N would be left over.
    - t: 120
      note: The engine has to make up for the rubbing, so it needs more.
  prompt: A boat of 400 kg should gain 0.5 m/s every second. The water holds it back with 80 N.
  reference_answer: 400 × 0.5 = 200 N have to be left over. So the push is 200 + 80 = 280 N.
  difficulty: 2
  case_of: how-hard-to-push
- key: how-hard-to-push-3
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  solved:
  - Net force = mass × acceleration.
  - The push loses some of itself to the rubbing.
  - Push − rubbing = net force.
  parts:
  - kind: number
    ask: How big must the net force be, in N?
    right: 100
    reply: 50 kg × 2 m/s² = 100 N.
    slips:
    - t: 25
      note: 'Multiply: more mass needs more force.'
    - t: 30
      note: That’s what holds it back.
  - kind: number
    ask: How hard must the engine push, in N?
    right: 130
    reply: '100 + 30: one part speeds it up, the other makes up for the rubbing.'
    slips:
    - t: 100
      note: Then only 70 N would be left over.
    - t: 70
      note: The engine has to make up for the rubbing, so it needs more.
  prompt: A robot of 50 kg should gain 2 m/s every second. The floor holds it back with 30 N.
  reference_answer: 50 × 2 = 100 N have to be left over. So the push is 100 + 30 = 130 N.
  difficulty: 2
  case_of: how-hard-to-push
- key: more-less-the-same
  concept: newtons-second-law
  kind: check
  dimension: application
  format: sort
  groups:
    More:
    - 30 N on 10 kg
    - 5 N on 1 kg
    The same:
    - 20 N on 10 kg
    - 8 N on 4 kg
    Less:
    - 10 N on 20 kg
    - 3 N on 3 kg
  replies:
  - piece: 5 N on 1 kg
    note: 'Half the force, but only 1 kg to move: 5 m/s².'
  - piece: 3 N on 3 kg
    note: '1 N for each kilogram: 1 m/s².'
  prompt: A net force of 10 N acts on 5 kg. Does each of these give more acceleration, less, or the same?
  reference_answer: 10 ÷ 5 = 2 m/s². Divide each pair the same way and compare.
  difficulty: 2
- key: more-less-the-same-2
  concept: newtons-second-law
  kind: check
  dimension: application
  format: sort
  groups:
    It doubles:
    - Twice the force, same mass
    - Same force, half the mass
    It halves:
    - Half the force, same mass
    - Same force, twice the mass
    It stays:
    - Twice the force, twice the mass
  replies:
  - piece: Same force, half the mass
    note: Only half as much to move, so each kilogram gets twice as much.
  - piece: Twice the force, twice the mass
    note: Each kilogram still gets the same share.
  prompt: You change the net force, the mass, or both. What happens to the acceleration?
  reference_answer: Acceleration is the force for each kilogram.
  difficulty: 2
  case_of: more-less-the-same
- key: more-less-the-same-3
  concept: newtons-second-law
  kind: check
  dimension: application
  format: sort
  groups:
    6 m/s:
    - 3 N, then 3 N
    - 6 N, then 0 N
    0 m/s:
    - 4 N, then −4 N
    - 0 N, then 0 N
  replies:
  - piece: 6 N, then 0 N
    note: It gains 6 m/s and then keeps them.
  - piece: 4 N, then −4 N
    note: 4 m/s gained, 4 m/s lost.
  prompt: A 1 kg cart starts from rest. Each entry is the net force in the first second, then in the next one. How
    fast is it in the end?
  reference_answer: 1 N on 1 kg changes the velocity by 1 m/s every second. Add the changes.
  difficulty: 2
  case_of: more-less-the-same
- key: who-pulls-where
  concept: net-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'ann = 40      # N, to the right'
  - 'bo = 30       # N, to the left'
  - net = ann + bo
  - 'print(net)    # 70'
  solved:
  - 'A smaller one: 5 N to the right, 2 N to the left. 3 N to the right should be left.'
  - A line that adds the sizes gives 7.
  - So check where the directions go into the code. For forces at a right angle, use the triangle.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Do the two push the same way? Which line thinks so?
    reply: Line 3 adds them up as if both pushed right.
  - kind: choice
    ask: What did line 3 lose?
    right:
    - The direction of Bo’s push
    wrong:
    - t: The mass of the crate
      note: For a net force you don’t need it.
    - t: The strength of Ann’s push
      note: It’s in there, all 40 N.
    reply: A force has a size and a direction. Both count.
  prompt: Ann pushes a crate to the right with 40 N, Bo pushes it to the left with 30 N. The crate shoots off as
    if they were a team.
  reference_answer: 'Right is plus, left is minus: 40 − 30 = 10 N.'
  difficulty: 2
- key: who-pulls-where-2
  concept: net-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'right = 6     # N'
  - 'up = 8        # N'
  - net = right + up
  - 'print(net)    # 14'
  solved:
  - 'A smaller one: 5 N to the right, 2 N to the left. 3 N to the right should be left.'
  - A line that adds the sizes gives 7.
  - So check where the directions go into the code. For forces at a right angle, use the triangle.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Draw 6 to the right, then 8 up. How long is the straight arrow?
    reply: Line 3 adds two forces that stand at a right angle.
  - kind: choice
    ask: When would 14 N be right?
    right:
    - If both ropes pulled the same way
    wrong:
    - t: If the raft were much lighter than it is
      note: The mass doesn’t change the forces.
    - t: If both ropes were longer
      note: A longer rope doesn’t pull harder.
    reply: You know this from diagonal moves. Forces are arrows, too.
  prompt: Seen from above, one rope pulls a raft to the right with 6 N, another one straight up the screen with
    8 N. The raft gets too much force.
  reference_answer: 'Arrows at a right angle: √(6² + 8²) = 10 N.'
  difficulty: 2
  case_of: who-pulls-where
- key: who-pulls-where-3
  concept: net-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'cable = 5000     # N, up'
  - 'earth = 5000     # N, down'
  - net = cable - earth
  - 'print(net)       # 0'
  solved:
  - 'A smaller one: 5 N to the right, 2 N to the left. 3 N to the right should be left.'
  - A line that adds the sizes gives 7.
  - So check where the directions go into the code. For forces at a right angle, use the triangle.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Its velocity stays the same, so nothing may be left over
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The lift is so slow that the difference is too small to see
      note: It would be 0 at 30 m/s as well.
    reply: The cable pulls harder only while the lift gets faster.
  prompt: 'A lift rises at a steady 3 m/s. A tester says: “It goes up, so the cable has to pull harder than the
    Earth.”'
  reference_answer: A steady 3 m/s means no change, and no change means a net force of 0.
  difficulty: 2
  case_of: who-pulls-where
- key: the-push-and-the-speed
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  code:
  - 'force, mass = 12, 4   # N, kg'
  - 'v = 0                 # m/s'
  - 'for second in range(3):'
  - '    v = force / mass'
  - print(v)
  solved:
  - 'A smaller one: 6 N on 3 kg is 2 m/s more in each second, so 4 m/s after two seconds.'
  - Write down v after each turn of the loop.
  - If it’s 2 and then 2 again, the gain isn’t being added.
  parts:
  - kind: number
    ask: What does it print?
    right: 3
    slips:
    - t: 9
      note: That’s what it should be. What does line 4 do with the old v?
    - t: 12
      note: Line 4 divides by the mass.
    reply: 12 ÷ 4 = 3, and line 4 writes that 3 again each time.
  - kind: choice
    ask: What will players see?
    right:
    - The box never gets faster than 3 m/s
    wrong:
    - t: The box gets faster every second you push it
      note: It should. The code forgets what it had.
    - t: The box doesn’t move at all
      note: It has 3 m/s from the first second on.
    reply: 'The force decides the change, so add it: v = v + force / mass. After 3 s it has 9 m/s.'
  prompt: You push a 4 kg box with a net force of 12 N for 3 s. Read the code before you run it.
  reference_answer: 12 N on 4 kg add 3 m/s every second. After 3 s that’s 9 m/s.
  difficulty: 2
- key: the-push-and-the-speed-2
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  code:
  - 'force = 20    # N'
  - 'mass = 80     # kg'
  - a = mass / force
  - print(a)
  solved:
  - 'A smaller one: 6 N on 3 kg is 2 m/s more in each second, so 4 m/s after two seconds.'
  - Write down v after each turn of the loop.
  - If it’s 2 and then 2 again, the gain isn’t being added.
  parts:
  - kind: number
    ask: What does it print?
    right: 4
    slips:
    - t: 0.25
      note: That’s the right acceleration. Which one does line 3 divide by which?
    - t: 1600
      note: Line 3 divides.
    reply: 80 ÷ 20 = 4. The right one is 20 ÷ 80 = 0.25 m/s².
  - kind: choice
    ask: How could units have warned you?
    right:
    - kg ÷ N isn’t m/s²
    wrong:
    - t: 80 kg is too much for a game
      note: Any mass is fine, if the formula is.
    - t: 20 N can never move 80 kg
      note: It can, by 0.25 m/s each second.
    reply: N ÷ kg is m/s². In this code heavy things fly and light ones hardly move.
  prompt: A push of 20 N acts on an 80 kg chest. Read the code before you run it.
  reference_answer: 'Acceleration is the force for each kilogram: 20 ÷ 80.'
  difficulty: 2
  case_of: the-push-and-the-speed
- key: the-push-and-the-speed-3
  concept: newtons-second-law
  kind: check
  dimension: application
  format: steps
  code:
  - 'push, rub = 50, 20   # N'
  - 'mass = 10            # kg'
  - a = push / mass
  - print(a)
  solved:
  - 'A smaller one: 6 N on 3 kg is 2 m/s more in each second, so 4 m/s after two seconds.'
  - Write down v after each turn of the loop.
  - If it’s 2 and then 2 again, the gain isn’t being added.
  parts:
  - kind: number
    ask: What does it print?
    right: 5
    slips:
    - t: 3
      note: That’s the right acceleration. Which name isn’t used in line 3?
    - t: 7
      note: The rubbing isn’t added either.
    reply: 50 ÷ 10 = 5. The right one is (50 − 20) ÷ 10 = 3.
  - kind: choice
    ask: On which floor would this code be right?
    right:
    - On one that doesn’t rub
    wrong:
    - t: On one that rubs twice as hard
      note: Then it would be even further off.
    - t: On any floor, with a light box
      note: The rubbing still has to come off first.
    reply: The law wants the net force, so everything that acts, added up.
  prompt: You push a 10 kg box with 50 N. The floor rubs back with 20 N. Read the code before you run it.
  reference_answer: Add all forces first, then divide by the mass.
  difficulty: 2
  case_of: the-push-and-the-speed
- key: total-recall-1
  concept: net-force
  kind: end_check
  stage: recall
  dimension: application
  prompt: Three friends pull a sled with 40 N, 30 N and 20 N. It glides at a steady 2 m/s. What do you know about
    the snow?
  reference_answer: 'Steady velocity, so nothing is left over: 40 + 30 + 20 = 90 N forward, 90 N back.'
  difficulty: 1
  format: choice
  options:
  - text: It holds back with 90 N
    correct: true
  - text: It holds back with less than 90 N
    note: Then the sled would get faster.
  - text: It doesn’t hold back, since the sled moves
    note: Then 90 N would be left over, and it would get faster.
- key: total-recall-2
  concept: net-force
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: -15
  tolerance: 0
  unit: N
  prompt: A cart is pulled 35 N to the right and 50 N to the left. Right is plus. What is the net force, in N?
  reference_answer: '35 − 50 = −15 N: 15 N to the left.'
  difficulty: 1
- key: total-apply-1
  concept: net-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 150
  tolerance: 0
  unit: N
  prompt: A boat moves at a steady 4 m/s. The water holds it back with 120 N, the wind with 30 N. How hard does
    its engine push, in N?
  reference_answer: 'Steady means that nothing is left over: 150 N.'
  difficulty: 2
- key: total-distinguish-1
  concept: net-force
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Zero:
    - A parachutist sinking at a steady 5 m/s
    - A lamp hanging still
    Not zero:
    - A bus pulling away
    - A bike in a bend at a steady 6 m/s
  replies:
  - piece: A bike in a bend at a steady 6 m/s
    note: Its direction changes, so its velocity does too.
  - piece: A parachutist sinking at a steady 5 m/s
    note: 'Steady and straight: the air pushes up as hard as the Earth pulls down.'
  prompt: Is the net force zero or not? Look at the velocity only.
  reference_answer: Zero exactly when the velocity stays the same, in size and direction.
  difficulty: 3
- key: total-transfer-1
  concept: net-force
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It stays at 20 cm
    correct: true
  - text: It sinks to 0 cm
    note: For that, more has to leave than comes in.
  - text: It rises, because two taps beat one drain
    note: Count the liters, not the openings.
  prompt: Two taps fill a tub with 8 and 5 liters a minute. The drain takes 13 liters a minute away. The water stands
    20 cm high. What happens to it?
  reference_answer: '8 + 5 − 13 = 0: nothing is left over, so the level stays where it is. A net force of 0 works
    the same way on a velocity.'
  difficulty: 3
- key: law-recall-1
  concept: newtons-second-law
  kind: end_check
  stage: recall
  dimension: application
  prompt: Two toy cars get the same net force of 6 N. One has 2 kg, the other 3 kg. Sort the numbers.
  reference_answer: 'Net force ÷ mass: 6 ÷ 2 = 3 m/s² and 6 ÷ 3 = 2 m/s².'
  difficulty: 1
  format: sort
  groups:
    The 2 kg car:
    - gains 3 m/s each second
    - 6 m/s after 2 s, from rest
    The 3 kg car:
    - gains 2 m/s each second
    - 4 m/s after 2 s, from rest
- key: law-recall-2
  concept: newtons-second-law
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 4
  tolerance: 0
  unit: m/s²
  prompt: A net force of 40 N acts on 10 kg. What is the acceleration, in m/s²?
  reference_answer: 40 ÷ 10 = 4.
  difficulty: 1
- key: law-apply-1
  concept: newtons-second-law
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4800
  tolerance: 0
  unit: N
  prompt: A 1200 kg car brakes from 20 m/s to 0 in 5 s. How big is the net force on it, in N? Give the size only.
  reference_answer: 20 ÷ 5 = 4 m/s², and 1200 × 4 = 4800 N.
  difficulty: 2
- key: law-distinguish-1
  concept: newtons-second-law
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Stays the same:
    - The acceleration
    - The mass
    Keeps changing:
    - The velocity
    - The position
  replies:
  - piece: The acceleration
    note: Same force, same mass, so the same change every second.
  prompt: What does a steady net force do to each of these?
  reference_answer: It sets the acceleration. The velocity keeps changing as long as the force lasts.
  difficulty: 3
- key: law-transfer-1
  concept: newtons-second-law
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 75
  tolerance: 0
  unit: kg
  prompt: Nothing can be weighed on a scale in a space station. A spring chair pulls an astronaut with 150 N and
    measures 2 m/s². What is the astronaut’s mass, in kg?
  reference_answer: 'Mass = force ÷ acceleration: 150 ÷ 2 = 75 kg.'
  difficulty: 3
- key: law-connect-1
  concept: newtons-second-law
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'push, rub = 60, 20   # N'
  - 'mass = 8             # kg'
  - a = (push + rub) / mass
  - print(a)
  wrong: 2
  fix: a = (push - rub) / mass
  decoys:
  - a = push / mass
  - a = (push - rub) * mass
  replies:
  - piece: a = push / mass
    note: 'That leaves the floor out: 7.5 m/s².'
  prompt: You push an 8 kg box with 60 N, the floor rubs back with 20 N. The acceleration should be 5 m/s². Fix
    the wrong line.
  reference_answer: 'The floor works against the push: (60 − 20) ÷ 8 = 5.'
  difficulty: 3
---

## What’s left over {#total}
<!-- locator: Idea 1 -->
<!-- concept: net-force -->
<!-- short -->

A crate slides across a rough floor at a steady 3 m/s. Forces are measured in **newtons**, N. Holding an apple takes about 1 N.

<!-- figure: 1 -->

### Three ropes, one crate
A crate on smooth ice, seen from above. One square is 1 N.

<!-- figure: 2 -->

### Steady means nothing left over
Back to the crate at 3 m/s.

<!-- figure: 3 -->

<!-- task: add-them-up -->

<!-- task: when-nothing-is-left -->

## How much does it change? {#law}
<!-- locator: Idea 2 -->
<!-- concept: newtons-second-law -->
<!-- short -->

### Push it and watch
This graph shows the **velocity** of a 2 kg box on ice. Every newton gives every kilogram 1 m/s more, each second.

<!-- figure: 1 -->

### A push isn’t a speed
12 N act on a 4 kg box.

<!-- figure: 2 -->

<!-- task: net-first-then-share -->

<!-- task: how-hard-to-push -->

<!-- task: more-less-the-same -->

### The rocket that gets lighter
Its engine pushes with the same 600 N all the time, and nothing else acts on it.

<!-- figure: 3 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: newtons-second-law -->
<!-- short -->

<!-- task: who-pulls-where -->

<!-- task: the-push-and-the-speed -->

### Tell a friend
Add all the forces on a thing, with their directions. What’s left over, divided by the mass, is the acceleration. Nothing left over: nothing changes.

Next puzzle: a truck bumps into a bicycle. Which one gets pushed harder?

## Adding up forces {#full-total}
<!-- locator: Full text -->

Usually several forces act on a thing at once. Only what’s left over changes its velocity. To find it:

1. Pick one thing.
2. Collect every force that acts on it.
3. Add them with their directions. On a line, one way is plus and the other minus. At a right angle, use the triangle.

The result is the **net force**. If it’s 0, the velocity stays as it is. That may be 0 m/s, and it may just as well be 30 m/s.

A crate you push at a steady 3 m/s is such a case. You push with 20 N, the floor rubs back with 20 N, and nothing is left over. If you pushed harder than the floor rubs, the crate would get faster and faster.

## Newton’s second law {#full-law}
<!-- locator: Full text -->

**Acceleration = net force ÷ mass.** Turned around: net force = mass × acceleration.

Forces are measured in newtons. One newton is the net force that gives 1 kg an acceleration of 1 m/s². So the unit N is short for kg × m/s².

A 4 kg box gets a push of 30 N, and the floor rubs back with 10 N. 20 N are left over, and 20 ÷ 4 = 5 m/s². After 3 s it moves at 15 m/s.

Two things follow:

- Twice the net force, twice the acceleration.
- Twice the mass, half the acceleration.

Note what the law doesn’t say. It doesn’t say that a force makes a speed. It says how quickly the velocity changes, for as long as the force lasts.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Use the forces and the mass of this very moment. A rocket burns its fuel, so the same engine gives more and more acceleration. In a game you work the acceleration out again in every frame.

Close to the speed of light the simple form fails, and things get harder and harder to speed up. At 1000 km/h you’d never notice.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Newton’s Second Law of Motion: Concept of a System](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system) in College Physics 2e by OpenStax, a free textbook.
- [Forces and Motion: Basics](https://phet.colorado.edu/en/simulations/forces-and-motion-basics) by PhET, with a tug of war and a crate to push.
