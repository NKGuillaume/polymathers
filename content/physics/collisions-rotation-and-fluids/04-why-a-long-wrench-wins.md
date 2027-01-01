---
slug: why-a-long-wrench-wins
title: Torque
objectives:
- Work out how well a push turns something
- Measure the distance at a right angle to the force
- Find the place where a plank stays level
concepts:
- torque
- balanced-torques
exercises:
- key: closer-to-the-bolt
  concept: torque
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Torque = force × distance from the turning point.
  - The second time, the torque is known and the force isn’t.
  - Divide the torque by the new distance.
  parts:
  - kind: number
    ask: How big is the torque at first, in N·m?
    right: 12
    reply: 40 × 0.3 = 12.
    slips:
    - t: 133.3333
      note: Further out means more torque, so multiply.
    - t: 40
      note: That’s the push. The distance counts as well.
    - t: 40.3
      note: Newtons and meters can’t be added.
  - kind: number
    ask: How hard must you push at 0.2 m for the same torque, in N?
    right: 60
    reply: 60 × 0.2 = 12.
    slips:
    - t: 40
      note: With the same push, you’d get less torque there.
    - t: 2.4
      note: 'Divide: which push, times the distance, gives the torque?'
    - t: 26.6667
      note: Closer in you need more push, not less.
  prompt: A tight bolt. You push with 40 N at a right angle, 0.3 m from the turning point. Then you hold it at only
    0.2 m.
  reference_answer: 'Torque: 40 × 0.3 = 12 N·m. At 0.2 m you need 12 ÷ 0.2 = 60 N for the same.'
  difficulty: 2
- key: closer-to-the-bolt-2
  concept: torque
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Torque = force × distance from the turning point.
  - The second time, the torque is known and the force isn’t.
  - Divide the torque by the new distance.
  parts:
  - kind: number
    ask: How big is the torque at first, in N·m?
    right: 18
    reply: 20 × 0.9 = 18.
    slips:
    - t: 22.2222
      note: Further out means more torque, so multiply.
    - t: 20
      note: That’s the push. The distance counts as well.
    - t: 20.9
      note: Newtons and meters can’t be added.
  - kind: number
    ask: How hard must you push at 0.3 m for the same torque, in N?
    right: 60
    reply: 60 × 0.3 = 18.
    slips:
    - t: 20
      note: With the same push, you’d get less torque there.
    - t: 5.4
      note: 'Divide: which push, times the distance, gives the torque?'
    - t: 6.6667
      note: Closer in you need more push, not less.
  prompt: A heavy door. You push with 20 N at a right angle, 0.9 m from the turning point. Then you hold it at only
    0.3 m.
  reference_answer: 'Torque: 20 × 0.9 = 18 N·m. At 0.3 m you need 18 ÷ 0.3 = 60 N for the same.'
  difficulty: 2
  case_of: closer-to-the-bolt
- key: closer-to-the-bolt-3
  concept: torque
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Torque = force × distance from the turning point.
  - The second time, the torque is known and the force isn’t.
  - Divide the torque by the new distance.
  parts:
  - kind: number
    ask: How big is the torque at first, in N·m?
    right: 20
    reply: 50 × 0.4 = 20.
    slips:
    - t: 125
      note: Further out means more torque, so multiply.
    - t: 50
      note: That’s the push. The distance counts as well.
    - t: 50.4
      note: Newtons and meters can’t be added.
  - kind: number
    ask: How hard must you push at 0.1 m for the same torque, in N?
    right: 200
    reply: 200 × 0.1 = 20.
    slips:
    - t: 50
      note: With the same push, you’d get less torque there.
    - t: 2
      note: 'Divide: which push, times the distance, gives the torque?'
    - t: 12.5
      note: Closer in you need more push, not less.
  prompt: A garden gate. You push with 50 N at a right angle, 0.4 m from the turning point. Then you hold it at
    only 0.1 m.
  reference_answer: 'Torque: 50 × 0.4 = 20 N·m. At 0.1 m you need 20 ÷ 0.1 = 200 N for the same.'
  difficulty: 2
  case_of: closer-to-the-bolt
