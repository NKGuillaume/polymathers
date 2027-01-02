---
slug: an-electric-toothbrush
title: 'Checkpoint: an electric toothbrush'
objectives:
- Choose the right idea for a new problem
- Follow energy through magnets, coils, diodes and transistors
- Judge a claim by what was measured
concepts:
- magnetic-force
- electric-motors
- changing-field
- wireless-charging
- semiconductors
- transistors
- claim-and-evidence
exercises:
- key: shake-the-bristles
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 0.2 T, 2 A, 30 turns with 0.01 m each.'
  - 30 × 0.01 = 0.3 m of wire are in the field.
  - 0.2 × 2 × 0.3 = 0.12 N, and the other way around as soon as the current turns.
  parts:
  - kind: number
    ask: How hard is the push, in N?
    right: 0.6
    slips:
    - t: 0.015
      note: That’s one turn. There are 40.
    - t: 30
      note: Each turn has only 0.02 m.
    reply: 40 × 0.02 = 0.8 m, and 0.5 × 1.5 × 0.8 = 0.6 N.
  - kind: choice
    ask: The current changes its direction 500 times in a second. What do the bristles do?
    right:
    - They change direction just as often
    wrong:
    - t: They stay on one side, pushed hard
      note: Each time the current turns, so does the push.
    - t: They turn round and round
      note: This is a push to and fro, not a turn.
    reply: That’s what makes it hum.
  prompt: In a sonic brush, a coil pushes a small magnet to and fro. 40 turns with 0.02 m each lie in 0.5 T, and
    1.5 A flow.
  reference_answer: 0.6 N, left and right in turn.
  difficulty: 2
- key: shake-the-bristles-2
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 0.2 T, 2 A, 30 turns with 0.01 m each.'
  - 30 × 0.01 = 0.3 m of wire are in the field.
  - 0.2 × 2 × 0.3 = 0.12 N, and the other way around as soon as the current turns.
  parts:
  - kind: number
    ask: The old one took 1.5 A. How many amps does the new one need with the same coil?
    right: 3
    slips:
    - t: 0.75
      note: Half the field needs more, not less.
    - t: 1.5
      note: Something has to make up for the weaker magnet.
    reply: Half the field, twice the current.
  - kind: choice
    ask: How can you get the same push without more current?
    right:
    - Twice as many turns
    wrong:
    - t: Twice as many magnets with the same poles facing away
      note: Turned away, they help nobody.
    - t: Twice as many batteries side by side
      note: Then it only lasts longer.
    reply: Each turn gets its own push.
  prompt: A brush with a weaker magnet, only 0.25 T, should push as hard as the old one with 0.5 T.
  reference_answer: 'Field × current × length: what you lose on one, you make up for with another.'
  difficulty: 2
  case_of: shake-the-bristles
- key: shake-the-bristles-3
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 0.2 T, 2 A, 30 turns with 0.01 m each.'
  - 30 × 0.01 = 0.3 m of wire are in the field.
  - 0.2 × 2 × 0.3 = 0.12 N, and the other way around as soon as the current turns.
  parts:
  - kind: choice
    ask: What does the magnet do to the wire?
    right:
    - Nothing
    wrong:
    - t: It pulls it in
      note: Copper isn’t iron.
    - t: It pushes it away
      note: Without a current, no charge drifts through it.
    reply: No iron, no current.
  - kind: choice
    ask: And to a steel paper clip?
    right:
    - It pulls it in
    wrong:
    - t: Nothing, there’s no current in it
      note: The tiny magnets in steel are enough.
    - t: It pushes it away
      note: They turn until they’re pulled.
    reply: Steel has tiny magnets inside that line up.
  prompt: You take a brush apart. A bare copper wire lies beside its strong magnet. Nothing is connected.
  reference_answer: 'Two reasons to be pulled: a current, or iron.'
  difficulty: 2
  case_of: shake-the-bristles
