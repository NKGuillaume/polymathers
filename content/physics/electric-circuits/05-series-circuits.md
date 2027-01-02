---
slug: series-circuits
title: Series circuits
objectives:
- Find the one current in a loop, and how the parts share the volts
- Find a break in a string of parts with a voltmeter
- Predict what happens to all the others when one part changes
concepts:
- series-circuits
exercises:
- key: one-loop-one-current
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 Ω and 4 Ω in a row on 12 V.'
  - 'The charge has to get through both: 2 + 4 = 6 Ω. So 12 ÷ 6 = 2 A, everywhere.'
  - 'Each part takes amps × ohms: 2 × 2 = 4 V and 2 × 4 = 8 V. Together that’s the 12 V.'
  parts:
  - kind: number
    ask: Which current flows, in A?
    right: 0.3
    slips:
    - t: 0.9
      note: That’s the lamp alone. The charge has to get through the motor, too.
    - t: 0.45
      note: That’s the motor alone.
    reply: 9 ÷ 30 = 0.3 A, in both.
  - kind: number
    ask: How many volts does the motor take?
    right: 6
    slips:
    - t: 3
      note: That’s the lamp.
    - t: 9
      note: They share the 9 V.
    - t: 4.5
      note: Not evenly. The motor has twice the resistance.
    reply: 0.3 × 20 = 6 V.
  prompt: A lamp of 10 Ω and a motor of 20 Ω sit one behind the other on 9 V.
  reference_answer: 30 Ω in all, so 0.3 A. The lamp takes 3 V, the motor 6 V.
  difficulty: 2
- key: one-loop-one-current-2
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 Ω and 4 Ω in a row on 12 V.'
  - 'The charge has to get through both: 2 + 4 = 6 Ω. So 12 ÷ 6 = 2 A, everywhere.'
  - 'Each part takes amps × ohms: 2 × 2 = 4 V and 2 × 4 = 8 V. Together that’s the 12 V.'
  parts:
  - kind: number
    ask: How many volts does each lamp take?
    right: 4
    slips:
    - t: 12
      note: They share the 12 V.
    - t: 6
      note: There are three of them.
    reply: 12 ÷ 3 = 4 V.
  - kind: number
    ask: What’s the resistance of one lamp, in Ω?
    right: 8
    slips:
    - t: 24
      note: That’s all three together.
    - t: 2
      note: 'Volts ÷ amps: 4 ÷ 0.5.'
    reply: 4 ÷ 0.5 = 8 Ω.
  prompt: Three equal lamps sit one behind the other on 12 V. A meter shows 0.5 A.
  reference_answer: '4 V and 0.5 A for each: 8 Ω.'
  difficulty: 2
  case_of: one-loop-one-current
- key: one-loop-one-current-3
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 Ω and 4 Ω in a row on 12 V.'
  - 'The charge has to get through both: 2 + 4 = 6 Ω. So 12 ÷ 6 = 2 A, everywhere.'
  - 'Each part takes amps × ohms: 2 × 2 = 4 V and 2 × 4 = 8 V. Together that’s the 12 V.'
  parts:
  - kind: number
    ask: How big was the current before, in A?
    right: 2
    slips:
    - t: 72
      note: Divide.
    reply: 12 ÷ 6 = 2 A.
  - kind: number
    ask: How big is it now, in A?
    right: 1
    slips:
    - t: 4
      note: Charge has to get through both, so it’s harder now.
    - t: 2
      note: The way has become harder.
    reply: 12 ÷ 12 = 1 A.
  - kind: choice
    ask: How much heat do both make together, next to the one before?
    right:
    - Half as much
    wrong:
    - t: Twice as much
      note: Two heaters, but each gets half the volts and half the amps.
    - t: Just as much
      note: 12 V × 2 A before. And now?
    reply: 12 W instead of 24 W.
  prompt: A heater of 6 Ω hangs on 12 V. You put another heater of 6 Ω behind it, in the same loop.
  reference_answer: Twice the ohms, half the current, half the power.
  difficulty: 2
  case_of: one-loop-one-current
