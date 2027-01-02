---
slug: heat-flow
title: Heat flow
objectives:
- Predict how hot something gets from the watts that go in
- Say what makes heat flow faster or slower
- Tell apart the three ways heat gets from place to place
concepts:
- heat-flow
exercises:
- key: how-hot-does-it-get
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a chip makes 2 W. For each watt, it has to be 15 degrees warmer than the room to get rid of
    it.'
  - 2 × 15 = 30 degrees above the room.
  - In a room of 20 degrees, that’s 50 degrees.
  parts:
  - kind: number
    ask: How many degrees above the air does the chip end up?
    right: 36
    slips:
    - t: 12
      note: That’s for one watt.
    - t: 58
      note: That’s its temperature. Here it’s about the difference.
    reply: 3 × 12.
  - kind: number
    ask: How warm is the chip then?
    right: 58
    slips:
    - t: 36
      note: Add the air’s 22 degrees.
    - t: 14
      note: It’s warmer than the air, not cooler.
    reply: 22 + 36.
  prompt: A phone makes 3 W of heat while you film. For each watt it has to get rid of, its chip must be 12 degrees
    warmer than the air. The air has 22 degrees.
  reference_answer: At 58 degrees, just as much flows out as comes in. Then it stays there.
  difficulty: 2
- key: how-hot-does-it-get-2
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a chip makes 2 W. For each watt, it has to be 15 degrees warmer than the room to get rid of
    it.'
  - 2 × 15 = 30 degrees above the room.
  - In a room of 20 degrees, that’s 50 degrees.
  parts:
  - kind: number
    ask: How warm is the chip?
    right: 71
    slips:
    - t: 36
      note: That’s the difference. Add the air.
    - t: 58
      note: That was at 22 degrees.
    reply: 35 + 36.
  - kind: choice
    ask: At 70 degrees, the phone slows its chip down. Why does that help?
    right:
    - Then fewer watts go in
    wrong:
    - t: Then the heat flows out faster
      note: It flows out more slowly when the chip is cooler.
    - t: Then the air gets cooler
      note: The air has other worries.
    reply: 'Less in: it settles at a lower temperature.'
  prompt: 'Same phone on a hot beach: 35 degrees in the shade. Again 3 W, and 12 degrees for each watt.'
  reference_answer: The difference stays the same, so all of it moves up by the 13 degrees of the air.
  difficulty: 2
  case_of: how-hot-does-it-get
- key: how-hot-does-it-get-3
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a chip makes 2 W. For each watt, it has to be 15 degrees warmer than the room to get rid of
    it.'
  - 2 × 15 = 30 degrees above the room.
  - In a room of 20 degrees, that’s 50 degrees.
  parts:
  - kind: number
    ask: How warm does the chip get?
    right: 82
    slips:
    - t: 58
      note: That was without the case.
    - t: 60
      note: That’s the difference.
    reply: 22 + 60.
  - kind: choice
    ask: Does the case make heat?
    right:
    - No, it only holds it back
    wrong:
    - t: Yes, 24 degrees of it
      note: The chip makes 3 W, with and without a case.
    - t: Yes, but only while you film
      note: The case doesn’t do anything by itself.
    reply: Same watts, harder way out.
  prompt: 'A case makes it harder for heat to get out: now it’s 20 degrees for each watt instead of 12. The chip
    makes 3 W, the air has 22 degrees.'
  reference_answer: 'Like a blanket: it doesn’t warm you, you warm yourself.'
  difficulty: 2
  case_of: how-hot-does-it-get
