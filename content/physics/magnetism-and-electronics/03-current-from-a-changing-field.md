---
slug: current-from-a-changing-field
title: Current from a changing field
objectives:
- Say when a magnet makes a current in a coil and when it doesn’t
- Work out the voltage from how fast the field changes
- Say who pays for the energy
concepts:
- changing-field
exercises:
- key: how-many-volts
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the field through a coil goes from 0 to 6 in 3 s.'
  - It changes by 6 ÷ 3 = 2 in each second. That’s 2 V for one turn.
  - With 10 turns, it’s 20 V. And while nothing changes, it’s 0 V.
  parts:
  - kind: number
    ask: How many volts does it make?
    right: 4
    slips:
    - t: 0.16
      note: 'What counts is how fast it changes: divide.'
    - t: 0.25
      note: Upside down.
    reply: 0.8 ÷ 0.2 = 4 V.
  - kind: number
    ask: You take a coil with 50 turns. How many volts now?
    right: 200
    slips:
    - t: 54
      note: Each turn makes its own 4 V, and they add up.
    - t: 4
      note: That’s one turn.
    reply: 50 × 4 V = 200 V.
  prompt: The field through a coil with one turn goes from 0 to 0.8 units in 0.2 s. One unit in one second makes
    1 volt.
  reference_answer: Volts = turns × change ÷ time. 4 V for each turn.
  difficulty: 2
- key: how-many-volts-2
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the field through a coil goes from 0 to 6 in 3 s.'
  - It changes by 6 ÷ 3 = 2 in each second. That’s 2 V for one turn.
  - With 10 turns, it’s 20 V. And while nothing changes, it’s 0 V.
  parts:
  - kind: number
    ask: What does the meter show now, in V?
    right: 0
    slips:
    - t: 3
      note: The field is there, but it no longer changes.
    - t: 6
      note: Nothing changes anymore.
    reply: A steady field makes nothing.
  - kind: number
    ask: You pull it out in 0.1 s. How many volts does it show, apart from the sign?
    right: 15
    slips:
    - t: 3
      note: You’re 5 times as fast now.
    - t: 0.6
      note: Faster means more.
    reply: '5 times as fast: 5 × 3 = 15 V, the other way around.'
  prompt: You push a magnet into a coil in 0.5 s. A meter shows 3 V. Then you leave the magnet inside.
  reference_answer: 'Only the change counts. In slowly: a bit. Resting: nothing. Out fast: a lot.'
  difficulty: 2
  case_of: how-many-volts
- key: how-many-volts-3
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the field through a coil goes from 0 to 6 in 3 s.'
  - It changes by 6 ÷ 3 = 2 in each second. That’s 2 V for one turn.
  - With 10 turns, it’s 20 V. And while nothing changes, it’s 0 V.
  parts:
  - kind: number
    ask: You turn it 60 times in a second. How many volts does it give?
    right: 132
    slips:
    - t: 120
      note: 'Times, not plus: 60 ÷ 50 = 1.2.'
    - t: 91.7
      note: Faster means more.
    reply: 1.2 × 110 = 132 V.
  - kind: number
    ask: It should give 220 V at 50 turns in a second. How many times as many turns of wire does it need?
    right: 2
    slips:
    - t: 4
      note: Each turn adds its own volts.
    reply: Twice the wire, twice the volts.
  prompt: A generator gives 110 V when it turns 50 times in a second.
  reference_answer: Speed and turns both count once.
  difficulty: 2
  case_of: how-many-volts
- key: current-or-not
  concept: changing-field
  kind: check
  dimension: application
  format: sort
  groups:
    Current:
    - You pull a magnet out of it
    - You turn the coil beside a magnet
    No current:
    - A strong magnet rests inside
    - You carry coil and magnet around together
  replies:
  - piece: A strong magnet rests inside
    note: Strong, but steady.
  - piece: You carry coil and magnet around together
    note: They move, but the field through the coil stays the same.
  prompt: A coil is connected to a lamp. In which case does any current flow?
  reference_answer: The field through the coil has to change. How strong it is doesn’t matter.
  difficulty: 2
