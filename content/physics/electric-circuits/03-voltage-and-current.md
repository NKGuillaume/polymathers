---
slug: voltage-and-current
title: Voltage and current
objectives:
- Find the current from charge and time, and the energy from charge and voltage
- Work out how much power a charger delivers
- Say what a lamp uses up, and what it doesn’t
concepts:
- voltage-and-current
exercises:
- key: charge-in-a-second
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 C go through a wire in 4 s.'
  - 'Shared out: 12 ÷ 4 = 3 C in each second. That’s 3 A.'
  - 'Turn it around: at 3 A, 30 C need 30 ÷ 3 = 10 s.'
  parts:
  - kind: number
    ask: How big is the current, in A?
    right: 2
    slips:
    - t: 120
      note: That’s for each minute. An ampere is for each second.
    - t: 3000
      note: 'Divide: how much in each single second?'
    reply: 5 minutes are 300 s, and 600 ÷ 300 = 2 A.
  - kind: number
    ask: At that current, how many minutes does it take for 7200 C?
    right: 60
    slips:
    - t: 3600
      note: That’s in seconds.
    - t: 14400
      note: Divide the charge by the current.
    reply: 7200 ÷ 2 = 3600 s = 60 min.
  prompt: Through your charging cable, 600 C of charge flow in 5 minutes.
  reference_answer: 2 C in each second. 7200 C need 3600 s, and that’s an hour.
  difficulty: 2
- key: charge-in-a-second-2
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 C go through a wire in 4 s.'
  - 'Shared out: 12 ÷ 4 = 3 C in each second. That’s 3 A.'
  - 'Turn it around: at 3 A, 30 C need 30 ÷ 3 = 10 s.'
  parts:
  - kind: number
    ask: How big is the current, in A?
    right: 30000
    slips:
    - t: 0.0075
      note: 'Divide: 15 C in a tiny bit of time.'
    - t: 3000
      note: 0.0005 goes into 15 a lot more often.
    reply: 15 ÷ 0.0005 = 30,000 A.
  - kind: choice
    ask: The same 15 C go through a phone cable at 2 A. What’s different?
    right:
    - It takes 7.5 s
    wrong:
    - t: Each electron is weaker
      note: An electron is an electron.
    - t: Less charge gets there
      note: It’s 15 C in both.
    reply: 15 ÷ 2. Same charge, only slower.
  prompt: A lightning bolt moves 15 C in 0.0005 s.
  reference_answer: Current is how fast charge comes, not how much there is.
  difficulty: 2
  case_of: charge-in-a-second
- key: charge-in-a-second-3
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 C go through a wire in 4 s.'
  - 'Shared out: 12 ÷ 4 = 3 C in each second. That’s 3 A.'
  - 'Turn it around: at 3 A, 30 C need 30 ÷ 3 = 10 s.'
  parts:
  - kind: number
    ask: How many hours does it last?
    right: 10
    slips:
    - t: 36000
      note: That’s in seconds.
    - t: 3.6
      note: 360 ÷ 0.01, and then from seconds to hours.
    reply: 360 ÷ 0.01 = 36,000 s = 10 h.
  prompt: A fitness band draws 0.01 A. Its battery can move 360 C before it’s empty.
  reference_answer: 36,000 s, and 3600 s are an hour.
  difficulty: 2
  case_of: charge-in-a-second
- key: what-a-volt-gives
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 C go through a lamp at 10 V.'
  - Each of them drops off 10 J, so together 30 J.
  - 'If 3 C come in each second, that’s 30 J in each second: 30 W.'
  parts:
  - kind: number
    ask: How many joules come in each second? That’s the power, in W.
    right: 10
    slips:
    - t: 2.5
      note: Each of the 2 C brings 5 J.
    - t: 7
      note: Times, not plus.
    reply: '2 × 5 = 10 J in each second: 10 W.'
  - kind: number
    ask: A fast charger works at 9 V, with the same 2 A. What’s its power, in W?
    right: 18
    slips:
    - t: 10
      note: That’s at 5 V.
    - t: 11
      note: Each of the 2 C brings 9 J.
    reply: 2 × 9 = 18 W.
  prompt: Your charger works at 5 V. So each coulomb of charge brings 5 J. 2 C come in each second.
  reference_answer: Power = volts × amps. 10 W, and 18 W at 9 V.
  difficulty: 2