- key: faster-or-slower
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 60 W go through a window at 10 degrees of difference.'
  - 'At 20 degrees: twice as much, 120 W.'
  - 'With glass twice as thick: half of it again, 60 W.'
  parts:
  - kind: number
    ask: At night it’s −10 degrees outside. How many watts now?
    right: 300
    slips:
    - t: 400
      note: The difference was 20, now it’s 30.
    - t: 100
      note: Colder outside means more flows.
    reply: '30 degrees instead of 20: one and a half times as much.'
  - kind: number
    ask: Then you put in a window that holds back 3 times as well. How many watts at night?
    right: 100
    slips:
    - t: 900
      note: It holds back better, so less flows.
    reply: 300 ÷ 3.
  prompt: On a winter day, 20 degrees inside and 0 outside, 200 W flow out through a window.
  reference_answer: The difference drives it, the wall slows it down. Just like volts and ohms.
  difficulty: 2
- key: faster-or-slower-2
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 60 W go through a window at 10 degrees of difference.'
  - 'At 20 degrees: twice as much, 120 W.'
  - 'With glass twice as thick: half of it again, 60 W.'
  parts:
  - kind: number
    ask: How many degrees above the kitchen was it at first?
    right: 180
    slips:
    - t: 200
      note: Subtract the kitchen.
    reply: 200 − 20.
  - kind: choice
    ask: At 110 degrees, how fast does it lose heat, compared with the start?
    right:
    - Half as fast
    wrong:
    - t: Just as fast
      note: The difference is only 90 now.
    - t: Twice as fast
      note: The smaller the difference, the slower.
    reply: 90 is half of 180.
  prompt: Two pizzas at 200 degrees, straight from the oven, in a kitchen of 20 degrees. After a while, one is at
    110.
  reference_answer: So it cools fast at first and then ever more slowly. Wait a few minutes, and your tongue is
    safe.
  difficulty: 2
  case_of: faster-or-slower
- key: faster-or-slower-3
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 60 W go through a window at 10 degrees of difference.'
  - 'At 20 degrees: twice as much, 120 W.'
  - 'With glass twice as thick: half of it again, 60 W.'
  parts:
  - kind: choice
    ask: Where does it cool down faster?
    right:
    - On the tray
    wrong:
    - t: In the cloth
      note: Cloth holds air, and air holds heat back.
    - t: The same in both, it’s the same water
      note: The surface is different.
    reply: More surface, more ways out.
  - kind: number
    ask: The tray has 4 times the surface of the pot. The pot loses 50 W. How many does the tray lose at first?
    right: 200
    slips:
    - t: 50
      note: More surface, more watts.
    - t: 12.5
      note: Times 4, not divided by.
    reply: 4 × 50.
  prompt: You pour water of 80 degrees into a pot. You can wrap it in a cloth or spread it out on a flat tray.
  reference_answer: 'More surface, a bigger difference, a thinner wall: each of them lets more through.'
  difficulty: 2
  case_of: faster-or-slower
- key: three-ways
  concept: heat-flow
  kind: check
  dimension: application
  format: sort
  groups:
    It’s passed on by touch:
    - A spoon gets hot in the tea
    - Your hand cools on a metal rail
    Something carries it along:
    - Warm air rises from the heater
    - Blood brings warmth to your toes
    It’s radiated:
    - The Sun warms your face
    - A campfire glows on your knees
  replies:
  - piece: The Sun warms your face
    note: Between you and it, there’s nothing that could carry or touch.
  prompt: How does the heat get there?
  reference_answer: Touch, carrying, radiating. Only the last one works through empty space.
  difficulty: 2
- key: three-ways-2
  concept: heat-flow
  kind: check
  dimension: application
  format: sort
  groups:
    More gets out:
    - You take it out of its thick case
    - You hold it in front of a fan
    Less gets out:
    - You put it under a pillow
    - You leave it in the sun
  replies:
  - piece: You leave it in the sun
    note: It has to be warmer than the hot air around it, and on top, the Sun adds watts.
  prompt: Which change lets a phone get rid of more heat?
  reference_answer: Whatever lies around it, and how warm that is, decides.
  difficulty: 2
  case_of: three-ways
