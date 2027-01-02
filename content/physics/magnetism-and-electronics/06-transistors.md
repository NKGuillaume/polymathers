---
slug: transistors
title: Transistors
objectives:
- Say how a tiny voltage switches a big current
- Build AND, OR and NOT from switches
- Work out how much heat switching makes, and how to get it down
concepts:
- transistors
exercises:
- key: a-tap-for-charge
  concept: transistors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: it opens at 1 V, and at the gate there are 3 V.'
  - 3 is more than 1, so it’s open. Almost all volts are left for the lamp.
  - 'At 0.5 V it would be closed: 0 A, and the lamp would be off.'
  parts:
  - kind: number
    ask: A chip puts 3 V on the gate. How many amps flow through the lamp?
    right: 2
    slips:
    - t: 0.5
      note: Volts ÷ ohms. Which volts? Those of the lamp’s loop.
    - t: 0
      note: 3 V is more than 2 V.
    reply: 12 ÷ 6 = 2 A.
  - kind: number
    ask: The chip goes down to 0 V. How many amps now?
    right: 0
    slips:
    - t: 2
      note: Below 2 V, the way is closed.
    reply: The gate closes the way.
  - kind: choice
    ask: Where do the 24 W for the lamp come from?
    right:
    - From the 12 V battery
    wrong:
    - t: From the chip
      note: The chip only opens the tap.
    - t: From the transistor
      note: It only lets through or blocks.
    reply: The chip gives next to nothing.
  prompt: 'A transistor sits in the loop of a lamp: 12 V, and the lamp has 6 Ω. It opens when its gate gets more
    than 2 V. When it’s open, it has nearly 0 Ω.'
  reference_answer: A few volts on the gate decide over 24 W. They don’t deliver them.
  difficulty: 2
- key: a-tap-for-charge-2
  concept: transistors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: it opens at 1 V, and at the gate there are 3 V.'
  - 3 is more than 1, so it’s open. Almost all volts are left for the lamp.
  - 'At 0.5 V it would be closed: 0 A, and the lamp would be off.'
  parts:
  - kind: number
    ask: How much energy does it take to open the gate, in J?
    right: 5.0e-06
    slips:
    - t: 5000000
      note: 'Volts × charge: 5 × 0.000001.'
    - t: 500
      note: That’s the watts that it switches.
    reply: 5 × 0.000001 J.
  - kind: number
    ask: How many watts does it let through?
    right: 500
    slips:
    - t: 5
      note: Volts × amps in the big loop.
    reply: 50 × 10.
  prompt: To open a gate, you have to put 0.000001 C on it at 5 V. After that, no current flows into it. The transistor
    then switches 10 A at 50 V.
  reference_answer: Five millionths of a joule, once, against 500 J in every second.
  difficulty: 2
  case_of: a-tap-for-charge
- key: a-tap-for-charge-3
  concept: transistors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: it opens at 1 V, and at the gate there are 3 V.'
  - 3 is more than 1, so it’s open. Almost all volts are left for the lamp.
  - 'At 0.5 V it would be closed: 0 A, and the lamp would be off.'
  parts:
  - kind: choice
    ask: When does the pump run?
    right:
    - When the soil is dry
    wrong:
    - t: When the soil is wet
      note: 0.5 V isn’t enough.
    - t: All the time
      note: Below 2 V it’s closed.
    reply: 3 V opens the gate.
  - kind: choice
    ask: You swap the transistor for one that opens above 0.3 V. What happens?
    right:
    - The pump never stops
    wrong:
    - t: The pump never starts
      note: 0.3 V is easier to reach.
    - t: Nothing changes
      note: Compare 0.5 V with 0.3 V.
    reply: Now both, wet and dry, open it. That’s the end of the plant.
  prompt: A sensor in a plant’s pot gives 0.5 V when the soil is wet and 3 V when it’s dry. A pump hangs on a transistor
    that opens above 2 V.
  reference_answer: What counts is which side of the limit the gate is on.
  difficulty: 2
  case_of: a-tap-for-charge