- key: measure-at-a-right-angle
  concept: torque
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -5
    - 6
    y:
    - -2
    - 5
    names:
    - sideways
    - up
    stars:
    - at:
      - 0
      - 0
      t: turns here
    arrows:
    - at: &id001
      - 4
      - 3
      t: bar
      tone: quiet
    - from: *id001
      at:
      - 4
      - 1
      t: pull
      tone: active
  solved:
  - Make the line of the pull longer, in your mind.
  - Go from the star to that line, at a right angle.
  - Force times that distance.
  parts:
  - kind: number
    ask: How far is it from the turning point to the line of the pull, at a right angle, in m?
    right: 4
    reply: 'The pull runs straight up and down, so count the squares sideways: 4.'
    slips:
    - t: 5
      note: That’s the length of the bar. It isn’t at a right angle to the pull.
    - t: 3
      note: That runs along the pull. Measure across it.
  - kind: number
    ask: How big is the torque, in N·m?
    right: 40
    reply: 10 × 4 = 40.
    slips:
    - t: 50
      note: That takes the whole bar. Only the distance at a right angle counts.
    - t: 30
      note: That’s the distance along the pull. Take the one across it.
  prompt: A slanted bar. The bar turns around the star. At its end you pull straight down with 10 N. One square
    is 1 m.
  reference_answer: 'The pull runs straight up and down. Measured at a right angle to it, the turning point is 4
    m away: 10 × 4 = 40 N·m.'
  difficulty: 2
- key: measure-at-a-right-angle-2
  concept: torque
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -5
    - 6
    y:
    - -2
    - 5
    names:
    - sideways
    - up
    stars:
    - at:
      - 0
      - 0
      t: turns here
    arrows:
    - at: &id002
      - 3
      - 4
      t: bar
      tone: quiet
    - from: *id002
      at:
      - 5
      - 4
      t: pull
      tone: active
  solved:
  - Make the line of the pull longer, in your mind.
  - Go from the star to that line, at a right angle.
  - Force times that distance.
  parts:
  - kind: number
    ask: How far is it from the turning point to the line of the pull, at a right angle, in m?
    right: 4
    reply: 'The pull runs level, so count the squares up: 4.'
    slips:
    - t: 5
      note: That’s the length of the bar. It isn’t at a right angle to the pull.
    - t: 3
      note: That runs along the pull. Measure across it.
  - kind: number
    ask: How big is the torque, in N·m?
    right: 80
    reply: 20 × 4 = 80.
    slips:
    - t: 100
      note: That takes the whole bar. Only the distance at a right angle counts.
    - t: 60
      note: That’s the distance along the pull. Take the one across it.
  prompt: A steep bar. The bar turns around the star. At its end you pull to the right with 20 N. One square is
    1 m.
  reference_answer: 'The pull runs level. Measured at a right angle to it, the turning point is 4 m away: 20 × 4
    = 80 N·m.'
  difficulty: 2
  case_of: measure-at-a-right-angle
- key: measure-at-a-right-angle-3
  concept: torque
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - -5
    - 6
    y:
    - -2
    - 5
    names:
    - sideways
    - up
    stars:
    - at:
      - 0
      - 0
      t: turns here
    arrows:
    - at: &id003
      - -4
      - 3
      t: bar
      tone: quiet
    - from: *id003
      at:
      - -4
      - 1
      t: pull
      tone: active
  solved:
  - Make the line of the pull longer, in your mind.
  - Go from the star to that line, at a right angle.
  - Force times that distance.
  parts:
  - kind: number
    ask: How far is it from the turning point to the line of the pull, at a right angle, in m?
    right: 4
    reply: 'The pull runs straight up and down, so count the squares sideways: 4.'
    slips:
    - t: 5
      note: That’s the length of the bar. It isn’t at a right angle to the pull.
    - t: 3
      note: That runs along the pull. Measure across it.
  - kind: number
    ask: How big is the torque, in N·m?
    right: 120
    reply: 30 × 4 = 120.
    slips:
    - t: 150
      note: That takes the whole bar. Only the distance at a right angle counts.
    - t: 90
      note: That’s the distance along the pull. Take the one across it.
  prompt: A bar that leans to the left. The bar turns around the star. At its end you pull straight down with 30
    N. One square is 1 m.
  reference_answer: 'The pull runs straight up and down. Measured at a right angle to it, the turning point is 4
    m away: 30 × 4 = 120 N·m.'
  difficulty: 2
  case_of: measure-at-a-right-angle
