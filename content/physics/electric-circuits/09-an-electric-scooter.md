---
slug: an-electric-scooter
title: 'Checkpoint: an electric scooter'
objectives:
- Choose the right idea for a new problem
- Say which measurement shows where a circuit failed
- Plan with a range when you don’t know all the numbers
concepts:
- electric-charge
- electric-field
- voltage-and-current
- resistance
- series-circuits
- parallel-circuits
- battery-life
- claim-and-evidence
exercises:
- key: zapped-at-the-stand
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: glove and grip start neutral. Later the grip has −2.'
  - Nothing was made, only moved. So the glove has +2.
  - If glove and grip meet again, they pull, since the signs differ.
  parts:
  - kind: number
    ask: At what charge is the seat?
    right: 5
    slips:
    - t: -5
      note: Then 10 would have come from nowhere.
    - t: 0
      note: Where did the jacket get its −5 from?
    reply: −5 + 5 = 0.
  - kind: choice
    ask: You reach for the metal bike stand and get a zap. Which way did electrons jump?
    right:
    - From you to the stand
    wrong:
    - t: From the stand to you
      note: You have too many already.
    - t: From the seat to the stand
      note: The seat isn’t touching it, and it has too few.
    reply: You had too many, and equal charges push each other away.
  prompt: It’s a dry winter day. Your jacket slid along the plastic seat, and now the jacket is at −5. Seat and
    jacket were neutral in the morning.
  reference_answer: The seat is at +5. Your spare electrons got away through the metal.
  difficulty: 2
- key: zapped-at-the-stand-2
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: glove and grip start neutral. Later the grip has −2.'
  - Nothing was made, only moved. So the glove has +2.
  - If glove and grip meet again, they pull, since the signs differ.
  parts:
  - kind: number
    ask: The wind rolls one of them away to 5 mm. What’s left of the force?
    right: 2
    slips:
    - t: 10
      note: 5 times as far, and that counts twice.
    reply: 50 ÷ 25 = 2.
  - kind: choice
    ask: A neutral crumb lies near one of the grains. What does it feel?
    right:
    - A weak pull
    wrong:
    - t: A weak push
      note: Its charges shift a little, and the closer part wins.
    - t: Nothing at all
      note: Think of the balloon on the wall.
    reply: That’s why dust sticks to plastic.
  prompt: Two charged dust grains sit on the fender, 1 mm apart. They push each other with a force of 50.
  reference_answer: A 25th of the force. And neutral things get pulled, too.
  difficulty: 2
  case_of: zapped-at-the-stand
- key: zapped-at-the-stand-3
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: glove and grip start neutral. Later the grip has −2.'
  - Nothing was made, only moved. So the glove has +2.
  - If glove and grip meet again, they pull, since the signs differ.
  parts:
  - kind: number
    ask: What does each of them have afterward?
    right: 2
    slips:
    - t: 6
      note: That’s all three together.
    - t: 4
      note: The −6 counts.
    reply: 12 + 0 − 6 = 6, shared by 3.
  prompt: In the workshop, a metal wheel rim with a charge of +12 touches two others just like it. They had 0 and
    −6.
  reference_answer: 'All equal: 2 each.'
  difficulty: 2
  case_of: zapped-at-the-stand
- key: paint-from-the-gun
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 300 mN on each µC, and a drop with 0.02 µC.'
  - 'Multiply: 0.02 × 300 = 6 mN.'
  - A drop with a minus would fly the other way.
  parts:
  - kind: number
    ask: How hard is a drop pulled, in mN?
    right: 10
    slips:
    - t: 625000
      note: You divided. How much does a small part of a µC get?
    - t: 2500
      note: That would be for a whole µC.
    reply: 0.004 × 2500 = 10 mN.
  - kind: choice
    ask: Why does paint even land on the back of the frame?
    right:
    - The field bends around and ends there, too
    wrong:
    - t: The drops are too heavy to stop in time
      note: Heavy drops would fly past.
    - t: The air blows them around the frame
      note: It works without wind.
    reply: Drops follow the field, and the field ends on metal from all sides.
  prompt: In the factory, the frame gets its color from a spray gun. Each drop carries 0.004 µC. Between gun and
    frame, the field is 2500 mN for each µC, toward the frame.
  reference_answer: 10 mN. That’s how hardly any paint is lost.
  difficulty: 2
