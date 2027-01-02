---
slug: resistance
title: Resistance
objectives:
- Find voltage, current or resistance from the other two
- Predict what happens when a wire gets longer or thicker
- Work out how many volts a cable keeps for itself, and how hot that makes it
concepts:
- resistance
exercises:
- key: two-of-three-again
  concept: resistance
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 V push 4 A through a heater.'
  - 'Each ampere takes 12 ÷ 4 = 3 V. That’s its resistance: 3 ohms, written 3 Ω.'
  - At 24 V, 24 ÷ 3 = 8 A flow. Twice the push, twice the flow.
  parts:
  - kind: number
    ask: How big is its resistance, in Ω?
    right: 12
    slips:
    - t: 3
      note: 'Divide: how many volts for each ampere?'
    - t: 0.083
      note: Upside down. Volts belong on top.
    reply: 6 ÷ 0.5 = 12 Ω.
  - kind: number
    ask: You connect the same wire to 9 V. Which current flows, in A?
    right: 0.75
    slips:
    - t: 108
      note: 'Divide: each ampere takes 12 V.'
    - t: 0.5
      note: More push, more flow.
    reply: 9 ÷ 12 = 0.75 A.
  prompt: A toy motor’s wire is connected to 6 V. A meter shows 0.5 A.
  reference_answer: 12 V for each ampere. So 9 V push 0.75 A.
  difficulty: 2
- key: two-of-three-again-2
  concept: resistance
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 V push 4 A through a heater.'
  - 'Each ampere takes 12 ÷ 4 = 3 V. That’s its resistance: 3 ohms, written 3 Ω.'
  - At 24 V, 24 ÷ 3 = 8 A flow. Twice the push, twice the flow.
  parts:
  - kind: number
    ask: How many volts must something else take?
    right: 2
    slips:
    - t: 8
      note: The two share the 5 V.
    - t: 3
      note: That’s what the lamp takes.
    reply: 5 − 3 = 2 V.
  - kind: number
    ask: That something carries 0.02 A, too. Which resistance does it need, in Ω?
    right: 100
    slips:
    - t: 0.04
      note: Divide volts by amps.
    - t: 250
      note: That’s for all 5 V. It only gets 2 V.
    reply: 2 ÷ 0.02 = 100 Ω.
  prompt: A small lamp takes 0.02 A. More would burn it out. You have a 5 V charger. The lamp itself needs 3 V.
  reference_answer: A 100 Ω resistor takes the 2 V that are too much. You find one beside nearly every small lamp.
  difficulty: 2
  case_of: two-of-three-again
- key: two-of-three-again-3
  concept: resistance
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 V push 4 A through a heater.'
  - 'Each ampere takes 12 ÷ 4 = 3 V. That’s its resistance: 3 ohms, written 3 Ω.'
  - At 24 V, 24 ÷ 3 = 8 A flow. Twice the push, twice the flow.
  parts:
  - kind: number
    ask: You touch 120 V with dry hands. Which current flows, in A?
    right: 0.0012
    slips:
    - t: 833
      note: Upside down.
    - t: 12000000
      note: Divide.
    reply: 120 ÷ 100,000 = 0.0012 A. It tingles.
  - kind: number
    ask: And with wet hands, in A?
    right: 0.12
    slips:
    - t: 0.0012
      note: 'A hundred times less resistance: a hundred times more current.'
    reply: 120 ÷ 1000 = 0.12 A. That can kill you.
  prompt: Your dry skin has about 100,000 Ω from hand to hand, wet skin about 1,000 Ω.
  reference_answer: The voltage is the same. Water makes the resistance 100 times smaller and the current 100 times
    bigger. So never touch a plug with wet hands.
  difficulty: 2
  case_of: two-of-three-again
- key: longer-and-thicker
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a wire has 6 Ω. You take one half as long.'
  - 'Half the way, half the trouble: 3 Ω.'
  - 'If it also has 3 times the area, charge has 3 times the room: 3 ÷ 3 = 1 Ω.'
  parts:
  - kind: number
    ask: Which resistance does the long one have, in Ω?
    right: 0.6
    slips:
    - t: 0.067
      note: A longer way is harder, not easier.
    - t: 0.2
      note: Same wire, but three times the way.
    reply: 3 × 0.2 = 0.6 Ω.
  - kind: number
    ask: Another 3 m cable has wire with twice the area. And that one, in Ω?
    right: 0.3
    slips:
    - t: 1.2
      note: More room makes it easier.
    - t: 0.15
      note: Only the area doubles, so halve it once.
    reply: 0.6 ÷ 2 = 0.3 Ω.
  prompt: Your 1 m charging cable has 0.2 Ω. A 3 m cable is made of the same wire.
  reference_answer: '3 times as long: 3 times the resistance. Twice the area: half of it.'
  difficulty: 2
