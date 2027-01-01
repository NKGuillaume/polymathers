---
slug: springs-pull-back
title: Springs and oscillation
objectives:
- Work out how hard a spring pulls, and which way
- Say where a thing on a spring is fastest, and where the force is greatest
- Say why a bigger pull doesn’t make a round take longer
concepts:
- spring-force
- oscillation
exercises:
- key: pull-it-back
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Centimeters into meters first.
  - 'Size: stiffness × stretch. Direction: back toward rest.'
  - Acceleration is net force divided by mass.
  parts:
  - kind: number
    ask: What is the force of the spring on the cart, in N, with its sign?
    right: -10
    reply: −200 × 0.05 = −10. It points to the left, toward rest.
    slips:
    - t: 10
      note: Right size. But which way is rest, seen from the cart?
    - t: -1000
      note: The stiffness is for each meter. Turn the centimeters into meters first.
    - t: 1000
      note: The stiffness is for each meter, so use meters. And look at the sign.
  - kind: number
    ask: So what is its acceleration, in m/s²?
    right: -5
    reply: −10 ÷ 2 = −5.
    slips:
    - t: 5
      note: It points the same way as the force.
    - t: -20
      note: Divide the force by the mass.
  prompt: A cart is tied to a spring. The spring has a stiffness of 200 N/m, and the cart has 2 kg. Right now the
    cart is 5 cm to the right of its place of rest. Right is plus, and nothing rubs.
  reference_answer: '5 cm = 0.05 m. Force: 200 × 0.05 = 10 N, to the left, so −10 N. Acceleration: −10 ÷ 2 = −5
    m/s².'
  difficulty: 2
- key: pull-it-back-2
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Centimeters into meters first.
  - 'Size: stiffness × stretch. Direction: back toward rest.'
  - Acceleration is net force divided by mass.
  parts:
  - kind: number
    ask: What is the force of the spring on the cart, in N, with its sign?
    right: 6
    reply: −300 × (−0.02) = 6. It points to the right, toward rest.
    slips:
    - t: -6
      note: Right size. But which way is rest, seen from the cart?
    - t: 600
      note: The stiffness is for each meter. Turn the centimeters into meters first.
    - t: -600
      note: The stiffness is for each meter, so use meters. And look at the sign.
  - kind: number
    ask: So what is its acceleration, in m/s²?
    right: 2
    reply: 6 ÷ 3 = 2.
    slips:
    - t: -2
      note: It points the same way as the force.
    - t: 18
      note: Divide the force by the mass.
  prompt: A cart sits between a wall and a spring. The spring has a stiffness of 300 N/m, and the cart has 3 kg.
    Right now the cart is 2 cm to the left of its place of rest. Right is plus, and nothing rubs.
  reference_answer: '2 cm = 0.02 m. Force: 300 × 0.02 = 6 N, to the right, so 6 N. Acceleration: 6 ÷ 3 = 2 m/s².'
  difficulty: 2
  case_of: pull-it-back
- key: pull-it-back-3
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Centimeters into meters first.
  - 'Size: stiffness × stretch. Direction: back toward rest.'
  - Acceleration is net force divided by mass.
  parts:
  - kind: number
    ask: What is the force of the spring on the cart, in N, with its sign?
    right: -10
    reply: −50 × 0.2 = −10. It points to the left, toward rest.
    slips:
    - t: 10
      note: Right size. But which way is rest, seen from the cart?
    - t: -1000
      note: The stiffness is for each meter. Turn the centimeters into meters first.
    - t: 1000
      note: The stiffness is for each meter, so use meters. And look at the sign.
  - kind: number
    ask: So what is its acceleration, in m/s²?
    right: -2.5
    reply: −10 ÷ 4 = −2.5.
    slips:
    - t: 2.5
      note: It points the same way as the force.
    - t: -40
      note: Divide the force by the mass.
  prompt: A spring pulls on a toy cart. The spring has a stiffness of 50 N/m, and the cart has 4 kg. Right now the
    cart is 20 cm to the right of its place of rest. Right is plus, and nothing rubs.
  reference_answer: '20 cm = 0.2 m. Force: 50 × 0.2 = 10 N, to the left, so −10 N. Acceleration: −10 ÷ 4 = −2.5
    m/s².'
  difficulty: 2
  case_of: pull-it-back