- key: current-or-not-2
  concept: changing-field
  kind: check
  dimension: application
  format: sort
  groups:
    It blinks:
    - You close the switch
    - You open the switch
    It stays dark:
    - The switch has been closed for an hour
    - The switch has been open for an hour
  replies:
  - piece: The switch has been closed for an hour
    note: There’s a field, but it’s steady.
  prompt: Coil A is connected to a battery with a switch. Coil B lies right beside it, with a lamp. When does the
    lamp blink?
  reference_answer: Only when the field of coil A comes or goes. In between, nothing changes.
  difficulty: 2
  case_of: current-or-not
- key: current-or-not-3
  concept: changing-field
  kind: check
  dimension: application
  format: sort
  groups:
    More volts:
    - You move it faster
    - You take a coil with more turns
    Fewer volts:
    - You stay farther away with it
    - You move it in slow motion
  replies:
  - piece: You move it in slow motion
    note: The same change, but in more time.
  prompt: You move a magnet near a coil. What makes more volts, and what makes fewer?
  reference_answer: Volts = turns × change ÷ time. Far away, there’s less field to change.
  difficulty: 2
  case_of: current-or-not
- key: who-pays
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: you turn a generator by hand, and a lamp of 5 W is on.'
  - 5 J go out as light and heat in each second. They come from your arm.
  - Two lamps would take 10 J in each second. So it gets twice as hard to turn.
  parts:
  - kind: number
    ask: How many watts do you put in for the light?
    right: 5
    slips:
    - t: 1.8
      note: You put in more than comes out.
    - t: 3
      note: That’s what comes out.
    reply: 3 ÷ 0.6 = 5 W.
  - kind: choice
    ask: You switch the light off. What do you feel?
    right:
    - It gets a little easier
    wrong:
    - t: It gets a little harder
      note: The generator now gives nothing.
    - t: Nothing, the generator turns all the same
      note: It turns, but without a current it hardly holds you back.
    reply: Without a current, there’s nothing to push against.
  prompt: You ride a bike with a small generator at the wheel. The lamp takes 3 W. The generator turns 60% of your
    effort into current.
  reference_answer: The light takes your 5 W. Without a current, the wheel turns almost freely.
  difficulty: 2
- key: who-pays-2
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: you turn a generator by hand, and a lamp of 5 W is on.'
  - 5 J go out as light and heat in each second. They come from your arm.
  - Two lamps would take 10 J in each second. So it gets twice as hard to turn.
  parts:
  - kind: choice
    ask: Which pole does it show your magnet?
    right:
    - North, so it pushes back
    wrong:
    - t: South, so it pulls your magnet in
      note: Then it would speed up your magnet, and you’d get energy for free.
    - t: None, a current has no poles
      note: A coil with a current is a magnet.
    reply: It works against you. So you have to push.
  - kind: choice
    ask: You pull the magnet away. What does the coil do now?
    right:
    - It tries to hold it
    wrong:
    - t: It pushes it away
      note: Then you’d get energy for free again.
    - t: Nothing
      note: The field changes, so there’s a current.
    reply: Always against the change.
  prompt: You push the north pole of a magnet toward a coil. A current starts, and the coil becomes a magnet itself.
  reference_answer: The current always works against what makes it. That’s how nature makes sure that you pay.
  difficulty: 2
  case_of: who-pays