- key: longer-and-thicker-2
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a wire has 6 Ω. You take one half as long.'
  - 'Half the way, half the trouble: 3 Ω.'
  - 'If it also has 3 times the area, charge has 3 times the room: 3 ÷ 3 = 1 Ω.'
  parts:
  - kind: number
    ask: How many times as much area does it have?
    right: 4
    slips:
    - t: 2
      note: Twice as wide and twice as high.
    reply: 2 × 2 = 4.
  - kind: number
    ask: What’s its resistance, in Ω?
    right: 2
    slips:
    - t: 4
      note: 4 times the room, so a quarter.
    - t: 16
      note: More room makes it easier.
    reply: 8 ÷ 4 = 2 Ω.
  prompt: A round copper wire has 8 Ω. You take one that is twice as wide across, and equally long.
  reference_answer: Twice as wide across is 4 times the area, so a quarter of the resistance.
  difficulty: 2
  case_of: longer-and-thicker
- key: longer-and-thicker-3
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a wire has 6 Ω. You take one half as long.'
  - 'Half the way, half the trouble: 3 Ω.'
  - 'If it also has 3 times the area, charge has 3 times the room: 3 ÷ 3 = 1 Ω.'
  parts:
  - kind: number
    ask: How big is the resistance now, in Ω?
    right: 12
    slips:
    - t: 6
      note: That’s from the length alone. It got thinner as well.
    - t: 3
      note: The same copper, but in another shape.
    reply: '2 times for the length, 2 times for the area: 4 × 3 = 12 Ω.'
  prompt: You pull a wire until it’s twice as long. There’s just as much copper in it as before, so it’s only half
    as thick in area. It had 3 Ω.
  reference_answer: Length and area both make it harder. That’s how a sensor feels that a bridge stretches.
  difficulty: 2
  case_of: longer-and-thicker
- key: what-the-cable-keeps
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 A flow through a cable with 0.1 Ω.'
  - It takes 3 × 0.1 = 0.3 V for itself.
  - Times 3 A is 0.9 W of heat. Twice the current would be twice the volts, and 4 times the heat.
  parts:
  - kind: number
    ask: How many volts stay in the cable?
    right: 1
    slips:
    - t: 0.25
      note: Each ampere takes 0.5 V.
    - t: 5
      note: That’s what the charger gives.
    reply: 2 × 0.5 = 1 V.
  - kind: number
    ask: How many volts does the phone get?
    right: 4
    slips:
    - t: 5
      note: The cable keeps some.
    - t: 1
      note: That’s in the cable.
    reply: 5 − 1 = 4 V.
  - kind: number
    ask: How much heat does the cable make, in W?
    right: 2
    slips:
    - t: 8
      note: 'That’s what the phone gets: 4 V × 2 A.'
    - t: 0.5
      note: 1 V × 2 A.
    reply: 1 V × 2 A = 2 W.
  prompt: A cheap cable has 0.5 Ω. Your charger sends 2 A at 5 V.
  reference_answer: 1 V is lost. Of 10 W, 2 W warm the cable, and 8 W get to the phone.
  difficulty: 2
- key: what-the-cable-keeps-2
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 A flow through a cable with 0.1 Ω.'
  - It takes 3 × 0.1 = 0.3 V for itself.
  - Times 3 A is 0.9 W of heat. Twice the current would be twice the volts, and 4 times the heat.
  parts:
  - kind: number
    ask: At 10,000 V that takes 100 A. How many watts heat the line?
    right: 100000
    slips:
    - t: 1000
      note: 'That’s the volts it keeps: 100 × 10. Now times the current.'
    - t: 1000000
      note: That’s what the town gets.
    reply: 100 × 10 = 1000 V, and 1000 V × 100 A = 100,000 W.
  - kind: number
    ask: At 100,000 V, 10 A are enough. And now?
    right: 1000
    slips:
    - t: 10000
      note: 'A tenth of the current counts twice: a hundredth of the heat.'
    reply: 10 × 10 = 100 V, and 100 × 10 = 1000 W.
  prompt: A power line has 10 Ω. A town needs 1,000,000 W.
  reference_answer: 'A tenth of the current: a hundredth of the loss. That’s why power lines have such high voltages.'
  difficulty: 2
  case_of: what-the-cable-keeps