- key: find-the-break
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - lamp 1    0 V
  - lamp 2    0 V
  - lamp 3   12 V
  - lamp 4    0 V
  solved:
  - 'A smaller case: two lamps on 6 V, both dark. Across the first one you measure 0 V, across the second one 6
    V.'
  - No current flows, so a good lamp takes 0 × ohms = 0 V.
  - All 6 V wait at the gap. So the second lamp is the broken one.
  parts:
  - kind: line
    ask: Tap the line with the broken part.
    right: 3
    miss: '0 V is fine here: without a current, a good lamp takes no volts. Where are the 12 V waiting?'
    reply: All 12 V sit across the gap.
  - kind: choice
    ask: Why do the good ones show 0 V?
    right:
    - No current flows, so they take nothing
    wrong:
    - t: They’re broken as well
      note: Then you’d have more than one gap. Put a new lamp in the place of number 3 and see.
    - t: The battery is empty
      note: Then there wouldn’t be 12 V anywhere.
    reply: Volts = amps × ohms. 0 A × anything is 0.
  prompt: A string of four lamps hangs on 12 V, and all are dark. You measure the volts across each one.
  reference_answer: The volts wait where the loop is open. That’s how you find the break without taking out a single
    lamp.
  difficulty: 2
- key: find-the-break-2
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - batteries   3 V
  - switch      3 V
  - lamp        0 V
  solved:
  - 'A smaller case: two lamps on 6 V, both dark. Across the first one you measure 0 V, across the second one 6
    V.'
  - No current flows, so a good lamp takes 0 × ohms = 0 V.
  - All 6 V wait at the gap. So the second lamp is the broken one.
  parts:
  - kind: line
    ask: Tap the line with the broken part.
    right: 2
    miss: 3 V is fine for two batteries. And a dark lamp with 0 V only says that no current flows.
    reply: A closed switch should show 0 V. It has all 3 V, so it’s open inside.
  - kind: number
    ask: What should you read across a switch that works and is on, in V?
    right: 0
    slips:
    - t: 3
      note: That’s what an open one shows.
    - t: 1.5
      note: It should be just a piece of metal.
    reply: It has almost no resistance, so it takes almost no volts.
  prompt: A flashlight doesn’t work. It has two batteries of 1.5 V, a switch and a lamp, all in one loop. The switch
    is on.
  reference_answer: The switch is the gap, even if it looks closed.
  difficulty: 2
  case_of: find-the-break
- key: find-the-break-3
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - lamp 1    4 V
  - lamp 2    4 V
  - lamp 3    4 V
  solved:
  - 'A smaller case: two lamps on 6 V, both dark. Across the first one you measure 0 V, across the second one 6
    V.'
  - No current flows, so a good lamp takes 0 × ohms = 0 V.
  - All 6 V wait at the gap. So the second lamp is the broken one.
  parts:
  - kind: line
    ask: Tap the line with the broken part, if there is one.
    right: 0
    miss: 'Add them up: 4 + 4 + 4. And do they share fairly?'
    reply: Nothing’s wrong. Each takes its third.
  - kind: choice
    ask: What would you see if lamp 2 burned out?
    right:
    - 0 V, 12 V, 0 V
    wrong:
    - t: 4 V, 0 V, 4 V
      note: Then no one would take the other 4 V.
    - t: 6 V, 0 V, 6 V
      note: Without a current, the good lamps take nothing.
    reply: 'No current: all volts wait at the gap.'
  prompt: A string of three equal lamps on 12 V is on. Somebody says one of them is broken.
  reference_answer: Equal lamps in one loop share the volts evenly. That’s what healthy looks like.
  difficulty: 2
  case_of: find-the-break
- key: in-one-loop
  concept: series-circuits
  kind: check
  dimension: application
  format: sort
  groups:
    Equal for both:
    - The current
    - The charge that comes by in a minute
    Different:
    - The volts they take
    - The heat they make
  replies:
  - piece: The heat they make
    note: Volts × amps. The amps are equal, the volts aren’t.
  prompt: Two different lamps sit in one loop. What’s equal for both, and what isn’t?
  reference_answer: One loop, one current. The one with more ohms takes more volts and makes more heat.
  difficulty: 2
- key: in-one-loop-2
  concept: series-circuits
  kind: check
  dimension: application
  format: sort
  groups:
    Gets less:
    - The current
    - The light of the lamp
    Gets more:
    - The volts across the knob
    - The ohms of the whole loop
  replies:
  - piece: The volts across the knob
    note: It has a bigger share of the ohms now.
  prompt: In one loop there are a battery, a lamp and a knob that changes its ohms. You turn it up, so it has more.
  reference_answer: More ohms in all, less current. The lamp takes fewer volts, and the knob takes the rest.
  difficulty: 2
  case_of: in-one-loop
