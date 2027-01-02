---
slug: potential-energy
title: Potential energy
objectives:
- Work out the energy stored in height
- Choose where zero is, and keep to it
- Say why the way up makes no difference
concepts:
- potential-energy
exercises:
- key: up-and-down-again
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a 2 kg book goes from 1 m to 4 m.'
  - '3 m higher, and 20 N of weight: 20 × 3 = 60 J more.'
  - 'Then down to 3 m: that’s 1 m lower, so −20 J. How long the way was doesn’t matter.'
  parts:
  - kind: number
    ask: How much potential energy does it gain, in J?
    right: 2500
    reply: 50 × 10 × 5 = 2500.
    slips:
    - t: 4000
      note: It was already 3 m up. How many meters higher does it get?
    - t: 10000
      note: That’s the length of the way. How much higher does it get?
    - t: 250
      note: Don’t forget g, the 10.
  - kind: number
    ask: Then it goes down to 5 m. What’s the change now, in J? A loss counts as minus.
    right: -1500
    reply: 50 × 10 × −3 = −1500.
    slips:
    - t: 1500
      note: Right size. Does it gain or lose on the way down?
    - t: 2500
      note: That’s what it has in the end, counted from the street. What’s the change?
    - t: 1000
      note: That compares with the very beginning. Begin at the top.
  prompt: A skater (50 kg) goes from 3 m to 8 m above the street. The way up is 20 m long. Take g = 10 m/s².
  reference_answer: 'Up by 5 m: 50 × 10 × 5 = 2500 J. Then from 8 m to 5 m, so −3 m: −1500 J.'
  difficulty: 2
- key: up-and-down-again-2
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a 2 kg book goes from 1 m to 4 m.'
  - '3 m higher, and 20 N of weight: 20 × 3 = 60 J more.'
  - 'Then down to 3 m: that’s 1 m lower, so −20 J. How long the way was doesn’t matter.'
  parts:
  - kind: number
    ask: How much potential energy does it gain, in J?
    right: 600
    reply: 2 × 10 × 30 = 600.
    slips:
    - t: 800
      note: It was already 10 m up. How many meters higher does it get?
    - t: 1000
      note: That’s the length of the way. How much higher does it get?
    - t: 60
      note: Don’t forget g, the 10.
  - kind: number
    ask: Then it goes down to 0 m. What’s the change now, in J? A loss counts as minus.
    right: -800
    reply: 2 × 10 × −40 = −800.
    slips:
    - t: 800
      note: Right size. Does it gain or lose on the way down?
    - t: 0
      note: That’s what it has in the end, counted from the street. What’s the change?
    - t: -200
      note: That compares with the very beginning. Begin at the top.
  prompt: A drone (2 kg) goes from 10 m to 40 m above the street. The way up is 50 m long. Take g = 10 m/s².
  reference_answer: 'Up by 30 m: 2 × 10 × 30 = 600 J. Then from 40 m to 0 m, so −40 m: −800 J.'
  difficulty: 2
  case_of: up-and-down-again
- key: up-and-down-again-3
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a 2 kg book goes from 1 m to 4 m.'
  - '3 m higher, and 20 N of weight: 20 × 3 = 60 J more.'
  - 'Then down to 3 m: that’s 1 m lower, so −20 J. How long the way was doesn’t matter.'
  parts:
  - kind: number
    ask: How much potential energy does it gain, in J?
    right: 600
    reply: 12 × 10 × 5 = 600.
    slips:
    - t: 1080
      note: It was already 4 m up. How many meters higher does it get?
    - t: 1800
      note: That’s the length of the way. How much higher does it get?
    - t: 60
      note: Don’t forget g, the 10.
  - kind: number
    ask: Then it goes down to 2 m. What’s the change now, in J? A loss counts as minus.
    right: -840
    reply: 12 × 10 × −7 = −840.
    slips:
    - t: 840
      note: Right size. Does it gain or lose on the way down?
    - t: 240
      note: That’s what it has in the end, counted from the street. What’s the change?
    - t: -240
      note: That compares with the very beginning. Begin at the top.
  prompt: A backpack (12 kg) goes from 4 m to 9 m above the street. The way up is 15 m long. Take g = 10 m/s².
  reference_answer: 'Up by 5 m: 12 × 10 × 5 = 600 J. Then from 9 m to 2 m, so −7 m: −840 J.'
  difficulty: 2
  case_of: up-and-down-again