- key: what-a-volt-gives-2
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 C go through a lamp at 10 V.'
  - Each of them drops off 10 J, so together 30 J.
  - 'If 3 C come in each second, that’s 30 J in each second: 30 W.'
  parts:
  - kind: number
    ask: Which current flows, in A?
    right: 10
    slips:
    - t: 144000
      note: Each coulomb brings 120 J. How many do you need for 1200 J?
    - t: 0.1
      note: Upside down.
    reply: 1200 ÷ 120 = 10 A.
  - kind: number
    ask: In many countries the plug gives 240 V. Which current does a 1200 W kettle take there, in A?
    right: 5
    slips:
    - t: 20
      note: Each coulomb brings twice as much, so you need fewer.
    reply: 1200 ÷ 240 = 5 A.
  prompt: The plug in the wall gives 120 V. A kettle takes 1200 W.
  reference_answer: Twice the voltage, half the current, the same power.
  difficulty: 2
  case_of: what-a-volt-gives
- key: what-a-volt-gives-3
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 C go through a lamp at 10 V.'
  - Each of them drops off 10 J, so together 30 J.
  - 'If 3 C come in each second, that’s 30 J in each second: 30 W.'
  parts:
  - kind: number
    ask: How much energy was that, in J?
    right: 0.01
    slips:
    - t: 10000
      note: That would be for a whole coulomb.
    - t: 10000000000
      note: Multiply, don’t divide.
    reply: 10,000 × 0.000001 = 0.01 J.
  - kind: choice
    ask: Why does it hurt but not harm you?
    right:
    - Far too little charge came along
    wrong:
    - t: 10,000 V is less than in a plug
      note: It’s about 80 times as much.
    - t: The air takes most of the volts away
      note: You got the zap. It was just a tiny bit of charge.
    reply: Volts say how much each coulomb brings. Here it was a millionth of one.
  prompt: 'A door handle zaps you: 10,000 V. But only 0.000001 C jumped.'
  reference_answer: Energy = volts × charge. High voltage with almost no charge is almost no energy.
  difficulty: 2
  case_of: what-a-volt-gives
- key: volts-or-amps
  concept: voltage-and-current
  kind: check
  dimension: application
  format: sort
  groups:
    Voltage:
    - How much energy each bit of charge brings
    - It is there even if nothing is plugged in
    Current:
    - How much charge comes by in a second
    - It stops when you open the switch
  replies:
  - piece: It is there even if nothing is plugged in
    note: The plug in the wall is ready all day long.
  prompt: Each sentence is about a circuit. Which of the two does it mean?
  reference_answer: Voltage is the push, and it’s there without any flow. Current is the flow.
  difficulty: 2
- key: volts-or-amps-2
  concept: voltage-and-current
  kind: check
  dimension: application
  format: sort
  groups:
    Like voltage:
    - How high up the tank is
    - The pressure on a closed tap
    Like current:
    - Liters that run out in a minute
    - Water going around a little wheel
  replies:
  - piece: The pressure on a closed tap
    note: Nothing flows, and still it pushes.
  prompt: Compare electricity with water in a hose. What belongs to which?
  reference_answer: Height gives pressure, and that’s there with a closed tap. Flow only comes when it’s open.
  difficulty: 2
  case_of: volts-or-amps
- key: volts-or-amps-3
  concept: voltage-and-current
  kind: check
  dimension: application
  format: sort
  groups:
    The voltage:
    - A second battery goes behind the first one
    - A 9 V charger instead of 5 V
    Only the current:
    - A brighter lamp on the same battery
    - More people turn on lights in the same house
  replies:
  - piece: A brighter lamp on the same battery
    note: The battery is the same, so its voltage is, too.
  prompt: You change one thing. What goes up?
  reference_answer: The source sets the voltage. What you plug in decides how much flows.
  difficulty: 2
  case_of: volts-or-amps
- key: flip-the-switch
  concept: voltage-and-current
  kind: check
  dimension: application
  format: order
  items:
  - The switch closes the loop
  - The field gets all along the wire
  - Electrons start to drift everywhere at once
  - In the thin wire of the lamp they bump into atoms
  - The wire gets hot and glows
  decoys:
  - The lamp uses up the electrons
  replies:
  - piece: The lamp uses up the electrons
    note: As many come out as went in. What they leave behind is energy.
  - piece: Electrons start to drift everywhere at once
    before: The field gets all along the wire
    note: They need a push first.
  prompt: You flip a switch, and a lamp goes on. Build the chain. One piece doesn’t belong.
  reference_answer: The loop must be closed, then all electrons move together, like a bicycle chain.
  difficulty: 2
