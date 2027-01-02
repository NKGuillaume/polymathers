---
slug: newtons-third-law
title: Newton’s third law
objectives:
- Name the partner of any push or pull
- Explain why equal pushes have unequal results
- Count only the forces that act on one thing
concepts:
- action-reaction
exercises:
- key: find-the-partner
  concept: action-reaction
  kind: check
  dimension: application
  format: link
  items:
  - Your foot pushes the floor back
  - The floor pushes your foot forward
  - The Earth pulls you down
  - You pull the Earth up
  - The chair pushes you up
  - You push the chair down
  links:
  - - Your foot pushes the floor back
    - The floor pushes your foot forward
  - - The Earth pulls you down
    - You pull the Earth up
  - - The chair pushes you up
    - You push the chair down
  replies:
  - piece: The Earth pulls you down
    to: The chair pushes you up
    note: These two both act on you, so they can’t be a pair.
  - piece: The Earth pulls you down
    to: You pull the Earth up
    note: 'Swap the two names: Earth on you, you on the Earth.'
  prompt: Draw a line between the two pushes or pulls that form one pair.
  reference_answer: 'To find the partner, swap the two names: A on B, B on A.'
  difficulty: 2
- key: find-the-partner-2
  concept: action-reaction
  kind: check
  dimension: application
  format: link
  items:
  - The oar pushes the water back
  - The water pushes the oar forward
  - The wind pushes the sail
  - The sail pushes the wind back
  - The Earth pulls the boat down
  - The boat pulls the Earth up
  - The water pushes the boat up
  links:
  - - The oar pushes the water back
    - The water pushes the oar forward
  - - The wind pushes the sail
    - The sail pushes the wind back
  - - The Earth pulls the boat down
    - The boat pulls the Earth up
  replies:
  - piece: The Earth pulls the boat down
    to: The water pushes the boat up
    note: These two both act on the boat. They cancel, but they aren’t a pair.
  - piece: The Earth pulls the boat down
    to: The boat pulls the Earth up
    note: Swap the two names. It sounds odd, and it’s true.
  prompt: Draw a line between the two pushes or pulls that form one pair. One of them has no partner here.
  reference_answer: The partner of “the water pushes the boat up” would be “the boat pushes the water down”.
  difficulty: 2
  case_of: find-the-partner
- key: find-the-partner-3
  concept: action-reaction
  kind: check
  dimension: application
  format: link
  items:
  - The rocket pushes the gas down
  - The gas pushes the rocket up
  - The hammer pushes the nail in
  - The nail pushes the hammer back
  - The magnet pulls the key
  - The key pulls the magnet
  links:
  - - The rocket pushes the gas down
    - The gas pushes the rocket up
  - - The hammer pushes the nail in
    - The nail pushes the hammer back
  - - The magnet pulls the key
    - The key pulls the magnet
  replies:
  - piece: The magnet pulls the key
    to: The key pulls the magnet
    note: 'It works without touching, too: A on B, B on A.'
  prompt: Draw a line between the two pushes or pulls that form one pair.
  reference_answer: 'Every time the same: swap the two names, turn the direction around.'
  difficulty: 2
  case_of: find-the-partner
- key: push-off
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Both pushes of a pair are equally hard.
  - Acceleration = force ÷ mass, each with its own mass.
  - The lighter one gets more.
  parts:
  - kind: number
    ask: How hard does Bo push Ada, in N?
    right: 120
    reply: 120 N as well, the other way.
    slips:
    - t: 0
      note: Nobody can push without being pushed back.
    - t: 80
      note: The masses don’t matter for the push. They matter for what comes of it.
    - t: 180
      note: The masses don’t matter for the push. They matter for what comes of it.
  - kind: number
    ask: How big is the acceleration of Ada, in m/s²?
    right: 2
    reply: 120 ÷ 60 = 2.
    slips:
    - t: 3
      note: That’s Bo. Divide by the mass of Ada.
    - t: 120
      note: That’s the push. Share it out over the mass.
  - kind: number
    ask: And of Bo, in m/s²?
    right: 3
    reply: 120 ÷ 40 = 3. Less mass, more acceleration.
    slips:
    - t: 2
      note: The push is the same, the mass isn’t.
    - t: 120
      note: That’s the push. Share it out over the mass.
  prompt: Two skaters stand still on smooth ice. Ada (60 kg) pushes Bo (40 kg) with 120 N.
  reference_answer: Both get 120 N, in opposite directions. 120 ÷ 60 = 2 m/s² and 120 ÷ 40 = 3 m/s².
  difficulty: 2
