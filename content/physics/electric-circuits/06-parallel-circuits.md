---
slug: parallel-circuits
title: Parallel circuits
objectives:
- Find the current in each branch, and what the battery has to give in all
- Predict what happens to the others when you add or remove a branch
- Tell from a few measurements how parts are connected
concepts:
- parallel-circuits
exercises:
- key: add-the-branches
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 Ω and 6 Ω side by side on 12 V.'
  - Each gets all 12 V. So 12 ÷ 2 = 6 A, and 12 ÷ 6 = 2 A.
  - 'The battery has to give both: 6 + 2 = 8 A.'
  parts:
  - kind: number
    ask: Which current flows through the heater, in A?
    right: 4
    slips:
    - t: 1.33
      note: That’s for one loop. Here each has its own way to the battery.
    - t: 2
      note: That’s the lamp.
    reply: 12 ÷ 3 = 4 A.
  - kind: number
    ask: How much does the battery give in all, in A?
    right: 6
    slips:
    - t: 1.33
      note: The ohms don’t add up here. The currents do.
    - t: 4
      note: The lamp takes some as well.
    reply: 4 + 12 ÷ 6 = 4 + 2 = 6 A.
  prompt: A lamp of 6 Ω and a heater of 3 Ω hang side by side on 12 V.
  reference_answer: 'Each gets all 12 V. 2 A for the lamp and 4 A for the heater: 6 A.'
  difficulty: 2
- key: add-the-branches-2
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 Ω and 6 Ω side by side on 12 V.'
  - Each gets all 12 V. So 12 ÷ 2 = 6 A, and 12 ÷ 6 = 2 A.
  - 'The battery has to give both: 6 + 2 = 8 A.'
  parts:
  - kind: number
    ask: How much goes through each lamp, in A?
    right: 1
    slips:
    - t: 3
      note: That’s all three together.
    - t: 2
      note: 6 V is the voltage.
    reply: 3 ÷ 3 = 1 A.
  - kind: number
    ask: One lamp burns out. How much does the battery give now, in A?
    right: 2
    slips:
    - t: 0
      note: The others have their own way.
    - t: 3
      note: One way is gone. The others take as much as before.
    reply: Two lamps with 1 A each.
  - kind: choice
    ask: And the two others?
    right:
    - They stay just as bright
    wrong:
    - t: They get brighter, there’s more left for them
      note: Each takes 6 V and 1 A, as before.
    - t: They go dark
      note: That’s how it would be in one loop.
    reply: They still have their 6 V.
  prompt: Three equal lamps hang side by side on 6 V. The battery gives 3 A in all.
  reference_answer: Each branch minds its own business.
  difficulty: 2
  case_of: add-the-branches
- key: add-the-branches-3
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 Ω and 6 Ω side by side on 12 V.'
  - Each gets all 12 V. So 12 ÷ 2 = 6 A, and 12 ÷ 6 = 2 A.
  - 'The battery has to give both: 6 + 2 = 8 A.'
  parts:
  - kind: number
    ask: Which resistance does the lamp have, in Ω?
    right: 3
    slips:
    - t: 2.4
      note: That’s for all 5 A. The radio takes 1 of them.
    - t: 12
      note: That’s the radio.
    reply: 12 V ÷ 4 A = 3 Ω.
  - kind: number
    ask: For the battery, both look like one thing. How many Ω does it have?
    right: 2.4
    slips:
    - t: 15
      note: Side by side they don’t add up. More ways, less resistance.
    - t: 3
      note: That’s the lamp alone.
    reply: 12 ÷ 5 = 2.4 Ω. Less than each of them.
  prompt: A battery of 12 V gives 5 A to a radio and a lamp, side by side. The radio takes 1 A.
  reference_answer: '4 A for the lamp: 3 Ω. Together they’re easier to get through than one alone.'
  difficulty: 2
  case_of: add-the-branches