- key: it-spins-and-stalls
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 4 V, coil 2 Ω, and 3 V made by spinning.'
  - (4 − 3) ÷ 2 = 0.5 A.
  - Held tight, it’s 4 ÷ 2 = 2 A, and the coil gets warm.
  parts:
  - kind: number
    ask: How many amps does it draw?
    right: 0.5
    slips:
    - t: 3
      note: That’s if it stood still.
    - t: 5.5
      note: The two voltages work against each other.
    reply: 0.6 ÷ 1.2.
  - kind: number
    ask: You press so hard that it stands still. How many amps now?
    right: 3
    slips:
    - t: 0.5
      note: It doesn’t spin anymore.
    - t: 0
      note: The loop is still closed.
    reply: 3.6 ÷ 1.2.
  prompt: Another brush has a round head with a small motor on 3.6 V. Its coil has 1.2 Ω. Brushing gently, it makes
    3 V itself.
  reference_answer: 6 times the current. That’s why good brushes have a chip that cuts the power when you press
    too hard.
  difficulty: 2
- key: it-spins-and-stalls-2
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 4 V, coil 2 Ω, and 3 V made by spinning.'
  - (4 − 3) ÷ 2 = 0.5 A.
  - Held tight, it’s 4 ÷ 2 = 2 A, and the coil gets warm.
  parts:
  - kind: choice
    ask: What does that do to the speed?
    right:
    - It gets slower
    wrong:
    - t: It gets faster
      note: Less push from the battery.
    - t: Nothing, it only depends on the magnets
      note: It spins until its own voltage nearly reaches that of the battery.
    reply: It spins up to where its own voltage is just below the battery’s.
  - kind: choice
    ask: How strong is it when it’s held tight, next to before?
    right:
    - A bit weaker
    wrong:
    - t: As strong as before
      note: 3 ÷ 1.2 instead of 3.6 ÷ 1.2.
    - t: It has no strength at all
      note: 2.5 A still flow.
    reply: 2.5 A instead of 3 A.
  prompt: The brush runs, but it’s weaker than it used to be. The coil and the magnets are fine. The battery gives
    3 V instead of 3.6 V.
  reference_answer: 'Fewer volts: slower, and less current when it’s stuck.'
  difficulty: 2
  case_of: it-spins-and-stalls
- key: it-spins-and-stalls-3
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 4 V, coil 2 Ω, and 3 V made by spinning.'
  - (4 − 3) ÷ 2 = 0.5 A.
  - Held tight, it’s 4 ÷ 2 = 2 A, and the coil gets warm.
  parts:
  - kind: choice
    ask: How’s that possible?
    right:
    - The coil moves beside its magnet
    wrong:
    - t: The lamp has a battery of its own
      note: Then it would glow all the time.
    - t: Your fingers are warm
      note: Warm fingers held still do nothing.
    reply: A motor turned by hand is a generator.
  - kind: choice
    ask: Who pays for the light?
    right:
    - Your fingers
    wrong:
    - t: The battery of the brush
      note: It’s switched off.
    - t: The magnet
      note: It’s as strong as before.
    reply: It’s a bit harder to turn while the lamp glows.
  prompt: You turn the head of the switched-off brush quickly with your fingers. A tiny lamp on it glows for a moment.
  reference_answer: 'Current makes motion, motion makes current: the same coil.'
  difficulty: 2
  case_of: it-spins-and-stalls
- key: the-stand-in-the-bathroom
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 25 turns, and the field changes by 0.02 in 0.01 s.'
  - 0.02 ÷ 0.01 = 2 V for each turn. So 50 V.
  - Stand still, and it’s 0 V, at any strength.
  parts:
  - kind: number
    ask: How many volts come up in the brush?
    right: 6
    slips:
    - t: 1
      note: That’s for each turn.
    - t: 6.0e-05
      note: Divide the change by the time.
    reply: 1 V for each turn.
  - kind: choice
    ask: By mistake, the stand is fed with a steady current. What does the brush get?
    right:
    - Nothing at all
    wrong:
    - t: The same 6 V
      note: A steady field doesn’t change.
    - t: Half of it
      note: Half of what? There’s no change.
    reply: No change, no volts.
  prompt: In the stand, a coil makes a field that goes from 0 to 0.00001 units in 0.00001 s. The brush has a coil
    with 6 turns above it.
  reference_answer: 'Tiny changes, but extremely fast: that’s enough for 6 V.'
  difficulty: 2