- key: what-the-cable-keeps-3
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 A flow through a cable with 0.1 Ω.'
  - It takes 3 × 0.1 = 0.3 V for itself.
  - Times 3 A is 0.9 W of heat. Twice the current would be twice the volts, and 4 times the heat.
  parts:
  - kind: number
    ask: How much heat is in the cable at 4 A, in W?
    right: 3.2
    slips:
    - t: 0.8
      note: 'That’s the volts: 4 × 0.2. Now times 4 A.'
    reply: 0.8 V × 4 A = 3.2 W.
  - kind: number
    ask: And at 1 A, in W?
    right: 0.2
    slips:
    - t: 0.8
      note: 'A quarter of the current: a sixteenth of the heat.'
    reply: 0.2 V × 1 A = 0.2 W.
  prompt: Two chargers both deliver 20 W. One takes 5 V and 4 A, the other 20 V and 1 A. The cable has 0.2 Ω.
  reference_answer: Same power, 16 times less heat. That’s why fast chargers raise the voltage, and not only the
    current.
  difficulty: 2
  case_of: what-the-cable-keeps
- key: more-or-less-flow
  concept: resistance
  kind: check
  dimension: application
  format: sort
  groups:
    It grows:
    - You take a shorter piece of the wire
    - You use a thicker wire
    It shrinks:
    - You take iron instead of copper
    - You let the metal get very hot
  replies:
  - piece: You let the metal get very hot
    note: The atoms shake more, and electrons bump into them more often.
  prompt: A wire hangs on a battery. You change one thing. What does the current do?
  reference_answer: Shorter and thicker means easier. Iron is harder to get through than copper, and hot metal is
    harder than cold metal.
  difficulty: 2
- key: more-or-less-flow-2
  concept: resistance
  kind: check
  dimension: application
  format: sort
  groups:
    High:
    - The plastic around a cable
    - The handle of a screwdriver
    Low:
    - The cable of a jump starter
    - The metal pins of a plug
  replies:
  - piece: The cable of a jump starter
    note: It carries hundreds of amps. That’s why it’s so thick.
  prompt: Where is a high resistance what you want, and where a low one?
  reference_answer: 'Where nothing should get through: high. Where nothing should get hot: low.'
  difficulty: 2
  case_of: more-or-less-flow
- key: more-or-less-flow-3
  concept: resistance
  kind: check
  dimension: application
  format: sort
  groups:
    More resistance:
    - 2 m long, 1 mm² of area
    - 1 m long, 0.5 mm² of area
    The same:
    - 2 m long, 2 mm² of area
    - Half a meter long, 0.5 mm² of area
  replies:
  - piece: 2 m long, 2 mm² of area
    note: Twice the way, but twice the room.
  prompt: Compare each wire with a copper wire of 1 m and 1 mm² of area.
  reference_answer: 'Length ÷ area: 1, 2, 2, 1 and 1.'
  difficulty: 2
  case_of: more-or-less-flow
- key: is-it-a-straight-line
  concept: resistance
  kind: check
  dimension: application
  format: steps
  code:
  - 2 V   0.5 A
  - 4 V   1.0 A
  - 8 V   2.0 A
  solved:
  - 'A smaller case: 1 V gives 2 A, 2 V give 4 A, 3 V give 5 A.'
  - 'Divide each time: 0.5, 0.5, and then 0.6.'
  - So up to 2 V one number is enough. After that, something has changed.
  parts:
  - kind: number
    ask: How big is it at 2 V, in Ω?
    right: 4
    slips:
    - t: 1
      note: Volts ÷ amps.
    - t: 0.25
      note: Upside down.
    reply: 2 ÷ 0.5 = 4 Ω.
  - kind: choice
    ask: Is it the same in all three lines?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: 'Divide in each line: 4 ÷ 1 and 8 ÷ 2.'
    inOrder:
    - Yes, always
    - Not always
    reply: 4 Ω each time.
  - kind: number
    ask: Which current do you expect at 6 V, in A?
    right: 1.5
    slips:
    - t: 3
      note: 6 V ÷ 4 Ω.
    reply: 6 ÷ 4 = 1.5 A.
  prompt: You measure a part at three voltages. Is its resistance one fixed number?
  reference_answer: 4 Ω in each line. So you may predict the next one.
  difficulty: 3
