---
slug: work-along-the-force
title: 'Work: a force over a distance'
objectives:
- Work out how much energy a force gives or takes
- Say when a force does no work at all
- Get the speed of a thing from the work done on it
concepts:
- work
exercises:
- key: from-push-to-speed
  concept: work
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 4 N on a 2 kg toy for 4 m.'
  - 4 × 4 = 16 J of work, and all of it becomes motion.
  - '½ × 2 × speed × speed = 16, so speed × speed = 16: 4 m/s.'
  parts:
  - kind: number
    ask: How much work do you do, in J?
    right: 200
    reply: 25 N × 8 m = 200.
    slips:
    - t: 3.125
      note: More meters mean more work, so multiply.
    - t: 33
      note: Newtons and meters can’t be added. Multiply them.
    - t: 32
      note: That’s the mass. Work needs the force.
  - kind: number
    ask: How fast is it then, in m/s?
    right: 10
    reply: ½ × 4 × 10 × 10 = 200.
    slips:
    - t: 100
      note: That’s speed × speed. Which number times itself gives that?
    - t: 50
      note: ½ × mass × speed × speed has to give the work.
  prompt: A crate (4 kg) stands still on smooth ice. You push it with a steady 25 N for 8 m, the way it goes. No
    friction.
  reference_answer: 25 × 8 = 200 J of work, and all of it turns into kinetic energy. speed × speed = 2 × 200 ÷ 4
    = 100, so 10 m/s.
  difficulty: 2
- key: from-push-to-speed-2
  concept: work
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 4 N on a 2 kg toy for 4 m.'
  - 4 × 4 = 16 J of work, and all of it becomes motion.
  - '½ × 2 × speed × speed = 16, so speed × speed = 16: 4 m/s.'
  parts:
  - kind: number
    ask: How much work do you do, in J?
    right: 180
    reply: 30 N × 6 m = 180.
    slips:
    - t: 5
      note: More meters mean more work, so multiply.
    - t: 36
      note: Newtons and meters can’t be added. Multiply them.
    - t: 60
      note: That’s the mass. Work needs the force.
  - kind: number
    ask: How fast is it then, in m/s?
    right: 6
    reply: ½ × 10 × 6 × 6 = 180.
    slips:
    - t: 36
      note: That’s speed × speed. Which number times itself gives that?
    - t: 18
      note: ½ × mass × speed × speed has to give the work.
  prompt: A sled (10 kg) stands still on smooth ice. You push it with a steady 30 N for 6 m, the way it goes. No
    friction.
  reference_answer: 30 × 6 = 180 J of work, and all of it turns into kinetic energy. speed × speed = 2 × 180 ÷ 10
    = 36, so 6 m/s.
  difficulty: 2
  case_of: from-push-to-speed
- key: from-push-to-speed-3
  concept: work
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 4 N on a 2 kg toy for 4 m.'
  - 4 × 4 = 16 J of work, and all of it becomes motion.
  - '½ × 2 × speed × speed = 16, so speed × speed = 16: 4 m/s.'
  parts:
  - kind: number
    ask: How much work do you do, in J?
    right: 250
    reply: 50 N × 5 m = 250.
    slips:
    - t: 10
      note: More meters mean more work, so multiply.
    - t: 55
      note: Newtons and meters can’t be added. Multiply them.
    - t: 100
      note: That’s the mass. Work needs the force.
  - kind: number
    ask: How fast is it then, in m/s?
    right: 5
    reply: ½ × 20 × 5 × 5 = 250.
    slips:
    - t: 25
      note: That’s speed × speed. Which number times itself gives that?
    - t: 12.5
      note: ½ × mass × speed × speed has to give the work.
  prompt: A curling stone (20 kg) stands still on smooth ice. You push it with a steady 50 N for 5 m, the way it
    goes. No friction.
  reference_answer: 50 × 5 = 250 J of work, and all of it turns into kinetic energy. speed × speed = 2 × 250 ÷ 20
    = 25, so 5 m/s.
  difficulty: 2
  case_of: from-push-to-speed