- key: the-stand-in-the-bathroom-2
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 25 turns, and the field changes by 0.02 in 0.01 s.'
  - 0.02 ÷ 0.01 = 2 V for each turn. So 50 V.
  - Stand still, and it’s 0 V, at any strength.
  parts:
  - kind: number
    ask: You turn it 3 times in a second. How many volts now?
    right: 6
    slips:
    - t: 2
      note: Faster change, more volts.
    - t: 5
      note: Times, not plus.
    reply: 3 × 2.
  - kind: choice
    ask: You turn on the lamp. What do you feel?
    right:
    - The handle gets heavier
    wrong:
    - t: The handle gets lighter
      note: Nobody gives you light for free.
    - t: No difference
      note: Now current flows, and it works against you.
    reply: The light comes out of your arm.
  prompt: A hand-crank flashlight gives 2 V when you turn the handle once in a second.
  reference_answer: Faster is more volts, and light costs you work.
  difficulty: 2
  case_of: the-stand-in-the-bathroom
- key: the-stand-in-the-bathroom-3
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 25 turns, and the field changes by 0.02 in 0.01 s.'
  - 0.02 ÷ 0.01 = 2 V for each turn. So 50 V.
  - Stand still, and it’s 0 V, at any strength.
  parts:
  - kind: number
    ask: How many times as slow must you walk so that it gives only 0.5 V?
    right: 4
    slips:
    - t: 1.5
      note: 'Divide: 2 by 0.5.'
    - t: 2
      note: Then it would still be 1 V.
    reply: 2 ÷ 0.5.
  - kind: choice
    ask: Would a stronger magnet help you?
    right:
    - No, it makes things worse
    wrong:
    - t: Yes, it drowns out the alarm
      note: A bigger change in the same time.
    - t: It makes no difference
      note: The change is strength per time.
    reply: 'More field that changes: more volts.'
  prompt: A safe has a coil in its door. You may carry a magnet past it. The alarm goes off if the coil gives more
    than 0.5 V. At walking speed, it gives 2 V.
  reference_answer: The coil feels how fast the field changes, not that it’s there.
  difficulty: 2
  case_of: the-stand-in-the-bathroom
- key: from-the-stand-to-the-brush
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 W into the stand, 1.5 W into the battery: 50%.'
  - The missing 1.5 W are heat.
  - A battery with 3 Wh needs 3 ÷ 1.5 = 2 h.
  parts:
  - kind: number
    ask: How many percent arrive?
    right: 40
    slips:
    - t: 60
      note: That’s what gets lost.
    - t: 2.5
      note: Battery ÷ plug.
    reply: 0.8 ÷ 2.
  - kind: number
    ask: How many hours does it take?
    right: 5
    slips:
    - t: 2
      note: That would be with all of it.
    - t: 3.2
      note: Divide.
    reply: 4 ÷ 0.8.
  prompt: 'You measure at the outlet: 2 W, from evening till morning. Inside the handle, 0.8 W arrive. A full battery
    is 4 Wh.'
  reference_answer: Only 40%, but nobody has to touch metal with wet hands. And there’s time all night.
  difficulty: 2