- key: paint-from-the-gun-2
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 300 mN on each µC, and a drop with 0.02 µC.'
  - 'Multiply: 0.02 × 300 = 6 mN.'
  - A drop with a minus would fly the other way.
  parts:
  - kind: choice
    ask: Where do the drops go?
    right:
    - Back to the gun
    wrong:
    - t: To the frame, as always
      note: A plus goes along with the field.
    - t: They hang in the air
      note: They have a charge, so they’re pulled.
    reply: The painter gets painted.
  - kind: choice
    ask: You may change only one thing. What helps?
    right:
    - Give the drops a minus
    wrong:
    - t: Give them twice the plus
      note: Then they fly back even harder.
    - t: Move the frame farther away
      note: The direction stays wrong.
    reply: A minus goes against the field, so to the frame.
  prompt: Somebody sets up the gun the wrong way around. Now the field points away from the frame, 2500 mN for each
    µC. The drops have +0.004 µC.
  reference_answer: Turn the field around or turn the sign of the drops. Both work.
  difficulty: 2
  case_of: paint-from-the-gun
- key: paint-from-the-gun-3
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 300 mN on each µC, and a drop with 0.02 µC.'
  - 'Multiply: 0.02 × 300 = 6 mN.'
  - A drop with a minus would fly the other way.
  parts:
  - kind: number
    ask: How strong is the field there?
    right: 2500
    slips:
    - t: 1100
      note: They point the same way.
    reply: 1800 + 700.
  - kind: number
    ask: With the frame at the other sign, its 700 would point away from it. And then?
    right: 1100
    slips:
    - t: 2500
      note: Now they work against each other.
    reply: 1800 − 700.
  prompt: Halfway between gun and frame, the gun makes a field of 1800 toward the frame. The charged frame adds
    700 in the same direction.
  reference_answer: Fields add up, each with its direction.
  difficulty: 2
  case_of: paint-from-the-gun
- key: an-hour-at-the-plug
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 30 V and 4 A. Each coulomb brings 30 J, and 4 of them come in a second.'
  - 'So that’s 120 J in each second: 120 W.'
  - In half an hour that makes 60 Wh.
  parts:
  - kind: number
    ask: How much power does it deliver, in W?
    right: 84
    slips:
    - t: 21
      note: Each coulomb brings 42 J.
    - t: 44
      note: Times, not plus.
    reply: 42 × 2.
  - kind: number
    ask: You plug it in for 3 hours. How many Wh is that?
    right: 252
    slips:
    - t: 28
      note: Each hour brings 84 Wh.
    - t: 907200
      note: That’s in joules.
    reply: 84 × 3.
  prompt: 'The scooter’s charger says: 42 V, 2 A.'
  reference_answer: 84 W. In 3 hours that’s 252 Wh.
  difficulty: 2
- key: an-hour-at-the-plug-2
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 30 V and 4 A. Each coulomb brings 30 J, and 4 of them come in a second.'
  - 'So that’s 120 J in each second: 120 W.'
  - In half an hour that makes 60 Wh.
  parts:
  - kind: number
    ask: How many amps is that?
    right: 15
    slips:
    - t: 19440
      note: Watts ÷ volts.
    - t: 0.067
      note: Upside down.
    reply: 540 ÷ 36.
  - kind: number
    ask: How many coulombs go through the motor in 10 s?
    right: 150
    slips:
    - t: 1.5
      note: 15 C come in each second.
    reply: 15 × 10.
  - kind: number
    ask: How many of them come back to the battery?
    right: 150
    slips:
    - t: 0
      note: The motor takes their energy, not them.
    reply: All of them.
  prompt: Going uphill, the motor takes 540 W from the 36 V battery.
  reference_answer: 15 A, so 150 C in 10 s, and all of them go around.
  difficulty: 2
  case_of: an-hour-at-the-plug
- key: an-hour-at-the-plug-3
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 30 V and 4 A. Each coulomb brings 30 J, and 4 of them come in a second.'
  - 'So that’s 120 J in each second: 120 W.'
  - In half an hour that makes 60 Wh.
  parts:
  - kind: number
    ask: How many times as fast does the friend’s one charge?
    right: 2.5
    slips:
    - t: 3
      note: 5 ÷ 2, not 5 − 2.
    reply: 210 W against 84 W.
  - kind: choice
    ask: And if somebody takes one with 60 V?
    right:
    - Too much push for it
    wrong:
    - t: It would only charge a bit faster
      note: Volts are the push. The battery is made for 42.
    - t: Nothing, as long as it’s 2 A
      note: The amps aren’t the danger here.
    reply: The battery could catch fire. The volts have to fit.
  prompt: 'A rider asks: “My friend’s charger has 42 V and 5 A, mine has 42 V and 2 A. What’s the difference?”'
  reference_answer: 'More amps: faster. But the volts have to match.'
  difficulty: 2
  case_of: an-hour-at-the-plug
