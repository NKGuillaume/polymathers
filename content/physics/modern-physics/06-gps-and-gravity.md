---
slug: gps-and-gravity
title: GPS and gravity
objectives:
- Turn a clock’s error into meters on the map
- Weigh two effects on time against each other
- Decide how small an error still matters
concepts:
- gps-and-gravity
exercises:
- key: time-into-meters
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a clock is off by 1 millionth of a second. Light gets 300 m far in that time.'
  - So the distance is off by 300 m.
  - 'A thousandth of that, a billionth of a second: 30 cm.'
  parts:
  - kind: number
    ask: How many km away is the satellite?
    right: 21000
    slips:
    - t: 4285714
      note: Times, not divided by.
    - t: 300000
      note: That’s how far it gets in a whole second.
    reply: 300,000 × 0.07.
  - kind: number
    ask: The satellite’s clock is off by 0.000001 s. By how many meters is the distance off?
    right: 300
    slips:
    - t: 0.3
      note: That’s in km.
    - t: 21000
      note: 'Only the error counts: 300,000 km/s × 0.000001 s.'
    reply: 0.3 km.
  prompt: 'A satellite sends: “it’s exactly 12:00 up here.” The signal reaches your phone 0.07 s later. Radio runs
    at 300,000 km/s.'
  reference_answer: A millionth of a second too much, and you’re standing in the next street.
  difficulty: 2
- key: time-into-meters-2
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a clock is off by 1 millionth of a second. Light gets 300 m far in that time.'
  - So the distance is off by 300 m.
  - 'A thousandth of that, a billionth of a second: 30 cm.'
  parts:
  - kind: number
    ask: By how many billionths of a second may the clock be off, at most?
    right: 10
    slips:
    - t: 100
      note: 300 m in 1000 billionths. So 3 m are?
    - t: 1
      note: That’s only 30 cm.
    reply: 1000 billionths × 3 ÷ 300.
  - kind: choice
    ask: Your watch is off by half a second. How many km would that be?
    right:
    - 150,000
    wrong:
    - t: '150'
      note: Half of 300,000 km.
    - t: Nothing, half a second is fine
      note: For a bus, yes. Not for light.
    reply: Nearly halfway to the Moon.
  prompt: You want to know which lane of a road you’re in. For that, a distance may be off by 3 m at most. Light
    goes 300 m in a millionth of a second.
  reference_answer: How good a clock has to be depends on what you want to do with it.
  difficulty: 2
  case_of: time-into-meters
- key: time-into-meters-3
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a clock is off by 1 millionth of a second. Light gets 300 m far in that time.'
  - So the distance is off by 300 m.
  - 'A thousandth of that, a billionth of a second: 30 cm.'
  parts:
  - kind: choice
    ask: What does that do to the distances?
    right:
    - All of them are wrong by the same amount
    wrong:
    - t: Only those to far satellites are wrong
      note: The error of your clock is in each of them.
    - t: Nothing, the satellites have good clocks
      note: The time of arrival comes from your clock.
    reply: Same clock, same error.
  - kind: choice
    ask: Three distances give your position, if the clock is right. What helps with the unknown error?
    right:
    - A fourth satellite
    wrong:
    - t: A longer wait
      note: The error stays.
    - t: A bigger antenna
      note: The signal isn’t the trouble.
    reply: 'Four unknowns, four measurements: left, forward, up and time.'
  prompt: Your phone only has a cheap clock. It’s off by a fraction of a second, and that by the same amount for
    all satellites.
  reference_answer: That’s why GPS needs 4 satellites. And on top, your phone gets the exact time for free.
  difficulty: 2
  case_of: time-into-meters