- key: from-the-stand-to-the-brush-2
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 W into the stand, 1.5 W into the battery: 50%.'
  - The missing 1.5 W are heat.
  - A battery with 3 Wh needs 3 ÷ 1.5 = 2 h.
  parts:
  - kind: number
    ask: How many volts come up in the handle?
    right: 6
    slips:
    - t: 2400
      note: Fewer turns, fewer volts.
    - t: 8
      note: 120 ÷ 300 = 0.4 V for each turn.
    reply: 15 × 0.4.
  - kind: choice
    ask: Why not simply put two metal pins on the brush?
    right:
    - Water and pins together are a risk
    wrong:
    - t: Pins let less charge through than a coil
      note: They’d lose far less.
    - t: A battery can’t be charged through metal
      note: That’s how a cable does it.
    reply: Wet pins rust, and they can short out. A closed plastic handle can’t.
  prompt: The stand has 300 turns on 120 V. In the handle, a coil with 15 turns should charge the battery. All of
    the field goes through both.
  reference_answer: More is lost than with pins, but the handle can stay closed.
  difficulty: 2
  case_of: from-the-stand-to-the-brush
- key: from-the-stand-to-the-brush-3
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 W into the stand, 1.5 W into the battery: 50%.'
  - The missing 1.5 W are heat.
  - A battery with 3 Wh needs 3 ÷ 1.5 = 2 h.
  parts:
  - kind: choice
    ask: How is the ring in the morning?
    right:
    - Warm
    wrong:
    - t: Cold, gold isn’t magnetic
      note: It doesn’t have to be. It only has to let charge through.
    - t: Charged like a battery
      note: A ring can’t store current.
    reply: A ring is a coil with one turn, closed in itself.
  - kind: choice
    ask: And a ring made of plastic?
    right:
    - Cold
    wrong:
    - t: Warm as well
      note: No charge can flow in it.
    - t: It melts
      note: Nothing heats it.
    reply: No free charge, no current, no heat.
  prompt: Somebody puts a gold ring over the pin of the stand, overnight. No brush is on it, but the stand is an
    old one that sends all the time.
  reference_answer: The same as with a coin on a charging plate. New stands check first who’s there.
  difficulty: 2
  case_of: from-the-stand-to-the-brush
- key: one-way-into-the-battery
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the coil gives 4 V at its top, and one diode keeps 0.7 V.'
  - 3.3 V are left, as long as they’re more than the battery has.
  - The other half of the time, the diode blocks.
  parts:
  - kind: number
    ask: How many volts are left over to push current into the battery?
    right: 1.6
    slips:
    - t: 2.3
      note: The diode keeps some.
    - t: 5.3
      note: The battery pushes back with 3.7 V.
    reply: 6 − 0.7 − 3.7.
  - kind: choice
    ask: What would happen without the diode?
    right:
    - At the next moment, the battery would empty itself
    wrong:
    - t: It would charge twice as fast
      note: Half of the time, the coil pulls the other way.
    - t: Nothing would change
      note: 'Back and forth: in and out again.'
    reply: The diode lets charge in, but not out.
  prompt: The coil in the handle gives 6 V at its top, back and forth. One diode leads to the battery, which has
    3.7 V. The diode keeps 0.7 V.
  reference_answer: One way in, no way out. That’s what a diode is for.
  difficulty: 2
- key: one-way-into-the-battery-2
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the coil gives 4 V at its top, and one diode keeps 0.7 V.'
  - 3.3 V are left, as long as they’re more than the battery has.
  - The other half of the time, the diode blocks.
  parts:
  - kind: number
    ask: Which resistor does it need, in Ω?
    right: 150
    slips:
    - t: 370
      note: That’s for all 3.7 V. The LED keeps 2.2 V.
    - t: 0.015
      note: Volts ÷ amps.
    reply: 1.5 ÷ 0.01.
  - kind: choice
    ask: At the factory, one was put in the wrong way around. What do you see?
    right:
    - It stays dark
    wrong:
    - t: It shines red
      note: The color comes from the material.
    - t: It shines, but half as bright
      note: Nothing flows.
    reply: 'Wrong way around: a gap.'
  prompt: A green light on the handle shows that it’s charging. It’s an LED that needs 2.2 V and 0.01 A. The battery
    has 3.7 V.
  reference_answer: 150 Ω. And the wrong way around, an LED is a diode like any other.
  difficulty: 2
  case_of: one-way-into-the-battery