- key: warm-wires
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 A through 0.02 Ω.'
  - The wire keeps 10 × 0.02 = 0.2 V.
  - 'Its heat: 0.2 V × 10 A = 2 W. At 20 A it’s 8 W.'
  parts:
  - kind: number
    ask: How many volts do the wires keep?
    right: 2
    slips:
    - t: 200
      note: 'Amps × ohms: 20 × 0.1.'
    - t: 0.005
      note: Multiply.
    reply: 20 × 0.1.
  - kind: number
    ask: How much heat is that, in W?
    right: 40
    slips:
    - t: 2
      note: That’s the volts. Times 20 A.
    - t: 4
      note: 2 V × 20 A.
    reply: 2 × 20.
  - kind: number
    ask: On flat ground it’s 10 A. How much heat then, in W?
    right: 10
    slips:
    - t: 20
      note: Half the current, a quarter of the heat.
    reply: 1 V × 10 A.
  prompt: From battery to motor run two thin wires with 0.1 Ω together. Uphill, 20 A flow.
  reference_answer: 40 W uphill, 10 W on flat ground. That’s why they get hot on hills.
  difficulty: 2
- key: warm-wires-2
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 A through 0.02 Ω.'
  - The wire keeps 10 × 0.02 = 0.2 V.
  - 'Its heat: 0.2 V × 10 A = 2 W. At 20 A it’s 8 W.'
  parts:
  - kind: choice
    ask: Which ones do you take?
    right:
    - Twice the area
    wrong:
    - t: Half the area
      note: Then it would be twice the heat.
    - t: Twice as wide across
      note: That’s 4 times the area, so a quarter of the heat. More than you need.
    reply: Half the ohms, half the heat.
  - kind: number
    ask: The old ones had 0.1 Ω. What should the new ones have, in Ω?
    right: 0.05
    slips:
    - t: 0.2
      note: Less, not more.
    reply: Half of it.
  prompt: You may choose new wires. They should make only half the heat, at the same current and over the same way.
  reference_answer: 'Twice the area: half the ohms. At the same current that’s half the heat.'
  difficulty: 2
  case_of: warm-wires
- key: warm-wires-3
  concept: resistance
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 A through 0.02 Ω.'
  - The wire keeps 10 × 0.02 = 0.2 V.
  - 'Its heat: 0.2 V × 10 A = 2 W. At 20 A it’s 8 W.'
  parts:
  - kind: number
    ask: How many ohms does it have at 6 V?
    right: 30
    slips:
    - t: 1.2
      note: Volts ÷ amps.
    reply: 6 ÷ 0.2.
  - kind: number
    ask: And at 12 V?
    right: 48
    slips:
    - t: 3
      note: Volts ÷ amps.
    - t: 30
      note: The last line doesn’t follow the others.
    reply: 12 ÷ 0.25.
  - kind: choice
    ask: What does that tell you?
    right:
    - Hot, it holds back more
    wrong:
    - t: The meter must be broken
      note: It fits a lamp with a wire that glows.
    - t: At 24 V it would be 0.5 A
      note: It no longer grows along with the volts.
    reply: So one number for its ohms isn’t enough.
  prompt: 'On the workbench, you connect the headlight to different voltages. 3 V: 0.1 A. 6 V: 0.2 A. 12 V: 0.25
    A.'
  reference_answer: 30 Ω, then 48 Ω. It’s no simple wire.
  difficulty: 2
  case_of: warm-wires
