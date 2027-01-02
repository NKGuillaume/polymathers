---
slug: checking-units
title: Checking units
objectives:
- Throw out a wrong formula by its units alone
- Say what a unit check can’t see
- Test a formula with one easy case
concepts:
- unit-checking
- what-units-miss
exercises:
- key: which-unit-comes-out
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: price = apples × dollars per apple.'
  - 'Swap in the units: apples × dollars ÷ apples. The apples cancel, and dollars remain.'
  - Dividing would leave apples × apples ÷ dollars. That’s no price.
  parts:
  - kind: choice
    ask: What unit comes out on the right?
    right:
    - m²/s
    wrong:
    - t: s
      note: That’s what should come out. Multiply m by m/s.
    - t: m/s
      note: There’s one more m from the distance.
    reply: m × m/s = m²/s. That’s not a time.
  - kind: choice
    ask: Which one gives seconds?
    right:
    - distance ÷ velocity
    wrong:
    - t: velocity ÷ distance
      note: That gives 1/s.
    - t: distance + velocity
      note: Meters and m/s can’t be added.
    reply: 'm ÷ (m/s) = s: the meters cancel.'
  prompt: 'A teammate writes: time = distance × velocity.'
  reference_answer: Distance times velocity has the unit m²/s, so it can’t be a time. Distance divided by velocity
    leaves seconds.
  difficulty: 2
- key: which-unit-comes-out-2
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: price = apples × dollars per apple.'
  - 'Swap in the units: apples × dollars ÷ apples. The apples cancel, and dollars remain.'
  - Dividing would leave apples × apples ÷ dollars. That’s no price.
  parts:
  - kind: choice
    ask: What unit comes out on the right?
    right:
    - m/s³
    wrong:
    - t: m/s
      note: That’s what should come out. Dividing puts one more s below.
    - t: m
      note: 'The seconds don’t cancel: they all stand below.'
    reply: m/s² ÷ s = m/s³. That’s not a velocity.
  - kind: choice
    ask: Which one gives m/s?
    right:
    - acceleration × time
    wrong:
    - t: time ÷ acceleration
      note: That gives s³/m.
    - t: acceleration × distance
      note: That gives m²/s².
    reply: 'm/s² × s = m/s: one s cancels.'
  prompt: 'A teammate writes: velocity = acceleration ÷ time.'
  reference_answer: Dividing by the time adds another s below. Multiplying takes one away and leaves m/s.
  difficulty: 2
  case_of: which-unit-comes-out
- key: which-unit-comes-out-3
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: price = apples × dollars per apple.'
  - 'Swap in the units: apples × dollars ÷ apples. The apples cancel, and dollars remain.'
  - Dividing would leave apples × apples ÷ dollars. That’s no price.
  parts:
  - kind: choice
    ask: What unit comes out on the right?
    right:
    - m²/s³
    wrong:
    - t: m/s²
      note: That needs only one velocity on top.
    - t: m²/s²
      note: Don’t forget to divide by the time.
    reply: m²/s² ÷ s = m²/s³. That’s not an acceleration.
  - kind: choice
    ask: Which one gives m/s²?
    right:
    - velocity × velocity ÷ distance
    wrong:
    - t: velocity × time × acceleration
      note: That gives m²/s².
    - t: distance ÷ time
      note: That gives m/s.
    reply: m²/s² ÷ m = m/s². You’ll meet that one again when things go in circles.
  prompt: 'A teammate writes: acceleration = velocity × velocity ÷ time.'
  reference_answer: The units reject the first formula. Divided by a distance instead, they fit.
  difficulty: 2
  case_of: which-unit-comes-out
- key: fits-or-not
  concept: unit-checking
  kind: check
  dimension: application
  format: sort
  groups:
    The units fit:
    - x = v × t
    - v = a × t
    Must be wrong:
    - x = a × t
    - v = x × t
  replies:
  - piece: x = a × t
    note: m/s² × s = m/s, which is a velocity.
  - piece: v = x × t
    note: m × s isn’t m/s. Divide instead.
  prompt: x is a distance, v a velocity, a an acceleration, t a time. Check only the units.
  reference_answer: Swap the letters for units. If the sides differ, you can throw the formula out.
  difficulty: 2