- key: gives-takes-or-neither
  concept: work
  kind: check
  dimension: application
  format: sort
  groups:
    Gives:
    - Your push on a cart that gets faster
    - Gravity on a diver going down
    Takes:
    - Sand under a sliding crate
    - Gravity on a ball going up
    Neither:
    - Gravity on a cart on level rails
  replies:
  - piece: Gravity on a cart on level rails
    note: It pulls down, and the cart doesn’t go down.
  - piece: Gravity on a ball going up
    note: 'The ball goes up, gravity pulls down: against the way.'
  prompt: What does each force do to the kinetic energy?
  reference_answer: 'Along the way: gives. Against it: takes. At a right angle: neither.'
  difficulty: 2
- key: gives-takes-or-neither-2
  concept: work
  kind: check
  dimension: application
  format: sort
  groups:
    Plus:
    - The cable, on the lift going up
    - The floor, on a rider going up
    Minus:
    - The cable, on the lift going down
    Zero:
    - The cable, on the lift standing still
  replies:
  - piece: The cable, on the lift going down
    note: It pulls up while the lift goes down.
  - piece: The floor, on a rider going up
    note: It pushes up, and the rider goes up.
  prompt: A lift carries people. Which work does each force do?
  reference_answer: 'Ask two things: which way does the force point, and which way does it go?'
  difficulty: 2
  case_of: gives-takes-or-neither
- key: gives-takes-or-neither-3
  concept: work
  kind: check
  dimension: application
  format: sort
  groups:
    Makes it faster:
    - A bat on the ball it hits away
    Makes it slower:
    - A glove on the ball it catches
    - Air on a bike rolling along
    Neither:
    - A string on a ball in a level circle
    - The Earth on a satellite in a round orbit
  replies:
  - piece: A string on a ball in a level circle
    note: It pulls inward, across the way. It only turns the ball.
  - piece: The Earth on a satellite in a round orbit
    note: On a circle, gravity points across the way all the time.
  prompt: What does each force do to the speed?
  reference_answer: Across the way, a force can only turn a thing. It gives no energy and takes none.
  difficulty: 2
  case_of: gives-takes-or-neither
- key: rope-and-rubbing
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a leash pulls 5 N forward and 3 N up, for 2 m. Friction is 2 N.'
  - 'The leash: 5 × 2 = 10 J. The 3 N up do nothing, because nothing moves up.'
  - 'Friction: −2 × 2 = −4 J. So 6 J are gained.'
  parts:
  - kind: number
    ask: How much work does the rope do, in J?
    right: 150
    reply: 30 × 5 = 150. The part up does nothing here.
    slips:
    - t: 350
      note: The part that points up has no meters to go.
    - t: 250
      note: That’s the whole pull. Only its part along the way counts.
    - t: 200
      note: That’s the part that points up. Which part goes along?
  - kind: number
    ask: And friction, in J? Minus if it takes energy.
    right: -100
    reply: −20 × 5 = −100.
    slips:
    - t: 100
      note: Right size. Does it point along the way, or against it?
    - t: 0
      note: It rubs for all of the 5 m.
  - kind: number
    ask: How much kinetic energy is gained, in J?
    right: 50
    reply: 150 − 100 = 50.
    slips:
    - t: 150
      note: Friction has taken a part of that.
    - t: 250
      note: Friction takes, so it makes the result smaller.
  prompt: A rope pulls a sled over level ground for 5 m, to the right. The pull is 30 N to the right and 40 N up.
    Friction is 20 N to the left.
  reference_answer: 'Rope: 30 × 5 = 150 J. Friction: −100 J. Together 50 J, and that’s what the kinetic energy grows
    by.'
  difficulty: 2