- key: it-wont-start
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  code:
  - key            0 V
  - lever switch   36 V
  - coil           0 V
  solved:
  - 'A smaller one: a loop of key, switch and bell on 9 V. The bell is silent. Key 0 V, switch 9 V, bell 0 V.'
  - The 9 V wait where the loop is open. That’s the switch.
  - The key is closed, and the bell is innocent.
  parts:
  - kind: line
    ask: Tap the part that is open.
    right: 2
    miss: Without a current, good parts show nothing. Where are the 36 V?
    isLog: true
    reply: The lever switch is the gap.
  - kind: choice
    ask: What’s the best next step?
    right:
    - Look at the brake lever
    wrong:
    - t: Put in a new motor
      note: It gets no current, so you know nothing bad about it.
    - t: Charge the battery all night long
      note: It has its 36 V.
    reply: 'A safe design: with the brake pulled, the motor can’t run.'
  prompt: You turn the key, and nothing happens. In one loop sit the key, a switch in the brake lever and the coil
    that turns the motor on. The battery has 36 V.
  reference_answer: One loop, one gap. The switch in the lever is open, so maybe the brake is still pulled.
  difficulty: 2
- key: it-wont-start-2
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a loop of key, switch and bell on 9 V. The bell is silent. Key 0 V, switch 9 V, bell 0 V.'
  - The 9 V wait where the loop is open. That’s the switch.
  - The key is closed, and the bell is innocent.
  parts:
  - kind: number
    ask: How many volts must the resistor take?
    right: 12
    slips:
    - t: 60
      note: They share the 36 V.
    - t: 24
      note: That’s the coil.
    reply: 36 − 24.
  - kind: number
    ask: How many ohms does it need?
    right: 24
    slips:
    - t: 6
      note: Volts ÷ amps.
    - t: 72
      note: That’s for all 36 V.
    reply: 12 ÷ 0.5.
  prompt: The coil needs 24 V at 0.5 A, but the battery has 36 V. A resistor sits in front of it.
  reference_answer: 12 V at 0.5 A is 24 Ω.
  difficulty: 2
  case_of: it-wont-start
- key: it-wont-start-3
  concept: series-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a loop of key, switch and bell on 9 V. The bell is silent. Key 0 V, switch 9 V, bell 0 V.'
  - The 9 V wait where the loop is open. That’s the switch.
  - The key is closed, and the bell is innocent.
  parts:
  - kind: number
    ask: How many volts does each cell have?
    right: 4.2
    slips:
    - t: 42
      note: They add up in a row.
    - t: 420
      note: Divide.
    reply: 42 ÷ 10.
  - kind: number
    ask: One cell fails and shows 0 V, but lets current through. How many volts does the pack have?
    right: 37.8
    slips:
    - t: 0
      note: It still lets current through, so there’s no gap.
    reply: 9 × 4.2.
  prompt: The battery pack is a row of 10 equal cells. Full, it has 42 V.
  reference_answer: Cells in a row add their volts. One dead cell costs you 4.2 V.
  difficulty: 2
  case_of: it-wont-start
- key: light-horn-and-motor
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: two lamps with 1 A each and a fan with 3 A hang side by side.'
  - They don’t share. The battery gives 1 + 1 + 3 = 5 A.
  - Turn the fan off, and it’s 2 A. The lamps don’t notice.
  parts:
  - kind: number
    ask: 'All on at once: how many amps does the battery give?'
    right: 14
    slips:
    - t: 12
      note: That’s the motor alone.
    - t: 15
      note: That’s what the fuse allows.
    reply: 12 + 0.5 + 1.5.
  - kind: choice
    ask: The fuse is fine with that. Now you add a seat heater with 2 A. What happens?
    right:
    - It can go dark at full speed
    wrong:
    - t: Everything gets a bit less
      note: Each takes what it needs, until the fuse goes.
    - t: Nothing, 2 A are far below 15
      note: It’s the sum that counts.
    reply: 16 A is more than 15. Light and motor would stop together. Bad idea at night.
  prompt: Motor, headlight and horn each have their own way to the battery. Going fast, the motor takes 12 A, the
    light 0.5 A, the horn 1.5 A. The fuse allows 15 A.
  reference_answer: 14 A fits, 16 A doesn’t. They share one fuse, so they’d all go.
  difficulty: 2