- key: push-off-2
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Both pushes of a pair are equally hard.
  - Acceleration = force ÷ mass, each with its own mass.
  - The lighter one gets more.
  parts:
  - kind: number
    ask: How hard does Tom push Mia, in N?
    right: 40
    reply: 40 N as well, the other way.
    slips:
    - t: 0
      note: Nobody can push without being pushed back.
    - t: 10
      note: The masses don’t matter for the push. They matter for what comes of it.
    - t: 160
      note: The masses don’t matter for the push. They matter for what comes of it.
  - kind: number
    ask: How big is the acceleration of Mia, in m/s²?
    right: 0.5
    reply: 40 ÷ 80 = 0.5.
    slips:
    - t: 2
      note: That’s Tom. Divide by the mass of Mia.
    - t: 40
      note: That’s the push. Share it out over the mass.
  - kind: number
    ask: And of Tom, in m/s²?
    right: 2
    reply: 40 ÷ 20 = 2. Less mass, more acceleration.
    slips:
    - t: 0.5
      note: The push is the same, the mass isn’t.
    - t: 40
      note: That’s the push. Share it out over the mass.
  prompt: Two skaters stand still on smooth ice. Mia (80 kg) pushes Tom (20 kg) with 40 N.
  reference_answer: Both get 40 N, in opposite directions. 40 ÷ 80 = 0.5 m/s² and 40 ÷ 20 = 2 m/s².
  difficulty: 2
  case_of: push-off
- key: push-off-3
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Both pushes of a pair are equally hard.
  - Acceleration = force ÷ mass, each with its own mass.
  - The lighter one gets more.
  parts:
  - kind: number
    ask: How hard does Blue push Red, in N?
    right: 100
    reply: 100 N as well, the other way.
    slips:
    - t: 0
      note: Nobody can push without being pushed back.
    - t: 40
      note: The masses don’t matter for the push. They matter for what comes of it.
    - t: 250
      note: The masses don’t matter for the push. They matter for what comes of it.
  - kind: number
    ask: How big is the acceleration of Red, in m/s²?
    right: 2
    reply: 100 ÷ 50 = 2.
    slips:
    - t: 5
      note: That’s Blue. Divide by the mass of Red.
    - t: 100
      note: That’s the push. Share it out over the mass.
  - kind: number
    ask: And of Blue, in m/s²?
    right: 5
    reply: 100 ÷ 20 = 5. Less mass, more acceleration.
    slips:
    - t: 2
      note: The push is the same, the mass isn’t.
    - t: 100
      note: That’s the push. Share it out over the mass.
  prompt: Two robots float in space. Red (50 kg) pushes Blue (20 kg) with 100 N.
  reference_answer: Both get 100 N, in opposite directions. 100 ÷ 50 = 2 m/s² and 100 ÷ 20 = 5 m/s².
  difficulty: 2
  case_of: push-off
- key: how-heavy-is-the-other
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - You know both numbers of the red one. Get the push from them.
  - The same push acts on the other one.
  - Mass = force ÷ acceleration.
  parts:
  - kind: number
    ask: What is the mass of the blue one, in kg?
    right: 4
    reply: 12 ÷ 3 = 4.
    slips:
    - t: 36
      note: 'Divide: how many kilograms share this push?'
    - t: 1
      note: Upside down. The one that reacts less has more mass.
    - t: 2
      note: Then both would get the same acceleration.
  prompt: Two carts bump on a smooth track. The red one has 2 kg and gets 6 m/s² to the left. The blue one gets
    3 m/s² to the right.
  reference_answer: The push is 2 × 6 = 12 N on both. 12 ÷ 3 = 4 kg.
  difficulty: 2