- key: hang-it-up
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Hanging still means that the forces cancel.
  - Stiffness = force ÷ stretch.
  - Twice the weight would give twice the stretch.
  parts:
  - kind: number
    ask: How stiff is the spring, in N/m?
    right: 500
    reply: 30 N ÷ 0.06 m = 500.
    slips:
    - t: 5
      note: That’s newtons for each centimeter. A meter has 100 of them.
    - t: 50
      note: 'The spring feels the weight: 10 N for each kilogram.'
    - t: 1.8
      note: 'Divide: how many newtons for each meter?'
  - kind: number
    ask: You add 2 kg. How many cm longer than empty is the spring then?
    right: 10
    reply: 50 ÷ 500 = 0.1 m.
    slips:
    - t: 4
      note: That’s how much it grows now. It was stretched before.
    - t: 6
      note: More weight, more stretch.
  prompt: A spring hangs from a hook. With 3 kg on it, hanging still, the spring is 6 cm longer than when it’s empty.
    Take g = 10 m/s².
  reference_answer: 'Hanging still, the spring pulls up as hard as the Earth pulls down: 30 N. 30 ÷ 0.06 = 500 N/m.
    With 5 kg it’s 50 ÷ 500 = 0.1 m.'
  difficulty: 2
- key: hang-it-up-2
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Hanging still means that the forces cancel.
  - Stiffness = force ÷ stretch.
  - Twice the weight would give twice the stretch.
  parts:
  - kind: number
    ask: How stiff is the spring, in N/m?
    right: 400
    reply: 20 N ÷ 0.05 m = 400.
    slips:
    - t: 4
      note: That’s newtons for each centimeter. A meter has 100 of them.
    - t: 40
      note: 'The spring feels the weight: 10 N for each kilogram.'
    - t: 1
      note: 'Divide: how many newtons for each meter?'
  - kind: number
    ask: You add 4 kg. How many cm longer than empty is the spring then?
    right: 15
    reply: 60 ÷ 400 = 0.15 m.
    slips:
    - t: 10
      note: That’s how much it grows now. It was stretched before.
    - t: 5
      note: More weight, more stretch.
  prompt: You hang a bag on a spring. With 2 kg on it, hanging still, the spring is 5 cm longer than when it’s empty.
    Take g = 10 m/s².
  reference_answer: 'Hanging still, the spring pulls up as hard as the Earth pulls down: 20 N. 20 ÷ 0.05 = 400 N/m.
    With 6 kg it’s 60 ÷ 400 = 0.15 m.'
  difficulty: 2
  case_of: hang-it-up
- key: hang-it-up-3
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Hanging still means that the forces cancel.
  - Stiffness = force ÷ stretch.
  - Twice the weight would give twice the stretch.
  parts:
  - kind: number
    ask: How stiff is the spring, in N/m?
    right: 400
    reply: 40 N ÷ 0.1 m = 400.
    slips:
    - t: 4
      note: 'Divide: how many newtons for each meter?'
    - t: 40
      note: 'The spring feels the weight: 10 N for each kilogram.'
  - kind: number
    ask: You add 2 kg. How many cm longer than empty is the spring then?
    right: 15
    reply: 60 ÷ 400 = 0.15 m.
    slips:
    - t: 5
      note: That’s how much it grows now. It was stretched before.
    - t: 10
      note: More weight, more stretch.
  prompt: A lamp hangs on a spring. With 4 kg on it, hanging still, the spring is 10 cm longer than when it’s empty.
    Take g = 10 m/s².
  reference_answer: 'Hanging still, the spring pulls up as hard as the Earth pulls down: 40 N. 40 ÷ 0.1 = 400 N/m.
    With 6 kg it’s 60 ÷ 400 = 0.15 m.'
  difficulty: 2
  case_of: hang-it-up
- key: which-way
  concept: spring-force
  kind: check
  dimension: application
  format: sort
  groups:
    To the left:
    - At 3 cm, moving right
    - At 2 cm, moving left
    To the right:
    - At −3 cm, moving left
    No force:
    - At 0 cm, moving fast to the right
  replies:
  - piece: At 2 cm, moving left
    note: Look only at the place. It’s to the right of rest.
  - piece: At 0 cm, moving fast to the right
    note: At rest length the spring does nothing, however fast the cart is.
  prompt: A cart on a spring. Rest is at 0, and right is plus. Which way does the spring push or pull?
  reference_answer: 'Only the place counts, not the motion: always back toward 0.'
  difficulty: 2
