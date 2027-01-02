---
slug: a-hair-apart
title: Chaos
objectives:
- Say what makes a motion chaotic, and read it from a log
- Say why chaos isn’t chance
- Say why a better measured start helps only a little
concepts:
- sensitive-dependence
exercises:
- key: when-do-they-split
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 mm, and 10 times as big every 4 s.'
  - '1 → 10 → 100 mm: after 8 s it’s 10 cm.'
  - 'Start with 0.1 mm, and it takes one more factor of 10: 4 s longer.'
  parts:
  - kind: number
    ask: After how many seconds are they 1 m apart?
    right: 8
    reply: '0.1 → 1 → 10 → 100 → 1000 mm: 4 times 2 s.'
    slips:
    - t: 2
      note: 'Then it’s only 10 times as big: 1 mm.'
    - t: 4
      note: That’s how many times it grows by 10. How long does each one take?
    - t: 10
      note: Count again. How many times do you multiply by 10?
  - kind: number
    ask: Next time the gap is 100 times smaller at the start. How many seconds longer does it take to get to 1 m?
    right: 4
    reply: 100 is 10 × 10, so 2 more times 2 s.
    slips:
    - t: 800
      note: The gap grows by factors, so this buys far less than you’d think.
    - t: 12
      note: That’s the whole time. How much is it more than before?
    - t: 100
      note: How many times by 10 does it have to grow to make up for that?
  prompt: Two double pendulums swing wildly. The gap between them is 0.1 mm at first, and on average it gets 10
    times as big every 2 s.
  reference_answer: 'From 0.1 mm to 1 m it’s 4 times a factor of 10: 4 × 2 = 8 s. A start that is 100 times closer
    gives 2 more factors of 10: 4 s more.'
  difficulty: 2
- key: when-do-they-split-2
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 mm, and 10 times as big every 4 s.'
  - '1 → 10 → 100 mm: after 8 s it’s 10 cm.'
  - 'Start with 0.1 mm, and it takes one more factor of 10: 4 s longer.'
  parts:
  - kind: number
    ask: After how many seconds are they 10 cm apart?
    right: 12
    reply: '0.01 → 0.1 → 1 → 10 → 100 mm: 4 times 3 s.'
    slips:
    - t: 3
      note: 'Then it’s only 10 times as big: 0.1 mm.'
    - t: 4
      note: That’s how many times it grows by 10. How long does each one take?
    - t: 15
      note: Count again. How many times do you multiply by 10?
  - kind: number
    ask: Next time the gap is 1000 times smaller at the start. How many seconds longer does it take to get to 10
      cm?
    right: 9
    reply: 1000 is 10 × 10 × 10, so 3 more times 3 s.
    slips:
    - t: 12000
      note: The gap grows by factors, so this buys far less than you’d think.
    - t: 21
      note: That’s the whole time. How much is it more than before?
    - t: 1000
      note: How many times by 10 does it have to grow to make up for that?
  prompt: Two balls bounce between round posts. The gap between them is 0.01 mm at first, and on average it gets
    10 times as big every 3 s.
  reference_answer: 'From 0.01 mm to 10 cm it’s 4 times a factor of 10: 4 × 3 = 12 s. A start that is 1000 times
    closer gives 3 more factors of 10: 9 s more.'
  difficulty: 2
  case_of: when-do-they-split