- key: two-in-a-row
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: two taps in one pipe. Water runs only if both are open.'
  - 'Two taps side by side: water runs if at least one is open.'
  - So a row is AND, and side by side is OR. It’s the same for charge.
  parts:
  - kind: choice
    ask: When’s the lamp on?
    right:
    - Only if A and B are on
    wrong:
    - t: If at least one of them is on
      note: The other one would still be a gap in the loop.
    - t: Only if exactly one is on
      note: Then there’s a gap as well.
    reply: One gap stops it all.
  - kind: choice
    ask: You put them side by side instead. When is it on now?
    right:
    - If at least one is on
    wrong:
    - t: Only if A and B are on
      note: Each of them is a way of its own.
    - t: Only if both are off
      note: Then no way is open.
    reply: 'Two ways: one is enough.'
  prompt: Two transistors A and B sit one behind the other in the loop of a lamp. Each opens when its gate is on.
  reference_answer: 'In a row: AND. Side by side: OR. You know that from circuits.'
  difficulty: 2
- key: two-in-a-row-2
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: two taps in one pipe. Water runs only if both are open.'
  - 'Two taps side by side: water runs if at least one is open.'
  - So a row is AND, and side by side is OR. It’s the same for charge.
  parts:
  - kind: choice
    ask: How do you connect the two switches for the start?
    right:
    - One behind the other
    wrong:
    - t: Side by side
      note: Then the key alone would be enough.
    - t: It doesn’t matter
      note: Try it with only one of them pressed.
    reply: Both have to be closed.
  - kind: choice
    ask: And the two for the light?
    right:
    - Side by side
    wrong:
    - t: One behind the other
      note: Then both doors would have to be open.
    - t: Only one of them is needed
      note: Then the other door wouldn’t count.
    reply: Each door should be enough by itself.
  prompt: A car should start only if the key is turned AND the brake is pressed. A light in the door should be on
    if the left door OR the right door is open.
  reference_answer: AND is a row, OR is side by side. That works with switches, taps and transistors.
  difficulty: 2
  case_of: two-in-a-row
- key: two-in-a-row-3
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: two taps in one pipe. Water runs only if both are open.'
  - 'Two taps side by side: water runs if at least one is open.'
  - So a row is AND, and side by side is OR. It’s the same for charge.
  parts:
  - kind: choice
    ask: How do you connect them?
    right:
    - A and B in a row, C beside both
    wrong:
    - t: All three in a row
      note: Then the boss would need the others.
    - t: All three side by side
      note: Then one key would be enough for anybody.
    reply: (A and B) or C.
  - kind: choice
    ask: Which of these opens it?
    right:
    - Only C
    wrong:
    - t: Only A
      note: B is still a gap.
    - t: Only B
      note: A is still a gap.
    reply: The boss needs nobody.
  prompt: A vault opens if two people turn their keys at once, or if the boss uses a special key alone. Switches
    A and B are for the two, and C is for the boss.
  reference_answer: 'Put a row beside another way: that’s how whole computers are built.'
  difficulty: 2
  case_of: two-in-a-row
- key: from-finger-to-pixel
  concept: transistors
  kind: check
  dimension: application
  format: order
  items:
  - Your finger changes the charge at one spot
  - A chip sees a small voltage there
  - Transistors open and close, and work out what to draw
  - In some spots of the screen, a gate opens
  - Light comes out in the shape of an “a”
  decoys:
  - Each letter has a transistor of its own
  replies:
  - piece: Each letter has a transistor of its own
    note: The same ones work for all letters, by the billion.
  - piece: In some spots of the screen, a gate opens
    before: Transistors open and close, and work out what to draw
    note: The screen has to know which spots first.
  prompt: You type an “a”, and it’s on the screen. What happens, in very few words? One piece doesn’t belong.
  reference_answer: From a tiny voltage to light, each step is a transistor that lets something through.
  difficulty: 2