- key: two-against-each-other
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: one effect makes a clock gain 9, another one makes it lose 4.'
  - '9 − 4 = 5: in all, it gains.'
  - Always ask for both, and in which direction each of them pulls.
  parts:
  - kind: number
    ask: By how many millionths of a second does it run ahead each day?
    right: 38
    slips:
    - t: 52
      note: They pull in opposite directions.
    - t: -38
      note: Gravity wins here.
    reply: 45 − 7.
  - kind: number
    ask: Light gets 0.3 km far in a millionth of a second. By how many km would a distance be off after one day?
    right: 11.4
    slips:
    - t: 38
      note: Times 0.3.
    - t: 127
      note: 38 × 0.3, not ÷ 0.3.
    reply: 38 × 0.3.
  prompt: 'High up, gravity is weaker. There, clocks run faster: in a GPS orbit, by 45 millionths of a second each
    day. Through its speed, the satellite loses 7 of them.'
  reference_answer: 11 km after a single day. Without Einstein, GPS would be useless before lunch.
  difficulty: 2
- key: two-against-each-other-2
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: one effect makes a clock gain 9, another one makes it lose 4.'
  - '9 − 4 = 5: in all, it gains.'
  - Always ask for both, and in which direction each of them pulls.
  parts:
  - kind: number
    ask: By how many millionths does it fall behind each day?
    right: 24
    slips:
    - t: 32
      note: They pull in opposite directions.
    - t: 4
      note: That’s only gravity.
    reply: 28 − 4.
  - kind: choice
    ask: Why does speed win here, and gravity in the GPS orbit?
    right:
    - Low down, it’s faster
    wrong:
    - t: The station is bigger
      note: Size doesn’t matter.
    - t: The station has no gravity at all
      note: At 400 km, gravity is nearly as strong as down here.
    reply: The lower the orbit, the faster you have to be.
  prompt: The space station flies just 400 km up. Weaker gravity makes its clock gain about 4 millionths of a second
    each day. Its high speed makes it lose 28.
  reference_answer: After half a year up there, an astronaut is about 4 thousandths of a second younger.
  difficulty: 2
  case_of: two-against-each-other
- key: two-against-each-other-3
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: one effect makes a clock gain 9, another one makes it lose 4.'
  - '9 − 4 = 5: in all, it gains.'
  - Always ask for both, and in which direction each of them pulls.
  parts:
  - kind: choice
    ask: A satellite loses 10 millionths a day. Where does it fly?
    right:
    - Below that orbit
    wrong:
    - t: Above it
      note: There, clocks run ahead.
    - t: Exactly in it
      note: There, it would lose nothing.
    reply: 'Low and fast: speed wins.'
  - kind: choice
    ask: You lift it, slowly, higher and higher. What happens to its clock?
    right:
    - It loses less, then it gains
    wrong:
    - t: It loses more and more
      note: Higher up it gets slower, and gravity weaker.
    - t: Nothing, a clock is a clock
      note: Time depends on where you are and how you move.
    reply: Through zero, and then ahead.
  prompt: Somewhere in between, there’s an orbit where a clock neither gains nor loses. Below it, clocks fall behind,
    above it, they run ahead.
  reference_answer: Two effects, one sum. First know both, then decide which one you can ignore.
  difficulty: 2
  case_of: two-against-each-other
- key: matters-or-not
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: sort
  groups:
    It doesn’t matter:
    - An alarm clock
    - A parking ticket
    It matters a lot:
    - A GPS satellite
    - Two stations that share one radio channel by turns
  replies:
  - piece: Two stations that share one radio channel by turns
    note: Turns can be a few millionths of a second long.
  prompt: A clock is off by a thousandth of a second. Does it matter?
  reference_answer: A thousandth of a second is 300 km for light. The same error can be nothing or a disaster.
  difficulty: 2
- key: matters-or-not-2
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: sort
  groups:
    Runs ahead:
    - On the top of a mountain
    - In a balloon that hangs still in the air
    Falls behind:
    - At the bottom of a deep mine
    - At the bottom of the sea
  replies:
  - piece: At the bottom of a deep mine
    note: Deeper down, time runs more slowly.
  prompt: Which clock runs ahead, compared with one at sea level? None of them moves much.
  reference_answer: 'Higher up: faster. Each km makes about 9 billionths of a second a day.'
  difficulty: 2
  case_of: matters-or-not