- key: more-less-or-equal
  concept: potential-energy
  kind: check
  dimension: application
  format: sort
  groups:
    It grows:
    - Up the stairs to the second floor
    - In the lift to the roof
    It shrinks:
    - Down to the cellar
    It stays:
    - Along the hall
    - Around a table and back
  replies:
  - piece: Along the hall
    note: No meter up or down, so no change.
  - piece: In the lift to the roof
    note: It doesn’t matter who lifts it. It gets higher.
  prompt: You carry a bag through a building. What happens to its potential energy?
  reference_answer: Only up and down count. The way to the side changes nothing.
  difficulty: 2
- key: more-less-or-equal-2
  concept: potential-energy
  kind: check
  dimension: application
  format: sort
  groups:
    200 J:
    - 2 kg, 10 m up
    - 10 kg, 2 m up
    400 J:
    - 4 kg, 10 m up
    - 20 kg, 2 m up
  replies:
  - piece: 10 kg, 2 m up
    note: 5 times the mass at a fifth of the height.
  - piece: 20 kg, 2 m up
    note: 20 × 10 × 2.
  prompt: All heights are counted from the floor, with g = 10 m/s². How much potential energy is stored?
  reference_answer: mass × 10 × height. Half the mass at twice the height stores the same.
  difficulty: 2
  case_of: more-less-or-equal
- key: more-less-or-equal-3
  concept: potential-energy
  kind: check
  dimension: application
  format: sort
  groups:
    It changes:
    - The energy of a box on a shelf
    - The height of that shelf, as a number
    It stays:
    - What the box gains from the floor to the shelf
    - Which of two shelves is higher
  replies:
  - piece: What the box gains from the floor to the shelf
    note: Both numbers grow by the same amount, so the difference stays.
  prompt: You move the zero from the street to the cellar. What changes?
  reference_answer: Every height gets the same number added. Differences don’t notice.
  difficulty: 2
  case_of: more-less-or-equal
- key: pick-a-zero
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 1 kg cup, 2 m above the floor or 1 m below it.'
  - 'From the floor: 10 × 2 = 20 J, and 10 × −1 = −10 J.'
  - 'From the lower spot, the cup on top is 3 m up: 30 J.'
  parts:
  - kind: number
    ask: Its potential energy on the roof, in J?
    right: 600
    reply: 5 × 10 × 12 = 600.
    slips:
    - t: 750
      note: Count only from the street up.
    - t: 60
      note: Don’t forget g, the 10.
  - kind: number
    ask: And in the cellar, in J?
    right: -150
    reply: 5 × 10 × −3 = −150.
    slips:
    - t: 150
      note: Right size. Is it above or below the street?
    - t: 0
      note: Zero is at the street, not here.
  - kind: number
    ask: Now count from the lower place instead. How much does it have on the roof, in J?
    right: 750
    reply: 5 × 10 × 15 = 750.
    slips:
    - t: 600
      note: That’s the old number. The zero is lower now, so the height is bigger.
    - t: 450
      note: How many meters is it from the lower place to the upper one?
  prompt: 'A bucket (5 kg) can be at two places: on the roof, 12 m above the street, or in the cellar, 3 m below
    the street. Count heights from the street. Take g = 10 m/s².'
  reference_answer: 600 J at the upper place, −150 J at the lower one. From one to the other it’s 15 m, so 750 J,
    wherever zero is.
  difficulty: 2