- key: one-more-plug
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: on 120 V, a lamp takes 60 W and a fan 180 W.'
  - 'Amps = watts ÷ volts: 0.5 A and 1.5 A. Side by side, that’s 2 A.'
  - 'So the watts add up as well: 240 W ÷ 120 V = 2 A.'
  parts:
  - kind: number
    ask: How many amps does the kettle take?
    right: 10
    slips:
    - t: 0.1
      note: Upside down. Watts ÷ volts.
    reply: 1200 ÷ 120 = 10 A.
  - kind: number
    ask: How many watts may you still add, at most?
    right: 600
    slips:
    - t: 5
      note: That’s in amps. Times 120 V.
    - t: 1800
      note: That’s all of it. The kettle takes 1200.
    reply: 5 A are left, and 5 × 120 = 600 W.
  - kind: choice
    ask: You plug in a toaster with 900 W. What happens?
    right:
    - The fuse stops everything on the strip
    wrong:
    - t: The toaster gets only the 600 W that are left
      note: Nobody shares anything out. It takes its 7.5 A.
    - t: Only the toaster stays off
      note: One fuse, one way in for all of them.
    reply: 10 + 7.5 = 17.5 A. The fuse sits in front of all plugs, in series.
  prompt: A power strip hangs on 120 V. Its fuse allows 15 A. A kettle with 1200 W is on.
  reference_answer: The plugs are side by side, so the amps add up. The fuse sits before all of them.
  difficulty: 2
- key: one-more-plug-2
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: on 120 V, a lamp takes 60 W and a fan 180 W.'
  - 'Amps = watts ÷ volts: 0.5 A and 1.5 A. Side by side, that’s 2 A.'
  - 'So the watts add up as well: 240 W ÷ 120 V = 2 A.'
  parts:
  - kind: number
    ask: How many amps are that in all?
    right: 17.75
    slips:
    - t: 4260
      note: That’s the watts.
    - t: 10
      note: That’s the oven alone.
    reply: 4260 ÷ 240 = 17.75 A.
  - kind: choice
    ask: The fuse allows 16 A. What’s your best advice?
    right:
    - Run one after the other
    wrong:
    - t: Turn off the lamp, then it fits
      note: That saves only 0.25 A.
    - t: Put in a fuse for 32 A
      note: Then the cable in the wall gets too hot. The fuse is there for the cable.
    reply: One big thing less, and there’s room again.
  prompt: In a kitchen on 240 V, an oven takes 2400 W, a dishwasher 1800 W and a lamp 60 W.
  reference_answer: 17.75 A is too much for 16 A. The lamp makes no difference, the two big ones do.
  difficulty: 2
  case_of: one-more-plug
- key: one-more-plug-3
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: on 120 V, a lamp takes 60 W and a fan 180 W.'
  - 'Amps = watts ÷ volts: 0.5 A and 1.5 A. Side by side, that’s 2 A.'
  - 'So the watts add up as well: 240 W ÷ 120 V = 2 A.'
  parts:
  - kind: number
    ask: How many amps does the power bank give?
    right: 4
    slips:
    - t: 3
      note: That’s the laptop.
    - t: 1600
      note: Watts ÷ volts.
    reply: 80 ÷ 20 = 4 A.
  - kind: number
    ask: You unplug the phone. How many amps does the laptop take now?
    right: 3
    slips:
    - t: 4
      note: The laptop doesn’t take more just because there’s room.
    - t: 2
      note: It still takes 60 W.
    reply: 60 ÷ 20 = 3 A, as before.
  prompt: Your laptop takes 60 W from a power bank with 20 V. Your phone hangs beside it and takes 20 W, at the
    same 20 V.
  reference_answer: Each takes what it needs. The source has to deliver the sum.
  difficulty: 2
  case_of: one-more-plug
- key: loop-or-branches
  concept: parallel-circuits
  kind: check
  dimension: application
  format: sort
  groups:
    In one loop:
    - A switch and the lamp that it turns off
    - A fuse and the kitchen that it protects
    Side by side:
    - The fridge and the lamp in your kitchen
    - The two headlights of a car
  replies:
  - piece: The two headlights of a car
    note: If one burns out, the other one has to go on.
  prompt: How are these connected?
  reference_answer: What should be able to stop the other sits in its way. What should run on its own sits beside
    it.
  difficulty: 2
- key: loop-or-branches-2
  concept: parallel-circuits
  kind: check
  dimension: application
  format: sort
  groups:
    In one loop:
    - You take one out, and the other goes dark
    - Each of them gets half of the volts
    Side by side:
    - Each of them gets all the volts
    - The battery gives twice what one lamp takes
  replies:
  - piece: The battery gives twice what one lamp takes
    note: Two ways, each with a full current.
  prompt: Two equal lamps hang on a battery. You see or measure this. How are they connected?
  reference_answer: One loop shares the volts. Branches add up the amps.
  difficulty: 2
  case_of: loop-or-branches