- key: from-finger-to-pixel-2
  concept: transistors
  kind: check
  dimension: application
  format: order
  items:
  - A microphone makes a tiny voltage that goes up and down
  - It goes to the gate of a transistor
  - The way opens more and less, in step with it
  - A big current from the battery goes up and down with it
  - The loudspeaker swings widely
  decoys:
  - The whisper gets louder in the wire by itself
  replies:
  - piece: The whisper gets louder in the wire by itself
    note: 'Energy has to come from somewhere: from the battery.'
  - piece: The way opens more and less, in step with it
    before: It goes to the gate of a transistor
    note: The gate has to feel it first.
  prompt: How does a transistor turn a whisper into a shout? One piece doesn’t belong.
  reference_answer: The tiny voltage only steers. The battery does the work.
  difficulty: 2
  case_of: from-finger-to-pixel
- key: from-finger-to-pixel-3
  concept: transistors
  kind: check
  dimension: application
  format: order
  items:
  - A gate opens, and a tiny tank gets filled with charge
  - The gate closes, and the charge is locked in
  - Slowly, a little of it leaks out
  - Before it’s too late, the chip reads it and fills it up again
  decoys:
  - The charge turns into a letter
  replies:
  - piece: The charge turns into a letter
    note: 'It’s just full or empty: 1 or 0.'
  - piece: The gate closes, and the charge is locked in
    before: A gate opens, and a tiny tank gets filled with charge
    note: First in, then locked.
  prompt: How does one bit stay in memory? One piece doesn’t belong.
  reference_answer: In the memory of a computer, that happens about every 0.06 s, for each single bit.
  difficulty: 2
  case_of: from-finger-to-pixel
- key: why-chips-get-hot
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: each switch takes 2 pieces of energy, and it’s done 100 times in a second. That’s 200.'
  - 'Half the speed: 100. Half the volts: each switch takes only a quarter, so 50.'
  - The volts count twice, the speed once.
  parts:
  - kind: number
    ask: How many of them switch in each tick?
    right: 10000000
    slips:
    - t: 1000000000
      note: 1 in 100 of them.
    - t: 100000000000
      note: Divide by 100.
    reply: 1,000,000,000 ÷ 100.
  - kind: number
    ask: So each tick takes 0.000000001 J. How many watts is the chip?
    right: 3
    slips:
    - t: 3000000000
      note: That’s how often it ticks.
    - t: 0.33
      note: Ticks in a second × joules for each.
    reply: 3,000,000,000 × 0.000000001.
  prompt: A chip has 1,000,000,000 transistors. In each tick, 1 in 100 switches, and that takes 0.0000000000000001
    J each, so 0.1 femtojoule. It ticks 3,000,000,000 times in a second.
  reference_answer: 'Almost nothing, but ten million times in each of three billion ticks: 3 W.'
  difficulty: 3
- key: why-chips-get-hot-2
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: each switch takes 2 pieces of energy, and it’s done 100 times in a second. That’s 200.'
  - 'Half the speed: 100. Half the volts: each switch takes only a quarter, so 50.'
  - The volts count twice, the speed once.
  parts:
  - kind: number
    ask: You bring it down to 0.6 V at the same speed. How many watts does it take?
    right: 2
    slips:
    - t: 4
      note: Half the volts count twice.
    - t: 8
      note: Less push, less energy.
    reply: A quarter of 8.
  - kind: number
    ask: You also let it tick only half as fast. And now?
    right: 1
    slips:
    - t: 0.5
      note: The speed counts once.
    - t: 2
      note: Half as many switches in each second.
    reply: Half of 2.
  prompt: A chip takes 8 W at 1.2 V. The energy for each switch goes with volts × volts.
  reference_answer: 'Half the volts: a quarter. Half the speed: half. That’s why your phone slows down when you
    save power.'
  difficulty: 3
  case_of: why-chips-get-hot