- key: flip-the-switch-2
  concept: voltage-and-current
  kind: check
  dimension: application
  format: order
  items:
  - Water falls and turns a wheel
  - A generator pushes charge through the lines
  - The charger makes 5 V out of it
  - Charge brings energy into the battery
  - The phone runs without a cable
  decoys:
  - The battery fills up with new electrons
  replies:
  - piece: The battery fills up with new electrons
    note: As many leave as come in. The battery stores energy, not electrons.
  - piece: The charger makes 5 V out of it
    before: A generator pushes charge through the lines
    note: The charger sits at your end of the line.
  prompt: How does energy get from a dam to your phone? Put it in order. One piece doesn’t belong.
  reference_answer: At each step the energy only changes its form.
  difficulty: 2
  case_of: flip-the-switch
- key: flip-the-switch-3
  concept: voltage-and-current
  kind: check
  dimension: application
  format: order
  items:
  - One nerve in your body
  - A small round battery
  - A USB charger
  - The plug in the wall
  - A door handle that zaps you
  decoys: []
  replies:
  - piece: A door handle that zaps you
    before: The plug in the wall
    note: It has thousands of volts. It’s only harmless because there’s so little charge.
  - piece: A USB charger
    before: A small round battery
    note: 1.5 V and 5 V.
  prompt: Put these voltages in order, the lowest first.
  reference_answer: About 0.1 V, 1.5 V, 5 V, 120 or 240 V, and some thousands of volts.
  difficulty: 2
  case_of: flip-the-switch
- key: true-for-current
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “electrons fly through the wire almost as fast as light.”'
  - 'Work it out for a phone cable: there are so many of them that a slow drift is enough.'
  - They creep along at less than 1 mm in a second. Only the push is fast. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Where would the missing charge be?
    inOrder:
    - Yes, always
    - Not always
    reply: In and out are equal.
  - kind: choice
    ask: What shows that?
    right:
    - Two meters, before and after, read the same
    wrong:
    - t: The lamp gets hot, so something is used up
      note: Yes, energy is. But the meters count charge.
    - t: An old lamp is darker than a new one
      note: That’s about the lamp. Look at what goes in and out.
    reply: If charge stayed in the lamp, it would pile up there.
  prompt: '**Claim:** a lamp uses up some of the current, so less comes out than went in.'
  reference_answer: The lamp takes energy out of the charge, not the charge itself.
  difficulty: 2
- key: true-for-current-2
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “electrons fly through the wire almost as fast as light.”'
  - 'Work it out for a phone cable: there are so many of them that a slow drift is enough.'
  - They creep along at less than 1 mm in a second. Only the push is fast. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Each electron that leaves on one side comes back on the other.
    inOrder:
    - Yes, always
    - Not always
    reply: It has as many as before.
  - kind: choice
    ask: What’s gone, then?
    right:
    - The energy to push them around
    wrong:
    - t: The metal inside the battery
      note: It’s all still in there, only joined differently.
    - t: The plus on one of the sides
      note: A bit of voltage is even left.
    reply: 'Charging means: push them back to where they have energy again.'
  prompt: '**Claim:** a phone battery that’s empty has no electrons left.'
  reference_answer: 'An empty battery is like a tank down on the ground: the water is there, but it doesn’t run
    anymore.'
  difficulty: 2
  case_of: true-for-current
- key: true-for-current-3
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “electrons fly through the wire almost as fast as light.”'
  - 'Work it out for a phone cable: there are so many of them that a slow drift is enough.'
  - They creep along at less than 1 mm in a second. Only the push is fast. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Is there any place where charge could go in and not come out?
    inOrder:
    - Yes, always
    - Not always
    reply: What gets in at one place comes out at the next.
  - kind: choice
    ask: Why can a bird sit on a power line?
    right:
    - Its feet are at nearly the same voltage
    wrong:
    - t: Its feet are made of a material like glass
      note: They aren’t. A bird between two lines is in danger.
    - t: The current in the line is too small for a bird
      note: It’s hundreds of amps.
    reply: Without a difference, nothing pushes charge through the bird.
  prompt: '**Claim:** in one single loop, the current is equally big everywhere.'
  reference_answer: No gaps, no piles. And without a voltage between two points, nothing flows from one to the other.
  difficulty: 2
  case_of: true-for-current