- key: when-do-they-split-3
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 mm, and 10 times as big every 4 s.'
  - '1 → 10 → 100 mm: after 8 s it’s 10 cm.'
  - 'Start with 0.1 mm, and it takes one more factor of 10: 4 s longer.'
  parts:
  - kind: number
    ask: After how many seconds are they 1 m apart?
    right: 15
    reply: '1 → 10 → 100 → 1000 mm: 3 times 5 s.'
    slips:
    - t: 5
      note: 'Then it’s only 10 times as big: 10 mm.'
    - t: 3
      note: That’s how many times it grows by 10. How long does each one take?
    - t: 20
      note: Count again. How many times do you multiply by 10?
  - kind: number
    ask: Next time the gap is 10 times smaller at the start. How many seconds longer does it take to get to 1 m?
    right: 5
    reply: 10 is 10, so 1 more time 5 s.
    slips:
    - t: 150
      note: The gap grows by factors, so this buys far less than you’d think.
    - t: 20
      note: That’s the whole time. How much is it more than before?
    - t: 10
      note: How many times by 10 does it have to grow to make up for that?
  prompt: Two corks float down a wild stream. The gap between them is 1 mm at first, and on average it gets 10 times
    as big every 5 s.
  reference_answer: 'From 1 mm to 1 m it’s 3 times a factor of 10: 3 × 5 = 15 s. A start that is 10 times closer
    gives 1 more factor of 10: 5 s more.'
  difficulty: 2
  case_of: when-do-they-split
- key: chaos-or-not
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  code:
  - 0 s   gap 0.1 mm
  - 2 s   gap 0.08 mm
  - 4 s   gap 1 cm
  - 6 s   gap 4 cm
  - 8 s   gap 2.6 m
  solved:
  - 'A smaller case: two carts on springs start 1 mm apart. Later the gap is 1, 2, 1, 2 mm.'
  - It wobbles, but it doesn’t run away. So no chaos.
  - With 1, 10, 90, 1100 mm it would be chaos.
  parts:
  - kind: choice
    ask: What is this motion?
    right:
    - It’s chaotic
    wrong:
    - t: It isn’t chaotic
      note: Compare the first line with the last one.
    reply: From a hair to more than 2 m.
    inOrder:
    - It’s chaotic
    - It isn’t chaotic
  - kind: choice
    ask: What tells you?
    right:
    - The gap grows by big factors
    wrong:
    - t: The gap isn’t 0 at the start
      note: It’s never 0 when two things start a hair apart. What becomes of it?
    - t: The pendulums move very fast
      note: Fast isn’t chaotic. What does the gap do?
    reply: Chaos means that a tiny gap grows into a big one.
  prompt: The lower ends start at 8 m/s. Two double pendulums start a hair apart. This log comes from a simulation.
  reference_answer: A hair at the start, meters after 8 s. That’s chaos.
  difficulty: 2
- key: chaos-or-not-2
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  code:
  - 0 s   gap 0.1 mm
  - 15 s   gap 0.1 mm
  - 30 s   gap 0.1 mm
  - 45 s   gap 0.1 mm
  - 60 s   gap 0.1 mm
  solved:
  - 'A smaller case: two carts on springs start 1 mm apart. Later the gap is 1, 2, 1, 2 mm.'
  - It wobbles, but it doesn’t run away. So no chaos.
  - With 1, 10, 90, 1100 mm it would be chaos.
  parts:
  - kind: choice
    ask: What is this motion?
    right:
    - It isn’t chaotic
    wrong:
    - t: It’s chaotic
      note: Compare the first line with the last one.
    reply: After a whole minute, it’s still a hair.
    inOrder:
    - It’s chaotic
    - It isn’t chaotic
  - kind: choice
    ask: What tells you?
    right:
    - The gap stays as small as it was
    wrong:
    - t: The gap is never exactly 0
      note: It doesn’t have to be. It just doesn’t grow.
    - t: The pendulums got the same push
      note: So they do when it is chaotic.
    reply: Chaos means that a tiny gap grows into a big one.
  prompt: The lower ends start at 4 m/s. Two double pendulums start a hair apart. This log comes from a simulation.
  reference_answer: The gap goes up and down a little, but it doesn’t grow. So the motion can be forecast.
  difficulty: 2
  case_of: chaos-or-not