- key: light-horn-and-motor-2
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: two lamps with 1 A each and a fan with 3 A hang side by side.'
  - They don’t share. The battery gives 1 + 1 + 3 = 5 A.
  - Turn the fan off, and it’s 2 A. The lamps don’t notice.
  parts:
  - kind: choice
    ask: What does the motor do?
    right:
    - It runs on as before
    wrong:
    - t: It stops as well
      note: It has its own way.
    - t: It gets faster, there’s more for it
      note: It has its full 36 V, before and after.
    reply: Side by side.
  - kind: choice
    ask: And if the trouble was a break in the thick wire right at the battery?
    right:
    - Everything would stop
    wrong:
    - t: Only the headlight would stop
      note: All ways go through that wire.
    - t: Only the motor would stop
      note: The light needs that wire, too.
    reply: That wire is in series with all of them.
  prompt: The headlight burns out while you ride.
  reference_answer: Ask what’s shared. A break in one branch hurts one, a break before the fork hurts all.
  difficulty: 2
  case_of: light-horn-and-motor
- key: light-horn-and-motor-3
  concept: parallel-circuits
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: two lamps with 1 A each and a fan with 3 A hang side by side.'
  - They don’t share. The battery gives 1 + 1 + 3 = 5 A.
  - Turn the fan off, and it’s 2 A. The lamps don’t notice.
  parts:
  - kind: number
    ask: How many amps do both take together?
    right: 0.75
    slips:
    - t: 0.17
      note: That’s for one loop of 216 Ω.
    - t: 0.5
      note: That’s the headlight.
    reply: 0.5 + 0.25.
  - kind: number
    ask: How many ohms do both look like to the battery?
    right: 48
    slips:
    - t: 216
      note: More ways, less resistance.
    - t: 108
      note: Not the middle. Volts ÷ amps.
    reply: 36 ÷ 0.75.
  prompt: On 36 V, the headlight has 72 Ω and the tail light 144 Ω. They hang side by side.
  reference_answer: 0.75 A, as if it were 48 Ω. Less than each of them.
  difficulty: 2
  case_of: light-horn-and-motor
- key: will-it-get-me-home
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 200 Wh, and between 10 and 20 Wh for each km.'
  - At worst 200 ÷ 20 = 10 km, at best 200 ÷ 10 = 20 km.
  - If you need 8 km, you can go. If you need 15, you don’t know.
  parts:
  - kind: number
    ask: How far do you get at worst, in km?
    right: 20
    slips:
    - t: 30
      note: That’s at best.
    - t: 6480
      note: Divide.
    reply: 360 ÷ 18.
  - kind: number
    ask: And at best, in km?
    right: 30
    slips:
    - t: 20
      note: That’s at worst.
    reply: 360 ÷ 12.
  - kind: choice
    ask: Your trip is 25 km. What do you do?
    right:
    - Plan a stop with a plug, just in case
    wrong:
    - t: Go, since 30 is more than 25
      note: 20 is possible, too.
    - t: Stay home, since 20 is less than 25
      note: Maybe it’s enough. You don’t know.
    reply: 25 lies inside the range.
  prompt: The battery holds 360 Wh. Depending on wind and hills, a km takes between 12 and 18 Wh.
  reference_answer: Between 20 and 30 km. For 25 km you need a plan B.
  difficulty: 2
- key: will-it-get-me-home-2
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 200 Wh, and between 10 and 20 Wh for each km.'
  - At worst 200 ÷ 20 = 10 km, at best 200 ÷ 10 = 20 km.
  - If you need 8 km, you can go. If you need 15, you don’t know.
  parts:
  - kind: number
    ask: How far do you get at worst, in km?
    right: 12
    slips:
    - t: 20
      note: That’s with a full battery.
    - t: 18
      note: That’s at best.
    reply: 216 ÷ 18.
  - kind: choice
    ask: Do you have to check the wind?
    right:
    - No, it’s enough in any case
    wrong:
    - t: Yes, wind matters the most
      note: It does, but not for this decision.
    - t: Yes, 60% is never enough
      note: Work out the worst case.
    reply: 12 is more than 9.
  prompt: The same scooter, and the trip is only 9 km. You don’t know how windy it’ll be. It’s charged to 60% of
    360 Wh, and a km takes 12 to 18 Wh.
  reference_answer: 216 Wh give at least 12 km. The wind can’t change your answer.
  difficulty: 2
  case_of: will-it-get-me-home