- key: pick-a-zero-2
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 1 kg cup, 2 m above the floor or 1 m below it.'
  - 'From the floor: 10 × 2 = 20 J, and 10 × −1 = −10 J.'
  - 'From the lower spot, the cup on top is 3 m up: 30 J.'
  parts:
  - kind: number
    ask: Its potential energy on the deck of its ship, in J?
    right: 1000
    reply: 20 × 10 × 5 = 1000.
    slips:
    - t: 7000
      note: Count only from the water up.
    - t: 100
      note: Don’t forget g, the 10.
  - kind: number
    ask: And on the sea floor, in J?
    right: -6000
    reply: 20 × 10 × −30 = −6000.
    slips:
    - t: 6000
      note: Right size. Is it above or below the water?
    - t: 0
      note: Zero is at the water, not here.
  - kind: number
    ask: Now count from the lower place instead. How much does it have on the deck of its ship, in J?
    right: 7000
    reply: 20 × 10 × 35 = 7000.
    slips:
    - t: 1000
      note: That’s the old number. The zero is lower now, so the height is bigger.
    - t: -5000
      note: How many meters is it from the lower place to the upper one?
  prompt: 'A diving robot (20 kg) can be at two places: on the deck of its ship, 5 m above the water, or on the
    sea floor, 30 m below the water. Count heights from the water. Take g = 10 m/s².'
  reference_answer: 1000 J at the upper place, −6000 J at the lower one. From one to the other it’s 35 m, so 7000
    J, wherever zero is.
  difficulty: 2
  case_of: pick-a-zero
- key: pick-a-zero-3
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a 1 kg cup, 2 m above the floor or 1 m below it.'
  - 'From the floor: 10 × 2 = 20 J, and 10 × −1 = −10 J.'
  - 'From the lower spot, the cup on top is 3 m up: 30 J.'
  parts:
  - kind: number
    ask: Its potential energy on the tower, in J?
    right: 6000
    reply: 60 × 10 × 10 = 6000.
    slips:
    - t: 8400
      note: Count only from the water up.
    - t: 600
      note: Don’t forget g, the 10.
  - kind: number
    ask: And at the bottom of the pool, in J?
    right: -2400
    reply: 60 × 10 × −4 = −2400.
    slips:
    - t: 2400
      note: Right size. Is it above or below the water?
    - t: 0
      note: Zero is at the water, not here.
  - kind: number
    ask: Now count from the lower place instead. How much does it have on the tower, in J?
    right: 8400
    reply: 60 × 10 × 14 = 8400.
    slips:
    - t: 6000
      note: That’s the old number. The zero is lower now, so the height is bigger.
    - t: 3600
      note: How many meters is it from the lower place to the upper one?
  prompt: 'A diver (60 kg) can be at two places: on the tower, 10 m above the water, or at the bottom of the pool,
    4 m below the water. Count heights from the water. Take g = 10 m/s².'
  reference_answer: 6000 J at the upper place, −2400 J at the lower one. From one to the other it’s 14 m, so 8400
    J, wherever zero is.
  difficulty: 2
  case_of: pick-a-zero
- key: true-for-height
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “at sea level, a stone has no energy to give.”'
  - Next to a well, it can still fall 10 m. So the claim breaks.
  - Zero is a choice. What counts is how far something can move up or down.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Where you begin makes no difference.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The mass, g and the difference are the same
    wrong:
    - t: The box is heavier on the 9th floor, but the lift is shorter
      note: Its weight is practically the same, and 1 m is 1 m.
    - t: Both floors are equally high
      note: They don’t. But the difference is 1 m both times.
    reply: mass × 10 × 1, here and there.
  prompt: '**Claim:** lifting a box by 1 m stores the same energy on the ground floor and on the 9th floor.'
  reference_answer: Only the difference counts, and it’s 1 m both times.
  difficulty: 2
- key: true-for-height-2
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “at sea level, a stone has no energy to give.”'
  - Next to a well, it can still fall 10 m. So the claim breaks.
  - Zero is a choice. What counts is how far something can move up or down.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The way isn’t in the rule at all.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - A ladder and a long ramp to the same roof
    wrong:
    - t: A ladder to the first floor, a ramp to the roof
      note: These end at different heights.
    - t: Two ladders of the same length to the same roof
      note: Equal ways, equal heights. That doesn’t test the claim.
    reply: One way is much longer, and both end equally high.
  prompt: '**Claim:** a longer way to the top stores more energy.'
  reference_answer: Only the height difference counts.
  difficulty: 2
  case_of: true-for-height
