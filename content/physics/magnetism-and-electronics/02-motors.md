---
slug: motors
title: Motors
objectives:
- Work out how hard a coil is turned
- Say when the current has to turn around so that it keeps spinning
- Explain why a stuck motor gets hot
concepts:
- electric-motors
exercises:
- key: turn-the-coil
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: each side is pushed with 3 N, 0.1 m from the axle.'
  - One side turns it with 3 × 0.1 = 0.3 N·m, and the other side helps with as much.
  - Together 0.6 N·m. Twice the width would double it.
  parts:
  - kind: number
    ask: How strongly do both together turn it, in N·m?
    right: 0.2
    slips:
    - t: 0.1
      note: That’s one side. The other one helps.
    - t: 0
      note: Up and down, but on different sides of the axle. So both turn it the same way.
    reply: 2 × 2 N × 0.05 m = 0.2 N·m.
  - kind: number
    ask: You send twice the current through it. And now, in N·m?
    right: 0.4
    slips:
    - t: 0.8
      note: The current counts once.
    - t: 0.2
      note: Each side is pushed harder.
    reply: Twice the push on each side.
  prompt: A coil sits between two magnets. One long side is pushed up with 2 N, the other one down with 2 N. Each
    side is 0.05 m from the axle.
  reference_answer: Turning = push × distance from the axle, for both sides. It grows with the current.
  difficulty: 2
- key: turn-the-coil-2
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: each side is pushed with 3 N, 0.1 m from the axle.'
  - One side turns it with 3 × 0.1 = 0.3 N·m, and the other side helps with as much.
  - Together 0.6 N·m. Twice the width would double it.
  parts:
  - kind: number
    ask: You wind twice as many turns. How strongly does it turn, in N·m?
    right: 0.6
    slips:
    - t: 0.3
      note: Each turn gets its own push.
    reply: Twice the wire in the field.
  - kind: number
    ask: Then you also take a magnet that’s 1.5 times as strong. And now, in N·m?
    right: 0.9
    slips:
    - t: 2.1
      note: Times, not plus.
    - t: 0.45
      note: The turns are doubled as well.
    reply: 0.6 × 1.5.
  prompt: A motor should turn harder, at the same current. Now it turns with 0.3 N·m.
  reference_answer: 'Turns, field, current and width: each of them counts once.'
  difficulty: 2
  case_of: turn-the-coil
- key: turn-the-coil-3
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: each side is pushed with 3 N, 0.1 m from the axle.'
  - One side turns it with 3 × 0.1 = 0.3 N·m, and the other side helps with as much.
  - Together 0.6 N·m. Twice the width would double it.
  parts:
  - kind: number
    ask: How strongly does it turn now, in N·m?
    right: 0
    slips:
    - t: 0.2
      note: The push now goes straight through the axle. Try to open a door by pushing on its hinge.
    reply: No distance from the axle to push with.
  - kind: choice
    ask: So why does it go on?
    right:
    - It’s already turning, so it swings through
    wrong:
    - t: The magnet pulls harder at this spot
      note: The push is as strong as before. It only points the wrong way.
    - t: It doesn’t, every motor stops there
      note: Some do, if they start just there.
    reply: Mass in motion keeps going. Real motors have several coils, so that one of them always pushes.
  prompt: The coil has turned a quarter of the way. Now its two sides are straight above and below the axle, and
    they’re pushed up and down as before.
  reference_answer: At this spot, there’s no turning. The swing carries it over.
  difficulty: 2
  case_of: turn-the-coil
- key: once-around
  concept: electric-motors
  kind: check
  dimension: application
  format: order
  items:
  - 'Left side pushed up, right side down: it turns'
  - It stands upright, and the swing carries it over
  - The contacts swap, and the current turns around
  - Again the side on the left is pushed up
  - It’s back where it started, and goes on
  decoys:
  - The magnet flips over to the other side
  replies:
  - piece: The magnet flips over to the other side
    note: It stands still. Only the current in the coil turns around.
  - piece: The contacts swap, and the current turns around
    before: It stands upright, and the swing carries it over
    note: The swap happens just when it’s upright.
  prompt: Follow a simple motor through a full turn. Start with the coil lying flat. One piece doesn’t belong.
  reference_answer: Without the swap, the coil would be pushed back after half a turn.
  difficulty: 2