- key: which-way-2
  concept: spring-force
  kind: check
  dimension: application
  format: sort
  groups:
    Up:
    - Pulled 2 cm down, let go
    - 4 cm too low, still sinking
    Down:
    - Pushed 2 cm up, let go
    - 1 cm too high, still rising
    No net force:
    - Just passing its old place
  replies:
  - piece: 4 cm too low, still sinking
    note: It sinks, but it’s below its old place. Which way is back?
  - piece: Just passing its old place
    note: There it hung still, so there the forces cancel.
  prompt: A weight hangs still on a spring. You move it up or down and let go. Which way does the net force on it
    point?
  reference_answer: The net force points back to the place where it hung still, whichever way the weight moves.
  difficulty: 2
  case_of: which-way
- key: which-way-3
  concept: spring-force
  kind: check
  dimension: application
  format: sort
  groups:
    5 N:
    - 25 cm long
    - 15 cm long
    10 N:
    - 30 cm long
    0 N:
    - 20 cm long
  replies:
  - piece: 15 cm long
    note: 'Pressed by 5 cm: it pushes as hard as it pulls when 5 cm longer.'
  - piece: 30 cm long
    note: How much longer than 20 cm is it?
  prompt: A spring of 100 N/m, 20 cm long when nobody pulls. How hard does it pull or push now?
  reference_answer: Take the 20 cm away first. Each 5 cm more or less is 0.05 m × 100 = 5 N.
  difficulty: 2
  case_of: which-way
- key: count-the-rounds
  concept: oscillation
  kind: check
  dimension: application
  format: steps
  solved:
  - How long is one round?
  - Does a wider swing change that?
  - One round is four times the way from the end to the middle.
  parts:
  - kind: number
    ask: How many seconds do 5 rounds take now?
    right: 4
    reply: 'One round: 0.8 s, as before. 5 × 0.8 = 4.'
    slips:
    - t: 8
      note: The way is longer, but it’s faster as well.
    - t: 0.8
      note: That’s one round.
    - t: 2
      note: It is faster, but the way is longer as well.
  - kind: number
    ask: How many cm does it travel in these 5 rounds?
    right: 120
    reply: 'Out to the middle, to the other side, and back: 4 × 6 = 24 cm each round.'
    slips:
    - t: 30
      note: That’s only from the far end to the middle. A round has four such parts.
    - t: 60
      note: That’s with the old pull.
  prompt: A cart swings on a spring. Pulled out 3 cm and let go, it makes 10 rounds in 8 s. Now you pull it out
    6 cm. Nothing rubs, and the spring keeps to its rule.
  reference_answer: 'One round takes 8 ÷ 10 = 0.8 s, however far you pull. 5 rounds: 4 s. In each round it goes
    4 × 6 = 24 cm, so 120 cm.'
  difficulty: 2
- key: count-the-rounds-2
  concept: oscillation
  kind: check
  dimension: application
  format: steps
  solved:
  - How long is one round?
  - Does a wider swing change that?
  - One round is four times the way from the end to the middle.
  parts:
  - kind: number
    ask: How many seconds do 10 rounds take now?
    right: 12
    reply: 'One round: 1.2 s, as before. 10 × 1.2 = 12.'
    slips:
    - t: 24
      note: The way is longer, but it’s faster as well.
    - t: 1.2
      note: That’s one round.
    - t: 6
      note: It is faster, but the way is longer as well.
  - kind: number
    ask: How many cm does it travel in these 10 rounds?
    right: 160
    reply: 'Out to the middle, to the other side, and back: 4 × 4 = 16 cm each round.'
    slips:
    - t: 40
      note: That’s only from the far end to the middle. A round has four such parts.
    - t: 80
      note: That’s with the old pull.
  prompt: A weight bobs on a spring. Pulled out 2 cm and let go, it makes 5 rounds in 6 s. Now you pull it out 4
    cm. Nothing rubs, and the spring keeps to its rule.
  reference_answer: 'One round takes 6 ÷ 5 = 1.2 s, however far you pull. 10 rounds: 12 s. In each round it goes
    4 × 4 = 16 cm, so 160 cm.'
  difficulty: 2
  case_of: count-the-rounds