- key: will-it-get-me-home-3
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  code:
  - rider 60 to 80 kg        27 to 23 km
  - battery 350 to 370 Wh    24 to 26 km
  - hills none to many       33 to 17 km
  solved:
  - 'A smaller one: 200 Wh, and between 10 and 20 Wh for each km.'
  - At worst 200 ÷ 20 = 10 km, at best 200 ÷ 10 = 20 km.
  - If you need 8 km, you can go. If you need 15, you don’t know.
  parts:
  - kind: line
    ask: Tap the guess to find out first.
    right: 3
    miss: Which line moves the result the most?
    isLog: true
    reply: From 17 to 33 km.
  - kind: choice
    ask: How do you find it out?
    right:
    - Ride 2 km of it and look
    wrong:
    - t: Read the ad once more
      note: It says “up to”, for the best case.
    - t: Weigh the charger
      note: It stays at home.
    reply: A short test on the real way is worth more than any label.
  prompt: It’s 24 km to your grandmother, and the scooter makes about 25. Three things could spoil that.
  reference_answer: Hills move it the most. So that’s the number you need.
  difficulty: 2
  case_of: will-it-get-me-home
- key: slow-uphill
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - battery, uphill        36 V
  - plug under the floor   8 V
  - motor                  28 V
  solved:
  - 'A smaller case: a drill is weak. At the battery 18 V, at the motor 12 V.'
  - The battery does its job. 6 V get lost on the way.
  - So you look at the wire and its plugs, and measure again after you’ve changed them.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A plug on the way has gone bad
    wrong:
    - t: The battery is worn out
      note: It gives 36 V, even under load.
    - t: The motor is too weak for hills
      note: It gets only 28 V. Nobody could do better with that.
    - t: The rider is too heavy
      note: The list says nothing about it.
    reply: 8 V get lost between battery and motor.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 clears the battery. Line 3 shows that too little arrives. Which line shows where it gets lost?
    isLog: true
    reply: A good plug keeps almost nothing.
  - kind: number
    ask: 20 A flow. How much heat does this plug make, in W?
    right: 160
    slips:
    - t: 8
      note: That’s the volts.
    - t: 0.4
      note: That’s its ohms.
    reply: 8 V × 20 A. You could burn a finger on it.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a new plug, the motor still gets 28 V
    wrong:
    - t: With a new plug, the motor gets 36 V
      note: That’s what you expect.
    - t: With a new battery, it’s still slow
      note: That speaks for you.
    reply: Then the volts get lost somewhere else.
  prompt: 'A rider says: “It’s slow on hills. It must be the battery, so I want a new one.” You measure while it
    climbs.'
  reference_answer: 0.4 Ω in a dirty plug. Cleaning it costs nothing, a new battery costs 200 dollars.
  difficulty: 4
- key: slow-uphill-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - battery, at rest    41 V
  - battery, uphill     29 V
  - all plugs, uphill   0.2 V
  solved:
  - 'A smaller case: a drill is weak. At the battery 18 V, at the motor 12 V.'
  - The battery does its job. 6 V get lost on the way.
  - So you look at the wire and its plugs, and measure again after you’ve changed them.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The battery gives in under load
    wrong:
    - t: A plug on the way is bad
      note: 0.2 V is what good plugs keep.
    - t: The motor is broken
      note: It gets too little. What could it do?
    - t: It’s too cold for the meter
      note: It shows 41 V at rest. That’s fine.
    reply: From 41 V at rest down to 29 V.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: At rest all looks fine. Which line shows the battery while it works?
    isLog: true
    reply: 12 V less as soon as it has to work.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With another battery, it also falls to 29 V
    wrong:
    - t: With another battery, it stays at 39 V
      note: That’s what you expect.
    - t: With a new plug, it’s as slow as before
      note: That speaks for you.
    reply: Then something in the scooter draws far too much.
  prompt: 'A rider says: “It’s slow on hills. Surely it’s a bad plug, as with my friend’s.” You measure while it
    climbs.'
  reference_answer: Measure while it works. At rest, an old battery looks healthy. What was true for the friend
    needn’t be true here.
  difficulty: 4
  case_of: slow-uphill
- key: slow-uphill-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - brake free     lamp 36 V, on
  - brake pulled   lamp 0 V, off
  - brake pulled   lever switch 36 V
  solved:
  - 'A smaller case: a drill is weak. At the battery 18 V, at the motor 12 V.'
  - The battery does its job. 6 V get lost on the way.
  - So you look at the wire and its plugs, and measure again after you’ve changed them.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The light now sits behind the brake switch
    wrong:
    - t: The lamp is about to burn out
      note: Then it wouldn’t know about the brake.
    - t: The battery is too weak for both
      note: The motor takes far more than the lamp.
    - t: The brake takes the current of the lamp
      note: A brake lever takes none.
    reply: They ended up in one loop.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 say that it happens. Which line shows where the volts wait?
    isLog: true
    reply: The open brake switch has all 36 V, so the lamp is in its loop.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a wire of its own, it still goes off
    wrong:
    - t: With a wire of its own, it stays on
      note: That’s what you expect.
    - t: With a new lamp, it still goes off
      note: That speaks for you.
    reply: Then the brake switch wasn’t in its way.
  prompt: 'A rider says: “Since the repair, the light goes off whenever I brake.”'
  reference_answer: What should run on its own needs its own way. The repair shop put the lamp into the wrong loop.
  difficulty: 4
  case_of: slow-uphill