- key: rope-and-rubbing-2
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a leash pulls 5 N forward and 3 N up, for 2 m. Friction is 2 N.'
  - 'The leash: 5 × 2 = 10 J. The 3 N up do nothing, because nothing moves up.'
  - 'Friction: −2 × 2 = −4 J. So 6 J are gained.'
  parts:
  - kind: number
    ask: How much work does the rope do, in J?
    right: 240
    reply: 60 × 4 = 240. The part up does nothing here.
    slips:
    - t: 560
      note: The part that points up has no meters to go.
    - t: 400
      note: That’s the whole pull. Only its part along the way counts.
    - t: 320
      note: That’s the part that points up. Which part goes along?
  - kind: number
    ask: And friction, in J? Minus if it takes energy.
    right: -180
    reply: −45 × 4 = −180.
    slips:
    - t: 180
      note: Right size. Does it point along the way, or against it?
    - t: 0
      note: It rubs for all of the 4 m.
  - kind: number
    ask: How much kinetic energy is gained, in J?
    right: 60
    reply: 240 − 180 = 60.
    slips:
    - t: 240
      note: Friction has taken a part of that.
    - t: 420
      note: Friction takes, so it makes the result smaller.
  prompt: A rope pulls a cart over level ground for 4 m, to the right. The pull is 60 N to the right and 80 N up.
    Friction is 45 N to the left.
  reference_answer: 'Rope: 60 × 4 = 240 J. Friction: −180 J. Together 60 J, and that’s what the kinetic energy grows
    by.'
  difficulty: 2
  case_of: rope-and-rubbing
- key: rope-and-rubbing-3
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a leash pulls 5 N forward and 3 N up, for 2 m. Friction is 2 N.'
  - 'The leash: 5 × 2 = 10 J. The 3 N up do nothing, because nothing moves up.'
  - 'Friction: −2 × 2 = −4 J. So 6 J are gained.'
  parts:
  - kind: number
    ask: How much work does the rope do, in J?
    right: 120
    reply: 12 × 10 = 120. The part up does nothing here.
    slips:
    - t: 170
      note: The part that points up has no meters to go.
    - t: 130
      note: That’s the whole pull. Only its part along the way counts.
    - t: 50
      note: That’s the part that points up. Which part goes along?
  - kind: number
    ask: And friction, in J? Minus if it takes energy.
    right: -70
    reply: −7 × 10 = −70.
    slips:
    - t: 70
      note: Right size. Does it point along the way, or against it?
    - t: 0
      note: It rubs for all of the 10 m.
  - kind: number
    ask: How much kinetic energy is gained, in J?
    right: 50
    reply: 120 − 70 = 50.
    slips:
    - t: 120
      note: Friction has taken a part of that.
    - t: 190
      note: Friction takes, so it makes the result smaller.
  prompt: A rope pulls a suitcase over level ground for 10 m, to the right. The pull is 12 N to the right and 5
    N up. Friction is 7 N to the left.
  reference_answer: 'Rope: 12 × 10 = 120 J. Friction: −70 J. Together 50 J, and that’s what the kinetic energy grows
    by.'
  difficulty: 2
  case_of: rope-and-rubbing
- key: less-force-more-way
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 5 kg bag has to get 1 m higher.'
  - 'Straight up: 50 N × 1 m = 50 J.'
  - On a ramp of 5 m it’s still 50 J, so 50 ÷ 5 = 10 N.
  parts:
  - kind: number
    ask: How much work does it take to get it up there, in J?
    right: 600
    reply: 300 N × 2 m = 600.
    slips:
    - t: 1800
      note: You don’t lift it by the length of the ramp.
    - t: 60
      note: That’s the mass. Gravity pulls on it with 10 N per kilogram.
  - kind: number
    ask: How hard do you have to push along the ramp, in N?
    right: 100
    reply: 600 J ÷ 6 m = 100.
    slips:
    - t: 300
      note: That’s for lifting it straight up. The ramp gives you more meters.
    - t: 3600
      note: More meters make it easier, so divide.
  prompt: A fridge (30 kg) has to get 2 m higher. You push it slowly up a smooth ramp that is 6 m long. Take g =
    10 m/s², no friction.
  reference_answer: 'Straight up it takes 300 N × 2 m = 600 J. The ramp takes the same 600 J, spread over 6 m: 100
    N.'
  difficulty: 2