- key: once-around-2
  concept: electric-motors
  kind: check
  dimension: application
  format: order
  items:
  - Wind the wire into a coil with two ends
  - Scrape the paint off only one half of each end
  - Hang the ends so that the coil can turn
  - Put the magnet below and connect the battery
  - Give it a little push
  decoys:
  - Glue the coil to the magnet
  replies:
  - piece: Glue the coil to the magnet
    note: Then nothing could turn.
  - piece: Hang the ends so that the coil can turn
    before: Scrape the paint off only one half of each end
    note: Once it hangs, you can’t get at the paint anymore.
  prompt: You build a motor from a battery, a magnet and wire. Put the steps in order. One piece doesn’t belong.
  reference_answer: With paint on one half, the current stops for half a turn. So it’s never pushed back.
  difficulty: 2
  case_of: once-around
- key: once-around-3
  concept: electric-motors
  kind: check
  dimension: application
  format: order
  items:
  - A sensor tells where the magnets are
  - The chip picks the coil just ahead of them
  - That coil pulls the magnets closer
  - The magnets arrive, and the chip picks the next coil
  decoys:
  - The magnets arrive, and the chip stops them
  replies:
  - piece: The magnets arrive, and the chip stops them
    note: Then it would be a brake.
  - piece: That coil pulls the magnets closer
    before: The chip picks the coil just ahead of them
    note: First it has to choose one.
  prompt: In a drone’s motor, the magnets turn and the coils stand still. A chip does the switching. One piece doesn’t
    belong.
  reference_answer: The chip always stays one step ahead. No contacts, no sparks, no wear.
  difficulty: 2
  case_of: once-around
- key: the-stuck-motor
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 V, coil 1 Ω. While it runs, it makes 8 V against the battery.'
  - 'Only 10 − 8 = 2 V are left to push: 2 ÷ 1 = 2 A.'
  - 'Stuck, it makes nothing. All 10 V push: 10 A.'
  parts:
  - kind: number
    ask: How many amps flow at full speed?
    right: 2
    slips:
    - t: 24
      note: Only 1 V is left to push.
    - t: 46
      note: The two voltages work against each other.
    reply: 12 − 11 = 1 V, and 1 ÷ 0.5 = 2 A.
  - kind: number
    ask: The drill gets stuck and stands still. How many amps flow now?
    right: 24
    slips:
    - t: 2
      note: Without spinning, it makes no voltage.
    - t: 0
      note: The loop is still closed.
    reply: 'All 12 V push: 12 ÷ 0.5 = 24 A.'
  - kind: choice
    ask: You keep the button pressed. What happens?
    right:
    - The coil gets hot and can burn
    wrong:
    - t: Nothing, a motor at rest takes nothing
      note: That’s when it takes the most.
    - t: The battery gets charged
      note: Only if somebody turns the drill from outside.
    reply: '12 times the current: 144 times the heat.'
  prompt: A drill works on 12 V, and its coil has 0.5 Ω. A coil that spins beside a magnet makes a voltage of its
    own, against the battery. At full speed that’s 11 V.
  reference_answer: Spinning protects the motor. So if it’s stuck, let go of the button.
  difficulty: 2
- key: the-stuck-motor-2
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 V, coil 1 Ω. While it runs, it makes 8 V against the battery.'
  - 'Only 10 − 8 = 2 V are left to push: 2 ÷ 1 = 2 A.'
  - 'Stuck, it makes nothing. All 10 V push: 10 A.'
  parts:
  - kind: number
    ask: How many volts push the current through the coil?
    right: 1
    slips:
    - t: 5
      note: Amps × ohms.
    - t: 0.01
      note: Multiply.
    reply: 0.1 × 10 = 1 V.
  - kind: number
    ask: So how many volts does the spinning coil make itself?
    right: 4
    slips:
    - t: 5
      note: 1 V is left for the current.
    - t: 6
      note: They work against each other.
    reply: 5 − 1 = 4 V.
  prompt: A fan on 5 V draws 0.1 A while it spins. Its coil has 10 Ω.
  reference_answer: 4 V from spinning, 1 V for the current. If you hold it with a finger, 0.5 A flow.
  difficulty: 2
  case_of: the-stuck-motor