- key: count-the-rounds-3
  concept: oscillation
  kind: check
  dimension: application
  format: steps
  solved:
  - How long is one round?
  - Does a wider swing change that?
  - One round is four times the way from the end to the middle.
  parts:
  - kind: number
    ask: How many seconds do 8 rounds take now?
    right: 4
    reply: 'One round: 0.5 s, as before. 8 × 0.5 = 4.'
    slips:
    - t: 12
      note: The way is longer, but it’s faster as well.
    - t: 0.5
      note: That’s one round.
    - t: 1.3333
      note: It is faster, but the way is longer as well.
  - kind: number
    ask: How many cm does it travel in these 8 rounds?
    right: 384
    reply: 'Out to the middle, to the other side, and back: 4 × 12 = 48 cm each round.'
    slips:
    - t: 96
      note: That’s only from the far end to the middle. A round has four such parts.
    - t: 192
      note: That’s from one end to the other. Then it has to come back.
    - t: 128
      note: That’s with the old pull.
  prompt: A toy bird bobs on a spring. Pulled out 4 cm and let go, it makes 20 rounds in 10 s. Now you pull it out
    12 cm. Nothing rubs, and the spring keeps to its rule.
  reference_answer: 'One round takes 10 ÷ 20 = 0.5 s, however far you pull. 8 rounds: 4 s. In each round it goes
    4 × 12 = 48 cm, so 384 cm.'
  difficulty: 2
  case_of: count-the-rounds
- key: ends-or-middle
  concept: oscillation
  kind: check
  dimension: application
  format: sort
  groups:
    At the ends:
    - The speed is 0
    - The force is greatest
    In the middle:
    - The speed is greatest
    - The force is 0
  replies:
  - piece: The speed is greatest
    note: All the way in, the spring has made it faster.
  prompt: A cart swings back and forth on a spring. Where is this true?
  reference_answer: The force is big where the speed is 0, and the other way around.
  difficulty: 2
- key: ends-or-middle-2
  concept: oscillation
  kind: check
  dimension: application
  format: sort
  groups:
    From the right to the middle:
    - It gets faster
    - The pull to the left shrinks
    From the middle to the left:
    - It gets slower
    - The push to the right grows
  replies:
  - piece: It gets slower
    note: Past the middle the spring works against the motion.
  - piece: The pull to the left shrinks
    note: Closer to rest, the stretch is smaller.
  prompt: A cart swings on a spring. It’s at the far right, then it goes through the middle to the far left. What
    happens on each part?
  reference_answer: First the force and the motion point the same way, then they don’t.
  difficulty: 2
  case_of: ends-or-middle
- key: ends-or-middle-3
  concept: oscillation
  kind: check
  dimension: application
  format: sort
  groups:
    Longer:
    - A heavier cart
    Shorter:
    - A stiffer spring
    The same:
    - Pulled out twice as far
    - Let go on the left and not on the right
  replies:
  - piece: Pulled out twice as far
    note: Further to go, but faster as well.
  - piece: A heavier cart
    note: The same force changes its velocity more slowly.
  prompt: What does each change do to the time for one round?
  reference_answer: Mass and stiffness decide, not how far you pull.
  difficulty: 2
  case_of: ends-or-middle
- key: true-on-a-spring
  concept: oscillation
  kind: check
  dimension: application
  format: steps
  solved: &id001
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
    reply: The pull changes the speed. It isn’t the speed.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which place breaks it?
    right:
    - 'The far end: greatest pull, speed 0'
    wrong:
    - t: 'The middle: no pull and no speed'
      note: It runs through the middle at full speed.
    - t: 'Halfway in: some pull, and some speed'
      note: Both are between. That doesn’t show which one comes first.
    reply: And in the middle it’s the other way around.
  prompt: '**Claim:** the cart is fastest where the spring pulls hardest.'
  reference_answer: Force goes with the change of velocity. At the far end the change is greatest, and the velocity
    is 0.
  difficulty: 2