- key: less-force-more-way-2
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 5 kg bag has to get 1 m higher.'
  - 'Straight up: 50 N × 1 m = 50 J.'
  - On a ramp of 5 m it’s still 50 J, so 50 ÷ 5 = 10 N.
  parts:
  - kind: number
    ask: How much work does it take to get it up there, in J?
    right: 600
    reply: 400 N × 1.5 m = 600.
    slips:
    - t: 2000
      note: You don’t lift it by the length of the ramp.
    - t: 60
      note: That’s the mass. Gravity pulls on it with 10 N per kilogram.
  - kind: number
    ask: How hard do you have to push along the ramp, in N?
    right: 120
    reply: 600 J ÷ 5 m = 120.
    slips:
    - t: 400
      note: That’s for lifting it straight up. The ramp gives you more meters.
    - t: 3000
      note: More meters make it easier, so divide.
  prompt: A barrel (40 kg) has to get 1.5 m higher. You push it slowly up a smooth ramp that is 5 m long. Take g
    = 10 m/s², no friction.
  reference_answer: 'Straight up it takes 400 N × 1.5 m = 600 J. The ramp takes the same 600 J, spread over 5 m:
    120 N.'
  difficulty: 2
  case_of: less-force-more-way
- key: less-force-more-way-3
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 5 kg bag has to get 1 m higher.'
  - 'Straight up: 50 N × 1 m = 50 J.'
  - On a ramp of 5 m it’s still 50 J, so 50 ÷ 5 = 10 N.
  parts:
  - kind: number
    ask: How much work does it take to get it up there, in J?
    right: 2000
    reply: 2000 N × 1 m = 2000.
    slips:
    - t: 16000
      note: You don’t lift it by the length of the ramp.
    - t: 200
      note: That’s the mass. Gravity pulls on it with 10 N per kilogram.
  - kind: number
    ask: How hard do you have to push along the ramp, in N?
    right: 250
    reply: 2000 J ÷ 8 m = 250.
    slips:
    - t: 2000
      note: That’s for lifting it straight up. The ramp gives you more meters.
    - t: 16000
      note: More meters make it easier, so divide.
  prompt: A piano (200 kg) has to get 1 m higher. You push it slowly up a smooth ramp that is 8 m long. Take g =
    10 m/s², no friction.
  reference_answer: 'Straight up it takes 2000 N × 1 m = 2000 J. The ramp takes the same 2000 J, spread over 8 m:
    250 N.'
  difficulty: 2
  case_of: less-force-more-way
- key: true-for-work
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if you get tired, you have done work on the box.”'
  - 'Hold a box still for an hour: you get tired, but it moves 0 m. So the work on it is 0 J.'
  - 'Always ask both: how big is the force, and how many meters go along it?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Without a meter, there’s no work.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which push breaks it?
    right:
    - 500 N against a wall that stays put
    wrong:
    - t: 500 N on a car that rolls 10 m
      note: That’s 5000 J. Here the claim fits.
    - t: 5 N on a toy, for 1 m
      note: A small force, and little work. That doesn’t break it.
    reply: 500 × 0 = 0 J, however tired you get.
  prompt: '**Claim:** if you push with a big force, you do a lot of work.'
  reference_answer: 'Work needs both: a force, and a way along it.'
  difficulty: 2