- key: in-one-loop-3
  concept: series-circuits
  kind: check
  dimension: application
  format: sort
  groups:
    Belongs in the loop:
    - A switch that turns the lamp off
    - A fuse that stops a current that is too big
    Ruins the loop:
    - A piece of plastic tape between two wires
    - A second lamp that needs all the volts
  replies:
  - piece: A second lamp that needs all the volts
    note: In one loop they share, so neither gets all.
  prompt: Somebody wants to put a part into the one loop of a lamp. Which of them may sit there?
  reference_answer: What should stop the current must sit in its way. What shouldn’t stop it must not.
  difficulty: 2
  case_of: in-one-loop
- key: true-for-one-loop
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the lamp closest to the battery is the brightest.”'
  - Swap two equal lamps and look.
  - 'Both are equally bright, in both places: same current, same ohms. The claim breaks.'
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: The wire in the lamp is gone. Is there another way around?
    inOrder:
    - Yes, always
    - Not always
    reply: One loop, one way. A gap anywhere stops the charge everywhere.
  - kind: choice
    ask: You press a small wire across the burned-out lamp. What do the others do?
    right:
    - They go on, a bit brighter than before
    wrong:
    - t: They stay dark
      note: The loop is closed again.
    - t: They go on, a bit darker than before
      note: Fewer ohms in the loop now.
    reply: One lamp less to share with.
  prompt: '**Claim:** if one lamp in a loop burns out, all the others go dark.'
  reference_answer: One gap stops them all. And with the gap bridged, fewer lamps share the same volts.
  difficulty: 2
- key: true-for-one-loop-2
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the lamp closest to the battery is the brightest.”'
  - Swap two equal lamps and look.
  - 'Both are equally bright, in both places: same current, same ohms. The claim breaks.'
  parts:
  - kind: choice
    ask: Is it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Same current for both. Which one takes more volts?
    inOrder:
    - Yes, always
    - Not always
    reply: It’s the brighter one.
  - kind: choice
    ask: Why’s that?
    right:
    - Same amps, but more volts
    wrong:
    - t: More ohms always mean more light
      note: Not if each lamp has its own way to the battery.
    - t: It sits closer to the battery
      note: The place doesn’t matter.
    reply: Heat = amps × amps × ohms, and the amps are equal.
  prompt: '**Claim:** the lamp with more ohms is the darker one in a loop.'
  reference_answer: In one loop, more ohms take more of the volts, so more of the power.
  difficulty: 2
  case_of: true-for-one-loop
- key: true-for-one-loop-3
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the lamp closest to the battery is the brightest.”'
  - Swap two equal lamps and look.
  - 'Both are equally bright, in both places: same current, same ohms. The claim breaks.'
  parts:
  - kind: choice
    ask: Do they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What if you put one in the wrong way around?
    inOrder:
    - Yes, always
    - Not always
    reply: Only if plus meets minus.
  - kind: choice
    ask: One of them sits the wrong way around. What do you get?
    right:
    - 0 V
    wrong:
    - t: 1.5 V
      note: Each of them pushes, but in which direction?
    - t: 3 V
      note: Both would have to push the same way.
    reply: 1.5 − 1.5 = 0. They push against each other.
  prompt: '**Claim:** two batteries of 1.5 V, one behind the other, give 3 V.'
  reference_answer: Volts add up in a loop, with their direction. That’s why a flashlight stays dark with one battery
    turned around.
  difficulty: 2
  case_of: true-for-one-loop
- key: the-right-resistor
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: an LED takes 2 V and 0.01 A. The battery has 3 V.'
  - 1 V is too much. So the resistor has to take 1 V.
  - 'The same 0.01 A goes through it: 1 ÷ 0.01 = 100 Ω.'
  parts:
  - kind: number
    ask: How many volts must the resistor take?
    right: 6
    slips:
    - t: 12
      note: They share the 9 V.
    - t: 3
      note: That’s the LED.
    reply: 9 − 3 = 6 V.
  - kind: number
    ask: Which resistor do you need, in Ω?
    right: 300
    slips:
    - t: 450
      note: That’s for all 9 V. The LED takes 3 of them.
    - t: 0.12
      note: 'Divide: volts for each ampere.'
    reply: 6 ÷ 0.02 = 300 Ω.
  prompt: You build a bike light from a 9 V battery and an LED. The LED takes 3 V at 0.02 A. More current kills
    it.
  reference_answer: The resistor takes 6 V at 0.02 A. 300 Ω.
  difficulty: 2