- key: fits-or-not-2
  concept: unit-checking
  kind: check
  dimension: application
  format: sort
  groups:
    Can be added:
    - x + v × t
    - v + a × t
    Can’t be added:
    - x + v
    - v × t + a
  replies:
  - piece: v × t + a
    note: 'Meters plus m/s²: two different things.'
  - piece: v + a × t
    note: a × t is a velocity as well.
  prompt: x is a distance, v a velocity, a an acceleration, t a time. Which sums make sense?
  reference_answer: You can only add things with the same unit. Meters plus seconds is nothing at all.
  difficulty: 2
  case_of: fits-or-not
- key: fits-or-not-3
  concept: unit-checking
  kind: check
  dimension: application
  format: sort
  groups:
    Comes out in s:
    - x ÷ v
    - v ÷ a
    Something else:
    - v ÷ x
    - a ÷ v
  replies:
  - piece: v ÷ a
    note: 'm/s ÷ m/s² = s: how long it takes to gain that velocity.'
  - piece: v ÷ x
    note: That’s 1/s, a time turned upside down.
  prompt: x is a distance, v a velocity, a an acceleration. Which could be a time?
  reference_answer: Work out the unit of each. Only seconds can be a time.
  difficulty: 2
  case_of: fits-or-not
- key: caught-or-missed
  concept: what-units-miss
  kind: check
  dimension: application
  format: sort
  groups:
    Units catch it:
    - Multiplied by the time twice
    - Added seconds to meters
    Units miss it:
    - Left out a factor of 1/2
    - Lost a minus sign
  replies:
  - piece: Left out a factor of 1/2
    note: 1/2 is a plain number. It has no unit.
  - piece: Lost a minus sign
    note: −3 m and 3 m are both meters.
  prompt: Which of these mistakes does a unit check catch?
  reference_answer: Units see what kind of thing comes out. They don’t see how much, or which way.
  difficulty: 2
- key: caught-or-missed-2
  concept: what-units-miss
  kind: check
  dimension: application
  format: sort
  groups:
    Units catch it:
    - Gave the distance instead
    - Gave the acceleration instead
    Units miss it:
    - Gave the top speed, not the average
    - Gave twice the right value
  replies:
  - piece: Gave the top speed, not the average
    note: Both are in m/s. The unit can’t tell them apart.
  prompt: The answer should be a velocity. Which mistakes does a unit check catch?
  reference_answer: Two different things can share a unit. Then only a test with numbers helps.
  difficulty: 2
  case_of: caught-or-missed
- key: caught-or-missed-3
  concept: what-units-miss
  kind: check
  dimension: application
  format: sort
  groups:
    Units are enough:
    - “This formula is wrong”
    - “These two can’t be added”
    Needs more:
    - “This formula is right”
    - “This number is big enough”
  replies:
  - piece: “This formula is right”
    note: x = 5 × v × t fits as well, and is wrong.
  prompt: A teammate checked these claims by units only. What may they say?
  reference_answer: A mismatch proves a mistake. A match proves nothing yet.
  difficulty: 2
  case_of: caught-or-missed
- key: try-an-easy-case
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: from rest, 2 m/s more each second, for 1 s.'
  - The formula a × t × t gives 2 m.
  - 'By hand: from 0 to 2 m/s, so 1 m/s on average, for 1 s. That’s 1 m, half as much.'
  parts:
  - kind: number
    ask: What does the formula give, in m?
    right: 32
    reply: '2 × 4 × 4 = 32. And the unit is fine: meters.'
    slips:
    - t: 8
      note: That’s a × t. Multiply by the time once more.
    - t: 16
      note: That’s the true distance already. What does the formula say, as it stands?
  - kind: number
    ask: How far does it really get, in m? Use the average velocity.
    right: 16
    reply: 'From 0 to 8 m/s the average is 4 m/s: 4 × 4 = 16.'
    slips:
    - t: 32
      note: That needs 8 m/s from the very start.
    - t: 4
      note: That’s the average velocity. Keep it up for 4 s.
    - t: 8
      note: That’s the velocity at the end.
  prompt: 'A kart starts from rest and gains 2 m/s every second, for 4 s. A teammate writes: distance = a × t ×
    t.'
  reference_answer: 'The formula gives 32 m. The average velocity is 4 m/s, so the real distance is 16 m: half as
    much.'
  difficulty: 2