- key: matters-or-not-3
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: sort
  groups:
    Drifts evenly:
    - A clock that gains a bit each day
    - A satellite that sinks a bit on each orbit
    Jumps around:
    - A signal that bounces off changing house walls
    - Noise on top of a weak signal
  replies:
  - piece: A signal that bounces off changing house walls
    note: Sometimes it takes a detour, sometimes not.
  prompt: Does this move the pin evenly in one direction, or does it make it jump?
  reference_answer: Even causes drift, chance jumps. You can tell them apart by looking for longer.
  difficulty: 2
  case_of: matters-or-not
- key: where-am-i
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: order
  items:
  - A satellite sends its time and place
  - The phone notes when the signal arrives
  - Time on the way × speed of light = distance
  - It does the same with at least 3 more
  - Only one place fits all of the distances
  decoys:
  - The phone asks the satellite where it is
  replies:
  - piece: The phone asks the satellite where it is
    note: It sends nothing up there. It only listens.
  - piece: Time on the way × speed of light = distance
    before: The phone notes when the signal arrives
    note: First it has to have the time.
  prompt: How does your phone find out where it is? One piece doesn’t belong.
  reference_answer: The phone only listens. No satellite knows where you are.
  difficulty: 2
- key: where-am-i-2
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: order
  items:
  - Work out both effects for the orbit
  - 'Add them: 38 millionths ahead each day'
  - On the ground, set the clock to run slower by that much
  - Launch it
  - Up there, it runs in step with the ground
  decoys:
  - Switch off gravity near the clock
  replies:
  - piece: Switch off gravity near the clock
    note: Nobody can do that. But you can reckon with it.
  - piece: Launch it
    before: On the ground, set the clock to run slower by that much
    note: Later you can only correct by radio.
  prompt: How did the engineers deal with Einstein? One piece doesn’t belong.
  reference_answer: The mistake is known in advance, so it’s built in with a minus.
  difficulty: 2
  case_of: where-am-i
- key: where-am-i-3
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: order
  items:
  - Know your place to 30 cm
  - Know your place to 30 m
  - Talk to someone by satellite without gaps
  - Catch a bus
  decoys:
  - Measure the length of a table with a ruler
  replies:
  - piece: Measure the length of a table with a ruler
    note: A ruler doesn’t need a clock at all.
  - piece: Catch a bus
    before: Know your place to 30 m
    note: Half a minute is fine for a bus.
  prompt: Sort these by how good the clock has to be, the best first. One piece doesn’t belong.
  reference_answer: A billionth, a ten-millionth, a hundredth of a second, half a minute.
  difficulty: 2
  case_of: where-am-i
- key: true-for-gps
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “gravity only pulls on things, it doesn’t touch time.”'
  - Put two of the best clocks on two shelves, one 33 cm higher.
  - The upper one runs ahead. That was measured in 2010. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: GPS satellites fly at 4 km/s. That’s about a hundred-thousandth of it.
    inOrder:
    - Yes, always
    - Not always
    reply: Without it, each distance would be off by 11 km after one day.
  - kind: choice
    ask: What makes such a tiny effect matter?
    right:
    - It adds up, and light is very fast
    wrong:
    - t: The satellites are very heavy
      note: Their mass doesn’t matter.
    - t: The satellites are very far away
      note: Distance alone does no harm.
    reply: Small error × huge speed = a big distance.
  prompt: '**Claim:** relativity only matters near the speed of light.'
  reference_answer: Don’t ask “is it small?”. Ask “is it small compared with what I need?”.
  difficulty: 2