- key: true-for-work-2
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if you get tired, you have done work on the box.”'
  - 'Hold a box still for an hour: you get tired, but it moves 0 m. So the work on it is 0 J.'
  - 'Always ask both: how big is the force, and how many meters go along it?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: It can only turn it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - It does no work, so the energy stays
    wrong:
    - t: Such a force is always too weak
      note: It can be huge, as in a fast, tight circle.
    - t: Nothing ever moves at a right angle to a force
      note: A satellite does it all the time.
    reply: 'No meter goes along the force: 0 J, so the speed stays.'
  prompt: '**Claim:** a force at a right angle to the motion can’t make a thing faster.'
  reference_answer: No work means no change in kinetic energy. The direction may change, the speed doesn’t.
  difficulty: 2
  case_of: true-for-work
- key: true-for-work-3
  concept: work
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if you get tired, you have done work on the box.”'
  - 'Hold a box still for an hour: you get tired, but it moves 0 m. So the work on it is 0 J.'
  - 'Always ask both: how big is the force, and how many meters go along it?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It saves force, not work.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers break it?
    right:
    - 300 N × 2 m and 100 N × 6 m
    wrong:
    - t: 300 N up the ladder and 100 N up the ramp
      note: Those are forces. Work needs the meters as well.
    - t: 2 m up the ladder and 6 m along the ramp
      note: Those are only the meters. Work needs the forces as well.
    reply: Both are 600 J.
  prompt: '**Claim:** a ramp without friction saves you work.'
  reference_answer: You push less hard, but for more meters. The work is the same.
  difficulty: 2
  case_of: true-for-work
- key: work-code
  concept: work
  kind: check
  dimension: application
  format: steps
  code:
  - 'push, rub = 50, 20   # N'
  - 'way = 10             # m'
  - gain = push * way + rub * way
  - print(gain)
  solved:
  - 'A smaller one: you push 5 N for 2 m, and the floor rubs with 1 N.'
  - 'By hand: 10 J in, 2 J out, so 8 J are left.'
  - If the code says 12, it has added what friction takes.
  parts:
  - kind: number
    ask: What does it print?
    right: 700
    slips:
    - t: 300
      note: That’s the real gain. Look at the sign in line 3.
    - t: 500
      note: That’s only the push. Line 3 has a second part.
    reply: 500 + 200 = 700. The real gain is 500 − 200 = 300 J.
  - kind: choice
    ask: What will players see?
    right:
    - On rough ground, crates get faster
    wrong:
    - t: On rough ground, crates stop too soon
      note: That would need too much taken away. This code gives.
    - t: On smooth ice, crates get too fast
      note: Without friction, rub is 0, and the sum is right.
    reply: Friction points against the way, so its work is minus.
  prompt: You push a crate with 50 N for 10 m, and the floor rubs back with 20 N. Read the code before you run it.
  reference_answer: Your push gives 500 J, friction takes 200 J, and 300 J are left.
  difficulty: 2
- key: work-code-2
  concept: work
  kind: check
  dimension: application
  format: steps
  code:
  - 'force = 100   # N, up'
  - seconds = 60
  - 'up = 0        # m'
  - work = force * seconds
  - print(work)
  solved:
  - 'A smaller one: you push 5 N for 2 m, and the floor rubs with 1 N.'
  - 'By hand: 10 J in, 2 J out, so 8 J are left.'
  - If the code says 12, it has added what friction takes.
  parts:
  - kind: number
    ask: What does it print?
    right: 6000
    slips:
    - t: 0
      note: That’s the real work. Is “up” used in line 4?
    - t: 600
      note: '100 N for 60 s: multiply.'
    reply: 100 × 60 = 6000. The real work is 100 N × 0 m = 0 J.
  - kind: choice
    ask: When does the box really gain energy?
    right:
    - When the robot lifts it higher
    wrong:
    - t: When the robot holds it longer
      note: Without a meter there’s no work.
    - t: When the robot grips it harder
      note: More force, but still no meter.
    reply: Work asks for meters, not for seconds.
  prompt: A robot holds a 10 kg box still for 60 s. Read the code before you run it.
  reference_answer: The box doesn’t move, so the work on it is 0. The robot’s motors may get warm, but the box gains
    nothing.
  difficulty: 2
  case_of: work-code