- key: three-ways-3
  concept: heat-flow
  kind: check
  dimension: application
  format: sort
  groups:
    Temperature:
    - How hot a spark of 1000 degrees is
    - What a thermometer shows
    Heat:
    - How much energy a warm bathtub gives to the room
    - What a heater delivers in an hour
  replies:
  - piece: How much energy a warm bathtub gives to the room
    note: It’s only 40 degrees, but there’s a lot of it.
  prompt: Is it about heat or about temperature?
  reference_answer: Temperature says how hot, heat says how much energy flows. A spark is hot, but has little to
    give.
  difficulty: 2
  case_of: three-ways
- key: way-out
  concept: heat-flow
  kind: check
  dimension: application
  format: order
  items:
  - Current flows through the chip’s switches
  - The atoms of the chip tremble harder
  - They push on those of the metal plate
  - The plate gets warm right up to its edge
  - Air takes the warmth along
  decoys:
  - The cold of the room flows in
  replies:
  - piece: The cold of the room flows in
    note: Cold isn’t a thing that flows. Heat flows out.
  - piece: The plate gets warm right up to its edge
    before: They push on those of the metal plate
    note: Somebody has to push first.
  prompt: How does heat get from a chip to the room? One piece doesn’t belong.
  reference_answer: From one to the next, always from the hotter to the cooler one.
  difficulty: 2
- key: way-out-2
  concept: heat-flow
  kind: check
  dimension: application
  format: order
  items:
  - The chip makes 4 W instead of 1 W
  - More comes in than goes out
  - The phone gets warmer
  - The difference to the air grows
  - As much goes out as comes in, and it stays there
  decoys:
  - The battery notices that it’s hot enough
  replies:
  - piece: The battery notices that it’s hot enough
    note: Nobody has to notice anything. It settles by itself.
  - piece: The difference to the air grows
    before: The phone gets warmer
    note: The air hasn’t changed.
  prompt: You turn on a game. Why does the phone get warm, but not endlessly? One piece doesn’t belong.
  reference_answer: It always finds the temperature at which both are equal.
  difficulty: 2
  case_of: way-out
- key: way-out-3
  concept: heat-flow
  kind: check
  dimension: application
  format: order
  items:
  - At 220 degrees
  - At 120 degrees
  - At 60 degrees
  - At 25 degrees, in a room of 20
  decoys:
  - At 20 degrees, in a room of 20
  replies:
  - piece: At 20 degrees, in a room of 20
    note: No difference, no flow. It isn’t losing any.
  prompt: A hot pan stands on a table. Put it in order by how fast it’s losing heat, the fastest first. One piece
    doesn’t belong.
  reference_answer: The bigger the difference to the room, the faster.
  difficulty: 2
  case_of: way-out
- key: true-for-heat
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “ice cubes make a drink cold by giving it their cold.”'
  - 'Measure: the ice gets warmer and melts, and that takes energy.'
  - The energy comes out of the drink. So heat flows from the drink to the ice. The claim breaks.
  parts:
  - kind: choice
    ask: Is it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Put a thermometer on both of them in the morning.
    inOrder:
    - Yes, always
    - Not always
    reply: After a night in the same room, both are at 20 degrees.
  - kind: choice
    ask: Why does metal feel colder then?
    right:
    - It takes your heat faster
    wrong:
    - t: It makes its own cold
      note: There’s no cold that could be made.
    - t: It’s smoother than wood
      note: Smooth plastic doesn’t feel that cold.
    reply: Your skin feels how fast it loses heat.
  prompt: '**Claim:** in the same room, metal is colder than wood.'
  reference_answer: 'In a sauna at 90 degrees, it’s the other way around: you can sit on the wood, but not on a
    nail.'
  difficulty: 2
