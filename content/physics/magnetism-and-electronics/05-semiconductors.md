---
slug: semiconductors
title: Semiconductors
objectives:
- Say how a few foreign atoms turn silicon into something useful
- Predict which way a diode lets current through, and how many volts it keeps
- Tell a semiconductor from a metal by warming it up
concepts:
- semiconductors
exercises:
- key: one-in-a-million
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1,000,000 silicon atoms, and 1 in 100,000 is swapped.'
  - 'That’s 10 swapped atoms. Each has one electron left over: 10 free ones.'
  - Pure silicon has practically none at that size. So nearly all the flow comes from the 10.
  parts:
  - kind: number
    ask: How many phosphorus atoms are in the cube?
    right: 50
    slips:
    - t: 50000000
      note: 1 in a million of them.
    - t: 200
      note: Not the electrons, the atoms.
    reply: 50,000,000 ÷ 1,000,000.
  - kind: number
    ask: How many free electrons do they bring?
    right: 50
    slips:
    - t: 250
      note: 4 of the 5 are busy. How many are left over?
    - t: 200
      note: Those 4 are the busy ones.
    reply: One left over for each.
  - kind: choice
    ask: Pure silicon frees about 1 electron for each trillion atoms. What does the swap do?
    right:
    - It lets a million times more charge flow
    wrong:
    - t: Almost nothing, it’s only 1 in a million
      note: 1 in a million against 1 in a trillion.
    - t: It turns silicon into a metal
      note: A metal has one free electron for each atom.
    reply: A trillion is a million millions.
  prompt: A tiny cube in a chip has 50,000,000 silicon atoms. Each has 4 outer electrons, all busy holding on to
    neighbors. 1 in a million is swapped for phosphorus, which has 5.
  reference_answer: A pinch of phosphorus decides nearly everything about how well silicon conducts.
  difficulty: 2
- key: one-in-a-million-2
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1,000,000 silicon atoms, and 1 in 100,000 is swapped.'
  - 'That’s 10 swapped atoms. Each has one electron left over: 10 free ones.'
  - Pure silicon has practically none at that size. So nearly all the flow comes from the 10.
  parts:
  - kind: number
    ask: How many places stay empty?
    right: 20
    slips:
    - t: 60
      note: One is missing for each boron atom, not three.
    reply: 20 boron atoms, one missing electron each.
  - kind: choice
    ask: An electron from next door jumps into an empty place. What happens to the empty place?
    right:
    - It’s next door now
    wrong:
    - t: It’s gone for good
      note: The neighbor is missing one now.
    - t: There are two of them now
      note: One filled, one new.
    reply: The empty place wanders, like a free seat in a row where everybody moves up.
  prompt: This time, 1 in a million silicon atoms is swapped for boron. Boron has only 3 outer electrons. The cube
    has 20,000,000 atoms.
  reference_answer: An empty place, a hole, moves like a charge with a plus.
  difficulty: 2
  case_of: one-in-a-million
- key: one-in-a-million-3
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1,000,000 silicon atoms, and 1 in 100,000 is swapped.'
  - 'That’s 10 swapped atoms. Each has one electron left over: 10 free ones.'
  - Pure silicon has practically none at that size. So nearly all the flow comes from the 10.
  parts:
  - kind: choice
    ask: Which charge does the piece with phosphorus have, as a whole?
    right:
    - 0, it’s neutral
    wrong:
    - t: A minus, it has free electrons
      note: Each phosphorus atom also has one more plus in its middle.
    - t: A plus, phosphorus gives away electrons
      note: They stay in the piece.
    reply: Atoms are neutral when they’re put in.
  - kind: choice
    ask: So what does “n” for negative mean in “n-type”?
    right:
    - The charge that can move is negative
    wrong:
    - t: The whole piece is negative
      note: It’s neutral.
    - t: It works only at the minus pole
      note: It works anywhere.
    reply: In p-type, holes move, and they act like a plus.
  prompt: One piece has phosphorus in it, so it has free electrons. Another one has boron in it, so it has holes.
  reference_answer: n and p say who’s on the move. The piece itself stays neutral.
  difficulty: 2
  case_of: one-in-a-million