- key: true-on-a-spring-2
  concept: oscillation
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
    reply: As long as the spring isn’t pulled too far.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - Twice the way, at twice the speed
    wrong:
    - t: The weight feels lighter further down
      note: The Earth pulls it with the same force everywhere.
    - t: The spring pulls equally hard everywhere
      note: It pulls harder the further you stretch it. That’s why it works.
    reply: So each round takes as long as before.
  prompt: '**Claim:** if you pull a weight on a spring twice as far down, it bobs at the same pace.'
  reference_answer: Twice the stretch is twice the force, so everything happens twice as fast, over twice the way.
  difficulty: 2
  case_of: true-on-a-spring
- key: true-on-a-spring-3
  concept: oscillation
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
      note: Look for one case that breaks it.
    reply: Rest is where the force is 0, not where the motion ends.
    inOrder: *id002
  - kind: choice
    ask: What breaks it?
    right:
    - It arrives there at its greatest speed
    wrong:
    - t: The spring pulls it further out at that moment
      note: At rest length the spring does nothing.
    - t: It gets there only after a very long time
      note: It gets there after a quarter of a round.
    reply: No force means no change, so it runs on.
  prompt: '**Claim:** when a swinging cart reaches its place of rest, it stays there.'
  reference_answer: It stays only if it’s there without any speed.
  difficulty: 2
  case_of: true-on-a-spring
- key: spring-code
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'k = 40     # N/m'
  - place = 0.2
  - force = k * place
  - 'print(force)   # 8.0'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Which way should the force point, and which way does plus 8 point?
    reply: Line 3 pushes the cart away from rest.
  - kind: fix
    ask: Fix it.
    text: force = {{-k * place}}
    tiles:
    - t: k / place
      note: More stretch has to give more force, not less.
    - t: k - place
      note: 'Newtons per meter minus meters: that has no meaning.'
    reply: −40 × 0.2 = −8 N, to the left.
    typed:
    - force = -place * k
    - force = -40 * place
    slips:
    - t: force = abs(k * place)
      note: That’s plus 8 again, away from rest.
  - kind: choice
    ask: Why can’t this cart ever come back?
    right:
    - The further out it is, the harder it’s pushed out
    wrong:
    - t: The spring has no force at all in this game
      note: It has 8 N. They point the wrong way.
    - t: The cart has too much mass for this spring
      note: There’s no mass in this code.
    reply: Each step out makes the next push bigger.
  prompt: A cart is 0.2 m to the right of rest. Right is plus. In the game it flies off the screen.
  reference_answer: A spring pulls back, so the force has the opposite sign of the place.
  difficulty: 2
- key: spring-code-2
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  code:
  - k = 100
  - rest, now = 0.3, 0.35
  - force = k * now
  - 'print(round(force, 2))   # 35.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How far is the spring stretched? Which line uses another number?
    reply: Line 3 takes the whole length.
  - kind: fix
    ask: Fix it.
    text: force = k * {{(now - rest)}}
    tiles:
    - t: rest
      note: Then it would pull with 30 N all the time.
    - t: (now + rest)
      note: Stretch is how much longer it got.
    reply: 0.35 − 0.3 = 0.05 m, and 100 × 0.05 = 5 N. This code gives the size only.
    typed:
    - force = 100 * (now - rest)
    - force = k * (now - 0.3)
    slips:
    - t: force = k * (rest - now)
      note: Right size. But here longer should give a plus.
  - kind: choice
    ask: What would this game show for a spring that nobody pulls?
    right:
    - 30 N, out of nothing
    wrong:
    - t: 0 N, as it should be
      note: It takes the whole length, and that’s 0.3 m.
    - t: 5 N, as it should be now
      note: For 5 N it has to be 5 cm longer.
    reply: 100 × 0.3 = 30. Testing the easy case finds it at once.
  prompt: A spring is 0.3 m long when nobody pulls. Now it’s 0.35 m long and should pull with 5 N. In the game it
    pulls far too hard.
  reference_answer: Stretch is the length now minus the length at rest.
  difficulty: 2
  case_of: spring-code