- key: try-an-easy-case-2
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: from rest, 2 m/s more each second, for 1 s.'
  - The formula a × t × t gives 2 m.
  - 'By hand: from 0 to 2 m/s, so 1 m/s on average, for 1 s. That’s 1 m, half as much.'
  parts:
  - kind: number
    ask: What does the formula give, in m?
    right: 36
    reply: '4 × 3 × 3 = 36. And the unit is fine: meters.'
    slips:
    - t: 12
      note: That’s a × t. Multiply by the time once more.
    - t: 18
      note: That’s the true distance already. What does the formula say, as it stands?
  - kind: number
    ask: How far does it really get, in m? Use the average velocity.
    right: 18
    reply: 'From 0 to 12 m/s the average is 6 m/s: 6 × 3 = 18.'
    slips:
    - t: 36
      note: That needs 12 m/s from the very start.
    - t: 6
      note: That’s the average velocity. Keep it up for 3 s.
    - t: 12
      note: That’s the velocity at the end.
  prompt: 'A sled starts from rest and gains 4 m/s every second, for 3 s. A teammate writes: distance = a × t ×
    t.'
  reference_answer: 'The formula gives 36 m. The average velocity is 6 m/s, so the real distance is 18 m: half as
    much.'
  difficulty: 2
  case_of: try-an-easy-case
- key: try-an-easy-case-3
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: from rest, 2 m/s more each second, for 1 s.'
  - The formula a × t × t gives 2 m.
  - 'By hand: from 0 to 2 m/s, so 1 m/s on average, for 1 s. That’s 1 m, half as much.'
  parts:
  - kind: number
    ask: What does the formula give, in m?
    right: 100
    reply: '1 × 10 × 10 = 100. And the unit is fine: meters.'
    slips:
    - t: 10
      note: That’s a × t. Multiply by the time once more.
    - t: 50
      note: That’s the true distance already. What does the formula say, as it stands?
  - kind: number
    ask: How far does it really get, in m? Use the average velocity.
    right: 50
    reply: 'From 0 to 10 m/s the average is 5 m/s: 5 × 10 = 50.'
    slips:
    - t: 100
      note: That needs 10 m/s from the very start.
    - t: 5
      note: That’s the average velocity. Keep it up for 10 s.
    - t: 10
      note: That’s the velocity at the end.
  prompt: 'A train starts from rest and gains 1 m/s every second, for 10 s. A teammate writes: distance = a × t
    × t.'
  reference_answer: 'The formula gives 100 m. The average velocity is 5 m/s, so the real distance is 50 m: half
    as much.'
  difficulty: 2
  case_of: try-an-easy-case
- key: what-a-match-means
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if two prices are in dollars, they’re equal.”'
  - 'A 2 dollar tea and a 9 dollar lunch break it. The same unit only says: the same kind of thing.'
  - Look for a pair where the unit fits and the amount is off.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: No test run needed.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - A distance can never equal something that isn’t one
    wrong:
    - t: Units are always written wrongly
      note: Here we check them, and they’re right.
    - t: Such formulas give numbers that are too big
      note: They can give any number.
    reply: 5 m can’t be the same as 5 s, whatever the numbers say.
  prompt: '**Claim:** if the units on both sides differ, the formula is wrong.'
  reference_answer: Two sides that measure different things can’t be equal. That’s why the check is so quick.
  difficulty: 2
- key: what-a-match-means-2
  case_of: what-a-match-means
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if two prices are in dollars, they’re equal.”'
  - 'A 2 dollar tea and a 9 dollar lunch break it. The same unit only says: the same kind of thing.'
  - Look for a pair where the unit fits and the amount is off.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: A match is only the first hurdle.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which formula breaks it?
    right:
    - distance = 7 × velocity × time
    wrong:
    - t: distance = velocity + time
      note: Its units don’t match, so the claim says nothing about it.
    - t: distance = velocity × time
      note: Its units match and it’s right. That fits.
    reply: Meters on both sides, and seven times too far.
  prompt: '**Claim:** if the units on both sides match, the formula is right.'
  reference_answer: Units can’t see plain numbers. Any factor in front slips through.
  difficulty: 2