- key: loop-or-branches-3
  concept: parallel-circuits
  kind: check
  dimension: application
  format: sort
  groups:
    It gets bigger:
    - The lamp goes beside the others
    - The lamp gets a wire of its own to both poles
    It gets smaller:
    - The lamp goes behind the others, in the same loop
    - You cut the loop and put the lamp into the cut
  replies:
  - piece: You cut the loop and put the lamp into the cut
    note: Then it sits in the way of all others.
  prompt: You add one more equal lamp. What does the battery’s current do?
  reference_answer: 'Beside: one more way. Behind: one more obstacle in the same way.'
  difficulty: 2
  case_of: loop-or-branches
- key: true-for-branches
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “in a house, a lamp close to the fuse box is brighter.”'
  - Each lamp hangs on its own way from the same two wires.
  - All get nearly the same volts. Only a very long thin cable would keep a few. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: 'Even a branch with a million ohms: does it block anything?'
    inOrder:
    - Yes, always
    - Not always
    reply: A new way never makes the old ones worse.
  - kind: choice
    ask: A road next to a jam is opened. It’s narrow. What does that do?
    right:
    - A few more cars get through
    wrong:
    - t: Fewer cars get through, because it’s narrow
      note: The old road is still as wide as before.
    - t: Nothing, the cars stay on the wide one
      note: Some will take the new one.
    reply: Even a bad way is one more way.
  prompt: '**Claim:** one more branch always makes the whole thing easier to get through.'
  reference_answer: 'More branches: less resistance in all, and more current. Always.'
  difficulty: 2
- key: true-for-branches-2
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “in a house, a lamp close to the fuse box is brighter.”'
  - Each lamp hangs on its own way from the same two wires.
  - All get nearly the same volts. Only a very long thin cable would keep a few. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: A lamp of 6 Ω next to one of 3 Ω. Is the first one dark?
    inOrder:
    - Yes, always
    - Not always
    reply: It takes all ways, each as well as it can.
  - kind: choice
    ask: What shows that?
    right:
    - Your fridge runs beside a strong heater
    wrong:
    - t: A lightning bolt often hits the highest tree
      note: That’s about where it breaks through the air.
    - t: Water runs down a hill, not up
      note: That’s about the direction.
    reply: The heater has far fewer ohms. The fridge gets its current all the same.
  prompt: '**Claim:** electricity takes only the easiest way.'
  reference_answer: 'Most goes where it’s easy, but every way gets its part. That matters: being a bad way doesn’t
    make you a safe one.'
  difficulty: 2
  case_of: true-for-branches
- key: true-for-branches-3
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “in a house, a lamp close to the fuse box is brighter.”'
  - Each lamp hangs on its own way from the same two wires.
  - All get nearly the same volts. Only a very long thin cable would keep a few. The claim breaks.
  parts:
  - kind: choice
    ask: Do they?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: How much does each of them take?
    inOrder:
    - Yes, always
    - Not always
    reply: Twice the current, so half the time.
  - kind: choice
    ask: And two in one loop?
    right:
    - More slowly than one
    wrong:
    - t: Just as fast as side by side
      note: In one loop, half the current of a single lamp flows.
    - t: As fast as one
      note: The loop has twice the ohms.
    reply: 'Half the current: it lasts twice as long. But it’s also a lot darker.'
  prompt: '**Claim:** two lamps side by side empty a battery faster than one.'
  reference_answer: 'Side by side: twice the current of one lamp. In one loop: half of it. Four times as much between
    them.'
  difficulty: 2
  case_of: true-for-branches
- key: which-branch-is-dead
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - heater 1   24 V   2 A
  - heater 2   24 V   2 A
  - heater 3   24 V   0 A
  solved:
  - 'A smaller case: two lamps side by side on 6 V. A has 1 A, B has 0 A, and both have 6 V.'
  - 6 V get to B, and still nothing flows. So B itself is open.
  - If B had 0 V, the wire on its way would be the trouble.
  parts:
  - kind: line
    ask: Tap the line with the trouble.
    right: 3
    miss: 24 V and 2 A are healthy. Which line is different?
    reply: It gets its 24 V, but nothing flows.
  - kind: choice
    ask: What’s broken?
    right:
    - The heater in this branch
    wrong:
    - t: The wire on the way to this heater
      note: Then it wouldn’t get its 24 V.
    - t: The source for all three
      note: The two others work.
    reply: The push arrives, but there’s no way through.
  prompt: Three heaters of a greenhouse hang side by side on 24 V. The plants at one end are cold.
  reference_answer: 'Volts yes, amps no: the part itself is open.'
  difficulty: 2