- key: the-stuck-motor-3
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 V, coil 1 Ω. While it runs, it makes 8 V against the battery.'
  - 'Only 10 − 8 = 2 V are left to push: 2 ÷ 1 = 2 A.'
  - 'Stuck, it makes nothing. All 10 V push: 10 A.'
  parts:
  - kind: choice
    ask: Which way does the current flow?
    right:
    - Into the battery
    wrong:
    - t: Out of the battery, as always
      note: 420 V push against 400 V. Who wins?
    - t: It doesn’t, the motor is off
      note: The loop is closed, and there are 20 V left over.
    reply: The stronger one wins.
  - kind: choice
    ask: What does the car do?
    right:
    - It slows down
    wrong:
    - t: It gets faster and faster
      note: The energy for the battery has to come from somewhere.
    - t: It rolls as if nothing was there
      note: Then the energy would come from nowhere.
    reply: The energy of its motion goes into the battery.
  prompt: An electric car rolls down a hill. Its battery has 400 V. The wheels turn the motor so fast that it makes
    420 V.
  reference_answer: The same machine is a motor and a generator. It only depends on which voltage is higher.
  difficulty: 2
  case_of: the-stuck-motor
- key: more-or-less-turn
  concept: electric-motors
  kind: check
  dimension: application
  format: sort
  groups:
    Helps:
    - More turns of wire
    - Stronger magnets
    Doesn’t help:
    - A more colorful case
    - Turning the whole motor upside down
  replies:
  - piece: More turns of wire
    note: Each turn gets its own push.
  prompt: You want a motor to turn harder. What helps, and what doesn’t?
  reference_answer: Push = field × current × length. More of each is more turning.
  difficulty: 2
- key: more-or-less-turn-2
  concept: electric-motors
  kind: check
  dimension: application
  format: sort
  groups:
    Bigger:
    - The current
    - The heat in the coil
    Smaller:
    - The voltage that the coil makes itself
    - How often it turns in a second
  replies:
  - piece: The current
    note: 'That’s how a motor copes with a hill: it takes more.'
  prompt: A toy car’s motor slows down on a hill. What gets bigger, and what gets smaller?
  reference_answer: Slower means less voltage against the battery. So more current flows, and it turns harder.
  difficulty: 2
  case_of: more-or-less-turn
- key: more-or-less-turn-3
  concept: electric-motors
  kind: check
  dimension: application
  format: sort
  groups:
    A motor:
    - A mixer in cake dough
    - A drone that climbs
    A generator:
    - A wind wheel in a storm
    - A scooter that brakes and charges its battery
  replies:
  - piece: A scooter that brakes and charges its battery
    note: The same coil as before, only used the other way around.
  prompt: Is this a motor or a generator right now?
  reference_answer: 'Current in and motion out: a motor. Motion in and current out: a generator.'
  difficulty: 2
  case_of: more-or-less-turn
- key: true-for-motors
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a motor makes more energy than it gets, because it’s so strong.”'
  - 'Measure both: watts in from the battery, watts out at the axle.'
  - Out is always less. The rest is heat. The claim breaks.
  parts:
  - kind: choice
    ask: Would it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: The side on the left is pushed up. Half a turn later, that side is on the right. Where is it pushed
        now?
    inOrder:
    - Yes, always
    - Not always
    reply: It would swing back and forth, then stop.
  - kind: choice
    ask: Why?
    right:
    - After half a turn, the same push turns it back
    wrong:
    - t: The battery would be empty at once
      note: It lasts as long as ever.
    - t: The magnet would lose its strength
      note: It doesn’t care what the coil does.
    reply: The push on each side stays the same, but the sides have changed places.
  prompt: '**Claim:** without a swap of the current, the coil would spin forever, only backward.'
  reference_answer: Like a swing that settles at the bottom. Turning the current around at the right moment keeps
    it going.
  difficulty: 2