- key: one-way-street
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 V, a diode that keeps 0.7 V, and 100 Ω.'
  - 'The right way around: 3 − 0.7 = 2.3 V are left, and 2.3 ÷ 100 = 0.023 A.'
  - The wrong way around, it’s 0 A, and all 3 V wait at the diode.
  parts:
  - kind: number
    ask: How many amps flow?
    right: 0.01
    slips:
    - t: 0.0108
      note: The diode keeps some of the volts.
    - t: 8.3
      note: Divide the volts by the ohms.
    reply: 8.3 V ÷ 830 Ω = 0.01 A.
  - kind: number
    ask: You turn the battery around. How many amps flow now?
    right: 0
    slips:
    - t: -0.01
      note: A diode is a one-way street.
    reply: Nothing gets through this way.
  prompt: A battery with 9 V, a diode and a resistor of 830 Ω sit in one loop. The diode sits the right way around.
    It keeps 0.7 V for itself.
  reference_answer: 'Forward: 0.7 V lost, and the rest flows. Backward: nothing.'
  difficulty: 2
- key: one-way-street-2
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 V, a diode that keeps 0.7 V, and 100 Ω.'
  - 'The right way around: 3 − 0.7 = 2.3 V are left, and 2.3 ÷ 100 = 0.023 A.'
  - The wrong way around, it’s 0 A, and all 3 V wait at the diode.
  parts:
  - kind: choice
    ask: You connect the battery. What do you see?
    right:
    - One lamp is on
    wrong:
    - t: Both lamps are on
      note: One of the diodes stands against the current.
    - t: No lamp is on
      note: One of the two ways is open.
    reply: Only the way with the forward diode is open.
  - kind: choice
    ask: You turn the battery around. And now?
    right:
    - Only the other lamp is on
    wrong:
    - t: The same lamp is on
      note: Forward and backward have changed places.
    - t: Both lamps are off
      note: Now the other way is open.
    reply: They take turns.
  prompt: 'Two small lamps hang side by side on a battery. In front of each sits a diode: one points forward, the
    other one backward.'
  reference_answer: With a current that goes back and forth 50 times in a second, both would look lit. Each of them
    for half of the time.
  difficulty: 2
  case_of: one-way-street
- key: one-way-street-3
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 3 V, a diode that keeps 0.7 V, and 100 Ω.'
  - 'The right way around: 3 − 0.7 = 2.3 V are left, and 2.3 ÷ 100 = 0.023 A.'
  - The wrong way around, it’s 0 A, and all 3 V wait at the diode.
  parts:
  - kind: number
    ask: At its top, the coil gives 6 V. The current goes through two diodes on its way, each keeps 0.7 V. How many
      volts are left?
    right: 4.6
    slips:
    - t: 5.3
      note: Two of them are in the way.
    - t: 7.4
      note: They take volts, they don’t add any.
    reply: 6 − 1.4 = 4.6 V.
  - kind: choice
    ask: And when the coil gives −6 V, a moment later?
    right:
    - The same 4.6 V, in the same direction
    wrong:
    - t: −4.6 V
      note: The other two diodes take over.
    - t: 0 V, the diodes block
      note: Two of them block, the other two are open.
    reply: That’s the trick with four of them.
  prompt: The coil in your phone gives back-and-forth voltage. Four diodes are placed so that whichever end has
    the plus, it always gets to the same side of the battery.
  reference_answer: Back and forth goes in, one way comes out. Each charger has these four.
  difficulty: 2
  case_of: one-way-street
- key: warm-it-up
  concept: semiconductors
  kind: check
  dimension: application
  format: sort
  groups:
    It rises:
    - A copper wire
    - The steel wire of an old lamp
    It falls:
    - A piece of pure silicon
    - A sensor made of a semiconductor
  replies:
  - piece: A piece of pure silicon
    note: Warmth shakes electrons loose. Each of them helps.
  prompt: You warm up a piece. What does its resistance do?
  reference_answer: In metal, hot atoms get in the way. In a semiconductor, heat sets more charge free, and that
    counts more.
  difficulty: 2