- key: turning-and-always
  concept: torque
  kind: check
  dimension: application
  format: steps
  solved: &id004
  - Say in your own words what is claimed.
  - Look for a case where it goes wrong.
  - One such case is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: As long as you push at a right angle.
    inOrder: &id005
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Force × distance stays the same
    wrong:
    - t: Your push gets stronger further out
      note: The push is half as big. Its distance makes up for it.
    - t: The bolt gets looser when the wrench is longer
      note: The bolt needs the same torque as before.
    reply: 'Half the force, twice the distance: the same torque.'
  prompt: '**Claim:** if you push twice as far from the turning point, half the push is enough.'
  reference_answer: 40 N at 0.3 m and 20 N at 0.6 m both give 12 N·m.
  difficulty: 2
- key: turning-and-always-2
  concept: torque
  kind: check
  dimension: application
  format: steps
  solved: *id004
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Where and which way counts as much as how hard.
    inOrder: *id005
  - kind: choice
    ask: Which push breaks it?
    right:
    - 500 N, straight toward the hinges
    wrong:
    - t: 500 N at the handle, at a right angle
      note: That turns it with ease. It fits the claim.
    - t: No push at all
      note: The claim is about a hard push.
    reply: 'The line of the push runs through the hinges: distance 0.'
  prompt: '**Claim:** if you push hard enough on a door, it turns.'
  reference_answer: 500 × 0 = 0 N·m. A push through the turning point turns nothing.
  difficulty: 2
  case_of: turning-and-always
- key: turning-and-always-3
  concept: torque
  kind: check
  dimension: application
  format: steps
  solved: *id004
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The torque grows, not the push.
    inOrder: *id005
  - kind: choice
    ask: Which numbers show that it’s wrong?
    right:
    - 40 N at 0.2 m, and 40 N at 0.4 m
    wrong:
    - t: 40 N at 0.2 m, and 80 N at 0.4 m
      note: Here somebody really pushes harder. That isn’t what the wrench does.
    - t: 8 N·m, and 16 N·m
      note: Those are torques. The claim is about the push.
    reply: It’s the same push. Only the distance has changed.
  prompt: '**Claim:** a longer wrench makes your push stronger.'
  reference_answer: Your hand gives 40 N both times. The bolt feels 8 N·m and then 16 N·m.
  difficulty: 2
  case_of: turning-and-always
- key: wrench-trouble
  concept: torque
  kind: check
  dimension: application
  format: steps
  code:
  - 'push = 20     # N'
  - 'arm = 30      # cm'
  - torque = push * arm
  - 'print(torque)   # 600'
  solved: &id006
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Which units does the torque need? Which line mixes in another one?
    reply: Line 3 multiplies newtons by centimeters.
  - kind: fix
    ask: Fix it.
    text: torque = push * {{arm / 100}}
    tiles:
    - t: arm * 100
      note: 'Now it’s even more: 60000.'
    - t: arm / 10
      note: That turns cm into dm, not into meters.
    reply: 20 N × 0.3 m = 6 N·m.
    typed:
    - torque = push * 0.3
    - torque = 20 * 30 / 100
    - torque = push / 100 * arm
    slips:
    - t: torque = push / arm
      note: Further out means more torque, not less.
  - kind: choice
    ask: How could you have noticed it?
    right:
    - 600 N·m is like 60 kg hanging 1 m out
    wrong:
    - t: 20 N is far too much for one hand to push
      note: 20 N is the weight of 2 kg. That’s easy.
    - t: A wrench can’t be 30 cm long
      note: That’s a common size.
    reply: A quick picture of the size helps.
  prompt: A player pushes with 20 N at the end of a 30 cm wrench. Every bolt in the game comes loose at once.
  reference_answer: N·m needs meters. 30 cm are 0.3 m.
  difficulty: 2