- key: what-a-match-means-3
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if two prices are in dollars, they’re equal.”'
  - 'A 2 dollar tea and a 9 dollar lunch break it. The same unit only says: the same kind of thing.'
  - Look for a pair where the unit fits and the amount is off.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one run that breaks it.
    reply: The same unit is needed, and not enough.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - Your height and the length of a road
    wrong:
    - t: 2 m and 3 s
      note: These don’t share a unit, so the claim says nothing about them.
    - t: 3 m walked to the right, then 2 m more
      note: 5 m walked. That’s useful, so it fits.
    reply: Both are in meters, and the sum answers no question.
  prompt: '**Claim:** two numbers with the same unit can always be added to something useful.'
  reference_answer: Units let you add. Whether it makes sense, only the story tells.
  difficulty: 2
  case_of: what-a-match-means
- key: mixed-up-units
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'distance = 100   # m'
  - 'v = 5            # m/s'
  - wait = distance * v
  - 'print(wait)      # 500'
  solved:
  - 'A smaller one: 6 m at 2 m/s should take 3 s.'
  - A line with 6 * 2 gives 12, in m × m/s. Seconds can’t come out of that.
  - Write the unit behind every name, then go line by line.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: What unit does each line have? The wait should be in seconds.
    reply: Line 3 gives m²/s, not seconds.
  - kind: choice
    ask: How could you know without running it?
    right:
    - m × m/s can’t be seconds
    wrong:
    - t: 500 is a big number
      note: Some waits are long. The unit is what gives it away.
    - t: Multiplying is always wrong
      note: v × t is right for a distance.
    reply: The units alone reject it.
  prompt: A bike rides 100 m at 5 m/s. The game keeps the player waiting for minutes.
  reference_answer: 'To get seconds, the meters have to cancel: divide by the velocity.'
  difficulty: 2
- key: mixed-up-units-2
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 72         # km/h'
  - seconds = 10
  - x = v * seconds
  - 'print(x)       # 720'
  solved:
  - 'A smaller one: 6 m at 2 m/s should take 3 s.'
  - A line with 6 * 2 gives 12, in m × m/s. Seconds can’t come out of that.
  - Write the unit behind every name, then go line by line.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Read the notes behind the numbers. Which line puts km/h and seconds together?
    reply: Line 3 multiplies km/h by seconds.
  - kind: choice
    ask: Why is 720 not meters?
    right:
    - It mixes hours and seconds
    wrong:
    - t: 72 km/h is too fast for a car
      note: It’s an ordinary speed on a road.
    - t: 10 s is too short
      note: Any time would come out wrong here.
    reply: '3600 s in an hour, 1000 m in a kilometer: divide by 3.6.'
  prompt: A car drives at 72 km/h for 10 s. In the game it gets 720 m far, and that’s too much.
  reference_answer: 'Turn everything into meters and seconds first: 72 ÷ 3.6 = 20 m/s.'
  difficulty: 2
  case_of: mixed-up-units
- key: mixed-up-units-3
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 6        # m/s'
  - 'wait = 500   # milliseconds'
  - x = v * wait
  - 'print(x)     # 3000'
  solved:
  - 'A smaller one: 6 m at 2 m/s should take 3 s.'
  - A line with 6 * 2 gives 12, in m × m/s. Seconds can’t come out of that.
  - Write the unit behind every name, then go line by line.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Half a second at 6 m/s: how far is that? Which line can’t get there?'
    reply: Line 3 multiplies m/s by milliseconds.
  - kind: choice
    ask: What would have shown it at once?
    right:
    - 'A better name: wait_ms'
    wrong:
    - t: A bigger map for the ghost
      note: The ghost would still be wrong.
    - t: A slower ghost
      note: It would still be 1000 times too far.
    reply: A name like wait_ms next to m/s looks wrong right away.
  prompt: A ghost moves at 6 m/s. After half a second it has left the map.
  reference_answer: 'Milliseconds have to become seconds first: 500 ÷ 1000 = 0.5 s.'
  difficulty: 2
  case_of: mixed-up-units