- key: true-for-height-3
  case_of: true-for-height
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “at sea level, a stone has no energy to give.”'
  - Next to a well, it can still fall 10 m. So the claim breaks.
  - Zero is a choice. What counts is how far something can move up or down.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: “0” is only where you chose to begin.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which place breaks it?
    right:
    - At the edge of a hole, 2 m deep
    wrong:
    - t: In the middle of a wide, flat field
      note: There’s nowhere lower to go, so the claim fits.
    - t: On a level floor made of very hard stone
      note: It can’t get any lower there, so the claim fits.
    reply: It can still fall 2 m, and lose mass × 10 × 2.
  prompt: '**Claim:** a box that lies on the ground can’t lose any more potential energy.'
  reference_answer: Zero isn’t the end. Something lower gives a number below zero.
  difficulty: 2
- key: height-code
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  code:
  - m, g = 4, 10
  - 'floor = 10  # m above the street'
  - 'shelf = 2   # m above the floor'
  - gain = m * g * (shelf - floor)
  - print(gain)
  solved:
  - 'A smaller one: a 1 kg cup on a table, 1 m above the floor, and the floor is 5 m above the street.'
  - From the floor the gain is 10 × 1 = 10 J. From the street it’s 10 × (6 − 5) = 10 J, too.
  - 'Mix the two and you get 10 × (1 − 5) = −40. So ask for each height: counted from where?'
  parts:
  - kind: number
    ask: What does it print?
    right: -320
    slips:
    - t: 80
      note: That’s the real gain. Where is each height counted from?
    - t: 320
      note: 'Shelf minus floor: 2 − 10.'
    reply: 4 × 10 × (2 − 10) = −320. The real gain is 4 × 10 × 2 = 80 J.
  - kind: choice
    ask: Which rule does the code break?
    right:
    - Count all heights from one zero
    wrong:
    - t: Always count heights from the street
      note: The floor is just as good, if you use it for everything.
    - t: Energy can never be minus
      note: It can, below the zero you chose.
    reply: One height counts from the street, the other from the floor. You may choose the zero, but only once for
      each sum.
  prompt: A 4 kg vase goes from the floor to a shelf, 2 m higher. The flat is 10 m above the street. Read the code
    before you run it.
  reference_answer: The shelf is 2 m above the floor, so the gain is 4 × 10 × 2 = 80 J.
  difficulty: 2
- key: height-code-2
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  code:
  - 'mass = 30   # kg'
  - 'height = 4  # m'
  - energy = mass * height
  - print(energy)
  solved:
  - 'A smaller one: a 1 kg cup on a table, 1 m above the floor, and the floor is 5 m above the street.'
  - From the floor the gain is 10 × 1 = 10 J. From the street it’s 10 × (6 − 5) = 10 J, too.
  - 'Mix the two and you get 10 × (1 − 5) = −40. So ask for each height: counted from where?'
  parts:
  - kind: number
    ask: What does it print?
    right: 120
    slips:
    - t: 1200
      note: That’s the real energy. Which number is missing in line 3?
    - t: 34
      note: Line 3 multiplies.
    reply: 30 × 4 = 120. The real energy is 30 × 10 × 4 = 1200 J.
  - kind: choice
    ask: What did the code leave out?
    right:
    - How hard the Earth pulls
    wrong:
    - t: How long the lift took
      note: Energy stored in height doesn’t ask for the time.
    - t: How long the way up was
      note: Only the 4 m of height count.
    reply: Without g it’s only kilograms times meters. That’s not a joule.
  prompt: A 30 kg sack goes up 4 m. Read the code before you run it.
  reference_answer: Potential energy = mass × g × height.
  difficulty: 2
  case_of: height-code