- key: which-branch-is-dead-2
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - lamp 1   12 V   1 A
  - lamp 2    0 V   0 A
  - lamp 3   12 V   1 A
  solved:
  - 'A smaller case: two lamps side by side on 6 V. A has 1 A, B has 0 A, and both have 6 V.'
  - 6 V get to B, and still nothing flows. So B itself is open.
  - If B had 0 V, the wire on its way would be the trouble.
  parts:
  - kind: line
    ask: Tap the line with the trouble.
    right: 2
    miss: 12 V and 1 A are healthy. Which line is different?
    reply: No volts get there at all.
  - kind: choice
    ask: You put in a new lamp. What happens?
    right:
    - It stays dark
    wrong:
    - t: It goes on
      note: Without volts, a new lamp can’t do anything either.
    - t: The two others go dark
      note: They have their own ways.
    reply: The wire on its way is broken, not the lamp.
  prompt: Three lamps in a hall hang side by side on 12 V. One is dark.
  reference_answer: 'No volts at the lamp: look at the wire, not at the lamp. That’s what you save with one measurement.'
  difficulty: 2
  case_of: which-branch-is-dead
- key: which-branch-is-dead-3
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - pump 1   12 V   4 A
  - pump 2   12 V   4 A
  - lamp     12 V   0.1 A
  solved:
  - 'A smaller case: two lamps side by side on 6 V. A has 1 A, B has 0 A, and both have 6 V.'
  - 6 V get to B, and still nothing flows. So B itself is open.
  - If B had 0 V, the wire on its way would be the trouble.
  parts:
  - kind: line
    ask: Tap the line with the trouble, if there is one.
    right: 0
    miss: A lamp may take less than a pump. Does each of them get its 12 V?
    reply: Nothing’s wrong. Small things take small currents.
  - kind: number
    ask: What’s the lamp’s resistance, in Ω?
    right: 120
    slips:
    - t: 1.2
      note: 12 ÷ 0.1.
    - t: 3
      note: That’s a pump.
    reply: 12 ÷ 0.1 = 120 Ω.
  prompt: Two equal pumps and a small lamp hang side by side on 12 V. Somebody says that the lamp is broken, because
    it takes so little.
  reference_answer: Side by side, each takes what its ohms allow. A small current isn’t a fault.
  difficulty: 2
  case_of: which-branch-is-dead
- key: branch-code
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - branches = [4, 12]
  - ohms = sum(branches)
  - print(ohms)
  solved:
  - 'A smaller one: two branches of 10 Ω. Two equal ways are half as hard: 5 Ω.'
  - 'As a sum: 1 ÷ 10 + 1 ÷ 10 = 0.2, and 1 ÷ 0.2 = 5.'
  - The result has to be smaller than the smallest branch.
  parts:
  - kind: number
    ask: What does it print?
    right: 16
    slips:
    - t: 3
      note: That’s the right answer for branches. What does line 2 do?
    reply: 4 + 12 = 16.
  - kind: choice
    ask: How can you tell that it can’t be right?
    right:
    - It must be less than 4 Ω
    wrong:
    - t: It must be more than 16 Ω
      note: One more way never makes it harder.
    - t: It must be exactly 8 Ω, the average
      note: 4 Ω alone is easier than that.
    reply: The 4 Ω way is still there, and one more on top.
  prompt: Branches of 4 Ω and 12 Ω hang side by side. What does the battery see? Read the code before you run it.
  reference_answer: 12 V would push 3 A and 1 A. 12 ÷ 4 = 3 Ω.
  difficulty: 2