- key: wrench-trouble-2
  concept: torque
  kind: check
  dimension: application
  format: steps
  code:
  - 'push = 30     # N'
  - 'arm = 0.5     # m'
  - torque = push / arm
  - 'print(torque)   # 60.0'
  solved: *id006
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: What happens to each line if arm gets bigger?
    reply: Line 3 makes the torque smaller when the arm grows.
  - kind: fix
    ask: Fix it.
    text: torque = push {{*}} arm
    tiles:
    - t: +
      note: Newtons and meters can’t be added.
    - t: '-'
      note: Newtons and meters can’t be subtracted.
    reply: 30 × 0.5 = 15 N·m.
    typed:
    - torque = arm * push
    - torque = 30 * 0.5
    slips:
    - t: torque = push
      note: Then it wouldn’t matter where you push.
  - kind: choice
    ask: What would a unit check say?
    right:
    - N ÷ m isn’t the unit of a torque
    wrong:
    - t: The units fit, so it can’t help here
      note: Torque is in N·m, and this gives N/m.
    - t: 0.5 is no real distance
      note: Half a meter is fine.
    reply: Force × distance, so newtons times meters.
  prompt: The further out a player pushes, the harder it is to turn the wheel. It should be the other way around.
  reference_answer: Twice the distance, twice the torque. So multiply.
  difficulty: 2
  case_of: wrench-trouble
- key: wrench-trouble-3
  concept: torque
  kind: check
  dimension: application
  format: steps
  code:
  - 'needed = 12    # N·m'
  - 'arm = 0.5      # m'
  - push = needed / arm
  - 'print(push)    # 24.0'
  solved: *id006
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Twice as far out, so half the 48 N is enough
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The bolt needs less torque with a longer wrench
      note: It needs 12 N·m, whatever wrench you take.
    reply: With 0.25 m it took 48 N.
  prompt: 'The same bolt, now with a wrench of 0.5 m instead of 0.25 m. A tester says: “A longer wrench is harder
    to turn. 24 N is too little!”'
  reference_answer: 12 ÷ 0.25 = 48 N, and 12 ÷ 0.5 = 24 N. The bolt needs the same torque each time.
  difficulty: 2
  case_of: wrench-trouble
- key: keep-it-level
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  solved:
  - Weight is 10 N for each kilogram.
  - Torque is weight × distance from the post.
  - Both sides need the same torque.
  parts:
  - kind: number
    ask: How big is the torque on the left, in N·m?
    right: 120
    reply: 60 N × 2 m = 120.
    slips:
    - t: 12
      note: That’s with the mass. The Earth pulls each kilogram with 10 N.
    - t: 60
      note: That’s the weight. The distance counts as well.
  - kind: number
    ask: How far from the post must the right side sit, so that it stays level, in m?
    right: 3
    reply: 40 N × 3 m = 120.
    slips:
    - t: 2
      note: With another mass, the same distance gives another torque.
    - t: 1.3333
      note: Which side needs more distance, the light one or the heavy one?
    - t: 30
      note: 'Take the weight, not the mass: 10 N for each kilogram.'
  prompt: Two toolboxes. A plank lies on a post, right under its middle. On the left, 6 kg sit 2 m from the post.
    You have 4 kg for the right side. Take g = 10 m/s².
  reference_answer: 'Left: 6 × 10 × 2 = 120 N·m. The right side needs the same: 120 ÷ 40 = 3 m from the post.'
  difficulty: 2
