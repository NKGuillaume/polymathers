---
slug: why-moving-clocks-run-slow
title: Why moving clocks run slow
objectives:
- Explain with a light clock why a moving clock ticks more slowly
- Work out how much time passes on a fast trip
- Say what everybody agrees on, and what depends on who measures
concepts:
- moving-clocks
exercises:
- key: the-light-clock
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: on board, the light goes 12 m up. Seen from outside, it also moves 5 m sideways.'
  - 'The slanted way: 12 × 12 + 5 × 5 = 169, and that’s 13 × 13. So 13 m.'
  - 'Same speed of light, longer way: 13/12 of the time.'
  parts:
  - kind: number
    ask: Seen from the planet, how many meters does the flash go?
    right: 5
    slips:
    - t: 7
      note: 'It goes slanted, not around the corner: 4 × 4 + 3 × 3.'
    - t: 4
      note: That’s on board. From the planet, it goes sideways as well.
    reply: 16 + 9 = 25 = 5 × 5.
  - kind: number
    ask: How many times as long as on board does it take, seen from the planet?
    right: 1.25
    slips:
    - t: 1
      note: 5 m instead of 4, at the same speed.
    - t: 0.8
      note: The longer way takes longer.
    reply: 5 ÷ 4.
  prompt: In a spaceship, a flash goes 4 m straight up to a mirror. Seen from a planet, the ship moves 3 m sideways
    in that time. Light is equally fast for everybody.
  reference_answer: Each tick takes 1.25 times as long. So the clock on board runs slow, seen from the planet.
  difficulty: 2
- key: the-light-clock-2
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: on board, the light goes 12 m up. Seen from outside, it also moves 5 m sideways.'
  - 'The slanted way: 12 × 12 + 5 × 5 = 169, and that’s 13 × 13. So 13 m.'
  - 'Same speed of light, longer way: 13/12 of the time.'
  parts:
  - kind: number
    ask: Seen from the planet, how many meters does the flash go?
    right: 5
    slips:
    - t: 7
      note: 'Slanted: 3 × 3 + 4 × 4.'
    - t: 3
      note: That’s on board.
    reply: 9 + 16 = 25.
  - kind: choice
    ask: Compared with the slower ship, what does its clock do?
    right:
    - It runs even slower
    wrong:
    - t: It runs just the same, 5 m are 5 m
      note: 'On board it’s only 3 m now: 5 ÷ 3.'
    - t: It runs faster, like the ship
      note: The faster the ship, the longer the slanted way.
    reply: 1.67 times as long instead of 1.25.
  prompt: 'A faster ship: while the flash goes 3 m up on board, the ship moves 4 m sideways, seen from the planet.'
  reference_answer: The closer to the speed of light, the more slanted the way, and the slower the clock.
  difficulty: 2
  case_of: the-light-clock
- key: the-light-clock-3
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: on board, the light goes 12 m up. Seen from outside, it also moves 5 m sideways.'
  - 'The slanted way: 12 × 12 + 5 × 5 = 169, and that’s 13 × 13. So 13 m.'
  - 'Same speed of light, longer way: 13/12 of the time.'
  parts:
  - kind: choice
    ask: How fast would the flash be, seen from the planet?
    right:
    - 1.25 times as fast as on board
    wrong:
    - t: Just as fast as on board
      note: That’s how real light is. A ball gets faster.
    - t: Slower, because it’s slanted
      note: It gets the speed of the ship on top.
    reply: Longer way, more speed.
  - kind: choice
    ask: Would the clock run slow then?
    right:
    - No, the tick is the same
    wrong:
    - t: Yes, just as much
      note: 5 m at 1.25 times the speed takes as long as 4 m.
    - t: No, it would run fast
      note: The two just cancel out.
    reply: 5 ÷ 1.25 = 4.
  prompt: 'Let’s pretend light were like a ball: thrown in a moving ship, it gets the ship’s speed on top. On board,
    the flash goes 4 m up. Seen from the planet, it goes 5 m.'
  reference_answer: 'So all of it hangs on one fact: light does NOT get faster. That’s been measured again and again.'
  difficulty: 2
  case_of: the-light-clock