- key: true-for-heat-2
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “ice cubes make a drink cold by giving it their cold.”'
  - 'Measure: the ice gets warmer and melts, and that takes energy.'
  - The energy comes out of the drink. So heat flows from the drink to the ice. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Have you ever seen a cup of tea get hotter in a cool room?
    inOrder:
    - Yes, always
    - Not always
    reply: Nobody ever has.
  - kind: choice
    ask: A fridge moves heat from cold to warm. Why isn’t that a case against it?
    right:
    - It doesn’t do it by itself
    wrong:
    - t: A fridge makes cold instead
      note: It pumps heat out, you can feel it at the back.
    - t: Inside it’s warmer than outside
      note: That would be a bad fridge.
    reply: It needs power from the plug.
  prompt: '**Claim:** by itself, heat flows from the hotter thing to the cooler one.'
  reference_answer: “By itself” is what counts. Why it’s so, you’ll see in the next lesson.
  difficulty: 2
  case_of: true-for-heat
- key: true-for-heat-3
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “ice cubes make a drink cold by giving it their cold.”'
  - 'Measure: the ice gets warmer and melts, and that takes energy.'
  - The energy comes out of the drink. So heat flows from the drink to the ice. The claim breaks.
  parts:
  - kind: choice
    ask: Do they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: 'Twice as much of what: the temperature, or the difference to the air?'
    inOrder:
    - Yes, always
    - Not always
    reply: The difference doubles.
  - kind: number
    ask: In a room of 20 degrees, a phone is at 40. How warm does it get with twice the watts?
    right: 60
    slips:
    - t: 80
      note: The difference was 20. Twice that is 40.
    - t: 40
      note: More in, so it has to be warmer.
    reply: 20 + 40.
  prompt: '**Claim:** twice as many watts make a phone twice as hot, from 40 to 80 degrees.'
  reference_answer: Always count from the air, not from zero.
  difficulty: 2
  case_of: true-for-heat
- key: heat-code
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  code:
  - tea, room = 100, 20
  - 'for step in range(2):'
  - '    tea = tea - (tea - room) / 4'
  - print(tea)
  solved:
  - 'A smaller one: 40 degrees in a room of 20. Each minute, half of the difference goes.'
  - 'After one minute: 20 + 10 = 30. After two: 20 + 5 = 25.'
  - It gets closer and closer to 20, but never below.
  parts:
  - kind: number
    ask: What does it print?
    right: 65
    slips:
    - t: 60
      note: The second time, the difference is only 60.
    - t: 80
      note: That’s after one step.
    reply: 100, 80, 65.
  - kind: choice
    ask: What does it print after very many steps?
    right:
    - Nearly 20
    wrong:
    - t: Nearly 0
      note: The room is at 20.
    - t: Something below 20
      note: The difference gets ever smaller, but it never turns around.
    reply: Then there’s hardly any difference left.
  prompt: Tea at 100 degrees in a room of 20. Each step, a quarter of the difference goes. Read the code before
    you run it.
  reference_answer: 'First 20 degrees in a step, then 15, then 11: ever more slowly.'
  difficulty: 2
- key: heat-code-2
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  code:
  - air, watts, per_watt = 25, 5, 10
  - chip = watts * per_watt
  - print(chip)
  solved:
  - 'A smaller one: 40 degrees in a room of 20. Each minute, half of the difference goes.'
  - 'After one minute: 20 + 10 = 30. After two: 20 + 5 = 25.'
  - It gets closer and closer to 20, but never below.
  parts:
  - kind: number
    ask: What does it print?
    right: 50
    slips:
    - t: 75
      note: Look at what’s added in line 2.
    - t: 25
      note: Something gets added to the air.
    reply: 5 × 10 = 50. The air isn’t in it.
  - kind: choice
    ask: What’s wrong?
    right:
    - The temperature of the air is missing
    wrong:
    - t: It should be watts ÷ degrees for each watt
      note: 'More watts, more degrees: times is right.'
    - t: Nothing, 50 degrees is right
      note: The chip is 50 degrees warmer than the air.
    reply: air + watts * per_watt = 75.
  prompt: The code says how warm a chip gets. Read the code before you run it.
  reference_answer: 50 is the difference. The chip is at 75 degrees.
  difficulty: 2
  case_of: heat-code