- key: who-pays-3
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: you turn a generator by hand, and a lamp of 5 W is on.'
  - 5 J go out as light and heat in each second. They come from your arm.
  - Two lamps would take 10 J in each second. So it gets twice as hard to turn.
  parts:
  - kind: choice
    ask: What does the magnet do?
    right:
    - It sinks slowly, like in honey
    wrong:
    - t: It falls as fast as a stone
      note: The field in each bit of pipe changes as it comes by.
    - t: It sticks to the wall of the pipe
      note: Copper isn’t magnetic.
    reply: The pipe is full of little loops. In each of them, a current holds the magnet back.
  - kind: choice
    ask: Where does its energy go?
    right:
    - The pipe gets a little warm
    wrong:
    - t: It’s lost
      note: Energy is never lost.
    - t: The magnet gets stronger
      note: It stays as it is.
    reply: The currents heat the copper.
  prompt: You drop a strong magnet through a copper pipe. Copper doesn’t stick to magnets.
  reference_answer: Falling energy becomes current, and current becomes heat. The same brakes stop trains, without
    any rubbing.
  difficulty: 2
  case_of: who-pays
- key: from-wind-to-lamp
  concept: changing-field
  kind: check
  dimension: application
  format: order
  items:
  - Wind turns the big blades
  - Magnets spin past coils of wire
  - The field through the coils keeps changing
  - Electrons in the wire are pushed back and forth
  - Your lamp is on
  decoys:
  - The wind blows electrons into the wire
  replies:
  - piece: The wind blows electrons into the wire
    note: They’ve been in the wire all the time. They only get pushed.
  - piece: Electrons in the wire are pushed back and forth
    before: The field through the coils keeps changing
    note: Without a change, nothing pushes them.
  prompt: How does wind light your lamp? Build the chain. One piece doesn’t belong.
  reference_answer: Something turns magnets past coils. That’s how nearly all our electricity is made.
  difficulty: 2
- key: from-wind-to-lamp-2
  concept: changing-field
  kind: check
  dimension: application
  format: order
  items:
  - You pluck a steel string
  - It swings above a small magnet
  - The field through a coil goes up and down with it
  - A tiny voltage goes up and down with it
  - The amplifier makes it big
  decoys:
  - The string sends a current down to the coil
  replies:
  - piece: The string sends a current down to the coil
    note: The string isn’t connected to anything.
  - piece: A tiny voltage goes up and down with it
    before: The field through a coil goes up and down with it
    note: The coil needs a change first.
  prompt: An electric guitar has no microphone. Build the chain. One piece doesn’t belong.
  reference_answer: The string changes the field, and the coil feels it. A nylon string would stay silent.
  difficulty: 2
  case_of: from-wind-to-lamp
- key: from-wind-to-lamp-3
  concept: changing-field
  kind: check
  dimension: application
  format: order
  items:
  - The reader sends a current back and forth in its coil
  - Its field changes millions of times in a second
  - A voltage comes up in the card’s coil
  - The chip in the card wakes up
  - It sends its number back
  decoys:
  - The warmth of your hand starts the chip
  replies:
  - piece: The warmth of your hand starts the chip
    note: It works with gloves, too.
  - piece: The chip in the card wakes up
    before: A voltage comes up in the card’s coil
    note: It needs power first.
  prompt: You pay with your card by holding it near the reader. The card has no battery. Build the chain. One piece
    doesn’t belong.
  reference_answer: The reader feeds the card, without touching it. A few centimeters, no more.
  difficulty: 2
  case_of: from-wind-to-lamp
- key: true-for-change
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a coil in a strong field always has a voltage.”'
  - Put it inside the strongest magnet of a hospital, and wait.
  - As long as nothing moves, the meter says 0 V. The claim breaks.
  parts:
  - kind: choice
    ask: Does it work?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does a steady current make?
    inOrder:
    - Yes, always
    - Not always
    reply: A steady field. And that makes nothing in the second coil.
  - kind: choice
    ask: What would you have to change?
    right:
    - Turn the current around all the time
    wrong:
    - t: Use a battery with more volts
      note: Steady stays steady.
    - t: Take thicker wire for both coils
      note: More current, but still a steady one.
    reply: Then the field changes all the time, and the second coil gets its voltage.
  prompt: '**Claim:** a battery with a steady current in one coil can charge a phone through a second coil beside
    it.'
  reference_answer: That’s why each wireless charger has a chip that flips the current, over 100,000 times in a
    second.
  difficulty: 2