- key: chaos-or-not-3
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  code:
  - 0 s   gap 0.1 mm
  - 15 s   gap 0.08 mm
  - 30 s   gap 0.06 mm
  - 45 s   gap 0.07 mm
  - 60 s   gap 0.07 mm
  solved:
  - 'A smaller case: two carts on springs start 1 mm apart. Later the gap is 1, 2, 1, 2 mm.'
  - It wobbles, but it doesn’t run away. So no chaos.
  - With 1, 10, 90, 1100 mm it would be chaos.
  parts:
  - kind: choice
    ask: What is this motion?
    right:
    - It isn’t chaotic
    wrong:
    - t: It’s chaotic
      note: Compare the first line with the last one.
    reply: Faster than the wild one, and still together.
    inOrder:
    - It’s chaotic
    - It isn’t chaotic
  - kind: choice
    ask: What tells you?
    right:
    - The gap stays as small as it was
    wrong:
    - t: The gap is never exactly 0
      note: It doesn’t have to be. It just doesn’t grow.
    - t: The pendulums got the same push
      note: So they do when it is chaotic.
    reply: Chaos means that a tiny gap grows into a big one.
  prompt: 'A huge push: the lower ends start at 14 m/s, and the arms spin round and round. Two double pendulums
    start a hair apart. This log comes from a simulation.'
  reference_answer: Harder isn’t always wilder. With this push, the arms spin around like a wheel, and the hair
    stays a hair.
  difficulty: 2
  case_of: chaos-or-not
- key: chance-or-rule
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: sort
  groups:
    Exactly the same:
    - A program for a double pendulum, same numbers
    - A program for the weather, same numbers
    Not the same:
    - A real double pendulum, let go by hand
    - A program that rolls a die by chance
  replies:
  - piece: A program for the weather, same numbers
    note: 'Chaos or not: the same numbers go through the same rules.'
  - piece: A real double pendulum, let go by hand
    note: Your hand never starts it twice in exactly the same place.
  prompt: You do each of these twice. Does it end in the same way both times?
  reference_answer: Exact rules and an exact start give the same end. A hand or a die doesn’t give the same start
    or the same rule.
  difficulty: 2
- key: chance-or-rule-2
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: sort
  groups:
    Yes, for a long time:
    - The moon’s place next year
    - A cart on a spring
    Only for a short time:
    - A hard-pushed double pendulum
    - The weather in your town
  replies:
  - piece: A cart on a spring
    note: Start it a hair off, and it stays a hair off.
  prompt: Can you forecast it well?
  reference_answer: Where small gaps stay small, a forecast lasts. Where they grow by factors, it doesn’t.
  difficulty: 2
  case_of: chance-or-rule
- key: chance-or-rule-3
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: sort
  groups:
    Chaos:
    - Exact rules, but a hair at the start grows
    - The same start gives the same path
    Chance:
    - Each step depends on the roll of a die
    - The same start gives different paths
  replies:
  - piece: The same start gives the same path
    note: With chance, it wouldn’t.
  prompt: Is it chaos or chance?
  reference_answer: Chaos has rules without any luck in them. Chance has luck in each step.
  difficulty: 2
  case_of: chance-or-rule
- key: true-for-chaos
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if two runs end differently, the rules must be different.”'
  - Two pendulums with the same rules, a hair apart, end up far from each other.
  - 'So ask two things: was the start exactly the same, and does a small gap grow?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: With exactly the same numbers, on the same program.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Nothing in the rules is left to chance
    wrong:
    - t: Chaos needs more time to show
      note: It can run for a year. Equal stays equal.
    - t: The computer remembers the first run and repeats it
      note: It works everything out anew, and gets the same.
    reply: No gap at the start, so there’s nothing that can grow.
  prompt: '**Claim:** start a chaotic program twice with exactly the same numbers, and both runs are the same.'
  reference_answer: Same start, same rules, same path. That’s why a game can replay a wild crash.
  difficulty: 2
- key: true-for-chaos-2
  case_of: true-for-chaos
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if two runs end differently, the rules must be different.”'
  - Two pendulums with the same rules, a hair apart, end up far from each other.
  - 'So ask two things: was the start exactly the same, and does a small gap grow?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It depends on the push.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - After a gentle push, a hair stays a hair
    wrong:
    - t: It comes to rest after some time
      note: That’s because something rubs. It says nothing about small gaps.
    - t: It has two arms, and a normal one has only one
      note: That makes chaos possible. It doesn’t make it happen each time.
    reply: In the simulation, the gap was still 0.1 mm after a minute.
  prompt: '**Claim:** a double pendulum always moves chaotically.'
  reference_answer: The same thing can swing calmly or wildly. The energy decides, and even then harder isn’t always
    wilder.
  difficulty: 2