- key: how-heavy-is-the-other-2
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - You know both numbers of the old one. Get the push from them.
  - The same push acts on the other one.
  - Mass = force ÷ acceleration.
  parts:
  - kind: number
    ask: What is the mass of the new one, in kg?
    right: 6
    reply: 12 ÷ 2 = 6.
    slips:
    - t: 24
      note: 'Divide: how many kilograms share this push?'
    - t: 1.5
      note: Upside down. The one that reacts less has more mass.
    - t: 3
      note: Then both would get the same acceleration.
  prompt: Two toy trains bump on a smooth track. The old one has 3 kg and gets 4 m/s² to the left. The new one gets
    2 m/s² to the right.
  reference_answer: The push is 3 × 4 = 12 N on both. 12 ÷ 2 = 6 kg.
  difficulty: 2
  case_of: how-heavy-is-the-other
- key: how-heavy-is-the-other-3
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - You know both numbers of the small one. Get the push from them.
  - The same push acts on the other one.
  - Mass = force ÷ acceleration.
  parts:
  - kind: number
    ask: What is the mass of the big one, in kg?
    right: 3
    reply: 12 ÷ 4 = 3.
    slips:
    - t: 48
      note: 'Divide: how many kilograms share this push?'
    - t: 0.75
      note: Upside down. The one that reacts less has more mass.
    - t: 1.5
      note: Then both would get the same acceleration.
  prompt: Two pucks bump on a smooth track. The small one has 1.5 kg and gets 8 m/s² to the left. The big one gets
    4 m/s² to the right.
  reference_answer: The push is 1.5 × 8 = 12 N on both. 12 ÷ 4 = 3 kg.
  difficulty: 2
  case_of: how-heavy-is-the-other
- key: same-for-both
  concept: action-reaction
  kind: check
  dimension: application
  format: sort
  groups:
    Same size for both:
    - The push it gets
    - How long the push lasts
    Much bigger for the bicycle:
    - The acceleration
    - The change of velocity
  replies:
  - piece: The push it gets
    note: One touch, one push each way, equally hard.
  - piece: The acceleration
    note: The same push on far less mass.
  prompt: A truck bumps into a parked bicycle. What is the same for both, and what isn’t?
  reference_answer: 'Equal pushes, unequal results: the mass makes the difference.'
  difficulty: 2
- key: same-for-both-2
  concept: action-reaction
  kind: check
  dimension: application
  format: sort
  groups:
    On the ball:
    - Your hands’ push forward
    - The Earth’s pull on the ball
    On you:
    - The ball’s push backward
    - The board’s push upward
  replies:
  - piece: The ball’s push backward
    note: You push the ball, and the ball pushes you. That’s why you roll back.
  - piece: The Earth’s pull on the ball
    note: 'The name says it: it acts on the ball.'
  prompt: You stand on a skateboard and throw a heavy ball forward. What does each force act on?
  reference_answer: Say who pushes whom. The second name is the one that feels it.
  difficulty: 2
  case_of: same-for-both
- key: same-for-both-3
  concept: action-reaction
  kind: check
  dimension: application
  format: sort
  groups:
    A pair:
    - Bat on ball, ball on bat
    - Earth on Moon, Moon on Earth
    Not a pair:
    - Earth on book, table on book
    - One team on a rope, the other team on it
  replies:
  - piece: Earth on book, table on book
    note: Both act on the book. A pair acts on two different things.
  - piece: Earth on Moon, Moon on Earth
    note: It works across empty space as well.
  prompt: Which of these are a pair of the third law?
  reference_answer: A pair has the same two names, swapped. Two forces on one thing are never a pair.
  difficulty: 2
  case_of: same-for-both
- key: who-pushes-harder
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a hammer hits the nail harder than the nail hits the hammer.”'
  - 'Measure both ends of one hit: the same size. The nail just has far less mass.'
  - What looks like a harder push is a bigger acceleration.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: This is Newton’s third law.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - One push always has two ends
    wrong:
    - t: Things wait a moment, then push back
      note: Both begin and end at the same moment.
    - t: Only things that are hard push back
      note: Water and air do it too. That’s how you swim.
    reply: A touch is something between two things. Both feel it.
  prompt: '**Claim:** whenever you push something, it pushes you back equally hard.'
  reference_answer: You can’t touch without being touched.
  difficulty: 2