- key: how-much-younger
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: at 60% of the speed of light, each second on board takes 1.25 s for us.'
  - 5 years for us are 5 ÷ 1.25 = 4 years on board.
  - On board, nobody notices a thing. The clock, the heart and the coffee all run alike.
  parts:
  - kind: number
    ask: How many years pass on board?
    right: 8
    slips:
    - t: 12.5
      note: On board, less time passes.
    - t: 10
      note: That’s for us.
    reply: 10 ÷ 1.25.
  - kind: choice
    ask: How do the 8 years feel on board?
    right:
    - Like 8 years
    wrong:
    - t: Like slow motion
      note: Their thoughts run just as slowly as their clock.
    - t: Like 10 years
      note: Their heart has beaten for only 8.
    reply: Everything on board keeps in step.
  prompt: A ship flies at 60% of the speed of light. Seen from Earth, its clocks take 1.25 times as long for each
    second. The trip takes 10 years for us.
  reference_answer: They come home 2 years younger than their twins. Not tricked, really younger.
  difficulty: 2
- key: how-much-younger-2
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: at 60% of the speed of light, each second on board takes 1.25 s for us.'
  - 5 years for us are 5 ÷ 1.25 = 4 years on board.
  - On board, nobody notices a thing. The clock, the heart and the coffee all run alike.
  parts:
  - kind: choice
    ask: Without the trick with time, how many reach the ground?
    right:
    - Practically none
    wrong:
    - t: Practically all
      note: 600 m isn’t 15 km.
    - t: About half
      note: 15 km is 25 times that life.
    reply: Too far by a lot.
  - kind: number
    ask: 'In truth, many arrive: their clocks run 30 times slower. How many km do they get, at about the speed of
      light?'
    right: 18
    slips:
    - t: 0.6
      note: That’s without it. They live 30 times as long for us.
    - t: 20
      note: 600 m × 30.
    reply: 0.6 × 30.
  prompt: Very fast particles called muons are made 15 km up in the air. At rest, they fall apart after about 2
    millionths of a second. Light gets 600 m far in that time.
  reference_answer: Right now, one goes through your hand in each second. Each of them is proof that moving clocks
    run slow.
  difficulty: 2
  case_of: how-much-younger
- key: how-much-younger-3
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: at 60% of the speed of light, each second on board takes 1.25 s for us.'
  - 5 years for us are 5 ÷ 1.25 = 4 years on board.
  - On board, nobody notices a thing. The clock, the heart and the coffee all run alike.
  parts:
  - kind: number
    ask: How many billionths of a second is that?
    right: 12.5
    slips:
    - t: 1.25
      note: Count the zeros once more.
    - t: 125
      note: Count the zeros once more.
    reply: 0.0000000125 = 12.5 billionths.
  - kind: choice
    ask: In 1971, four clocks were flown around the world. Why did it take atomic clocks?
    right:
    - No other clock notices so little
    wrong:
    - t: Other clocks don’t get slower
      note: All of them do. You just can’t see it.
    - t: Other clocks break up there
      note: Watches fly every day.
    reply: A good watch is off by far more.
  prompt: A jet with an atomic clock on board flies for 10 hours. Its speed makes the clock lose about 0.0000000125
    s.
  reference_answer: They fit the prediction, within the error of the measurement. In daily life, it’s far too little
    to notice.
  difficulty: 2
  case_of: how-much-younger
- key: same-for-all
  concept: moving-clocks
  kind: check
  dimension: application
  format: sort
  groups:
    The same for both:
    - The speed of a flash of light
    - That a clock on board shows 5 when it hits a rock
    Depends on who measures:
    - How long a flight takes
    - How long a ship is
  replies:
  - piece: That a clock on board shows 5 when it hits a rock
    note: Both will find the broken clock, and it says 5.
  prompt: Two ships fly past each other. What do both measure alike, and what not?
  reference_answer: Light is equally fast for all, and what happens at one place and moment happened. Times and
    lengths adjust.
  difficulty: 2