- key: true-for-gps-2
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “gravity only pulls on things, it doesn’t touch time.”'
  - Put two of the best clocks on two shelves, one 33 cm higher.
  - The upper one runs ahead. That was measured in 2010. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: 'Mountain and valley, tower and cellar: which one is ahead?'
    inOrder:
    - Yes, always
    - Not always
    reply: The upper one, each time it was measured.
  - kind: choice
    ask: You live on the 30th floor. Do you get older faster than somebody on the first?
    right:
    - Yes, by some millionths of a second in a lifetime
    wrong:
    - t: Yes, by about a week in a lifetime
      note: 'Far less: it’s about a billionth of a second a day.'
    - t: No, buildings don’t count
      note: 100 m up is 100 m up.
    reply: About a billionth of a second a day.
  prompt: '**Claim:** higher up, where gravity is weaker, a clock at rest runs faster.'
  reference_answer: Nobody moves to the cellar for that. But a clock in a lab can see it.
  difficulty: 2
  case_of: true-for-gps
- key: true-for-gps-3
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “gravity only pulls on things, it doesn’t touch time.”'
  - Put two of the best clocks on two shelves, one 33 cm higher.
  - The upper one runs ahead. That was measured in 2010. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Part of it cancels, like the error of your own clock. But what else do the satellites tell you?
    inOrder:
    - Yes, always
    - Not always
    reply: They also say where they are, and that depends on their time.
  - kind: choice
    ask: A satellite flies 4 km in a second. What if its time were wrong by 1 s?
    right:
    - It would be 4 km from where it says
    wrong:
    - t: It would be 1 m from where it says
      note: 4 km in each second.
    - t: It would stop sending
      note: It doesn’t notice.
    reply: So both time and place would be wrong.
  prompt: '**Claim:** if all satellite clocks gain equally much, you don’t have to correct anything.'
  reference_answer: An error that’s equal everywhere is the kindest one. But don’t count on it.
  difficulty: 2
  case_of: true-for-gps
- key: drift-code
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  code:
  - 'gain = 45 - 7          # millionths of a second a day'
  - days = 3
  - print(round(gain * days * 0.3, 1))
  solved:
  - 'A smaller one: 10 millionths a day, 2 days: 20. Times 0.3 km: 6 km.'
  - With a correction of 10, it’s 0 each day.
  - Errors that always go the same way add up. Look for the loop.
  parts:
  - kind: number
    ask: What does it print?
    right: 34.2
    tolerance: 0.3
    slips:
    - t: 11.4
      note: That’s after one day.
    - t: 114
      note: Times 0.3 km.
    reply: 38 × 3 × 0.3.
  - kind: choice
    ask: Why does it keep growing?
    right:
    - Each day adds to the day before
    wrong:
    - t: The satellite flies farther away
      note: It stays in its orbit.
    - t: Light gets faster
      note: Never.
    reply: Always in the same direction.
  prompt: How far is a distance off after some days? Read the code before you run it.
  reference_answer: Chance errors often cancel. A drift never does.
  difficulty: 2
- key: drift-code-2
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  code:
  - gravity, speed = 45, -7
  - 'correction = +7        # for the speed only'
  - print(gravity + speed + correction)
  solved:
  - 'A smaller one: 10 millionths a day, 2 days: 20. Times 0.3 km: 6 km.'
  - With a correction of 10, it’s 0 each day.
  - Errors that always go the same way add up. Look for the loop.
  parts:
  - kind: number
    ask: What does it print?
    right: 45
    slips:
    - t: 38
      note: The 7 is added back.
    - t: 0
      note: That’s with both corrections.
    reply: 45 − 7 + 7.
  - kind: choice
    ask: Is that better or worse than no correction at all?
    right:
    - Worse, 45 instead of 38
    wrong:
    - t: Better, half of it is done
      note: The two had partly canceled each other.
    - t: Just the same
      note: 45 isn’t 38.
    reply: Two errors had been working against each other.
  prompt: Somebody corrects for the speed, but forgets gravity. Read the code before you run it.
  reference_answer: Fixing only one of two errors can make things worse.
  difficulty: 2
  case_of: drift-code