- key: true-for-motors-2
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a motor makes more energy than it gets, because it’s so strong.”'
  - 'Measure both: watts in from the battery, watts out at the axle.'
  - Out is always less. The rest is heat. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does the spinning coil make?
    inOrder:
    - Yes, always
    - Not always
    reply: A fast coil makes a high voltage against the battery.
  - kind: choice
    ask: When does it draw the most?
    right:
    - At the very moment you switch it on
    wrong:
    - t: When it runs with nothing to do
      note: Then it draws the least.
    - t: Just before you switch it off
      note: Nothing is special there.
    reply: It stands still, so nothing works against the battery.
  prompt: '**Claim:** a motor draws the most current when it spins the fastest.'
  reference_answer: That’s why the lights may blink when a big motor starts.
  difficulty: 2
  case_of: true-for-motors
- key: true-for-motors-3
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a motor makes more energy than it gets, because it’s so strong.”'
  - 'Measure both: watts in from the battery, watts out at the axle.'
  - Out is always less. The rest is heat. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold, for a motor with a fixed magnet?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Inside, there’s a coil that moves beside a magnet.
    inOrder:
    - Yes, always
    - Not always
    reply: It makes a voltage, whoever turns it.
  - kind: choice
    ask: The lamp is on. What do you feel in your hand?
    right:
    - It’s harder to turn
    wrong:
    - t: It’s easier to turn
      note: Then the light would come for free.
    - t: No difference
      note: Somebody has to pay for the light.
    reply: Your muscles pay for the light.
  prompt: '**Claim:** turn a motor by hand, and you can light a lamp with it.'
  reference_answer: Energy never comes for free. Unscrew the lamp, and it turns easily again.
  difficulty: 2
  case_of: true-for-motors
- key: motor-code
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  code:
  - battery, own = 24, 20
  - ohms = 2
  - amps = battery / ohms
  - print(amps)
  solved:
  - 'A smaller one: 6 V in, 4 V made by spinning, 2 Ω.'
  - (6 − 4) ÷ 2 = 1 A.
  - Forget the 4 V, and you get 3 A. That’s the current of a stuck motor.
  parts:
  - kind: number
    ask: What does it print?
    right: 12
    slips:
    - t: 2
      note: That’s the real current while it spins. What does line 3 leave out?
    reply: 24 / 2 = 12.
  - kind: choice
    ask: When would that number be right?
    right:
    - When it’s stuck
    wrong:
    - t: When it spins twice as fast
      note: Then it would make more than the battery gives.
    - t: Never
      note: There is a moment when it makes no voltage.
    reply: Then nothing works against the battery.
  prompt: A motor with 2 Ω runs on 24 V. While it spins, it makes 20 V itself. Read the code before you run it.
  reference_answer: 'While it spins: (24 − 20) ÷ 2 = 2 A.'
  difficulty: 2
- key: motor-code-2
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  code:
  - volts, amps, ohms = 48, 2, 4.8
  - power_in = volts * amps
  - heat = amps * amps * ohms
  - print(round(100 * (power_in - heat) / power_in))
  solved:
  - 'A smaller one: 6 V in, 4 V made by spinning, 2 Ω.'
  - (6 − 4) ÷ 2 = 1 A.
  - Forget the 4 V, and you get 3 A. That’s the current of a stuck motor.
  parts:
  - kind: number
    ask: What does it print?
    right: 80
    slips:
    - t: 20
      note: That’s the heat.
    - t: 96
      note: That’s what goes in, in watts.
    reply: 96 W go in, 2 × 2 × 4.8 = 19.2 W are heat. 76.8 ÷ 96 = 0.8.
  - kind: choice
    ask: You make the motor work harder, so it draws more current. What happens to the percent?
    right:
    - They go down
    wrong:
    - t: They go up
      note: The heat counts the current twice.
    - t: They stay
      note: Heat grows faster than the rest.
    reply: 'Twice the current: 4 times the heat, but only twice the power in.'
  prompt: How much of the power becomes motion? Read the code before you run it.
  reference_answer: 80% of it turns the axle. The code is right.
  difficulty: 2
  case_of: motor-code