- key: units-look-fine
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  code:
  - 'a = 2      # m/s²'
  - 't = 4      # s'
  - x = a * t * t
  - print(x)
  solved:
  - 'A smaller one: “two dogs have 4 legs”. Animals × legs per animal: the unit fits.'
  - 'Try one dog: the rule says 2 legs. So the number in the rule is off, not the unit.'
  - An easy case is one where you know the answer before you calculate.
  parts:
  - kind: choice
    ask: Which test shows the bug for sure?
    right:
    - t = 1, worked out by hand
    wrong:
    - t: t = 0, worked out by hand
      note: Right and wrong code both give 0 there.
    - t: t = 4, checked by units once more
      note: Meters again. Units can’t see it.
    - t: t = 1000, to see if it crashes
      note: It won’t crash. It will just be wrong.
    reply: By hand it’s 1 m. The code gives 2 × 1 × 1 = 2.
  - kind: choice
    ask: Why did the units say nothing?
    right:
    - 1/2 is a number without a unit
    wrong:
    - t: The units were written down wrongly
      note: m/s² × s × s is meters, as it should be.
    - t: Units only work for a velocity, not here
      note: They work for everything you can measure.
    reply: The fix is a * t * t / 2. Both versions are in meters.
  prompt: 'A rocket starts from rest and gains 2 m/s every second, for 4 s. The units were checked: fine. You have
    time for one more test.'
  reference_answer: From 0 to 2 m/s the average is 1 m/s, so after 1 s it has to be at 1 m. The code says 2, so
    a 1/2 is missing.
  difficulty: 2
- key: units-look-fine-2
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = 10     # m/s'
  - 'a = -2     # m/s²'
  - v = v - a * 3
  - print(v)
  solved:
  - 'A smaller one: “two dogs have 4 legs”. Animals × legs per animal: the unit fits.'
  - 'Try one dog: the rule says 2 legs. So the number in the rule is off, not the unit.'
  - An easy case is one where you know the answer before you calculate.
  parts:
  - kind: choice
    ask: Which test shows the bug for sure?
    right:
    - Is it slower after 1 s?
    wrong:
    - t: Is v still in m/s?
      note: It is, and it’s still wrong.
    - t: Is v right after 0 s?
      note: After 0 s nothing has changed yet, so both versions say 10.
    reply: The code says 12 m/s after 1 s. A braking car can’t do that.
  - kind: choice
    ask: Why did the units say nothing?
    right:
    - A sign has no unit
    wrong:
    - t: m/s² can’t be added to m/s
      note: a * 3 is in m/s, so it can.
    - t: The units were never checked
      note: They were, and they fit.
    reply: The fix is v + a * 3, since a is already minus.
  prompt: 'A car at 10 m/s brakes by 2 m/s every second, for 3 s. The units were checked: fine. You have time for
    one more test.'
  reference_answer: 'Braking has to make it slower: 10 − 2 × 3 = 4 m/s. The code subtracts a minus and gets 16.'
  difficulty: 2
  case_of: units-look-fine
- key: units-look-fine-3
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  code:
  - 'a = 4      # m/s²'
  - 't = 3      # s'
  - x = a * t * t / 2
  - print(x)
  solved:
  - 'A smaller one: “two dogs have 4 legs”. Animals × legs per animal: the unit fits.'
  - 'Try one dog: the rule says 2 legs. So the number in the rule is off, not the unit.'
  - An easy case is one where you know the answer before you calculate.
  parts:
  - kind: choice
    ask: Which test settles it?
    right:
    - Average velocity × time, by hand
    wrong:
    - t: Taking the 2 away to see if the units still fit
      note: They fit with and without it.
    - t: Running the same code a second time
      note: It gives the same number again.
    reply: '6 m/s on average, for 3 s: 18 m.'
  - kind: number
    ask: What does the code print?
    right: 18
    slips:
    - t: 36
      note: There’s a / 2 at the end.
    - t: 6
      note: That’s the average velocity.
    reply: 4 × 3 × 3 ÷ 2 = 18. It agrees, so the 2 belongs there.
  prompt: 'A kart starts from rest with 4 m/s², for 3 s. A tester says: “That 2 has no unit, so the formula must
    be wrong.”'
  reference_answer: From 0 to 12 m/s the average is 6 m/s. For 3 s that’s 18 m, just what the code gives. Plain
    numbers are allowed.
  difficulty: 2
  case_of: units-look-fine