- key: power-code
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  code:
  - volts = 5
  - amps = 2
  - minutes = 10
  - print(volts * amps * minutes)
  solved:
  - 'A smaller one: 4 V and 3 A. In one second, 3 C each bring 4 J: 12 J.'
  - In 10 s it’s 120 J.
  - So energy = volts × amps × seconds. Minutes have to become seconds first.
  parts:
  - kind: number
    ask: What does it print?
    right: 100
    slips:
    - t: 6000
      note: That’s what it should be. Look at the minutes.
    - t: 10
      note: That’s the power. One more number follows.
    reply: 5 × 2 × 10 = 100.
  - kind: choice
    ask: What’s missing?
    right:
    - × 60, for the seconds
    wrong:
    - t: ÷ 60, because minutes are smaller
      note: Minutes are longer than seconds.
    - t: Nothing, it’s in joules now
      note: It’s in watts × minutes.
    reply: 10 minutes are 600 s, so it’s 6000 J.
  prompt: A charger gives 5 V and 2 A for 10 minutes. How much energy is that? Read the code before you run it.
  reference_answer: 5 × 2 × 600 = 6000 J.
  difficulty: 2
- key: power-code-2
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  code:
  - watts = 60
  - volts = 20
  - print(watts / volts)
  solved:
  - 'A smaller one: 4 V and 3 A. In one second, 3 C each bring 4 J: 12 J.'
  - In 10 s it’s 120 J.
  - So energy = volts × amps × seconds. Minutes have to become seconds first.
  parts:
  - kind: number
    ask: What does it print?
    right: 3
    slips:
    - t: 1200
      note: Divide, as in line 3.
    - t: 40
      note: That’s minus. Look at line 3.
    reply: 60 / 20 = 3.
  - kind: choice
    ask: What’s the unit of that number?
    right:
    - Amperes
    wrong:
    - t: Joules
      note: Watts ÷ volts is (J/s) ÷ (J/C).
    - t: Seconds
      note: No time is left over. What is C/s?
    reply: (J/s) ÷ (J/C) = C/s, and that’s an ampere.
  prompt: A 60 W laptop charger works at 20 V. Read the code before you run it.
  reference_answer: 60 W at 20 V is 3 A. The code is right.
  difficulty: 2
  case_of: power-code
- key: power-code-3
  concept: voltage-and-current
  kind: check
  dimension: application
  format: steps
  code:
  - 'energy = 36_000      # J'
  - slow = energy / (5 * 2)
  - fast = energy / (10 * 2)
  - print(slow / fast)
  solved:
  - 'A smaller one: 4 V and 3 A. In one second, 3 C each bring 4 J: 12 J.'
  - In 10 s it’s 120 J.
  - So energy = volts × amps × seconds. Minutes have to become seconds first.
  parts:
  - kind: number
    ask: What does it print?
    right: 2
    slips:
    - t: 0.5
      note: The slow one’s time is on top.
    - t: 20
      note: That’s the power of one of them.
    reply: 'Times 3600 and 1800: one needs twice as long.'
  - kind: choice
    ask: What does the code leave out?
    right:
    - Some of the energy becomes heat
    wrong:
    - t: The phone has more than one wire
      note: That doesn’t change the energy.
    - t: Volts are not equal to amps
      note: It never says they are.
    reply: And near the end, each phone slows the charging down.
  prompt: Two chargers fill the same phone. Read the code before you run it.
  reference_answer: Half the power, twice the time.
  difficulty: 2
  case_of: power-code
- key: current-recall-1
  concept: voltage-and-current
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A lamp on a 12 V battery draws 2 A. Somebody asks what those numbers say.
  reference_answer: 'Volts: joules for each coulomb. Amps: coulombs in each second. Multiplied: joules in each second.'
  difficulty: 1
  text: Each coulomb brings {{12 joules}}, and {{2 coulombs}} come by in each second. So the lamp takes {{24 watts}}.
  decoys:
  - 2 joules
  - 12 coulombs
  - 6 watts
- key: current-recall-2
  concept: voltage-and-current
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: 90 C go through a toy car’s motor in 30 s. How big is the current, in A?
  reference_answer: 90 ÷ 30 = 3.
  difficulty: 1
  answer: 3
  tolerance: 0
  unit: A
- key: current-recall-3
  concept: voltage-and-current
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A toaster sits in the kitchen, plugged in but switched off.
  reference_answer: The push is there all day. Without a closed loop, nothing flows.
  difficulty: 1
  text: At the plug there’s a {{voltage}}, but no {{current}}. So the toaster takes no {{power}}.
  decoys:
  - weight
  - charge
- key: current-apply-1
  concept: voltage-and-current
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A power bank gives 9 V at 3 A. How many watts is that?
  reference_answer: 9 × 3 = 27.
  difficulty: 2
  answer: 27
  tolerance: 0
  unit: W
- key: current-apply-2
  concept: voltage-and-current
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A heater takes 1800 W from a plug with 120 V. The fuse blows at more than 15 A. How many amps does the
    heater draw?
  reference_answer: 1800 ÷ 120 = 15. Right at the limit.
  difficulty: 2
  answer: 15
  tolerance: 0
  unit: A