- key: heat-code-3
  concept: heat-flow
  kind: check
  dimension: application
  format: steps
  code:
  - air, per_watt, watts = 25, 10, 5
  - 'while air + watts * per_watt > 60:'
  - '    watts = watts - 1'
  - print(watts)
  solved:
  - 'A smaller one: 40 degrees in a room of 20. Each minute, half of the difference goes.'
  - 'After one minute: 20 + 10 = 30. After two: 20 + 5 = 25.'
  - It gets closer and closer to 20, but never below.
  parts:
  - kind: number
    ask: What does it print?
    right: 3
    slips:
    - t: 5
      note: At 5 W it would be at 75. That’s too much.
    - t: 4
      note: At 4 W it’s at 65. That’s still above 60.
    reply: '5 W: 75. 4 W: 65. 3 W: 55.'
  - kind: choice
    ask: On a day with 15 degrees instead of 25, what does it print?
    right:
    - '4'
    wrong:
    - t: '2'
      note: Cooler air helps.
    - t: '5'
      note: 5 W would still be 65.
    reply: 15 + 40 = 55. That’s fine.
  prompt: A phone protects itself. Read the code before you run it.
  reference_answer: In winter, your phone can run faster for longer.
  difficulty: 2
  case_of: heat-code
- key: heat-recall-1
  concept: heat-flow
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A metal chair and a wooden chair have been in a cool room all night.
  reference_answer: Your skin feels the flow, not the temperature.
  difficulty: 1
  text: Both have {{the same}} temperature. The metal feels colder because heat leaves your hand {{faster}}. Cold
    {{doesn’t flow}} into you.
  decoys:
  - a different
  - more slowly
  - flows
- key: heat-recall-2
  concept: heat-flow
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A charger makes 4 W of heat. For each watt, it has to be 8 degrees warmer than the air. The air has 20
    degrees. How warm does it get?
  reference_answer: 4 × 8 = 32, and 20 + 32.
  difficulty: 1
  answer: 52
  tolerance: 0
  unit: degrees
- key: heat-recall-3
  concept: heat-flow
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You turn a heater on and leave it on for a whole day.
  reference_answer: It settles where in and out are equal.
  difficulty: 1
  text: The room gets warmer until just as much heat {{goes out}} as comes in. On a colder day, it ends up {{cooler}},
    but the {{difference}} to the outside is the same.
  decoys:
  - gets lost inside
  - just as warm
  - temperature
- key: heat-apply-1
  concept: heat-flow
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A cabin loses 800 W when it’s 10 degrees warmer than outside. Your stove gives 2400 W. How many degrees
    warmer than outside does it get?
  reference_answer: 3 times the watts, 3 times the difference.
  difficulty: 2
  answer: 30
  tolerance: 0
  unit: degrees
- key: heat-apply-2
  concept: heat-flow
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chip may be at most 85 degrees. The air has 25, and it’s 15 degrees for each watt. How many watts may
    it make?
  reference_answer: 85 − 25 = 60, and 60 ÷ 15.
  difficulty: 3
  answer: 4
  tolerance: 0
  unit: W
- key: heat-distinguish-1
  concept: heat-flow
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Your laptop gets too hot. Is too much heat made, or does too little get out?
  reference_answer: 'In or out: each needs a different fix.'
  difficulty: 3
  groups:
    Too much is made:
    - It gets hot as soon as you render a video
    - A program in the background uses the chip all day
    Too little gets out:
    - The fan is full of dust
    - It lies on a thick blanket
  replies:
  - piece: The fan is full of dust
    note: The chip makes as much as ever, but the air can’t take it along.