- key: warm-it-up-2
  concept: semiconductors
  kind: check
  dimension: application
  format: sort
  groups:
    n-type:
    - Phosphorus, with 5
    - Arsenic, with 5
    p-type:
    - Boron, with 3
    - Gallium, with 3
  replies:
  - piece: Gallium, with 3
    note: One electron is missing, so there’s a place to jump into.
  prompt: Which atom makes silicon n-type, and which p-type? Silicon has 4 outer electrons.
  reference_answer: 'One too many: a free electron. One too few: a hole.'
  difficulty: 2
  case_of: warm-it-up
- key: warm-it-up-3
  concept: semiconductors
  kind: check
  dimension: application
  format: sort
  groups:
    Light in, current out:
    - A solar cell on a roof
    - The camera chip in your phone
    Current in, light out:
    - The flash on the back of your phone
    - A traffic light
  replies:
  - piece: The camera chip in your phone
    note: Each of its tiny spots turns light into a bit of charge.
  prompt: Each of these has a border between n and p. What goes in, and what comes out?
  reference_answer: The same border works both ways, like a coil beside a magnet.
  difficulty: 2
  case_of: warm-it-up
- key: from-sand-to-chip
  concept: semiconductors
  kind: check
  dimension: application
  format: order
  items:
  - An n piece and a p piece meet
  - Free electrons near the border fall into holes
  - Around the border, nothing is left that can move
  - A voltage from outside pushes both toward the border
  - Beyond about 0.7 V, current flows
  decoys:
  - The border melts
  replies:
  - piece: The border melts
    note: Nothing melts. Only electrons and holes move.
  - piece: Around the border, nothing is left that can move
    before: Free electrons near the border fall into holes
    note: They have to meet before they’re gone.
  prompt: What happens at the border between n and p? One piece doesn’t belong.
  reference_answer: The right way around, the battery pushes charge into the empty strip. The wrong way around,
    it pulls it wider.
  difficulty: 2
- key: from-sand-to-chip-2
  concept: semiconductors
  kind: check
  dimension: application
  format: order
  items:
  - Light falls on the border between n and p
  - It knocks an electron loose and leaves a hole
  - The field at the border pulls both apart
  - Electrons gather on one side
  - Through your lamp, they get back to the holes
  decoys:
  - The Sun sends new electrons to the cell
  replies:
  - piece: The Sun sends new electrons to the cell
    note: They were in the silicon all the time.
  - piece: The field at the border pulls both apart
    before: It knocks an electron loose and leaves a hole
    note: There has to be something to pull apart first.
  prompt: How does a solar cell make a current? One piece doesn’t belong.
  reference_answer: Light does the lifting, the border does the sorting.
  difficulty: 2
  case_of: from-sand-to-chip
- key: from-sand-to-chip-3
  concept: semiconductors
  kind: check
  dimension: application
  format: order
  items:
  - Sand is turned into very pure silicon
  - It’s grown into one big crystal
  - The crystal is cut into thin slices
  - In some spots, foreign atoms are shot in
  - Thin metal wires go on top
  decoys:
  - The sand is pressed into small magnets
  replies:
  - piece: The sand is pressed into small magnets
    note: Chips have nothing to do with magnets.
  - piece: In some spots, foreign atoms are shot in
    before: Sand is turned into very pure silicon
    note: The dirt only helps where it’s put on purpose.
  prompt: How does a chip get made from sand? One piece doesn’t belong.
  reference_answer: First as pure as possible, and then a pinch of dirt exactly where it’s wanted.
  difficulty: 2
  case_of: from-sand-to-chip
- key: true-for-silicon
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “whatever lets charge through gets worse when it’s warm.”'
  - Warm a wire, and its ohms rise. Warm a piece of silicon, and they fall.
  - One case against it is enough. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What would a chip be without phosphorus and boron?
    inOrder:
    - Yes, always
    - Not always
    reply: Just a shiny stone that hardly conducts.
  - kind: choice
    ask: What matters, then?
    right:
    - That you choose which dirt, how much and where
    wrong:
    - t: That there’s as much of it as possible
      note: Too much, and you nearly have a metal.
    - t: That it’s spread evenly all over
      note: Then there would be no border between n and p.
    reply: One atom in a million, but in the right place.
  prompt: '**Claim:** dirt always makes a material worse.'
  reference_answer: Chips are the cleanest thing that people make, so that the dirt they add is the only dirt in
    there.
  difficulty: 2