- key: keep-it-level-2
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  solved:
  - Weight is 10 N for each kilogram.
  - Torque is weight × distance from the post.
  - Both sides need the same torque.
  parts:
  - kind: number
    ask: How big is the torque on the left, in N·m?
    right: 150
    reply: 50 N × 3 m = 150.
    slips:
    - t: 15
      note: That’s with the mass. The Earth pulls each kilogram with 10 N.
    - t: 50
      note: That’s the weight. The distance counts as well.
  - kind: number
    ask: How far from the post must the right side sit, so that it stays level, in m?
    right: 1.5
    reply: 100 N × 1.5 m = 150.
    slips:
    - t: 3
      note: With another mass, the same distance gives another torque.
    - t: 6
      note: Which side needs more distance, the light one or the heavy one?
    - t: 15
      note: 'Take the weight, not the mass: 10 N for each kilogram.'
  prompt: Two sacks of sand. A plank lies on a post, right under its middle. On the left, 5 kg sit 3 m from the
    post. You have 10 kg for the right side. Take g = 10 m/s².
  reference_answer: 'Left: 5 × 10 × 3 = 150 N·m. The right side needs the same: 150 ÷ 100 = 1.5 m from the post.'
  difficulty: 2
  case_of: keep-it-level
- key: keep-it-level-3
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  solved:
  - Weight is 10 N for each kilogram.
  - Torque is weight × distance from the post.
  - Both sides need the same torque.
  parts:
  - kind: number
    ask: How big is the torque on the left, in N·m?
    right: 80
    reply: 80 N × 1 m = 80.
    slips:
    - t: 8
      note: That’s with the mass. The Earth pulls each kilogram with 10 N.
  - kind: number
    ask: How far from the post must the right side sit, so that it stays level, in m?
    right: 4
    reply: 20 N × 4 m = 80.
    slips:
    - t: 1
      note: With another mass, the same distance gives another torque.
    - t: 0.25
      note: Which side needs more distance, the light one or the heavy one?
    - t: 40
      note: 'Take the weight, not the mass: 10 N for each kilogram.'
  prompt: Two paint buckets. A plank lies on a post, right under its middle. On the left, 8 kg sit 1 m from the
    post. You have 2 kg for the right side. Take g = 10 m/s².
  reference_answer: 'Left: 8 × 10 × 1 = 80 N·m. The right side needs the same: 80 ÷ 20 = 4 m from the post.'
  difficulty: 2
  case_of: keep-it-level
- key: which-way-it-turns
  concept: balanced-torques
  kind: check
  dimension: application
  format: sort
  groups:
    Left end goes down:
    - Left 30 N at 2 m, right 20 N at 2 m
    - Left 40 N at 2 m, right 70 N at 1 m
    It stays level:
    - Left 60 N at 1 m, right 20 N at 3 m
    Right end goes down:
    - Left 50 N at 1 m, right 20 N at 3 m
  replies:
  - piece: Left 40 N at 2 m, right 70 N at 1 m
    note: 80 N·m against 70 N·m.
  - piece: Left 50 N at 1 m, right 20 N at 3 m
    note: 50 N·m against 60 N·m.
  - piece: Left 60 N at 1 m, right 20 N at 3 m
    note: 60 N·m on both sides.
  prompt: A plank lies on a post, right under its middle. Which way does it tip?
  reference_answer: Work out force × distance for each side. The bigger torque goes down.
  difficulty: 2
- key: which-way-it-turns-2
  concept: balanced-torques
  kind: check
  dimension: application
  format: sort
  groups:
    Like the hands of a clock:
    - Down on the right end
    - Up on the left end
    The other way:
    - Down on the left end
    - Up on the right end
    Not at all:
    - Down, right above the pin
  replies:
  - piece: Up on the left end
    note: The left end rises, so the right end sinks. That’s the way a clock turns.
  - piece: Down, right above the pin
    note: The distance is 0, so the torque is 0.
  prompt: A plank can turn around a pin in its middle. Which way does each push turn it?
  reference_answer: 'A torque has a direction as well: with the clock or against it.'
  difficulty: 2
  case_of: which-way-it-turns
- key: which-way-it-turns-3
  concept: balanced-torques
  kind: check
  dimension: application
  format: sort
  groups:
    It’s level:
    - 6 N at 2 cm on the right
    - 12 N at 1 cm on the right
    It isn’t:
    - 4 N at 2 cm on the right
    - 6 N at 2 cm on the left
  replies:
  - piece: 6 N at 2 cm on the left
    note: The size fits, but it turns the stick the same way as the 4 N.
  - piece: 4 N at 2 cm on the right
    note: 12 against 8. The same force needs the same distance.
  prompt: A stick hangs from a string at its middle. On the left, 4 N hang 3 cm from the string. What makes it level?
  reference_answer: 4 × 3 = 12. The right side needs 12 as well. With cm on both sides, you can compare them directly.
  difficulty: 2
  case_of: which-way-it-turns