- key: who-pushes-harder-2
  case_of: who-pushes-harder
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a hammer hits the nail harder than the nail hits the hammer.”'
  - 'Measure both ends of one hit: the same size. The nail just has far less mass.'
  - What looks like a harder push is a bigger acceleration.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: It looks that way, because the light one flies off.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - A truck and a bicycle, 2000 N on each
    wrong:
    - t: Two cars of the same mass
      note: Neither is heavier, so the claim says nothing about them.
    - t: A truck that drives past a bicycle on the road
      note: They don’t touch, so nobody is pushed.
    reply: Measure both pushes, and they’re equal in every crash.
  prompt: '**Claim:** in a crash, the heavier one pushes harder.'
  reference_answer: The pushes are equal. The lighter one gets more acceleration from its push.
  difficulty: 2
- key: who-pushes-harder-3
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a hammer hits the nail harder than the nail hits the hammer.”'
  - 'Measure both ends of one hit: the same size. The nail just has far less mass.'
  - What looks like a harder push is a bigger acceleration.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: Only forces on the same thing can cancel.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - Two skaters push off and glide apart
    wrong:
    - t: A book lying on a table
      note: Nothing starts to move here, so it doesn’t break the claim.
    - t: Two skaters who pass and never touch
      note: There’s no push at all.
    reply: Each skater feels one push of the pair, and nothing cancels it.
  prompt: '**Claim:** the two pushes of a pair cancel, so nothing can start to move.'
  reference_answer: A pair is split between two things. For each of them, add up only what acts on it.
  difficulty: 2
  case_of: who-pushes-harder
- key: crash-code
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  code:
  - 'push = 2000       # N, on the bike'
  - 'on_truck = 0      # N'
  - a = on_truck / 4000
  - 'print(a)          # 0.0'
  solved:
  - 'A smaller one: a dog bumps a cat with 10 N, to the right.'
  - 'So the cat gets 10 N to the right, and the dog gets 10 N to the left: −10.'
  - Look for the line that gives one of them something else, or uses the other one’s mass.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Who pushes the truck? Which line says nobody?
    reply: Line 2 leaves out the other end of the push.
  - kind: choice
    ask: Why does a real driver hardly notice?
    right:
    - −0.5 m/s² is a small change for a truck
    wrong:
    - t: The bicycle pushes back more softly than the truck
      note: It pushes back with the full 2000 N.
    - t: The bicycle pushes back too late
      note: Both pushes happen at the same time.
    reply: Same push, 4000 kg to share it.
  prompt: A 4000 kg truck pushes a bicycle with 2000 N. In your game, the truck doesn’t feel a thing.
  reference_answer: 'Every push has a partner: the same size, the other way, on the other one.'
  difficulty: 2
- key: crash-code-2
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  code:
  - 'push = 120        # N'
  - 'ada, bo = 60, 40  # kg'
  - a_ada = -push / ada
  - a_bo = push / ada
  - 'print(a_bo)       # 2.0'
  solved:
  - 'A smaller one: a dog bumps a cat with 10 N, to the right.'
  - 'So the cat gets 10 N to the right, and the dog gets 10 N to the left: −10.'
  - Look for the line that gives one of them something else, or uses the other one’s mass.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The push is fine on both sides. Which line uses a mass that isn’t Bo’s?
    reply: Line 4 gives Bo the mass of Ada.
  - kind: choice
    ask: What is equal for the two, and what isn’t?
    right:
    - The push is, the acceleration isn’t
    wrong:
    - t: The acceleration is, the push isn’t
      note: It’s the other way around.
    - t: Both are
      note: Only if both had the same mass.
    reply: Each one divides the push by their own mass.
  prompt: Ada pushes Bo away on smooth ice. Ada has 60 kg, Bo has 40 kg. Bo should get 3 m/s².
  reference_answer: 'Same 120 N, different masses: 2 m/s² for Ada and 3 m/s² for Bo.'
  difficulty: 2
  case_of: crash-code