- key: true-for-silicon-2
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “whatever lets charge through gets worse when it’s warm.”'
  - Warm a wire, and its ohms rise. Warm a piece of silicon, and they fall.
  - One case against it is enough. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What about the empty strip at the border?
    inOrder:
    - Yes, always
    - Not always
    reply: It takes about 0.7 V in silicon to get over it.
  - kind: choice
    ask: An LED for red light needs about 2 V, one for blue light about 3 V. What do you see at 2.5 V?
    right:
    - Only the red one shines
    wrong:
    - t: Both shine, the blue one weakly
      note: 2.5 V is below what blue needs.
    - t: Only the blue one shines
      note: Blue needs more.
    reply: Blue light costs more energy for each electron.
  prompt: '**Claim:** in a diode, current flows as soon as there’s any voltage the right way around.'
  reference_answer: Each border has its price. You’ll see in the last unit why blue costs more than red.
  difficulty: 2
  case_of: true-for-silicon
- key: true-for-silicon-3
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “whatever lets charge through gets worse when it’s warm.”'
  - Warm a wire, and its ohms rise. Warm a piece of silicon, and they fall.
  - One case against it is enough. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: No current flows. What does a resistor take without a current?
    inOrder:
    - Yes, always
    - Not always
    reply: Nothing. So all is left for the diode.
  - kind: choice
    ask: You know that from somewhere. From where?
    right:
    - From a gap in a loop
    wrong:
    - t: From two lamps side by side
      note: There each gets all the volts, and current flows.
    - t: From a wire that’s too thin
      note: It takes some of them, and current flows.
    reply: A diode that blocks is like an open switch.
  prompt: '**Claim:** in a diode that blocks, all the volts of the battery wait at the diode.'
  reference_answer: Blocking is a gap. And at a gap, all the volts wait.
  difficulty: 2
  case_of: true-for-silicon
- key: diode-code
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  code:
  - coil = [5, -5, 5, -5]
  - out = [max(v, 0) for v in coil]
  - print(out)
  solved:
  - 'A smaller one: the coil gives 4, −4. One diode: 4, 0. Half of it is lost.'
  - 'Four diodes turn the −4 around: 4, 4.'
  - Each path keeps 0.7 V or 1.4 V, so a real one gives a little less.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[5, 0, 5, 0]'
    wrong:
    - t: '[5, -5, 5, -5]'
      note: Look at max(v, 0).
    - t: '[5, 5, 5, 5]'
      note: max(−5, 0) is 0.
    reply: The bigger of −5 and 0 is 0.
  - kind: choice
    ask: You want to use the other half as well. What do you write instead of max(v, 0)?
    right:
    - abs(v)
    wrong:
    - t: min(v, 0)
      note: Then you only get the negative half.
    - t: v * 0
      note: Then nothing is left at all.
    reply: abs turns −5 into 5. Four diodes do the same.
  prompt: A voltage that goes back and forth meets one diode. To keep it simple, the diode takes nothing for itself.
    Read the code before you run it.
  reference_answer: One diode throws half away. Four of them turn it around.
  difficulty: 2
- key: diode-code-2
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  code:
  - battery, led, amps = 5, 3, 0.02
  - ohms = battery / amps
  - print(ohms)
  solved:
  - 'A smaller one: the coil gives 4, −4. One diode: 4, 0. Half of it is lost.'
  - 'Four diodes turn the −4 around: 4, 4.'
  - Each path keeps 0.7 V or 1.4 V, so a real one gives a little less.
  parts:
  - kind: number
    ask: What does it print?
    right: 250
    slips:
    - t: 100
      note: That’s what it should be. Look at line 2.
    - t: 150
      note: That’s for the 3 V of the LED.
    reply: 5 / 0.02 = 250.
  - kind: choice
    ask: What does the LED do with 250 Ω?
    right:
    - It shines, but too weakly
    wrong:
    - t: It burns out at once
      note: More ohms mean less current.
    - t: It stays dark
      note: 2 V over 250 Ω still push 0.008 A.
    reply: 2 ÷ 250 = 0.008 A instead of 0.02 A.
  prompt: A blue LED needs 3 V and should get 0.02 A from 5 V. Read the code before you run it.
  reference_answer: (5 − 3) ÷ 0.02 = 100 Ω.
  difficulty: 2
  case_of: diode-code