- key: plank-trouble
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  code:
  - 'right = 0          # N·m'
  - right = right + 20 * 1
  - right = 30 * 2
  - 'print(right)       # 60'
  solved: *id006
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Work out the torque of each crate. Which line forgets the first one?
    reply: Line 3 throws away what line 2 worked out.
  - kind: fix
    ask: Fix it.
    text: right = {{right + 30 * 2}}
    tiles:
    - t: right * 30 * 2
      note: Torques on one side are added, not multiplied.
    - t: right - 30 * 2
      note: Both stand on the same side, so they turn it the same way.
    reply: 20 + 60 = 80 N·m.
    typed:
    - right = 20 * 1 + 30 * 2
    - right += 30 * 2
    - right = 30 * 2 + right
    slips:
    - t: right = 50 * 2
      note: The two don’t stand in the same place.
  - kind: choice
    ask: Where could one crate of 40 N stand instead?
    right:
    - At 2 m, for the same 80 N·m
    wrong:
    - t: At 1.5 m, in the middle of the two
      note: 40 × 1.5 is only 60.
    - t: Nowhere, one can’t replace two
      note: Only the torque counts for the turning.
    reply: 40 × 2 = 80.
  prompt: 'Two crates stand on the right half of a plank: 20 N at 1 m, and 30 N at 2 m. The game sees only one of
    them.'
  reference_answer: Everything on one side turns the plank the same way, so add the torques.
  difficulty: 2
- key: plank-trouble-2
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  code:
  - 'left = 30 * 2    # N·m'
  - 'right = 20 * 3   # N·m'
  - net = left + right
  - 'print(net)       # 120'
  solved: *id006
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Both push down. Do they turn the plank the same way?
    reply: Line 3 adds them as if both stood on one side.
  - kind: fix
    ask: Fix it.
    text: net = {{left - right}}
    tiles:
    - t: left / right
      note: That gives 1. What’s left over should be 0.
    - t: left * right
      note: That’s a huge number, not what’s left over.
    reply: 60 − 60 = 0, so it stays level.
    typed:
    - net = right - left
    - net = -left + right
    - net = 60 - 60
    slips:
    - t: net = left
      note: That’s one side only.
  - kind: choice
    ask: What does net = 0 mean for the plank?
    right:
    - It doesn’t start to turn
    wrong:
    - t: Nothing pushes on it
      note: Both sides push, and the post holds both of them.
    - t: Both sides have the same weight
      note: 30 N and 20 N. Only the torques are equal.
    reply: Like a net force of 0, but for turning.
  prompt: Left and right push down on a plank with the same torque. The game lets it turn all the same.
  reference_answer: Left and right turn it in opposite directions, so subtract.
  difficulty: 2
  case_of: plank-trouble
- key: plank-trouble-3
  concept: balanced-torques
  kind: check
  dimension: application
  format: steps
  code:
  - 'plank = 80 * 1   # left, N·m'
  - 'crate = 40 * 2   # right, N·m'
  - 'print(plank - crate)   # 0'
  solved: *id006
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The Earth pulls the plank down as well
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The plank is much heavier than the crate
      note: That isn’t why it counts. A light plank counts as well.
    reply: Its weight acts at its middle, and the middle isn’t above the post.
  prompt: 'An empty plank of 80 N lies on a post. Its middle is 1 m to the left of the post. A 40 N crate stands
    2 m to the right. A tester says: “You may not count the plank itself!”'
  reference_answer: 'With the post under its middle, you may leave the plank out: its distance is 0. Here it’s 1
    m.'
  difficulty: 2
  case_of: plank-trouble