- key: one-way-into-the-battery-3
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the coil gives 4 V at its top, and one diode keeps 0.7 V.'
  - 3.3 V are left, as long as they’re more than the battery has.
  - The other half of the time, the diode blocks.
  parts:
  - kind: choice
    ask: How does the chip notice that the battery gets too hot?
    right:
    - The sensor lets more current through
    wrong:
    - t: The sensor lets less current through
      note: Fewer ohms, more current.
    - t: The sensor begins to shine
      note: It isn’t an LED.
    reply: Fewer ohms at the same volts.
  - kind: choice
    ask: Why does heat do that here, but not in copper?
    right:
    - It sets more charge free
    wrong:
    - t: It makes the piece bigger
      note: Only by a hair.
    - t: It makes the charges jump over the piece
      note: They go through it.
    reply: In copper, all that can move is moving already.
  prompt: A sensor in the handle is made of a semiconductor. At 20 degrees it has 10,000 Ω, at 50 degrees 3,000
    Ω.
  reference_answer: Warm silicon conducts better. That’s a thermometer without any glass.
  difficulty: 2
  case_of: one-way-into-the-battery
- key: the-chip-gives-orders
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a gate that opens above 1.5 V, in the loop of a 6 V lamp with 12 Ω.'
  - 'At 3 V on the gate: 6 ÷ 12 = 0.5 A. At 1 V: nothing.'
  - The gate only decides. The 6 V battery pays.
  parts:
  - kind: number
    ask: How many watts does the motor take?
    right: 1.8
    slips:
    - t: 0.0036
      note: That’s what the chip could give.
    - t: 7.2
      note: Volts × amps.
    reply: 3.6 × 0.5.
  - kind: choice
    ask: The chip puts 3 V on the gate. Who delivers the 1.8 W?
    right:
    - The battery
    wrong:
    - t: The chip
      note: It can’t give more than a few thousandths.
    - t: The gate
      note: No current goes through it.
    reply: The chip opens the way, no more.
  prompt: The brush’s chip can only give 0.001 A. The motor needs 0.5 A at 3.6 V. A transistor sits in the motor’s
    loop, and it opens above 1 V.
  reference_answer: The gate steers, the battery pays.
  difficulty: 2
- key: the-chip-gives-orders-2
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a gate that opens above 1.5 V, in the loop of a 6 V lamp with 12 Ω.'
  - 'At 3 V on the gate: 6 ÷ 12 = 0.5 A. At 1 V: nothing.'
  - The gate only decides. The 6 V battery pays.
  parts:
  - kind: choice
    ask: How do the two sit in the motor’s loop?
    right:
    - One after the other
    wrong:
    - t: Side by side
      note: Then an empty battery would run as well, once the button is pressed.
    - t: In two separate loops
      note: Then each of them runs something else.
    reply: Both must be open.
  - kind: choice
    ask: Somebody builds them in side by side. What goes wrong?
    right:
    - It starts all by itself
    wrong:
    - t: It never starts
      note: One open way is enough.
    - t: It runs backward
      note: The direction stays.
    reply: The battery is full, so that way is open all the time.
  prompt: The brush should only run if the button is pressed AND the battery has more than 3 V. For each, there’s
    a transistor that opens when it’s true.
  reference_answer: AND is a row. Side by side is OR, and then the button hardly matters.
  difficulty: 2
  case_of: the-chip-gives-orders