- key: same-for-all-2
  concept: moving-clocks
  kind: check
  dimension: application
  format: sort
  groups:
    You have to reckon with it:
    - A particle at 99% of the speed of light
    - A satellite that should measure to a few meters
    Nobody notices:
    - A bike ride through town
    - A flight to another city, by your watch
  replies:
  - piece: A satellite that should measure to a few meters
    note: A billionth of a second is already 30 cm.
  prompt: Is this effect big enough to notice?
  reference_answer: It depends on speed, and on how small an error still matters.
  difficulty: 2
  case_of: same-for-all
- key: same-for-all-3
  concept: moving-clocks
  kind: check
  dimension: application
  format: sort
  groups:
    Runs slow for us:
    - The clock on the ship
    - The heart of its captain
    Runs normally for us:
    - Our own clock
    - The clock of our neighbor next door
  replies:
  - piece: The heart of its captain
    note: A heart is a clock as well.
  prompt: A ship flies past at 60% of the speed of light. Whose clock runs slow, seen by whom?
  reference_answer: It’s always the other one that moves who seems slow. The captain says the same about us.
  difficulty: 2
  case_of: same-for-all
- key: from-light-to-time
  concept: moving-clocks
  kind: check
  dimension: application
  format: order
  items:
  - Light is equally fast for everybody
  - In a moving clock, light goes slanted
  - The slanted way is longer
  - At the same speed, it takes longer
  - So each tick takes longer
  decoys:
  - The wind of the flight slows the light down
  replies:
  - piece: The wind of the flight slows the light down
    note: It works in empty space, and light keeps its speed.
  - piece: So each tick takes longer
    before: The slanted way is longer
    note: That’s why it takes longer.
  prompt: How does it follow that moving clocks run slow? One piece doesn’t belong.
  reference_answer: One measured fact, and the rest is geometry.
  difficulty: 2
- key: from-light-to-time-2
  concept: moving-clocks
  kind: check
  dimension: application
  format: order
  items:
  - Put two atomic clocks side by side
  - Set both to the same time
  - Take one on a fast trip
  - Bring it back and compare
  - The traveler shows less
  decoys:
  - Wind up the traveling clock again on the way
  replies:
  - piece: Wind up the traveling clock again on the way
    note: Then you’d have disturbed it.
  - piece: The traveler shows less
    before: Take one on a fast trip
    note: Before that, they agree.
  prompt: How do you test it with two clocks? One piece doesn’t belong.
  reference_answer: Only if they meet again do both agree on who has less.
  difficulty: 2
  case_of: from-light-to-time
- key: from-light-to-time-3
  concept: moving-clocks
  kind: check
  dimension: application
  format: order
  items:
  - A probe at 90% of the speed of light
  - A ship at 60% of it
  - A satellite at 4 km/s
  - A jet at 0.25 km/s
  decoys: []
  replies:
  - piece: A satellite at 4 km/s
    before: A ship at 60% of it
    note: 60% of the speed of light is 180,000 km/s.
  - piece: A jet at 0.25 km/s
    before: A satellite at 4 km/s
    note: The satellite is 16 times as fast.
  prompt: Put these trips in order by how much the clock on board falls behind, the most first. All take one year
    for us.
  reference_answer: 'The faster, the more: months, months, a few thousandths of a second, hardly anything.'
  difficulty: 2
  case_of: from-light-to-time
- key: true-for-time
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if I run fast enough, I can catch up with light.”'
  - 'You measure light, and it runs away from you at 300,000 km/s. Faster, and measure again: 300,000 km/s.'
  - It never gets slower for you. The claim breaks.
  parts:
  - kind: choice
    ask: Is it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: A ball thrown forward from a train gets faster. Is light a ball?
    inOrder:
    - Yes, always
    - Not always
    reply: The light runs at 300,000 km/s, for the ship and for us.
  - kind: choice
    ask: So what does change?
    right:
    - Its color
    wrong:
    - t: Nothing at all
      note: Waves from an approaching ship are squeezed together.
    - t: Its brightness only
      note: That also changes, but there’s something you’d see first.
    reply: More waves in each second, at the same speed.
  prompt: '**Claim:** a headlight on a fast spaceship sends out light that’s faster than usual.'
  reference_answer: That’s so strange that nobody believed it at first. But it has been measured over and over.
  difficulty: 2