- key: why-chips-get-hot-3
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: each switch takes 2 pieces of energy, and it’s done 100 times in a second. That’s 200.'
  - 'Half the speed: 100. Half the volts: each switch takes only a quarter, so 50.'
  - The volts count twice, the speed once.
  parts:
  - kind: number
    ask: How many watts at half speed and the same volts?
    right: 3
    slips:
    - t: 6
      note: Half as many switches.
    - t: 1.5
      note: The speed counts once.
    reply: Half of 6.
  - kind: number
    ask: And with 0.8 of the volts as well, in W?
    right: 1.92
    slips:
    - t: 2.4
      note: 'The volts count twice: 0.8 × 0.8 = 0.64.'
    reply: 3 × 0.64.
  prompt: Your phone gets hot while you play. The chip runs at full speed and takes 6 W. At half speed, it could
    also do with 0.8 of the volts.
  reference_answer: Half the work in a second for a third of the power. So slow is not only cooler, it also takes
    less for each job.
  difficulty: 3
  case_of: why-chips-get-hot
- key: and-or-not
  concept: transistors
  kind: check
  dimension: application
  format: sort
  groups:
    'On':
    - A on, B on
    'Off':
    - A on, B off
    - A off, B on
    - A off, B off
  replies:
  - piece: A on, B off
    note: B is a gap in the loop.
  prompt: Two gates, A and B, sit one behind the other in the loop of a lamp. Is the lamp on?
  reference_answer: 'AND: only if both are on.'
  difficulty: 2
- key: and-or-not-2
  concept: transistors
  kind: check
  dimension: application
  format: sort
  groups:
    Steers a big flow:
    - A water tap that you turn with a finger
    - The gas pedal of a truck
    Doesn’t:
    - A candle that heats some water
    - A hammer that hits a nail
  replies:
  - piece: The gas pedal of a truck
    note: Your foot doesn’t push the truck. It tells the engine to.
  prompt: In which device does a small signal steer a big flow, as in a transistor?
  reference_answer: A little effort decides over a lot of energy that comes from somewhere else.
  difficulty: 2
  case_of: and-or-not
- key: and-or-not-3
  concept: transistors
  kind: check
  dimension: application
  format: sort
  groups:
    Cooler:
    - It ticks more slowly
    - It works at fewer volts
    Not cooler:
    - It switches more of its transistors at once
    - A thick pillow on top of it
  replies:
  - piece: A thick pillow on top of it
    note: Then the heat can’t get out.
  prompt: A chip gets hot. What makes it cooler, and what doesn’t?
  reference_answer: 'Heat comes from switching: how many, how often, and volts × volts.'
  difficulty: 2
  case_of: and-or-not
- key: not-code
  concept: transistors
  kind: check
  dimension: application
  format: steps
  code:
  - 'def nand(a, b):'
  - '    return not (a and b)'
  - print(nand(0, 0), nand(0, 1), nand(1, 1))
  solved:
  - 'A smaller one: NOT turns on into off. NOT(on AND on) = off.'
  - NOT(on AND off) = on.
  - 'So the result is off in one case only: when both are on.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - True True False
    wrong:
    - t: False False True
      note: That’s AND. There’s a “not” in line 2.
    - t: True False False
      note: 'Work out each: not (0 and 1) is True.'
    reply: Only when both are on, it’s off.
  - kind: choice
    ask: You give the same signal to both inputs. What do you have?
    right:
    - NOT
    wrong:
    - t: AND
      note: nand(1, 1) is off, nand(0, 0) is on.
    - t: OR
      note: One signal, turned around.
    reply: On becomes off, off becomes on.
  prompt: 'This part is called NAND: first AND, then NOT. Read the code before you run it.'
  reference_answer: 'From NAND alone you can build everything: NOT, AND, OR, and a whole computer.'
  difficulty: 2