- key: the-chip-gives-orders-3
  concept: transistors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a gate that opens above 1.5 V, in the loop of a 6 V lamp with 12 Ω.'
  - 'At 3 V on the gate: 6 ÷ 12 = 0.5 A. At 1 V: nothing.'
  - The gate only decides. The 6 V battery pays.
  parts:
  - kind: number
    ask: How many percent of the full power does the motor get?
    right: 40
    slips:
    - t: 60
      note: That’s how long it’s closed.
    - t: 4
      note: 0.4 in percent?
    reply: 0.4 of the time, all of it.
  - kind: choice
    ask: Why not leave it half open instead?
    right:
    - Then it gets hot itself
    wrong:
    - t: A transistor can only be open or closed
      note: It can be half open. That’s what an amplifier does.
    - t: Then the motor would turn backward
      note: Less current isn’t turned-around current.
    reply: Half open, it has both volts and amps, so watts. Fully open or closed, it has almost none.
  prompt: The brush has to run more slowly for children. The chip opens and closes the transistor 1000 times in
    a second. It’s open for 0.4 of the time.
  reference_answer: 'Quick on and off is the trick of nearly all devices: lamps, motors, chargers.'
  difficulty: 2
  case_of: the-chip-gives-orders
- key: complaints-about-the-brush
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - first try        stops after 120 s
  - second try       stops after 120 s
  - pressed again    runs at once
  - motor            30 degrees
  solved:
  - 'A smaller case: a lamp is dead. New battery: still dead. Battery in another lamp: fine.'
  - So the battery has an alibi. Look at the first lamp.
  - One swap, one answer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The timer stops it on purpose
    wrong:
    - t: The battery is empty
      note: Right after that, it runs again.
    - t: The motor gets too hot
      note: Line 4 says 30 degrees.
    - t: The head is stuck
      note: Then it would stop at different times.
    reply: Two minutes, that’s how long dentists want you to brush.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 fits an empty battery, too. Which line doesn’t fit it at all?
    isLog: true
    reply: An empty battery can’t start again at once.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The time is different with each try
    wrong:
    - t: It’s 120 s each time
      note: That’s what you expect of a timer.
    - t: After 5 tries, it still runs for 120 s
      note: That speaks for you.
    reply: A timer is exact. A battery isn’t.
  prompt: 'A slip on the handle: “Stops after two minutes. Battery empty?”'
  reference_answer: It’s not a bug, it’s a clock. Many returned devices are fine.
  difficulty: 4
- key: complaints-about-the-brush-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - my brush, my stand      0 W
  - other brush, my stand   0.8 W
  - my stand                warm
  - my brush                3 years old
  solved:
  - 'A smaller case: a lamp is dead. New battery: still dead. Battery in another lamp: fine.'
  - So the battery has an alibi. Look at the first lamp.
  - One swap, one answer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The trouble is in the brush
    wrong:
    - t: The stand is broken
      note: It charges another brush.
    - t: The plug has no power
      note: It charges another brush.
    - t: Both are broken
      note: The stand has an alibi.
    reply: Swap one, and watch where the trouble goes.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is the trouble. Which line clears the stand?
    isLog: true
    reply: Same stand, other brush, and it works.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - On another stand, the brush charges fine
    wrong:
    - t: On another stand, it doesn’t charge, either
      note: That speaks for you.
    - t: The other brush charges on another stand, too
      note: That says nothing about this one.
    reply: Then these two just don’t work together.
  prompt: 'Your neighbor is at the door: “My brush no longer charges. The stand must be broken.” You test both.'
  reference_answer: The stand has an alibi. Look at the coil, the diode or the battery in the handle.
  difficulty: 4
  case_of: complaints-about-the-brush
- key: complaints-about-the-brush-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - gently, last month    14 days
  - hard, this month      7 days
  - gently 0.5 A, hard    1 A
  - stand                 as always
  solved:
  - 'A smaller case: a lamp is dead. New battery: still dead. Battery in another lamp: fine.'
  - So the battery has an alibi. Look at the first lamp.
  - One swap, one answer.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Pressing makes the motor draw more
    wrong:
    - t: The battery got broken by pressing
      note: Brushing gently, it lasts as long as ever.
    - t: Pressing stops the charging
      note: It isn’t on its stand then.
    - t: The transistor no longer opens
      note: Then it wouldn’t run at all.
    reply: Slower spinning, less voltage of its own, more current.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 show what was measured in hours. Which line says why?
    isLog: true
    reply: 'Twice the amps: half the time.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Brushing gently again, it still lasts half as long
    wrong:
    - t: Brushing gently again, it lasts 2 weeks
      note: That’s what you expect.
    - t: Pressing even harder, it lasts 3 days
      note: That speaks for you.
    reply: Then the battery did get worse.
  prompt: Your brother presses hard when he brushes. Now a full battery is gone in half as many days, and he thinks
    he broke it.
  reference_answer: 'The motor takes what it needs. Brush gently: better for battery, gums and teeth.'
  difficulty: 4
  case_of: complaints-about-the-brush