- key: true-for-change-2
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a coil in a strong field always has a voltage.”'
  - Put it inside the strongest magnet of a hospital, and wait.
  - As long as nothing moves, the meter says 0 V. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Think of a field that goes from + to −. What does it do as it goes through 0?
    inOrder:
    - Yes, always
    - Not always
    reply: It changes fastest just then.
  - kind: choice
    ask: What’s a good comparison?
    right:
    - At the lowest point, a swing is fastest
    wrong:
    - t: In an empty glass there’s no water
      note: That’s about how much there is, not about how it changes.
    - t: A parked car doesn’t make any noise
      note: The field isn’t parked. It’s rushing through 0.
    reply: Its height is 0 there, but its speed isn’t.
  prompt: '**Claim:** if the field through a coil is 0 at this moment, its voltage is 0, too.'
  reference_answer: Don’t ask how much there is. Ask how fast it changes.
  difficulty: 2
  case_of: true-for-change
- key: true-for-change-3
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a coil in a strong field always has a voltage.”'
  - Put it inside the strongest magnet of a hospital, and wait.
  - As long as nothing moves, the meter says 0 V. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: The same change in less time.
    inOrder:
    - Yes, always
    - Not always
    reply: Volts = turns × change ÷ time.
  - kind: choice
    ask: A lamp on it stays on, and you turn faster. What about your effort?
    right:
    - It grows
    wrong:
    - t: It stays the same
      note: More volts push more current. Who pays for that?
    - t: It shrinks, because it has momentum
      note: That helps for a moment only.
    reply: 'More volts and more amps: more watts, and they all come from you.'
  prompt: '**Claim:** the faster you turn a generator, the more volts it gives.'
  reference_answer: More speed, more volts, more work.
  difficulty: 2
  case_of: true-for-change
- key: change-code
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  code:
  - field = [0, 3, 3, 0]
  - volts = [b - a for a, b in zip(field, field[1:])]
  - print(volts)
  solved:
  - 'A smaller one: readings 0, 2, 2, one second apart.'
  - 'Differences: 2 − 0 = 2, then 2 − 2 = 0.'
  - So there are 2 V at first, and then nothing, though the field is still 2.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[3, 0, -3]'
    wrong:
    - t: '[0, 3, 3, 0]'
      note: That’s the field itself. Look at line 2.
    - t: '[3, 3, 0]'
      note: 3 − 0, then 3 − 3, then 0 − 3.
    reply: 3 − 0 = 3, 3 − 3 = 0, 0 − 3 = −3.
  - kind: choice
    ask: What does the 0 in the middle mean?
    right:
    - A field is there, but it’s steady
    wrong:
    - t: The magnet was taken away
      note: Then the field would be 0. It’s 3.
    - t: The meter had a fault
      note: Nothing is wrong. Look at the two readings.
    reply: '3 and 3: no change.'
  prompt: The field through a coil is measured once in each second. Each change of 1 makes 1 V. Read the code before
    you run it.
  reference_answer: 'Coming in: +3 V. Resting: 0 V. Going out: −3 V.'
  difficulty: 2
- key: change-code-2
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  code:
  - turns = 200
  - change = 0.5
  - seconds = 0.1
  - print(turns * change * seconds)
  solved:
  - 'A smaller one: readings 0, 2, 2, one second apart.'
  - 'Differences: 2 − 0 = 2, then 2 − 2 = 0.'
  - So there are 2 V at first, and then nothing, though the field is still 2.
  parts:
  - kind: number
    ask: What does it print?
    right: 10
    slips:
    - t: 1000
      note: That’s the right one. What does line 4 do with the time?
    reply: 200 × 0.5 × 0.1 = 10.
  - kind: choice
    ask: How can you tell that something is wrong, without working it out?
    right:
    - More time would give more volts
    wrong:
    - t: More turns would give more volts
      note: That’s as it should be.
    - t: The number is even
      note: That says nothing.
    reply: Slower has to mean fewer volts. So the time must be below the line.
  prompt: A coil with 200 turns. Read the code before you run it.
  reference_answer: 200 × 0.5 ÷ 0.1 = 1000 V.
  difficulty: 2
  case_of: change-code