- key: spring-code-3
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  code:
  - k, mass = 50, 2
  - place, v = 0, 3
  - force = -k * place
  - v = v + force / mass * 0.1
  - 'print(v)   # 3.0'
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
    - No force, so the 3 m/s stay
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The cart will stop a moment later in the middle
      note: It’s already on its way out to the other side.
    reply: Without a force, the velocity doesn’t change.
  prompt: 'A cart swings on a spring. A tester says: “In the middle the force is 0, but the cart is still moving.
    The spring is broken!”'
  reference_answer: At the place of rest the force is 0, so the cart keeps its speed and runs on.
  difficulty: 2
  case_of: spring-code
- key: pulls-recall-a
  concept: spring-force
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The force is stiffness {{times}} stretch, and it points back toward {{rest}}. Twice the stretch gives {{twice}}
    the force.
  decoys:
  - plus
  - the far end
  - four times
  prompt: How hard does a spring pull, and which way?
  reference_answer: Force = −stiffness × stretch.
  difficulty: 1
- key: pulls-recall-b
  concept: spring-force
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 40
  tolerance: 0
  unit: N
  prompt: A spring has a stiffness of 80 N/m. You press it together by 0.5 m. How hard does it push back, in N?
    Give the size only.
  reference_answer: 80 × 0.5 = 40 N. Pressed or stretched, the rule is the same.
  difficulty: 1
- key: pulls-apply-a
  concept: spring-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 15
  tolerance: 0
  unit: N
  prompt: A door closes by a spring of 60 N/m. Open, the spring is 0.25 m longer than at rest. How hard does it
    pull, in N?
  reference_answer: 60 × 0.25 = 15 N.
  difficulty: 2
- key: pulls-distinguish-a
  concept: spring-force
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Grows with the stretch:
    - A rubber band that you pull
    - A mattress that you press
    Grows with the speed:
    - Air against a cyclist
    - Water against a boat
  replies:
  - piece: A mattress that you press
    note: The springs inside get shorter, and they push back harder.
  prompt: Which force grows with what?
  reference_answer: A spring looks at the place. Drag looks at the speed.
  difficulty: 3
- key: pulls-transfer-a
  concept: spring-force
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: Each gram stretches it by the same bit
    correct: true
  - text: Heavy food presses for a longer time
    note: 'Time doesn’t matter: it’s read when everything is still.'
  - text: The spring gets softer with every gram
    note: Then the marks would get further and further apart.
  prompt: The marks on a kitchen scale with a spring inside are all equally far apart. Why?
  reference_answer: Twice the weight, twice the stretch. So equal weights make equal steps.
  difficulty: 3
- key: pulls-connect-a
  concept: spring-force
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - k = 70
  - place = -0.1
  - force = k * place
  - print(round(force, 1))
  wrong: 2
  fix: force = -k * place
  decoys:
  - force = k / place
  - force = place - k
  replies:
  - piece: force = k / place
    note: More stretch has to give more force.
  prompt: A cart is 0.1 m to the left of rest. The spring of 70 N/m should push it to the right with 7 N. Fix the
    wrong line.
  reference_answer: 'The place is minus, so the force has to be plus: −70 × (−0.1) = 7 N.'
  difficulty: 3
- key: rounds-recall-a
  concept: oscillation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: It’s fastest in the {{middle}}, where the force is {{zero}}. At the ends the speed is zero and the force
    is {{greatest}}.
  decoys:
  - smallest
  - corner
  prompt: A cart swings on a spring. Where is it fast, and where is the force big?
  reference_answer: Force and speed take turns.
  difficulty: 1
- key: rounds-recall-b
  concept: oscillation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: A heavier thing takes {{longer}}, a stiffer spring makes it {{shorter}}. How far you {{pull}} makes no difference.
  decoys:
  - the same
  - measure
  prompt: What decides how long one round on a spring takes?
  reference_answer: Mass and stiffness decide.
  difficulty: 1
- key: rounds-apply-a
  concept: oscillation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1.2
  tolerance: 0
  unit: s
  prompt: A cart swings on a spring. It needs 0.3 s from the far right to the middle. How long does one full round
    take, in s?
  reference_answer: 'A round has four such parts: 4 × 0.3 = 1.2 s.'
  difficulty: 2
- key: rounds-distinguish-a
  concept: oscillation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    'Yes':
    - A plucked guitar string
    - A branch after a bird has flown off
    'No':
    - A ball that rolls down a hill
    - The moon on its way around the Earth
  replies:
  - piece: The moon on its way around the Earth
    note: It comes back as well, but there’s no place of rest in the middle of its path.
  prompt: Does the thing swing by itself around a place of rest?
  reference_answer: It needs a place of rest, and a force that always points back to it.
  difficulty: 3