- key: buzzing-razor
  concept: magnetic-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A razor’s blade is moved by a wire of 0.6 m in 0.8 T. The blade needs 0.96 N. Which current is that, in
    A?
  reference_answer: 0.96 ÷ (0.8 × 0.6) = 2.
  difficulty: 3
  answer: 2
  tolerance: 0
  unit: A
- key: compass-by-the-brush
  concept: magnetic-force
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A compass beside the running brush trembles, but doesn’t turn. Why?
  reference_answer: It’s pulled left and right, hundreds of times in a second.
  difficulty: 3
  options:
  - text: The coil’s field turns around too fast for the needle
    correct: true
  - text: The field of the Earth is stronger than any coil
    note: Right beside it, the coil is far stronger.
  - text: A compass only works outdoors
    note: It works wherever there’s a field.
- key: cordless-mixer
  concept: electric-motors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Whipping cream: 2.5 A flow through the 0.4 Ω of a hand mixer, and its battery has 11 V. Which voltage
    does the spinning coil push back with?'
  reference_answer: 2.5 × 0.4 = 1 V, and 11 − 1 = 10.
  difficulty: 3
  answer: 10
  tolerance: 0
  unit: V
- key: mixer-in-the-dough
  concept: electric-motors
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: The same mixer smells burnt in heavy dough. What happened?
  reference_answer: Slow means little voltage of its own, so a big current.
  difficulty: 3
  options:
  - text: It turned slowly and drew far too much
    correct: true
  - text: Dough conducts, so the current ran off into the bowl
    note: The coil is sealed off from the dough.
  - text: It turned too fast and rubbed itself hot
    note: Dough slows it down.
- key: bike-computer
  concept: changing-field
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A magnet on a spoke passes a coil on the fork and makes 0.3 V at 10 km/h. How many volts does it make
    at 25 km/h?
  reference_answer: 2.5 times as fast, 2.5 times the volts.
  difficulty: 3
  answer: 0.75
  tolerance: 0
  unit: V
- key: microphone-in-the-brush
  concept: changing-field
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A voice recorder beside the coil of the brush records a loud hum, though nobody hears one. Where does
    it come from?
  reference_answer: Any loop of wire near a changing field gets a voltage.
  difficulty: 3
  options:
  - text: The field changes in the recorder’s wires
    correct: true
  - text: The coil sends out warm air in waves
    note: Warmth doesn’t hum.
  - text: The recorder’s battery is nearly empty
    note: Then it would be silent at some point.
- key: earbud-box
  concept: wireless-charging
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The box of your earbuds lies on a plate. 3 W go in, 55% arrive. How many watts of heat is that?
  reference_answer: 45% of 3 W.
  difficulty: 3
  answer: 1.35
  tolerance: 0
  unit: W
- key: car-in-the-street
  concept: wireless-charging
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A city wants to charge buses through coils in the street, while they stop. What has to be right above
    all?
  reference_answer: Off the center, most of the watts are lost, and the street gets warm.
  difficulty: 3
  options:
  - text: The coil of the bus right above that of the street
    correct: true
  - text: The bus and the street at the same temperature
    note: The field doesn’t care.
  - text: The bus with its wheels connected to the street
    note: Nothing has to touch.
- key: solar-garden-light
  concept: semiconductors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Six solar cells with 0.5 V each sit in a row. A diode that keeps 0.7 V leads to a battery. How many volts
    get there?
  reference_answer: 3 − 0.7 = 2.3.
  difficulty: 3
  answer: 2.3
  tolerance: 0
  unit: V