- key: change-code-3
  concept: changing-field
  kind: check
  dimension: application
  format: steps
  code:
  - change = 1
  - slow = change / 1
  - fast = change / 0.25
  - print(fast / slow)
  solved:
  - 'A smaller one: readings 0, 2, 2, one second apart.'
  - 'Differences: 2 − 0 = 2, then 2 − 2 = 0.'
  - So there are 2 V at first, and then nothing, though the field is still 2.
  parts:
  - kind: number
    ask: What does it print?
    right: 4
    slips:
    - t: 0.25
      note: The fast one is on top.
    - t: 1
      note: Same change, but not in the same time.
    reply: (1 / 0.25) / (1 / 1) = 4.
  - kind: choice
    ask: Both push it in by the same way. Who does more work?
    right:
    - The fast one
    wrong:
    - t: The slow one, it takes longer
      note: But the push against it is much weaker.
    - t: Both the same, it’s the same way
      note: Look at how hard the coil pushes back.
    reply: More volts, more current, so more push against the hand.
  prompt: Two people push the same magnet into the same coil. Read the code before you run it.
  reference_answer: 4 times as fast, 4 times the volts.
  difficulty: 2
  case_of: change-code
- key: change-recall-1
  concept: changing-field
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A magnet lies still in a coil. Then somebody pulls it out with a jerk.
  reference_answer: Change counts, not strength.
  difficulty: 1
  text: While it lies still, the voltage is {{0 V}}. During the jerk there’s a {{high}} voltage, because the field
    {{changes fast}}.
  decoys:
  - as high as the magnet is strong
  - low
  - is strong
- key: change-recall-2
  concept: changing-field
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: The field through one turn falls from 5 units to 1 in 2 s. How many volts does a coil with 30 turns make,
    apart from the sign?
  reference_answer: 4 ÷ 2 = 2 V for each turn, times 30.
  difficulty: 1
  answer: 60
  tolerance: 0
  unit: V
- key: change-recall-3
  concept: changing-field
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You turn a small generator by hand. Now a friend connects a lamp to it.
  reference_answer: No free energy. The coil pushes back.
  difficulty: 1
  text: It gets {{harder}} to turn. The current in the coil works {{against}} your motion, and your {{arm}} pays
    for the light.
  decoys:
  - easier
  - along with
  - friend
- key: change-apply-1
  concept: changing-field
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A coil should make 12 V. In each turn, the field changes by 0.04 units in 0.01 s. How many turns does
    it need?
  reference_answer: 0.04 ÷ 0.01 = 4 V for each turn.
  difficulty: 2
  answer: 3
  tolerance: 0
- key: change-apply-2
  concept: changing-field
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A wind wheel gives 400 W. Its generator turns 80% of the wind’s push into current. How many watts does
    the wind put in?
  reference_answer: 400 ÷ 0.8 = 500.
  difficulty: 2
  answer: 500
  tolerance: 0
  unit: W
- key: change-distinguish-1
  concept: changing-field
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Loudspeaker or microphone? Both are a coil beside a magnet, glued to something that swings.
  reference_answer: Current makes motion, or motion makes current. You can even talk into a loudspeaker.
  difficulty: 3
  groups:
    Works as a loudspeaker:
    - A current goes in, and the coil moves
    - The magnet pushes the charge that flows
    Works as a microphone:
    - Your voice moves the coil, and a voltage comes out
    - The field through the coil changes
  replies:
  - piece: The field through the coil changes
    note: Because the coil moves beside the magnet.
- key: change-transfer-1
  concept: changing-field
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: An alarm should go off when a window is opened. In the frame sits a coil, in the window a magnet. A burglar
    opens it extremely slowly. What’s the weak point?
  reference_answer: Real alarms use a switch that the magnet holds closed. That one sees where the magnet is, not
    how fast it moves.
  difficulty: 3
  options:
  - text: The change is so slow that there are hardly any volts
    correct: true
  - text: The magnet loses its strength when it moves slowly
    note: It doesn’t care.
  - text: The coil only works when the window is closed
    note: It works whenever the field changes.