- key: crash-code-3
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  code:
  - 'push = 2000     # N'
  - on_truck = -push
  - on_bike = push
  - 'print(on_truck + on_bike)   # 0'
  solved:
  - 'A smaller one: a dog bumps a cat with 10 N, to the right.'
  - 'So the cat gets 10 N to the right, and the dog gets 10 N to the left: −10.'
  - Look for the line that gives one of them something else, or uses the other one’s mass.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Equal pushes do different things to different masses
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The sum is 0, so neither of the two can start to move
      note: These act on two things. You may not add them for either one.
    reply: 2000 N is 100 m/s² for a 20 kg bicycle and 0.5 m/s² for a 4000 kg truck.
  prompt: 'A truck bumps a bicycle. A tester says: “The bicycle flies off and the truck doesn’t, so the bicycle
    needs a bigger number here.”'
  reference_answer: Both get 2000 N. The bicycle flies off because it has so little mass.
  difficulty: 2
  case_of: crash-code
- key: only-what-acts-on-it
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: you push a door with 20 N. The door pushes you with 20 N.'
  - For the door, only your push counts. The other one acts on you.
  - 'So first say: which thing am I asking about? Then cross out every force on something else.'
  parts:
  - kind: choice
    ask: Which two forces count for the cart?
    right:
    - Horse on cart
    - Ground on cart
    wrong:
    - t: Cart on horse
      note: That one acts on the horse, so it belongs to the horse.
    - t: Horse on ground
      note: That one acts on the ground. It’s how the horse gets ahead.
    reply: Both of them end on the cart.
  - kind: number
    ask: What is the net force on the cart, in N? Forward is plus.
    right: 30
    slips:
    - t: -20
      note: You counted the pull on the horse as well.
    - t: 0
      note: The two pulls of 50 N act on two different things, so they can’t cancel.
    - t: 70
      note: The ground holds the cart back.
    reply: 50 − 20 = 30 N forward, so the cart gets faster.
  prompt: A horse pulls a cart with 50 N, and the ground holds the cart back with 20 N. You want to know what the
    cart does.
  reference_answer: 'For the cart, count only what acts on the cart: 50 − 20 = 30 N.'
  difficulty: 2
- key: only-what-acts-on-it-2
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: you push a door with 20 N. The door pushes you with 20 N.'
  - For the door, only your push counts. The other one acts on you.
  - 'So first say: which thing am I asking about? Then cross out every force on something else.'
  parts:
  - kind: choice
    ask: Which two forces count for the rocket?
    right:
    - Gas on rocket
    - Earth on rocket
    wrong:
    - t: Rocket on gas
      note: That one acts on the gas and drives it down.
    - t: Gas on ground
      note: That one acts on the ground. The rocket doesn’t need it.
    reply: Both of them end on the rocket.
  - kind: number
    ask: What is the net force on the rocket, in N? Up is plus.
    right: 300
    slips:
    - t: -600
      note: You counted the push on the gas as well.
    - t: 1500
      note: The Earth pulls down, so its force is minus.
    reply: '900 − 600 = 300 N up: it takes off.'
  prompt: A rocket’s gas pushes it up with 900 N. The Earth pulls it down with 600 N. You want to know what the
    rocket does.
  reference_answer: 'For the rocket, count only what acts on the rocket: 900 − 600 = 300 N.'
  difficulty: 2
  case_of: only-what-acts-on-it
- key: only-what-acts-on-it-3
  concept: action-reaction
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: you push a door with 20 N. The door pushes you with 20 N.'
  - For the door, only your push counts. The other one acts on you.
  - 'So first say: which thing am I asking about? Then cross out every force on something else.'
  parts:
  - kind: choice
    ask: Which force speeds the sprinter up?
    right:
    - Ground on sprinter
    wrong:
    - t: Sprinter on ground
      note: That one acts on the ground, and the Earth hardly notices.
    - t: None, because the two cancel
      note: Only forces on the same thing can cancel.
    reply: It’s the only one of the two that ends on the sprinter.
  - kind: number
    ask: What is the sprinter’s acceleration, in m/s²?
    right: 2
    slips:
    - t: 0
      note: The two forces act on two different things.
    - t: 0.5
      note: That’s kg ÷ N.
    reply: 80 ÷ 40 = 2.
  prompt: 'A sprinter of 40 kg pushes the ground back with 80 N. A tester says: “The ground pushes forward with
    80 N, so it cancels.”'
  reference_answer: 'The ground’s push acts on the sprinter: 80 ÷ 40 = 2 m/s². The sprinter’s push acts on the ground.'
  difficulty: 2
  case_of: only-what-acts-on-it