- key: diode-code-3
  concept: semiconductors
  kind: check
  dimension: application
  format: steps
  code:
  - ohms = 10_000
  - 'for step in range(2):   # 25 -> 40 -> 55'
  - '    ohms = ohms / 2'
  - print(ohms)
  solved:
  - 'A smaller one: the coil gives 4, −4. One diode: 4, 0. Half of it is lost.'
  - 'Four diodes turn the −4 around: 4, 4.'
  - Each path keeps 0.7 V or 1.4 V, so a real one gives a little less.
  parts:
  - kind: number
    ask: What does it print?
    right: 2500
    slips:
    - t: 5000
      note: That’s after one step of 15 degrees.
    - t: 40000
      note: It falls, it doesn’t rise.
    reply: 'Two steps: 5000, 2500.'
  - kind: choice
    ask: Could you build such a thermometer from copper?
    right:
    - Yes, but its resistance changes far less
    wrong:
    - t: No, copper doesn’t care about warmth
      note: It does, by about 0.4% for each degree.
    - t: Yes, and it would work even better
      note: 30 degrees change it by about 12%. Here it was 75%.
    reply: Semiconductors react strongly. That’s good for sensors, and bad for chips that get hot.
  prompt: 'A thermometer made of a semiconductor: 10,000 Ω at 25 degrees, and half of it for each 15 degrees more.
    Read the code before you run it.'
  reference_answer: Each 15 degrees halve it. The code is right.
  difficulty: 2
  case_of: diode-code
- key: semi-recall-1
  concept: semiconductors
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Somebody puts a few atoms with 5 outer electrons into pure silicon, where each atom has 4.
  reference_answer: That’s n-type. The atoms bring their own plus along.
  difficulty: 1
  text: Each of them has one electron {{too many}}. It can move, so the piece conducts {{better}}. As a whole, the
    piece is {{neutral}}.
  decoys:
  - too few
  - worse
  - negative
- key: semi-recall-2
  concept: semiconductors
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: 5 V, a diode that keeps 0.7 V, and a resistor of 430 Ω in one loop, the right way around. How many mA
    flow?
  reference_answer: 4.3 ÷ 430 = 0.01 A.
  difficulty: 1
  answer: 10
  tolerance: 0
  unit: mA
- key: semi-recall-3
  concept: semiconductors
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You put a diode into the loop of a lamp, and the lamp stays dark. You turn the diode around, and it shines.
  reference_answer: One way closed, one way open, with a small toll.
  difficulty: 1
  text: The first time, the diode was like {{a gap}}, and {{all}} the volts waited there. Now it keeps about {{0.7
    V}}.
  decoys:
  - a wire
  - none
  - no charge
- key: semi-apply-1
  concept: semiconductors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A string of white LEDs is fed with 24 V. Each of them keeps 3 V, and a resistor should get the last 3
    V. How many LEDs go in one loop?
  reference_answer: 21 V for the LEDs, and 21 ÷ 3 = 7.
  difficulty: 2
  answer: 7
  tolerance: 0
- key: semi-apply-2
  concept: semiconductors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A charger’s coil gives 9 V at its top. The current passes two diodes that keep 0.7 V each, at 2 A. How
    many watts of heat are in the diodes?
  reference_answer: 1.4 V × 2 A = 2.8 W.
  difficulty: 3
  answer: 2.8
  tolerance: 0
  unit: W
- key: semi-distinguish-1
  concept: semiconductors
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You have two gray pieces. One is a metal, one is a semiconductor. What does each result tell you?
  reference_answer: More heat or light sets more charge free, but only if most of it was bound before.
  difficulty: 3
  groups:
    A semiconductor:
    - Hot water makes its resistance fall a lot
    - Light makes its resistance fall
    A metal:
    - Hot water makes its resistance rise a little
    - It conducts about as well in the dark as in the light
  replies:
  - piece: Light makes its resistance fall
    note: Light knocks electrons loose. In a metal, they’re loose already.