- key: turn-recall-a
  concept: torque
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Torque is {{force}} × {{distance}} from the turning point, measured at {{a right angle}} to the force.
  decoys:
  - mass
  - time
  - an angle of 45°
  prompt: How do you work out a torque?
  reference_answer: Force times distance, measured at a right angle to the force.
  difficulty: 1
- key: turn-recall-b
  concept: torque
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 10
  tolerance: 0
  unit: N·m
  prompt: You push a wrench with 25 N at a right angle, 0.4 m from the bolt. How big is the torque, in N·m?
  reference_answer: 25 × 0.4 = 10 N·m.
  difficulty: 1
- key: turn-apply-a
  concept: torque
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.3
  tolerance: 0
  unit: m
  prompt: A wheel nut needs 90 N·m. You can push with 300 N at most, at a right angle. How long must your wrench
    be at least, in m?
  reference_answer: 90 ÷ 300 = 0.3 m.
  difficulty: 2
- key: turn-distinguish-a
  concept: torque
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    More torque:
    - The same push, further from the hinges
    - A harder push at the same place
    No torque at all:
    - A pull straight away from the hinges
    - A push right on the hinges
  replies:
  - piece: A pull straight away from the hinges
    note: The line of this pull runs through the hinges, however hard you pull.
  prompt: You want to open a heavy door. What does each change do to the torque?
  reference_answer: More distance at a right angle gives more. A line through the hinges gives none.
  difficulty: 3
- key: turn-transfer-a
  concept: torque
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The one with the thicker handle
    correct: true
  - text: The one with the longer metal rod
    note: That length runs along the line it turns around. It adds no distance at a right angle.
  - text: The one that weighs the most
    note: Your hand turns it, not its weight.
  prompt: A screw sits tight. Three screwdrivers fit it. Which one turns it most easily?
  reference_answer: Your hand grips the edge of the handle. A thicker handle puts it further from the middle line
    of the screw.
  difficulty: 3
- key: level-recall-a
  concept: balanced-torques
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: It stays level if the {{torques}} on both sides are {{equal}}. Each one is the weight times its distance
    from the {{post}}.
  decoys:
  - weights
  - distances
  - ground
  prompt: When does a plank on a post stay level?
  reference_answer: When the torques on both sides are equal.
  difficulty: 1
- key: level-recall-b
  concept: balanced-torques
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: m
  prompt: A plank on a post, right under its middle. On the left, 30 N push down at 2 m. How far out must 20 N push
    down on the right, in m, to keep it level?
  reference_answer: '60 N·m on the left: 60 ÷ 20 = 3 m.'
  difficulty: 1
- key: level-apply-a
  concept: balanced-torques
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: dm
  prompt: A shelf hangs on a rod under its middle. On the left are 10 N at 3 dm and 20 N at 1 dm. On the right,
    one vase weighs 25 N. How many dm from the rod must it stand, so that the shelf stays level?
  reference_answer: 10 × 3 + 20 × 1 = 50, and 50 ÷ 25 = 2 dm.
  difficulty: 2
- key: level-distinguish-a
  concept: balanced-torques
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Level:
    - 40 N at 1 m, 10 N at 4 m
    - 30 N at 2 m, 60 N at 1 m
    Tips:
    - 30 N at 1 m, 30 N at 2 m
    - 10 N at 2 m, 20 N at 4 m
  replies:
  - piece: 30 N at 1 m, 30 N at 2 m
    note: Equal forces, but 30 N·m against 60 N·m.
  - piece: 10 N at 2 m, 20 N at 4 m
    note: More force and more distance on the same side.
  prompt: A plank lies on a post under its middle. Each line says what stands left and right. Does it stay level?
  reference_answer: Compare force × distance, not the forces and not the distances.
  difficulty: 3
- key: level-transfer-a
  concept: balanced-torques
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 60000
  tolerance: 0
  unit: N
  prompt: A tower crane lifts 20,000 N, 30 m out from the tower. On the short arm behind the tower hangs a block
    of concrete, 10 m out. How heavy must it be to balance the load, in N? Leave out the weight of the arms.
  reference_answer: 20,000 × 30 = 600,000 N·m, and 600,000 ÷ 10 = 60,000 N.
  difficulty: 3