- key: motor-code-3
  concept: electric-motors
  kind: check
  dimension: application
  format: steps
  code:
  - current, log = 1, []
  - 'for half_turn in range(4):'
  - '    log.append(current)'
  - '    current = -current'
  - print(log)
  solved:
  - 'A smaller one: 6 V in, 4 V made by spinning, 2 Ω.'
  - (6 − 4) ÷ 2 = 1 A.
  - Forget the 4 V, and you get 3 A. That’s the current of a stuck motor.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[1, -1, 1, -1]'
    wrong:
    - t: '[1, 1, 1, 1]'
      note: Look at the minus in line 4.
    - t: '[-1, 1, -1, 1]'
      note: It writes down the current first, then turns it around.
    reply: It starts with 1 and flips after each step.
  - kind: number
    ask: The motor makes 50 full turns in a second. How many flips is that in a second?
    right: 100
    slips:
    - t: 50
      note: Twice in each turn.
    - t: 25
      note: More flips than turns.
    reply: 2 × 50.
  prompt: A chip turns the current around every half turn. Read the code before you run it.
  reference_answer: Two flips for each turn.
  difficulty: 2
  case_of: motor-code
- key: motor-recall-1
  concept: electric-motors
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A coil lies between two magnets. Its left side is pushed up, its right side down.
  reference_answer: The sides have changed places, so their pushes have to change as well.
  difficulty: 1
  text: Both pushes turn it {{the same way}}. After half a turn, the current must {{turn around}}, or the coil would
    swing {{back}}.
  decoys:
  - against each other
  - get stronger
  - faster
- key: motor-recall-2
  concept: electric-motors
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A motor on 9 V makes 6 V itself while it spins. Its coil has 1.5 Ω. Which current flows, in A?
  reference_answer: (9 − 6) ÷ 1.5 = 2.
  difficulty: 1
  answer: 2
  tolerance: 0
  unit: A
- key: motor-recall-3
  concept: electric-motors
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A blender gets stuck on ice. The button is still pressed.
  reference_answer: Spinning holds the current down. At rest, nothing does.
  difficulty: 1
  text: It makes {{no}} voltage of its own now. So {{a lot of}} current flows, and the coil gets {{hot}}.
  decoys:
  - a high
  - hardly any
  - stronger
- key: motor-apply-1
  concept: electric-motors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A coil has 20 turns. In each turn, both sides are pushed with 0.1 N, each 0.03 m from the axle. How strongly
    does it turn in all, in N·m?
  reference_answer: 20 × 2 × 0.1 × 0.03 = 0.12.
  difficulty: 2
  answer: 0.12
  tolerance: 0
  unit: N·m
- key: motor-apply-2
  concept: electric-motors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A pump draws 5 A at 12 V. Its coil has 0.48 Ω. How many watts are left to pump with?
  reference_answer: 60 W in, 5 × 5 × 0.48 = 12 W of heat.
  difficulty: 3
  answer: 48
  tolerance: 0
  unit: W
- key: motor-distinguish-1
  concept: electric-motors
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A fan doesn’t spin. Is it stuck, or is its wire broken?
  reference_answer: 'Stuck: the loop is closed, and nothing holds the current down. Broken: no loop.'
  difficulty: 3
  groups:
    It’s stuck:
    - It draws far more current than usual
    - It gets hot and hums
    Its wire is broken:
    - It draws no current at all
    - It stays cold
  replies:
  - piece: It draws no current at all
    note: A stuck motor would draw the most of all.