- key: not-code-2
  concept: transistors
  kind: check
  dimension: application
  format: steps
  code:
  - smoke, quiet = True, True
  - rings = smoke or not quiet
  - print(rings)
  solved:
  - 'A smaller one: NOT turns on into off. NOT(on AND on) = off.'
  - NOT(on AND off) = on.
  - 'So the result is off in one case only: when both are on.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'True'
    wrong:
    - t: 'False'
      note: True or (not True) is True.
    reply: Smoke alone is enough for an “or”.
  - kind: choice
    ask: Somebody has pressed “quiet”, and it still rings. Which change makes it right?
    right:
    - or → and
    wrong:
    - t: not quiet → quiet
      note: Then it rings as soon as somebody presses “quiet”.
    - t: smoke → not smoke
      note: Then it rings when there’s no smoke.
    reply: 'Both must be true: smoke, and not quiet.'
  prompt: A smoke alarm should ring if it smells smoke, and if nobody has pressed “quiet”. Read the code before
    you run it.
  reference_answer: 'smoke and not quiet: True and False is False.'
  difficulty: 2
  case_of: not-code
- key: not-code-3
  concept: transistors
  kind: check
  dimension: application
  format: steps
  code:
  - 'def light(top, bottom):'
  - '    return top != bottom'
  - print(light(0, 0), light(1, 0), light(1, 1))
  solved:
  - 'A smaller one: NOT turns on into off. NOT(on AND on) = off.'
  - NOT(on AND off) = on.
  - 'So the result is off in one case only: when both are on.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - False True False
    wrong:
    - t: False True True
      note: 'Both pressed: are they different?'
    - t: True False True
      note: '“!=” means: not equal.'
    reply: It’s on when the switches differ.
  - kind: choice
    ask: Is that what you want for stairs?
    right:
    - Yes, each switch always changes the light
    wrong:
    - t: No, it should be on when both are pressed
      note: Then you couldn’t turn it off at the top after turning it on below.
    - t: No, it’s only on by chance
      note: Flip any one of them, and the light flips.
    reply: Whoever flips one of them changes the light, wherever the other one is.
  prompt: A light with two switches, at the top and at the bottom of the stairs. Read the code before you run it.
  reference_answer: Nothing is wrong. This part is called XOR, and it also adds bits.
  difficulty: 2
  case_of: not-code
- key: transistor-recall-1
  concept: transistors
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A chip with 1 V should switch a fan that takes 12 V and 1 A.
  reference_answer: A small voltage steers, a big source delivers.
  difficulty: 1
  text: The chip’s 1 V goes to the {{gate}} of a transistor. The {{12 V}} source delivers the power. Below its limit,
    the transistor acts like {{a gap}}.
  decoys:
  - fan
  - 1 V
  - a battery
- key: transistor-recall-2
  concept: transistors
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: At 1 V, a chip takes 4 W. At the same speed, it’s run at 1.5 V. How many watts does it take now?
  reference_answer: 1.5 × 1.5 × 4 = 9.
  difficulty: 1
  answer: 9
  tolerance: 0
  unit: W
- key: transistor-recall-3
  concept: transistors
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two transistors control one lamp. It should be on only when both gates are on.
  reference_answer: 'One loop, two gates: both have to open.'
  difficulty: 1
  text: You put them {{in a row}}. That makes an {{AND}}. If one of them is closed, it’s {{a gap}} for the whole
    loop.
  decoys:
  - side by side
  - OR
  - a second way
- key: transistor-apply-1
  concept: transistors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A transistor is open and lets 20 A through. It still has 0.005 Ω. How many watts of heat does it make?
  reference_answer: 20 × 20 × 0.005 = 2.
  difficulty: 2
  answer: 2
  tolerance: 0
  unit: W
- key: transistor-apply-2
  concept: transistors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In 1971, a chip had 2300 transistors. Say the number doubles every 2 years. How many are there after 10
    years?
  reference_answer: '5 doublings: 2300 × 32.'
  difficulty: 3
  answer: 73600
  tolerance: 0
- key: transistor-distinguish-1
  concept: transistors
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Diode or transistor?
  reference_answer: A diode is a one-way street. A transistor is a street with a gate.
  difficulty: 3
  groups:
    Diode:
    - It lets charge through in one direction only
    - It has two legs
    Transistor:
    - A third leg decides whether it’s open
    - A tiny voltage from the side steers it
  replies:
  - piece: It has two legs
    note: In and out, and nobody who steers.