- key: change-transfer-2
  concept: changing-field
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A shop’s till shows 200 dollars at 2 pm, 500 at 4 pm, and still 500 at 5 pm. How many dollars an hour
    came in from 2 to 4?
  reference_answer: 300 ÷ 2. And from 4 to 5 it was 0, though 500 were in there. It’s the change that counts.
  difficulty: 2
  answer: 150
  tolerance: 0
- key: change-connect-1
  concept: changing-field
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: 'A field goes from 2 to 8 in 3 s, through 10 turns: 20 V. The code prints 26.67. Fix the wrong line.'
  reference_answer: 8 − 2 = 6, and 10 × 6 ÷ 3 = 20 V.
  difficulty: 3
  code: true
  lines:
  - before, after = 2, 8
  - turns, seconds = 10, 3
  - change = after
  - print(round(turns * change / seconds, 2))
  wrong: 2
  fix: change = after - before
  decoys:
  - change = after + before
  - change = after / before
  replies:
  - piece: change = after + before
    note: What counts is the difference.
  - piece: change = after / before
    note: 4 times as much isn’t a change in units.
---

## It only blinks {#blink}
<!-- locator: Idea 1 -->
<!-- concept: changing-field -->
<!-- short -->

A current beside a magnet makes motion. Does it work backward, too? Can a magnet make a current?

<!-- figure: 1 -->

### Two short blinks

<!-- figure: 2 -->

<!-- task: current-or-not -->

### Faster

<!-- figure: 3 -->

<!-- task: how-many-volts -->

## Nothing for free {#pay}
<!-- locator: Idea 2 -->
<!-- concept: changing-field -->
<!-- short -->

### It pushes back

<!-- figure: 4 -->

<!-- task: who-pays -->

<!-- task: from-wind-to-lamp -->

<!-- task: true-for-change -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: changing-field -->
<!-- short -->

<!-- task: change-code -->

### Tell a friend
A magnet in a coil does nothing, as long as it rests. Move it, and a voltage comes up, higher the faster you are. The coil pushes back, so you pay for each bit of it.

Next puzzle: your phone lies on a plate, and nothing moves. So how can it charge?

## What changes? {#full-flux}
<!-- locator: Full text -->

What counts is how much field goes through the coil: the strength of the field times the area it goes through. It can change in three ways: the magnet moves, the coil turns, or the current in another coil goes up and down.

**volts = turns × change ÷ seconds**

This was found by Michael Faraday in 1831. He had looked for years for a current from a resting magnet. Then he noticed the twitch of his meter just when he switched something on.

## Always against the change {#full-lenz}
<!-- locator: Full text -->

The current in the coil makes a field of its own. It’s always turned so that it works against the change. If the field through the coil grows, it pushes against it. If it shrinks, it tries to hold it up.

If it were the other way around, a small push would become stronger and stronger by itself. You could light a city with one flick of a magnet. Energy doesn’t work like that.

## Back and forth {#full-ac}
<!-- locator: Full text -->

Turn a coil beside a magnet, and the field through it goes up, down, up again. So the voltage changes its sign all the time. That’s the alternating current in your plug: it goes back and forth 50 or 60 times in a second.

A battery pushes only one way. So your charger has to turn back-and-forth into one-way. You’ll meet the part that does it in the lesson on semiconductors.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Induced Emf and Magnetic Flux](https://openstax.org/books/college-physics-2e/pages/23-1-induced-emf-and-magnetic-flux) and [Electric Generators](https://openstax.org/books/college-physics-2e/pages/23-5-electric-generators) in College Physics 2e by OpenStax, a free textbook.
- [Faraday’s Electromagnetic Lab](https://phet.colorado.edu/en/simulations/faradays-electromagnetic-lab) by PhET: move a magnet through a coil.