- key: drift-code-3
  concept: gps-and-gravity
  kind: check
  dimension: application
  format: steps
  code:
  - true = [2, 4, 5]
  - 'seen = [t + 5 for t in true]   # clock is off by 5'
  - print([b - a for a, b in zip(seen, seen[1:])])
  solved:
  - 'A smaller one: 10 millionths a day, 2 days: 20. Times 0.3 km: 6 km.'
  - With a correction of 10, it’s 0 each day.
  - Errors that always go the same way add up. Look for the loop.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[2, 1]'
    wrong:
    - t: '[7, 9, 10]'
      note: Those are the measured times.
    - t: '[5, 5, 5]'
      note: Nobody knows yet that it’s 5.
    reply: 9 − 7 and 10 − 9.
  - kind: choice
    ask: Now the phone’s clock is off by 50 instead of 5. What does it print?
    right:
    - The same
    wrong:
    - t: Ten times as much
      note: The error is in each of them, so it drops out.
    - t: Nothing but zeros
      note: The satellites are still equally far apart.
    reply: Differences don’t care about a shared error.
  prompt: Your phone’s clock is off by the same amount for each satellite. Read the code before you run it.
  reference_answer: 'The trick behind the fourth satellite: what’s wrong everywhere by the same amount can be subtracted.'
  difficulty: 2
  case_of: drift-code
- key: gps-recall-1
  concept: gps-and-gravity
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A clock on a satellite high up, with two effects on it.
  reference_answer: 45 ahead, 7 behind.
  difficulty: 1
  text: Weaker gravity makes it run {{faster}}, its speed makes it run {{slower}}. In the GPS orbit, {{gravity}}
    wins.
  decoys:
  - not at all
  - as usual
  - speed
- key: gps-recall-2
  concept: gps-and-gravity
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A satellite’s clock is off by 2 millionths of a second. By how many meters is the distance off? Light
    gets 300 m far in a millionth of a second.
  reference_answer: 2 × 300.
  difficulty: 1
  answer: 600
  tolerance: 0
  unit: m
- key: gps-recall-3
  concept: gps-and-gravity
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: GPS has to know your place to a few meters.
  reference_answer: Known errors get built in, unknown ones get measured.
  difficulty: 1
  text: Before launch, each clock is set to run a bit {{too slowly}}. Without that, the error would {{grow}} every
    day. And the error of your own phone’s clock is found with {{a fourth satellite}}.
  decoys:
  - too fast
  - stay the same
  - a better battery
- key: gps-apply-1
  concept: gps-and-gravity
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A clock on a mountain 3 km up gains 9 billionths of a second a day for each km. How many billionths is
    it ahead after 10 days?
  reference_answer: 3 × 9 × 10.
  difficulty: 2
  answer: 270
  tolerance: 0
- key: gps-apply-2
  concept: gps-and-gravity
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A satellite loses 20 millionths of a second a day by its speed and gains 35 by its height. By how many
    km would a distance be off after 2 days? Light gets 0.3 km far in a millionth of a second.
  reference_answer: 15 × 2 × 0.3.
  difficulty: 3
  answer: 9
  tolerance: 0
  unit: km
- key: gps-distinguish-1
  concept: gps-and-gravity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these errors can you correct ahead of time, and which do you have to measure?
  reference_answer: What’s always the same can be built in. What changes has to be measured.
  difficulty: 3
  groups:
    Correct ahead of time:
    - A clock up there gains 38 millionths a day
    - A cable always makes the signal 10 billionths late
    You have to measure it:
    - How far off a cheap phone clock is right now
    - How much the air slows the signal down today
  replies:
  - piece: A cable always makes the signal 10 billionths late
    note: Measure it once, then subtract it forever.
- key: gps-transfer-1
  concept: gps-and-gravity
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Your kitchen scale shows 12 g too much, always. Your recipe needs 500 g, or the difference between two
    bowls. When does the error hurt?
  reference_answer: A shared error cancels in differences, like the clock of your phone.
  difficulty: 3
  options:
  - text: Only for the 500 g
    correct: true
  - text: For both, wrong is wrong
    note: In a difference, the 12 g drop out.
  - text: Only for the difference
    note: There, both are wrong by the same.