- key: motor-transfer-1
  concept: electric-motors
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A child on a swing gets a push from behind each time it comes back. You push at the wrong moment, when
    it’s halfway toward you. What’s that like in a motor?
  reference_answer: It’s all about the moment. A push against the motion slows it down, for a swing and for a coil.
  difficulty: 3
  options:
  - text: The current turns around too late
    correct: true
  - text: The magnet is too strong
    note: A strong push at the right moment is fine.
  - text: The coil has too few turns
    note: Then each push is weak, but it comes at the right time.
- key: motor-transfer-2
  concept: electric-motors
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: You open a door with 10 N at the handle, 0.8 m from the hinge. A friend pushes only 0.2 m from the hinge.
    How hard must your friend push, in N?
  reference_answer: 10 × 0.8 = 8, and 8 ÷ 0.2 = 40. Distance from the axle counts as much as force.
  difficulty: 3
  answer: 40
  tolerance: 0
  unit: N
- key: motor-connect-1
  concept: electric-motors
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A motor on 36 V makes 30 V itself and has 0.5 Ω. It draws 12 A. The code prints 132. Fix the wrong line.
  reference_answer: 36 − 30 = 6 V, and 6 ÷ 0.5 = 12 A.
  difficulty: 3
  code: true
  lines:
  - battery = 36
  - own = 30
  - left = battery + own
  - print(left / 0.5)
  wrong: 2
  fix: left = battery - own
  decoys:
  - left = battery
  - left = own - battery
  replies:
  - piece: left = battery
    note: 'Then it’s the current of a stuck motor: 72 A.'
  - piece: left = own - battery
    note: 'That’s −6: the battery would be charged.'
---

## Round and round {#turn}
<!-- locator: Idea 1 -->
<!-- concept: electric-motors -->
<!-- short -->

A wire beside a magnet jumps aside. Bend it into a coil, and you get a machine that drives drills, drones and cars. But two things about it are strange.

<!-- figure: 1 -->

### The trick after half a turn

<!-- figure: 2 -->

<!-- task: turn-the-coil -->

<!-- task: once-around -->

## Why it takes more when it is slow {#slow}
<!-- locator: Idea 2 -->
<!-- concept: electric-motors -->
<!-- short -->

### Slow it down

<!-- figure: 3 -->

### What held it back?

<!-- figure: 4 -->

<!-- task: the-stuck-motor -->

<!-- task: more-or-less-turn -->

<!-- task: true-for-motors -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: electric-motors -->
<!-- short -->

<!-- task: motor-code -->

### Tell a friend
In a motor, one side of the coil goes up and the other one down. Every half turn, the current turns around, so it keeps going. And the faster it spins, the more voltage it makes against the battery.

Next puzzle: a motor makes a voltage without any battery. Where does that come from?

## From push to turn {#full-torque}
<!-- locator: Full text -->

How strongly something turns depends on the push and on how far from the axle it acts: **turning = force × distance from the axle**, in newton meters, N·m. Both sides of the coil turn it the same way, one up on the left, one down on the right.

When the coil stands upright, both pushes point away from the axle, and nothing turns. The swing carries it over this spot. Real motors have three coils or more, so that at least one of them always has a good grip.

## Where the energy goes {#full-energy}
<!-- locator: Full text -->

Volts × amps go in. Some of it becomes heat in the coil: amps × amps × ohms. The rest turns the axle. And that rest is just the voltage that the coil makes itself, times the amps.

So a motor that runs fast with little current wastes little. A motor that crawls up a hill with much current gets hot. That’s why electric scooters have a chip that limits the current.

## Three motors in your phone’s world {#full-kinds}
<!-- locator: Full text -->

**The buzz.** Many phones have a small weight that a coil pushes back and forth, about 200 times in a second. No turning at all: it’s more like a loudspeaker.

**The drone.** Its magnets sit on the outside and spin, the coils stand still inside. A chip switches them, thousands of times in a second.

**The car.** A big motor for driving, and the same one as a generator for braking. Going downhill, it fills the battery.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Torque on a Current Loop: Motors and Meters](https://openstax.org/books/college-physics-2e/pages/22-8-torque-on-a-current-loop-motors-and-meters) in College Physics 2e by OpenStax, a free textbook.