- key: work-code-3
  concept: work
  kind: check
  dimension: application
  format: steps
  code:
  - 'pull = 9    # N, to the center'
  - 'along = 0   # m toward the center'
  - work = pull * along
  - print(work)
  solved:
  - 'A smaller one: you push 5 N for 2 m, and the floor rubs with 1 N.'
  - 'By hand: 10 J in, 2 J out, so 8 J are left.'
  - If the code says 12, it has added what friction takes.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 9
      note: 9 times 0.
    reply: 9 × 0 = 0.
  - kind: choice
    ask: 'A tester says: “The string pulls all the time, so the ball must get faster and faster.” What do you answer?'
    right:
    - It pulls across the way, not along it
    wrong:
    - t: You’re right, the work should be above 0
      note: Then the ball would have to come closer to the center.
    - t: You’re wrong, 9 N are too weak for that
      note: Any force along the way would do it, even a small one.
    reply: The string only turns the ball. Its energy stays, and so does its speed.
  prompt: A ball circles on a string at a steady speed. Read the code before you run it.
  reference_answer: 'No meter along the pull: no work, no extra energy, the same speed.'
  difficulty: 2
  case_of: work-code
- key: work-recall-a
  concept: work
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'You carry a 10 N bag 20 m along a level hall. A friend says: “That’s 200 J of work on the bag!”'
  reference_answer: Only the meters along the force count, and the bag gets no higher.
  difficulty: 1
  format: blanks
  text: Your hand holds the bag {{up}}, but the bag moves {{sideways}}. Along your force it goes {{0 m}}, so the
    work on it is {{0 J}}.
  decoys:
  - 20 m
  - 200 J
- key: work-recall-b
  concept: work
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 300
  tolerance: 0
  unit: J
  prompt: You push a shopping cart 15 m with 20 N, straight ahead. How much work do you do, in J?
  reference_answer: 20 × 15 = 300 J.
  difficulty: 1
- key: work-recall-c
  concept: work
  kind: end_check
  stage: recall
  dimension: application
  prompt: A cart rolls 10 m along level rails. Its motor pushes with 300 N, and the air holds back with 300 N.
  reference_answer: What the motor gives, the air takes. The rails push at a right angle to the way.
  difficulty: 1
  format: blanks
  text: The motor does {{3000 J}} of work, the air does {{−3000 J}}, and the rails do {{0 J}}. So the cart {{keeps
    its speed}}.
  decoys:
  - gets faster
  - 600 J
- key: work-apply-a
  concept: work
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: m/s
  prompt: A bow pushes an arrow of 0.04 kg with 100 N on average, over 0.5 m. How fast does the arrow leave, in
    m/s?
  reference_answer: 100 × 0.5 = 50 J. speed × speed = 2 × 50 ÷ 0.04 = 2500, so 50 m/s.
  difficulty: 2
- key: work-apply-b
  concept: work
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: m
  prompt: A bike and its rider have 2000 J of kinetic energy. The brakes hold back with 400 N. How many meters does
    it take to stop?
  reference_answer: 'The brakes have to take 2000 J: 2000 ÷ 400 = 5 m.'
  difficulty: 2
- key: work-distinguish-a
  concept: work
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Force:
    - It’s counted in newtons
    - It can be there while nothing moves
    Work:
    - It’s counted in joules
    - It’s zero if nothing moves
  replies:
  - piece: It can be there while nothing moves
    note: You can lean on a wall with all your might. Nothing moves, and no energy flows.
  prompt: Is this about a force, or about work?
  reference_answer: A force is a push or a pull. Work is the energy it moves along a distance.
  difficulty: 3
- key: work-transfer-a
  concept: work
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 6
  tolerance: 0
  unit: m
  prompt: With a set of pulleys you can lift a bucket with half the force. The bucket must go up 3 m. How many meters
    of rope do you have to pull, if nothing rubs?
  reference_answer: 'The work stays the same. Half the force needs twice the way: 6 m.'
  difficulty: 3