- key: rounds-transfer-a
  concept: oscillation
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: A wider swing takes the same time
    correct: true
  - text: A harder pluck makes the string longer for good
    note: Then it would be out of tune afterward.
  - text: The ear can’t hear any difference in the time
    note: 'It can: other strings sound different.'
  prompt: You pluck a guitar string once gently and once hard. The hard one is louder. Why is the note the same?
  reference_answer: The note is the number of swings per second. Like a spring, the string needs the same time for
    wide and narrow swings.
  difficulty: 3
---

## Pull it further {#further}
<!-- locator: Idea 1 -->
<!-- concept: oscillation -->
<!-- short -->

Your game needs things that bounce back: doors, jump pads, the wheels of a car. They all hang on springs.

<!-- figure: 1 -->

## Back toward rest {#force}
<!-- locator: Idea 2 -->
<!-- concept: spring-force -->
<!-- short -->

### A cart on a spring
First, the force. This spring has a stiffness of 50 N/m.

<!-- figure: 1 -->

<!-- figure: 2 -->

<!-- task: pull-it-back -->

<!-- task: hang-it-up -->

<!-- task: which-way -->

## Back and forth {#swing}
<!-- locator: Idea 3 -->
<!-- concept: oscillation -->
<!-- short -->

### Draw one round

<!-- figure: 2 -->

### The same six seconds

<!-- figure: 3 -->

<!-- task: count-the-rounds -->

### Through the middle

<!-- figure: 4 -->

<!-- task: ends-or-middle -->

<!-- task: true-on-a-spring -->

## Too far {#limit}
<!-- locator: Idea 4 -->
<!-- concept: spring-force -->
<!-- short -->

<!-- figure: 3 -->

<!-- task: spring-code -->

### Tell a friend
A spring pulls back with stiffness × stretch, always toward rest. So a thing on it swings back and forth: fastest in the middle, and always with the same time for one round.

Next puzzle: the force changes all the way, so no simple sum tells you where the cart is in 3 seconds. How does a game find out?

## A spring pulls back {#full-force}
<!-- locator: Full text -->

Every spring has a length at which it does nothing. That’s its place of rest. Pull it longer, and it pulls back. Press it together, and it pushes back. The force is

**force = −stiffness × stretch**

The **stiffness** says how many newtons each meter of stretch takes, in N/m. With 50 N/m, 10 cm of stretch give 50 × 0.1 = 5 N. The minus says that the force points against the stretch, back toward rest. Only the place counts, not which way the thing is moving.

Hang 3 kg on a spring and wait until it’s still. With g = 10 m/s² (9.8 is closer) the spring pulls up with 30 N. If it got 6 cm longer, its stiffness is 30 ÷ 0.06 = 500 N/m.

## Back and forth {#full-swing}
<!-- locator: Full text -->

Pull a cart out and let go. The spring makes it faster and faster until it reaches its place of rest. There the force is 0, but the cart is moving, and without a force the velocity stays. So it runs on. Now the spring works against it, until it stands still on the other side. Then everything happens the other way around. That’s an **oscillation**.

- At the ends: speed 0, greatest force.
- In the middle: greatest speed, force 0.

Pull twice as far, and the cart has twice as far to go. But the force is twice as big as well, so the cart is twice as fast everywhere. Both cancel: one round takes the same time. What does change it is the mass and the stiffness. With 4 times the mass, a round takes twice as long. With 4 times the stiffness, it takes half as long.

If you’d like a formula: the time for one round is 2 × π × √(mass ÷ stiffness).

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Pull a spring too far, and it stays bent. Beyond that limit, twice the stretch no longer gives twice the force.

Real swings also get smaller and smaller, because something always rubs, and the motion ends as heat. And not everything that swings keeps the same time. A child on a swing needs a little longer for a very wide swing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Hooke’s Law: Stress and Strain Revisited](https://openstax.org/books/college-physics-2e/pages/16-1-hookes-law-stress-and-strain-revisited) in College Physics 2e by OpenStax, a free textbook.
- [Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) by PhET, where you hang weights on springs and time the rounds.