- key: solar-at-night
  concept: semiconductors
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: What is the diode between solar cells and battery good for at night?
  reference_answer: In the dark the cells have no voltage, and the battery would push backward.
  difficulty: 3
  options:
  - text: It keeps the battery from emptying into the cells
    correct: true
  - text: It makes a little light for the cells
    note: It doesn’t shine.
  - text: It warms up the cells until morning
    note: A diode that blocks stays cold.
- key: dim-the-lamp
  concept: transistors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A transistor switches a 12 W lamp on and off so fast that you only see it dimmed. It’s open a quarter
    of the time. How many watts does the lamp take on average?
  reference_answer: A quarter of 12.
  difficulty: 3
  answer: 3
  tolerance: 0
  unit: W
- key: two-hands
  concept: transistors
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A paper cutter should only cut if both hands are on their buttons. What do you build?
  reference_answer: 'AND: both or nothing.'
  difficulty: 3
  options:
  - text: Two gates in a row, one for each hand
    correct: true
  - text: Two gates side by side, one for each hand
    note: Then one hand would be enough, and the other one in danger.
  - text: One gate that opens at twice the pressure
    note: One hand could press twice as hard.
- key: share-of-the-heat
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'You claim: “The diode makes half of the heat.” In all, 3 W of heat are measured. The diode keeps 0.7
    V at 2 A. How many watts is that really?'
  reference_answer: '0.7 × 2 = 1.4 W. Nearly half: your claim is close.'
  difficulty: 3
  answer: 1.4
  tolerance: 0
  unit: W
- key: since-the-new-head
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: “Since I put on the new head, the brush is weaker.” Which test settles it best?
  reference_answer: Change only what you suspect, and go back.
  difficulty: 3
  options:
  - text: Put the old head on again
    correct: true
  - text: Put on another new head of the same kind
    note: If it’s weak, too, you still don’t know whether it’s the heads or the brush.
  - text: Charge it for a whole night
    note: That changes something else.
---

## On the workbench {#bench}
<!-- locator: Idea 1 -->
<!-- concept: magnetic-force -->
<!-- short -->

In front of you lies an electric toothbrush, cut open from top to bottom: a coil, a magnet, a chip, a diode and a small battery. Hardly anything else shows as much of this unit in one hand.

Seven new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back in another form.

<!-- task: shake-the-bristles -->

<!-- task: the-stand-in-the-bathroom -->

<!-- task: it-spins-and-stalls -->

<!-- task: one-way-into-the-battery -->

<!-- task: from-the-stand-to-the-brush -->

<!-- task: the-chip-gives-orders -->

<!-- task: complaints-about-the-brush -->

### Unit done
Coils, magnets, diodes and gates: you followed the watts from the plug to the bristles, and you know what a swap can tell you.

Next puzzle: the coil in the stand reaches a few millimeters. Your phone reaches a tower that’s kilometers away. What’s different?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **A magnet pushes moving charge,** always from the side. Force = field × current × length. Turn around one, and the push turns.
- **Motor:** both sides of the coil turn it. Every half turn, the current has to turn around. By spinning, it makes a voltage against the battery. Stuck, it draws the most.
- **A changing field makes a voltage:** turns × change ÷ time. A steady one does nothing. The current works against the change, so you pay.
- **Two coils:** volts go with turns. What misses the second coil becomes heat, and metal in between gets hot.
- **Semiconductor:** one foreign atom in a million gives free electrons (n) or holes (p). n and p together let charge through in one direction.
- **Transistor:** a small voltage at the gate opens the way for a big current. In a row AND, side by side OR. Heat goes with volts × volts × speed.
- **Battery or charger?** Swap one of them, and watch where the trouble goes.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Ferromagnets and Electromagnets](https://openstax.org/books/college-physics-2e/pages/22-2-ferromagnets-and-electromagnets) in College Physics 2e by OpenStax, a free textbook with many more problems.