- key: height-code-3
  concept: potential-energy
  kind: check
  dimension: application
  format: steps
  code:
  - mass = 2
  - 'height = -15   # m, from the street'
  - energy = mass * 10 * height
  - print(energy)
  solved:
  - 'A smaller one: a 1 kg cup on a table, 1 m above the floor, and the floor is 5 m above the street.'
  - From the floor the gain is 10 × 1 = 10 J. From the street it’s 10 × (6 − 5) = 10 J, too.
  - 'Mix the two and you get 10 × (1 − 5) = −40. So ask for each height: counted from where?'
  parts:
  - kind: number
    ask: What does it print?
    right: -300
    slips:
    - t: 300
      note: Look at the sign of the height in line 2.
    - t: -30
      note: Don’t forget the 10.
    reply: 2 × 10 × −15 = −300.
  - kind: choice
    ask: 'A tester says: “Energy can’t be minus!” What do you answer?'
    right:
    - It hangs below the chosen zero
    wrong:
    - t: You’re right, it should be 300 J
      note: That’s a lamp 15 m above the street.
    - t: You’re right, it should be 0 J
      note: That’s a lamp right at the street.
    reply: Zero is at the street here. To bring the lamp up there, you’d have to give it 300 J.
  prompt: A lamp of 2 kg hangs in a mine, 15 m below the street. Read the code before you run it.
  reference_answer: −300 J means 300 J less than at street level. Lift the lamp to the street, and it has 0 J.
  difficulty: 2
  case_of: height-code
- key: store-recall-1
  concept: potential-energy
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'A friend lifts a 5 kg box by 2 m and writes: 5 × 2 = 10 J.'
  reference_answer: mass × g × height = 5 × 10 × 2 = 100 J.
  difficulty: 1
  format: blanks
  text: Kilograms aren’t a force. The Earth pulls the box with {{50 N}}, and that times {{2 m}} makes {{100 J}}.
  decoys:
  - 5 N
  - 10 J
- key: store-recall-2
  concept: potential-energy
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 60
  tolerance: 0
  unit: J
  prompt: A 3 kg cat jumps onto a wall, 2 m up. How much potential energy does it gain, in J? Take g = 10 m/s².
  reference_answer: 3 × 10 × 2 = 60 J.
  difficulty: 1
- key: store-recall-3
  concept: potential-energy
  kind: end_check
  stage: recall
  dimension: application
  prompt: A 4 kg box lies on the street. On Monday your game counts heights from the street, on Tuesday from a cellar,
    3 m lower. Take g = 10 m/s².
  reference_answer: A new zero changes every height, but not the difference between two heights.
  difficulty: 1
  format: blanks
  text: On Monday the box has {{0 J}}, on Tuesday {{120 J}}. If you lift it by 1 m, it gains {{40 J}} on both days.
  decoys:
  - −120 J
  - 160 J
- key: store-apply-1
  concept: potential-energy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 150
  tolerance: 0
  unit: kJ
  prompt: A 60 kg hiker starts at 1200 m above the sea and reaches a hut at 1450 m. How much potential energy did
    the hiker gain, in kJ? Take g = 10 m/s².
  reference_answer: '250 m higher: 60 × 10 × 250 = 150,000 J, and that’s 150 kJ.'
  difficulty: 2
- key: store-apply-2
  concept: potential-energy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 8
  tolerance: 0
  unit: m
  prompt: Lifting a 300 kg beam stores 24,000 J in it. How many meters higher is the beam? Take g = 10 m/s².
  reference_answer: 24,000 ÷ 3000 N = 8 m.
  difficulty: 2
- key: store-distinguish-1
  concept: potential-energy
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Only potential:
    - A parked car on a hill
    - An apple on a branch
    Only kinetic:
    - A ball rolling over level ground
    Both:
    - A bird flying over the trees
  replies:
  - piece: A bird flying over the trees
    note: It’s high up, and it moves.
  - piece: An apple on a branch
    note: It hangs still, but it’s above the ground.
  prompt: Count heights from the ground. Which kind of energy does each thing have?
  reference_answer: High up means potential, moving means kinetic. A thing can have both.
  difficulty: 3