- key: semi-transfer-1
  concept: semiconductors
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: In a parking garage where every spot is taken, no car can move. What’s most like boron in silicon?
  reference_answer: One car moves into the empty spot, the next one follows. What seems to wander through the garage
    is the empty spot.
  difficulty: 3
  options:
  - text: One spot is left empty
    correct: true
  - text: One more car is waiting at the entrance
    note: That’s like phosphorus, an electron too many.
  - text: All cars turn on their lights
    note: Nothing moves because of that.
- key: semi-transfer-2
  concept: semiconductors
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A subway gate lets you through only after you pay 2 dollars, and only one way. With 9 dollars you go through
    3 gates one after another. How many dollars are left?
  reference_answer: 9 − 3 × 2. Like volts at three diodes in a row.
  difficulty: 2
  answer: 3
  tolerance: 0
- key: semi-connect-1
  concept: semiconductors
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: '12 V, two diodes in a row that keep 0.7 V each, and 530 Ω: that’s 0.02 A. The code prints 0.0213. Fix
    the wrong line.'
  reference_answer: 12 − 1.4 = 10.6 V, and 10.6 ÷ 530 = 0.02 A.
  difficulty: 3
  code: true
  lines:
  - volts, ohms = 12, 530
  - diodes = 2
  - left = volts - 0.7
  - print(round(left / ohms, 4))
  wrong: 2
  fix: left = volts - 0.7 * diodes
  decoys:
  - left = volts + 0.7 * diodes
  - left = volts / diodes
  replies:
  - piece: left = volts + 0.7 * diodes
    note: Diodes take volts, they don’t bring any.
  - piece: left = volts / diodes
    note: They don’t share the volts like lamps.
---

## A pinch of dirt {#dirt}
<!-- locator: Idea 1 -->
<!-- concept: semiconductors -->
<!-- short -->

In your phone’s coil, current goes back and forth. The battery needs it one way. The part that does this is made of sand, with a pinch of dirt.

<!-- figure: 1 -->

### One too many, one too few

<!-- figure: 2 -->

<!-- task: one-in-a-million -->

<!-- task: warm-it-up -->

## A one-way street {#diode}
<!-- locator: Idea 2 -->
<!-- concept: semiconductors -->
<!-- short -->

### When does it open?

<!-- figure: 3 -->

### And backward?

<!-- figure: 4 -->

<!-- task: one-way-street -->

<!-- task: from-sand-to-chip -->

<!-- task: true-for-silicon -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: semiconductors -->
<!-- short -->

<!-- task: diode-code -->

### Tell a friend
Silicon alone hardly conducts. One foreign atom in a million changes that: one electron too many or one too few. Put both kinds together, and charge gets through in one direction only.

Next puzzle: a diode is open or closed, depending on how you connect it. Could you open and close it with a tiny voltage from the side?

## Between metal and glass {#full-between}
<!-- locator: Full text -->

In a metal, each atom gives away an electron that can move. In glass, all electrons are held tightly. In a **semiconductor**, they’re held too, but not so tightly. Warmth or light can knock some of them loose.

So its resistance falls when it gets warm. In a metal it rises, because the atoms shake more and there are no more free electrons than before.

## n, p and the border {#full-border}
<!-- locator: Full text -->

**n-type:** some atoms with 5 outer electrons. One is left over and moves. **p-type:** some atoms with 3. One place is empty, and it wanders like a charge with a plus. Both pieces are neutral as a whole.

Where they meet, free electrons fall into the holes. So a thin strip is left where nothing can move. That’s the border of a **diode**.

Battery the right way around: it pushes both toward the border, the strip gets thin, and beyond 0.7 V current flows. The wrong way around: the strip gets wide, and nothing flows. Push far too hard, and it breaks.

## Light and the border {#full-light}
<!-- locator: Full text -->

When an electron falls into a hole, it gives away energy. In silicon that becomes heat. In other materials it becomes light: that’s an **LED**. How much energy it is depends on the material, and that decides about the color.

The other way around, light can lift an electron out of its place. The field at the border pulls it to one side before it can fall back. That’s a **solar cell**, and so is each of the millions of tiny spots in your camera.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Semiconductors](https://phet.colorado.edu/en/simulations/semiconductor) by PhET: put in foreign atoms and watch the charge move.
- [Ohm’s Law](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits) in College Physics 2e by OpenStax, a free textbook.