- key: sweater-and-helmet
  concept: electric-charge
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Helmet, scarf and hair rub on each other, all neutral at first. Later the helmet is at −8 and the hair
    at +3. What about the scarf?
  reference_answer: −8 + 3 + 5 = 0.
  difficulty: 3
  answer: 5
  tolerance: 0
- key: dust-on-the-display
  concept: electric-charge
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: After you wiped the display with a dry cloth, more dust sticks to it than before. Why?
  reference_answer: Rubbing moves electrons. A charged surface pulls on neutral bits.
  difficulty: 3
  options:
  - text: Wiping charged it, and that attracts neutral dust
    correct: true
  - text: Wiping made it rough, and dust gets caught
    note: A dry cloth doesn’t scratch glass so quickly.
  - text: The dust was charged by the cloth, all of it
    note: Most of it never touched the cloth.
- key: bead-between-plates
  concept: electric-field
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Inside a sensor, a bead with 0.3 µC is pulled upward with 45 mN. How strong is the field there, in mN
    for each µC?
  reference_answer: 45 ÷ 0.3 = 150.
  difficulty: 3
  answer: 150
  tolerance: 0
- key: phone-in-the-toolbox
  concept: electric-field
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Your phone lies in the closed steel toolbox, and nobody can call it. What’s the shortest true reason?
  reference_answer: Charges in the metal shift until no field is left inside.
  difficulty: 3
  options:
  - text: Charges in the steel cancel the field
    correct: true
  - text: Steel is too heavy for radio waves to lift
    note: Waves don’t lift anything.
  - text: The battery can’t send in the dark
    note: Light has nothing to do with it.
- key: pushed-home
  concept: voltage-and-current
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An empty 355 Wh pack gets 71 W in the garage. After how long is it full, in hours?
  reference_answer: 355 ÷ 71 = 5.
  difficulty: 3
  answer: 5
  tolerance: 0
  unit: h
- key: ten-thousand-volts
  concept: voltage-and-current
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A spark from a sweater has more volts than the scooter’s battery. Why can’t it drive the motor?
  reference_answer: Energy = volts × charge. With hardly any charge, there’s hardly any energy.
  difficulty: 3
  options:
  - text: Only a tiny bit of charge comes along
    correct: true
  - text: Its volts point in the wrong direction
    note: You could turn it around. It still wouldn’t work.
  - text: The motor only understands 36 V
    note: At other volts it’s faster or slower.
- key: extension-to-the-shed
  concept: resistance
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The charger in the shed hangs on a long cord with 4 Ω and draws 1.5 A. How many volts get lost in the
    cord?
  reference_answer: 1.5 × 4 = 6.
  difficulty: 3
  answer: 6
  tolerance: 0
  unit: V
- key: thicker-in-the-new-model
  concept: resistance
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: The new model has a stronger motor and thicker wires to it. Why both together?
  reference_answer: Twice the amps, 4 times the heat. Thicker wires bring it down again.
  difficulty: 3
  options:
  - text: More amps would heat thin wires a lot more
    correct: true
  - text: Thick wires store more energy for hills
    note: Wires don’t store it.
  - text: A strong motor shakes, and thin wires tear
    note: Maybe, but the reason is electric.
- key: cells-in-a-row
  concept: series-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A pack should have 48 V. Each cell gives 3.2 V. How many cells have to sit in a row?
  reference_answer: 48 ÷ 3.2 = 15.
  difficulty: 3
  answer: 15
  tolerance: 0
- key: red-button
  concept: series-circuits
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Where does the red emergency button belong, so that it stops the motor in any case?
  reference_answer: What should stop the current must sit in its way.
  difficulty: 3
  options:
  - text: In the wire that feeds the motor
    correct: true
  - text: In a wire of its own, beside the motor
    note: Then the motor’s current doesn’t care.
  - text: At the handlebar, no matter in which wire
    note: The place on the scooter doesn’t matter. The place in the circuit does.