- key: pair-recall-1
  concept: action-reaction
  kind: end_check
  stage: recall
  dimension: application
  prompt: A swimmer pushes the wall of the pool to the left with 300 N.
  reference_answer: Same size, the other direction, and the two swap their parts.
  difficulty: 1
  format: blanks
  text: At that moment the {{wall}} pushes the {{swimmer}} to the {{right}} with {{300 N}}.
  decoys:
  - water
  - left
  - less than 300 N
- key: pair-recall-2
  concept: action-reaction
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 800
  tolerance: 0
  unit: N
  prompt: A bat hits a ball with 800 N. How hard does the ball push the bat, in N?
  reference_answer: 800 N, the other way.
  difficulty: 1
- key: pair-recall-3
  concept: action-reaction
  kind: end_check
  stage: recall
  dimension: application
  prompt: A book lies on a desk. The Earth pulls it with 8 N and the desk pushes it with 8 N, so the two cancel.
    Forces can only cancel on one thing, so what does each one act on?
  reference_answer: Two forces that cancel act on the same thing. The partner of “desk on book” is “book on desk”,
    and that one acts on the desk.
  difficulty: 1
  format: sort
  groups:
    The book:
    - The Earth’s pull down, 8 N
    - The desk’s push up, 8 N
    The desk:
    - The book’s push down, 8 N
    - The floor’s push up on its legs
- key: pair-apply-1
  concept: action-reaction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m/s²
  prompt: You have 50 kg and jump off a resting 100 kg raft with 200 N. How big is the raft’s acceleration, in m/s²?
    The water hardly holds it.
  reference_answer: 'The raft gets 200 N as well: 200 ÷ 100 = 2 m/s².'
  difficulty: 2
- key: pair-apply-2
  concept: action-reaction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m/s²
  prompt: A 3 kg cart and a 9 kg cart push each other apart. The light one gets 6 m/s². What does the heavy one
    get, in m/s²? Give the size only.
  reference_answer: 3 × 6 = 18 N on each, and 18 ÷ 9 = 2 m/s².
  difficulty: 3
- key: pair-distinguish-1
  concept: action-reaction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    A pair, on two things:
    - Hand on door, door on hand
    - Swimmer on water, water on swimmer
    They cancel, on one thing:
    - Two dogs pull one stick
    - Rope up, Earth down, on a hanging lamp
  replies:
  - piece: Rope up, Earth down, on a hanging lamp
    note: Both act on the lamp.
  prompt: Two forces of equal size, in opposite directions. Are they a pair, or do they cancel?
  reference_answer: A pair acts on two things. Forces that cancel act on one.
  difficulty: 3
- key: pair-distinguish-2
  concept: action-reaction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Shared by both:
    - 2000 N
    - It lasts 0.1 s
    Each has its own:
    - 4000 kg or 20 kg
    - 0.5 m/s² or 100 m/s²
  replies:
  - piece: It lasts 0.1 s
    note: One touch, one length of time.
  prompt: What belongs to the push itself, and what to the thing that is pushed?
  reference_answer: The push is shared. What comes of it depends on each thing.
  difficulty: 3
- key: pair-transfer-1
  concept: action-reaction
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Throw the bag away from the ship
    correct: true
  - text: Throw the bag at the ship as hard as possible
    note: The bag pushes the astronaut the other way, so further out.
  - text: Make swimming moves
    note: There’s no water or air out there to push against.
  prompt: An astronaut floats out of reach of the ship, with only a tool bag in hand. How can the astronaut get
    back?
  reference_answer: Push the bag away from the ship. The bag pushes back, toward the ship.
  difficulty: 3
- key: pair-transfer-2
  concept: action-reaction
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: More than before
    correct: true
  - text: Less than before
    note: You push the ceiling up, so the ceiling pushes you down.
  - text: The same as before
    note: The ceiling pushes back, and that push acts on you.
  prompt: You stand on a bathroom scale and push up against the ceiling with your hands. What does the scale show?
  reference_answer: The ceiling pushes you down, so you press harder on the scale.
  difficulty: 3