- key: true-for-chaos-3
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if two runs end differently, the rules must be different.”'
  - Two pendulums with the same rules, a hair apart, end up far from each other.
  - 'So ask two things: was the start exactly the same, and does a small gap grow?'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: For a short time it works well.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - For the first few seconds, the gap is still tiny
    wrong:
    - t: With a better computer you can forecast it forever
      note: You’d gain some seconds. The start is never known exactly.
    - t: All of the gaps get smaller again after a while
      note: They grow until the two have nothing to do with each other.
    reply: 'Like the weather: tomorrow yes, a day next year no.'
  prompt: '**Claim:** in a chaotic motion, you can’t forecast anything at all.'
  reference_answer: A tiny gap needs time to grow. Until then, the forecast is good.
  difficulty: 2
  case_of: true-for-chaos
- key: replay-code
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  code:
  - start = 0.3127
  - saved = round(start, 2)
  - gap = abs(start - saved)
  - print(round(gap, 4))
  solved:
  - 'A smaller one: start = 1.25, saved as 1.3. The gap is 0.05.'
  - If it gets 10 times as big every second, it’s 5 after 2 s.
  - So look for the line where the two starts stop being equal, or where the gap should be multiplied.
  parts:
  - kind: number
    ask: What does it print?
    right: 0.0027
    slips:
    - t: 0
      note: That’s what a good replay needs. What does round do in line 2?
    - t: 0.31
      note: That’s what it saves. Line 3 takes the difference.
    reply: 0.3127 − 0.31 = 0.0027.
  - kind: choice
    ask: What will the replay look like?
    right:
    - Right at first, then it’s off
    wrong:
    - t: The same, as 0.0027 is nothing
      note: In a chaotic motion, the gap grows by factors.
    - t: Wrong from the start
      note: At first the gap is far too small to be seen.
    reply: Save every digit, and the replay is exact. For a calm motion, nobody would notice the gap.
  prompt: A game saves the start of a wild crash, so that it can play it again. Read the code before you run it.
  reference_answer: The same start gives the same path, but only if it’s exactly the same.
  difficulty: 2
- key: replay-code-2
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  code:
  - 'gap = 0.1   # mm'
  - 'for i in range(4):'
  - '    gap = gap + 10'
  - print(round(gap))
  solved:
  - 'A smaller one: start = 1.25, saved as 1.3. The gap is 0.05.'
  - If it gets 10 times as big every second, it’s 5 after 2 s.
  - So look for the line where the two starts stop being equal, or where the gap should be multiplied.
  parts:
  - kind: number
    ask: What does it print?
    right: 40
    slips:
    - t: 1000
      note: That’s the real gap. What does line 3 do with the 10?
    - t: 4
      note: Each of the four turns adds 10.
    reply: 0.1 + 4 × 10 is about 40. The real gap is 0.1 × 10 × 10 × 10 × 10 = 1000 mm.
  - kind: choice
    ask: Why don’t you see the trouble for such a long time?
    right:
    - Ten times a tiny gap is still tiny
    wrong:
    - t: The gap starts to grow only after 6 s
      note: 'It grows all the time: 0.1, 1, 10, 100.'
    - t: The pendulums wait for each other
      note: Nothing in the rules does that.
    reply: 0.1, 1, 10, 100, 1000 mm. Only the last steps are big enough to see.
  prompt: The gap between two pendulums is 0.1 mm and gets 10 times as big every 2 s. This code should give the
    gap after 8 s. Read it before you run it.
  reference_answer: “10 times as big” multiplies. In chaos, each gap feeds the next one.
  difficulty: 2
  case_of: replay-code