- key: units-recall-1
  concept: unit-checking
  kind: end_check
  stage: recall
  dimension: application
  prompt: A note says “gain = acceleration × time” and the unit got smudged. Which unit has to stand there?
  reference_answer: 'm/s² × s = m/s: one s cancels. So the gain is a velocity.'
  difficulty: 1
  format: choice
  options:
  - text: m/s
    correct: true
  - text: m/s³
    note: That’s dividing by the time. Multiplying cancels one s.
  - text: m
    note: That needs one more second.
- key: units-recall-2
  concept: unit-checking
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Swap each letter for its unit
  - Cancel what’s on top and below
  - Compare the two sides
  prompt: How do you check a formula by its units?
  reference_answer: Swap letters for units, cancel, compare both sides.
  difficulty: 1
- key: units-apply-1
  concept: unit-checking
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 30
  tolerance: 0
  unit: m/s
  prompt: A cheetah runs at 108 km/h. How many m/s is that?
  reference_answer: 108 × 1000 ÷ 3600 = 30.
  difficulty: 2
- key: units-distinguish-1
  concept: unit-checking
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    A distance:
    - v × v ÷ a
    - v × t
    A velocity:
    - x ÷ t
    - a × t
  replies:
  - piece: v × v ÷ a
    note: m²/s² ÷ (m/s²) = m. It has to do with the way you need for braking.
  prompt: What does each one measure? Go by the unit.
  reference_answer: Cancel the units and see what’s left.
  difficulty: 3
- key: units-transfer-1
  concept: unit-checking
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: 12 ÷ 6
    correct: true
  - text: 12 × 6
    note: That gives dollars times square meters, per liter twice.
  - text: 6 ÷ 12
    note: That’s square meters per dollar.
  prompt: Paint costs 12 dollars per liter. One liter covers 6 square meters. Which one gives dollars per square
    meter?
  reference_answer: '(dollars ÷ liter) ÷ (square meters ÷ liter): the liters cancel.'
  difficulty: 3
- key: blind-recall-1
  concept: what-units-miss
  kind: end_check
  stage: recall
  dimension: application
  prompt: Four formulas for a distance. What does the unit check let you say about each? x is a distance, v a velocity,
    t a time.
  reference_answer: If the units differ, the formula is out. If they match, it still needs a test with easy numbers.
  difficulty: 1
  format: sort
  groups:
    Surely wrong:
    - x = v ÷ t
    - x = v + t
    May be right:
    - x = 5 × v × t
    - x = v × t
  replies:
  - piece: x = 5 × v × t
    note: The units fit. Whether the 5 belongs there, they can’t say.
- key: blind-recall-2
  concept: what-units-miss
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 12
  tolerance: 0
  unit: m
  prompt: A kart starts from rest with 6 m/s² and drives for 2 s. How far does it get, in m?
  reference_answer: 6 × 2 × 2 ÷ 2 = 12. Its average velocity is 6 m/s.
  difficulty: 1
- key: blind-apply-1
  concept: what-units-miss
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 9
  tolerance: 0
  unit: m
  prompt: 'A stopping distance is given as v × v ÷ a. The units fit. Try v = 6 m/s and braking by 2 m/s each second:
    the car stops after 3 s, at 3 m/s on average. How many meters too long is the formula’s answer?'
  reference_answer: The formula gives 36 ÷ 2 = 18 m. Really it’s 3 × 3 = 9 m, so it’s 9 m too long.
  difficulty: 2
- key: blind-distinguish-1
  concept: what-units-miss
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Looking at the units:
    - Divided by the time instead of multiplying
    - Mixed hours with seconds
    Trying easy numbers:
    - Wrote 3 where 2 belongs
    - Swapped start and end
  replies:
  - piece: Swapped start and end
    note: Both are positions, so the unit stays. The sign flips.
  prompt: Which check finds each mistake first?
  reference_answer: Units find the wrong kind of thing. A test with easy numbers finds the wrong amount or direction.
  difficulty: 3