- key: work-connect-a
  concept: work
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - ahead, up, way = 12, 5, 10
  - pull = (ahead**2 + up**2)**0.5
  - work = pull * way
  - print(work)
  wrong: 2
  fix: work = ahead * way
  decoys:
  - work = up * way
  - work = (ahead + up) * way
  replies:
  - piece: work = up * way
    note: The sled doesn’t go up, so that part does nothing.
  - piece: work = (ahead + up) * way
    note: The 5 N up do no work on level snow.
  prompt: A dog pulls a sled 10 m along level snow, with 12 N forward and 5 N up. It should do 120 J of work. Fix
    the wrong line.
  reference_answer: 'Only the part along the way counts: 12 × 10 = 120 J.'
  difficulty: 3
---

## Energy on the move {#work}
<!-- locator: Idea 1 -->
<!-- concept: work -->
<!-- short -->

A skater got energy by climbing, a cart by being pushed. Every time, a force was at work. Let’s count what it gives.

<!-- figure: 1 -->

### Force and way
Two arrows: how hard you push, and where the crate goes.

<!-- figure: 2 -->

### Tired arms, same box
Back to the box that somebody holds.

<!-- figure: 3 -->

<!-- task: from-push-to-speed -->

<!-- task: gives-takes-or-neither -->

<!-- task: rope-and-rubbing -->

## Only along the force {#along}
<!-- locator: Idea 2 -->
<!-- concept: work -->
<!-- short -->

### Down the hall with a bag

<!-- figure: 4 -->

<!-- task: less-force-more-way -->

<!-- task: true-for-work -->

### When the force changes

<!-- figure: 5 -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: work -->
<!-- short -->

<!-- task: work-code -->

### Tell a friend
Energy comes from a force over a distance: work = force × meters along the force. Nothing moves, no work. Along the way the force gives, against it the force takes.

Next puzzle: one skater runs up the steps, another one strolls. Both do the same work. So what does the runner have more of?

## Work moves energy {#full-work}
<!-- locator: Full text -->

Where does a thing get its energy from? A force gives it, over a distance:

**work = force × distance along the force**

Newtons times meters are joules. Push a crate with 25 N for 8 m, and you do 200 J of work. On smooth ice, all of that turns into kinetic energy. Lift a box of 100 N by 1 m, slowly, and your 100 J end up as potential energy.

Add up the work of all the forces on a thing, and you know how much its kinetic energy changes.

## Along, against, across {#full-along}
<!-- locator: Full text -->

- **Along the way**, a force gives energy. The work is plus.
- **Against the way**, it takes energy. The work is minus. Brakes, sand and sliding friction do that.
- **Across the way**, it does nothing. The work is 0. Gravity does no work on a cart on level rails, and the string does none on a ball in a level circle.

If a force points at a slant, split it, as you did with slanted moves. Only the part along the way counts.

## Holding is not work {#full-holding}
<!-- locator: Full text -->

Hold a heavy box still, and it gains nothing: 0 m, so 0 J. Your arms get tired all the same. The fibers in your muscles keep pulling and letting go, and that burns energy from your food. But it turns into heat in your arms. A table can hold the same box for years and needs no food.

## A ramp saves force, not work {#full-ramp}
<!-- locator: Full text -->

To get a 30 kg fridge 2 m up, you need 300 N × 2 m = 600 J. Along a smooth ramp of 6 m it’s 100 N × 6 m, and that’s 600 J again. A third of the force, for three times the way. Pulleys and gears work like this, too.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Force × distance needs a force that stays the same. A spring pulls harder the more you stretch it. From 0 to 100 N it pulls with 50 N on average, so over 0.2 m it stores 10 J, not 20. For any other force that changes, cut the way into short pieces and add up the work of each one.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Work: The Scientific Definition](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition) in College Physics 2e by OpenStax, a free textbook.