- key: the-right-resistor-2
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: an LED takes 2 V and 0.01 A. The battery has 3 V.'
  - 1 V is too much. So the resistor has to take 1 V.
  - 'The same 0.01 A goes through it: 1 ÷ 0.01 = 100 Ω.'
  parts:
  - kind: number
    ask: How many volts are left for a resistor?
    right: 0
    slips:
    - t: 6
      note: That’s with one LED.
    - t: 3
      note: That’s with two of them.
    reply: 3 × 3 = 9 V. Nothing is left.
  - kind: choice
    ask: Why is that a bad plan?
    right:
    - Nothing keeps the current in check
    wrong:
    - t: The LEDs would stay dark, for sure
      note: They’d get just what they need, for a moment.
    - t: The battery can’t push through three parts
      note: It can, if the volts add up.
    reply: As they warm up, more and more current flows. A resistor would slow that down.
  prompt: You want to use three of these LEDs in one loop, still on 9 V. Each takes 3 V at 0.02 A.
  reference_answer: On paper it fits. But without a resistor, a tiny bit more voltage means much more current.
  difficulty: 2
  case_of: the-right-resistor
- key: the-right-resistor-3
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: an LED takes 2 V and 0.01 A. The battery has 3 V.'
  - 1 V is too much. So the resistor has to take 1 V.
  - 'The same 0.01 A goes through it: 1 ÷ 0.01 = 100 Ω.'
  parts:
  - kind: number
    ask: How many of them go in one loop?
    right: 48
    slips:
    - t: 300
      note: 'Divide: how many pieces of 2.5 V fit into 120 V?'
    - t: 2.5
      note: That’s the volts of one.
    reply: 120 ÷ 2.5 = 48.
  - kind: number
    ask: You take out 8 of them and close the loop. How many volts does each get now?
    right: 3
    slips:
    - t: 2.5
      note: Fewer lamps share the same 120 V.
    reply: 120 ÷ 40 = 3 V.
  prompt: The plug gives 120 V, and a string has lamps of 2.5 V each.
  reference_answer: 48 lamps share 120 V. With 40, each gets 3 V. That’s too much, and they burn out sooner.
  difficulty: 2
  case_of: the-right-resistor
- key: loop-code
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - volts, lamps = 12, [4, 8]
  - amps = sum(volts / r for r in lamps)
  - print(amps)
  solved:
  - 'A smaller one: a loop of 1 Ω and 2 Ω on 6 V.'
  - 'Add first: 3 Ω. Then 6 ÷ 3 = 2 A.'
  - 'The volts for each part: 2 × 1 = 2 and 2 × 2 = 4. They have to add up to 6.'
  parts:
  - kind: number
    ask: What does it print?
    right: 4.5
    slips:
    - t: 1
      note: That’s the real current. What does line 2 work out?
    - t: 3
      note: That’s line 2 for the first lamp alone.
    reply: 12 / 4 + 12 / 8 = 3 + 1.5.
  - kind: choice
    ask: Which loop would you need for such a current?
    right:
    - 'None: each lamp would need its own'
    wrong:
    - t: One with a 24 V battery
      note: Then it would be 24 ÷ 12 = 2 A.
    - t: The same one with the lamps swapped
      note: The order doesn’t matter.
    reply: The code gives all 12 V to each lamp. In one loop, they share.
  prompt: A lamp of 4 Ω and one of 8 Ω in one loop on 12 V. Read the code before you run it.
  reference_answer: 'In one loop, add the ohms: 12 ÷ 12 = 1 A.'
  difficulty: 2