- key: heat-transfer-1
  concept: heat-flow
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Two houses lie in the snow. One has thick snow on its roof, the other has none. They’re equally warm inside.
    What does that tell you?
  reference_answer: Its roof is warm on the outside, so the snow melts.
  difficulty: 3
  options:
  - text: The house without snow loses more heat
    correct: true
  - text: The house without snow is better sealed
    note: Then the snow would still be there.
  - text: The house with the snow has no heating
    note: They’re equally warm inside.
- key: heat-transfer-2
  concept: heat-flow
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: Water flows through a pipe the faster, the more the levels of two tanks differ. At 6 m of difference,
    it’s 30 liters a minute. How many at 2 m?
  reference_answer: A third of the difference, a third of the flow. Heat does the same.
  difficulty: 2
  answer: 10
  tolerance: 0
  unit: liters
- key: heat-connect-1
  concept: heat-flow
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: An oven at 180 degrees in a kitchen of 20 loses 400 W. At 100 degrees it’s 200 W. The code prints 222.
    Fix the wrong line.
  reference_answer: 80 ÷ 160 is half. Count from the room, not from zero.
  difficulty: 3
  code: true
  lines:
  - room, hot, loss = 20, 180, 400
  - now = 100
  - share = now / hot
  - print(round(loss * share))
  wrong: 2
  fix: share = (now - room) / (hot - room)
  decoys:
  - share = (now - room) / hot
  - share = hot / now
  replies:
  - piece: share = (now - room) / hot
    note: Below, too, it has to be the difference.
  - piece: share = hot / now
    note: Then it would lose more when it’s cooler.
---

## Which spoon is colder? {#spoons}
<!-- locator: Idea 1 -->
<!-- concept: heat-flow -->
<!-- short -->

Everything in this pathway ended up as heat: in wires, in chips, in coils. Now look at the heat itself. Where does it go, and how hot do things get?

<!-- figure: 1 -->

### What your hand feels

<!-- figure: 2 -->

<!-- task: faster-or-slower -->

<!-- task: three-ways -->

## How hot does it get? {#settle}
<!-- locator: Idea 2 -->
<!-- concept: heat-flow -->
<!-- short -->

<!-- figure: 3 -->

### Why does it stop there?

<!-- figure: 4 -->

<!-- task: way-out -->

<!-- task: how-hot-does-it-get -->

<!-- task: true-for-heat -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: heat-flow -->
<!-- short -->

<!-- task: heat-code -->

### Tell a friend
Heat flows from hot to cold, faster if the difference is bigger and the way is easier. A phone gets warmer until as much flows out as comes in. And metal isn’t colder than wood, it just takes your heat faster.

Next puzzle: why only from hot to cold? Energy would be conserved the other way around as well. What forbids it?

## Three ways out {#full-ways}
<!-- locator: Full text -->

- **Touch.** Fast atoms push slow ones. Metals are best at it, because their free electrons help. Air is bad at it, and that’s why wool, foam and double windows are full of air.
- **Carrying.** Warm air rises and takes its heat along. A fan helps, and so does the water in a car’s engine.
- **Radiating.** Whatever is warm sends out waves, mostly infrared. You send out several hundred watts, and get nearly as much back from the walls. In empty space, it’s the only way.

Radiating grows very fast with temperature. Glowing iron radiates most of its heat away, a warm phone perhaps half of it.

## Ohm’s law for heat {#full-ohm}
<!-- locator: Full text -->

You know it from circuits: amps = volts ÷ ohms. For heat: **watts = degrees of difference ÷ degrees for each watt**.

The second number belongs to the way out. A bare chip has about 50 degrees for each watt, one with a big metal cooler and a fan less than 1. And as with resistors, parts of the way in a row add up: chip, paste, metal, air. The worst part decides. That’s why there’s paste between a chip and its cooler: a thin gap of air would be the worst part of all.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Heat Transfer Methods](https://openstax.org/books/college-physics-2e/pages/14-4-heat-transfer-methods) in College Physics 2e by OpenStax, a free textbook.