- key: level-connect-a
  concept: balanced-torques
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'left = 50 * 2    # N·m'
  - right = 20 * 3
  - push = (left + right) / 4
  - print(push)
  wrong: 3
  fix: push = (left - right) / 4
  decoys:
  - push = (left - right) * 4
  - push = left / 4
  replies:
  - piece: push = left / 4
    note: The 20 N already do part of the work.
  prompt: On a plank, 50 N stand 2 m to the left of the post, and 20 N stand 3 m to the right. You push down 4 m
    to the right until it’s level. That should take 10 N. Fix the wrong line.
  reference_answer: 100 − 60 = 40 N·m are missing on the right, and 40 ÷ 4 = 10 N.
  difficulty: 3
---

## The stubborn bolt {#torque}
<!-- locator: Idea 1 -->
<!-- concept: torque -->
<!-- short -->

Your game gets things that turn: bolts, doors and wheels. So far, a push only moved things along.

<!-- figure: 1 -->

### Move your hand
This bolt needs 12 N·m. N·m is a force in newtons times a distance in meters.

<!-- figure: 2 -->

### Why far out is easier

<!-- figure: 3 -->

<!-- task: closer-to-the-bolt -->

### The pull that did nothing

<!-- figure: 4 -->

<!-- task: measure-at-a-right-angle -->

<!-- task: turning-and-always -->

## Level or not? {#balance}
<!-- locator: Idea 2 -->
<!-- concept: balanced-torques -->
<!-- short -->

### Slide the small crate
The post stands right under the middle of the plank.

<!-- figure: 1 -->

<!-- task: keep-it-level -->

<!-- task: which-way-it-turns -->

### The empty plank that tipped

<!-- figure: 2 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: torque -->
<!-- short -->

<!-- task: wrench-trouble -->

<!-- task: plank-trouble -->

### Tell a friend
How well a push turns something depends on the force **and** on its distance from the turning point. If the torques on both sides are equal, nothing starts to turn.

Next puzzle: you dive to the bottom of a pool, and your ears hurt. What pushes on them, and why only down there?

## Force times distance {#full-torque}
<!-- locator: Full text -->

To turn something, you need a **torque**: the force times its distance from the turning point. The unit is the newton meter, N·m.

A bolt needs 12 N·m. With your hand 0.1 m away, that takes 120 N. At 0.2 m it takes 60 N, and at 0.4 m only 30 N. The wrench doesn’t make you stronger. It puts your push further out.

The distance is measured **at a right angle to the force**: from the turning point to the line along which you push. If you push at a right angle to the wrench, that’s simply the way to your hand. If you pull at a slant, it’s shorter. And if you pull along the wrench, straight away from the bolt, it’s 0. Then nothing turns, however hard you pull.

N·m is also how you’d write force times the way something moves, which is an energy. For torque nobody says joule, because the distance here isn’t a way that something moves.

## Balance {#full-balance}
<!-- locator: Full text -->

A plank lies on a post. What pushes down on the left turns it one way, what pushes down on the right turns it the other way. It **stays level if both torques are equal**.

40 N at 1 m give 40 N·m. So do 20 N at 2 m. A small force far out can hold a big one close in.

If several things stand on one side, add their torques. Distances always count from the turning point, not from the end of the plank.

The tasks take g = 10 m/s², which makes the numbers easy. 9.8 m/s² is closer. For the balance it makes no difference, because g is on both sides.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

We left out the plank itself. That’s fine if the post stands under its middle, because then its own weight has a distance of 0. If the post stands somewhere else, the plank’s weight counts too. For an even plank, it acts at the middle.

Torque tells you whether something **starts** to turn. How quickly it then spins also depends on where its mass sits. A wheel with a heavy rim is harder to get going than a small heavy disk.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Second Condition for Equilibrium](https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium) in College Physics 2e by OpenStax, a free textbook.
- [Balancing Act](https://phet.colorado.edu/en/simulations/balancing-act) by PhET, where you put bricks on a plank and guess which way it tips.