- key: branch-code-2
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - watts = [1000, 900]
  - amps = sum(watts) / 120
  - print(amps <= 15)
  solved:
  - 'A smaller one: two branches of 10 Ω. Two equal ways are half as hard: 5 Ω.'
  - 'As a sum: 1 ÷ 10 + 1 ÷ 10 = 0.2, and 1 ÷ 0.2 = 5.'
  - The result has to be smaller than the smallest branch.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'False'
    wrong:
    - t: 'True'
      note: 1000 + 900 = 1900 W. What’s the limit?
    reply: 1900 ÷ 120 = 15.8 A, and that’s more than 15.
  - kind: number
    ask: How many watts would be just allowed?
    right: 1800
    slips:
    - t: 1900
      note: That’s what’s plugged in.
    - t: 8
      note: Times, not divided.
    reply: 15 × 120 = 1800 W.
  prompt: A strip with a fuse of 15 A on 120 V. Read the code before you run it.
  reference_answer: '15.8 A: the fuse will trip. The code is right.'
  difficulty: 2
  case_of: branch-code
- key: branch-code-3
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - side = 12 / 6 + 12 / 6
  - loop = 12 / (6 + 6)
  - print(side / loop)
  solved:
  - 'A smaller one: two branches of 10 Ω. Two equal ways are half as hard: 5 Ω.'
  - 'As a sum: 1 ÷ 10 + 1 ÷ 10 = 0.2, and 1 ÷ 0.2 = 5.'
  - The result has to be smaller than the smallest branch.
  parts:
  - kind: number
    ask: What does it print?
    right: 4
    slips:
    - t: 0.25
      note: The branches are on top.
    - t: 2
      note: That’s against one single lamp.
    reply: 2 + 2 = 4 A, and 12 / 12 = 1 A.
  - kind: choice
    ask: Which way is brighter, and by how much?
    right:
    - Side by side, 4 times
    wrong:
    - t: In one loop, 4 times
      note: There each gets only half the volts.
    - t: Both equally, it’s the same two lamps
      note: Same lamps, but other volts and amps.
    reply: 12 V × 4 A = 48 W, and 12 V × 1 A = 12 W.
  prompt: Two lamps of 6 Ω, once side by side and once in one loop, on 12 V. Read the code before you run it.
  reference_answer: Each lamp has twice the volts and twice the amps when they’re side by side.
  difficulty: 2
  case_of: branch-code
- key: parallel-recall-1
  concept: parallel-circuits
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two lamps hang side by side on 12 V. You unscrew one of them.
  reference_answer: Each branch has its own way. One way less is less current in all.
  difficulty: 1
  text: The other lamp still gets {{12 V}}, so it stays {{as bright}}. The battery now gives {{less}} current.
  decoys:
  - 6 V
  - brighter
  - more
- key: parallel-recall-2
  concept: parallel-circuits
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A fan takes 2 A, a lamp 0.5 A and a radio 1.5 A. They all hang side by side on one battery. How many amps
    does it give?
  reference_answer: 2 + 0.5 + 1.5 = 4.
  difficulty: 1
  answer: 4
  tolerance: 0
  unit: A
- key: parallel-recall-3
  concept: parallel-circuits
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Somebody plugs one thing after another into the same strip.
  reference_answer: More ways, less resistance, more current. Until the fuse says no.
  difficulty: 1
  text: Each new thing adds one more {{way}}. So the ohms of the whole strip {{fall}}, and the current in its cable
    {{grows}}.
  decoys:
  - gap
  - rise
  - stays
- key: parallel-apply-1
  concept: parallel-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Ten LED lamps of 9 W hang side by side on 120 V. How many amps do they take in all?
  reference_answer: 90 W ÷ 120 V = 0.75.
  difficulty: 2
  answer: 0.75
  tolerance: 0
  unit: A
- key: parallel-apply-2
  concept: parallel-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: On 12 V, one branch has 2 Ω and the other one 4 Ω. How many ohms does the battery see, to two decimals?
  reference_answer: 6 A and 3 A make 9 A, and 12 ÷ 9 = 1.33.
  difficulty: 3
  answer: 1.33
  tolerance: 0.01
  unit: Ω
- key: parallel-distinguish-1
  concept: parallel-circuits
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You plug in one more device. In which house does something change for the lamp that’s on already?
  reference_answer: With its own way and a good cable, a lamp keeps its volts. A bad cable is shared by all.
  difficulty: 3
  groups:
    The lamp notices:
    - All things in the house sit in one loop
    - The cable to the house is long and thin
    The lamp doesn’t notice:
    - Each thing has its own way, and the cable is thick
    - The new device hangs on its own separate cable
  replies:
  - piece: The cable to the house is long and thin
    note: It carries the current of all. So it keeps more volts, and each lamp gets less.