- key: true-for-time-2
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if I run fast enough, I can catch up with light.”'
  - 'You measure light, and it runs away from you at 300,000 km/s. Faster, and measure again: 300,000 km/s.'
  - It never gets slower for you. The claim breaks.
  parts:
  - kind: choice
    ask: Do they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What could they compare it with?
    inOrder:
    - Yes, always
    - Not always
    reply: Their heart and their thoughts slow down just as much.
  - kind: choice
    ask: When do they notice?
    right:
    - When they meet someone who stayed home
    wrong:
    - t: When the ship is above 50% of the speed of light
      note: On board, nothing changes at any speed.
    - t: When they look at their own face in the mirror
      note: It looks as it always does.
    reply: 'Two clocks side by side: one shows less.'
  prompt: '**Claim:** on a fast ship, an astronaut notices that their own clock runs slow.'
  reference_answer: On board, all physics is normal. That’s the other half of Einstein’s idea.
  difficulty: 2
  case_of: true-for-time
- key: true-for-time-3
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if I run fast enough, I can catch up with light.”'
  - 'You measure light, and it runs away from you at 300,000 km/s. Faster, and measure again: 300,000 km/s.'
  - It never gets slower for you. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: What if a wristwatch behaved differently from a light clock?
    inOrder:
    - Yes, always
    - Not always
    reply: Then you’d notice on board that you’re moving. But nobody can.
  - kind: choice
    ask: So what is it that runs slow?
    right:
    - Time itself
    wrong:
    - t: Only clocks with light in them
      note: Muons have no light in them.
    - t: Only the hands of the clock
      note: Hearts slow down as well.
    reply: Anything that takes time takes longer.
  prompt: '**Claim:** every clock that moves past you runs slow for you, whatever it’s made of.'
  reference_answer: Not a fault of clocks. It’s how time works.
  difficulty: 2
  case_of: true-for-time
- key: time-code
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  code:
  - from math import sqrt
  - speed, years = 0.6, 10
  - print(round(years * sqrt(1 - speed**2), 6))
  solved:
  - 'A smaller one: speed 0.8. 0.8 × 0.8 = 0.64. 1 − 0.64 = 0.36. Its root is 0.6.'
  - So for each year here, 0.6 years pass on board.
  - 'With speed 0, it’s 1: no difference.'
  parts:
  - kind: number
    ask: What does it print?
    right: 8
    slips:
    - t: 6.4
      note: The square root of 0.64 is 0.8.
    - t: 12.5
      note: It’s times 0.8.
    reply: 1 − 0.36 = 0.64, its root is 0.8, and 10 × 0.8.
  - kind: choice
    ask: With speed = 0.0001, which is faster than any probe flies, what comes out?
    right:
    - Practically 10
    wrong:
    - t: Practically 0
      note: 1 minus nearly nothing is nearly 1.
    - t: Exactly 5
      note: Half speed doesn’t come into it.
    reply: 9.99999995.
  prompt: How many years pass on board? Speed is a share of the speed of light. Read the code before you run it.
  reference_answer: At everyday speeds, the root is nearly 1. That’s why nobody noticed for so long.
  difficulty: 2
- key: time-code-2
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  code:
  - from math import sqrt
  - speed = 1.2
  - print(sqrt(1 - speed**2))
  solved:
  - 'A smaller one: speed 0.8. 0.8 × 0.8 = 0.64. 1 − 0.64 = 0.36. Its root is 0.6.'
  - So for each year here, 0.6 years pass on board.
  - 'With speed 0, it’s 1: no difference.'
  parts:
  - kind: choice
    ask: What happens?
    right:
    - It stops with an error
    wrong:
    - t: It prints a negative time
      note: The root of a minus number isn’t a number at all.
    - t: It prints 0
      note: That would be at exactly 1.0.
    reply: 1 − 1.44 is negative, and sqrt can’t do that.
  - kind: choice
    ask: What’s the code telling you?
    right:
    - The rule doesn’t allow such a speed
    wrong:
    - t: Time runs backward up there
      note: The rule gives no time at all.
    - t: Python can’t calculate well enough
      note: No computer gets a root out of that.
    reply: At the speed of light, it’s already 0.
  prompt: Somebody lets the ship fly faster than light. Read the code before you run it.
  reference_answer: Nothing that has mass has ever reached the speed of light. Here you see it in the formula.
  difficulty: 2
  case_of: time-code