- key: current-distinguish-1
  concept: voltage-and-current
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What stays as it is when charge goes through a lamp, and what gets less?
  reference_answer: The charge goes on, its energy stays in the lamp.
  difficulty: 3
  groups:
    Stays:
    - The number of electrons in each second
    - The current
    Gets less:
    - The energy that each coulomb carries
    - What the battery can still give
  replies:
  - piece: The current
    note: What goes in comes out.
- key: current-transfer-1
  concept: voltage-and-current
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A ski lift carries 500 people an hour up 200 m. Say people are charge. What’s the voltage?
  reference_answer: Height is the energy that each one gets. How many in an hour is the current.
  difficulty: 3
  options:
  - text: The 200 m
    correct: true
  - text: The 500 people in an hour
    note: That’s how many come by in a given time.
  - text: The ski lift’s engine
    note: The engine is the battery.
- key: current-transfer-2
  concept: voltage-and-current
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A bakery truck brings 400 loaves on each trip, at 3 trips a day. How many loaves come each day? (Trips
    are like amps, loaves for each trip like volts.)
  reference_answer: 400 × 3. That’s the same sum as volts × amps.
  difficulty: 2
  answer: 1200
  tolerance: 0
- key: current-connect-1
  concept: voltage-and-current
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A phone charges at 5 V and 2 A for an hour. That’s 36,000 J. The code prints 600. Fix the wrong line.
  reference_answer: 10 W × 3600 s = 36,000 J.
  difficulty: 3
  code: true
  lines:
  - watts = 5 * 2
  - minutes = 60
  - seconds = minutes
  - print(watts * seconds)
  wrong: 2
  fix: seconds = minutes * 60
  decoys:
  - seconds = minutes / 60
  - seconds = minutes + 60
  replies:
  - piece: seconds = minutes / 60
    note: That’s hours, and it makes 10.
  - piece: seconds = minutes + 60
    note: 120 s are only 2 minutes.
---

## What does the lamp take? {#loop}
<!-- locator: Idea 1 -->
<!-- concept: voltage-and-current -->
<!-- short -->

A battery pushes charge around in a loop. Two numbers tell you all about it, and most people mix them up.

<!-- figure: 1 -->

### Trucks and their load

<!-- figure: 2 -->

<!-- task: charge-in-a-second -->

<!-- task: volts-or-amps -->

## Both together are the power {#power}
<!-- locator: Idea 2 -->
<!-- concept: voltage-and-current -->
<!-- short -->

### More through the same cable

<!-- figure: 3 -->

<!-- task: what-a-volt-gives -->

### High voltage, harmless?

<!-- figure: 4 -->

<!-- task: true-for-current -->

<!-- task: flip-the-switch -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: voltage-and-current -->
<!-- short -->

<!-- task: power-code -->

### Tell a friend
Current counts the trucks, voltage is the load on each. Multiplied, you get what arrives in each second. Behind the lamp the trucks drive on, but empty.

Next puzzle: a long, thin charging cable gets warm, and your phone charges slowly. What in the wire holds the charge back?

## The two numbers {#full-numbers}
<!-- locator: Full text -->

**Current** is charge in each second. 1 coulomb in a second is 1 ampere, 1 A. In your charging cable it’s around 2 or 3 A.

**Voltage** is the energy for each bit of charge, between two points. 1 joule for each coulomb is 1 volt, 1 V. A voltage is always between two points: from one side of the battery to the other.

**Power** is energy in each second: **power = voltage × current**. 5 V × 2 A = 10 W. And energy is power × time, in seconds.

## The current is not used up {#full-loop}
<!-- locator: Full text -->

Charge goes around in a loop, as in a bicycle chain. If you push at one point, all links move at once. None gets lost on the way. In a lamp, it gives its energy away. In the battery, it gets new energy.

If the loop is open somewhere, the chain stops, everywhere at once. But the voltage is still there. It waits at the gap.

## How slow electrons are {#full-slow}
<!-- locator: Full text -->

In a copper wire there are so many free electrons that a slow drift is enough for a big current. In a thin charging cable at 2 A, they move less than 1 mm in a second. From the charger to the phone, one single electron would need about 20 minutes.

It doesn’t matter, because the electrons in the phone start at the same moment as those in the charger.

By the way: people decided that current flows from plus to minus, long before anybody knew electrons. They really go the other way. For all sums in this unit it makes no difference.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Current](https://openstax.org/books/college-physics-2e/pages/20-1-current) and [Electric Power and Energy](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) in College Physics 2e by OpenStax, a free textbook.