- key: is-it-a-straight-line-2
  concept: resistance
  kind: check
  dimension: application
  format: steps
  code:
  - 1 V    0.2 A
  - 4 V    0.5 A
  - 12 V   1.0 A
  solved:
  - 'A smaller case: 1 V gives 2 A, 2 V give 4 A, 3 V give 5 A.'
  - 'Divide each time: 0.5, 0.5, and then 0.6.'
  - So up to 2 V one number is enough. After that, something has changed.
  parts:
  - kind: number
    ask: How big is it at 12 V, in Ω?
    right: 12
    slips:
    - t: 0.083
      note: Upside down.
    - t: 5
      note: That’s at 1 V.
    reply: 12 ÷ 1 = 12 Ω.
  - kind: choice
    ask: Is it the same in all three lines?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: 'Divide in the first line: 1 ÷ 0.2.'
    inOrder:
    - Yes, always
    - Not always
    reply: 5 Ω, 8 Ω, 12 Ω.
  - kind: choice
    ask: Why does it grow?
    right:
    - The hot wire is harder to get through
    wrong:
    - t: The glowing wire gets a lot longer and thinner
      note: By less than a hundredth. That’s not enough.
    - t: The battery gets weaker
      note: The volts are measured. They’re as they should be.
    reply: Its atoms shake so hard that electrons bump into them all the time.
  prompt: You measure an old lamp with a glowing wire. Is its resistance one fixed number?
  reference_answer: At 12 V, the lamp has more than twice the resistance it has when it’s cold. So you can’t use
    one number for it.
  difficulty: 3
  case_of: is-it-a-straight-line
- key: is-it-a-straight-line-3
  concept: resistance
  kind: check
  dimension: application
  format: steps
  code:
  - 2.0 V   0.001 A
  - 3.0 V   0.020 A
  - 3.2 V   0.100 A
  solved:
  - 'A smaller case: 1 V gives 2 A, 2 V give 4 A, 3 V give 5 A.'
  - 'Divide each time: 0.5, 0.5, and then 0.6.'
  - So up to 2 V one number is enough. After that, something has changed.
  parts:
  - kind: choice
    ask: Is it the same in all three lines?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: 'Divide: 2 ÷ 0.001 is 2000. And 3 ÷ 0.02?'
    inOrder:
    - Yes, always
    - Not always
    reply: 2000 Ω, then 150 Ω, then 32 Ω.
  - kind: choice
    ask: Which current do you expect at 3.4 V?
    right:
    - Far more than 0.1 A
    wrong:
    - t: About 0.106 A, a bit more than at 3.2 V
      note: So it would be if the resistance were fixed.
    - t: Less than 0.1 A, because it gets hot
      note: Look at how steeply the numbers climb.
    reply: From 3 to 3.2 V it was 5 times as much. It would burn out.
  prompt: You measure a small LED lamp. Is its resistance one fixed number?
  reference_answer: An LED lets almost nothing through, and then all at once. That’s why it needs a resistor beside
    it.
  difficulty: 3
  case_of: is-it-a-straight-line
- key: resistance-code
  concept: resistance
  kind: check
  dimension: application
  format: steps
  code:
  - amps = 3
  - ohms = 0.2
  - heat = amps * ohms
  - print(heat)
  solved:
  - 'A smaller one: 2 A through 3 Ω. The volts are 2 × 3 = 6.'
  - 'The heat is volts × amps: 6 × 2 = 12 W.'
  - 'So the current is in there twice: 2 × 2 × 3.'
  parts:
  - kind: number
    ask: What does it print?
    right: 0.6
    slips:
    - t: 1.8
      note: That’s the real heat. What’s in line 3?
    - t: 15
      note: Times, not divided.
    reply: 3 × 0.2 = 0.6.
  - kind: choice
    ask: What is 0.6, then?
    right:
    - The volts that stay in the cable
    wrong:
    - t: The watts of heat in the cable
      note: Amps × ohms gives volts.
    - t: The amps that get lost in the cable
      note: No charge gets lost.
    reply: 'For the heat, multiply by 3 A once more: 1.8 W.'
  prompt: How much heat does a cable make at 3 A? Read the code before you run it.
  reference_answer: Heat = current × current × resistance = 1.8 W.
  difficulty: 2