- key: time-code-3
  concept: moving-clocks
  kind: check
  dimension: application
  format: steps
  code:
  - from math import sqrt
  - up, sideways = 4, 3
  - slanted = sqrt(up**2 + sideways**2)
  - print(slanted / up)
  solved:
  - 'A smaller one: speed 0.8. 0.8 × 0.8 = 0.64. 1 − 0.64 = 0.36. Its root is 0.6.'
  - So for each year here, 0.6 years pass on board.
  - 'With speed 0, it’s 1: no difference.'
  parts:
  - kind: number
    ask: What does it print?
    right: 1.25
    slips:
    - t: 0.8
      note: The slanted way is divided by the one on board.
    - t: 1.75
      note: Slanted isn’t 4 + 3. It’s the root of 16 + 9.
    reply: 5 ÷ 4.
  - kind: choice
    ask: You set sideways = 0. What comes out, and what does it mean?
    right:
    - '1: a clock at rest ticks normally'
    wrong:
    - t: '0: a clock at rest doesn’t tick'
      note: 4 ÷ 4 isn’t 0.
    - t: '1.25: the clock is broken'
      note: Without the sideways part, slanted is the same as up.
    reply: No motion, no difference.
  prompt: The slanted way of light, by Pythagoras. Read the code before you run it.
  reference_answer: Each tick takes 1.25 times as long.
  difficulty: 2
  case_of: time-code
- key: clock-recall-1
  concept: moving-clocks
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A ship flies past you, with a light clock on board.
  reference_answer: Same speed, longer way.
  difficulty: 1
  text: For you, its light goes a {{longer}} way, but it isn’t any {{faster}}. So each tick takes {{more time}}.
  decoys:
  - shorter
  - slower
  - less time
- key: clock-recall-2
  concept: moving-clocks
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: At 80% of the speed of light, 0.6 years pass on board for each year on Earth. The trip takes 20 years
    for Earth. How many years older is the crew?
  reference_answer: 20 × 0.6.
  difficulty: 1
  answer: 12
  tolerance: 0
  unit: years
- key: clock-recall-3
  concept: moving-clocks
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two friends are the same age. One flies off at high speed and comes back.
  reference_answer: Time itself ran slow, not only the clock.
  difficulty: 1
  text: The traveler is now {{younger}}. On the way, they noticed {{nothing}}, because their heart ran {{just like}}
    their clock.
  decoys:
  - older
  - that time was slow
  - faster than
- key: clock-apply-1
  concept: moving-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: On board, a flash goes 8 m up. Seen from outside, the ship moves 6 m sideways. How many times as long
    does a tick take, seen from outside?
  reference_answer: 10 ÷ 8.
  difficulty: 3
  answer: 1.25
  tolerance: 0
- key: clock-apply-2
  concept: moving-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A particle lives 3 millionths of a second at rest. It flies so fast that its clock runs 10 times slower.
    Light gets 300 m far in a millionth of a second. About how many km does it get?
  reference_answer: 30 millionths × 300 m = 9000 m.
  difficulty: 3
  answer: 9
  tolerance: 0
  unit: km
- key: clock-distinguish-1
  concept: moving-clocks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Your clock and your friend’s disagree. Is one of them faulty, or did time really run differently?
  reference_answer: A fault hits one clock. Time hits all of them alike.
  difficulty: 3
  groups:
    A faulty clock:
    - It falls behind on the table right beside the other one
    - A second clock on the same trip didn’t fall behind
    Time ran differently:
    - Three different clocks on the trip fell behind by the same amount
    - The particles on board lived longer by the same factor
  replies:
  - piece: Three different clocks on the trip fell behind by the same amount
    note: Three faults wouldn’t be equally big.