- key: loop-code-2
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - cable, phone = 1, 9
  - amps = 5 / (cable + phone)
  - print(amps * phone)
  solved:
  - 'A smaller one: a loop of 1 Ω and 2 Ω on 6 V.'
  - 'Add first: 3 Ω. Then 6 ÷ 3 = 2 A.'
  - 'The volts for each part: 2 × 1 = 2 and 2 × 2 = 4. They have to add up to 6.'
  parts:
  - kind: number
    ask: What does it print?
    right: 4.5
    slips:
    - t: 0.5
      note: That’s the current, or what the cable keeps.
    - t: 5
      note: The cable keeps some.
    reply: 5 / 10 = 0.5 A, and 0.5 × 9 = 4.5 V.
  - kind: choice
    ask: You take a cable with 0.1 Ω. What changes?
    right:
    - The phone gets almost all 5 V
    wrong:
    - t: The phone gets less
      note: Fewer ohms in the cable, so the cable takes less.
    - t: Nothing, the phone is the same
      note: The cable is part of the loop.
    reply: 5 ÷ 9.1 × 9 = 4.95 V.
  prompt: A cable of 1 Ω and a phone that acts like 9 Ω, in one loop on 5 V. Read the code before you run it.
  reference_answer: The cable is just another part in the loop, and it takes its share. Nothing is wrong here.
  difficulty: 2
  case_of: loop-code
- key: loop-code-3
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - volts = [0, 0, 12, 0]
  - gap = volts.index(max(volts)) + 1
  - print(gap)
  solved:
  - 'A smaller one: a loop of 1 Ω and 2 Ω on 6 V.'
  - 'Add first: 3 Ω. Then 6 ÷ 3 = 2 A.'
  - 'The volts for each part: 2 × 1 = 2 and 2 × 2 = 4. They have to add up to 6.'
  parts:
  - kind: number
    ask: What does it print?
    right: 3
    slips:
    - t: 2
      note: Python counts from 0. But look at the + 1.
    - t: 12
      note: That’s the volts. It prints the place.
    reply: The 12 is at place 2, plus 1.
  - kind: choice
    ask: What would it print for a string that is on, with 4 V on each lamp?
    right:
    - 1, and that’s wrong
    wrong:
    - t: 0, because nothing is broken
      note: index(4) finds the first 4, at place 0. And then?
    - t: Nothing at all
      note: It always prints something.
    reply: It should first check whether any current flows.
  prompt: A program looks for the gap in a dark string. Read the code before you run it.
  reference_answer: The program finds the biggest voltage. That’s only the gap if the string is dark.
  difficulty: 2
  case_of: loop-code
- key: series-recall-1
  concept: series-circuits
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two lamps sit in one loop. The first one has 3 Ω, the second one 6 Ω.
  reference_answer: One loop, one current. Volts and heat go with the ohms.
  difficulty: 1
  text: Through both flows {{the same}} current. The second lamp takes {{twice}} as many volts and is {{brighter}}.
  decoys:
  - a different
  - half
  - darker
- key: series-recall-2
  concept: series-circuits
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A toy train’s loop has a track of 2 Ω and a motor of 6 Ω, on 16 V. How big is the current, in A?
  reference_answer: 16 ÷ 8 = 2.
  difficulty: 1
  answer: 2
  tolerance: 0
  unit: A
- key: series-recall-3
  concept: series-circuits
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A string of fairy lights is dark. A voltmeter says 0 V at 19 of the 20 lamps.
  reference_answer: Without a current, good lamps take nothing. The volts wait at the gap.
  difficulty: 1
  text: At the last one it says {{all the volts}}. So {{that lamp}} is the gap, and the other ones are {{fine}}.
  decoys:
  - no volts
  - the plug
  - broken
- key: series-apply-1
  concept: series-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A doorbell works at 8 V and 0.5 A. You only have 12 V. Which resistor do you put in front of it, in Ω?
  reference_answer: '4 V have to go, at 0.5 A: 4 ÷ 0.5 = 8.'
  difficulty: 2
  answer: 8
  tolerance: 0
  unit: Ω
- key: series-apply-2
  concept: series-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A loop has three parts on 24 V. The first takes 9 V, the second 7 V. How many volts are left for the third
    one?
  reference_answer: 24 − 9 − 7 = 8.
  difficulty: 2
  answer: 8
  tolerance: 0
  unit: V
- key: series-distinguish-1
  concept: series-circuits
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: An oven is cold. A switch, a fuse and the heater sit in one loop on 240 V, and the switch is on. What
    does each reading tell you?
  reference_answer: All the volts wait at the gap. A part with 0 V isn’t where the loop is open.
  difficulty: 3
  groups:
    This part is the gap:
    - 240 V across the fuse
    - 240 V across the heater
    This part is not the gap:
    - 0 V across the switch
    - 0 V across the heater
  replies:
  - piece: 0 V across the heater
    note: No current flows, so it takes nothing. That says it isn’t the gap.