- key: resistance-code-2
  concept: resistance
  kind: check
  dimension: application
  format: steps
  code:
  - 'one_meter = 0.5   # ohms'
  - meters, area = 4, 2
  - print(one_meter * meters / area)
  solved:
  - 'A smaller one: 2 A through 3 Ω. The volts are 2 × 3 = 6.'
  - 'The heat is volts × amps: 6 × 2 = 12 W.'
  - 'So the current is in there twice: 2 × 2 × 3.'
  parts:
  - kind: number
    ask: What does it print?
    right: 1
    slips:
    - t: 4
      note: Four times the way, but twice the room.
    - t: 2
      note: That’s from the length alone. Look at line 3.
    reply: 0.5 × 4 / 2 = 1.
  - kind: choice
    ask: You want to get back to 0.5 Ω with the 4 m. What do you change?
    right:
    - area to 4
    wrong:
    - t: area to 1
      note: Then it’s 2 Ω.
    - t: meters to 8
      note: Longer makes it harder.
    reply: 4 times the way needs 4 times the room.
  prompt: A wire of 1 m has 0.5 Ω. Read the code before you run it.
  reference_answer: 0.5 × 4 ÷ 2 = 1 Ω. The code is right.
  difficulty: 2
  case_of: resistance-code
- key: resistance-code-3
  concept: resistance
  kind: check
  dimension: application
  format: steps
  code:
  - 'def at_phone(ohms):'
  - '    return 5 - 2 * ohms'
  - print(at_phone(0.2), "and", at_phone(0.5))
  solved:
  - 'A smaller one: 2 A through 3 Ω. The volts are 2 × 3 = 6.'
  - 'The heat is volts × amps: 6 × 2 = 12 W.'
  - 'So the current is in there twice: 2 × 2 × 3.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 4.6 and 4.0
    wrong:
    - t: 0.4 and 1.0
      note: That’s what the cables keep. The print takes it away from 5.
    - t: 5.0 and 5.0
      note: The cables keep something.
    reply: 5 − 2 × 0.2 = 4.6, and 5 − 2 × 0.5 = 4.0.
  - kind: choice
    ask: The phone stops charging below 4.4 V. What does that mean?
    right:
    - It charges on the first one only
    wrong:
    - t: It charges on both, only slower on one
      note: 4.0 is below 4.4.
    - t: It charges on the second one only
      note: The second one gives it less.
    reply: Same charger, same phone. The cable decides.
  prompt: Which cable is better for a phone? Read the code before you run it.
  reference_answer: The bad cable keeps a whole volt.
  difficulty: 2
  case_of: resistance-code
- key: ohm-recall-1
  concept: resistance
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A garden lamp far from the house is dimmer than the same lamp by the door. Both hang on the same kind
    of wire.
  reference_answer: A longer way is harder, more room makes it easier.
  difficulty: 1
  text: The long wire has {{more}} resistance, so it keeps more of the {{volts}}. To fix it, you can take a {{thicker}}
    wire.
  decoys:
  - less
  - electrons
  - thinner
- key: ohm-recall-2
  concept: resistance
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A car’s seat heater draws 5 A at 12 V. How big is its resistance, in Ω?
  reference_answer: 12 ÷ 5 = 2.4.
  difficulty: 1
  answer: 2.4
  tolerance: 0
  unit: Ω
- key: ohm-recall-3
  concept: resistance
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: An electrician doubles the current through the same cable.
  reference_answer: Volts = amps × ohms. Heat = amps × amps × ohms.
  difficulty: 1
  text: The cable keeps {{twice}} as many volts and makes {{4 times}} as much heat. Its resistance is {{the same}}
    at first.
  decoys:
  - half
  - 3 times
  - twice as big
- key: ohm-apply-1
  concept: resistance
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A resistor has 200 Ω. Which voltage pushes 0.03 A through it, in V?
  reference_answer: 200 × 0.03 = 6.
  difficulty: 2
  answer: 6
  tolerance: 0
  unit: V
- key: ohm-apply-2
  concept: resistance
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 25 m extension cord has 1 Ω in all. A saw draws 10 A. How many watts heat the cord?
  reference_answer: 10 × 10 × 1 = 100 W. Rolled up, it can melt.
  difficulty: 2
  answer: 100
  tolerance: 0
  unit: W
- key: ohm-distinguish-1
  concept: resistance
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A phone charges slowly. Is the charger weak, or does the cable keep too much?
  reference_answer: Measure before the cable and behind it. What’s missing in between stayed in the cable.
  difficulty: 3
  groups:
    The charger is weak:
    - At the charger itself you measure only 4 V
    - With another cable it stays slow
    The cable keeps too much:
    - 5 V at the charger, 4 V at the phone
    - A shorter cable of the same kind makes it fast
  replies:
  - piece: With another cable it stays slow
    note: Then it wasn’t the cable.