- key: clock-transfer-1
  concept: moving-clocks
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: On a walkway at the airport, you walk straight across it while it carries you along. Seen from the hall,
    what’s like the light in a moving clock?
  reference_answer: The geometry is the same. Only light refuses to get faster.
  difficulty: 3
  options:
  - text: Your way is slanted and longer
    correct: true
  - text: Your way is straight across and just as long
    note: The walkway carries you sideways.
  - text: You’re faster, so it takes just as long
    note: 'That’s the difference: you get faster, light doesn’t.'
- key: clock-transfer-2
  concept: moving-clocks
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A film shows twins: one comes back from space far older than the other. What’s wrong?'
  reference_answer: Their clocks ran slow, and so did they.
  difficulty: 3
  options:
  - text: The traveler should be the younger one
    correct: true
  - text: Nothing, traveling makes you older
    note: Less time passes on board.
  - text: Twins always stay the same age
    note: Not after such a trip.
- key: clock-connect-1
  concept: moving-clocks
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: At 60% of the speed of light, 1 year here is 0.8 years on board. The code prints 0.4. Fix the wrong line.
  reference_answer: 'It comes from Pythagoras, so there are squares and a root: √(1 − 0.36) = 0.8.'
  difficulty: 3
  code: true
  lines:
  - from math import sqrt
  - speed = 0.6
  - share = 1 - speed
  - print(share)
  wrong: 2
  fix: share = sqrt(1 - speed**2)
  decoys:
  - share = sqrt(1 - speed)
  - share = 1 / speed
  replies:
  - piece: share = sqrt(1 - speed)
    note: That gives 0.63. The speed has to be squared.
  - piece: share = 1 / speed
    note: Then more time would pass on board.
---

## How fast is its light? {#light}
<!-- locator: Idea 1 -->
<!-- concept: moving-clocks -->
<!-- short -->

Each cesium atom ticks the same. But fly a clock made of them around the world, and it’s behind when it lands. It isn’t broken. To see why, you need only one strange fact about light, and Pythagoras.

<!-- figure: 1 -->

### A clock made of light

<!-- figure: 2 -->

<!-- task: the-light-clock -->

<!-- task: from-light-to-time -->

## Clock or time? {#time}
<!-- locator: Idea 2 -->
<!-- concept: moving-clocks -->
<!-- short -->

<!-- figure: 3 -->

### How old is the twin?

<!-- figure: 4 -->

<!-- task: how-much-younger -->

<!-- task: same-for-all -->

<!-- task: true-for-time -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: moving-clocks -->
<!-- short -->

<!-- task: time-code -->

### Tell a friend
Light is equally fast for everybody. In a moving clock, it has a longer way, so each tick takes longer. That’s true of every clock, and of hearts as well: less time really passes on the trip.

Next puzzle: GPS satellites are fast, so their clocks should fall behind. In fact they run ahead. What’s pulling the other way?

## But who is moving? {#full-who}
<!-- locator: Full text -->

For the crew, the ship stands still and you fly past. So they say that your clock runs slow. Both are right, as long as you just fly past each other.

Then why is the traveler the younger twin in the end? Because the two aren’t alike. The traveler has to turn around and feels it. The one at home doesn’t. Only for the one who never turned around is the simple calculation right for the whole trip.

As long as they’re apart, it’s not even clear what “now” means on the other side. Only when they meet do both look at the same two clocks.

## The formula from Pythagoras {#full-pythagoras}
<!-- locator: Full text -->

On board, the flash goes up by 1. From outside, a tick takes t. In this time, the ship goes speed × t sideways (with the speed as a share of the speed of light), and the light goes t along the slanted line.

Pythagoras: t × t = 1 + speed × speed × t × t. Solve for t, and you get **t = 1 ÷ √(1 − speed²)**.

At 0.6: √0.64 = 0.8, and 1 ÷ 0.8 = 1.25. At 1, there’s a 0 below the line: a clock can’t get that far.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Einstein’s Postulates](https://openstax.org/books/college-physics-2e/pages/28-1-einsteins-postulates) and [Simultaneity and Time Dilation](https://openstax.org/books/college-physics-2e/pages/28-2-simultaneity-and-time-dilation) in College Physics 2e by OpenStax, a free textbook.