- key: pair-connect-1
  concept: action-reaction
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'push = 300       # N'
  - a_cart = push / 50
  - a_wall = 0
  - on_me = push / 2
  - print(on_me)
  wrong: 3
  fix: on_me = -push
  decoys:
  - on_me = -push / 2
  - on_me = 0
  replies:
  - piece: on_me = -push / 2
    note: The direction is right now. The size has to be the same.
  prompt: You stand on ice and push a cart with 300 N to the right. The game pushes you too little, and the wrong
    way. Fix the wrong line.
  reference_answer: The cart pushes back with all 300 N, to the left.
  difficulty: 3
---

## Who gets pushed harder? {#pair}
<!-- locator: Idea 1 -->
<!-- concept: action-reaction -->
<!-- short -->

Your game needs crashes. A truck of 4000 kg rolls into a parked bicycle of 20 kg.

<!-- figure: 1 -->

### One touch, two pushes
One square is 500 N. Right is plus.

<!-- figure: 2 -->

### Equal pushes, unequal results
Back to the truck and the bicycle.

<!-- figure: 3 -->

<!-- task: find-the-partner -->

<!-- task: push-off -->

<!-- task: same-for-both -->

## Do they cancel? {#cancel}
<!-- locator: Idea 2 -->
<!-- concept: action-reaction -->
<!-- short -->

### The horse that gave up
“If the cart pulls back just as hard, why should I even try?”

<!-- figure: 4 -->

<!-- task: who-pushes-harder -->

<!-- task: how-heavy-is-the-other -->

### Starting on ice
You want to run off. On ice, hardly anything happens.

<!-- figure: 5 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: action-reaction -->
<!-- short -->

<!-- task: crash-code -->

<!-- task: only-what-acts-on-it -->

### Tell a friend
Every push has a partner: the same size, the other way, on the other thing. The lighter one just gets more out of it.

Next puzzle: a book lies on a table and nothing happens. Which forces act on it? One of them is easy to forget.

## Newton’s third law {#full-pair}
<!-- locator: Full text -->

**When A pushes B, B pushes A equally hard, in the opposite direction, at the same time.** It holds for pulls too, and for things that don’t touch, such as magnets.

To find the partner of a force, swap the two names:

- “The foot pushes the ground back” goes with “the ground pushes the foot forward”. That’s how you walk.
- “The rocket pushes the gas down” goes with “the gas pushes the rocket up”. It works in empty space, because the gas is all it needs.
- “The Earth pulls the apple down” goes with “the apple pulls the Earth up”. The Earth has so much mass that you’ll never see it move.

## The truck and the bicycle {#full-crash}
<!-- locator: Full text -->

A 4000 kg truck bumps into a 20 kg bicycle. Say the push is 2000 N. Then both get 2000 N, in opposite directions. Now divide each by its own mass:

- truck: 2000 ÷ 4000 = 0.5 m/s²
- bicycle: 2000 ÷ 20 = 100 m/s²

The pushes are equal. The results aren’t, because the bicycle has 200 times less mass.

## Why a pair never cancels {#full-cancel}
<!-- locator: Full text -->

The two pushes of a pair act on **two different things**. To find out how a cart moves, add up only the forces on the cart: the horse pulls it forward, the ground holds it back. The cart’s pull on the horse belongs to the horse.

Two forces on the **same** thing can cancel. A lamp hangs still because the rope pulls up as hard as the Earth pulls down. These two are equal and opposite, and still no pair of the third law: both act on the lamp.

## What the law doesn’t give you {#full-limits}
<!-- locator: Full text -->

The law says that both pushes are equal. It doesn’t say how big they are. On smooth ice you can’t push the ground back hard, because your foot slips. So the ground can’t push you forward hard either.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Newton’s Third Law of Motion: Symmetry in Forces](https://openstax.org/books/college-physics-2e/pages/4-4-newtons-third-law-of-motion-symmetry-in-forces) in College Physics 2e by OpenStax, a free textbook.
- [Newton’s Laws of Motion](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) by NASA, with planes and rockets.