- key: replay-code-3
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  code:
  - one, two = 0.3, 0.3
  - 'for i in range(50):'
  - '    one = 4 * one * (1 - one)'
  - '    two = 4 * two * (1 - two)'
  - print(one - two)
  solved:
  - 'A smaller one: start = 1.25, saved as 1.3. The gap is 0.05.'
  - If it gets 10 times as big every second, it’s 5 after 2 s.
  - So look for the line where the two starts stop being equal, or where the gap should be multiplied.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 0.3
      note: Both numbers go through the same rule.
    - t: 1
      note: Both start at 0.3.
    reply: Both do exactly the same 50 steps, so the difference is 0.
  - kind: choice
    ask: 'A tester says: “They’re still equal. Your chaos is broken!” What do you answer?'
    right:
    - Both started exactly equal
    wrong:
    - t: You’re right, they should split
      note: Only a gap can grow, and here there is none.
    - t: 50 steps are too few
      note: Even after a million steps it’s 0.
    reply: Chaos isn’t chance. Start one of them at 0.3001, and they’ll split.
  prompt: This rule is known to be chaotic. Read the code before you run it.
  reference_answer: Chaos isn’t chance. Exactly the same start gives exactly the same path.
  difficulty: 2
  case_of: replay-code
- key: chaos-recall-a
  concept: sensitive-dependence
  kind: end_check
  stage: recall
  dimension: application
  prompt: You run the same chaotic program three times. Run A starts at 0.5, run B at 0.5001, and run C at 0.5 again.
  reference_answer: A tiny gap grows by factors. Without any gap, nothing can grow.
  difficulty: 1
  format: blanks
  text: After a while, A and B are {{far apart}}, and A and C are {{still equal}}. So there’s no {{chance}} in it.
  decoys:
  - a hair apart
  - rule
- key: chaos-recall-b
  concept: sensitive-dependence
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 100
  tolerance: 0
  unit: mm
  prompt: A gap of 0.1 mm gets 10 times as big every 2 s. How big is it after 6 s, in mm?
  reference_answer: 0.1, then 1, 10, 100 mm.
  difficulty: 1
- key: chaos-apply-a
  concept: sensitive-dependence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: s
  prompt: Two leaves start 1 mm apart in a wild river. The gap doubles every second. After how many seconds is it
    more than 30 mm for the first time? Count whole seconds.
  reference_answer: '1, 2, 4, 8, 16, 32: after 5 s.'
  difficulty: 2
- key: chaos-apply-b
  concept: sensitive-dependence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 9
  tolerance: 0
  unit: days
  prompt: In a chaotic motion, each gap gets 10 times as big every 3 days. You measure the start 1000 times better
    than before. How many more days does your forecast hold?
  reference_answer: 1000 is 10 × 10 × 10, so 3 × 3 = 9 days.
  difficulty: 2
- key: chaos-distinguish-a
  concept: sensitive-dependence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    A sign of chaos:
    - The gap is 1, 10, 100, 1000
    - Close for 10 s, then nowhere near
    No chaos:
    - The gap is 1, 2, 1, 2, 1
    - A hair apart, even after an hour
  replies:
  - piece: The gap is 1, 2, 1, 2, 1
    note: It changes, but it doesn’t grow.
  prompt: Two runs start almost in the same way. What do you see?
  reference_answer: Ask what becomes of the gap, not whether the motion looks wild.
  difficulty: 3
- key: chaos-transfer-a
  concept: sensitive-dependence
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: Your start is never exactly the same
    correct: true
  - text: The machine rolls a die at each bumper
    note: There are only springs, posts and a ball. No luck is built in.
  - text: The ball gets heavier with each hit
    note: Its mass stays the same.
  prompt: In a pinball machine, you can’t repeat a good shot, though you try to do everything in the same way. Why?
  reference_answer: Each round post makes a small gap bigger. After a few hits, the tiny difference decides where
    the ball goes.
  difficulty: 3