- key: gps-transfer-2
  concept: gps-and-gravity
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You save a tiny rounding error of 0.001 cents on each sale, always downward. When does it matter?
  reference_answer: 'Small and always in the same direction: that’s a drift.'
  difficulty: 3
  options:
  - text: With very many sales
    correct: true
  - text: Never, nobody has 0.001 cents
    note: A billion of them are 10,000 dollars.
  - text: Only with very expensive things
    note: It’s equally big for each sale.
- key: gps-connect-1
  concept: gps-and-gravity
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: '45 millionths gained by height, 7 lost by speed: after 2 days a distance is off by 22.8 km. The code
    prints 31.2. Fix the wrong line.'
  reference_answer: 38 × 2 × 0.3 = 22.8.
  difficulty: 3
  code: true
  lines:
  - height, speed, days = 45, 7, 2
  - gain = height + speed
  - print(round(gain * days * 0.3, 1))
  wrong: 1
  fix: gain = height - speed
  decoys:
  - gain = speed - height
  - gain = height
  replies:
  - piece: gain = speed - height
    note: Then it would fall behind. Gravity wins here.
  - piece: gain = height
    note: The speed counts as well.
---

## How much is a bit? {#meters}
<!-- locator: Idea 1 -->
<!-- concept: gps-and-gravity -->
<!-- short -->

Your phone says where you are, to within a few meters. It does that by listening to clocks 20,000 km up. How exact do they have to be?

<!-- figure: 1 -->

### Make the clock worse

<!-- figure: 2 -->

<!-- task: time-into-meters -->

<!-- task: matters-or-not -->

## What’s pulling the other way? {#gravity}
<!-- locator: Idea 2 -->
<!-- concept: gps-and-gravity -->
<!-- short -->

<!-- figure: 3 -->

<!-- task: two-against-each-other -->

### And your phone’s cheap clock?

<!-- figure: 4 -->

<!-- task: where-am-i -->

<!-- task: true-for-gps -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: gps-and-gravity -->
<!-- short -->

<!-- task: drift-code -->

### Tell a friend
GPS turns time into distance, and a millionth of a second is 300 m. Up there, weaker gravity makes clocks run ahead, and speed slows them down a bit. Each clock is corrected for that before launch. A tiny error matters if it’s multiplied by the speed of light, and adds up every day.

Next puzzle: a map pin drifts further off each day. Is it a clock, a wall, or noise?

## Why gravity slows time {#full-gravity-time}
<!-- locator: Full text -->

Send light up from the ground to a tower. Like a ball thrown upward, it pays for climbing. But light can’t get slower. It pays with its energy, so its frequency gets lower.

So fewer waves come in each second than were sent in each second down there. No wave gets lost on the way. That only fits if a second down there isn’t the same as one up here: down there, time runs more slowly.

In 1959, this was measured in a tower 22 m high. Today, the best clocks notice a difference of a few millimeters.

## How exact is exact enough? {#full-enough}
<!-- locator: Full text -->

- **Bus:** half a minute
- **Phone call by satellite:** a hundredth of a second
- **Cell towers that take turns:** a millionth
- **GPS to 3 m:** ten billionths
- **Measuring how continents drift:** a tenth of a billionth

What’s an error that “doesn’t matter”? That depends on what it’s multiplied with, and whether it adds up. Newton’s rules are wrong by less than a billionth for a satellite. Times the speed of light, times a day, that’s kilometers.

If all satellites ran ahead by exactly the same amount, your phone would take most of it for an error of its own clock. But orbits aren’t perfectly round, other systems use other orbits, and where a satellite is depends on time as well. So each one is corrected.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Error analysis for the Global Positioning System](https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System) on Wikipedia, with the numbers for speed and gravity.