- key: blind-transfer-1
  concept: what-units-miss
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The number it uses for grams per cup
    correct: true
  - text: The units of the formula
    note: Cups times grams per cup gives grams. That’s fine.
  - text: Whether cups can be multiplied
    note: They can. The cups cancel.
  prompt: A recipe app turns cups into grams. Its formula is grams = cups × grams per cup, and a cup of flour comes
    out at 1200 grams. What do you look at?
  reference_answer: 'The unit is right, so the trouble is the number: a cup of flour weighs about 120 grams.'
  difficulty: 3
- key: units-connect-1
  concept: unit-checking
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'distance = 60   # m'
  - 'v = 4           # m/s'
  - seconds = v / distance
  - print(seconds)
  wrong: 2
  fix: seconds = distance / v
  decoys:
  - seconds = distance * v
  - seconds = distance - v
  replies:
  - piece: seconds = distance * v
    note: m × m/s isn’t seconds.
  prompt: How long does a robot need for 60 m at 4 m/s? It should be 15 s. Fix the wrong line.
  reference_answer: 'm ÷ (m/s) leaves seconds: 60 ÷ 4 = 15.'
  difficulty: 3
---

## Wrong without running it? {#units}
<!-- locator: Idea 1 -->
<!-- concept: unit-checking -->
<!-- short -->

A teammate sends you a formula for the distance, and the release is in five minutes. There’s no time to test it.

<!-- figure: 1 -->

### A map of units
Meters go across, seconds go up. Meters per second has a second **below**, so it sits one step down.

<!-- figure: 2 -->

### Check that formula
Back to your teammate’s message.

<!-- figure: 3 -->

<!-- task: which-unit-comes-out -->

<!-- task: fits-or-not -->

## What units can’t see {#blind}
<!-- locator: Idea 2 -->
<!-- concept: what-units-miss -->
<!-- short -->

### Two formulas, both in meters
A rocket starts from rest with 2 m/s². How far is it after 4 s?

<!-- figure: 1 -->

<!-- task: caught-or-missed -->

<!-- task: try-an-easy-case -->

<!-- task: what-a-match-means -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: unit-checking -->
<!-- short -->

<!-- task: mixed-up-units -->

<!-- task: units-look-fine -->

### Tell a friend
Swap the letters for units. If the two sides differ, throw the formula out. If they match, try it with easy numbers, because units don’t see a missing 1/2 or a lost minus sign.

Next: players write in. On some laptops, your character gets only half as far. Time to use all of this at once.

## Check the units first {#full-units}
<!-- locator: Full text -->

Every formula says that two things are equal, so both sides must be the same kind of thing. That gives you a check that takes ten seconds:

1. Swap each letter for its unit: distance m, time s, velocity m/s, acceleration m/s².
2. Cancel what stands on top and below.
3. Compare. If the sides differ, the formula is wrong.

“distance = velocity × time × time” comes out as m/s × s × s = m × s. That’s not a distance. “velocity × time” gives m, as it should.

Adding needs the same care. You can add meters to meters, never meters to seconds.

Use one set of units for everything, such as meters and seconds. 72 km/h becomes 72 ÷ 3.6 = 20 m/s before it enters a formula.

## What a match doesn’t prove {#full-blind}
<!-- locator: Full text -->

**A mismatch proves a mistake. A match proves nothing yet.** Units can’t see:

- plain numbers, such as a missing 1/2
- signs, such as a brake that makes the car faster
- two things that share a unit, such as top speed and average speed

So do a second check with an easy case. A kart starts from rest with 2 m/s² for 4 s. At the end it has 8 m/s, on average 4 m/s, so it gets 16 m far. The formula a × t × t says 32 m. Its unit is right, its value is twice too big, and now you know that a 1/2 is missing: **distance = a × t × t ÷ 2**, if it starts from rest and the acceleration stays the same.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Physical Quantities and Units](https://openstax.org/books/college-physics-2e/pages/1-2-physical-quantities-and-units) in College Physics 2e by OpenStax, a free textbook.
- [What happened to the Mars Climate Orbiter](https://science.nasa.gov/mission/mars-climate-orbiter/) by NASA. One program used pound-force seconds, the other newton seconds, and a spacecraft was lost.