- key: transistor-transfer-1
  concept: transistors
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'On your computer, a small program asks: “Delete everything?” You click Yes, and a million files are gone.
    What’s like a transistor here?'
  reference_answer: The click costs nothing. It only opens the gate, and something else does the work.
  difficulty: 3
  options:
  - text: One small click lets a lot happen
    correct: true
  - text: The files are like electrons in a wire
    note: Maybe, but what’s the gate?
  - text: The computer gets hot while it works
    note: It does, but that’s not the point.
- key: transistor-transfer-2
  concept: transistors
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A door has a lock with 4 switches, each on or off. Only one setting opens it. How many settings does a
    thief have to try at most?
  reference_answer: 2 × 2 × 2 × 2 = 16. With 64 bits, it’s 18 billion billion.
  difficulty: 2
  answer: 16
  tolerance: 0
- key: transistor-connect-1
  concept: transistors
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A garden lamp should be on when it’s dark and somebody moves. Now it also comes on in the dark with nobody
    around. Fix the wrong line.
  reference_answer: Both must be true. In the circuit, that’s two transistors in a row.
  difficulty: 3
  code: true
  lines:
  - dark = True
  - moves = False
  - on = dark or moves
  - print(on)
  wrong: 2
  fix: on = dark and moves
  decoys:
  - on = not dark or moves
  - on = moves or moves
  replies:
  - piece: on = not dark or moves
    note: Then it’s on all day long.
  - piece: on = moves or moves
    note: Then it also comes on by day.
---

## A finger on the tap {#gate}
<!-- locator: Idea 1 -->
<!-- concept: transistors -->
<!-- short -->

The chip in your phone is weak. It can’t even light a small lamp. Yet it runs the screen, the loudspeaker and the buzz. How?

<!-- figure: 1 -->

### What does the chip do?

<!-- figure: 2 -->

<!-- task: a-tap-for-charge -->

<!-- task: from-finger-to-pixel -->

## Switches that think {#logic}
<!-- locator: Idea 2 -->
<!-- concept: transistors -->
<!-- short -->

### Two in one loop

<!-- figure: 3 -->

<!-- task: two-in-a-row -->

<!-- task: and-or-not -->

### And it gets hot

<!-- figure: 4 -->

<!-- task: why-chips-get-hot -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: transistors -->
<!-- short -->

<!-- task: not-code -->

### Tell a friend
A transistor is a gap that closes when you put a small voltage on its gate. The gate steers, the battery works. Two in a row make AND, two side by side make OR. And each time one switches, it gets a bit warmer.

Next: a phone gets hot on the charger and barely fills up. Battery or charger?

## How the gate works {#full-gate-field}
<!-- locator: Full text -->

Between two n-type areas lies a strip of p-type. That’s a border on each side, so no current flows. Above the strip, separated by a very thin layer of glass, sits the **gate**.

Put a plus on the gate, and its field pulls electrons into the strip. Now there’s a way from one side to the other. Take the charge away, and the way is gone. Through the glass, no current flows. That’s why it takes so little to steer it.

Halfway open works, too: then a small change at the gate makes a big change in the current. That’s an amplifier.

## From switches to thinking {#full-logic-more}
<!-- locator: Full text -->

One after the other: **AND**. Side by side: **OR**. If an open transistor pulls a wire down to 0 V, on becomes off: **NOT**.

Two bits are added with an XOR for the sum and an AND for the one you carry. 64 of those in a row add numbers up to 18 billion billion. Loops of NANDs remember a bit. So adding and remembering are both just gates, and with those two you can do everything that a computer does.

## The price of a switch {#full-heat}
<!-- locator: Full text -->

To open a gate, you have to fill it with charge, and then empty it again. The energy for that goes with volts × volts, and all of it becomes heat.

**watts = switches in each second × energy for each**

So makers brought the volts down, from 5 V in 1990 to less than 1 V today. Much lower doesn’t work: below a certain voltage, a closed gate starts to leak. That’s why chips haven’t got much faster since 2005. They got more cores instead.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MOSFET](https://en.wikipedia.org/wiki/MOSFET) on Wikipedia, with pictures of the gate at work.