- key: ohm-transfer-1
  concept: resistance
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A garden hose of 50 m gives only a trickle. What helps most, if you think of it as a wire?
  reference_answer: More room, less resistance. Width even counts more for water than for a wire.
  difficulty: 3
  options:
  - text: A hose that is wider
    correct: true
  - text: A hose that is longer
    note: A longer way makes it harder.
  - text: A tap that you close a bit
    note: Then even less gets through.
- key: ohm-transfer-2
  concept: resistance
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: 'Heat gets through a wall as charge gets through a wire: twice the thickness lets half through. A wall
    of 10 cm loses 60 W. How many watts would it lose at 30 cm?'
  reference_answer: 3 times the way, a third of the flow.
  difficulty: 2
  answer: 20
  tolerance: 0
  unit: W
- key: ohm-connect-1
  concept: resistance
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A 5 V charger sends 2 A through a cable of 0.3 Ω. The phone should get 4.4 V. The code prints 4.7. Fix
    the wrong line.
  reference_answer: 2 × 0.3 = 0.6 V stay in the cable, 4.4 V are left.
  difficulty: 3
  code: true
  lines:
  - volts, amps = 5, 2
  - ohms = 0.3
  - lost = ohms
  - print(volts - lost)
  wrong: 2
  fix: lost = amps * ohms
  decoys:
  - lost = ohms / amps
  - lost = amps * amps * ohms
  replies:
  - piece: lost = ohms / amps
    note: That’s 0.15. More current has to cost more volts.
  - piece: lost = amps * amps * ohms
    note: That’s the heat in watts, not the volts.
---

## Where do the volts go? {#cable}
<!-- locator: Idea 1 -->
<!-- concept: resistance -->
<!-- short -->

Your phone charges fast on one cable and slowly on the other. Same plug, same phone. What can a piece of wire do wrong?

<!-- figure: 1 -->

### Longer and longer

<!-- figure: 2 -->

### One number for a wire

<!-- figure: 3 -->

<!-- task: two-of-three-again -->

<!-- task: longer-and-thicker -->

<!-- task: more-or-less-flow -->

## And it gets warm {#heat}
<!-- locator: Idea 2 -->
<!-- concept: resistance -->
<!-- short -->

### The current counts twice

<!-- figure: 4 -->

<!-- task: what-the-cable-keeps -->

### Is it always one number?
Not everything behaves like a simple wire. Measure before you trust it.

<!-- task: is-it-a-straight-line -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: resistance -->
<!-- short -->

<!-- task: resistance-code -->

### Tell a friend
Resistance says how many volts each ampere costs. Long and thin is hard, short and thick is easy. And what a cable keeps becomes heat, with the current counted twice.

Next puzzle: you put a lamp, a switch and a second lamp one behind the other. Why does it get darker?

## What holds the charge back? {#full-atoms}
<!-- locator: Full text -->

In a wire, electrons drift between atoms that shake all the time. They bump into them, lose speed, and get pushed again by the field. At each bump, some energy goes into the shaking. That’s heat.

So a longer way means more bumps, and more room means that more electrons can go side by side:

**resistance = a number for the material × length ÷ area**

Copper has a small number, iron one about 6 times as big, glass one with about 20 zeros more.

## Ohm’s law and its limits {#full-ohm}
<!-- locator: Full text -->

For many things, volts and amps grow together: twice the push, twice the flow. Then one number is enough, and **volts = amps × ohms** works for any voltage. That’s called Ohm’s law.

It’s not a law for everything. The wire of an old lamp gets so hot that its resistance goes up to 10 times as high. An LED lets almost nothing through up to about 2 V, and then suddenly a lot. You can still divide volts by amps, but you get another number each time.

## Why power lines are up to 400,000 V {#full-lines}
<!-- locator: Full text -->

Heat in a wire = current × current × resistance. To send the same power with a tenth of the current, you need 10 times the voltage. And then the heat is 100 times smaller.

So power goes across the country at very high voltages, and close to your house it’s brought down again. The part that does this needs a changing field. That’s what the next unit is about.

The same trick is in your fast charger: 20 V and 3 A instead of 5 V and 12 A.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Ohm’s Law](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits) in College Physics 2e by OpenStax, a free textbook.
- [Ohm’s Law](https://phet.colorado.edu/en/simulations/ohms-law) and [Resistance in a Wire](https://phet.colorado.edu/en/simulations/resistance-in-a-wire) by PhET.