- key: store-transfer-1
  concept: potential-energy
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 2000
  tolerance: 0
  unit: kg
  prompt: A lake lies 50 m above a power station. How many kilograms of water must come down to give 1,000,000 J?
    Take g = 10 m/s².
  reference_answer: Each kilogram gives 10 × 50 = 500 J, so it takes 2000 kg. A lake on a hill is a store of energy.
  difficulty: 3
- key: store-connect-1
  concept: potential-energy
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - mass, ramp, up = 5, 12, 3
  - gain = mass * 10 * ramp
  - print(gain)
  wrong: 1
  fix: gain = mass * 10 * up
  decoys:
  - gain = mass * up
  - gain = mass * 10 * (ramp - up)
  replies:
  - piece: gain = mass * up
    note: 'g is missing: that’s only 15.'
  - piece: gain = mass * 10 * (ramp - up)
    note: Only the height counts, and it’s 3 m.
  prompt: A 5 kg crate goes up a ramp that is 12 m long and 3 m high. It should gain 150 J. Fix the wrong line.
  reference_answer: 5 × 10 × 3 = 150 J. The length of the ramp doesn’t come in.
  difficulty: 3
---

## Energy in the height {#store}
<!-- locator: Idea 1 -->
<!-- concept: potential-energy -->
<!-- short -->

A skater waits at the top of a ramp. Nothing moves, and yet there’s energy in store. How much?

<!-- figure: 1 -->

### Two ways up
Both ways, seen from the side.

<!-- figure: 2 -->

<!-- task: up-and-down-again -->

<!-- task: more-less-or-equal -->

## Where is zero? {#zero}
<!-- locator: Idea 2 -->
<!-- concept: potential-energy -->
<!-- short -->

### Move the zero
A pot of 2 kg stands on a shelf, 2 m above the floor of a flat. But height above what?

<!-- figure: 3 -->

<!-- task: pick-a-zero -->

### The crate on the slope

<!-- figure: 4 -->

<!-- task: true-for-height -->

### Very far up

<!-- figure: 5 -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: potential-energy -->
<!-- short -->

<!-- task: height-code -->

### Tell a friend
Height stores energy: mass × g × height. Choose where zero is, then keep to it. Only the difference in height counts, never the way.

Next puzzle: you hold a heavy box for ten minutes. Your arms shake. How much energy did you give the box?

## Stored in the height {#full-store}
<!-- locator: Full text -->

Lift a thing, and it can give something back later: it can fall, roll or pull on a rope. The energy stored in its height is **potential energy**:

**mass × g × height**

Mass × g is the weight in newtons. Times the height in meters, that gives joules. A 50 kg skater on a platform 3 m up has stored 50 × 10 × 3 = 1500 J. We use g = 10 m/s² here, and 9.8 is closer.

The way up makes no difference. A ladder and a long slope to the same platform store the same, because gravity pulls straight down. Meters to the side don’t count.

## You choose the zero {#full-zero}
<!-- locator: Full text -->

Height above what? That’s up to you: the street, the floor, the sea. A pot of 2 kg on a shelf 12 m above the street has 240 J counted from the street, and 40 J counted from a floor that is 10 m up. Neither number is wrong.

What counts is the **difference**. From the floor to the shelf it’s 40 J, with any zero. So choose one that makes the sum easy, and use it for every height in that sum.

Below your zero, potential energy is a minus number. A lamp in a mine has less than one on the street, and that’s all the minus says.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The rule takes g as the same all the way up. For houses, hills and planes that’s close enough. The space station is 400 km up, and gravity is about 11% weaker there. For 1 kg, the rule gives 3.9 million joules and the real value is 3.7 million.

One more thing: the energy belongs to the thing and the Earth together. Without the Earth’s pull, there would be nothing to store.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Gravitational Potential Energy](https://openstax.org/books/college-physics-2e/pages/7-3-gravitational-potential-energy) in College Physics 2e by OpenStax, a free textbook.