- key: chaos-connect-a
  concept: sensitive-dependence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - start = 0.123456
  - one = start
  - two = round(start, 3)
  - print(one - two == 0)
  wrong: 2
  fix: two = start
  decoys:
  - two = round(start, 5)
  - two = start + 0.000001
  replies:
  - piece: two = round(start, 5)
    note: A smaller gap, but still a gap. It only takes longer to grow.
  prompt: Two runs of a chaotic rule should start in exactly the same way, so that the gap is 0. Fix the wrong line.
  reference_answer: Only exactly the same start gives the same path.
  difficulty: 3
- key: chaos-distinguish-b
  concept: sensitive-dependence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  options:
  - text: That tiny gaps at the start grow big
    correct: true
  - text: That it has to be very fast, like a crash
    note: A slow motion can be chaotic, and a fast one calm.
  - text: That nobody knows the rules for it
    note: The rules are known, and they’re exact.
  prompt: 'A friend says: “Chaotic just means that it looks like a mess.” What is missing?'
  reference_answer: A mess can be perfectly calm in this sense. The test is what becomes of a tiny gap.
  difficulty: 3
---

## Two pendulums, one hair {#hair}
<!-- locator: Idea 1 -->
<!-- concept: sensitive-dependence -->
<!-- short -->

A double pendulum is a weight on an arm, with a second arm and a second weight hanging below it. It’s just two weights and gravity, and your loop can handle that. So you start it twice, almost in the same way.

<!-- figure: 1 -->

### Watch them part

<!-- figure: 2 -->

### Gentle or hard

<!-- figure: 3 -->

<!-- task: when-do-they-split -->

### How hard is hard enough?

<!-- figure: 4 -->

<!-- task: chaos-or-not -->

## Not a game of dice {#chance}
<!-- locator: Idea 2 -->
<!-- concept: sensitive-dependence -->
<!-- short -->

<!-- figure: 5 -->

<!-- task: chance-or-rule -->

<!-- task: true-for-chaos -->

### How far ahead can you see?

<!-- figure: 6 -->

<!-- task: replay-code -->

### Tell a friend
Chaos means that a tiny difference at the start grows into a big one. It isn’t chance: start in exactly the same way, and you get exactly the same path. But nobody knows a real start exactly, so the forecast ends after a while.

Next puzzle: a car in your game drives over a bump, and then it bounces higher each time. Is that chaos, the order of two lines, or something else?

## Tiny gaps that grow {#full-gaps}
<!-- locator: Full text -->

A double pendulum has two arms. In our simulation each one is 1 m long and ends in a weight of 1 kg. Nothing rubs. Two of them start 0.1 mm apart, which is about as much as a hair is thick.

After a gentle push, they swing together. Even a minute later, the gap is about 0.1 mm. After a hard push, which starts the lower weight at 8 m/s, it’s different. The gap is about 1 cm after 4 s, 4 cm after 6 s, and more than 2 m after 8 s. From then on, the two have nothing to do with each other.

The reason is that each gap feeds the next one. It doesn’t grow by the same amount, but by a factor. While it’s tiny, you can’t see it, and then it’s suddenly everywhere. Such a motion is called **chaotic**.

Harder isn’t always wilder. With a push of 14 m/s, the arms spin around like a wheel, and in the minute that we simulated, the two stayed together.

## Chaos isn’t chance {#full-chance}
<!-- locator: Full text -->

Nothing in the rules is rolled like a die. Run the program twice from exactly the same numbers, and every step is the same. That’s how a game can save a wild crash and play it again: it saves the exact start.

In the real world, you never know a start exactly. And measuring better helps less than you’d think. In our simulation, a start that was 100 times closer held only 3 s longer. That’s why the weather can be forecast for some days, but not for a date next year.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

A simulation of a chaotic motion has the same trouble. Each step misses by a little, and these misses grow as well. So nobody can trust the exact path for long. We checked ours: with steps half as long, the picture stayed the same for all 8 seconds.

What you can still trust are things that don’t hang on the exact path, such as the total energy.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Double Pendulum](https://www.myphysicslab.com/pendulum/double-pendulum-en.html) by myPhysicsLab. Drag it, let go, and try to do the same again.
- [Pendulum Lab](https://phet.colorado.edu/en/simulations/pendulum-lab) by PhET, for two calm pendulums with one arm each.