- key: two-packs
  concept: parallel-circuits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two equal battery packs hang side by side and feed a motor that takes 18 A. How many amps does each pack
    give?
  reference_answer: Two equal ways share the 18 A. That’s why two packs last twice as long.
  difficulty: 3
  answer: 9
  tolerance: 0
  unit: A
- key: usb-socket
  concept: parallel-circuits
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: You add a USB socket for your phone. It should work even while the headlight is off. How do you connect
    it?
  reference_answer: What should run on its own needs its own way.
  difficulty: 3
  options:
  - text: With its own two wires to the battery
    correct: true
  - text: Behind the headlight, in the same loop
    note: Then it’s dead whenever the light is off.
  - text: Across a gap in the motor’s wire
    note: Then it only works when the motor would run.
- key: food-delivery
  concept: battery-life
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A rider delivers food for 6 hours. The battery has 480 Wh, and it takes between 50 and 80 W on average.
    How many hours does it last at worst?
  reference_answer: 480 ÷ 80 = 6. Just enough, even in the worst case.
  difficulty: 3
  answer: 6
  tolerance: 0
  unit: h
- key: forty-km-ad
  concept: battery-life
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: The ad says “up to 40 km”. Which question helps you the most?
  reference_answer: These decide how many Wh each km takes.
  difficulty: 3
  options:
  - text: How fast, how steep, and how heavy was the rider?
    correct: true
  - text: Which city was it, and what was the scooter called?
    note: The name of the city doesn’t empty a battery.
  - text: How many people have bought it up to now?
    note: That doesn’t tell you how far you’ll get.
- key: lost-on-the-way
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'You claim: “All the lost volts are in this one cable.” The battery shows 36.0 V, the motor 33.5 V. How
    many volts must you read along the cable, if you’re right?'
  reference_answer: 36 − 33.5 = 2.5. If you read less, some get lost elsewhere.
  difficulty: 3
  answer: 2.5
  tolerance: 0
  unit: V
- key: since-the-rain
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: “Since the rain it doesn’t charge, so water got into the charger.” What speaks against that?
  reference_answer: If it charges another one, the charger isn’t the cause. Look at the socket of the scooter.
  difficulty: 3
  options:
  - text: It charges a friend’s scooter
    correct: true
  - text: It rained for three days without a break
    note: That makes water more likely, not less.
  - text: The scooter stood outside the whole time
    note: That fits water in the scooter or in the charger.
---

## A day in the scooter shop {#shop}
<!-- locator: Idea 1 -->
<!-- concept: electric-charge -->
<!-- short -->

You work in a small shop for electric scooters. People bring in everything: zaps, hot wires, dead lights, and big hopes about how far it goes.

Eight new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back in another form.

<!-- task: zapped-at-the-stand -->

<!-- task: an-hour-at-the-plug -->

<!-- task: paint-from-the-gun -->

<!-- task: it-wont-start -->

<!-- task: warm-wires -->

<!-- task: light-horn-and-motor -->

<!-- task: will-it-get-me-home -->

<!-- task: slow-uphill -->

### Unit done
You found gaps, lost volts and honest ranges, all with one question: which measurement shows where the circuit failed?

Next puzzle: the motor in the wheel has no fire and no gears, only wire and magnets. What makes it turn?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **Charge** comes in two kinds. Equal ones push, different ones pull. Twice as close: 4 times the force. The total never changes.
- **A field** is the force for each bit of charge at a spot. It points away from plus and toward minus. Fields add up.
- **Voltage** is energy for each coulomb, **current** is coulombs in each second. Multiplied, they’re the power. A lamp uses up energy, not charge.
- **Resistance** is volts for each ampere. Longer: more. Thicker: less. Heat = amps × amps × ohms.
- **In series:** same current, the volts are shared, one gap stops all. The volts wait at the gap.
- **In parallel:** same volts, the currents add up, each on its own. More branches, less resistance.
- **Battery life** is Wh ÷ W, from worst to best. Find out the guess that moves it the most.
- **Where did it fail?** Measure while it works, and look for where the volts get lost.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Resistors in Series and Parallel](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel) and [Electromotive Force](https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage) in College Physics 2e by OpenStax, a free textbook with many more problems.