- key: parallel-transfer-1
  concept: parallel-circuits
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A shop with one checkout opens a second one, and its cashier is slow. What happens to the number of customers
    that get out in an hour?
  reference_answer: One more way, even a bad one, lets more through. Just like a branch with many ohms.
  difficulty: 3
  options:
  - text: It goes up, but doesn’t double
    correct: true
  - text: It goes down, because the slow one holds things up
    note: The fast one goes on as before.
  - text: It stays, because the fast one does it all
    note: Some of them will stand in the other line.
- key: parallel-transfer-2
  concept: parallel-circuits
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: One tap fills a tub in 20 minutes, another one in 30. Both run side by side. How many minutes does it
    take?
  reference_answer: 1/20 + 1/30 = 1/12 of the tub in each minute. That’s the same sum as for two branches.
  difficulty: 3
  answer: 12
  tolerance: 0
  unit: min
- key: parallel-connect-1
  concept: parallel-circuits
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: Branches of 3 and 6 Ω on 12 V take 4 + 2 = 6 A. The code prints 1.33. Fix the wrong line.
  reference_answer: Each branch gets all 12 V, and the currents add up.
  difficulty: 3
  code: true
  lines:
  - volts = 12
  - branches = [3, 6]
  - amps = volts / sum(branches)
  - print(round(amps, 2))
  wrong: 2
  fix: amps = sum(volts / r for r in branches)
  decoys:
  - amps = sum(branches) / volts
  - amps = volts / max(branches)
  replies:
  - piece: amps = sum(branches) / volts
    note: Ohms for each volt makes no sense here.
  - piece: amps = volts / max(branches)
    note: That’s only one of the two branches.
---

## Side by side {#side}
<!-- locator: Idea 1 -->
<!-- concept: parallel-circuits -->
<!-- short -->

At home, one lamp burns out and the fridge runs on. So they can’t be in one loop. Here’s the other way to connect things.

<!-- figure: 1 -->

### More and more of them

<!-- figure: 2 -->

### Who pays?

<!-- figure: 3 -->

<!-- task: add-the-branches -->

<!-- task: loop-or-branches -->

<!-- task: true-for-branches -->

## Until the fuse says no {#sum}
<!-- locator: Idea 2 -->
<!-- concept: parallel-circuits -->
<!-- short -->

### Add the currents, not the ohms

<!-- figure: 4 -->

<!-- task: one-more-plug -->

### Something is cold
Side by side, one bad branch leaves the others alone. That makes it easy to find.

<!-- task: which-branch-is-dead -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: parallel-circuits -->
<!-- short -->

<!-- task: branch-code -->

### Tell a friend
One loop: same current, shared volts. Side by side: same volts, added currents. More in a loop is harder, more side by side is easier.

Next puzzle: inside your phone, screen, chip and radio hang side by side on one battery. How long will it last?

## Same volts for all {#full-same}
<!-- locator: Full text -->

All branches start at the same two points. So between their ends there’s the same voltage: all of what the battery gives. What one branch does is no business of the others.

The currents meet again at the battery. So it has to give all of them together: **amps in all = amps of the first + amps of the second + …**

## How many ohms in all? {#full-ohms}
<!-- locator: Full text -->

The easy way: add the currents, then divide the volts by them. 12 V, with 2 A and 4 A: 12 ÷ 6 = 2 Ω.

There’s also a formula, and it says the same: **1 ÷ ohms in all = 1 ÷ first + 1 ÷ second + …** For 6 Ω and 3 Ω: 1 ÷ 6 + 1 ÷ 3 = 1 ÷ 2, so 2 Ω.

Two equal branches have half the ohms of one, ten equal ones a tenth. And it’s always less than the smallest branch, because that way is still there.

## Your house is both {#full-house}
<!-- locator: Full text -->

All the plugs and lamps in a house are side by side. So each gets the full voltage, and each can be off on its own.

But in front of a group of them sits a fuse, in series with the whole group. It sees the sum. If it’s more than the cable in the wall can carry, the fuse cuts all of them off. Each switch is in series, too, but only with its own lamp.

So the trick isn’t to choose one or the other. Ask what should run on its own, and what should be able to stop it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Resistors in Series and Parallel](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel) in College Physics 2e by OpenStax, a free textbook.