- key: series-transfer-1
  concept: series-circuits
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Four people carry bricks from hand to hand in one row. One of them gets half as fast. What happens to
    the bricks at the end of the row?
  reference_answer: One row, one pace. It isn’t quite like ohms, but a gap or a slow spot hits everybody.
  difficulty: 3
  options:
  - text: Half as many arrive
    correct: true
  - text: As many arrive as before
    note: The others can’t pass on what they don’t get.
  - text: A quarter fewer arrive
    note: The slowest one sets the pace for all.
- key: series-transfer-2
  concept: series-circuits
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A path to a hut has three parts, one behind the other. You climb 120 m, then 200 m, and the hut is 500
    m above the start. How many meters up is the third part?
  reference_answer: Heights in a row add up, as volts do. 500 − 320 = 180.
  difficulty: 3
  answer: 180
  tolerance: 0
  unit: m
- key: series-connect-1
  concept: series-circuits
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: Lamps of 2, 3 and 5 Ω in one loop on 20 V. The one with 5 Ω takes 10 V. The code prints 100. Fix the wrong
    line.
  reference_answer: 20 ÷ 10 = 2 A, and 2 × 5 = 10 V.
  difficulty: 3
  code: true
  lines:
  - ohms = [2, 3, 5]
  - total = sum(ohms)
  - amps = 20
  - print(amps * ohms[2])
  wrong: 2
  fix: amps = 20 / total
  decoys:
  - amps = 20 / ohms[2]
  - amps = total / 20
  replies:
  - piece: amps = 20 / ohms[2]
    note: Then that lamp would get all 20 V. They share.
  - piece: amps = total / 20
    note: 'That’s 0.5: ohms for each volt.'
---

## One behind the other {#row}
<!-- locator: Idea 1 -->
<!-- concept: series-circuits -->
<!-- short -->

You have a battery, and two lamps. The easiest thing to build is one big loop. But it has a catch.

<!-- figure: 1 -->

### More and more of them

<!-- figure: 2 -->

### Why both get darker

<!-- figure: 3 -->

<!-- task: one-loop-one-current -->

<!-- task: in-one-loop -->

## One gap stops them all {#gap}
<!-- locator: Idea 2 -->
<!-- concept: series-circuits -->
<!-- short -->

### Where do the volts wait?

<!-- figure: 4 -->

<!-- task: find-the-break -->

<!-- task: true-for-one-loop -->

### A helper in the loop
Sometimes you want a part that takes volts away. Small lamps would burn out without it.

<!-- task: the-right-resistor -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: series-circuits -->
<!-- short -->

<!-- task: loop-code -->

### Tell a friend
One loop has one current. The ohms add up, and the volts are shared. One gap stops everything, and that’s where all the volts wait.

Next puzzle: in your home, one lamp burns out and the fridge doesn’t care. How are they connected?

## Same current everywhere {#full-same}
<!-- locator: Full text -->

In one loop there’s only one way for the charge. It can’t pile up, and it can’t get lost. So each part gets the same current, wherever it sits.

But each part takes its own share of the volts: **volts = amps × ohms**. All shares together are just what the battery gives. Count them up: 3 V and 6 V make 9 V.

## Why ohms add up {#full-add}
<!-- locator: Full text -->

Put two wires one behind the other, and you have one long wire. A longer wire has more resistance. So:

**ohms in all = ohms of the first + ohms of the second + …**

For the battery, a loop with a lamp of 10 Ω and a motor of 20 Ω looks like one thing of 30 Ω. That’s all it needs to know. 9 V ÷ 30 Ω = 0.3 A.

## What a fuse is for {#full-fuse}
<!-- locator: Full text -->

A fuse is a thin piece of wire that sits in the loop on purpose. If the current gets too big, it melts first. Then the loop is open, and the cable in your wall doesn’t burn.

It has to be in series, of course: what should stop the current must sit in its way. And since all volts wait at a gap, a voltmeter across a blown fuse shows all of them. Across a good one it shows 0 V.

Measuring at an outlet is a job for somebody who has learned it. Practice on batteries.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Resistors in Series and Parallel](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel) in College Physics 2e by OpenStax, a free textbook.
- [Circuit Construction Kit: DC](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc) by PhET: build a loop, cut it, and measure.
